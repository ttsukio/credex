// subjects list
const NCEA_SUBJECTS = {
    year11: ["Science Extension", "Drama", "Dance", "Health", "Physical Education", "Art", "Music", "Digital Technology", "French", "Maori", "Chinese", "Materials Technology", "Processing Technology", "Religious Education", "English", "Mathematics", "Science", "Social Studies"],
    year12: ["English", "Media Studies", "Biology", "Chemistry", "Physics", "Calculus", "Statistics", "Accounting", "Economics", "Business Studies", "Classical Studies", "Geography", "History", "Tourism", "Physical Education", "Health", "Dance", "Drama", "Music", "Chinese", "French", "Te Reo Māori", "Digital Technology", "Materials Technology", "Processing Technology", "Art Design", "Art History", "Art Painting", "Art Photography", "Religious Education"],
    year13: ["Religious Education", "English", "Media Studies", "Biology", "Chemistry", "Physics", "Calculus", "Statistics", "Accounting", "Economics", "Business Studies", "Classical Studies", "Geography", "History", "Tourism", "Physical Education", "Health", "Dance", "Drama", "Performing Arts Technology", "Music", "Chinese", "French", "Te Reo Māori", "Digital Technology", "Materials Technology", "Processing Technology", "Art Design", "Art History", "Art Painting", "Art Photography"]
};

// ue approved subjects
const UE_APPROVED_SUBJECTS = ["Accounting", "Biology", "Business Studies", "Calculus", "Chemistry", "Chinese", "Classical Studies", "Dance", "Digital Technology", "Drama", "Economics", "English", "French", "Geography", "Health", "History", "Media Studies", "Music", "Physical Education", "Physics", "Religious Education", "Statistics", "Te Reo Māori", "Art Design", "Art History", "Art Painting", "Art Photography", "Materials Technology", "Processing Technology"];

// badges
const BADGES = [
    { id: 'bronze', icon: '🥉', name: 'Bronze', desc: '20 credits', target: 20 },
    { id: 'silver', icon: '🥈', name: 'Silver', desc: '40 credits', target: 40 },
    { id: 'gold', icon: '🥇', name: 'Gold', desc: '60 credits', target: 60 },
    { id: 'platinum', icon: '💎', name: 'Platinum', desc: '80 credits', target: 80 },
    { id: 'endorsement', icon: '⭐', name: 'Endorsement', desc: '50 Merit/Excellence', target: 50, type: 'endorsement' }
];

let currentFilter = 'all';
let currentYear = '13';
let creditChart = null;
let selectedSubjectsSet = new Set();
let pendingUsername = null;

// subject functions
function handleYearChange() {
    const yearSelect = document.getElementById('year-level');
    currentYear = yearSelect.value;
    const ueFilterContainer = document.getElementById('ue-filter-container');
    if (ueFilterContainer) {
        ueFilterContainer.style.display = currentYear === '13' ? 'block' : 'none';
    }
    currentFilter = 'all';
    updateFilterButtons('all');
    filterSubjectsByYear();
}

function filterSubjectsByYear() {
    const year = document.getElementById('year-level').value;
    const container = document.getElementById('subjects');
    let subjects = [];
    if (year === '11') subjects = [...NCEA_SUBJECTS.year11];
    else if (year === '12') subjects = [...NCEA_SUBJECTS.year12];
    else subjects = [...NCEA_SUBJECTS.year13];
    if (year === '13' && currentFilter === 'approved') {
        subjects = subjects.filter(subject => isUEApproved(subject));
    }
    container.innerHTML = subjects.map(subject => {
        const isSelected = selectedSubjectsSet.has(subject);
        if (year === '13' && isUEApproved(subject)) {
            return `<div class="subject-option ue-approved ${isSelected ? 'selected' : ''}" onclick="toggleSubject(this)" data-approved="true" data-subject="${subject}">
                        ${subject}
                        <span class="ue-badge" title="UE Approved - Counts toward University Entrance">🎓 UE</span>
                    </div>`;
        } else if (year === '13' && !isUEApproved(subject)) {
            return `<div class="subject-option ${isSelected ? 'selected' : ''}" onclick="toggleSubject(this)" data-approved="false" data-subject="${subject}">
                        ${subject}
                        <span class="ue-badge not-approved" title="Not UE Approved - Does not count toward University Entrance">❌</span>
                    </div>`;
        } else {
            return `<div class="subject-option ${isSelected ? 'selected' : ''}" onclick="toggleSubject(this)" data-subject="${subject}">${subject}</div>`;
        }
    }).join('');
}

function filterSubjectsByUE(type) {
    currentFilter = type;
    updateFilterButtons(type);
    filterSubjectsByYear();
}

function updateFilterButtons(active) {
    const allBtn = document.getElementById('ue-filter-all');
    const approvedBtn = document.getElementById('ue-filter-approved');
    if (allBtn && approvedBtn) {
        if (active === 'all') {
            allBtn.classList.add('active');
            approvedBtn.classList.remove('active');
        } else {
            allBtn.classList.remove('active');
            approvedBtn.classList.add('active');
        }
    }
}

function isUEApproved(subjectName) {
    return UE_APPROVED_SUBJECTS.includes(subjectName);
}

function searchSubjects() {
    const searchTerm = document.getElementById('subject-search')?.value.toLowerCase() || '';
    const container = document.getElementById('subjects');
    const year = document.getElementById('year-level').value;
    let subjects = [];
    if (year === '11') subjects = [...NCEA_SUBJECTS.year11];
    else if (year === '12') subjects = [...NCEA_SUBJECTS.year12];
    else subjects = [...NCEA_SUBJECTS.year13];
    if (year === '13' && currentFilter === 'approved') {
        subjects = subjects.filter(subject => isUEApproved(subject));
    }
    let filtered = subjects;
    if (searchTerm !== '') {
        filtered = subjects.filter(subject => subject.toLowerCase().includes(searchTerm));
    }
    container.innerHTML = filtered.map(subject => {
        const isSelected = selectedSubjectsSet.has(subject);
        if (year === '13' && isUEApproved(subject)) {
            return `<div class="subject-option ue-approved ${isSelected ? 'selected' : ''}" onclick="toggleSubject(this)" data-approved="true" data-subject="${subject}">
                        ${subject}
                        <span class="ue-badge" title="UE Approved - Counts toward University Entrance">🎓 UE</span>
                    </div>`;
        } else if (year === '13' && !isUEApproved(subject)) {
            return `<div class="subject-option ${isSelected ? 'selected' : ''}" onclick="toggleSubject(this)" data-approved="false" data-subject="${subject}">
                        ${subject}
                        <span class="ue-badge not-approved" title="Not UE Approved - Does not count toward University Entrance">❌</span>
                    </div>`;
        } else {
            return `<div class="subject-option ${isSelected ? 'selected' : ''}" onclick="toggleSubject(this)" data-subject="${subject}">${subject}</div>`;
        }
    }).join('');
}

function displaySubjects() {
    const year = document.getElementById('year-level')?.value || '13';
    currentYear = year;
    handleYearChange();
    const searchInput = document.getElementById('subject-search');
    if (searchInput) {
        searchInput.removeEventListener('input', searchSubjects);
        searchInput.addEventListener('input', searchSubjects);
    }
}

function toggleSubject(element) {
    element.classList.toggle('selected');
    const subjectName = element.getAttribute('data-subject') || element.textContent.trim().replace('🎓 UE', '').replace('❌', '').trim();
    if (element.classList.contains('selected')) {
        selectedSubjectsSet.add(subjectName);
    } else {
        selectedSubjectsSet.delete(subjectName);
    }
}

// navigation
function goToDashboard() { window.location.href = "dashboard.html"; }
function goToSubjects() { window.location.href = "subjects.html"; }
function goToLogin() { window.location.href = "index.html"; }

function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('gradientColor1');
    localStorage.removeItem('gradientColor2');
    localStorage.removeItem('theme');
    document.body.style.background = 'linear-gradient(135deg, #9b59b6 0%, #3498db 100%)';
    goToLogin();
}

// firebase
async function saveUserToFirebase(userData) {
    try {
        await db.collection('users').doc(userData.username).set(userData);
    } catch (error) { console.error('Error saving user:', error); }
}

async function getUserFromFirebase(username) {
    try {
        const doc = await db.collection('users').doc(username).get();
        return doc.exists ? doc.data() : null;
    } catch (error) {
        console.error('Error getting user:', error);
        return null;
    }
}

async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

// login and signup
async function signup() {
    const username = document.getElementById('username')?.value;
    const password = document.getElementById('password')?.value;
    if (!username || !password) {
        alert('Please enter a username and password!');
        return;
    }
    if (username.length > 30) {
        alert('Username cannot be longer than 30 characters');
        return;
    }
    if (password.length > 50) {
        alert('Password cannot be longer than 50 characters');
        return;
    }
    try {
        if (await getUserFromFirebase(username)) {
            alert('Username already exists!');
            return;
        }
        const newUser = {
            username, password: await hashPassword(password),
            createdAt: new Date().toISOString(),
            subjects: [], credits: [], creditGoal: 80,
            endorsementGoal: 'Excellence', yearLevel: '12',
            hasLiteracyNumeracy: false,
            passwordHint: null
        };
        pendingUsername = username;
        localStorage.setItem('pendingUser', JSON.stringify(newUser));
        document.getElementById('hint-popup').style.display = 'flex';
    } catch (error) {
        alert('Signup error: ' + error.message);
    }
}

async function login() {
    const username = document.getElementById('username')?.value;
    const password = document.getElementById('password')?.value;
    if (!username || !password) {
        alert('Please enter your username and password!');
        return;
    }
    const user = await getUserFromFirebase(username);
    if (!user) { alert('Username not found!'); return; }
    if (user.password !== await hashPassword(password)) {
        alert('Incorrect password!');
        return;
    }
    localStorage.setItem('currentUser', JSON.stringify(user));
    window.location.href = 'dashboard.html';
}

// password hint
function saveHint() {
    const hint = document.getElementById('password-hint-input').value.trim();
    if (!hint) {
        alert('Please enter a password hint!');
        return;
    }
    if (hint.split(' ').length > 10) {
        alert('Hint must be 10 words or less');
        return;
    }
    const pendingUser = JSON.parse(localStorage.getItem('pendingUser'));
    if (pendingUser) {
        pendingUser.passwordHint = hint;
        saveUserAndProceed(pendingUser);
    }
    document.getElementById('hint-popup').style.display = 'none';
}

async function saveUserAndProceed(userData) {
    await saveUserToFirebase(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    localStorage.removeItem('pendingUser');
    window.location.href = 'subjects.html';
}

// save subjects
async function saveSubjectsAndGoToDashboard() {
    const selectedSubjects = Array.from(selectedSubjectsSet);
    if (selectedSubjects.length === 0) {
        alert('Please select at least one subject!');
        return;
    }
    const yearLevel = document.getElementById('year-level').value;
    const hasLiteracyNumeracy = document.getElementById('literacy-numeracy').checked;
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    currentUser.subjects = selectedSubjects;
    currentUser.yearLevel = yearLevel;
    currentUser.hasLiteracyNumeracy = hasLiteracyNumeracy;
    currentUser.credits = hasLiteracyNumeracy ? [{
        subject: "Literacy/Numeracy", credits: 20, grade: "Literacy",
        date: new Date().toLocaleDateString()
    }] : [];
    await saveUserToFirebase(currentUser);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    window.location.href = 'dashboard.html';
}

// dashboard
function loadDashboardUser(userData) {
    const usernameDisplay = document.getElementById('username-display');
    if (userData && usernameDisplay) {
        usernameDisplay.textContent = userData.username.charAt(0).toUpperCase() + userData.username.slice(1);
    }
}

function loadSubjectsOnDashboard(userData) {
    const subjectsDisplay = document.getElementById('subjects-display');
    if (!userData || !subjectsDisplay) return;
    if (userData.subjects?.length) {
        let subjectCredits = {};
        userData.credits?.forEach(credit => {
            if (!subjectCredits[credit.subject]) {
                subjectCredits[credit.subject] = { total: 0, excellence: 0, merit: 0, achieved: 0 };
            }
            subjectCredits[credit.subject].total += credit.credits;
            if (credit.grade === 'Excellence') subjectCredits[credit.subject].excellence += credit.credits;
            else if (credit.grade === 'Merit') subjectCredits[credit.subject].merit += credit.credits;
            else if (credit.grade === 'Achieved') subjectCredits[credit.subject].achieved += credit.credits;
        });
        subjectsDisplay.innerHTML = userData.subjects.map(subject => {
            let data = subjectCredits[subject] || { total: 0, excellence: 0, merit: 0, achieved: 0 };
            return `<div class="subject-tag" title="Excellence: ${data.excellence} | Merit: ${data.merit} | Achieved: ${data.achieved}">
                ${subject} <span class="subject-credit-count">${data.total}</span>
            </div>`;
        }).join('');
    } else {
        subjectsDisplay.innerHTML = '<div class="subject-tag">No subjects selected</div>';
    }
}

function loadUEProgress(userData) {
    if (userData.yearLevel !== '13') return null;
    const approvedCredits = {};
    let subjectsComplete = 0;
    userData.credits.forEach(credit => {
        if (UE_APPROVED_SUBJECTS.includes(credit.subject) && credit.grade !== 'Literacy') {
            if (!approvedCredits[credit.subject]) approvedCredits[credit.subject] = 0;
            approvedCredits[credit.subject] += credit.credits;
        }
    });
    const subjectList = [];
    for (let subject in approvedCredits) {
        const credits = approvedCredits[subject];
        const isComplete = credits >= 14;
        if (isComplete) subjectsComplete++;
        subjectList.push({ subject, credits, isComplete });
    }
    subjectList.sort((a, b) => b.credits - a.credits);
    return { subjectsComplete, subjectList };
}

function loadCredits(userData) {
    const currentEl = document.getElementById('current-credits');
    const goalEl = document.getElementById('goal-credits');
    const progressEl = document.getElementById('credit-progress');
    const passEl = document.getElementById('pass-status');
    const endorseEl = document.getElementById('endorsement-status');
    const excellenceEl = document.getElementById('excellence-total');
    const meritEl = document.getElementById('merit-total');
    const achievedEl = document.getElementById('achieved-total');
    const totalEl = document.getElementById('total-credits');
    if (!userData || !currentEl || !progressEl) return;
    userData.credits = userData.credits || [];
    let totals = { total: 0, literacy: 0, achieved: 0, merit: 0, excellence: 0 };
    userData.credits.forEach(credit => {
        totals.total += credit.credits;
        totals[credit.grade.toLowerCase()] += credit.credits;
    });
    const goal = 80;
    currentEl.textContent = totals.total;
    if (goalEl) goalEl.textContent = goal;
    progressEl.style.width = Math.min((totals.total / goal) * 100, 100) + '%';
    if (totals.total > 0) {
        let stops = [], pos = 0;
        [
            { val: totals.literacy, color: '#8B4513' },
            { val: totals.achieved, color: '#2ecc71' },
            { val: totals.merit, color: '#3498db' },
            { val: totals.excellence, color: '#f1c40f' }
        ].forEach(({ val, color }) => {
            if (val > 0) {
                let percent = (val / goal) * 100;
                stops.push(`${color} ${pos}% ${pos + percent}%`);
                pos += percent;
            }
        });
        progressEl.style.background = `linear-gradient(90deg, ${stops.join(', ')})`;
    } else {
        progressEl.style.background = '#ecf0f1';
    }
    if (passEl) {
        passEl.textContent = `${Math.max(0, goal - totals.total)} credits to pass the year`;
    }
    if (endorseEl && userData.endorsementGoal) {
        let meritExcellence = userData.credits.reduce((sum, c) =>
            sum + (c.grade === "Merit" || c.grade === "Excellence" ? c.credits : 0), 0);
        if (userData.endorsementGoal === 'Excellence') {
            let excellence = userData.credits.reduce((sum, c) =>
                sum + (c.grade === "Excellence" ? c.credits : 0), 0);
            endorseEl.textContent = `${Math.max(0, 50 - excellence)} credits until Excellence endorsement`;
        } else {
            endorseEl.textContent = `${Math.max(0, 50 - meritExcellence)} credits until ${userData.endorsementGoal} endorsement`;
        }
    }
    if (excellenceEl) excellenceEl.textContent = totals.excellence;
    if (meritEl) meritEl.textContent = totals.merit;
    if (achievedEl) achievedEl.textContent = totals.achieved;
    if (totalEl) totalEl.textContent = totals.total;
    createOrUpdateChart(userData);
    loadBadges();
    checkNewBadges(userData);
}

// chart
function createOrUpdateChart(userData) {
    const ctx = document.getElementById('credit-chart')?.getContext('2d');
    if (!userData?.credits || !ctx) return;
    let counts = { achieved: 0, merit: 0, excellence: 0, literacy: 0 };
    userData.credits.forEach(credit => {
        if (credit.grade === "Achieved") counts.achieved += credit.credits;
        else if (credit.grade === "Merit") counts.merit += credit.credits;
        else if (credit.grade === "Excellence") counts.excellence += credit.credits;
        else if (credit.grade === "Literacy") counts.literacy += credit.credits;
    });
    if (creditChart) creditChart.destroy();
    creditChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Literacy', 'Achieved', 'Merit', 'Excellence'],
            datasets: [{
                data: [counts.literacy, counts.achieved, counts.merit, counts.excellence],
                backgroundColor: ['#8B4513', '#2ecc71', '#3498db', '#f1c40f'],
                borderWidth: 2,
                borderColor: 'white'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: { size: window.innerWidth < 768 ? 10 : 12 },
                        usePointStyle: true,
                        pointStyle: 'circle',
                        padding: 10,
                        boxWidth: 12,
                        boxHeight: 12
                    }
                }
            },
            layout: {
                padding: { bottom: 10, top: 10, left: 10, right: 10 }
            }
        }
    });
}

// credits functions
function populateSubjectDropdown() {
    const select = document.getElementById('subject-select');
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (select && user?.subjects && user.subjects.length > 0) {
        select.innerHTML = user.subjects.map(s => `<option value="${s}">${s}</option>`).join('');
    } else if (select) {
        select.innerHTML = '<option value="">No subjects selected</option>';
    }
}

function showAddCreditPopup() {
    document.getElementById('add-credit-popup').style.display = 'flex';
    populateSubjectDropdown();
    document.getElementById('credit-amount').value = '4';
    document.getElementById('grade-select').selectedIndex = 0;
}

function hideAddCreditPopup() { document.getElementById('add-credit-popup').style.display = 'none'; }

async function addCredit() {
    const subject = document.getElementById('subject-select').value;
    const credits = parseInt(document.getElementById('credit-amount').value);
    const grade = document.getElementById('grade-select').value;
    if (!subject || !credits) { 
        alert('Please fill all fields'); 
        return; 
    }
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        alert('Please log in first');
        return;
    }
    user.credits = user.credits || [];
    user.credits.push({ subject, credits, grade, date: new Date().toLocaleDateString() });
    const soundMap = {
        'Excellence': 'excellence-sound',
        'Merit': 'merit-sound',
        'Achieved': 'achieved-sound'
    };
    const soundId = soundMap[grade];
    if (soundId) {
        const sound = document.getElementById(soundId);
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(e => console.log('Sound error:', e));
        }
    }
    await saveUserToFirebase(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    hideAddCreditPopup();
    showSuccessPopup(credits, grade, subject);
    loadCredits(user);
    loadSubjectsOnDashboard(user);
}

function showSubtractCreditPopup() {
    document.getElementById('subtract-credit-popup').style.display = 'flex';
    populateSubtractSubjectDropdown();
}

function hideSubtractCreditPopup() { document.getElementById('subtract-credit-popup').style.display = 'none'; }

function populateSubtractSubjectDropdown() {
    const select = document.getElementById('subtract-subject-select');
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!select || !user?.credits) return;
    let subjectData = {};
    user.credits.forEach(credit => {
        if (!subjectData[credit.subject]) {
            subjectData[credit.subject] = { Excellence: 0, Merit: 0, Achieved: 0 };
        }
        subjectData[credit.subject][credit.grade] += credit.credits;
    });
    let options = '<option value="">Select a subject</option>';
    Object.keys(subjectData).sort().forEach(subject => {
        const grades = subjectData[subject];
        let gradeText = [];
        if (grades.Excellence > 0) gradeText.push(`E=${grades.Excellence}`);
        if (grades.Merit > 0) gradeText.push(`M=${grades.Merit}`);
        if (grades.Achieved > 0) gradeText.push(`A=${grades.Achieved}`);
        const total = grades.Excellence + grades.Merit + grades.Achieved;
        options += `<option value="${subject}">${subject} (${gradeText.join(', ')})</option>`;
    });
    select.innerHTML = options;
}

async function subtractCredit() {
    const subject = document.getElementById('subtract-subject-select').value;
    const remove = parseInt(document.getElementById('subtract-credit-amount').value);
    const grade = document.getElementById('subtract-grade-select').value;
    if (!subject || !remove) { 
        alert('Please fill all fields'); 
        return; 
    }
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user.credits?.length) { 
        alert('No credits to subtract!'); 
        return; 
    }
    let total = user.credits
        .filter(c => c.subject === subject && c.grade === grade)
        .reduce((s, c) => s + c.credits, 0);
    if (total < remove) { 
        alert(`Only have ${total} ${grade} credits in ${subject}!`); 
        return; 
    }
    let remaining = remove;
    let newCredits = [];
    for (let credit of user.credits) {
        if (credit.subject === subject && credit.grade === grade && remaining > 0) {
            if (credit.credits <= remaining) {
                remaining -= credit.credits;
            } else {
                credit.credits -= remaining;
                remaining = 0;
                newCredits.push(credit);
            }
        } else {
            newCredits.push(credit);
        }
    }
    user.credits = newCredits;
    await saveUserToFirebase(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    hideSubtractCreditPopup();
    loadCredits(user);
    createOrUpdateChart(user);
    loadSubjectsOnDashboard(user);
    showSubtractSuccessPopup(remove, subject);
}

// confetti
function showSuccessPopup(credits, grade, subject) {
    document.getElementById('success-message').textContent = `${credits} ${grade} ${subject} credits successfully added!`;
    createConfetti(50);
    document.getElementById('success-popup').style.display = 'flex';
}

function showSubtractSuccessPopup(credits, subject) {
    document.getElementById('success-message').textContent = `${credits} credits removed from ${subject}!`;
    createConfetti(20);
    document.getElementById('success-popup').style.display = 'flex';
    setTimeout(closeSuccessPopup, 2000);
}

function createConfetti(count) {
    const container = document.getElementById('confetti-container');
    container.innerHTML = '';
    for (let i = 0; i < count; i++) {
        let conf = document.createElement('div');
        conf.className = 'confetti';
        conf.style.left = Math.random() * 100 + '%';
        conf.style.animationDelay = Math.random() * 0.5 + 's';
        conf.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
        conf.style.width = conf.style.height = Math.random() * 10 + 5 + 'px';
        container.appendChild(conf);
    }
}

function addAnotherCredit() { closeSuccessPopup(); showAddCreditPopup(); }
function closeSuccessPopup() { document.getElementById('success-popup').style.display = 'none'; }

// settings
function showSettings() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const c1 = localStorage.getItem('gradientColor1') || '#9b59b6';
    const c2 = localStorage.getItem('gradientColor2') || '#3498db';
    if (user) {
        let goal = document.getElementById('settings-endorsement-goal');
        if (goal) goal.value = user.endorsementGoal || 'Excellence';
    }
    let color1 = document.getElementById('gradient-color1');
    let color2 = document.getElementById('gradient-color2');
    if (color1) color1.value = c1;
    if (color2) color2.value = c2;
    loadSubjectsInSettings();
    document.getElementById('settings-popup').style.display = 'flex';
}

function closeSettings() { document.getElementById('settings-popup').style.display = 'none'; }

function saveAndCloseSettings() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const c1 = document.getElementById('gradient-color1').value;
    const c2 = document.getElementById('gradient-color2').value;
    document.body.style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
    localStorage.setItem('gradientColor1', c1);
    localStorage.setItem('gradientColor2', c2);
    if (user) {
        user.endorsementGoal = document.getElementById('settings-endorsement-goal').value;
        saveUserToFirebase(user);
        localStorage.setItem('currentUser', JSON.stringify(user));
        loadCredits(user);
    }
    document.getElementById('settings-popup').style.display = 'none';
}

function loadSubjectsInSettings() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const container = document.getElementById('settings-subjects-list');
    const select = document.getElementById('settings-subject-select');
    if (!user || !container || !select) return;
    container.innerHTML = user.subjects?.length ? user.subjects.map(s =>
        `<div style="display:flex;justify-content:space-between;align-items:center;padding:5px;margin:3px 0;background:#f8f9fa;border-radius:5px;">
            <span>${s}</span>
            <button onclick="removeSubject('${s}')" style="background:#e74c3c;color:white;border:none;border-radius:5px;width:25px;height:25px;cursor:pointer;">✕</button>
        </div>`
    ).join('') : '<p style="color:#7f8c8d;text-align:center;">No subjects selected</p>';
    const allSubjects = [...NCEA_SUBJECTS.year11, ...NCEA_SUBJECTS.year12, ...NCEA_SUBJECTS.year13];
    const uniqueSubjects = [...new Set(allSubjects)];
    select.innerHTML = '<option value="">Add subject...</option>' +
        uniqueSubjects.filter(s => !user.subjects?.includes(s))
            .map(s => `<option value="${s}">${s}</option>`).join('');
}

async function addSubjectFromSettings() {
    const subject = document.getElementById('settings-subject-select').value;
    if (!subject) { alert('Select a subject to add'); return; }
    const user = JSON.parse(localStorage.getItem('currentUser'));
    user.subjects = user.subjects || [];
    if (!user.subjects.includes(subject)) {
        user.subjects.push(subject);
        await saveUserToFirebase(user);
        localStorage.setItem('currentUser', JSON.stringify(user));
        loadSubjectsInSettings();
        loadSubjectsOnDashboard(user);
    }
}

async function removeSubject(subject) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user.subjects) {
        user.subjects = user.subjects.filter(s => s !== subject);
        await saveUserToFirebase(user);
        localStorage.setItem('currentUser', JSON.stringify(user));
        loadSubjectsInSettings();
        loadSubjectsOnDashboard(user);
    }
}

async function deleteAccount() {
    const confirmed = confirm('This will delete all your credits and data. Are you reallyyy sure?');
    if (!confirmed) return;
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;
    try {
        await db.collection('users').doc(currentUser.username).delete();
        localStorage.removeItem('currentUser');
        localStorage.removeItem('gradientColor1');
        localStorage.removeItem('gradientColor2');
        localStorage.removeItem('theme');
        document.body.style.background = 'linear-gradient(135deg, #9b59b6 0%, #3498db 100%)';
        alert('Your account has been deleted.');
        window.location.href = 'index.html';
    } catch (error) {
        console.error('Error deleting account:', error);
        alert('Could not delete account. Please try again.');
    }
}

// export
function exportCSV() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || !user.credits || user.credits.length === 0) {
        alert('No credits to export!');
        return;
    }
    let rows = [['Subject', 'Credits', 'Grade', 'Date']];
    user.credits.forEach(credit => {
        rows.push([credit.subject, credit.credits, credit.grade, credit.date]);
    });
    let csv = rows.map(row => row.join(',')).join('\n');
    let blob = new Blob([csv], { type: 'text/csv' });
    let url = window.URL.createObjectURL(blob);
    let a = document.createElement('a');
    a.href = url;
    a.download = `${user.username}_credits.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
}

// rank score
function loadRankScore() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user?.credits) return;
    let ex = 0, me = 0, ac = 0;
    user.credits.forEach(c => {
        if (c.grade === "Excellence") ex += c.credits;
        else if (c.grade === "Merit") me += c.credits;
        else if (c.grade === "Achieved") ac += c.credits;
    });
    let exPts = ex * 4, mePts = me * 3, acPts = ac * 2, total = exPts + mePts + acPts;
    let els = {
        num: document.querySelector('.rank-number'),
        ex: document.getElementById('rank-excellence'),
        me: document.getElementById('rank-merit'),
        ac: document.getElementById('rank-achieved'),
        exPts: document.getElementById('excellence-points'),
        mePts: document.getElementById('merit-points'),
        acPts: document.getElementById('achieved-points'),
        total: document.getElementById('rank-total')
    };
    if (els.num) els.num.textContent = total;
    if (els.ex) els.ex.textContent = ex;
    if (els.me) els.me.textContent = me;
    if (els.ac) els.ac.textContent = ac;
    if (els.exPts) els.exPts.textContent = exPts;
    if (els.mePts) els.mePts.textContent = mePts;
    if (els.acPts) els.acPts.textContent = acPts;
    if (els.total) els.total.textContent = total;
}

// analytics
function loadAnalytics() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const container = document.getElementById('analytics-content');
    const ueContainer = document.getElementById('ue-analytics-container');
    const ueContent = document.getElementById('ue-analytics-content');
    if (!user || !container) return;
    if (!user.credits || user.credits.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding: 40px; color: #7f8c8d;">No credits added yet</p>';
        if (ueContainer) ueContainer.style.display = 'none';
        return;
    }
    let subjectData = {};
    user.credits.forEach(credit => {
        if (!subjectData[credit.subject]) {
            subjectData[credit.subject] = { excellence: 0, merit: 0, achieved: 0, literacy: 0, total: 0 };
        }
        if (credit.grade === 'Excellence') subjectData[credit.subject].excellence += credit.credits;
        else if (credit.grade === 'Merit') subjectData[credit.subject].merit += credit.credits;
        else if (credit.grade === 'Achieved') subjectData[credit.subject].achieved += credit.credits;
        else if (credit.grade === 'Literacy') subjectData[credit.subject].literacy += credit.credits;
        subjectData[credit.subject].total += credit.credits;
    });
    let sorted = Object.keys(subjectData).sort((a, b) => subjectData[b].total - subjectData[a].total);
    let maxTotal = sorted.length > 0 ? subjectData[sorted[0]].total : 1;
    let grandTotal = user.credits.reduce((sum, c) => sum + c.credits, 0);
    let html = '';
    sorted.forEach(subject => {
        let data = subjectData[subject];
        let litPercent = (data.literacy / maxTotal) * 100;
        let exPercent = (data.excellence / maxTotal) * 100;
        let merPercent = (data.merit / maxTotal) * 100;
        let achPercent = (data.achieved / maxTotal) * 100;
        html += `
            <div class="analytics-subject">
                <span class="subject-name">${subject}</span>
                <div class="analytics-bar-container">
                    <div class="analytics-bar-literacy" style="width: ${litPercent}%;"></div>
                    <div class="analytics-bar-excellence" style="width: ${exPercent}%;"></div>
                    <div class="analytics-bar-merit" style="width: ${merPercent}%;"></div>
                    <div class="analytics-bar-achieved" style="width: ${achPercent}%;"></div>
                </div>
                <span class="subject-total">${data.total}</span>
            </div>
            <div class="analytics-grade-breakdown" style="margin-top: -5px; margin-bottom: 10px; padding-left: 20px;">
                <span>🟤 Lit: ${data.literacy}</span>
                <span>🟡 E: ${data.excellence}</span>
                <span>🔵 M: ${data.merit}</span>
                <span>🟢 A: ${data.achieved}</span>
            </div>
        `;
    });
    html += `<div class="analytics-total-credits">Total Credits Across All Subjects: ${grandTotal}</div>`;
    container.innerHTML = html;
    // UE Analytics - Year 13 only
    if (user.yearLevel === '13' && ueContainer && ueContent) {
        ueContainer.style.display = 'block';
        let approvedCredits = {};
        let ueTotal = 0;
        let ueCompleted = 0;
        user.credits.forEach(credit => {
            if (UE_APPROVED_SUBJECTS.includes(credit.subject) && credit.grade !== 'Literacy') {
                if (!approvedCredits[credit.subject]) approvedCredits[credit.subject] = 0;
                approvedCredits[credit.subject] += credit.credits;
            }
        });
        let ueHtml = '';
        let completedSubjects = [];
        let incompleteSubjects = [];
        for (let subject in approvedCredits) {
            ueTotal++;
            let credits = approvedCredits[subject];
            let isComplete = credits >= 14;
            if (isComplete) ueCompleted++;
            let data = { subject, credits, isComplete };
            if (isComplete) completedSubjects.push(data);
            else incompleteSubjects.push(data);
        }
        completedSubjects.sort((a, b) => b.credits - a.credits);
        incompleteSubjects.sort((a, b) => b.credits - a.credits);
        let allSubjects = [...completedSubjects, ...incompleteSubjects];
        let statusText = ueCompleted >= 3 ? '✅ You meet the UE approved subjects requirement!' : `❌ Need ${3 - ueCompleted} more approved subject${3 - ueCompleted > 1 ? 's' : ''} with 14 credits`;
        let statusColor = ueCompleted >= 3 ? '#2ecc71' : '#e74c3c';
        ueHtml += `<div class="ue-analytics-status" style="background: ${statusColor}20; color: ${statusColor}; border: 1px solid ${statusColor};">${statusText}</div>`;
        ueHtml += `<div style="font-size: 14px; margin-bottom: 10px; color: #2c3e50;">${ueCompleted}/3 Approved Subjects Complete</div>`;
        allSubjects.forEach(subj => {
            ueHtml += `
                <div class="ue-analytics-item">
                    <span>${subj.subject}</span>
                    <span class="${subj.isComplete ? 'ue-complete' : 'ue-incomplete'}">${subj.credits}/14 credits</span>
                </div>
            `;
        });
        if (incompleteSubjects.length > 0) {
            let closest = incompleteSubjects[0];
            ueHtml += `<div style="margin-top: 10px; font-size: 13px; color: #7f8c8d;">Closest to completion: ${closest.subject} (${closest.credits}/14 credits)</div>`;
        }
        ueContent.innerHTML = ueHtml;
    } else if (ueContainer) {
        ueContainer.style.display = 'none';
    }
}

// badges
function loadBadges() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const container = document.getElementById('badges-container');
    if (!user || !container) return;
    let total = 0;
    let meritExcellence = 0;
    user.credits.forEach(credit => {
        total += credit.credits;
        if (credit.grade === 'Merit' || credit.grade === 'Excellence') meritExcellence += credit.credits;
    });
    let earnedBadges = JSON.parse(localStorage.getItem('earnedBadges') || '[]');
    let badges = [
        { id: 'bronze', icon: '🥉', name: 'Bronze', desc: '20 credits', unlocked: total >= 20 },
        { id: 'silver', icon: '🥈', name: 'Silver', desc: '40 credits', unlocked: total >= 40 },
        { id: 'gold', icon: '🥇', name: 'Gold', desc: '60 credits', unlocked: total >= 60 },
        { id: 'platinum', icon: '💎', name: 'Platinum', desc: '80 credits', unlocked: total >= 80 },
        { id: 'endorsement', icon: '⭐', name: 'Endorsement', desc: '50 Merit/Excellence', unlocked: meritExcellence >= 50 },
    ];
    let html = badges.map(b => `
        <div class="badge-item ${b.unlocked ? 'unlocked' : 'locked'}">
            <span class="badge-icon">${b.icon}</span>
            <span class="badge-name">${b.name}</span>
            <span class="badge-desc">${b.desc}</span>
            ${b.unlocked && !earnedBadges.includes(b.id) ? '<span style="color:#f1c40f;font-size:12px;">✨ NEW!</span>' : ''}
        </div>
    `).join('');
    container.innerHTML = html;
}

function checkNewBadges(userData) {
    if (!userData) return;
    let total = 0;
    let meritExcellence = 0;
    userData.credits.forEach(credit => {
        total += credit.credits;
        if (credit.grade === 'Merit' || credit.grade === 'Excellence') meritExcellence += credit.credits;
    });
    let earnedBadges = JSON.parse(localStorage.getItem('earnedBadges') || '[]');
    let newBadges = [];
    BADGES.forEach(badge => {
        let unlocked = false;
        if (badge.type === 'endorsement') {
            unlocked = meritExcellence >= badge.target;
        } else {
            unlocked = total >= badge.target;
        }
        if (unlocked && !earnedBadges.includes(badge.id)) {
            earnedBadges.push(badge.id);
            newBadges.push(badge);
        }
    });
    localStorage.setItem('earnedBadges', JSON.stringify(earnedBadges));
    newBadges.forEach(badge => {
        showBadgeUnlock(badge);
    });
}

function showBadgeUnlock(badge) {
    const existing = document.getElementById('badge-flash');
    if (existing) existing.remove();
    const flash = document.createElement('div');
    flash.id = 'badge-flash';
    flash.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.5);
        background: white;
        border-radius: 30px;
        padding: 40px 60px;
        text-align: center;
        z-index: 99999;
        box-shadow: 0 30px 60px rgba(0,0,0,0.5);
        opacity: 0;
        transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        border: 4px solid #f1c40f;
    `;
    flash.innerHTML = `
        <div style="font-size: 72px; display: block;">${badge.icon}</div>
        <div style="font-size: 32px; font-weight: 700; color: #2c3e50; margin-top: 10px;">Badge Unlocked!</div>
        <div style="font-size: 24px; font-weight: 600; color: #9b59b6;">${badge.name}</div>
        <div style="font-size: 16px; color: #7f8c8d;">${badge.desc}</div>
        <button onclick="document.getElementById('badge-flash').remove()" style="margin-top: 20px; padding: 10px 30px; border: none; border-radius: 25px; background: linear-gradient(135deg, #9b59b6, #3498db); color: white; font-weight: 600; cursor: pointer;">Awesome!</button>
    `;
    document.body.appendChild(flash);
    setTimeout(() => {
        flash.style.opacity = '1';
        flash.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 100);
    setTimeout(() => {
        flash.style.opacity = '0';
        flash.style.transform = 'translate(-50%, -50%) scale(0.8)';
        setTimeout(() => flash.remove(), 500);
    }, 5000);
}

// help
function showHelp() {
    const content = document.getElementById('help-content');
    const path = window.location.pathname;
    let html = '';
    if (path.includes('index.html')) {
        html = '<h3>Login Page</h3><ul><li>Login: Enter username/password, click login</li><li>Sign Up: Create a username and password and then click sign up</li><li>Forgot Password: Enter username to see what hint you left your past self...</li></ul>';
    } else if (path.includes('subjects.html')) {
        html = '<h3>Subject Selection</h3><ul><li>Year Level: Select your year: 11, 12 or 13</li><li>Search: Type in the subject to find it easily</li><li>Literacy Credits: Check this box if you have earned them</li><li>Choose Subjects: Click subjects to select them</li><li>Start Tracking: Click this if you are done selecting (you can change subjects later)</li><li>Green tag thing: UE badge, means the subject counts for University Entrance (Year 13 only)</li></ul>';
    } else if (path.includes('dashboard.html')) {
        html = `
            <h3>Dashboard!</h3>
            <ul>
                <li>Progress Bar (bar looking thing on the left side): Shows total credits earned</li>
                <li>Stats (underneath the progress bar): Breakdown of credits by grade + total</li>
                <li>Pie Chart (middle of the page): Shows credits in a pie chart form</li>
                <li>Add Credits (+ button): Add your credits by amount and grade</li>
                <li>Subtract Credits (- button): Subtract your credits by amount and grade</li>
                <li>Brief credit overview (bottom row): hover over and see what it does</li>

            <h3 style="margin-top: 15px;">Navigation bar (entire top row)</h3>
            <ul>
                <li>Settings (gear icon in the top right): customize your page</li>
                <li>Achievement Badges (trophy icon in the top right): view your achievements</li>
                <li>Analytics (graph icon in the top right): full overview of earned credits so far</li>
                <li>Rank score (chart icon in the top right): view your current rank score</li>
            </ul>
        `;
    } else if (path.includes('rank_score.html')) {
        html = `
            <ul>
                <li>Excellence = 4 points per credit</li>
                <li>Merit = 3 points per credit</li>
                <li>Achieved = 2 points per credit</li>
                <li>Literacy/Numeracy credits don't count towards rank score</li>
                <li>Rank scores use your best 80 credits across all NCEA approved subjects</li>
                <li>Some univeristy pathways are locked behind rank score requirements, use this to figure out if you have a high enough score</li>
            </ul>
        `;
    } else if (path.includes('analytics.html')) {
        html = '<h3>Analytics</h3><ul><li>Shows breakdown of credits per subject</li><li>Bars show Excellence, Merit, and Achieved credits</li><li>Yellow: Excellence, Blue: Merit, Green: Achieved</li><li>Year 13 users can see UE progress below</li></ul>';
    } else if (path.includes('badges.html')) {
        html = '<h3>Badges</h3><ul><li>Collect badges as you reach milestones</li><li>Bronze: 20 credits</li><li>Silver: 40 credits</li><li>Gold: 60 credits</li><li>Platinum: 80 credits</li><li>Endorsement: 50 Merit/Excellence credits</li></ul>';
    }
    content.innerHTML = html;
    document.getElementById('help-popup').style.display = 'flex';
}

function closeHelp() { document.getElementById('help-popup').style.display = 'none'; }

// forgot password
function showForgotPassword() {
    document.getElementById('forgot-password-popup').style.display = 'flex';
    document.getElementById('reset-username').value = '';
    document.getElementById('hint-result').style.display = 'none';
}

function getHint() {
    const username = document.getElementById('reset-username').value.trim();
    if (!username) {
        alert('Please enter your username');
        return;
    }
    getUserFromFirebase(username).then(user => {
        const hintResult = document.getElementById('hint-result');
        const hintText = document.getElementById('hint-text');
        if (!user) {
            hintText.textContent = '❌ Username not found';
            hintResult.style.display = 'block';
            hintResult.style.background = 'rgba(231, 76, 60, 0.1)';
            hintResult.style.border = '1px solid #e74c3c';
            return;
        }
        if (user.passwordHint) {
            hintText.textContent = `"${user.passwordHint}"`;
        } else {
            hintText.textContent = 'No password hint set for this account.';
        }
        hintResult.style.display = 'block';
        hintResult.style.background = 'rgba(46, 204, 113, 0.1)';
        hintResult.style.border = '1px solid #2ecc71';
    }).catch(() => {
        alert('Error checking username');
    });
}

function closeForgotPassword() {
    document.getElementById('forgot-password-popup').style.display = 'none';
}

// page init
document.addEventListener('DOMContentLoaded', async function() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const path = window.location.pathname;
    const savedC1 = localStorage.getItem('gradientColor1');
    const savedC2 = localStorage.getItem('gradientColor2');
    document.body.style.background = (savedC1 && savedC2) ? `linear-gradient(135deg, ${savedC1}, ${savedC2})` : 'linear-gradient(135deg, #9b59b6 0%, #3498db 100%)';
    if (path.includes('index.html') && user) {
        window.location.href = 'dashboard.html';
        return;
    }
    if ((path.includes('dashboard.html') || path.includes('subjects.html')) && !user) {
        window.location.href = 'index.html';
        return;
    }
    if (path.includes('dashboard.html') && user) {
        try {
            let fbUser = await getUserFromFirebase(user.username);
            if (fbUser) {
                localStorage.setItem('currentUser', JSON.stringify(fbUser));
                loadDashboardUser(fbUser);
                loadSubjectsOnDashboard(fbUser);
                loadCredits(fbUser);
                createOrUpdateChart(fbUser);
                loadBadges();
            } else {
                loadDashboardUser(user);
                loadSubjectsOnDashboard(user);
                loadCredits(user);
                createOrUpdateChart(user);
                loadBadges();
            }
        } catch {
            loadDashboardUser(user);
            loadSubjectsOnDashboard(user);
            loadCredits(user);
            createOrUpdateChart(user);
            loadBadges();
        }
    }
    if (path.includes('subjects.html')) displaySubjects();
    if (path.includes('rank_score.html')) loadRankScore();
    if (path.includes('analytics.html')) loadAnalytics();
    if (path.includes('badges.html')) loadBadges();
});

// change password
function showChangePassword() {
    document.getElementById('change-password-popup').style.display = 'flex';
    document.getElementById('current-password').value = '';
    document.getElementById('new-password').value = '';
    document.getElementById('confirm-new-password').value = '';
    document.getElementById('hint-display-change').style.display = 'none';
}

function closeChangePassword() {
    document.getElementById('change-password-popup').style.display = 'none';
}

function showHintOnChangePassword() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        alert('Please log in first');
        return;
    }
    const hintDisplay = document.getElementById('hint-display-change');
    if (user.passwordHint) {
        hintDisplay.textContent = `Hint: ${user.passwordHint}`;
        hintDisplay.style.display = 'block';
    } else {
        hintDisplay.textContent = 'No password hint set for this account.';
        hintDisplay.style.display = 'block';
    }
}

async function changePassword() {
    const currentPassword = document.getElementById('current-password').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-new-password').value;
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        alert('Please log in first');
        return;
    }
    if (!currentPassword) {
        alert('Please enter your current password');
        return;
    }
    if (!newPassword || !confirmPassword) {
        alert('Please enter and confirm your new password');
        return;
    }
    if (newPassword.length > 50) {
        alert('Password cannot be longer than 50 characters');
        return;
    }
    if (currentPassword.length > 50) {
        alert('Password cannot be longer than 50 characters');
        return;
    }
    const hashedCurrent = await hashPassword(currentPassword);
    if (user.password !== hashedCurrent) {
        alert('Current password is incorrect');
        return;
    }
    if (currentPassword === newPassword) {
        alert('New password cannot be the same as the current password');
        return;
    }
    if (newPassword !== confirmPassword) {
        alert('New passwords do not match');
        return;
    }
    const hashedNew = await hashPassword(newPassword);
    user.password = hashedNew;
    await saveUserToFirebase(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    alert('Password changed successfully!');
    closeChangePassword();
}
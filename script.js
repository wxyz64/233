// Form Validation and Event Handlers

// Get form elements
const registrationForm = document.getElementById('registrationForm');
const loginForm = document.getElementById('loginForm');
const contactForm = document.getElementById('contactForm');

// Registration Form Validation
if (registrationForm) {
    registrationForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Get form values
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;

        // Validate all fields are not empty
        if (!name || !email || !password || !confirmPassword) {
            alert('❌ Error: All fields are required!');
            return false;
        }

        // Validate email format
        if (!isValidEmail(email)) {
            alert('❌ Error: Please enter a valid email address!');
            return false;
        }

        // Validate password length
        if (password.length < 6) {
            alert('❌ Error: Password must be at least 6 characters long!');
            return false;
        }

        // Validate passwords match
        if (password !== confirmPassword) {
            alert('❌ Error: Passwords do not match! Please try again.');
            return false;
        }

        // Success message
        alert('✅ Registration successful! Welcome to SkillHub, ' + name + '!');
        registrationForm.reset();
        return false;
    });
}

// Login Form Validation
if (loginForm) {
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Get form values
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;

        // Validate fields are not empty
        if (!email || !password) {
            alert('❌ Error: Email and password are required!');
            return false;
        }

        // Validate email format
        if (!isValidEmail(email)) {
            alert('❌ Error: Please enter a valid email address!');
            return false;
        }

        // Check if password is empty
        if (password.length === 0) {
            alert('❌ Error: Password cannot be empty!');
            return false;
        }

        // Success message
        alert('✅ Login successful! Welcome back!');
        loginForm.reset();
        return false;
    });
}

// Contact Form Validation
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Get form values
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();

        // Validate all fields are not empty
        if (!name || !email || !message) {
            alert('❌ Error: Please fill in all fields!');
            return false;
        }

        // Validate email format
        if (!isValidEmail(email)) {
            alert('❌ Error: Please enter a valid email address!');
            return false;
        }

        // Validate message length
        if (message.length < 10) {
            alert('❌ Error: Message must be at least 10 characters long!');
            return false;
        }

        // Success message
        alert('✅ Thank you for contacting us, ' + name + '! We will get back to you soon.');
        contactForm.reset();
        return false;
    });
}

// Email validation helper function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(event) {
        const href = this.getAttribute('href');
        
        // Only prevent default for valid section links
        if (href !== '#' && document.querySelector(href)) {
            event.preventDefault();
            const targetElement = document.querySelector(href);
            
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Enroll button functionality
const enrollButton = document.querySelector('.enroll-button');
if (enrollButton) {
    enrollButton.addEventListener('click', function() {
        alert('🎓 Thank you for your interest! Please login or register to complete enrollment.');
    });
}

// Explore Courses button functionality
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function() {
        const coursesSection = document.querySelector('#courses');
        coursesSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
}

// Add active state to navigation links based on scroll position
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ SkillHub website loaded successfully!');
});

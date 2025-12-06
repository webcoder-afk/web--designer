// Get all sections and navigation links
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');
const header = document.querySelector('header');
const progressBar = document.querySelector('.progress-bar');

// Hide all sections except the first one on page load
function initializePage() {
    sections.forEach((section, index) => {
        if (index === 0) {
            section.style.display = 'block';
            section.style.opacity = '1';
        } else {
            section.style.display = 'none';
            section.style.opacity = '0';
        }
    });
}

// Show a specific section and hide others
function showSection(sectionId) {
    sections.forEach(section => {
        if (section.id === sectionId) {
            section.style.display = 'block';
            // Fade in animation
            setTimeout(() => {
                section.style.opacity = '1';
            }, 10);
        } else {
            section.style.opacity = '0';
            setTimeout(() => {
                section.style.display = 'none';
            }, 300);
        }
    });
}

// Add click event listeners to navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Get the target section ID from the href
        const targetId = link.getAttribute('href').substring(1);
        
        // Show the target section
        showSection(targetId);
        
        // Update active link styling
        navLinks.forEach(l => l.style.color = 'white');
        link.style.color = '#3498db';
    });
});

// Smooth scroll for the header (Home link)
const homeLink = document.querySelector('nav a[href="#home"]');
if (homeLink) {
    homeLink.addEventListener('click', (e) => {
        e.preventDefault();
        header.scrollIntoView({ behavior: 'smooth' });
        navLinks.forEach(l => l.style.color = 'white');
        homeLink.style.color = '#3498db';
    });
}

// Update progress bar as user scrolls
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
});

// Add smooth fade-in transition to sections
const style = document.createElement('style');
style.textContent = `
    section {
        transition: opacity 0.3s ease-in-out;
    }
`;
document.head.appendChild(style);

// Initialize the page when it loads
window.addEventListener('DOMContentLoaded', initializePage);

// Highlight the active navigation link on page load
navLinks[0].style.color = '#3498db';

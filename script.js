const issueCards = Array.from(document.querySelectorAll('.issue-card'));
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const searchInput = document.getElementById('searchInput');
const statusText = document.getElementById('statusText');
const themeToggle = document.getElementById('themeToggle');
const networkDots = document.getElementById('networkDots');

let activeFilter = 'all';

// Build moving network dots in the background
function createNetworkDots(total = 26) {
  for (let i = 0; i < total; i += 1) {
    const dot = document.createElement('span');
    dot.className = 'network-dot';
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.animationDelay = `${Math.random() * 4}s`;
    dot.style.transform = `scale(${0.65 + Math.random() * 0.7})`;
    networkDots.appendChild(dot);
  }
}

// Show only one expanded panel at a time
function toggleCard(card) {
  const shouldExpand = !card.classList.contains('expanded');

  issueCards.forEach((item) => {
    item.classList.remove('expanded');
    item.setAttribute('aria-expanded', 'false');
    const expandArea = item.querySelector('.expand-area');
    if (expandArea) {
      expandArea.setAttribute('aria-hidden', 'true');
    }
  });

  if (shouldExpand) {
    card.classList.add('expanded');
    card.setAttribute('aria-expanded', 'true');
    const expandArea = card.querySelector('.expand-area');
    if (expandArea) {
      expandArea.setAttribute('aria-hidden', 'false');
    }
  }
}

// Filter and search logic
function updateVisibility() {
  const term = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  issueCards.forEach((card) => {
    const category = card.dataset.category;
    const text = card.innerText.toLowerCase();

    const filterMatch = activeFilter === 'all' || category === activeFilter;
    const searchMatch = term === '' || text.includes(term);

    const show = filterMatch && searchMatch;
    card.style.display = show ? '' : 'none';

    if (show) {
      visibleCount += 1;
    }
  });

  statusText.textContent = `Showing ${visibleCount} of ${issueCards.length} social issues`;
}

// Scroll reveal animation
function setupReveal() {
  const revealItems = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

// Theme toggle (Cyber Dark / Light Tech)
function toggleTheme() {
  const current = document.body.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', next);

  themeToggle.textContent = next === 'dark'
    ? 'Switch to Light Tech Mode'
    : 'Switch to Cyber Dark Mode';
}

// Card click and keyboard handlers
issueCards.forEach((card) => {
  card.setAttribute('aria-expanded', 'false');

  card.addEventListener('click', () => {
    toggleCard(card);
  });

  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleCard(card);
    }
  });
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    updateVisibility();
  });
});

searchInput.addEventListener('input', updateVisibility);
themeToggle.addEventListener('click', toggleTheme);

createNetworkDots();
setupReveal();
updateVisibility();

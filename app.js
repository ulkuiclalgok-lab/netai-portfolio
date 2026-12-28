const teamRange = document.getElementById("teamRange");
const hoursRange = document.getElementById("hoursRange");

const teamValue = document.getElementById("teamValue");
const hoursValue = document.getElementById("hoursValue");
const weeklyHoursEl = document.getElementById("weeklyHours");
const monthlySavingEl = document.getElementById("monthlySaving");
const yearlySavingEl = document.getElementById("yearlySaving");

const AUTOMATION_RATE = 0.4; // Manuel işlerin %40'ı otomatikleşir
const HOURLY_COST_TL = 450;  // Ortalama saatlik maliyet (TL)

const formatTL = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

function calculateROI() {
  const teamSize = Number(teamRange.value);
  const hoursPerPerson = Number(hoursRange.value);

  const savedWeeklyHours = teamSize * hoursPerPerson * AUTOMATION_RATE;
  const savedMonthlyTL = savedWeeklyHours * 4 * HOURLY_COST_TL;
  const savedYearlyTL = savedWeeklyHours * 52 * HOURLY_COST_TL;

  teamValue.textContent = teamSize;
  hoursValue.textContent = hoursPerPerson;
  weeklyHoursEl.textContent = `${Math.round(savedWeeklyHours)} saat`;
  monthlySavingEl.textContent = formatTL.format(savedMonthlyTL);
  yearlySavingEl.textContent = formatTL.format(savedYearlyTL);
}

teamRange.addEventListener("input", calculateROI);
hoursRange.addEventListener("input", calculateROI);

// Sayfa ilk açıldığında varsayılan değerlerle hesapla
calculateROI();
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const yearlySaving = yearlySavingEl.textContent;

  formStatus.textContent = `Teşekkürler ${fullName}! Talebiniz alındı. (Tahmini yıllık tasarruf: ${yearlySaving})`;
  contactForm.reset();
});
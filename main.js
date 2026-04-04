let currentLevel = getCurrentLevel();

function getCurrentLevel() {
  let currentLevel = Number(document.getElementById("difficulty").value);
  return currentLevel;
}

document.getElementById("new-btn").addEventListener("click", () => {
  fractionsGenerator(getCurrentLevel());
});
document.getElementById("difficulty").addEventListener("change", () => {
  fractionsGenerator(getCurrentLevel());
});

let experience = 0;
const levelThresholds = [0, 10, 35, 50];

function greatestCommonDenominator(a, b) {
  const factorsA = primeFactorization(a);
  const factorsB = primeFactorization(b);

  const gcdFactors = [];

  for (const factor of factorsA) {
    const index = factorsB.indexOf(factor);
    if (index >= 0) {
      gcdFactors.push(factorsB[index]);
      factorsB.splice(index, 1);
    }
  }

  const gcd = gcdFactors.reduce((acc, x) => acc * x, 1);
  return gcd;
}

function primeFactorization(n) {
  const factors = [];
  while (n % 2 === 0) {
    factors.push(2);
    n /= 2;
  }
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    while (n % i === 0) {
      factors.push(i);
      n /= i;
    }
  }
  if (n > 2) factors.push(n);
  return factors;
}

function leastCommonMultiple(a, b) {
  const factorsA = primeFactorization(a);
  const factorsB = primeFactorization(b);

  const copyB = [...factorsB];

  const lcmFactors = [];

  for (const factor of factorsA) {
    const index = copyB.indexOf(factor);
    if (index >= 0) {
      copyB.splice(index, 1);
    }
    lcmFactors.push(factor);
  }

  lcmFactors.push(...copyB);
  const lcm = lcmFactors.reduce((acc, x) => acc * x, 1);
  return lcm;
}

function simplifyFraction(num, den) {
  const gcd = greatestCommonDenominator(num, den);

  const simplifiedNum = num / gcd;
  const simplifiedDen = den / gcd;
  return [simplifiedNum, simplifiedDen];
}

function generateFraction(currentLevel) {
  let num;
  let den;

  switch (currentLevel) {
    case 1:
      num = 1;
      den = Math.floor(Math.random() * 10) + 2;
      return [num, den];

    case 2:
      num = Math.floor(Math.random() * 20) + 2;
      den = Math.floor(Math.random() * 20) + 2;
      while (num == den) {
        den = Math.floor(Math.random() * 20) + 2;
      }
      return [num, den];

    case 3:
      num = Math.floor(Math.random() * 30) + 2;
      den = Math.floor(Math.random() * 40) + 5;
      while (num == den || greatestCommonDenominator(num, den) > 1) {
        den = Math.floor(Math.random() * 40) + 5;
      }
      return [num, den];
  }
}
function fractionsGenerator(currentLevel) {
  let [num1, den1] = generateFraction(currentLevel);
  let [num2, den2] = generateFraction(currentLevel);
  displayTask(num1, den1, num2, den2);
}

function displayTask(num1, den1, num2, den2) {
  document.getElementById("num1").value = num1;
  document.getElementById("den1").value = den1;
  document.getElementById("num2").value = num2;
  document.getElementById("den2").value = den2;
}

function checkAnswers() {
  const num1 = parseInt(document.getElementById("num1").value);
  const den1 = parseInt(document.getElementById("den1").value);
  const num2 = parseInt(document.getElementById("num2").value);
  const den2 = parseInt(document.getElementById("den2").value);
  const inputNum1 = parseInt(document.getElementById("inputNum1").value);
  const inputDen1 = parseInt(document.getElementById("inputDen1").value);
  const inputNum2 = parseInt(document.getElementById("inputNum2").value);
  const inputDen2 = parseInt(document.getElementById("inputDen2").value);
  const resultNum = parseInt(document.getElementById("result-num").value);
  const resultDen = parseInt(document.getElementById("result-den").value);

  const gcd = greatestCommonDenominator(den1, den2);
  if (gcd == inputDen1 && gcd == inputDen2) {
    document.getElementById("inputDen1").classList.add("correct");
    document.getElementById("inputDen2").classList.add("correct");
  } else if (gcd % inputDen1 === 0 && gcd % inputDen2 === 0) {
    document.getElementById("inputDen1").classList.add("equivalent");
    document.getElementById("inputDen2").classList.add("equivalent");
  } else {
    document.getElementById("inputDen1").classList.add("incorrect");
    document.getElementById("inputDen2").classList.add("incorrect");
  }
  const correctNum1 = num1 * (inputDen1 / den1);
  const correctNum2 = num2 * (inputDen2 / den2);
  if (inputNum1 == correctNum1) {
    document.getElementById("inputNum1").classList.add("correct");
  } else if (inputNum1 % correctNum1 === 0) {
    document.getElementById("inputNum1").classList.add("equivalent");
  } else {
    document.getElementById("inputNum1").classList.add("incorrect");
  }
  if (inputNum2 == correctNum2) {
    document.getElementById("inputNum2").classList.add("correct");
  } else if (inputNum2 % correctNum2 === 0) {
    document.getElementById("inputNum2").classList.add("equivalent");
  } else {
    document.getElementById("inputNum2").classList.add("incorrect");
  }
}

// Oblicz prawidłowe odpowiedzi dla step2 i step3
// Porównaj, dodaj klasy .correct, .incorrect, .equivalent
// Jeśli poprawne, dodaj experience
// Sprawdź level up

// Reset ćwiczenia
function resetExercise() {
  // Wyczyść inputy, usuń klasy
  // Generuj nowe zadanie
}

// System doświadczenia
function addExperience(points) {
  experience += points;
  localStorage.setItem("fractionExperience", experience);
  checkLevelUp();
}

function checkLevelUp() {
  if (experience >= levelThresholds[currentLevel]) {
    currentLevel++;
    // Pokaż komunikat o level up
    alert(`Gratulacje! Przeszedłeś na poziom ${currentLevel}`);
  }
}

function loadExperience() {
  const saved = localStorage.getItem("fractionExperience");
  if (saved) {
    experience = parseInt(saved);
  }
}

// Inicjalizacja
document.addEventListener("DOMContentLoaded", function () {
  loadExperience();
  let currentLevel = parseInt(document.getElementById("difficulty").value);

  document.getElementById("difficulty").value = currentLevel;

  const denInput1 = document.getElementById("inputDen1");
  const denInput2 = document.getElementById("inputDen2");

  denInput1.addEventListener(
    "input",
    () => (denInput2.value = denInput1.value),
  );
  denInput2.addEventListener(
    "input",
    () => (denInput1.value = denInput2.value),
  );

  // Generuj pierwsze zadanie
  let [num1, den1] = generateFraction(currentLevel);
  let [num2, den2] = generateFraction(currentLevel);
  displayTask(num1, den1, num2, den2);
  // Event listeners
  document.getElementById("difficulty").addEventListener("change", function () {
    currentLevel = parseInt(this.value);
    resetExercise();
    document
      .getElementById("new-btn")
      .addEventListener("click", () => fractionsGenerator(currentLevel));
    document
      .getElementById("check-btn")
      .addEventListener("click", checkAnswers);
    document
      .getElementById("reset-btn")
      .addEventListener("click", resetExercise);
  });
});

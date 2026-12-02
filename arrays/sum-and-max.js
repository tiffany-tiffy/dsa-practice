// Sum of an array
let nums = [3, 5, 7];
let sum = 0;
for (let i = 0; i < nums.length; i++) {
  sum = sum + nums[i];
}
console.log(sum); // 15

// Largest number in an array
let arr = [2, 7, 5, 11];
let max = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }
}
console.log(max); // 11


// 1. Show even numbers between 1 and 20


for (let i = 1;i<=20 ;i++){
    if(i % 2 ===0 ){
        console.log(i);
    }
}


// 2. Reverse

function reverseString(str) {
  return str.split("").reverse().join("");
}


console.log(reverseString("hello")); 




// 3. Remove duplicates from an array

function removeDuplicates(arr) {
    let uniqueSet = new Set(arr);
    let uniqueArray = [...uniqueSet];
    return uniqueArray;
}

console.log(removeDuplicates([5, 5, 5, 6, 7]));
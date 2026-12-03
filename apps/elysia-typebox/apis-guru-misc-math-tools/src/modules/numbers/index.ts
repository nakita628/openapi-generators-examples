import { Elysia, t } from 'elysia'
import { NumbersModel } from './model'

export const numbers = new Elysia()
  .get('/numbers/base', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersBaseQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Base Conversion'],
      description: 'Convert a given number from one base to another base',
      operationId: 'getNumbersBase',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/base/binary', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersBaseBinaryQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Base Conversion'],
      description: 'Convert a given number to binary',
      operationId: 'getNumbersBaseBinary',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/base/hex', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersBaseHexQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Base Conversion'],
      description: 'Convert a given number to hexadecimal',
      operationId: 'getNumbersBaseHex',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/base/octal', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersBaseOctalQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Base Conversion'],
      description: 'Convert a given number to octal',
      operationId: 'getNumbersBaseOctal',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/cardinal', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersCardinalQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Spell'],
      description: 'Get the cardinal of the given number',
      operationId: 'getNumbersCardinal',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/currency', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersCurrencyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Spell'],
      description: 'Spells out the number as a currency',
      operationId: 'getNumbersCurrency',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/fact', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersFactQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Number Facts'],
      description: 'Get a random fact about a number',
      operationId: 'getNumbersFact',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/is-cube', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersIsCubeQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Number Checks'],
      description: 'Checks whether a given number is a cube number or not.',
      operationId: 'getNumbersIsCube',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/is-palindrome', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersIsPalindromeQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Number Checks'],
      description: 'Checks whether a given number is a palindrome number or not.',
      operationId: 'getNumbersIsPalindrome',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/is-square', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersIsSquareQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Number Checks'],
      description: 'Checks whether a given number is a square number or not.',
      operationId: 'getNumbersIsSquare',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/is-triangle', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersIsTriangleQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Number Checks'],
      description: 'Checks whether a given number is a triangle number or not.',
      operationId: 'getNumbersIsTriangle',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/nod', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Number of the day'],
      description: 'Get the number of the day for current day',
      operationId: 'getNumbersNod',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/numeral/chinese', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersNumeralChineseQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Number Systems Conversion'],
      description: 'Convert base 10 representation of a given number to chinese numeral.',
      operationId: 'getNumbersNumeralChinese',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/numeral/egyptian', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersNumeralEgyptianQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Number Systems Conversion'],
      description: 'Convert base 10 representation of a given number to egyptian numeral.',
      operationId: 'getNumbersNumeralEgyptian',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/numeral/roman', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersNumeralRomanQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Number Systems Conversion'],
      description: 'Convert base 10 representation of a given number to roman numeral.',
      operationId: 'getNumbersNumeralRoman',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/ordinal', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersOrdinalQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Spell'],
      description: 'Get the ordinal of the given number',
      operationId: 'getNumbersOrdinal',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/pi', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersPiQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['PI'],
      description: 'Get digits of pi (Ï€)',
      operationId: 'getNumbersPi',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/prime/factors', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersPrimeFactorsQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Prime'],
      description: 'Get the prime factors of a given number.',
      operationId: 'getNumbersPrimeFactors',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/prime/is-fermat-prime', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersPrimeIsFermatPrimeQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a known fermat prime number or not.',
      operationId: 'getNumbersPrimeIsFermatPrime',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/prime/is-fibonacci-prime', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersPrimeIsFibonacciPrimeQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a known fibonacci prime number or not.',
      operationId: 'getNumbersPrimeIsFibonacciPrime',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/prime/is-mersenne-prime', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersPrimeIsMersennePrimeQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a known mersenne prime number or not.',
      operationId: 'getNumbersPrimeIsMersennePrime',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/prime/is-partition-prime', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersPrimeIsPartitionPrimeQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a known partition prime number or not.',
      operationId: 'getNumbersPrimeIsPartitionPrime',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/prime/is-pell-prime', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersPrimeIsPellPrimeQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a known pell prime number or not.',
      operationId: 'getNumbersPrimeIsPellPrime',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/prime/is-perfect', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersPrimeIsPerfectQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a perfect number or not.',
      operationId: 'getNumbersPrimeIsPerfect',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/prime/is-prime', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersPrimeIsPrimeQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a known prime number or not.',
      operationId: 'getNumbersPrimeIsPrime',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })
  .get('/numbers/random', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumbersModel.getNumbersRandomQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Number Generation'],
      description: 'Generate random number(s)',
      operationId: 'getNumbersRandom',
      security: [{ 'X-Mathtools-Api-Secret': [] }],
    },
  })

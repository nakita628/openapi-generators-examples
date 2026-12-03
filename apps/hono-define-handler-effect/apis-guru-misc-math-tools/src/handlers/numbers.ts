import { Hono } from 'hono'
import {
  getNumbersBaseHandler,
  getNumbersBaseBinaryHandler,
  getNumbersBaseHexHandler,
  getNumbersBaseOctalHandler,
  getNumbersCardinalHandler,
  getNumbersCurrencyHandler,
  getNumbersFactHandler,
  getNumbersIsCubeHandler,
  getNumbersIsPalindromeHandler,
  getNumbersIsSquareHandler,
  getNumbersIsTriangleHandler,
  getNumbersNodHandler,
  getNumbersNumeralChineseHandler,
  getNumbersNumeralEgyptianHandler,
  getNumbersNumeralRomanHandler,
  getNumbersOrdinalHandler,
  getNumbersPiHandler,
  getNumbersPrimeFactorsHandler,
  getNumbersPrimeIsFermatPrimeHandler,
  getNumbersPrimeIsFibonacciPrimeHandler,
  getNumbersPrimeIsMersennePrimeHandler,
  getNumbersPrimeIsPartitionPrimeHandler,
  getNumbersPrimeIsPellPrimeHandler,
  getNumbersPrimeIsPerfectHandler,
  getNumbersPrimeIsPrimeHandler,
  getNumbersRandomHandler,
} from '../routes'

export const numbersHandler = new Hono()
  .get(
    '/numbers/base',
    getNumbersBaseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/base/binary',
    getNumbersBaseBinaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/base/hex',
    getNumbersBaseHexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/base/octal',
    getNumbersBaseOctalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/cardinal',
    getNumbersCardinalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/currency',
    getNumbersCurrencyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/fact',
    getNumbersFactHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/is-cube',
    getNumbersIsCubeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/is-palindrome',
    getNumbersIsPalindromeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/is-square',
    getNumbersIsSquareHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/is-triangle',
    getNumbersIsTriangleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/nod',
    getNumbersNodHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/numeral/chinese',
    getNumbersNumeralChineseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/numeral/egyptian',
    getNumbersNumeralEgyptianHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/numeral/roman',
    getNumbersNumeralRomanHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/ordinal',
    getNumbersOrdinalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/pi',
    getNumbersPiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/prime/factors',
    getNumbersPrimeFactorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/prime/is-fermat-prime',
    getNumbersPrimeIsFermatPrimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/prime/is-fibonacci-prime',
    getNumbersPrimeIsFibonacciPrimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/prime/is-mersenne-prime',
    getNumbersPrimeIsMersennePrimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/prime/is-partition-prime',
    getNumbersPrimeIsPartitionPrimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/prime/is-pell-prime',
    getNumbersPrimeIsPellPrimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/prime/is-perfect',
    getNumbersPrimeIsPerfectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/prime/is-prime',
    getNumbersPrimeIsPrimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/random',
    getNumbersRandomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

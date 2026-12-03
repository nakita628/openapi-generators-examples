import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const numbersRouter = t.router({
  getNumbersBase: t.procedure
    .input(type({ number: 'number.integer', 'from?': 'number.integer', to: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersBaseBinary: t.procedure
    .input(type({ number: 'number.integer', 'from?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersBaseHex: t.procedure
    .input(type({ number: 'number.integer', 'from?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersBaseOctal: t.procedure
    .input(type({ number: 'number.integer', 'from?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersCardinal: t.procedure
    .input(type({ 'number?': 'number.integer', 'language?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersCurrency: t.procedure
    .input(type({ 'number?': 'number.integer', 'language?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersFact: t.procedure.input(type({ number: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersIsCube: t.procedure.input(type({ 'number?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersIsPalindrome: t.procedure.input(type({ 'number?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersIsSquare: t.procedure.input(type({ 'number?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersIsTriangle: t.procedure.input(type({ 'number?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersNod: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersNumeralChinese: t.procedure.input(type({ 'number?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersNumeralEgyptian: t.procedure.input(type({ 'number?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersNumeralRoman: t.procedure.input(type({ 'number?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersOrdinal: t.procedure.input(type({ 'number?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersPi: t.procedure
    .input(type({ 'from?': 'number.integer', 'to?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeFactors: t.procedure.input(type({ 'number?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersPrimeIsFermatPrime: t.procedure
    .input(type({ 'number?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsFibonacciPrime: t.procedure
    .input(type({ 'number?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsMersennePrime: t.procedure
    .input(type({ 'number?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPartitionPrime: t.procedure
    .input(type({ 'number?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersPrimeIsPellPrime: t.procedure.input(type({ 'number?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersPrimeIsPerfect: t.procedure.input(type({ 'number?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersPrimeIsPrime: t.procedure.input(type({ 'number?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumbersRandom: t.procedure
    .input(type({ 'min?': 'number.integer', 'max?': 'number.integer', 'total?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

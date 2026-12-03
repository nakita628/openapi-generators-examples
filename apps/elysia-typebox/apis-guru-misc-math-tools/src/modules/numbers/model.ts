import { t, type UnwrapSchema } from 'elysia'

export const NumbersModel = {
  getNumbersBaseQuery: t.Object({
    number: t.Integer({ format: 'integer', maximum: 9007199254740991 }),
    from: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
    to: t.Integer({ format: 'integer', maximum: 9007199254740991 }),
  }),
  getNumbersBaseBinaryQuery: t.Object({
    number: t.Integer({ format: 'integer', maximum: 9007199254740991 }),
    from: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersBaseHexQuery: t.Object({
    number: t.Integer({ format: 'integer', maximum: 9007199254740991 }),
    from: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersBaseOctalQuery: t.Object({
    number: t.Integer({ format: 'integer', maximum: 9007199254740991 }),
    from: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersCardinalQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
    language: t.Optional(t.String()),
  }),
  getNumbersCurrencyQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
    language: t.Optional(t.String()),
  }),
  getNumbersFactQuery: t.Object({
    number: t.Integer({ format: 'integer', maximum: 9007199254740991 }),
  }),
  getNumbersIsCubeQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersIsPalindromeQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersIsSquareQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersIsTriangleQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersNumeralChineseQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersNumeralEgyptianQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersNumeralRomanQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersOrdinalQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersPiQuery: t.Object({
    from: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
    to: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersPrimeFactorsQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersPrimeIsFermatPrimeQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersPrimeIsFibonacciPrimeQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersPrimeIsMersennePrimeQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersPrimeIsPartitionPrimeQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersPrimeIsPellPrimeQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersPrimeIsPerfectQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersPrimeIsPrimeQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getNumbersRandomQuery: t.Object({
    min: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
    max: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
} as const

export type NumbersModel = {
  [k in keyof typeof NumbersModel]: UnwrapSchema<(typeof NumbersModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'

export const MutualFundsModel = {
  GetMutualFundsFamilyQuery: t.Object({
    fund_family: t.Optional(t.String()),
    country: t.Optional(t.String()),
  }),
  GetMutualFundsListQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    cik: t.Optional(t.String()),
    country: t.Optional(t.String()),
    fund_family: t.Optional(t.String()),
    fund_type: t.Optional(t.String()),
    performance_rating: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    risk_rating: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    format: t.Optional(t.UnionEnum(['JSON', 'CSV'], { default: 'JSON' })),
    delimiter: t.Optional(t.String({ default: ';' })),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 100 })),
  }),
  GetMutualFundsTypeQuery: t.Object({
    fund_type: t.Optional(t.String()),
    country: t.Optional(t.String()),
  }),
  GetMutualFundsWorldQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    country: t.Optional(t.String()),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
  }),
  GetMutualFundsWorldCompositionQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    country: t.Optional(t.String()),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
  }),
  GetMutualFundsWorldPerformanceQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    country: t.Optional(t.String()),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
  }),
  GetMutualFundsWorldPurchaseInfoQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    country: t.Optional(t.String()),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
  }),
  GetMutualFundsWorldRatingsQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    country: t.Optional(t.String()),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
  }),
  GetMutualFundsWorldRiskQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    country: t.Optional(t.String()),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
  }),
  GetMutualFundsWorldSummaryQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    country: t.Optional(t.String()),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
  }),
  GetMutualFundsWorldSustainabilityQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    country: t.Optional(t.String()),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
  }),
} as const

export type MutualFundsModel = {
  [k in keyof typeof MutualFundsModel]: UnwrapSchema<(typeof MutualFundsModel)[k]>
}

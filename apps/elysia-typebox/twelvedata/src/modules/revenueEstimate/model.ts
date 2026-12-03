import { t, type UnwrapSchema } from 'elysia'

export const RevenueEstimateModel = {
  GetRevenueEstimateQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    country: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
  }),
} as const

export type RevenueEstimateModel = {
  [k in keyof typeof RevenueEstimateModel]: UnwrapSchema<(typeof RevenueEstimateModel)[k]>
}

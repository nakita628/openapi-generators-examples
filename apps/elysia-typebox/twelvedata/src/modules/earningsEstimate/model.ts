import { t, type UnwrapSchema } from 'elysia'

export const EarningsEstimateModel = {
  GetEarningsEstimateQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    country: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
  }),
} as const

export type EarningsEstimateModel = {
  [k in keyof typeof EarningsEstimateModel]: UnwrapSchema<(typeof EarningsEstimateModel)[k]>
}

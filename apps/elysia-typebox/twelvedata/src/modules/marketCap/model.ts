import { t, type UnwrapSchema } from 'elysia'

export const MarketCapModel = {
  GetMarketCapQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
  }),
} as const

export type MarketCapModel = {
  [k in keyof typeof MarketCapModel]: UnwrapSchema<(typeof MarketCapModel)[k]>
}

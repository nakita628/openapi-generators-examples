import { t, type UnwrapSchema } from 'elysia'

export const MarketMoversModel = {
  GetMarketMoversParams: t.Object({
    market: t.UnionEnum(['stocks', 'etf', 'mutual_funds', 'forex', 'crypto'], {
      default: undefined,
    }),
  }),
  GetMarketMoversQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['gainers', 'losers'], { default: 'gainers' })),
    outputsize: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 50, default: 30 })),
    country: t.Optional(t.String({ default: 'USA' })),
    price_greater_than: t.Optional(t.String()),
    dp: t.Optional(t.String({ default: '5' })),
  }),
} as const

export type MarketMoversModel = {
  [k in keyof typeof MarketMoversModel]: UnwrapSchema<(typeof MarketMoversModel)[k]>
}

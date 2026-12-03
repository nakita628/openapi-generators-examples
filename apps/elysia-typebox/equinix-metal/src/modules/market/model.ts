import { t, type UnwrapSchema } from 'elysia'

export const MarketModel = {
  findSpotMarketPricesQuery: t.Object({
    facility: t.Optional(t.String()),
    plan: t.Optional(t.String()),
  }),
  findSpotMarketPricesHistoryQuery: t.Object({
    facility: t.String(),
    plan: t.String(),
    metro: t.Optional(t.String()),
    from: t.String(),
    until: t.String(),
  }),
  findMetroSpotMarketPricesQuery: t.Object({
    metro: t.Optional(t.String()),
    plan: t.Optional(t.String()),
  }),
} as const

export type MarketModel = { [k in keyof typeof MarketModel]: UnwrapSchema<(typeof MarketModel)[k]> }

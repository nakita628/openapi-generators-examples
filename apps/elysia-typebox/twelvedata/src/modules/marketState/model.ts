import { t, type UnwrapSchema } from 'elysia'
import { MarketStateResponseItemSchema } from '../../components/schemas'

export const MarketStateModel = {
  GetMarketStateQuery: t.Object({
    exchange: t.Optional(t.String()),
    code: t.Optional(t.String()),
    country: t.Optional(t.String()),
  }),
  GetMarketStateResponse200: t.Array(MarketStateResponseItemSchema),
} as const

export type MarketStateModel = {
  [k in keyof typeof MarketStateModel]: UnwrapSchema<(typeof MarketStateModel)[k]>
}

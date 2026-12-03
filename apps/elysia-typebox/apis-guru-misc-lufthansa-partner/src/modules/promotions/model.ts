import { t, type UnwrapSchema } from 'elysia'

export const PromotionsModel = {
  PriceOffersParams: t.Object({ origin: t.String(), destination: t.String() }),
  PriceOffersQuery: t.Object({
    departureDate: t.String(),
    returnDate: t.String(),
    service: t.Optional(t.String({ default: 'amadeusBestPrice' })),
  }),
  PriceOffersResponse200: t.String(),
} as const

export type PromotionsModel = {
  [k in keyof typeof PromotionsModel]: UnwrapSchema<(typeof PromotionsModel)[k]>
}

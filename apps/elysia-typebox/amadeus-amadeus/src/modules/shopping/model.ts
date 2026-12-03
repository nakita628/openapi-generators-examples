import { t, type UnwrapSchema } from 'elysia'

export const ShoppingModel = {
  getFlightOffersQuery: t.Object({
    originLocationCode: t.String({ pattern: '[A-Z]{3}' }),
    destinationLocationCode: t.String({ pattern: '[A-Z]{3}' }),
    departureDate: t.Date(),
    returnDate: t.Optional(t.Date()),
    adults: t.Integer({ minimum: 1, maximum: 9, default: 1 }),
    children: t.Optional(t.Integer({ minimum: 0, maximum: 9 })),
    infants: t.Optional(t.Integer({ minimum: 0, maximum: 9 })),
    travelClass: t.Optional(
      t.UnionEnum(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST'], { default: undefined }),
    ),
    includedAirlineCodes: t.Optional(t.String({ pattern: '[0-9A-Z]{2}' })),
    excludedAirlineCodes: t.Optional(t.String({ pattern: '[0-9A-Z]{2}' })),
    nonStop: t.Optional(t.Boolean({ default: false })),
    currencyCode: t.Optional(t.String({ pattern: '[A-Z]{3}' })),
    maxPrice: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    max: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 250 })),
  }),
  searchFlightOffersHeaders: t.Object({ 'x-http-method-override': t.String({ default: 'GET' }) }),
} as const

export type ShoppingModel = {
  [k in keyof typeof ShoppingModel]: UnwrapSchema<(typeof ShoppingModel)[k]>
}

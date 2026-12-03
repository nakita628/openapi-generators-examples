import { t, type UnwrapSchema } from 'elysia'

export const AnalyticsModel = {
  getItineraryPriceMetricsQuery: t.Object({
    originIataCode: t.String({ pattern: '[a-zA-Z]{3}', minLength: 3, maxLength: 3 }),
    destinationIataCode: t.String({ pattern: '[a-zA-Z]{3}', minLength: 3, maxLength: 3 }),
    departureDate: t.String(),
    currencyCode: t.Optional(
      t.String({ pattern: '[a-zA-Z]{3}', minLength: 3, maxLength: 3, default: 'EUR' }),
    ),
    oneWay: t.Optional(t.Boolean({ default: 'false' })),
  }),
} as const

export type AnalyticsModel = {
  [k in keyof typeof AnalyticsModel]: UnwrapSchema<(typeof AnalyticsModel)[k]>
}

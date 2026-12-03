import { Elysia, t } from 'elysia'
import { AnalyticsModel } from './model'

export const analytics = new Elysia().get('/analytics/itinerary-price-metrics', ({ query }) => { throw new Error('Not implemented') }, {
  query: AnalyticsModel.getItineraryPriceMetricsQuery,
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: {
    tags: ['price-metrics'],
    summary: 'GET itinerary price metric',
    operationId: 'get-itinerary-price-metrics',
  },
})

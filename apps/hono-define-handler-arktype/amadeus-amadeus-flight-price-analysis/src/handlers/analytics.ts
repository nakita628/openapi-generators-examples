import { Hono } from 'hono'
import { getAnalyticsItineraryPriceMetricsHandler } from '../routes'

export const analyticsHandler = new Hono().get(
  '/analytics/itinerary-price-metrics',
  getAnalyticsItineraryPriceMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

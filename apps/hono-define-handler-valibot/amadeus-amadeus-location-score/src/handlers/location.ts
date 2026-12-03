import { Hono } from 'hono'
import { getLocationAnalyticsCategoryRatedAreasHandler } from '../routes'

export const locationHandler = new Hono().get(
  '/location/analytics/category-rated-areas',
  getLocationAnalyticsCategoryRatedAreasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { getReferenceDataRecommendedLocationsHandler } from '../routes'

export const referenceDataHandler = new Hono().get(
  '/reference-data/recommended-locations',
  getReferenceDataRecommendedLocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

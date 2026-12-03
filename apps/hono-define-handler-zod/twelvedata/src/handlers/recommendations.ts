import { Hono } from 'hono'
import { getRecommendationsHandler } from '../routes'

export const recommendationsHandler = new Hono().get(
  '/recommendations',
  getRecommendationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

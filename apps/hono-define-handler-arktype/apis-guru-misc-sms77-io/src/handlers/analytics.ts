import { Hono } from 'hono'
import { getAnalyticsHandler } from '../routes'

export const analyticsHandler = new Hono().get(
  '/analytics',
  getAnalyticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

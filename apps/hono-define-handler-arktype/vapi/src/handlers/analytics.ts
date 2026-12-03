import { Hono } from 'hono'
import { postAnalyticsHandler } from '../routes'

export const analyticsHandler = new Hono().post(
  '/analytics',
  postAnalyticsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

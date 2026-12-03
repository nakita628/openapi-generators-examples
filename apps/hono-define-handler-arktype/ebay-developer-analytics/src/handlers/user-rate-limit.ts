import { Hono } from 'hono'
import { getUserRateLimitIndexHandler } from '../routes'

export const userRateLimitHandler = new Hono().get(
  '/user_rate_limit/',
  getUserRateLimitIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

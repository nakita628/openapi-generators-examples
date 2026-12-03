import { Hono } from 'hono'
import { getRateLimitIndexHandler } from '../routes'

export const rateLimitHandler = new Hono().get(
  '/rate_limit/',
  getRateLimitIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

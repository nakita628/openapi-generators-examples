import { Hono } from 'hono'
import { getRateLimitsHandler } from '../routes'

export const rateLimitsHandler = new Hono().get(
  '/rate_limits',
  getRateLimitsHandler(async (c) => { throw new Error('Not implemented') }),
)

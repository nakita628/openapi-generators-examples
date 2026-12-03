import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userRateLimitHandler = new Hono().get(
  '/user_rate_limit/',
  sValidator('query', type({ 'api_context?': 'string', 'api_name?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)

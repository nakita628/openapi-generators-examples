import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rateLimitHandler = new Hono().get(
  '/rate_limit/',
  sValidator('query', type({ 'api_context?': 'string', 'api_name?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)

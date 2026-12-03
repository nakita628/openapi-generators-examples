import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const subscriptionHandler = new Hono().get(
  '/subscription',
  sValidator('query', type({ 'limit?': 'string', 'continuation_token?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)

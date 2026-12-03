import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const marketStateHandler = new Hono().get(
  '/market_state',
  sValidator('query', type({ 'exchange?': 'string', 'code?': 'string', 'country?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)

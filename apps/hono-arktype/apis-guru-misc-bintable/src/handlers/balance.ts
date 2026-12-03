import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const balanceHandler = new Hono().get(
  '/balance',
  sValidator('query', type({ api_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

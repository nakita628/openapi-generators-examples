import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const songHandler = new Hono().get(
  '/song/search',
  sValidator('query', type({ query: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

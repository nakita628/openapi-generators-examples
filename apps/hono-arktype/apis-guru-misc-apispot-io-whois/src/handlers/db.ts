import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dbHandler = new Hono().get(
  '/db',
  sValidator('query', type({ query: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

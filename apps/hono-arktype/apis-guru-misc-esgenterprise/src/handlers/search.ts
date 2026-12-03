import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const searchHandler = new Hono().get(
  '/search',
  sValidator('query', type({ q: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono().get(
  '/api/v1/suggest',
  sValidator('query', type({ term: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

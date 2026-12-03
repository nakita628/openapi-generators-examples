import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const indexExistsHandler = new Hono().get(
  '/indexExists',
  sValidator('query', type({ indexName: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

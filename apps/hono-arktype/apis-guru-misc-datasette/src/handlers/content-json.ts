import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const contentJsonHandler = new Hono().get(
  '/content.json',
  sValidator('query', type({ sql: 'string', _shape: "'array'" })),
  (c) => { throw new Error('Not implemented') },
)

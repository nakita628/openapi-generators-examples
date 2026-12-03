import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const antichessHandler = new Hono().get(
  '/antichess',
  sValidator('query', type({ fen: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

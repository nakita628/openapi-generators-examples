import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const explorerHandler = new Hono().get(
  '/explorer',
  sValidator('query', type({ 'sql?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cartScriptDeleteJsonHandler = new Hono().delete(
  '/cart.script.delete.json',
  sValidator('query', type({ id: 'string', 'store_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)

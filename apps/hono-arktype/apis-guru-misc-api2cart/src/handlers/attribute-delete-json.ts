import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const attributeDeleteJsonHandler = new Hono().delete(
  '/attribute.delete.json',
  sValidator('query', type({ 'store_id?': 'string', id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

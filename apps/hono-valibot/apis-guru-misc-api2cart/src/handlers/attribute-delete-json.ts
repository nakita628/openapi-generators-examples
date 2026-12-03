import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const attributeDeleteJsonHandler = new Hono().delete(
  '/attribute.delete.json',
  sValidator('query', v.object({ store_id: v.optional(v.string()), id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

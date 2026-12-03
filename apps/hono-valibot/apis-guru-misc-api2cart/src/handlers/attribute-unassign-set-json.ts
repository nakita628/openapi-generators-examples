import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const attributeUnassignSetJsonHandler = new Hono().post(
  '/attribute.unassign.set.json',
  sValidator('query', v.object({ id: v.string(), attribute_set_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

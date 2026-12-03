import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const attributeAssignSetJsonHandler = new Hono().post(
  '/attribute.assign.set.json',
  sValidator(
    'query',
    v.object({ id: v.string(), group_id: v.optional(v.string()), attribute_set_id: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)

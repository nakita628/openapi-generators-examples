import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const attributeAssignGroupJsonHandler = new Hono().post(
  '/attribute.assign.group.json',
  sValidator(
    'query',
    v.object({ id: v.string(), group_id: v.string(), attribute_set_id: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)

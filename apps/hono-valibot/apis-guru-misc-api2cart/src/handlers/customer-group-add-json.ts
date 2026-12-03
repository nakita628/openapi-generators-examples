import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const customerGroupAddJsonHandler = new Hono().post(
  '/customer.group.add.json',
  sValidator(
    'query',
    v.object({
      name: v.string(),
      store_id: v.optional(v.string()),
      stores_ids: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

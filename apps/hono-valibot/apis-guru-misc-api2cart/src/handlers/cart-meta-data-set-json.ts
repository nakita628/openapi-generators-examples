import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cartMetaDataSetJsonHandler = new Hono().post(
  '/cart.meta_data.set.json',
  sValidator(
    'query',
    v.object({
      entity_id: v.string(),
      entity: v.optional(v.string(), 'product'),
      store_id: v.optional(v.string()),
      key: v.string(),
      value: v.string(),
      namespace: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

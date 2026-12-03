import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cartMetaDataUnsetJsonHandler = new Hono().delete(
  '/cart.meta_data.unset.json',
  sValidator(
    'query',
    v.object({
      entity_id: v.string(),
      entity: v.optional(v.string(), 'product'),
      store_id: v.optional(v.string()),
      key: v.string(),
      id: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cartInfoJsonHandler = new Hono().get(
  '/cart.info.json',
  sValidator(
    'query',
    v.object({
      params: v.optional(v.string(), 'store_name,store_url,db_prefix'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

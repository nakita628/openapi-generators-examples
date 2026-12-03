import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cartConfigJsonHandler = new Hono().get(
  '/cart.config.json',
  sValidator(
    'query',
    v.object({
      params: v.optional(v.string(), 'store_name,store_url,db_prefix'),
      exclude: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

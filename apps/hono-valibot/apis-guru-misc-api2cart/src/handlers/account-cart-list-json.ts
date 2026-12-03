import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const accountCartListJsonHandler = new Hono().get(
  '/account.cart.list.json',
  sValidator(
    'query',
    v.object({
      params: v.optional(v.string(), 'force_all'),
      exclude: v.optional(v.string()),
      request_from_date: v.optional(v.string()),
      request_to_date: v.optional(v.string()),
      store_url: v.optional(v.string()),
      store_key: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

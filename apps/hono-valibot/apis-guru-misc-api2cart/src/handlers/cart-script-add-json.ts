import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cartScriptAddJsonHandler = new Hono().post(
  '/cart.script.add.json',
  sValidator(
    'query',
    v.object({
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      html: v.optional(v.string()),
      src: v.optional(v.string()),
      load_method: v.optional(v.string()),
      scope: v.optional(v.string(), 'storefront'),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

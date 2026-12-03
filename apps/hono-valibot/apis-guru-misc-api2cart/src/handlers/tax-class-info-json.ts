import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const taxClassInfoJsonHandler = new Hono().get(
  '/tax.class.info.json',
  sValidator(
    'query',
    v.object({
      tax_class_id: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      params: v.optional(v.string(), 'tax_class_id,name,avail'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

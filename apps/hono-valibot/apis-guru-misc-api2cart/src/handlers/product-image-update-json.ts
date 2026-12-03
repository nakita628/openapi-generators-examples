import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productImageUpdateJsonHandler = new Hono().put(
  '/product.image.update.json',
  sValidator(
    'query',
    v.object({
      product_id: v.string(),
      image_name: v.optional(v.string()),
      type: v.optional(v.string(), 'additional'),
      label: v.optional(v.string()),
      position: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      id: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      hidden: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productAttributeValueSetJsonHandler = new Hono().post(
  '/product.attribute.value.set.json',
  sValidator(
    'query',
    v.object({
      product_id: v.string(),
      attribute_id: v.optional(v.string()),
      attribute_group_id: v.optional(v.string()),
      attribute_name: v.optional(v.string()),
      value: v.optional(v.string()),
      value_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      lang_id: v.optional(v.string()),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productAttributeValueSetJsonHandler = new Hono().post(
  '/product.attribute.value.set.json',
  sValidator(
    'query',
    z.object({
      product_id: z.string(),
      attribute_id: z.string().exactOptional(),
      attribute_group_id: z.string().exactOptional(),
      attribute_name: z.string().exactOptional(),
      value: z.string().exactOptional(),
      value_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      lang_id: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

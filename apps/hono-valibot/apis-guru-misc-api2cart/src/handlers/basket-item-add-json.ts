import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const basketItemAddJsonHandler = new Hono().post(
  '/basket.item.add.json',
  sValidator(
    'query',
    v.object({
      customer_id: v.string(),
      product_id: v.string(),
      variant_id: v.optional(v.string()),
      quantity: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

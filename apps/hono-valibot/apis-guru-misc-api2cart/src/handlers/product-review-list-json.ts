import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productReviewListJsonHandler = new Hono().get(
  '/product.review.list.json',
  sValidator(
    'query',
    v.object({
      start: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      page_cursor: v.optional(v.string()),
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      product_id: v.string(),
      ids: v.optional(v.string()),
      store_id: v.optional(v.string()),
      status: v.optional(v.string()),
      params: v.optional(
        v.string(),
        'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
      ),
      exclude: v.optional(v.string()),
      response_fields: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

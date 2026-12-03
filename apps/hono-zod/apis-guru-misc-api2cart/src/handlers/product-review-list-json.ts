import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productReviewListJsonHandler = new Hono().get(
  '/product.review.list.json',
  sValidator(
    'query',
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      product_id: z.string(),
      ids: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      status: z.string().exactOptional(),
      params: z
        .string()
        .default(
          'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
        )
        .exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

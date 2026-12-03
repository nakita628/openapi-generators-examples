import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const orderTransactionListJsonHandler = new Hono().get(
  '/order.transaction.list.json',
  sValidator(
    'query',
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      order_ids: z.string(),
      store_id: z.string().exactOptional(),
      params: z.string().default('id,order_id,amount,description').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      page_cursor: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

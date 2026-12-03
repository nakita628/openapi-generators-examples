import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const orderAbandonedListJsonHandler = new Hono().get(
  '/order.abandoned.list.json',
  sValidator(
    'query',
    z.object({
      customer_id: z.string().exactOptional(),
      customer_email: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      skip_empty_email: z.stringbool().default(false).exactOptional(),
      store_id: z.string().exactOptional(),
      page_cursor: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      params: z.string().default('customer,totals,items').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

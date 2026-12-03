import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const subscriberListJsonHandler = new Hono().get(
  '/subscriber.list.json',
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
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      subscribed: z.stringbool().exactOptional(),
      store_id: z.string().exactOptional(),
      email: z.string().exactOptional(),
      params: z.string().default('force_all').exactOptional(),
      exclude: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      page_cursor: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const recentItemsHandler = new Hono().get(
  '/recent_items',
  sValidator(
    'query',
    z.object({
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      marker: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

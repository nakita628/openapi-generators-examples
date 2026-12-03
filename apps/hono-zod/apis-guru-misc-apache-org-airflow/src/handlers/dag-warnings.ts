import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dagWarningsHandler = new Hono().get(
  '/dagWarnings',
  sValidator(
    'query',
    z.object({
      dag_id: z.string().exactOptional(),
      warning_type: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      order_by: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

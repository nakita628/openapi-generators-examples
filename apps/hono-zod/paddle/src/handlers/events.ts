import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EventTypeNameSchema } from '../components'

export const eventsHandler = new Hono().get(
  '/events',
  sValidator(
    'query',
    z.object({
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      event_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EventTypeNameSchema),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      to: z.string().exactOptional(),
      from: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)

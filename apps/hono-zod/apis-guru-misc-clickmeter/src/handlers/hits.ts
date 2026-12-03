import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hitsHandler = new Hono().get(
  '/hits',
  sValidator(
    'query',
    z.object({
      timeframe: z.enum([
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'custom',
      ]),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      fromDay: z.string().exactOptional(),
      toDay: z.string().exactOptional(),
      filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

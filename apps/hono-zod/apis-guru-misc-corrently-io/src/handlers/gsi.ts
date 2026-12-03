import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const gsiHandler = new Hono()
  .get(
    '/gsi/bestHour',
    sValidator(
      'query',
      z.object({
        zip: z.string().exactOptional(),
        key: z.string().exactOptional(),
        timeframe: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        hours: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gsi/dispatch',
    sValidator(
      'query',
      z.object({ zip: z.string().exactOptional(), key: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gsi/marketdata',
    sValidator('query', z.object({ zip: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gsi/prediction',
    sValidator(
      'query',
      z.object({ zip: z.string().exactOptional(), key: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

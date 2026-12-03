import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const forecastSubmissionsHandler = new Hono().get(
  '/forecast-submissions/2026-09/events',
  sValidator(
    'query',
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .meta({ examples: [null] })
        .exactOptional(),
      occurredAfter: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      occurredBefore: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

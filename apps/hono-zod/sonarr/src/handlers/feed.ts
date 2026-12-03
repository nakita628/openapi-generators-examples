import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const feedHandler = new Hono().get(
  '/feed/v3/calendar/sonarr.ics',
  sValidator(
    'query',
    z.object({
      pastDays: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(7)
        .exactOptional(),
      futureDays: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(28)
        .exactOptional(),
      tags: z.string().default('').exactOptional(),
      unmonitored: z.stringbool().default(false).exactOptional(),
      premieresOnly: z.stringbool().default(false).exactOptional(),
      asAllDay: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

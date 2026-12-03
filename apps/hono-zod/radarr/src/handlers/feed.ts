import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CalendarReleaseTypeSchema } from '../components'

export const feedHandler = new Hono().get(
  '/feed/v3/calendar/radarr.ics',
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
      releaseTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CalendarReleaseTypeSchema),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const feedHandler = new Hono().get(
  '/feed/v3/calendar/sonarr.ics',
  describeRoute({ tags: ['CalendarFeed'], responses: { '200': { description: 'OK' } } }),
  validator(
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

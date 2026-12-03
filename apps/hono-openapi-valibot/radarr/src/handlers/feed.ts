import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CalendarReleaseTypeSchema } from '../components'

export const feedHandler = new Hono().get(
  '/feed/v3/calendar/radarr.ics',
  describeRoute({ tags: ['CalendarFeed'], responses: { '204': { description: 'No Content' } } }),
  validator(
    'query',
    v.object({
      pastDays: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '7',
        ),
        v.metadata({ default: 7 }),
      ),
      futureDays: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '28',
        ),
        v.metadata({ default: 28 }),
      ),
      tags: v.optional(v.string(), ''),
      unmonitored: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      releaseTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CalendarReleaseTypeSchema),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

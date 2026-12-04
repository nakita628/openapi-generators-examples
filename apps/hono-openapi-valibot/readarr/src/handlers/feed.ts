import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const feedHandler = new Hono().get(
  '/feed/v1/calendar/readarr.ics',
  describeRoute({ tags: ['CalendarFeed'], responses: { '200': { description: 'OK' } } }),
  validator(
    'query',
    v.object({
      pastDays: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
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
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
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
      tagList: v.optional(v.string(), ''),
      unmonitored: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          'false',
        ),
        v.metadata({ default: false }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

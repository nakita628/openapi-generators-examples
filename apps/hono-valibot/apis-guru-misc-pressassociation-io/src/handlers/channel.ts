import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const channelHandler = new Hono()
  .get(
    '/channel',
    sValidator(
      'query',
      v.object({
        platformId: v.optional(v.string(), 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3'),
        regionId: v.optional(v.string(), 'afa4f624-da9b-54ce-b514-570345dbbdce'),
        aliases: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        date: v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15'),
        scheduleStart: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
        scheduleEnd: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
        scheduleUpdatedSince: v.optional(
          v.pipe(v.string(), v.regex(/date-time/)),
          '2015-05-05T00:00:00',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/:channelId',
    sValidator('param', v.object({ channelId: v.string() })),
    sValidator(
      'query',
      v.object({
        aliases: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

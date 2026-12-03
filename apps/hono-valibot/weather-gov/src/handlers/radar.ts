import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ISO8601DurationSchema, ISO8601IntervalSchema } from '../components'

export const radarHandler = new Hono()
  .get(
    '/radar/servers',
    sValidator('query', v.partial(v.object({ reportingHost: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/servers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ reportingHost: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/spgds',
    sValidator('query', v.partial(v.object({ published: ISO8601IntervalSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations',
    sValidator(
      'query',
      v.partial(
        v.object({
          stationType: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]+$/))),
          ),
          reportingHost: v.string(),
          host: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations/:stationId',
    sValidator('param', v.object({ stationId: v.string() })),
    sValidator('query', v.partial(v.object({ reportingHost: v.string(), host: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations/:stationId/alarms',
    sValidator('param', v.object({ stationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/queues/:host',
    sValidator('param', v.object({ host: v.picklist(['rds', 'tds']) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50000),
          ),
          arrived: ISO8601IntervalSchema,
          created: ISO8601IntervalSchema,
          published: ISO8601IntervalSchema,
          station: v.string(),
          type: v.string(),
          feed: v.string(),
          resolution: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/profilers/:stationId',
    sValidator('param', v.object({ stationId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ time: ISO8601IntervalSchema, interval: ISO8601DurationSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ISO8601DurationSchema, ISO8601IntervalSchema } from '../components'

export const radarHandler = new Hono()
  .get('/radar/servers', sValidator('query', type({ 'reportingHost?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/radar/servers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'reportingHost?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/spgds',
    sValidator('query', type({ 'published?': ISO8601IntervalSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations',
    sValidator(
      'query',
      type({
        'stationType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[A-Za-z0-9-]+$/)).array(),
        ),
        'reportingHost?': 'string',
        'host?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations/:stationId',
    sValidator('param', type({ stationId: 'string' })),
    sValidator('query', type({ 'reportingHost?': 'string', 'host?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations/:stationId/alarms',
    sValidator('param', type({ stationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/queues/:host',
    sValidator('param', type({ host: "'rds' | 'tds'" })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        'arrived?': ISO8601IntervalSchema,
        'created?': ISO8601IntervalSchema,
        'published?': ISO8601IntervalSchema,
        'station?': 'string',
        'type?': 'string',
        'feed?': 'string',
        'resolution?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/profilers/:stationId',
    sValidator('param', type({ stationId: 'string' })),
    sValidator(
      'query',
      type({ 'time?': ISO8601IntervalSchema, 'interval?': ISO8601DurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

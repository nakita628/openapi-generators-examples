import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ISO8601DurationSchema, ISO8601IntervalSchema } from '../components'

export const radarHandler = new Hono()
  .get(
    '/radar/servers',
    tbValidator('query', Type.Object({ reportingHost: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/servers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ reportingHost: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/spgds',
    tbValidator('query', Type.Object({ published: Type.Optional(ISO8601IntervalSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations',
    tbValidator(
      'query',
      Type.Object({
        stationType: Type.Optional(Type.Array(Type.String({ pattern: '^[A-Za-z0-9-]+$' }))),
        reportingHost: Type.Optional(Type.String()),
        host: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations/:stationId',
    tbValidator('param', Type.Object({ stationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        reportingHost: Type.Optional(Type.String()),
        host: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations/:stationId/alarms',
    tbValidator('param', Type.Object({ stationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/queues/:host',
    tbValidator(
      'param',
      Type.Object({ host: Type.Union([Type.Literal('rds'), Type.Literal('tds')]) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        arrived: Type.Optional(ISO8601IntervalSchema),
        created: Type.Optional(ISO8601IntervalSchema),
        published: Type.Optional(ISO8601IntervalSchema),
        station: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        feed: Type.Optional(Type.String()),
        resolution: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/profilers/:stationId',
    tbValidator('param', Type.Object({ stationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        time: Type.Optional(ISO8601IntervalSchema),
        interval: Type.Optional(ISO8601DurationSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

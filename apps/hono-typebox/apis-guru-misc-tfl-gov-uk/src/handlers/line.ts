import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const lineHandler = new Hono()
  .get('/Line/Meta/DisruptionCategories', (c) => { throw new Error('Not implemented') })
  .get('/Line/Meta/Modes', (c) => { throw new Error('Not implemented') })
  .get('/Line/Meta/ServiceTypes', (c) => { throw new Error('Not implemented') })
  .get('/Line/Meta/Severity', (c) => { throw new Error('Not implemented') })
  .get(
    '/Line/Mode/:modes',
    tbValidator('param', Type.Object({ modes: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Mode/:modes/Disruption',
    tbValidator('param', Type.Object({ modes: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Mode/:modes/Route',
    tbValidator('param', Type.Object({ modes: Type.Array(Type.String()) })),
    tbValidator(
      'query',
      Type.Object({
        serviceTypes: Type.Optional(
          Type.Array(Type.Union([Type.Literal('Regular'), Type.Literal('Night')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Mode/:modes/Status',
    tbValidator('param', Type.Object({ modes: Type.Array(Type.String()) })),
    tbValidator(
      'query',
      Type.Object({
        detail: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        severityLevel: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Route',
    tbValidator(
      'query',
      Type.Object({
        serviceTypes: Type.Optional(
          Type.Array(Type.Union([Type.Literal('Regular'), Type.Literal('Night')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Search/:query',
    tbValidator('param', Type.Object({ query: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        modes: Type.Optional(Type.Array(Type.String())),
        serviceTypes: Type.Optional(
          Type.Array(Type.Union([Type.Literal('Regular'), Type.Literal('Night')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Status/:severity',
    tbValidator(
      'param',
      Type.Object({
        severity: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:ids',
    tbValidator('param', Type.Object({ ids: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:ids/Arrivals/:stopPointId',
    tbValidator(
      'param',
      Type.Object({ ids: Type.Array(Type.String()), stopPointId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(
          Type.Union([Type.Literal('inbound'), Type.Literal('outbound'), Type.Literal('all')]),
        ),
        destinationStationId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:ids/Disruption',
    tbValidator('param', Type.Object({ ids: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:ids/Route',
    tbValidator('param', Type.Object({ ids: Type.Array(Type.String()) })),
    tbValidator(
      'query',
      Type.Object({
        serviceTypes: Type.Optional(
          Type.Array(Type.Union([Type.Literal('Regular'), Type.Literal('Night')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:ids/Status',
    tbValidator('param', Type.Object({ ids: Type.Array(Type.String()) })),
    tbValidator(
      'query',
      Type.Object({
        detail: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:ids/Status/:StartDate/to/:EndDate',
    tbValidator(
      'param',
      Type.Object({
        ids: Type.Array(Type.String()),
        StartDate: Type.String(),
        EndDate: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        detail: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        startDate: Type.String(),
        endDate: Type.String(),
        'dateRange.startDate': Type.Optional(Type.String({ format: 'date-time' })),
        'dateRange.endDate': Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:id/Route/Sequence/:direction',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        direction: Type.Union([
          Type.Literal('inbound'),
          Type.Literal('outbound'),
          Type.Literal('all'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        serviceTypes: Type.Optional(
          Type.Array(Type.Union([Type.Literal('Regular'), Type.Literal('Night')])),
        ),
        excludeCrowding: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:id/StopPoints',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        tflOperatedNationalRailStationsOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:id/Timetable/:fromStopPointId',
    tbValidator('param', Type.Object({ fromStopPointId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:id/Timetable/:fromStopPointId/to/:toStopPointId',
    tbValidator(
      'param',
      Type.Object({
        fromStopPointId: Type.String(),
        id: Type.String(),
        toStopPointId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

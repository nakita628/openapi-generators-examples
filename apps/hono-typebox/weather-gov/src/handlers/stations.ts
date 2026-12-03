import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AreaCodeSchema, DateSchema, TimeSchema } from '../components'

export const stationsHandler = new Hono()
  .get(
    '/stations/:stationId/observations',
    tbValidator('param', Type.Object({ stationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        cursor: Type.Optional(Type.String()),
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
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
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
    '/stations/:stationId/observations/latest',
    tbValidator('param', Type.Object({ stationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        require_qc: Type.Optional(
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
    '/stations/:stationId/observations/:time',
    tbValidator(
      'param',
      Type.Object({ stationId: Type.String(), time: Type.String({ format: 'date-time' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations/:stationId/tafs',
    tbValidator('param', Type.Object({ stationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations/:stationId/tafs/:date/:time',
    tbValidator(
      'param',
      Type.Object({ stationId: Type.String(), date: DateSchema, time: TimeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        state: Type.Optional(Type.Array(AreaCodeSchema)),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations/:stationId',
    tbValidator('param', Type.Object({ stationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

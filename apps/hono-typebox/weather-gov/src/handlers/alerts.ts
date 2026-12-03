import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AlertIdSchema,
  AlertCertaintySchema,
  AlertSeveritySchema,
  AlertUrgencySchema,
  AreaCodeSchema,
  MarineRegionCodeSchema,
  NWSZoneIDSchema,
  PointStringSchema,
} from '../components'

export const alertsHandler = new Hono()
  .get(
    '/alerts',
    tbValidator(
      'query',
      Type.Object({
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('actual'),
              Type.Literal('exercise'),
              Type.Literal('system'),
              Type.Literal('test'),
              Type.Literal('draft'),
            ]),
          ),
        ),
        message_type: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('alert'), Type.Literal('update'), Type.Literal('cancel')]),
          ),
        ),
        event: Type.Optional(Type.Array(Type.String({ pattern: '^[A-Za-z0-9 ]+$' }))),
        code: Type.Optional(Type.Array(Type.String({ pattern: '^\\w{3}$' }))),
        area: Type.Optional(Type.Array(AreaCodeSchema)),
        point: Type.Optional(PointStringSchema),
        region: Type.Optional(Type.Array(MarineRegionCodeSchema)),
        region_type: Type.Optional(Type.Union([Type.Literal('land'), Type.Literal('marine')])),
        zone: Type.Optional(Type.Array(NWSZoneIDSchema)),
        urgency: Type.Optional(Type.Array(AlertUrgencySchema)),
        severity: Type.Optional(Type.Array(AlertSeveritySchema)),
        certainty: Type.Optional(Type.Array(AlertCertaintySchema)),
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
    '/alerts/active',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('actual'),
              Type.Literal('exercise'),
              Type.Literal('system'),
              Type.Literal('test'),
              Type.Literal('draft'),
            ]),
          ),
        ),
        message_type: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('alert'), Type.Literal('update'), Type.Literal('cancel')]),
          ),
        ),
        event: Type.Optional(Type.Array(Type.String({ pattern: '^[A-Za-z0-9 ]+$' }))),
        code: Type.Optional(Type.Array(Type.String({ pattern: '^\\w{3}$' }))),
        area: Type.Optional(Type.Array(AreaCodeSchema)),
        point: Type.Optional(PointStringSchema),
        region: Type.Optional(Type.Array(MarineRegionCodeSchema)),
        region_type: Type.Optional(Type.Union([Type.Literal('land'), Type.Literal('marine')])),
        zone: Type.Optional(Type.Array(NWSZoneIDSchema)),
        urgency: Type.Optional(Type.Array(AlertUrgencySchema)),
        severity: Type.Optional(Type.Array(AlertSeveritySchema)),
        certainty: Type.Optional(Type.Array(AlertCertaintySchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/active/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/alerts/active/zone/:zoneId',
    tbValidator('param', Type.Object({ zoneId: NWSZoneIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/area/:area',
    tbValidator('param', Type.Object({ area: AreaCodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/region/:region',
    tbValidator('param', Type.Object({ region: MarineRegionCodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/types', (c) => { throw new Error('Not implemented') })
  .get('/alerts/:id', tbValidator('param', Type.Object({ id: AlertIdSchema })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator(
      'query',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'actual' | 'exercise' | 'system' | 'test' | 'draft'").array(),
        ),
        'message_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'alert' | 'update' | 'cancel'").array(),
        ),
        'event?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[A-Za-z0-9 ]+$/)).array(),
        ),
        'code?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^\w{3}$/)).array(),
        ),
        'area?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AreaCodeSchema).array(),
        ),
        'point?': PointStringSchema,
        'region?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MarineRegionCodeSchema).array(),
        ),
        'region_type?': "'land' | 'marine'",
        'zone?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(NWSZoneIDSchema).array(),
        ),
        'urgency?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlertUrgencySchema).array(),
        ),
        'severity?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlertSeveritySchema).array(),
        ),
        'certainty?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlertCertaintySchema).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active',
    sValidator(
      'query',
      type({
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'actual' | 'exercise' | 'system' | 'test' | 'draft'").array(),
        ),
        'message_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'alert' | 'update' | 'cancel'").array(),
        ),
        'event?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[A-Za-z0-9 ]+$/)).array(),
        ),
        'code?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^\w{3}$/)).array(),
        ),
        'area?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AreaCodeSchema).array(),
        ),
        'point?': PointStringSchema,
        'region?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MarineRegionCodeSchema).array(),
        ),
        'region_type?': "'land' | 'marine'",
        'zone?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(NWSZoneIDSchema).array(),
        ),
        'urgency?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlertUrgencySchema).array(),
        ),
        'severity?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlertSeveritySchema).array(),
        ),
        'certainty?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlertCertaintySchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/active/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/alerts/active/zone/:zoneId',
    sValidator('param', type({ zoneId: NWSZoneIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/active/area/:area', sValidator('param', type({ area: AreaCodeSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/alerts/active/region/:region',
    sValidator('param', type({ region: MarineRegionCodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/types', (c) => { throw new Error('Not implemented') })
  .get('/alerts/:id', sValidator('param', type({ id: AlertIdSchema })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['actual', 'exercise', 'system', 'test', 'draft'])),
          ),
        ),
        message_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['alert', 'update', 'cancel'])),
          ),
        ),
        event: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9 ]+$/))),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^\w{3}$/))),
          ),
        ),
        area: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AreaCodeSchema),
          ),
        ),
        point: v.optional(PointStringSchema),
        region: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MarineRegionCodeSchema),
          ),
        ),
        region_type: v.optional(v.picklist(['land', 'marine'])),
        zone: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NWSZoneIDSchema),
          ),
        ),
        urgency: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlertUrgencySchema),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlertSeveritySchema),
          ),
        ),
        certainty: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlertCertaintySchema),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active',
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['actual', 'exercise', 'system', 'test', 'draft'])),
          ),
          message_type: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['alert', 'update', 'cancel'])),
          ),
          event: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9 ]+$/))),
          ),
          code: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^\w{3}$/))),
          ),
          area: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AreaCodeSchema),
          ),
          point: PointStringSchema,
          region: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MarineRegionCodeSchema),
          ),
          region_type: v.picklist(['land', 'marine']),
          zone: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NWSZoneIDSchema),
          ),
          urgency: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlertUrgencySchema),
          ),
          severity: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlertSeveritySchema),
          ),
          certainty: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlertCertaintySchema),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/active/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/alerts/active/zone/:zoneId',
    sValidator('param', v.object({ zoneId: NWSZoneIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/area/:area',
    sValidator('param', v.object({ area: AreaCodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/region/:region',
    sValidator('param', v.object({ region: MarineRegionCodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/types', (c) => { throw new Error('Not implemented') })
  .get('/alerts/:id', sValidator('param', v.object({ id: AlertIdSchema })), (c) => { throw new Error('Not implemented') })

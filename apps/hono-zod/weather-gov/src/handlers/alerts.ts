import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AlertIdSchema,
  AlertCertaintySchema,
  AlertSeveritySchema,
  AlertUrgencySchema,
  MarineAreaCodeSchema,
  MarineRegionCodeSchema,
  NWSZoneIDSchema,
  PointStringSchema,
  StateTerritoryCodeSchema,
} from '../components'

export const alertsHandler = new Hono()
  .get(
    '/alerts',
    sValidator(
      'query',
      z.object({
        active: z.stringbool().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['actual', 'exercise', 'system', 'test', 'draft'])),
          )
          .exactOptional(),
        message_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['alert', 'update', 'cancel'])),
          )
          .exactOptional(),
        event: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[A-Za-z0-9 ]+$/)),
          )
          .exactOptional(),
        code: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^\w{3}$/)),
          )
          .exactOptional(),
        area: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .union([StateTerritoryCodeSchema, MarineAreaCodeSchema])
                .meta({ description: 'State/territory codes and marine area codes' }),
            ),
          )
          .exactOptional(),
        point: PointStringSchema.exactOptional(),
        region: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MarineRegionCodeSchema),
          )
          .exactOptional(),
        region_type: z.enum(['land', 'marine']).exactOptional(),
        zone: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NWSZoneIDSchema),
          )
          .exactOptional(),
        urgency: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlertUrgencySchema),
          )
          .exactOptional(),
        severity: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlertSeveritySchema),
          )
          .exactOptional(),
        certainty: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlertCertaintySchema),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(500)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active',
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['actual', 'exercise', 'system', 'test', 'draft'])),
          )
          .exactOptional(),
        message_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['alert', 'update', 'cancel'])),
          )
          .exactOptional(),
        event: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[A-Za-z0-9 ]+$/)),
          )
          .exactOptional(),
        code: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^\w{3}$/)),
          )
          .exactOptional(),
        area: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .union([StateTerritoryCodeSchema, MarineAreaCodeSchema])
                .meta({ description: 'State/territory codes and marine area codes' }),
            ),
          )
          .exactOptional(),
        point: PointStringSchema.exactOptional(),
        region: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MarineRegionCodeSchema),
          )
          .exactOptional(),
        region_type: z.enum(['land', 'marine']).exactOptional(),
        zone: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NWSZoneIDSchema),
          )
          .exactOptional(),
        urgency: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlertUrgencySchema),
          )
          .exactOptional(),
        severity: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlertSeveritySchema),
          )
          .exactOptional(),
        certainty: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlertCertaintySchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/active/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/alerts/active/zone/:zoneId',
    sValidator('param', z.object({ zoneId: NWSZoneIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/area/:area',
    sValidator(
      'param',
      z.object({
        area: z
          .union([StateTerritoryCodeSchema, MarineAreaCodeSchema])
          .meta({ description: 'State/territory codes and marine area codes' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/region/:region',
    sValidator('param', z.object({ region: MarineRegionCodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/types', (c) => { throw new Error('Not implemented') })
  .get('/alerts/:id', sValidator('param', z.object({ id: AlertIdSchema })), (c) => { throw new Error('Not implemented') })

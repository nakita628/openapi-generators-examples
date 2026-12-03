import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActiveAlertCollectionGeoJsonSchema,
  AlertCertaintySchema,
  AlertCollectionGeoJsonSchema,
  AlertGeoJsonSchema,
  AlertIdSchema,
  AlertSeveritySchema,
  AlertUrgencySchema,
  AreaCodeSchema,
  MarineRegionCodeSchema,
  NWSZoneIDSchema,
  PointStringSchema,
} from '../components'

const t = initTRPC.create()

export const alertsRouter = t.router({
  getAlerts: t.procedure
    .input(
      type({
        'active?': 'boolean',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'status?': type("'actual' | 'exercise' | 'system' | 'test' | 'draft'").array(),
        'message_type?': type("'alert' | 'update' | 'cancel'").array(),
        'event?': type(type('string').and(/^[A-Za-z0-9 ]+$/)).array(),
        'code?': type(type('string').and(/^\w{3}$/)).array(),
        'area?': type(AreaCodeSchema).array(),
        'point?': PointStringSchema,
        'region?': type(MarineRegionCodeSchema).array(),
        'region_type?': "'land' | 'marine'",
        'zone?': type(NWSZoneIDSchema).array(),
        'urgency?': type(AlertUrgencySchema).array(),
        'severity?': type(AlertSeveritySchema).array(),
        'certainty?': type(AlertCertaintySchema).array(),
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'cursor?': 'string',
      }),
    )
    .output(AlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActive: t.procedure
    .input(
      type({
        'status?': type("'actual' | 'exercise' | 'system' | 'test' | 'draft'").array(),
        'message_type?': type("'alert' | 'update' | 'cancel'").array(),
        'event?': type(type('string').and(/^[A-Za-z0-9 ]+$/)).array(),
        'code?': type(type('string').and(/^\w{3}$/)).array(),
        'area?': type(AreaCodeSchema).array(),
        'point?': PointStringSchema,
        'region?': type(MarineRegionCodeSchema).array(),
        'region_type?': "'land' | 'marine'",
        'zone?': type(NWSZoneIDSchema).array(),
        'urgency?': type(AlertUrgencySchema).array(),
        'severity?': type(AlertSeveritySchema).array(),
        'certainty?': type(AlertCertaintySchema).array(),
      }),
    )
    .output(ActiveAlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveCount: t.procedure
    .output(
      type({
        'total?': type('number.integer >= 0').describe('The total number of active alerts'),
        'land?': type('number.integer >= 0').describe(
          'The total number of active alerts affecting land zones',
        ),
        'marine?': type('number.integer >= 0').describe(
          'The total number of active alerts affecting marine zones',
        ),
        'regions?': type({ '[string]': 'number.integer >= 1' }).describe(
          'Active alerts by marine region',
        ),
        'areas?': type({ '[string]': 'number.integer >= 1' }).describe(
          'Active alerts by area (state/territory)',
        ),
        'zones?': type({ '[string]': 'number.integer >= 1' }).describe(
          'Active alerts by NWS public zone or county code',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveZoneZoneId: t.procedure
    .input(type({ zoneId: NWSZoneIDSchema }))
    .output(ActiveAlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveAreaArea: t.procedure
    .input(type({ area: AreaCodeSchema }))
    .output(ActiveAlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveRegionRegion: t.procedure
    .input(type({ region: MarineRegionCodeSchema }))
    .output(ActiveAlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsTypes: t.procedure
    .output(type({ 'eventTypes?': type('string[]').describe('A list of recognized event types') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsId: t.procedure
    .input(type({ id: AlertIdSchema }))
    .output(AlertGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

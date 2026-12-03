import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AlertCapSchema,
  AlertGeoJsonSchema,
  AlertJsonLdSchema,
  AlertIdSchema,
  AlertCertaintySchema,
  AlertSeveritySchema,
  AlertUrgencySchema,
  AreaCodeSchema,
  MarineRegionCodeSchema,
  NWSZoneIDSchema,
  PointStringSchema,
  ActiveAlertCollectionResponse,
  AlertCollectionResponse,
  ErrorResponse,
} from '../components'

export const alertsHandler = new Hono()
  .get(
    '/alerts',
    describeRoute({
      description: 'Returns all alerts',
      operationId: 'alerts_query',
      responses: {
        '200': AlertCollectionResponse,
        '301': { description: 'Certain common queries may be redirected to discrete URLs' },
        default: ErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      description: 'Returns all currently active alerts',
      operationId: 'alerts_active',
      responses: {
        '200': ActiveAlertCollectionResponse,
        '301': { description: 'Certain common queries may be redirected to discrete URLs' },
        default: ErrorResponse,
      },
    }),
    validator(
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
  .get(
    '/alerts/active/count',
    describeRoute({
      description: 'Returns info on the number of active alerts',
      operationId: 'alerts_active_count',
      responses: {
        '200': {
          description:
            'A data structure showing the counts of active alerts broken down by various categories',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': {
              schema: resolver(
                type({
                  'total?': type('number.integer >= 0').describe(
                    'The total number of active alerts',
                  ),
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
              ),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/zone/:zoneId',
    describeRoute({
      description: 'Returns active alerts for the given NWS public zone or county',
      operationId: 'alerts_active_zone',
      responses: { '200': ActiveAlertCollectionResponse, default: ErrorResponse },
    }),
    validator('param', type({ zoneId: NWSZoneIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/area/:area',
    describeRoute({
      description: 'Returns active alerts for the given area (state or marine area)',
      operationId: 'alerts_active_area',
      responses: { '200': ActiveAlertCollectionResponse, default: ErrorResponse },
    }),
    validator('param', type({ area: AreaCodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/region/:region',
    describeRoute({
      description: 'Returns active alerts for the given marine region',
      operationId: 'alerts_active_region',
      responses: { '200': ActiveAlertCollectionResponse, default: ErrorResponse },
    }),
    validator('param', type({ region: MarineRegionCodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/types',
    describeRoute({
      description: 'Returns a list of alert types',
      operationId: 'alerts_types',
      responses: {
        '200': {
          description: 'A list of recognized event types',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': {
              schema: resolver(
                type({
                  'eventTypes?': type('string[]').describe('A list of recognized event types'),
                }),
              ),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:id',
    describeRoute({
      description: 'Returns a specific alert',
      operationId: 'alerts_single',
      responses: {
        '200': {
          description: 'An alert record',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/geo+json': { schema: resolver(AlertGeoJsonSchema) },
            'application/ld+json': { schema: resolver(AlertJsonLdSchema) },
            'application/cap+xml': { schema: resolver(AlertCapSchema) },
          },
          'x-url-content-negotiation-extensions': {
            json: 'application/geo+json',
            cap: 'application/cap+xml',
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ id: AlertIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )

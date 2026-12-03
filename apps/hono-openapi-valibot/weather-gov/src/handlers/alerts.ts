import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    total: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0)),
                      v.description('The total number of active alerts'),
                    ),
                    land: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0)),
                      v.description('The total number of active alerts affecting land zones'),
                    ),
                    marine: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0)),
                      v.description('The total number of active alerts affecting marine zones'),
                    ),
                    regions: v.pipe(
                      v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.description('Active alerts by marine region'),
                    ),
                    areas: v.pipe(
                      v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.description('Active alerts by area (state/territory)'),
                    ),
                    zones: v.pipe(
                      v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.description('Active alerts by NWS public zone or county code'),
                    ),
                  }),
                ),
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
    validator('param', v.object({ zoneId: NWSZoneIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/area/:area',
    describeRoute({
      description: 'Returns active alerts for the given area (state or marine area)',
      operationId: 'alerts_active_area',
      responses: { '200': ActiveAlertCollectionResponse, default: ErrorResponse },
    }),
    validator('param', v.object({ area: AreaCodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/region/:region',
    describeRoute({
      description: 'Returns active alerts for the given marine region',
      operationId: 'alerts_active_region',
      responses: { '200': ActiveAlertCollectionResponse, default: ErrorResponse },
    }),
    validator('param', v.object({ region: MarineRegionCodeSchema })),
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
                v.partial(
                  v.object({
                    eventTypes: v.pipe(
                      v.array(v.string()),
                      v.description('A list of recognized event types'),
                    ),
                  }),
                ),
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
    validator('param', v.object({ id: AlertIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )

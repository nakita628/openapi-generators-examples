import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AlertCapSchema,
  AlertGeoJsonSchema,
  AlertJsonLdSchema,
  AlertIdSchema,
  AlertCertaintySchema,
  AlertSeveritySchema,
  AlertUrgencySchema,
  MarineAreaCodeSchema,
  MarineRegionCodeSchema,
  NWSZoneIDSchema,
  PointStringSchema,
  StateTerritoryCodeSchema,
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
                z.object({
                  total: z
                    .int()
                    .min(0)
                    .meta({ description: 'The total number of active alerts' })
                    .exactOptional(),
                  land: z
                    .int()
                    .min(0)
                    .meta({ description: 'The total number of active alerts affecting land zones' })
                    .exactOptional(),
                  marine: z
                    .int()
                    .min(0)
                    .meta({
                      description: 'The total number of active alerts affecting marine zones',
                    })
                    .exactOptional(),
                  regions: z
                    .record(z.string(), z.int().min(1))
                    .meta({ description: 'Active alerts by marine region' })
                    .exactOptional(),
                  areas: z
                    .record(z.string(), z.int().min(1))
                    .meta({ description: 'Active alerts by area (state/territory)' })
                    .exactOptional(),
                  zones: z
                    .record(z.string(), z.int().min(1))
                    .meta({ description: 'Active alerts by NWS public zone or county code' })
                    .exactOptional(),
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
    validator('param', z.object({ zoneId: NWSZoneIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/active/area/:area',
    describeRoute({
      description: 'Returns active alerts for the given area (state or marine area)',
      operationId: 'alerts_active_area',
      responses: { '200': ActiveAlertCollectionResponse, default: ErrorResponse },
    }),
    validator(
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
    describeRoute({
      description: 'Returns active alerts for the given marine region',
      operationId: 'alerts_active_region',
      responses: { '200': ActiveAlertCollectionResponse, default: ErrorResponse },
    }),
    validator('param', z.object({ region: MarineRegionCodeSchema })),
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
                z.object({
                  eventTypes: z
                    .array(z.string())
                    .meta({ description: 'A list of recognized event types' })
                    .exactOptional(),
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
    validator('param', z.object({ id: AlertIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )

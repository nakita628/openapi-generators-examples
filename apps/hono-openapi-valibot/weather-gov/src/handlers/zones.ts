import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AreaCodeSchema,
  NWSZoneIDSchema,
  NWSZoneTypeSchema,
  ObservationCollectionGeoJsonSchema,
  ObservationCollectionJsonLdSchema,
  PointStringSchema,
  RegionCodeSchema,
  ZoneSchema,
  ZoneGeoJsonSchema,
  ZoneCollectionGeoJsonSchema,
  ZoneCollectionJsonLdSchema,
  ZoneForecastSchema,
  ZoneForecastGeoJsonSchema,
  ErrorResponse,
  ObservationStationCollectionResponse,
} from '../components'

export const zonesHandler = new Hono()
  .get(
    '/zones',
    describeRoute({
      description: 'Returns a list of zones',
      operationId: 'zone_list',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/geo+json': { schema: resolver(ZoneCollectionGeoJsonSchema) },
            'application/ld+json': { schema: resolver(ZoneCollectionJsonLdSchema) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NWSZoneIDSchema),
          ),
          area: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AreaCodeSchema),
          ),
          region: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RegionCodeSchema),
          ),
          type: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NWSZoneTypeSchema),
          ),
          point: PointStringSchema,
          include_geometry: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          effective: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/zones/:type',
    describeRoute({
      description: 'Returns a list of zones of a given type',
      operationId: 'zone_list_type',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/geo+json': { schema: resolver(ZoneCollectionGeoJsonSchema) },
            'application/ld+json': { schema: resolver(ZoneCollectionJsonLdSchema) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ type: NWSZoneTypeSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NWSZoneIDSchema),
          ),
          area: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AreaCodeSchema),
          ),
          region: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RegionCodeSchema),
          ),
          type: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NWSZoneTypeSchema),
          ),
          point: PointStringSchema,
          include_geometry: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          effective: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/zones/:type/:zoneId',
    describeRoute({
      description: 'Returns metadata about a given zone',
      operationId: 'zone',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/geo+json': { schema: resolver(ZoneGeoJsonSchema) },
            'application/ld+json': { schema: resolver(ZoneSchema) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ type: NWSZoneTypeSchema, zoneId: NWSZoneIDSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          effective: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/zones/:type/:zoneId/forecast',
    describeRoute({
      description: 'Returns the current zone forecast for a given zone',
      operationId: 'zone_forecast',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/geo+json': { schema: resolver(ZoneForecastGeoJsonSchema) },
            'application/ld+json': { schema: resolver(ZoneForecastSchema) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ type: v.string(), zoneId: NWSZoneIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/zones/:type/:zoneId/radio',
    describeRoute({
      description: 'Returns transmitter object for a given zone',
      operationId: 'transmitter_zone',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ type: v.literal('county'), zoneId: NWSZoneIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/zones/forecast/:zoneId/observations',
    describeRoute({
      description: 'Returns a list of observations for a given zone',
      operationId: 'zone_obs',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/geo+json': { schema: resolver(ObservationCollectionGeoJsonSchema) },
            'application/ld+json': { schema: resolver(ObservationCollectionJsonLdSchema) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ zoneId: NWSZoneIDSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/zones/forecast/:zoneId/stations',
    describeRoute({
      description: 'Returns a list of observation stations for a given zone',
      operationId: 'zone_stations',
      responses: { '200': ObservationStationCollectionResponse, default: ErrorResponse },
    }),
    validator('param', v.object({ zoneId: NWSZoneIDSchema })),
    validator(
      'query',
      v.object({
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

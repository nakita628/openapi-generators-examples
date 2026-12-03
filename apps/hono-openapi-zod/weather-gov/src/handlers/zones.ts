import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LandRegionCodeSchema,
  MarineAreaCodeSchema,
  MarineRegionCodeSchema,
  NWSZoneIDSchema,
  NWSZoneTypeSchema,
  ObservationCollectionGeoJsonSchema,
  ObservationCollectionJsonLdSchema,
  PointStringSchema,
  StateTerritoryCodeSchema,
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
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NWSZoneIDSchema),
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
        region: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.union([LandRegionCodeSchema, MarineRegionCodeSchema])),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NWSZoneTypeSchema),
          )
          .exactOptional(),
        point: PointStringSchema.exactOptional(),
        include_geometry: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        effective: z.iso.datetime({ offset: true }).exactOptional(),
      }),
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
    validator('param', z.object({ type: NWSZoneTypeSchema })),
    validator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NWSZoneIDSchema),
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
        region: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.union([LandRegionCodeSchema, MarineRegionCodeSchema])),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NWSZoneTypeSchema),
          )
          .exactOptional(),
        point: PointStringSchema.exactOptional(),
        include_geometry: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        effective: z.iso.datetime({ offset: true }).exactOptional(),
      }),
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
    validator('param', z.object({ type: NWSZoneTypeSchema, zoneId: NWSZoneIDSchema })),
    validator('query', z.object({ effective: z.iso.datetime({ offset: true }).exactOptional() })),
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
    validator('param', z.object({ type: z.string(), zoneId: NWSZoneIDSchema })),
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
    validator('param', z.object({ type: z.literal('county'), zoneId: NWSZoneIDSchema })),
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
    validator('param', z.object({ zoneId: NWSZoneIDSchema })),
    validator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ zoneId: NWSZoneIDSchema })),
    validator(
      'query',
      z.object({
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

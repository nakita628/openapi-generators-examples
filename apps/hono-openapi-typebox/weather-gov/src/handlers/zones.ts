import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/geo+json': {
              schema: resolver(toStandardSchemaV1(ZoneCollectionGeoJsonSchema)),
            },
            'application/ld+json': {
              schema: resolver(toStandardSchemaV1(ZoneCollectionJsonLdSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(NWSZoneIDSchema)),
          area: Type.Optional(Type.Array(AreaCodeSchema)),
          region: Type.Optional(Type.Array(RegionCodeSchema)),
          type: Type.Optional(Type.Array(NWSZoneTypeSchema)),
          point: Type.Optional(PointStringSchema),
          include_geometry: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          effective: Type.Optional(Type.String({ format: 'date-time' })),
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
            'application/geo+json': {
              schema: resolver(toStandardSchemaV1(ZoneCollectionGeoJsonSchema)),
            },
            'application/ld+json': {
              schema: resolver(toStandardSchemaV1(ZoneCollectionJsonLdSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: NWSZoneTypeSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(NWSZoneIDSchema)),
          area: Type.Optional(Type.Array(AreaCodeSchema)),
          region: Type.Optional(Type.Array(RegionCodeSchema)),
          type: Type.Optional(Type.Array(NWSZoneTypeSchema)),
          point: Type.Optional(PointStringSchema),
          include_geometry: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          effective: Type.Optional(Type.String({ format: 'date-time' })),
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
            'application/geo+json': { schema: resolver(toStandardSchemaV1(ZoneGeoJsonSchema)) },
            'application/ld+json': { schema: resolver(toStandardSchemaV1(ZoneSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ type: NWSZoneTypeSchema, zoneId: NWSZoneIDSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ effective: Type.Optional(Type.String({ format: 'date-time' })) }),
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
            'application/geo+json': {
              schema: resolver(toStandardSchemaV1(ZoneForecastGeoJsonSchema)),
            },
            'application/ld+json': { schema: resolver(toStandardSchemaV1(ZoneForecastSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ type: Type.String(), zoneId: NWSZoneIDSchema })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ type: Type.Literal('county'), zoneId: NWSZoneIDSchema })),
    ),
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
            'application/geo+json': {
              schema: resolver(toStandardSchemaV1(ObservationCollectionGeoJsonSchema)),
            },
            'application/ld+json': {
              schema: resolver(toStandardSchemaV1(ObservationCollectionJsonLdSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ zoneId: NWSZoneIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ zoneId: NWSZoneIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )

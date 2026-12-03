import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(NWSZoneIDSchema).array(),
        ),
        'area?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AreaCodeSchema).array(),
        ),
        'region?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RegionCodeSchema).array(),
        ),
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(NWSZoneTypeSchema).array(),
        ),
        'point?': PointStringSchema,
        'include_geometry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'effective?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
    validator('param', type({ type: NWSZoneTypeSchema })),
    validator(
      'query',
      type({
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(NWSZoneIDSchema).array(),
        ),
        'area?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AreaCodeSchema).array(),
        ),
        'region?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RegionCodeSchema).array(),
        ),
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(NWSZoneTypeSchema).array(),
        ),
        'point?': PointStringSchema,
        'include_geometry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'effective?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
    validator('param', type({ type: NWSZoneTypeSchema, zoneId: NWSZoneIDSchema })),
    validator(
      'query',
      type({
        'effective?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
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
    validator('param', type({ type: 'string', zoneId: NWSZoneIDSchema })),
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
    validator('param', type({ type: "'county'", zoneId: NWSZoneIDSchema })),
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
    validator('param', type({ zoneId: NWSZoneIDSchema })),
    validator(
      'query',
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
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
    validator('param', type({ zoneId: NWSZoneIDSchema })),
    validator(
      'query',
      type({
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

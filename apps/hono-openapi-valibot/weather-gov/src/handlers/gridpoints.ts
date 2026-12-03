import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GridpointSchema,
  GridpointGeoJsonSchema,
  GridpointForecastUnitsSchema,
  NWSForecastOfficeIdSchema,
  ErrorResponse,
  Gridpoint12hForecastResponse,
  GridpointHourlyForecastResponse,
  ObservationStationCollectionResponse,
} from '../components'

export const gridpointsHandler = new Hono()
  .get(
    '/gridpoints/:wfo/:x,:y',
    describeRoute({
      description: 'Returns raw numerical forecast data for a 2.5km grid area',
      operationId: 'gridpoint',
      responses: {
        '200': {
          description: 'Gridpoint forecast data',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/geo+json': { schema: resolver(GridpointGeoJsonSchema) },
            'application/ld+json': { schema: resolver(GridpointSchema) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        wfo: NWSForecastOfficeIdSchema,
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gridpoints/:wfo/:x,:y/forecast',
    describeRoute({
      description: 'Returns a textual forecast for a 2.5km grid area',
      operationId: 'gridpoint_forecast',
      responses: { '200': Gridpoint12hForecastResponse, default: ErrorResponse },
    }),
    validator(
      'param',
      v.object({
        wfo: NWSForecastOfficeIdSchema,
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ units: GridpointForecastUnitsSchema }))),
    validator(
      'header',
      v.partial(
        v.object({
          'feature-flags': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gridpoints/:wfo/:x,:y/forecast/hourly',
    describeRoute({
      description: 'Returns a textual hourly forecast for a 2.5km grid area',
      operationId: 'gridpoint_forecast_hourly',
      responses: { '200': GridpointHourlyForecastResponse, default: ErrorResponse },
    }),
    validator(
      'param',
      v.object({
        wfo: NWSForecastOfficeIdSchema,
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ units: GridpointForecastUnitsSchema }))),
    validator(
      'header',
      v.partial(
        v.object({
          'feature-flags': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gridpoints/:wfo/:x,:y/stations',
    describeRoute({
      description: 'Returns a list of observation stations usable for a given 2.5km grid area',
      operationId: 'gridpoint_stations',
      responses: { '200': ObservationStationCollectionResponse, default: ErrorResponse },
    }),
    validator(
      'param',
      v.object({
        wfo: NWSForecastOfficeIdSchema,
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

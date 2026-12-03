import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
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
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    validator('query', z.object({ units: GridpointForecastUnitsSchema.exactOptional() })),
    validator(
      'header',
      z.object({
        'feature-flags': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
          )
          .exactOptional(),
      }),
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
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    validator('query', z.object({ units: GridpointForecastUnitsSchema.exactOptional() })),
    validator(
      'header',
      z.object({
        'feature-flags': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
          )
          .exactOptional(),
      }),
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
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

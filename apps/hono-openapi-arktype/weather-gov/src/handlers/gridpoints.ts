import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        wfo: NWSForecastOfficeIdSchema,
        x: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        y: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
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
      type({
        wfo: NWSForecastOfficeIdSchema,
        x: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        y: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    validator('query', type({ 'units?': GridpointForecastUnitsSchema })),
    validator(
      'header',
      type({
        'feature-flags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'forecast_temperature_qv' | 'forecast_wind_speed_qv'").array(),
        ),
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
      type({
        wfo: NWSForecastOfficeIdSchema,
        x: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        y: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    validator('query', type({ 'units?': GridpointForecastUnitsSchema })),
    validator(
      'header',
      type({
        'feature-flags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'forecast_temperature_qv' | 'forecast_wind_speed_qv'").array(),
        ),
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
      type({
        wfo: NWSForecastOfficeIdSchema,
        x: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        y: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    validator(
      'query',
      type({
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

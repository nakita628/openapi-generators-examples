import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  GridpointSchema,
  GridpointGeoJsonSchema,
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
            'application/geo+json': {
              schema: resolver(Schema.toStandardSchemaV1(GridpointGeoJsonSchema)),
            },
            'application/ld+json': { schema: resolver(Schema.toStandardSchemaV1(GridpointSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wfo: NWSForecastOfficeIdSchema,
          x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wfo: NWSForecastOfficeIdSchema,
          x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          units: Schema.Literals(['us', 'si'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('us')))
            .annotate({
              description: 'Denotes the units used in the textual portions of the forecast.',
            }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'feature-flags': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['forecast_temperature_qv', 'forecast_wind_speed_qv']),
                ),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wfo: NWSForecastOfficeIdSchema,
          x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          units: Schema.Literals(['us', 'si'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('us')))
            .annotate({
              description: 'Denotes the units used in the textual portions of the forecast.',
            }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'feature-flags': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['forecast_temperature_qv', 'forecast_wind_speed_qv']),
                ),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wfo: NWSForecastOfficeIdSchema,
          x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeries200ResponseSchema,
  GetTimeSeriesCross200ResponseSchema,
  IntervalEnumSchema,
  TypeEnumSchema,
} from '../components'

export const timeSeriesHandler = new Hono()
  .get(
    '/time_series',
    describeRoute({
      description:
        'The time series endpoint provides detailed historical data for a specified financial instrument. It returns two main components: metadata, which includes essential information about the instrument, and a time series dataset. The time series consists of chronological entries with Open, High, Low, and Close prices, and for applicable instruments, it also includes trading volume. This endpoint is ideal for retrieving comprehensive historical price data for analysis or visualization purposes.',
      operationId: 'GetTimeSeries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTimeSeries200ResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Time series',
      tags: ['market_data'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          interval: IntervalEnumSchema,
          outputsize: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(30n))),
          exchange: Schema.optionalKey(Schema.String),
          mic_code: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(TypeEnumSchema),
          timezone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Exchange'))),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          prepost: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          format: Schema.Literals(['JSON', 'CSV']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('JSON')),
          ),
          delimiter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(';'))),
          dp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(-1n))),
          previous_close: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          adjust: Schema.Literals(['all', 'splits', 'dividends', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('splits')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_series/cross',
    describeRoute({
      description:
        'The Time Series Cross endpoint calculates and returns historical cross-rate data for exotic forex pairs, cryptocurrencies, or stocks (e.g., Apple Inc. price in Indian Rupees) on the fly. It provides metadata about the requested symbol and a time series array with Open, High, Low, and Close prices, sorted descending by time, enabling analysis of price history and market trends.',
      operationId: 'GetTimeSeriesCross',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTimeSeriesCross200ResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Time series cross',
      tags: ['market_data'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          base: Schema.String,
          base_type: Schema.optionalKey(Schema.String),
          base_exchange: Schema.optionalKey(Schema.String),
          base_mic_code: Schema.optionalKey(Schema.String),
          quote: Schema.String,
          quote_type: Schema.optionalKey(Schema.String),
          quote_exchange: Schema.optionalKey(Schema.String),
          quote_mic_code: Schema.optionalKey(Schema.String),
          interval: IntervalEnumSchema,
          outputsize: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          format: Schema.Literals(['JSON', 'CSV']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('JSON')),
          ),
          delimiter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(';'))),
          prepost: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          adjust: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          dp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(5n))),
          timezone: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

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
  GetQuote200ResponseSchema,
  IntervalEnumSchema,
  TypeEnumSchema,
} from '../components'

export const quoteHandler = new Hono().get(
  '/quote',
  describeRoute({
    description:
      'The quote endpoint provides real-time data for a selected financial instrument, returning essential information such as the latest price, open, high, low, close, volume, and price change. This endpoint is ideal for users needing up-to-date market data to track price movements and trading activity for specific stocks, ETFs, or other securities.',
    operationId: 'GetQuote',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetQuote200ResponseSchema)),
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
            schema: resolver(Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema)),
          },
        },
        description: '',
      },
      '429': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema)),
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
    summary: 'Quote',
    tags: ['market_data'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        symbol: Schema.optionalKey(Schema.String),
        figi: Schema.optionalKey(Schema.String),
        isin: Schema.optionalKey(Schema.String),
        cusip: Schema.optionalKey(Schema.String),
        interval: Schema.optionalKey(IntervalEnumSchema),
        exchange: Schema.optionalKey(Schema.String),
        mic_code: Schema.optionalKey(Schema.String),
        country: Schema.optionalKey(Schema.String),
        volume_time_period: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(9n))),
        type: Schema.optionalKey(TypeEnumSchema),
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
        eod: Schema.String.check(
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
        rolling_period: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(24n))),
        dp: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(5n))),
        timezone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Exchange'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

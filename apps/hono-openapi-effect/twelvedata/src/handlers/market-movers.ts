import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  MarketMoversResponseBodySchema,
  MarketEnumSchema,
} from '../components'

export const marketMoversHandler = new Hono().get(
  '/market_movers/:market',
  describeRoute({
    description:
      "The market movers endpoint provides a ranked list of the top-gaining and losing assets for the current trading day. It returns detailed data on the highest percentage price increases and decreases since the previous day's close. This endpoint supports international equities, forex, and cryptocurrencies, enabling users to quickly identify significant market movements across various asset classes.",
    operationId: 'GetMarketMovers',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MarketMoversResponseBodySchema)),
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
    summary: 'Market movers',
    tags: ['market_data'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ market: MarketEnumSchema }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        direction: Schema.Literals(['gainers', 'losers']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('gainers')),
        ),
        outputsize: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(50n),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(30n))),
        country: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('USA'))),
        price_greater_than: Schema.optionalKey(Schema.String),
        dp: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

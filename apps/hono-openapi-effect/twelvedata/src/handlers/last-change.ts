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
  GetLastChanges200ResponseSchema,
  EndpointEnumSchema,
} from '../components'

export const lastChangeHandler = new Hono().get(
  '/last_change/:endpoint',
  describeRoute({
    description:
      'The last change endpoint provides the most recent updates to fundamental data for a specified dataset. It returns a timestamp indicating when the data was last modified, allowing users to efficiently manage API requests by only fetching new data when changes occur. This helps optimize data retrieval and reduce unnecessary API credit usage.',
    operationId: 'GetLastChanges',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetLastChanges200ResponseSchema)),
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
    summary: 'Last changes',
    tags: ['fundamentals'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpoint: EndpointEnumSchema }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        start_date: Schema.optionalKey(Schema.String),
        symbol: Schema.optionalKey(Schema.String),
        exchange: Schema.optionalKey(Schema.String),
        mic_code: Schema.optionalKey(Schema.String),
        country: Schema.optionalKey(Schema.String),
        page: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
        outputsize: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(30n))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

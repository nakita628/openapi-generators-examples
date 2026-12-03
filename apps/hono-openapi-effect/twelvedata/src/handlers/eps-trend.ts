import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetEpsTrend200ResponseSchema,
} from '../components'

export const epsTrendHandler = new Hono().get(
  '/eps_trend',
  describeRoute({
    description:
      "The EPS trend endpoint provides detailed historical data on Earnings Per Share (EPS) trends over specified periods. It returns a comprehensive breakdown of estimated EPS changes, allowing users to track and analyze the progression of a company's earnings performance over time. This endpoint is ideal for users seeking to understand historical EPS fluctuations and assess financial growth patterns.",
    operationId: 'GetEpsTrend',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetEpsTrend200ResponseSchema)),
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
    summary: 'EPS trend',
    tags: ['analysis'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        symbol: Schema.optionalKey(Schema.String),
        figi: Schema.optionalKey(Schema.String),
        isin: Schema.optionalKey(Schema.String),
        cusip: Schema.optionalKey(Schema.String),
        country: Schema.optionalKey(Schema.String),
        exchange: Schema.optionalKey(Schema.String),
        mic_code: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

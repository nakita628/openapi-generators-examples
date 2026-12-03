import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(GetEpsTrend200ResponseSchema) } },
        description: '',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ApiBadRequestErrorResponseBodySchema) } },
        description: '',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(ApiUnauthorizedErrorResponseBodySchema) },
        },
        description: '',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ApiForbiddenErrorResponseBodySchema) } },
        description: '',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ApiNotFoundErrorResponseBodySchema) } },
        description: '',
      },
      '414': {
        content: {
          'application/json': { schema: resolver(ApiParameterTooLongErrorResponseBodySchema) },
        },
        description: '',
      },
      '429': {
        content: {
          'application/json': { schema: resolver(ApiTooManyRequestsErrorResponseBodySchema) },
        },
        description: '',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(ApiInternalServerErrorResponseBodySchema) },
        },
        description: '',
      },
    },
    summary: 'EPS trend',
    tags: ['analysis'],
  }),
  validator(
    'query',
    type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

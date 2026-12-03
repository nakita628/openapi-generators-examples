import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetStatistics200ResponseSchema,
} from '../components'

export const statisticsHandler = new Hono().get(
  '/statistics',
  describeRoute({
    description:
      "The statistics endpoint provides a comprehensive snapshot of a company's key financial statistics, including valuation metrics, revenue figures, profit margins, and other essential financial data. This endpoint is ideal for users seeking detailed insights into a company's financial health and performance metrics.",
    operationId: 'GetStatistics',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GetStatistics200ResponseSchema) } },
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
    summary: 'Statistics',
    tags: ['fundamentals'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        symbol: v.string(),
        figi: v.string(),
        isin: v.string(),
        cusip: v.string(),
        exchange: v.string(),
        mic_code: v.string(),
        country: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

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
  GetGrowthEstimates200ResponseSchema,
} from '../components'

export const growthEstimatesHandler = new Hono().get(
  '/growth_estimates',
  describeRoute({
    description:
      'Consensus analyst estimates of EPS growth (adjusted, diluted) for the current and next quarter, current and next year, and the next 5 years, plus actual growth over the past 5 years.',
    operationId: 'GetGrowthEstimates',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GetGrowthEstimates200ResponseSchema) } },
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
    summary: 'Growth estimates',
    tags: ['analysis'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        symbol: v.string(),
        figi: v.string(),
        isin: v.string(),
        cusip: v.string(),
        country: v.string(),
        exchange: v.string(),
        mic_code: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

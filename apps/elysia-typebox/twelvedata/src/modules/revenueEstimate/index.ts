import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetEarningsEstimate200ResponseMetaSchema,
  GetRevenueEstimate200ResponseSchema,
  GetRevenueEstimate200ResponseRevenueEstimateInnerSchema,
} from '../../components/schemas'
import { RevenueEstimateModel } from './model'

export const revenueEstimate = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetEarningsEstimate200ResponseMeta: GetEarningsEstimate200ResponseMetaSchema,
    GetRevenueEstimate200Response: GetRevenueEstimate200ResponseSchema,
    GetRevenueEstimate200ResponseRevenueEstimateInner:
      GetRevenueEstimate200ResponseRevenueEstimateInnerSchema,
  })
  .get('/revenue_estimate', ({ query }) => { throw new Error('Not implemented') }, {
    query: RevenueEstimateModel.GetRevenueEstimateQuery,
    response: {
      200: 'GetRevenueEstimate200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['analysis'],
      summary: 'Revenue estimate',
      description:
        "The revenue estimate endpoint provides a company's projected quarterly and annual revenue figures based on analysts' estimates. This data is useful for users seeking insights into expected company performance, allowing them to compare forecasted sales with historical data or other companies' estimates.",
      operationId: 'GetRevenueEstimate',
    },
  })

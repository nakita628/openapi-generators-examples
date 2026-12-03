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
  GetGrowthEstimates200ResponseSchema,
  GetGrowthEstimates200ResponseGrowthEstimatesSchema,
} from '../../components/schemas'
import { GrowthEstimatesModel } from './model'

export const growthEstimates = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetEarningsEstimate200ResponseMeta: GetEarningsEstimate200ResponseMetaSchema,
    GetGrowthEstimates200Response: GetGrowthEstimates200ResponseSchema,
    GetGrowthEstimates200ResponseGrowthEstimates:
      GetGrowthEstimates200ResponseGrowthEstimatesSchema,
  })
  .get('/growth_estimates', ({ query }) => { throw new Error('Not implemented') }, {
    query: GrowthEstimatesModel.GetGrowthEstimatesQuery,
    response: {
      200: 'GetGrowthEstimates200Response',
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
      summary: 'Growth estimates',
      description:
        'Consensus analyst estimates of EPS growth (adjusted, diluted) for the current and next quarter, current and next year, and the next 5 years, plus actual growth over the past 5 years.',
      operationId: 'GetGrowthEstimates',
    },
  })

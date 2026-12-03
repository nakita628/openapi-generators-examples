import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetEarningsEstimate200ResponseSchema,
  GetEarningsEstimate200ResponseEarningsEstimateInnerSchema,
  GetEarningsEstimate200ResponseMetaSchema,
} from '../../components/schemas'
import { EarningsEstimateModel } from './model'

export const earningsEstimate = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetEarningsEstimate200Response: GetEarningsEstimate200ResponseSchema,
    GetEarningsEstimate200ResponseEarningsEstimateInner:
      GetEarningsEstimate200ResponseEarningsEstimateInnerSchema,
    GetEarningsEstimate200ResponseMeta: GetEarningsEstimate200ResponseMetaSchema,
  })
  .get('/earnings_estimate', ({ query }) => { throw new Error('Not implemented') }, {
    query: EarningsEstimateModel.GetEarningsEstimateQuery,
    response: {
      200: 'GetEarningsEstimate200Response',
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
      summary: 'Earnings estimate',
      description:
        "The earnings estimate endpoint provides access to analysts' projected earnings per share (EPS) for a specific company, covering both upcoming quarterly and annual periods. This data is crucial for users who need to track and compare expected financial performance across different timeframes, aiding in the evaluation of a company's future profitability.",
      operationId: 'GetEarningsEstimate',
    },
  })

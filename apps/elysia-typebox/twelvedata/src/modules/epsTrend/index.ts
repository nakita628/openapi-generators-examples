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
  GetEpsTrend200ResponseSchema,
  GetEpsTrend200ResponseEpsTrendInnerSchema,
} from '../../components/schemas'
import { EpsTrendModel } from './model'

export const epsTrend = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetEarningsEstimate200ResponseMeta: GetEarningsEstimate200ResponseMetaSchema,
    GetEpsTrend200Response: GetEpsTrend200ResponseSchema,
    GetEpsTrend200ResponseEpsTrendInner: GetEpsTrend200ResponseEpsTrendInnerSchema,
  })
  .get('/eps_trend', ({ query }) => { throw new Error('Not implemented') }, {
    query: EpsTrendModel.GetEpsTrendQuery,
    response: {
      200: 'GetEpsTrend200Response',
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
      summary: 'EPS trend',
      description:
        "The EPS trend endpoint provides detailed historical data on Earnings Per Share (EPS) trends over specified periods. It returns a comprehensive breakdown of estimated EPS changes, allowing users to track and analyze the progression of a company's earnings performance over time. This endpoint is ideal for users seeking to understand historical EPS fluctuations and assess financial growth patterns.",
      operationId: 'GetEpsTrend',
    },
  })

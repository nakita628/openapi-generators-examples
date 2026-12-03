import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetRecommendations200ResponseSchema,
  GetRecommendations200ResponseMetaSchema,
  GetRecommendations200ResponseTrendsSchema,
  GetRecommendations200ResponseTrends2MonthsAgoSchema,
  GetRecommendations200ResponseTrends3MonthsAgoSchema,
  GetRecommendations200ResponseTrendsCurrentMonthSchema,
  GetRecommendations200ResponseTrendsPreviousMonthSchema,
} from '../../components/schemas'
import { RecommendationsModel } from './model'

export const recommendations = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetRecommendations200Response: GetRecommendations200ResponseSchema,
    GetRecommendations200ResponseMeta: GetRecommendations200ResponseMetaSchema,
    GetRecommendations200ResponseTrends: GetRecommendations200ResponseTrendsSchema,
    GetRecommendations200ResponseTrends2MonthsAgo:
      GetRecommendations200ResponseTrends2MonthsAgoSchema,
    GetRecommendations200ResponseTrends3MonthsAgo:
      GetRecommendations200ResponseTrends3MonthsAgoSchema,
    GetRecommendations200ResponseTrendsCurrentMonth:
      GetRecommendations200ResponseTrendsCurrentMonthSchema,
    GetRecommendations200ResponseTrendsPreviousMonth:
      GetRecommendations200ResponseTrendsPreviousMonthSchema,
  })
  .get('/recommendations', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecommendationsModel.GetRecommendationsQuery,
    response: {
      200: 'GetRecommendations200Response',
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
      summary: 'Recommendations',
      description:
        'The recommendations endpoint provides a summary of analyst opinions for a specific stock, delivering an average recommendation categorized as Strong Buy, Buy, Hold, or Sell. It also includes a numerical recommendation score, offering a quick overview of market sentiment based on expert analysis.',
      operationId: 'GetRecommendations',
    },
  })

import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetAnalystRatingsLight200ResponseSchema,
  GetAnalystRatingsLight200ResponseMetaSchema,
  GetAnalystRatingsLight200ResponseRatingsInnerSchema,
  GetAnalystRatingsUsEquities200ResponseSchema,
  GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema,
} from '../../components/schemas'
import { AnalystRatingsModel } from './model'

export const analystRatings = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetAnalystRatingsLight200Response: GetAnalystRatingsLight200ResponseSchema,
    GetAnalystRatingsLight200ResponseMeta: GetAnalystRatingsLight200ResponseMetaSchema,
    GetAnalystRatingsLight200ResponseRatingsInner:
      GetAnalystRatingsLight200ResponseRatingsInnerSchema,
    GetAnalystRatingsUsEquities200Response: GetAnalystRatingsUsEquities200ResponseSchema,
    GetAnalystRatingsUsEquities200ResponseRatingsInner:
      GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema,
  })
  .get('/analyst_ratings/light', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnalystRatingsModel.GetAnalystRatingsLightQuery,
    response: {
      200: 'GetAnalystRatingsLight200Response',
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
      summary: 'Analyst ratings snapshot',
      description:
        'The analyst ratings snapshot endpoint provides a streamlined summary of ratings from analyst firms for both US and international markets. It delivers essential data on analyst recommendations, including buy, hold, and sell ratings, allowing users to quickly assess the general sentiment of analysts towards a particular stock.',
      operationId: 'GetAnalystRatingsLight',
    },
  })
  .get('/analyst_ratings/us_equities', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnalystRatingsModel.GetAnalystRatingsUsEquitiesQuery,
    response: {
      200: 'GetAnalystRatingsUsEquities200Response',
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
      summary: 'Analyst ratings US equities',
      description:
        'The analyst ratings US equities endpoint provides detailed information on analyst ratings for U.S. stocks. It returns data on the latest ratings issued by various analyst firms, including the rating itself, the firm issuing the rating, and any changes in the rating. This endpoint is useful for users tracking analyst opinions on U.S. equities, allowing them to see how professional analysts view the potential performance of specific stocks.',
      operationId: 'GetAnalystRatingsUsEquities',
    },
  })

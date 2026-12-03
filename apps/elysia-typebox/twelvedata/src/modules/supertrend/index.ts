import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesSuperTrend200ResponseSchema,
  GetTimeSeriesSuperTrend200ResponseMetaSchema,
  GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema,
  GetTimeSeriesSuperTrend200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { SupertrendModel } from './model'

export const supertrend = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesSuperTrend200Response: GetTimeSeriesSuperTrend200ResponseSchema,
    GetTimeSeriesSuperTrend200ResponseMeta: GetTimeSeriesSuperTrend200ResponseMetaSchema,
    GetTimeSeriesSuperTrend200ResponseMetaIndicator:
      GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema,
    GetTimeSeriesSuperTrend200ResponseValuesInner:
      GetTimeSeriesSuperTrend200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/supertrend', ({ query }) => { throw new Error('Not implemented') }, {
    query: SupertrendModel.GetTimeSeriesSuperTrendQuery,
    response: {
      200: 'GetTimeSeriesSuperTrend200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['technical_indicator'],
      summary: 'Supertrend',
      description:
        'The Supertrend endpoint provides data on the Supertrend indicator, a tool used to identify potential buy and sell signals in trending markets. It returns values that indicate the current trend direction and potential reversal points based on price, time, and volatility. Users can leverage this data to pinpoint optimal entry and exit points for trades.',
      operationId: 'GetTimeSeriesSuperTrend',
    },
  })

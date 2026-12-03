import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema,
  GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema,
  GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema,
  GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { SupertrendHeikinashicandlesModel } from './model'

export const supertrendHeikinashicandles = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesSuperTrendHeikinAshiCandles200Response:
      GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema,
    GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMeta:
      GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema,
    GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicator:
      GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema,
    GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInner:
      GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/supertrend_heikinashicandles', ({ query }) => { throw new Error('Not implemented') }, {
    query: SupertrendHeikinashicandlesModel.GetTimeSeriesSuperTrendHeikinAshiCandlesQuery,
    response: {
      200: 'GetTimeSeriesSuperTrendHeikinAshiCandles200Response',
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
      summary: 'Supertrend Heikin Ashi candles',
      description:
        'The Supertrend Heikin Ashi candles endpoint provides data combining Supertrend signals with Heikin Ashi candlestick patterns. It returns a series of data points indicating trend direction and smoothed price movements, useful for identifying potential buy or sell opportunities in trading.',
      operationId: 'GetTimeSeriesSuperTrendHeikinAshiCandles',
    },
  })

import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesHeikinashiCandles200ResponseSchema,
  GetTimeSeriesHeikinashiCandles200ResponseMetaSchema,
  GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema,
  GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { HeikinashicandlesModel } from './model'

export const heikinashicandles = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesHeikinashiCandles200Response: GetTimeSeriesHeikinashiCandles200ResponseSchema,
    GetTimeSeriesHeikinashiCandles200ResponseMeta:
      GetTimeSeriesHeikinashiCandles200ResponseMetaSchema,
    GetTimeSeriesHeikinashiCandles200ResponseMetaIndicator:
      GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema,
    GetTimeSeriesHeikinashiCandles200ResponseValuesInner:
      GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/heikinashicandles', ({ query }) => { throw new Error('Not implemented') }, {
    query: HeikinashicandlesModel.GetTimeSeriesHeikinashiCandlesQuery,
    response: {
      200: 'GetTimeSeriesHeikinashiCandles200Response',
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
      summary: 'Heikinashi candles',
      description:
        'The heikinashi candles endpoint provides smoothed candlestick data by averaging price information to reduce market noise. It returns a series of Heikin Ashi candles, which include open, high, low, and close values, making it easier to identify trends and potential reversals in asset prices. This endpoint is useful for traders and analysts seeking a clearer view of market trends without the volatility present in traditional candlestick charts.',
      operationId: 'GetTimeSeriesHeikinashiCandles',
    },
  })

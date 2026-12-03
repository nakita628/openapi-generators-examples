import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesT3ma200ResponseSchema,
  GetTimeSeriesT3ma200ResponseMetaSchema,
  GetTimeSeriesT3ma200ResponseMetaIndicatorSchema,
  GetTimeSeriesT3ma200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { T3maModel } from './model'

export const t3ma = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesT3ma200Response: GetTimeSeriesT3ma200ResponseSchema,
    GetTimeSeriesT3ma200ResponseMeta: GetTimeSeriesT3ma200ResponseMetaSchema,
    GetTimeSeriesT3ma200ResponseMetaIndicator: GetTimeSeriesT3ma200ResponseMetaIndicatorSchema,
    GetTimeSeriesT3ma200ResponseValuesInner: GetTimeSeriesT3ma200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/t3ma', ({ query }) => { throw new Error('Not implemented') }, {
    query: T3maModel.GetTimeSeriesT3maQuery,
    response: {
      200: 'GetTimeSeriesT3ma200Response',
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
      summary: 'Triple exponential moving average',
      description:
        'The Triple Exponential Moving Average (T3MA) endpoint calculates a smoothed moving average using three exponential moving averages on price data. It returns a dataset that highlights price trends with reduced lag, offering precise trend analysis. This is useful for identifying trend direction and potential reversal points.',
      operationId: 'GetTimeSeriesT3ma',
    },
  })

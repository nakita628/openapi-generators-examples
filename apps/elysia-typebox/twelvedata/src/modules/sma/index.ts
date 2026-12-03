import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesSma200ResponseSchema,
  GetTimeSeriesSma200ResponseMetaSchema,
  GetTimeSeriesSma200ResponseMetaIndicatorSchema,
  GetTimeSeriesSma200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { SmaModel } from './model'

export const sma = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesSma200Response: GetTimeSeriesSma200ResponseSchema,
    GetTimeSeriesSma200ResponseMeta: GetTimeSeriesSma200ResponseMetaSchema,
    GetTimeSeriesSma200ResponseMetaIndicator: GetTimeSeriesSma200ResponseMetaIndicatorSchema,
    GetTimeSeriesSma200ResponseValuesInner: GetTimeSeriesSma200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/sma', ({ query }) => { throw new Error('Not implemented') }, {
    query: SmaModel.GetTimeSeriesSmaQuery,
    response: {
      200: 'GetTimeSeriesSma200Response',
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
      summary: 'Simple moving average',
      description:
        'The Simple Moving Average (SMA) endpoint calculates and returns the average price of a security over a user-defined time period. This endpoint provides a series of data points that represent the smoothed price trend, which can help users identify potential price movements and evaluate historical price behavior.',
      operationId: 'GetTimeSeriesSma',
    },
  })

import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesKeltner200ResponseSchema,
  GetTimeSeriesKeltner200ResponseMetaSchema,
  GetTimeSeriesKeltner200ResponseMetaIndicatorSchema,
  GetTimeSeriesKeltner200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { KeltnerModel } from './model'

export const keltner = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesKeltner200Response: GetTimeSeriesKeltner200ResponseSchema,
    GetTimeSeriesKeltner200ResponseMeta: GetTimeSeriesKeltner200ResponseMetaSchema,
    GetTimeSeriesKeltner200ResponseMetaIndicator:
      GetTimeSeriesKeltner200ResponseMetaIndicatorSchema,
    GetTimeSeriesKeltner200ResponseValuesInner: GetTimeSeriesKeltner200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/keltner', ({ query }) => { throw new Error('Not implemented') }, {
    query: KeltnerModel.GetTimeSeriesKeltnerQuery,
    response: {
      200: 'GetTimeSeriesKeltner200Response',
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
      summary: 'Keltner channel',
      description:
        "The Keltner Channel endpoint provides data for a volatility-based technical indicator that combines the Exponential Moving Average (EMA) and the Average True Range (ATR) to form a channel around a security's price. This endpoint returns the upper, middle, and lower bands of the channel, which can be used to identify potential overbought or oversold conditions, assess trend direction, and detect possible price breakouts.",
      operationId: 'GetTimeSeriesKeltner',
    },
  })

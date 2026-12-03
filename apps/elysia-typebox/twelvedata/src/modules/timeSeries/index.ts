import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  CrossMetaSchema,
  GetTimeSeriesCross200ResponseSchema,
  GetTimeSeries200ResponseSchema,
  GetTimeSeries200ResponseMetaSchema,
  TimeSeriesCrossItemSchema,
  TimeSeriesItemSchema,
} from '../../components/schemas'
import { TimeSeriesModel } from './model'

export const timeSeries = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    CrossMeta: CrossMetaSchema,
    GetTimeSeriesCross200Response: GetTimeSeriesCross200ResponseSchema,
    GetTimeSeries200Response: GetTimeSeries200ResponseSchema,
    GetTimeSeries200ResponseMeta: GetTimeSeries200ResponseMetaSchema,
    TimeSeriesCrossItem: TimeSeriesCrossItemSchema,
    TimeSeriesItem: TimeSeriesItemSchema,
  })
  .get('/time_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimeSeriesModel.GetTimeSeriesQuery,
    response: {
      200: 'GetTimeSeries200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['market_data'],
      summary: 'Time series',
      description:
        'The time series endpoint provides detailed historical data for a specified financial instrument. It returns two main components: metadata, which includes essential information about the instrument, and a time series dataset. The time series consists of chronological entries with Open, High, Low, and Close prices, and for applicable instruments, it also includes trading volume. This endpoint is ideal for retrieving comprehensive historical price data for analysis or visualization purposes.',
      operationId: 'GetTimeSeries',
    },
  })
  .get('/time_series/cross', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimeSeriesModel.GetTimeSeriesCrossQuery,
    response: {
      200: 'GetTimeSeriesCross200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['market_data'],
      summary: 'Time series cross',
      description:
        'The Time Series Cross endpoint calculates and returns historical cross-rate data for exotic forex pairs, cryptocurrencies, or stocks (e.g., Apple Inc. price in Indian Rupees) on the fly. It provides metadata about the requested symbol and a time series array with Open, High, Low, and Close prices, sorted descending by time, enabling analysis of price history and market trends.',
      operationId: 'GetTimeSeriesCross',
    },
  })

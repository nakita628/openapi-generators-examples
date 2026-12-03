import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesHtTrendMode200ResponseSchema,
  GetTimeSeriesHtTrendMode200ResponseMetaSchema,
  GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema,
  GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { HtTrendmodeModel } from './model'

export const htTrendmode = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesHtTrendMode200Response: GetTimeSeriesHtTrendMode200ResponseSchema,
    GetTimeSeriesHtTrendMode200ResponseMeta: GetTimeSeriesHtTrendMode200ResponseMetaSchema,
    GetTimeSeriesHtTrendMode200ResponseMetaIndicator:
      GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema,
    GetTimeSeriesHtTrendMode200ResponseValuesInner:
      GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/ht_trendmode', ({ query }) => { throw new Error('Not implemented') }, {
    query: HtTrendmodeModel.GetTimeSeriesHtTrendModeQuery,
    response: {
      200: 'GetTimeSeriesHtTrendMode200Response',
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
      summary: 'Hilbert transform trend vs cycle mode',
      description:
        'The Hilbert Transform Trend vs Cycle Mode (HT_TRENDMODE) endpoint identifies whether a market is in a trending or cyclical phase. It returns data indicating the current market phase, allowing users to adjust their trading strategies based on the prevailing conditions.',
      operationId: 'GetTimeSeriesHtTrendMode',
    },
  })

import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesHtTrendline200ResponseSchema,
  GetTimeSeriesHtTrendline200ResponseMetaSchema,
  GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema,
  GetTimeSeriesHtTrendline200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { HtTrendlineModel } from './model'

export const htTrendline = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesHtTrendline200Response: GetTimeSeriesHtTrendline200ResponseSchema,
    GetTimeSeriesHtTrendline200ResponseMeta: GetTimeSeriesHtTrendline200ResponseMetaSchema,
    GetTimeSeriesHtTrendline200ResponseMetaIndicator:
      GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema,
    GetTimeSeriesHtTrendline200ResponseValuesInner:
      GetTimeSeriesHtTrendline200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/ht_trendline', ({ query }) => { throw new Error('Not implemented') }, {
    query: HtTrendlineModel.GetTimeSeriesHtTrendlineQuery,
    response: {
      200: 'GetTimeSeriesHtTrendline200Response',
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
      summary: 'Hilbert transform instantaneous trendline',
      description:
        'The Hilbert Transform Instantaneous Trendline (HT_TRENDLINE) endpoint provides a smoothed moving average that aligns with the dominant market cycle. It returns data points that help traders identify current market trends and determine potential entry or exit points in trading.',
      operationId: 'GetTimeSeriesHtTrendline',
    },
  })

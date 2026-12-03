import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesIchimoku200ResponseSchema,
  GetTimeSeriesIchimoku200ResponseMetaSchema,
  GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema,
  GetTimeSeriesIchimoku200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { IchimokuModel } from './model'

export const ichimoku = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesIchimoku200Response: GetTimeSeriesIchimoku200ResponseSchema,
    GetTimeSeriesIchimoku200ResponseMeta: GetTimeSeriesIchimoku200ResponseMetaSchema,
    GetTimeSeriesIchimoku200ResponseMetaIndicator:
      GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema,
    GetTimeSeriesIchimoku200ResponseValuesInner: GetTimeSeriesIchimoku200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/ichimoku', ({ query }) => { throw new Error('Not implemented') }, {
    query: IchimokuModel.GetTimeSeriesIchimokuQuery,
    response: {
      200: 'GetTimeSeriesIchimoku200Response',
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
      summary: 'Ichimoku cloud',
      description:
        'The Ichimoku Cloud endpoint provides data on the Ichimoku Kinko Hyo indicator, offering insights into trend direction, support and resistance levels, and potential entry and exit points. It returns key components such as the Tenkan-sen, Kijun-sen, Senkou Span A, Senkou Span B, and Chikou Span. This data helps users evaluate market trends and identify strategic trading opportunities.',
      operationId: 'GetTimeSeriesIchimoku',
    },
  })

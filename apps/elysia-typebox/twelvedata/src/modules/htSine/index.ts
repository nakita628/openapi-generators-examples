import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesHtSine200ResponseSchema,
  GetTimeSeriesHtSine200ResponseMetaSchema,
  GetTimeSeriesHtSine200ResponseMetaIndicatorSchema,
  GetTimeSeriesHtSine200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { HtSineModel } from './model'

export const htSine = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesHtSine200Response: GetTimeSeriesHtSine200ResponseSchema,
    GetTimeSeriesHtSine200ResponseMeta: GetTimeSeriesHtSine200ResponseMetaSchema,
    GetTimeSeriesHtSine200ResponseMetaIndicator: GetTimeSeriesHtSine200ResponseMetaIndicatorSchema,
    GetTimeSeriesHtSine200ResponseValuesInner: GetTimeSeriesHtSine200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/ht_sine', ({ query }) => { throw new Error('Not implemented') }, {
    query: HtSineModel.GetTimeSeriesHtSineQuery,
    response: {
      200: 'GetTimeSeriesHtSine200Response',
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
      summary: 'Hilbert transform sine wave',
      description:
        'The Hilbert Transform Sine Wave (HT_SINE) endpoint provides sine and cosine wave components derived from the dominant market cycle. This data helps traders pinpoint potential market turning points and assess trend directions by analyzing cyclical patterns.',
      operationId: 'GetTimeSeriesHtSine',
    },
  })

import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesHtPhasor200ResponseSchema,
  GetTimeSeriesHtPhasor200ResponseMetaSchema,
  GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema,
  GetTimeSeriesHtPhasor200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { HtPhasorModel } from './model'

export const htPhasor = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesHtPhasor200Response: GetTimeSeriesHtPhasor200ResponseSchema,
    GetTimeSeriesHtPhasor200ResponseMeta: GetTimeSeriesHtPhasor200ResponseMetaSchema,
    GetTimeSeriesHtPhasor200ResponseMetaIndicator:
      GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema,
    GetTimeSeriesHtPhasor200ResponseValuesInner: GetTimeSeriesHtPhasor200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/ht_phasor', ({ query }) => { throw new Error('Not implemented') }, {
    query: HtPhasorModel.GetTimeSeriesHtPhasorQuery,
    response: {
      200: 'GetTimeSeriesHtPhasor200Response',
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
      summary: 'Hilbert transform phasor components',
      description:
        'The Hilbert Transform Phasor Components (HT_PHASOR) endpoint analyzes a price series to return two key components: in-phase and quadrature. These components help identify cyclical patterns and the direction of trends in the data. Use this endpoint to gain precise insights into the timing and strength of market cycles, enhancing your ability to track and predict price movements.',
      operationId: 'GetTimeSeriesHtPhasor',
    },
  })

import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesHtDcPhase200ResponseSchema,
  GetTimeSeriesHtDcPhase200ResponseMetaSchema,
  GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema,
  GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { HtDcphaseModel } from './model'

export const htDcphase = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesHtDcPhase200Response: GetTimeSeriesHtDcPhase200ResponseSchema,
    GetTimeSeriesHtDcPhase200ResponseMeta: GetTimeSeriesHtDcPhase200ResponseMetaSchema,
    GetTimeSeriesHtDcPhase200ResponseMetaIndicator:
      GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema,
    GetTimeSeriesHtDcPhase200ResponseValuesInner:
      GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/ht_dcphase', ({ query }) => { throw new Error('Not implemented') }, {
    query: HtDcphaseModel.GetTimeSeriesHtDcPhaseQuery,
    response: {
      200: 'GetTimeSeriesHtDcPhase200Response',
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
      summary: 'Hilbert transform dominant cycle phase',
      description:
        'The Hilbert Transform Dominant Cycle Phase (HT_DCPHASE) endpoint provides the current phase of the dominant market cycle for a given financial instrument. It returns numerical data indicating the phase angle, which can be used by traders to identify potential market entry and exit points based on cyclical patterns.',
      operationId: 'GetTimeSeriesHtDcPhase',
    },
  })

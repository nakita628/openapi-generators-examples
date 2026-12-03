import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesHtDcPeriod200ResponseSchema,
  GetTimeSeriesHtDcPeriod200ResponseMetaSchema,
  GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema,
  GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { HtDcperiodModel } from './model'

export const htDcperiod = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesHtDcPeriod200Response: GetTimeSeriesHtDcPeriod200ResponseSchema,
    GetTimeSeriesHtDcPeriod200ResponseMeta: GetTimeSeriesHtDcPeriod200ResponseMetaSchema,
    GetTimeSeriesHtDcPeriod200ResponseMetaIndicator:
      GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema,
    GetTimeSeriesHtDcPeriod200ResponseValuesInner:
      GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/ht_dcperiod', ({ query }) => { throw new Error('Not implemented') }, {
    query: HtDcperiodModel.GetTimeSeriesHtDcPeriodQuery,
    response: {
      200: 'GetTimeSeriesHtDcPeriod200Response',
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
      summary: 'Hilbert transform dominant cycle period',
      description:
        "The Hilbert Transform Dominant Cycle Period (HT_DCPERIOD) endpoint calculates the dominant cycle length of a financial instrument's price data. It returns a numerical value representing the cycle period, which traders can use to identify prevailing market cycles and adjust their trading strategies accordingly.",
      operationId: 'GetTimeSeriesHtDcPeriod',
    },
  })

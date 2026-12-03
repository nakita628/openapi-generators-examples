import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesUltOsc200ResponseSchema,
  GetTimeSeriesUltOsc200ResponseMetaSchema,
  GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema,
  GetTimeSeriesUltOsc200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { UltoscModel } from './model'

export const ultosc = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesUltOsc200Response: GetTimeSeriesUltOsc200ResponseSchema,
    GetTimeSeriesUltOsc200ResponseMeta: GetTimeSeriesUltOsc200ResponseMetaSchema,
    GetTimeSeriesUltOsc200ResponseMetaIndicator: GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema,
    GetTimeSeriesUltOsc200ResponseValuesInner: GetTimeSeriesUltOsc200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/ultosc', ({ query }) => { throw new Error('Not implemented') }, {
    query: UltoscModel.GetTimeSeriesUltOscQuery,
    response: {
      200: 'GetTimeSeriesUltOsc200Response',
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
      summary: 'Ultimate oscillator endpoint',
      description:
        'The Ultimate Oscillator endpoint (/ultosc) calculates a momentum oscillator that integrates short, intermediate, and long-term price movements to detect potential overbought or oversold conditions and possible trend reversals. It returns a time series of oscillator values, which can be used to assess market momentum and identify entry or exit points in trading strategies.',
      operationId: 'GetTimeSeriesUltOsc',
    },
  })

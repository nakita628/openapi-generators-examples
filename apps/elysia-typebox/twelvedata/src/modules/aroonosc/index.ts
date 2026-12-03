import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesAroonOsc200ResponseSchema,
  GetTimeSeriesAroonOsc200ResponseMetaSchema,
  GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema,
  GetTimeSeriesAroonOsc200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { AroonoscModel } from './model'

export const aroonosc = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesAroonOsc200Response: GetTimeSeriesAroonOsc200ResponseSchema,
    GetTimeSeriesAroonOsc200ResponseMeta: GetTimeSeriesAroonOsc200ResponseMetaSchema,
    GetTimeSeriesAroonOsc200ResponseMetaIndicator:
      GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema,
    GetTimeSeriesAroonOsc200ResponseValuesInner: GetTimeSeriesAroonOsc200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/aroonosc', ({ query }) => { throw new Error('Not implemented') }, {
    query: AroonoscModel.GetTimeSeriesAroonOscQuery,
    response: {
      200: 'GetTimeSeriesAroonOsc200Response',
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
      summary: 'Aroon oscillator',
      description:
        'The Aroon Oscillator endpoint provides the calculated difference between the Aroon Up and Aroon Down indicators for a given financial instrument. It returns a time series of values that help users identify the strength and direction of a trend, as well as potential trend reversals. This data is useful for traders and analysts seeking to evaluate market trends over a specified period.',
      operationId: 'GetTimeSeriesAroonOsc',
    },
  })

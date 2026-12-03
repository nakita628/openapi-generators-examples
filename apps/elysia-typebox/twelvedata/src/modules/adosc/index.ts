import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesAdOsc200ResponseSchema,
  GetTimeSeriesAdOsc200ResponseMetaSchema,
  GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema,
  GetTimeSeriesAdOsc200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { AdoscModel } from './model'

export const adosc = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesAdOsc200Response: GetTimeSeriesAdOsc200ResponseSchema,
    GetTimeSeriesAdOsc200ResponseMeta: GetTimeSeriesAdOsc200ResponseMetaSchema,
    GetTimeSeriesAdOsc200ResponseMetaIndicator: GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema,
    GetTimeSeriesAdOsc200ResponseValuesInner: GetTimeSeriesAdOsc200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/adosc', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdoscModel.GetTimeSeriesAdOscQuery,
    response: {
      200: 'GetTimeSeriesAdOsc200Response',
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
      summary: 'Accumulation/distribution oscillator',
      description:
        'The Accumulation/Distribution Oscillator endpoint (ADOSC) calculates a momentum indicator that highlights shifts in buying or selling pressure by analyzing price and volume data over different time frames. It returns numerical values that help users identify potential trend reversals in financial markets.',
      operationId: 'GetTimeSeriesAdOsc',
    },
  })

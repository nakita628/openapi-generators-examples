import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesSarExt200ResponseSchema,
  GetTimeSeriesSarExt200ResponseMetaSchema,
  GetTimeSeriesSarExt200ResponseMetaIndicatorSchema,
  GetTimeSeriesSarExt200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { SarextModel } from './model'

export const sarext = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesSarExt200Response: GetTimeSeriesSarExt200ResponseSchema,
    GetTimeSeriesSarExt200ResponseMeta: GetTimeSeriesSarExt200ResponseMetaSchema,
    GetTimeSeriesSarExt200ResponseMetaIndicator: GetTimeSeriesSarExt200ResponseMetaIndicatorSchema,
    GetTimeSeriesSarExt200ResponseValuesInner: GetTimeSeriesSarExt200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/sarext', ({ query }) => { throw new Error('Not implemented') }, {
    query: SarextModel.GetTimeSeriesSarExtQuery,
    response: {
      200: 'GetTimeSeriesSarExt200Response',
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
      summary: 'Parabolic stop and reverse extended',
      description:
        'The Parabolic SAR Extended (SAREXT) endpoint provides a customizable version of the Parabolic SAR indicator, which is used to identify potential entry and exit points in trading. Users can adjust parameters such as acceleration factors to tailor the indicator to specific trading strategies. The endpoint returns data points indicating potential trend reversals.',
      operationId: 'GetTimeSeriesSarExt',
    },
  })

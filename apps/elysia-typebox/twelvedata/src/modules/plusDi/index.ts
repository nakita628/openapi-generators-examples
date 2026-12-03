import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesPlusDI200ResponseSchema,
  GetTimeSeriesPlusDI200ResponseMetaSchema,
  GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema,
  GetTimeSeriesPlusDI200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { PlusDiModel } from './model'

export const plusDi = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesPlusDI200Response: GetTimeSeriesPlusDI200ResponseSchema,
    GetTimeSeriesPlusDI200ResponseMeta: GetTimeSeriesPlusDI200ResponseMetaSchema,
    GetTimeSeriesPlusDI200ResponseMetaIndicator: GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema,
    GetTimeSeriesPlusDI200ResponseValuesInner: GetTimeSeriesPlusDI200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/plus_di', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlusDiModel.GetTimeSeriesPlusDIQuery,
    response: {
      200: 'GetTimeSeriesPlusDI200Response',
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
      summary: 'Plus directional indicator',
      description:
        "The Plus Directional Indicator endpoint (/plus_di) provides data on the strength of a security's upward price movement by calculating the Plus Directional Indicator (PLUS_DI). It returns a time series of PLUS_DI values, which can be used to assess the intensity of upward trends in a security's price over a specified period.",
      operationId: 'GetTimeSeriesPlusDI',
    },
  })

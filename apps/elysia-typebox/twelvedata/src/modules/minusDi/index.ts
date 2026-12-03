import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesMinusDI200ResponseSchema,
  GetTimeSeriesMinusDI200ResponseMetaSchema,
  GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema,
  GetTimeSeriesMinusDI200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { MinusDiModel } from './model'

export const minusDi = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesMinusDI200Response: GetTimeSeriesMinusDI200ResponseSchema,
    GetTimeSeriesMinusDI200ResponseMeta: GetTimeSeriesMinusDI200ResponseMetaSchema,
    GetTimeSeriesMinusDI200ResponseMetaIndicator:
      GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema,
    GetTimeSeriesMinusDI200ResponseValuesInner: GetTimeSeriesMinusDI200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/minus_di', ({ query }) => { throw new Error('Not implemented') }, {
    query: MinusDiModel.GetTimeSeriesMinusDIQuery,
    response: {
      200: 'GetTimeSeriesMinusDI200Response',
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
      summary: 'Minus directional indicator',
      description:
        "The Minus Directional Indicator (MINUS_DI) endpoint calculates and returns the strength of a security's downward price movement over a specified period. This data is useful for traders and analysts looking to identify bearish trends and assess the intensity of price declines in financial markets.",
      operationId: 'GetTimeSeriesMinusDI',
    },
  })

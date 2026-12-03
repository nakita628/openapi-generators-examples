import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesMinusDM200ResponseSchema,
  GetTimeSeriesMinusDM200ResponseMetaSchema,
  GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema,
  GetTimeSeriesMinusDM200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { MinusDmModel } from './model'

export const minusDm = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesMinusDM200Response: GetTimeSeriesMinusDM200ResponseSchema,
    GetTimeSeriesMinusDM200ResponseMeta: GetTimeSeriesMinusDM200ResponseMetaSchema,
    GetTimeSeriesMinusDM200ResponseMetaIndicator:
      GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema,
    GetTimeSeriesMinusDM200ResponseValuesInner: GetTimeSeriesMinusDM200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/minus_dm', ({ query }) => { throw new Error('Not implemented') }, {
    query: MinusDmModel.GetTimeSeriesMinusDMQuery,
    response: {
      200: 'GetTimeSeriesMinusDM200Response',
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
      summary: 'Minus directional movement',
      description:
        'The Minus Directional Movement endpoint (MINUS_DM) calculates the downward price movement of a security over a specified period. It returns a series of values indicating the strength of downward trends, useful for traders to identify potential selling opportunities or confirm bearish market conditions.',
      operationId: 'GetTimeSeriesMinusDM',
    },
  })

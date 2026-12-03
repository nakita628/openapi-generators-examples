import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesSqrt200ResponseSchema,
  GetTimeSeriesSqrt200ResponseMetaSchema,
  GetTimeSeriesSqrt200ResponseMetaIndicatorSchema,
  GetTimeSeriesSqrt200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { SqrtModel } from './model'

export const sqrt = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesSqrt200Response: GetTimeSeriesSqrt200ResponseSchema,
    GetTimeSeriesSqrt200ResponseMeta: GetTimeSeriesSqrt200ResponseMetaSchema,
    GetTimeSeriesSqrt200ResponseMetaIndicator: GetTimeSeriesSqrt200ResponseMetaIndicatorSchema,
    GetTimeSeriesSqrt200ResponseValuesInner: GetTimeSeriesSqrt200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/sqrt', ({ query }) => { throw new Error('Not implemented') }, {
    query: SqrtModel.GetTimeSeriesSqrtQuery,
    response: {
      200: 'GetTimeSeriesSqrt200Response',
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
      summary: 'Square root',
      description:
        'The Square Root (SQRT) endpoint computes the square root of a specified numerical input. It returns a single numerical value representing the square root, which can be used in various mathematical computations or financial models requiring this specific transformation.',
      operationId: 'GetTimeSeriesSqrt',
    },
  })

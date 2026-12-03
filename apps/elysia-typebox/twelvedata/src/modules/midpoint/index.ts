import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesMidPoint200ResponseSchema,
  GetTimeSeriesMidPoint200ResponseMetaSchema,
  GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema,
  GetTimeSeriesMidPoint200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { MidpointModel } from './model'

export const midpoint = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesMidPoint200Response: GetTimeSeriesMidPoint200ResponseSchema,
    GetTimeSeriesMidPoint200ResponseMeta: GetTimeSeriesMidPoint200ResponseMetaSchema,
    GetTimeSeriesMidPoint200ResponseMetaIndicator:
      GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema,
    GetTimeSeriesMidPoint200ResponseValuesInner: GetTimeSeriesMidPoint200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/midpoint', ({ query }) => { throw new Error('Not implemented') }, {
    query: MidpointModel.GetTimeSeriesMidPointQuery,
    response: {
      200: 'GetTimeSeriesMidPoint200Response',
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
      summary: 'Midpoint',
      description:
        'The Midpoint (MIDPOINT) endpoint calculates the average value between the highest and lowest prices of a financial instrument over a specified period. It returns a time series of midpoint values, which can help users identify price trends and smooth out short-term fluctuations in the data.',
      operationId: 'GetTimeSeriesMidPoint',
    },
  })

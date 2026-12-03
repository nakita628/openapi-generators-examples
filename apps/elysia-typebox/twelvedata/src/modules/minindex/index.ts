import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesMinIndex200ResponseSchema,
  GetTimeSeriesMinIndex200ResponseMetaSchema,
  GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema,
  GetTimeSeriesMinIndex200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { MinindexModel } from './model'

export const minindex = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesMinIndex200Response: GetTimeSeriesMinIndex200ResponseSchema,
    GetTimeSeriesMinIndex200ResponseMeta: GetTimeSeriesMinIndex200ResponseMetaSchema,
    GetTimeSeriesMinIndex200ResponseMetaIndicator:
      GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema,
    GetTimeSeriesMinIndex200ResponseValuesInner: GetTimeSeriesMinIndex200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/minindex', ({ query }) => { throw new Error('Not implemented') }, {
    query: MinindexModel.GetTimeSeriesMinIndexQuery,
    response: {
      200: 'GetTimeSeriesMinIndex200Response',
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
      summary: 'Minimum index',
      description:
        'The Minimum Index (MININDEX) endpoint identifies the position of the lowest value within a specified data series over a given time frame. It returns the index number corresponding to the earliest occurrence of this minimum value. This is useful for pinpointing when the lowest price or value occurred in a dataset, aiding in time-based analysis of data trends.',
      operationId: 'GetTimeSeriesMinIndex',
    },
  })

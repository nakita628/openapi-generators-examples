import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesMinMaxIndex200ResponseSchema,
  GetTimeSeriesMinMaxIndex200ResponseMetaSchema,
  GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema,
  GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { MinmaxindexModel } from './model'

export const minmaxindex = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesMinMaxIndex200Response: GetTimeSeriesMinMaxIndex200ResponseSchema,
    GetTimeSeriesMinMaxIndex200ResponseMeta: GetTimeSeriesMinMaxIndex200ResponseMetaSchema,
    GetTimeSeriesMinMaxIndex200ResponseMetaIndicator:
      GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema,
    GetTimeSeriesMinMaxIndex200ResponseValuesInner:
      GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/minmaxindex', ({ query }) => { throw new Error('Not implemented') }, {
    query: MinmaxindexModel.GetTimeSeriesMinMaxIndexQuery,
    response: {
      200: 'GetTimeSeriesMinMaxIndex200Response',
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
      summary: 'Minimum and maximum index',
      description:
        'The Minimum and Maximum Index (MINMAXINDEX) endpoint identifies the positions of the lowest and highest values within a specified data series period. It returns indices that indicate when these extreme values occur, allowing users to pinpoint significant price changes over time.',
      operationId: 'GetTimeSeriesMinMaxIndex',
    },
  })

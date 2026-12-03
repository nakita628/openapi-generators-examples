import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesMaxIndex200ResponseSchema,
  GetTimeSeriesMaxIndex200ResponseMetaSchema,
  GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema,
  GetTimeSeriesMaxIndex200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { MaxindexModel } from './model'

export const maxindex = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesMaxIndex200Response: GetTimeSeriesMaxIndex200ResponseSchema,
    GetTimeSeriesMaxIndex200ResponseMeta: GetTimeSeriesMaxIndex200ResponseMetaSchema,
    GetTimeSeriesMaxIndex200ResponseMetaIndicator:
      GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema,
    GetTimeSeriesMaxIndex200ResponseValuesInner: GetTimeSeriesMaxIndex200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/maxindex', ({ query }) => { throw new Error('Not implemented') }, {
    query: MaxindexModel.GetTimeSeriesMaxIndexQuery,
    response: {
      200: 'GetTimeSeriesMaxIndex200Response',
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
      summary: 'Maximum Index',
      description:
        'The Maximum Index (MAXINDEX) endpoint identifies the position of the highest value within a specified data series over a given time frame. It returns the index where the peak value occurs, allowing users to pinpoint when the maximum price or value was reached in the series. This is useful for tracking the timing of significant peaks in financial data.',
      operationId: 'GetTimeSeriesMaxIndex',
    },
  })

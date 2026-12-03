import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesAdx200ResponseSchema,
  GetTimeSeriesAdx200ResponseMetaSchema,
  GetTimeSeriesAdx200ResponseMetaIndicatorSchema,
  GetTimeSeriesAdx200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { AdxModel } from './model'

export const adx = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesAdx200Response: GetTimeSeriesAdx200ResponseSchema,
    GetTimeSeriesAdx200ResponseMeta: GetTimeSeriesAdx200ResponseMetaSchema,
    GetTimeSeriesAdx200ResponseMetaIndicator: GetTimeSeriesAdx200ResponseMetaIndicatorSchema,
    GetTimeSeriesAdx200ResponseValuesInner: GetTimeSeriesAdx200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/adx', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdxModel.GetTimeSeriesAdxQuery,
    response: {
      200: 'GetTimeSeriesAdx200Response',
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
      summary: 'Average directional index',
      description:
        'The Average Directional Index (ADX) endpoint provides data on the strength of a market trend, regardless of its direction. It returns a numerical value that helps users identify whether a market is trending or moving sideways.',
      operationId: 'GetTimeSeriesAdx',
    },
  })

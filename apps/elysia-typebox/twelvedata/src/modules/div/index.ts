import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesDiv200ResponseSchema,
  GetTimeSeriesDiv200ResponseMetaSchema,
  GetTimeSeriesDiv200ResponseMetaIndicatorSchema,
  GetTimeSeriesDiv200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { DivModel } from './model'

export const div = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesDiv200Response: GetTimeSeriesDiv200ResponseSchema,
    GetTimeSeriesDiv200ResponseMeta: GetTimeSeriesDiv200ResponseMetaSchema,
    GetTimeSeriesDiv200ResponseMetaIndicator: GetTimeSeriesDiv200ResponseMetaIndicatorSchema,
    GetTimeSeriesDiv200ResponseValuesInner: GetTimeSeriesDiv200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/div', ({ query }) => { throw new Error('Not implemented') }, {
    query: DivModel.GetTimeSeriesDivQuery,
    response: {
      200: 'GetTimeSeriesDiv200Response',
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
      summary: 'Division',
      description:
        'The Division (DIV) endpoint calculates the result of dividing one data series by another, providing a normalized output. It is commonly used to combine or adjust multiple technical indicators or price data for comparative analysis. This endpoint returns the division results as a time series, allowing users to easily interpret and utilize the normalized data in their financial models or charts.',
      operationId: 'GetTimeSeriesDiv',
    },
  })

import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesLinearRegSlope200ResponseSchema,
  GetTimeSeriesLinearRegSlope200ResponseMetaSchema,
  GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema,
  GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { LinearregslopeModel } from './model'

export const linearregslope = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesLinearRegSlope200Response: GetTimeSeriesLinearRegSlope200ResponseSchema,
    GetTimeSeriesLinearRegSlope200ResponseMeta: GetTimeSeriesLinearRegSlope200ResponseMetaSchema,
    GetTimeSeriesLinearRegSlope200ResponseMetaIndicator:
      GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema,
    GetTimeSeriesLinearRegSlope200ResponseValuesInner:
      GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/linearregslope', ({ query }) => { throw new Error('Not implemented') }, {
    query: LinearregslopeModel.GetTimeSeriesLinearRegSlopeQuery,
    response: {
      200: 'GetTimeSeriesLinearRegSlope200Response',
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
      summary: 'Linear regression slope',
      description:
        'The Linear Regression Slope endpoint (LINEARREGSLOPE) calculates the slope of a linear regression line for a given dataset, reflecting the rate of change in the data trend over a specified period. It returns a numerical value representing this slope, which can be used to assess the direction and strength of the trend in the dataset.',
      operationId: 'GetTimeSeriesLinearRegSlope',
    },
  })

import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesLinearRegAngle200ResponseSchema,
  GetTimeSeriesLinearRegAngle200ResponseMetaSchema,
  GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema,
  GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { LinearregangleModel } from './model'

export const linearregangle = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesLinearRegAngle200Response: GetTimeSeriesLinearRegAngle200ResponseSchema,
    GetTimeSeriesLinearRegAngle200ResponseMeta: GetTimeSeriesLinearRegAngle200ResponseMetaSchema,
    GetTimeSeriesLinearRegAngle200ResponseMetaIndicator:
      GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema,
    GetTimeSeriesLinearRegAngle200ResponseValuesInner:
      GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/linearregangle', ({ query }) => { throw new Error('Not implemented') }, {
    query: LinearregangleModel.GetTimeSeriesLinearRegAngleQuery,
    response: {
      200: 'GetTimeSeriesLinearRegAngle200Response',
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
      summary: 'Linear regression angle',
      description:
        'The Linear Regression Angle endpoint (LINEARREGANGLE) calculates the angle of the linear regression line for a given time series of stock prices. It returns the slope of the trend line, expressed in degrees, which helps users identify the direction and steepness of a trend over a specified period. This data is useful for detecting upward or downward trends in asset prices.',
      operationId: 'GetTimeSeriesLinearRegAngle',
    },
  })

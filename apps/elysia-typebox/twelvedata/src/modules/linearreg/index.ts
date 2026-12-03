import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesLinearReg200ResponseSchema,
  GetTimeSeriesLinearReg200ResponseMetaSchema,
  GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema,
  GetTimeSeriesLinearReg200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { LinearregModel } from './model'

export const linearreg = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesLinearReg200Response: GetTimeSeriesLinearReg200ResponseSchema,
    GetTimeSeriesLinearReg200ResponseMeta: GetTimeSeriesLinearReg200ResponseMetaSchema,
    GetTimeSeriesLinearReg200ResponseMetaIndicator:
      GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema,
    GetTimeSeriesLinearReg200ResponseValuesInner:
      GetTimeSeriesLinearReg200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/linearreg', ({ query }) => { throw new Error('Not implemented') }, {
    query: LinearregModel.GetTimeSeriesLinearRegQuery,
    response: {
      200: 'GetTimeSeriesLinearReg200Response',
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
      summary: 'Linear regression',
      description:
        'The Linear Regression endpoint (LINEARREG) calculates the best-fit straight line through a series of financial data points. It returns the slope and intercept values of this line, allowing users to determine the overall direction of a market trend and identify potential support or resistance levels.',
      operationId: 'GetTimeSeriesLinearReg',
    },
  })

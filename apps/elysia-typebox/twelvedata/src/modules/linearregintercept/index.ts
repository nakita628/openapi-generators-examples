import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesLinearRegIntercept200ResponseSchema,
  GetTimeSeriesLinearRegIntercept200ResponseMetaSchema,
  GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema,
  GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { LinearreginterceptModel } from './model'

export const linearregintercept = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesLinearRegIntercept200Response: GetTimeSeriesLinearRegIntercept200ResponseSchema,
    GetTimeSeriesLinearRegIntercept200ResponseMeta:
      GetTimeSeriesLinearRegIntercept200ResponseMetaSchema,
    GetTimeSeriesLinearRegIntercept200ResponseMetaIndicator:
      GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema,
    GetTimeSeriesLinearRegIntercept200ResponseValuesInner:
      GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/linearregintercept', ({ query }) => { throw new Error('Not implemented') }, {
    query: LinearreginterceptModel.GetTimeSeriesLinearRegInterceptQuery,
    response: {
      200: 'GetTimeSeriesLinearRegIntercept200Response',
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
      summary: 'Linear regression intercept',
      description:
        'The Linear Regression Intercept endpoint (LINEARREGINTERCEPT) calculates the y-intercept of a linear regression line for a given dataset. It returns the value where the regression line crosses the y-axis, providing a numerical reference point for understanding the starting position of a trend over a specified period. This can be useful for users needing to establish baseline values in their data analysis.',
      operationId: 'GetTimeSeriesLinearRegIntercept',
    },
  })

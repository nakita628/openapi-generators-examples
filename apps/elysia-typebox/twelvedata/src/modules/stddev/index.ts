import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesStdDev200ResponseSchema,
  GetTimeSeriesStdDev200ResponseMetaSchema,
  GetTimeSeriesStdDev200ResponseMetaIndicatorSchema,
  GetTimeSeriesStdDev200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { StddevModel } from './model'

export const stddev = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesStdDev200Response: GetTimeSeriesStdDev200ResponseSchema,
    GetTimeSeriesStdDev200ResponseMeta: GetTimeSeriesStdDev200ResponseMetaSchema,
    GetTimeSeriesStdDev200ResponseMetaIndicator: GetTimeSeriesStdDev200ResponseMetaIndicatorSchema,
    GetTimeSeriesStdDev200ResponseValuesInner: GetTimeSeriesStdDev200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/stddev', ({ query }) => { throw new Error('Not implemented') }, {
    query: StddevModel.GetTimeSeriesStdDevQuery,
    response: {
      200: 'GetTimeSeriesStdDev200Response',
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
      summary: 'Standard deviation',
      description:
        "The Standard Deviation (STDDEV) endpoint calculates the dispersion of a financial instrument's price data from its average value. It returns a numerical value representing the volatility of the asset over a specified period. This endpoint is useful for traders and analysts to assess price variability and identify periods of high or low volatility in the market.",
      operationId: 'GetTimeSeriesStdDev',
    },
  })

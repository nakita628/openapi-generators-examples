import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesPivotPointsHL200ResponseSchema,
  GetTimeSeriesPivotPointsHL200ResponseMetaSchema,
  GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema,
  GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { PivotPointsHlModel } from './model'

export const pivotPointsHl = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesPivotPointsHL200Response: GetTimeSeriesPivotPointsHL200ResponseSchema,
    GetTimeSeriesPivotPointsHL200ResponseMeta: GetTimeSeriesPivotPointsHL200ResponseMetaSchema,
    GetTimeSeriesPivotPointsHL200ResponseMetaIndicator:
      GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema,
    GetTimeSeriesPivotPointsHL200ResponseValuesInner:
      GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/pivot_points_hl', ({ query }) => { throw new Error('Not implemented') }, {
    query: PivotPointsHlModel.GetTimeSeriesPivotPointsHLQuery,
    response: {
      200: 'GetTimeSeriesPivotPointsHL200Response',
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
      summary: 'Pivot points high low',
      description:
        'The Pivot Points High Low (PIVOT_POINTS_HL) endpoint calculates key support and resistance levels for a security by analyzing its highest and lowest prices over a specified period. This endpoint returns data that includes pivot points, support levels, and resistance levels, which can be used to identify potential price reversal zones and optimize trade entry and exit strategies.',
      operationId: 'GetTimeSeriesPivotPointsHL',
    },
  })

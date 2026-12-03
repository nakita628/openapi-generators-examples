import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesPercentB200ResponseSchema,
  GetTimeSeriesPercentB200ResponseMetaSchema,
  GetTimeSeriesPercentB200ResponseMetaIndicatorSchema,
  GetTimeSeriesPercentB200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { PercentBModel } from './model'

export const percentB = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesPercentB200Response: GetTimeSeriesPercentB200ResponseSchema,
    GetTimeSeriesPercentB200ResponseMeta: GetTimeSeriesPercentB200ResponseMetaSchema,
    GetTimeSeriesPercentB200ResponseMetaIndicator:
      GetTimeSeriesPercentB200ResponseMetaIndicatorSchema,
    GetTimeSeriesPercentB200ResponseValuesInner: GetTimeSeriesPercentB200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/percent_b', ({ query }) => { throw new Error('Not implemented') }, {
    query: PercentBModel.GetTimeSeriesPercent_BQuery,
    response: {
      200: 'GetTimeSeriesPercentB200Response',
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
      summary: 'Percent B',
      description:
        "The Percent B (%B) endpoint calculates and returns the %B value, which indicates the position of a security's price relative to its Bollinger Bands. This data helps users determine if a security is near the upper or lower band, potentially signaling overbought or oversold conditions.",
      operationId: 'GetTimeSeriesPercent_B',
    },
  })

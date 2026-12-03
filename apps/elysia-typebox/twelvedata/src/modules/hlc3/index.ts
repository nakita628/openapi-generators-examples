import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesHlc3200ResponseSchema,
  GetTimeSeriesHlc3200ResponseMetaSchema,
  GetTimeSeriesHlc3200ResponseMetaIndicatorSchema,
  GetTimeSeriesHlc3200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { Hlc3Model } from './model'

export const hlc3 = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesHlc3200Response: GetTimeSeriesHlc3200ResponseSchema,
    GetTimeSeriesHlc3200ResponseMeta: GetTimeSeriesHlc3200ResponseMetaSchema,
    GetTimeSeriesHlc3200ResponseMetaIndicator: GetTimeSeriesHlc3200ResponseMetaIndicatorSchema,
    GetTimeSeriesHlc3200ResponseValuesInner: GetTimeSeriesHlc3200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/hlc3', ({ query }) => { throw new Error('Not implemented') }, {
    query: Hlc3Model.GetTimeSeriesHlc3Query,
    response: {
      200: 'GetTimeSeriesHlc3200Response',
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
      summary: 'High, low, close average',
      description:
        "The High, Low, Close Average (HLC3) endpoint calculates and returns the average of a security's high, low, and close prices for a specified period. This endpoint provides a straightforward metric to assess price trends, helping users quickly identify the average price level of a security over time.",
      operationId: 'GetTimeSeriesHlc3',
    },
  })

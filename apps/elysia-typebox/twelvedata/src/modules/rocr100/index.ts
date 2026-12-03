import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesRocr100200ResponseSchema,
  GetTimeSeriesRocr100200ResponseMetaSchema,
  GetTimeSeriesRocr100200ResponseMetaIndicatorSchema,
  GetTimeSeriesRocr100200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { Rocr100Model } from './model'

export const rocr100 = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesRocr100200Response: GetTimeSeriesRocr100200ResponseSchema,
    GetTimeSeriesRocr100200ResponseMeta: GetTimeSeriesRocr100200ResponseMetaSchema,
    GetTimeSeriesRocr100200ResponseMetaIndicator:
      GetTimeSeriesRocr100200ResponseMetaIndicatorSchema,
    GetTimeSeriesRocr100200ResponseValuesInner: GetTimeSeriesRocr100200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/rocr100', ({ query }) => { throw new Error('Not implemented') }, {
    query: Rocr100Model.GetTimeSeriesRocr100Query,
    response: {
      200: 'GetTimeSeriesRocr100200Response',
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
      summary: 'Rate of change ratio 100',
      description:
        "The Rate of Change Ratio 100 (ROCR100) endpoint calculates the percentage change in a security's price over a specified period, expressed as a ratio to 100. It returns data that highlights the momentum of the price movement and identifies potential trend reversals. This endpoint is useful for users looking to assess the strength and direction of a security's price trend over time.",
      operationId: 'GetTimeSeriesRocr100',
    },
  })

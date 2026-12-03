import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesWclPrice200ResponseSchema,
  GetTimeSeriesWclPrice200ResponseMetaSchema,
  GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema,
  GetTimeSeriesWclPrice200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { WclpriceModel } from './model'

export const wclprice = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesWclPrice200Response: GetTimeSeriesWclPrice200ResponseSchema,
    GetTimeSeriesWclPrice200ResponseMeta: GetTimeSeriesWclPrice200ResponseMetaSchema,
    GetTimeSeriesWclPrice200ResponseMetaIndicator:
      GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema,
    GetTimeSeriesWclPrice200ResponseValuesInner: GetTimeSeriesWclPrice200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/wclprice', ({ query }) => { throw new Error('Not implemented') }, {
    query: WclpriceModel.GetTimeSeriesWclPriceQuery,
    response: {
      200: 'GetTimeSeriesWclPrice200Response',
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
      summary: 'Weighted close price',
      description:
        "The Weighted Close Price (WCLPRICE) endpoint calculates a security's average price by giving additional weight to the closing price, using the formula: (High + Low + Close * 2) / 4.",
      operationId: 'GetTimeSeriesWclPrice',
    },
  })

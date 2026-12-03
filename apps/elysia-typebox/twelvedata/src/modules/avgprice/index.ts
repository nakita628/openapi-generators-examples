import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesAvgPrice200ResponseSchema,
  GetTimeSeriesAvgPrice200ResponseMetaSchema,
  GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema,
  GetTimeSeriesAvgPrice200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { AvgpriceModel } from './model'

export const avgprice = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesAvgPrice200Response: GetTimeSeriesAvgPrice200ResponseSchema,
    GetTimeSeriesAvgPrice200ResponseMeta: GetTimeSeriesAvgPrice200ResponseMetaSchema,
    GetTimeSeriesAvgPrice200ResponseMetaIndicator:
      GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema,
    GetTimeSeriesAvgPrice200ResponseValuesInner: GetTimeSeriesAvgPrice200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/avgprice', ({ query }) => { throw new Error('Not implemented') }, {
    query: AvgpriceModel.GetTimeSeriesAvgPriceQuery,
    response: {
      200: 'GetTimeSeriesAvgPrice200Response',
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
      summary: 'Average price',
      description:
        "The Average Price (AVGPRICE) endpoint calculates and returns the mean value of a security's open, high, low, and close prices. This endpoint provides a straightforward metric to assess the overall price level of a security over a specified period.",
      operationId: 'GetTimeSeriesAvgPrice',
    },
  })

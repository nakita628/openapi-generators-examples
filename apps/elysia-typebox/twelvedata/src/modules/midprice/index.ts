import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesMidPrice200ResponseSchema,
  GetTimeSeriesMidPrice200ResponseMetaSchema,
  GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema,
  GetTimeSeriesMidPrice200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { MidpriceModel } from './model'

export const midprice = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesMidPrice200Response: GetTimeSeriesMidPrice200ResponseSchema,
    GetTimeSeriesMidPrice200ResponseMeta: GetTimeSeriesMidPrice200ResponseMetaSchema,
    GetTimeSeriesMidPrice200ResponseMetaIndicator:
      GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema,
    GetTimeSeriesMidPrice200ResponseValuesInner: GetTimeSeriesMidPrice200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/midprice', ({ query }) => { throw new Error('Not implemented') }, {
    query: MidpriceModel.GetTimeSeriesMidPriceQuery,
    response: {
      200: 'GetTimeSeriesMidPrice200Response',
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
      summary: 'Midprice',
      description:
        "The Midprice (MIDPRICE) endpoint calculates and returns the average of a financial instrument's highest and lowest prices over a specified time period. This data provides a smoothed representation of price movements, helping users identify potential support or resistance levels in the market.",
      operationId: 'GetTimeSeriesMidPrice',
    },
  })

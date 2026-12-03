import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesTypPrice200ResponseSchema,
  GetTimeSeriesTypPrice200ResponseMetaSchema,
  GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema,
  GetTimeSeriesTypPrice200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { TyppriceModel } from './model'

export const typprice = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesTypPrice200Response: GetTimeSeriesTypPrice200ResponseSchema,
    GetTimeSeriesTypPrice200ResponseMeta: GetTimeSeriesTypPrice200ResponseMetaSchema,
    GetTimeSeriesTypPrice200ResponseMetaIndicator:
      GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema,
    GetTimeSeriesTypPrice200ResponseValuesInner: GetTimeSeriesTypPrice200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/typprice', ({ query }) => { throw new Error('Not implemented') }, {
    query: TyppriceModel.GetTimeSeriesTypPriceQuery,
    response: {
      200: 'GetTimeSeriesTypPrice200Response',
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
      summary: 'Typical price',
      description:
        "The Typical Price (TYPPRICE) endpoint calculates and returns the average of a financial instrument's high, low, and close prices for a given period. This endpoint provides a simplified metric that reflects the central tendency of price movements, useful for traders and analysts who need a straightforward view of price trends.",
      operationId: 'GetTimeSeriesTypPrice',
    },
  })

import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesMedPrice200ResponseSchema,
  GetTimeSeriesMedPrice200ResponseMetaSchema,
  GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema,
  GetTimeSeriesMedPrice200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { MedpriceModel } from './model'

export const medprice = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesMedPrice200Response: GetTimeSeriesMedPrice200ResponseSchema,
    GetTimeSeriesMedPrice200ResponseMeta: GetTimeSeriesMedPrice200ResponseMetaSchema,
    GetTimeSeriesMedPrice200ResponseMetaIndicator:
      GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema,
    GetTimeSeriesMedPrice200ResponseValuesInner: GetTimeSeriesMedPrice200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/medprice', ({ query }) => { throw new Error('Not implemented') }, {
    query: MedpriceModel.GetTimeSeriesMedPriceQuery,
    response: {
      200: 'GetTimeSeriesMedPrice200Response',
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
      summary: 'Median price',
      description:
        'The Median Price (MEDPRICE) endpoint calculates and returns the average of the high and low prices of a security for a specified period. This endpoint provides a simplified view of price movements, helping users quickly assess price trends by focusing on the midpoint of price action.',
      operationId: 'GetTimeSeriesMedPrice',
    },
  })

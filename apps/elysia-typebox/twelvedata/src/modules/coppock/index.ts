import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesCoppock200ResponseSchema,
  GetTimeSeriesCoppock200ResponseMetaSchema,
  GetTimeSeriesCoppock200ResponseMetaIndicatorSchema,
  GetTimeSeriesCoppock200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { CoppockModel } from './model'

export const coppock = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesCoppock200Response: GetTimeSeriesCoppock200ResponseSchema,
    GetTimeSeriesCoppock200ResponseMeta: GetTimeSeriesCoppock200ResponseMetaSchema,
    GetTimeSeriesCoppock200ResponseMetaIndicator:
      GetTimeSeriesCoppock200ResponseMetaIndicatorSchema,
    GetTimeSeriesCoppock200ResponseValuesInner: GetTimeSeriesCoppock200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/coppock', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoppockModel.GetTimeSeriesCoppockQuery,
    response: {
      200: 'GetTimeSeriesCoppock200Response',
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
      summary: 'Coppock curve',
      description:
        "The Coppock Curve is a momentum oscillator used to detect potential long-term trend reversals in financial markets. It returns the calculated values of this indicator over a specified period, allowing users to identify when a security's price may be shifting from a downtrend to an uptrend. This endpoint is particularly useful for analyzing securities in bottoming markets.",
      operationId: 'GetTimeSeriesCoppock',
    },
  })

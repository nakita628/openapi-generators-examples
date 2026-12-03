import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesMacdSlope200ResponseSchema,
  GetTimeSeriesMacdSlope200ResponseMetaSchema,
  GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema,
  GetTimeSeriesMacdSlope200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { MacdSlopeModel } from './model'

export const macdSlope = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesMacdSlope200Response: GetTimeSeriesMacdSlope200ResponseSchema,
    GetTimeSeriesMacdSlope200ResponseMeta: GetTimeSeriesMacdSlope200ResponseMetaSchema,
    GetTimeSeriesMacdSlope200ResponseMetaIndicator:
      GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema,
    GetTimeSeriesMacdSlope200ResponseValuesInner:
      GetTimeSeriesMacdSlope200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/macd_slope', ({ query }) => { throw new Error('Not implemented') }, {
    query: MacdSlopeModel.GetTimeSeriesMacdSlopeQuery,
    response: {
      200: 'GetTimeSeriesMacdSlope200Response',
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
      summary: 'Moving average convergence divergence slope',
      description:
        "The Moving Average Convergence Divergence (MACD) Slope endpoint provides the rate of change of the MACD line for a given security. It returns data on how quickly the MACD line is rising or falling, offering insights into the momentum shifts in the security's price. This information is useful for traders looking to gauge the speed of price movements and potential trend reversals.",
      operationId: 'GetTimeSeriesMacdSlope',
    },
  })

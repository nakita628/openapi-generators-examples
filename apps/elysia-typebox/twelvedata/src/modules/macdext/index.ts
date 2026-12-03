import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesMacdExt200ResponseSchema,
  GetTimeSeriesMacdExt200ResponseMetaSchema,
  GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema,
  GetTimeSeriesMacdExt200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { MacdextModel } from './model'

export const macdext = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesMacdExt200Response: GetTimeSeriesMacdExt200ResponseSchema,
    GetTimeSeriesMacdExt200ResponseMeta: GetTimeSeriesMacdExt200ResponseMetaSchema,
    GetTimeSeriesMacdExt200ResponseMetaIndicator:
      GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema,
    GetTimeSeriesMacdExt200ResponseValuesInner: GetTimeSeriesMacdExt200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/macdext', ({ query }) => { throw new Error('Not implemented') }, {
    query: MacdextModel.GetTimeSeriesMacdExtQuery,
    response: {
      200: 'GetTimeSeriesMacdExt200Response',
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
      summary: 'Moving average convergence divergence extension',
      description:
        "The Moving Average Convergence Divergence Extension (MACDEXT) endpoint provides a customizable version of the MACD indicator, allowing users to specify different moving average types and parameters. It returns data that includes the MACD line, signal line, and histogram values, tailored to the user's chosen settings. This endpoint is useful for traders who require flexibility in analyzing price trends and momentum by adjusting the calculation methods to fit their specific trading strategies.",
      operationId: 'GetTimeSeriesMacdExt',
    },
  })

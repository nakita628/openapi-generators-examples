import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesStochRsi200ResponseSchema,
  GetTimeSeriesStochRsi200ResponseMetaSchema,
  GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema,
  GetTimeSeriesStochRsi200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { StochrsiModel } from './model'

export const stochrsi = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesStochRsi200Response: GetTimeSeriesStochRsi200ResponseSchema,
    GetTimeSeriesStochRsi200ResponseMeta: GetTimeSeriesStochRsi200ResponseMetaSchema,
    GetTimeSeriesStochRsi200ResponseMetaIndicator:
      GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema,
    GetTimeSeriesStochRsi200ResponseValuesInner: GetTimeSeriesStochRsi200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/stochrsi', ({ query }) => { throw new Error('Not implemented') }, {
    query: StochrsiModel.GetTimeSeriesStochRsiQuery,
    response: {
      200: 'GetTimeSeriesStochRsi200Response',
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
      summary: 'Stochastic relative strength index',
      description:
        'The Stochastic Relative Strength Index (Stochastic RSI) endpoint calculates the Stochastic RSI values for a given financial instrument, providing data on its momentum and potential price reversals. This endpoint returns time-series data, including the %K and %D lines, which help users identify overbought or oversold conditions. Ideal for traders seeking to refine entry and exit points by analyzing short-term price movements.',
      operationId: 'GetTimeSeriesStochRsi',
    },
  })

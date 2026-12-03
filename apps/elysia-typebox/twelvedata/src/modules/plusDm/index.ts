import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesPlusDM200ResponseSchema,
  GetTimeSeriesPlusDM200ResponseMetaSchema,
  GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema,
  GetTimeSeriesPlusDM200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { PlusDmModel } from './model'

export const plusDm = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesPlusDM200Response: GetTimeSeriesPlusDM200ResponseSchema,
    GetTimeSeriesPlusDM200ResponseMeta: GetTimeSeriesPlusDM200ResponseMetaSchema,
    GetTimeSeriesPlusDM200ResponseMetaIndicator: GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema,
    GetTimeSeriesPlusDM200ResponseValuesInner: GetTimeSeriesPlusDM200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/plus_dm', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlusDmModel.GetTimeSeriesPlusDMQuery,
    response: {
      200: 'GetTimeSeriesPlusDM200Response',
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
      summary: 'Plus directional movement',
      description:
        'The Plus Directional Movement (PLUS_DM) endpoint calculates the upward price movement of a financial security over a specified period. It returns numerical values representing the magnitude of upward price changes, which can be used to assess the strength of an uptrend. This data is essential for traders and analysts who need to evaluate the bullish momentum of a security.',
      operationId: 'GetTimeSeriesPlusDM',
    },
  })

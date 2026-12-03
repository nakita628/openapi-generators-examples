import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesMcGinleyDynamic200ResponseSchema,
  GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema,
  GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema,
  GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { McginleyDynamicModel } from './model'

export const mcginleyDynamic = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesMcGinleyDynamic200Response: GetTimeSeriesMcGinleyDynamic200ResponseSchema,
    GetTimeSeriesMcGinleyDynamic200ResponseMeta: GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema,
    GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicator:
      GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema,
    GetTimeSeriesMcGinleyDynamic200ResponseValuesInner:
      GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/mcginley_dynamic', ({ query }) => { throw new Error('Not implemented') }, {
    query: McginleyDynamicModel.GetTimeSeriesMcGinleyDynamicQuery,
    response: {
      200: 'GetTimeSeriesMcGinleyDynamic200Response',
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
      summary: 'McGinley dynamic indicator',
      description:
        'This endpoint calculates the McGinley Dynamic (MCGINLEY_DYNAMIC) indicator, which provides a refined moving average that adapts to market volatility. This endpoint returns data that reflects smoother price trends and identifies potential support or resistance levels more accurately than traditional moving averages. It is useful for users seeking to track price movements with reduced lag and enhanced responsiveness to market changes.',
      operationId: 'GetTimeSeriesMcGinleyDynamic',
    },
  })

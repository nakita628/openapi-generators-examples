import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeriesMinMax200ResponseSchema,
  GetTimeSeriesMinMax200ResponseMetaSchema,
  GetTimeSeriesMinMax200ResponseMetaIndicatorSchema,
  GetTimeSeriesMinMax200ResponseValuesInnerSchema,
  TimeSeriesIndicatorMetaSchema,
} from '../../components/schemas'
import { MinmaxModel } from './model'

export const minmax = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTimeSeriesMinMax200Response: GetTimeSeriesMinMax200ResponseSchema,
    GetTimeSeriesMinMax200ResponseMeta: GetTimeSeriesMinMax200ResponseMetaSchema,
    GetTimeSeriesMinMax200ResponseMetaIndicator: GetTimeSeriesMinMax200ResponseMetaIndicatorSchema,
    GetTimeSeriesMinMax200ResponseValuesInner: GetTimeSeriesMinMax200ResponseValuesInnerSchema,
    TimeSeriesIndicatorMeta: TimeSeriesIndicatorMetaSchema,
  })
  .get('/minmax', ({ query }) => { throw new Error('Not implemented') }, {
    query: MinmaxModel.GetTimeSeriesMinMaxQuery,
    response: {
      200: 'GetTimeSeriesMinMax200Response',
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
      summary: 'Minimum and maximum',
      description:
        'The Minimum and Maximum (MINMAX) endpoint identifies the lowest and highest values within a specified time frame for a given data series. It returns these extreme values, which can be used to detect potential support and resistance levels or significant price fluctuations in the data.',
      operationId: 'GetTimeSeriesMinMax',
    },
  })

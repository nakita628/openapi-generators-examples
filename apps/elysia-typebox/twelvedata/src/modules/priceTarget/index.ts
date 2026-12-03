import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetPriceTarget200ResponseSchema,
  GetPriceTarget200ResponseMetaSchema,
  GetPriceTarget200ResponsePriceTargetSchema,
} from '../../components/schemas'
import { PriceTargetModel } from './model'

export const priceTarget = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetPriceTarget200Response: GetPriceTarget200ResponseSchema,
    GetPriceTarget200ResponseMeta: GetPriceTarget200ResponseMetaSchema,
    GetPriceTarget200ResponsePriceTarget: GetPriceTarget200ResponsePriceTargetSchema,
  })
  .get('/price_target', ({ query }) => { throw new Error('Not implemented') }, {
    query: PriceTargetModel.GetPriceTargetQuery,
    response: {
      200: 'GetPriceTarget200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['analysis'],
      summary: 'Price target',
      description:
        "The price target endpoint provides detailed projections of a security's future price as estimated by financial analysts. It returns data including the high, low, and average price targets. This endpoint is useful for users seeking to understand potential future valuations of specific securities based on expert analysis.",
      operationId: 'GetPriceTarget',
    },
  })

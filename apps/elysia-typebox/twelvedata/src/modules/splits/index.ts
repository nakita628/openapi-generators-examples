import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetSplits200ResponseSchema,
  GetSplits200ResponseMetaSchema,
  GetSplits200ResponseSplitsInnerSchema,
} from '../../components/schemas'
import { SplitsModel } from './model'

export const splits = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetSplits200Response: GetSplits200ResponseSchema,
    GetSplits200ResponseMeta: GetSplits200ResponseMetaSchema,
    GetSplits200ResponseSplitsInner: GetSplits200ResponseSplitsInnerSchema,
  })
  .get('/splits', ({ query }) => { throw new Error('Not implemented') }, {
    query: SplitsModel.GetSplitsQuery,
    response: {
      200: 'GetSplits200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['fundamentals'],
      summary: 'Splits',
      description:
        'The splits endpoint provides historical data on stock split events for a specified company. It returns details including the date of each split and the corresponding split factor.',
      operationId: 'GetSplits',
    },
  })

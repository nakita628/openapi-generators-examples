import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetKeyExecutives200ResponseSchema,
  GetKeyExecutives200ResponseKeyExecutivesInnerSchema,
  GetKeyExecutives200ResponseMetaSchema,
} from '../../components/schemas'
import { KeyExecutivesModel } from './model'

export const keyExecutives = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetKeyExecutives200Response: GetKeyExecutives200ResponseSchema,
    GetKeyExecutives200ResponseKeyExecutivesInner:
      GetKeyExecutives200ResponseKeyExecutivesInnerSchema,
    GetKeyExecutives200ResponseMeta: GetKeyExecutives200ResponseMetaSchema,
  })
  .get('/key_executives', ({ query }) => { throw new Error('Not implemented') }, {
    query: KeyExecutivesModel.GetKeyExecutivesQuery,
    response: {
      200: 'GetKeyExecutives200Response',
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
      summary: 'Key executives',
      description:
        "The key executives endpoint provides detailed information about a company's key executives identified by a specific stock symbol. It returns data such as names, titles, and roles of the executives, which can be useful for understanding the leadership structure of the company.",
      operationId: 'GetKeyExecutives',
    },
  })

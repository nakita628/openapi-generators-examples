import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  BondResponseItemSchema,
  BondsResponseItemAccessSchema,
  GetBonds200ResponseSchema,
  GetBonds200ResponseResultSchema,
} from '../../components/schemas'
import { BondsModel } from './model'

export const bonds = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    BondResponseItem: BondResponseItemSchema,
    BondsResponseItemAccess: BondsResponseItemAccessSchema,
    GetBonds200Response: GetBonds200ResponseSchema,
    GetBonds200ResponseResult: GetBonds200ResponseResultSchema,
  })
  .get('/bonds', ({ query }) => { throw new Error('Not implemented') }, {
    query: BondsModel.GetBondsQuery,
    response: {
      200: 'GetBonds200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['reference_data'],
      summary: 'Fixed income',
      description:
        'The fixed income endpoint provides a daily updated list of available bonds. It returns an array containing detailed information about each bond, including identifiers, names, and other relevant attributes.',
      operationId: 'GetBonds',
    },
  })

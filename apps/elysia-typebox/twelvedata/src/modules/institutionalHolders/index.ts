import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetFundHolders200ResponseMetaSchema,
  GetInstitutionalHolders200ResponseSchema,
  InstitutionalHolderItemSchema,
} from '../../components/schemas'
import { InstitutionalHoldersModel } from './model'

export const institutionalHolders = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetFundHolders200ResponseMeta: GetFundHolders200ResponseMetaSchema,
    GetInstitutionalHolders200Response: GetInstitutionalHolders200ResponseSchema,
    InstitutionalHolderItem: InstitutionalHolderItemSchema,
  })
  .get('/institutional_holders', ({ query }) => { throw new Error('Not implemented') }, {
    query: InstitutionalHoldersModel.GetInstitutionalHoldersQuery,
    response: {
      200: 'GetInstitutionalHolders200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['regulatory'],
      summary: 'Institutional holders',
      description:
        "The institutional holders endpoint provides detailed information on the percentage and amount of a company's stock owned by institutional investors, such as pension funds, insurance companies, and investment firms. This data is essential for understanding the influence and involvement of large entities in a company's ownership structure.",
      operationId: 'GetInstitutionalHolders',
    },
  })

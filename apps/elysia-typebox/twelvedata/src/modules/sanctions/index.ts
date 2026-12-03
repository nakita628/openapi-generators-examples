import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetSourceSanctionedEntities200ResponseSchema,
  ResponseSanctionItemSchema,
  ResponseSanctionItemListSchema,
  ResponseSanctionedEntitiySchema,
} from '../../components/schemas'
import { SanctionsModel } from './model'

export const sanctions = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetSourceSanctionedEntities200Response: GetSourceSanctionedEntities200ResponseSchema,
    ResponseSanctionItem: ResponseSanctionItemSchema,
    ResponseSanctionItemList: ResponseSanctionItemListSchema,
    ResponseSanctionedEntitiy: ResponseSanctionedEntitiySchema,
  })
  .get('/sanctions/:source', ({ params }) => { throw new Error('Not implemented') }, {
    params: SanctionsModel.GetSourceSanctionedEntitiesParams,
    response: {
      200: 'GetSourceSanctionedEntities200Response',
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
      summary: 'Sanctioned entities',
      description:
        'The sanctions entities endpoint provides a comprehensive list of entities sanctioned by a specified authority, such as OFAC, UK, EU, or AU. Users can retrieve detailed information about individuals, organizations, and other entities subject to sanctions from the chosen source, facilitating compliance and risk management processes.',
      operationId: 'GetSourceSanctionedEntities',
    },
  })

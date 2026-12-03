import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTaxInfo200ResponseSchema,
  GetTaxInfo200ResponseDataSchema,
  GetTaxInfo200ResponseMetaSchema,
} from '../../components/schemas'
import { TaxInfoModel } from './model'

export const taxInfo = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTaxInfo200Response: GetTaxInfo200ResponseSchema,
    GetTaxInfo200ResponseData: GetTaxInfo200ResponseDataSchema,
    GetTaxInfo200ResponseMeta: GetTaxInfo200ResponseMetaSchema,
  })
  .get('/tax_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaxInfoModel.GetTaxInfoQuery,
    response: {
      200: 'GetTaxInfo200Response',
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
      summary: 'Tax information',
      description:
        'The tax information endpoint provides detailed tax-related data for a specified financial instrument, including applicable tax rates and relevant tax codes. This information is essential for users needing to understand the tax implications associated with trading or investing in specific instruments.',
      operationId: 'GetTaxInfo',
    },
  })

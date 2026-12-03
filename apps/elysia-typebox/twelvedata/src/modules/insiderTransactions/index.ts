import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetInsiderTransactions200ResponseSchema,
  GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema,
  GetInsiderTransactions200ResponseMetaSchema,
} from '../../components/schemas'
import { InsiderTransactionsModel } from './model'

export const insiderTransactions = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetInsiderTransactions200Response: GetInsiderTransactions200ResponseSchema,
    GetInsiderTransactions200ResponseInsiderTransactionsInner:
      GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema,
    GetInsiderTransactions200ResponseMeta: GetInsiderTransactions200ResponseMetaSchema,
  })
  .get('/insider_transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: InsiderTransactionsModel.GetInsiderTransactionsQuery,
    response: {
      200: 'GetInsiderTransactions200Response',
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
      summary: 'Insider transaction',
      description:
        "The insider transaction endpoint provides detailed data on trades executed by company insiders, such as executives and directors. It returns information including the insider's name, their role, the transaction type, the number of shares, the transaction date, and the price per share. This endpoint is useful for tracking insider activity and understanding potential insider sentiment towards a company's stock.",
      operationId: 'GetInsiderTransactions',
    },
  })

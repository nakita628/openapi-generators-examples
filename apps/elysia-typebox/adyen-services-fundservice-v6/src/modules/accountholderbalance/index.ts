import { Elysia } from 'elysia'
import {
  AccountDetailBalanceSchema,
  AccountHolderBalanceRequestSchema,
  AccountHolderBalanceResponseSchema,
  AmountSchema,
  DetailBalanceSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { AccountholderbalanceModel } from './model'

export const accountholderbalance = new Elysia()
  .model({
    AccountDetailBalance: AccountDetailBalanceSchema,
    AccountHolderBalanceRequest: AccountHolderBalanceRequestSchema,
    AccountHolderBalanceResponse: AccountHolderBalanceResponseSchema,
    Amount: AmountSchema,
    DetailBalance: DetailBalanceSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/accountHolderBalance', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountHolderBalanceRequest',
    response: {
      200: 'AccountHolderBalanceResponse',
      202: 'AccountHolderBalanceResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Get the balances of an account holder',
      description:
        "Returns the account balances of an account holder. An account's balances are organized according by currencies. This mean that an account may have multiple balances: one for each currency.",
      operationId: 'post-accountHolderBalance',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })

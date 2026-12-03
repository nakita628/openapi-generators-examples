import { Elysia } from 'elysia'
import {
  AmountSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  PayoutAccountHolderRequestSchema,
  PayoutAccountHolderResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { PayoutaccountholderModel } from './model'

export const payoutaccountholder = new Elysia()
  .model({
    Amount: AmountSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    PayoutAccountHolderRequest: PayoutAccountHolderRequestSchema,
    PayoutAccountHolderResponse: PayoutAccountHolderResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/payoutAccountHolder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PayoutAccountHolderRequest',
    response: {
      200: 'PayoutAccountHolderResponse',
      202: 'PayoutAccountHolderResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Pay out from an account to the account holder',
      description:
        'Pays out a specified amount from an account to the bank account of account holder.',
      operationId: 'post-payoutAccountHolder',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })

import { Elysia } from 'elysia'
import {
  AmountSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  ServiceErrorSchema,
  TransferFundsRequestSchema,
  TransferFundsResponseSchema,
} from '../../components/schemas'
import { TransferfundsModel } from './model'

export const transferfunds = new Elysia()
  .model({
    Amount: AmountSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    ServiceError: ServiceErrorSchema,
    TransferFundsRequest: TransferFundsRequestSchema,
    TransferFundsResponse: TransferFundsResponseSchema,
  })
  .post('/transferFunds', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferFundsRequest',
    response: {
      200: 'TransferFundsResponse',
      202: 'TransferFundsResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Transfer funds between platform accounts',
      description:
        'Transfers funds from one account to another account. Both accounts must be in the same platform, but can have different account holders. The transfer must include a transfer code, which should be determined by the platform, in compliance with local regulations.',
      operationId: 'post-transferFunds',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })

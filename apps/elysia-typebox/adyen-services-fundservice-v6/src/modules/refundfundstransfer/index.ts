import { Elysia } from 'elysia'
import {
  AmountSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  RefundFundsTransferRequestSchema,
  RefundFundsTransferResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { RefundfundstransferModel } from './model'

export const refundfundstransfer = new Elysia()
  .model({
    Amount: AmountSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    RefundFundsTransferRequest: RefundFundsTransferRequestSchema,
    RefundFundsTransferResponse: RefundFundsTransferResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/refundFundsTransfer', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefundFundsTransferRequest',
    response: {
      200: 'RefundFundsTransferResponse',
      202: 'RefundFundsTransferResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Refund a funds transfer',
      description:
        'Refunds funds transferred from one account to another. Both accounts must be in the same platform, but can have different account holders. ',
      operationId: 'post-refundFundsTransfer',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })

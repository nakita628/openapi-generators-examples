import { Elysia } from 'elysia'
import {
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  RefundNotPaidOutTransfersRequestSchema,
  RefundNotPaidOutTransfersResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { RefundnotpaidouttransfersModel } from './model'

export const refundnotpaidouttransfers = new Elysia()
  .model({
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    RefundNotPaidOutTransfersRequest: RefundNotPaidOutTransfersRequestSchema,
    RefundNotPaidOutTransfersResponse: RefundNotPaidOutTransfersResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/refundNotPaidOutTransfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefundNotPaidOutTransfersRequest',
    response: {
      200: 'RefundNotPaidOutTransfersResponse',
      202: 'RefundNotPaidOutTransfersResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Refund all transactions of an account since the most recent payout',
      description:
        "Refunds all the transactions of an account that have taken place since the most recent payout. This request is on a account basis (as opposed to a payment basis), so only the portion of the payment that was made to the specified account is refunded. The commissions, fees, and payments to other accounts remain in the accounts to which they were sent as designated by the original payment's split details.",
      operationId: 'post-refundNotPaidOutTransfers',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })

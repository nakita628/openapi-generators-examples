import { Elysia } from 'elysia'
import {
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  CurrencySchema,
  PaginationMetaSchema,
  PaymentMethodObjectSchema,
  PaymentObjectSchema,
  PaymentReceiptSchema,
  PaymentReceiptObjectSchema,
  PaymentReceiptsPaginatedSchema,
} from '../../components/schemas'
import { PaymentReceiptsModel } from './model'

export const paymentReceipts = new Elysia()
  .model({
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    Currency: CurrencySchema,
    PaginationMeta: PaginationMetaSchema,
    PaymentMethodObject: PaymentMethodObjectSchema,
    PaymentObject: PaymentObjectSchema,
    PaymentReceipt: PaymentReceiptSchema,
    PaymentReceiptObject: PaymentReceiptObjectSchema,
    PaymentReceiptsPaginated: PaymentReceiptsPaginatedSchema,
  })
  .get('/payment_receipts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PaymentReceiptsModel.findAllPaymentReceiptsQuery,
    response: {
      200: 'PaymentReceiptsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['payment_receipts'],
      summary: 'List all payment receipts',
      description:
        'This endpoint is used to list all existing payment receipts. Payment receipts are ordered by creation date, from the most recent to the oldest.',
      operationId: 'findAllPaymentReceipts',
    },
  })
  .get('/payment_receipts/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentReceiptsModel.findPaymentReceiptParams,
    response: {
      200: 'PaymentReceipt',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['payment_receipts'],
      summary: 'Retrieve a payment receipt',
      description: 'This endpoint retrieves a specific payment receipt.',
      operationId: 'findPaymentReceipt',
    },
  })

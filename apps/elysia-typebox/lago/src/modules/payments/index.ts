import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  CurrencySchema,
  PaginationMetaSchema,
  PaymentSchema,
  PaymentCreateInputSchema,
  PaymentMethodObjectSchema,
  PaymentObjectSchema,
  PaymentsPaginatedSchema,
} from '../../components/schemas'
import { PaymentsModel } from './model'

export const payments = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    Currency: CurrencySchema,
    PaginationMeta: PaginationMetaSchema,
    Payment: PaymentSchema,
    PaymentCreateInput: PaymentCreateInputSchema,
    PaymentMethodObject: PaymentMethodObjectSchema,
    PaymentObject: PaymentObjectSchema,
    PaymentsPaginated: PaymentsPaginatedSchema,
  })
  .get('/payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: PaymentsModel.findAllPaymentsQuery,
    response: {
      200: 'PaymentsPaginated',
      401: 'ApiErrorUnauthorized',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['payments'],
      summary: 'List all payments',
      description: 'This endpoint is used to list all payments',
      operationId: 'findAllPayments',
    },
  })
  .post('/payments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentCreateInput',
    response: {
      200: 'Payment',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['payments'],
      summary: 'Create a payment',
      description: 'This endpoint is used to create a manual payment',
      operationId: 'createPayment',
    },
  })
  .get('/payments/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentsModel.findPaymentParams,
    response: { 200: 'Payment', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['payments'],
      summary: 'Retrieve a payment',
      description: 'This endpoint retrieves a specific payment by its ID.',
      operationId: 'findPayment',
    },
  })

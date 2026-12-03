import { Elysia, t } from 'elysia'
import {
  AccountLineItemEntitySchema,
  InvoiceLineItemEntitySchema,
  PaymentLineItemEntitySchema,
} from '../../components/schemas'
import { PaymentsModel } from './model'

export const payments = new Elysia()
  .model({
    AccountLineItemEntity: AccountLineItemEntitySchema,
    InvoiceLineItemEntity: InvoiceLineItemEntitySchema,
    PaymentLineItemEntity: PaymentLineItemEntitySchema,
  })
  .get('/payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: PaymentsModel.GetPaymentsQuery,
    response: {
      200: PaymentsModel.GetPaymentsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['payments'],
      summary: 'List Payments',
      description: 'List Payments',
      operationId: 'GetPayments',
    },
  })
  .get('/payments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentsModel.GetPaymentsIdParams,
    response: {
      200: 'AccountLineItemEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['payments'],
      summary: 'Show Payment',
      description: 'Show Payment',
      operationId: 'GetPaymentsId',
    },
  })

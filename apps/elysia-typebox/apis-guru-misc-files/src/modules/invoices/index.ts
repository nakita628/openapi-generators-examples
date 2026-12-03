import { Elysia, t } from 'elysia'
import {
  AccountLineItemEntitySchema,
  InvoiceLineItemEntitySchema,
  PaymentLineItemEntitySchema,
} from '../../components/schemas'
import { InvoicesModel } from './model'

export const invoices = new Elysia()
  .model({
    AccountLineItemEntity: AccountLineItemEntitySchema,
    InvoiceLineItemEntity: InvoiceLineItemEntitySchema,
    PaymentLineItemEntity: PaymentLineItemEntitySchema,
  })
  .get('/invoices', ({ query }) => { throw new Error('Not implemented') }, {
    query: InvoicesModel.GetInvoicesQuery,
    response: {
      200: InvoicesModel.GetInvoicesResponse200,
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
      tags: ['invoices'],
      summary: 'List Invoices',
      description: 'List Invoices',
      operationId: 'GetInvoices',
    },
  })
  .get('/invoices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.GetInvoicesIdParams,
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
      tags: ['invoices'],
      summary: 'Show Invoice',
      description: 'Show Invoice',
      operationId: 'GetInvoicesId',
    },
  })

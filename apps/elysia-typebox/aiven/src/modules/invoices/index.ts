import { Elysia } from 'elysia'
import { InvoiceGetResponseSchema } from '../../components/schemas'
import { InvoicesModel } from './model'

export const invoices = new Elysia()
  .model({ InvoiceGetResponse: InvoiceGetResponseSchema })
  .get('/invoices/:invoice_number', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.InvoiceGetParams,
    response: { 200: 'InvoiceGetResponse' },
    detail: {
      tags: ['Billing'],
      summary: 'Get a single invoice',
      description:
        '<p>The API endpoint /v1/invoices/{invoice_number} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number} instead. It will be removed on 2026-09-22.</p>',
      operationId: 'InvoiceGet',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })

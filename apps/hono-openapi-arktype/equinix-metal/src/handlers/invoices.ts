import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, InvoiceSchema } from '../components'

export const invoicesHandler = new Hono().get(
  '/invoices/:id',
  describeRoute({
    description: 'Returns the invoice identified by the provided id',
    operationId: 'getInvoiceById',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(InvoiceSchema) } },
        description: 'ok',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'unauthorized',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'not found',
      },
    },
    summary: 'Retrieve an invoice',
    tags: ['Invoices'],
  }),
  validator('param', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)

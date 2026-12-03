import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'param',
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

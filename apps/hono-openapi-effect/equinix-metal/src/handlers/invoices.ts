import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, InvoiceSchema } from '../components'

export const invoicesHandler = new Hono().get(
  '/invoices/:id',
  describeRoute({
    description: 'Returns the invoice identified by the provided id',
    operationId: 'getInvoiceById',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvoiceSchema)) },
        },
        description: 'ok',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'unauthorized',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'not found',
      },
    },
    summary: 'Retrieve an invoice',
    tags: ['Invoices'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)

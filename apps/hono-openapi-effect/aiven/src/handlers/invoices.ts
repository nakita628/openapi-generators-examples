import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InvoiceGetResponseSchema } from '../components'

export const invoicesHandler = new Hono().get(
  '/invoices/:invoice_number',
  describeRoute({
    summary: 'Get a single invoice',
    tags: ['Billing'],
    operationId: 'InvoiceGet',
    deprecated: true,
    description:
      '<p>The API endpoint /v1/invoices/{invoice_number} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number} instead. It will be removed on 2026-09-22.</p>',
    responses: {
      '200': {
        description: 'Response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvoiceGetResponseSchema)),
          },
        },
      },
    },
    security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice_number: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)

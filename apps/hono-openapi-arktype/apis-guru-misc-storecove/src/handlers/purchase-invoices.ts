import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PurchaseInvoiceSchema, PurchaseInvoiceUblSchema } from '../components'

export const purchaseInvoicesHandler = new Hono()
  .get(
    '/purchase_invoices/:guid',
    describeRoute({
      description: 'Get a specific PurchaseInvoice, in JSON format.',
      operationId: 'get_invoice_json',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PurchaseInvoiceSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Purchase invoice data as JSON',
      tags: ['PurchaseInvoices'],
    }),
    validator('param', type({ guid: 'string.uuid' })),
    validator('query', type({ 'pmv?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging',
    describeRoute({
      description: 'Get a specific PurchaseInvoice.',
      operationId: 'get_invoice_ubl',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PurchaseInvoiceUblSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Purchase invoice data in a selectable format',
      tags: ['PurchaseInvoices'],
    }),
    validator('param', type({ guid: 'string.uuid', packaging: "'json' | 'ubl' | 'original'" })),
    validator('query', type({ 'pmv?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging/:package_version',
    describeRoute({
      description: 'Get a specific PurchaseInvoice in UBL format',
      operationId: 'get_invoice_ubl_versioned',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PurchaseInvoiceUblSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Get Purchase invoice data as JSON with a Base64-encoded UBL string in the specified version',
      tags: ['PurchaseInvoices'],
    }),
    validator(
      'param',
      type({
        guid: 'string.uuid',
        packaging: "'ubl'",
        package_version: "'si11' | 'si12' | 'si20' | 'aunz' | 'sg' | 'jp' | 'en16931' | 'original'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

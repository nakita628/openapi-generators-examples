import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ guid: z.uuid() })),
    validator('query', z.object({ pmv: z.string().default('1.0').exactOptional() })),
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
    validator(
      'param',
      z.object({ guid: z.uuid(), packaging: z.enum(['json', 'ubl', 'original']).default('json') }),
    ),
    validator('query', z.object({ pmv: z.string().default('1.0').exactOptional() })),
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
      z.object({
        guid: z.uuid(),
        packaging: z.literal('ubl').default('ubl'),
        package_version: z
          .enum(['si11', 'si12', 'si20', 'aunz', 'sg', 'jp', 'en16931', 'original'])
          .default('si11'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

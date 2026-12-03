import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'param',
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.object({ pmv: v.optional(v.string(), '1.0') })),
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
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        packaging: v.optional(v.picklist(['json', 'ubl', 'original']), 'json'),
      }),
    ),
    validator('query', v.object({ pmv: v.optional(v.string(), '1.0') })),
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
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        packaging: v.optional(v.literal('ubl'), 'ubl'),
        package_version: v.optional(
          v.picklist(['si11', 'si12', 'si20', 'aunz', 'sg', 'jp', 'en16931', 'original']),
          'si11',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { PurchaseInvoiceSchema, PurchaseInvoiceUblSchema } from '../components'

export const purchaseInvoicesHandler = new Hono()
  .get(
    '/purchase_invoices/:guid',
    describeRoute({
      description: 'Get a specific PurchaseInvoice, in JSON format.',
      operationId: 'get_invoice_json',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseInvoiceSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pmv: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging',
    describeRoute({
      description: 'Get a specific PurchaseInvoice.',
      operationId: 'get_invoice_ubl',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseInvoiceUblSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String.check(Schema.isUUID()),
          packaging: Schema.Literals(['json', 'ubl', 'original']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pmv: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging/:package_version',
    describeRoute({
      description: 'Get a specific PurchaseInvoice in UBL format',
      operationId: 'get_invoice_ubl_versioned',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseInvoiceUblSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String.check(Schema.isUUID()),
          packaging: Schema.Literal('ubl').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ubl')),
          ),
          package_version: Schema.Literals([
            'si11',
            'si12',
            'si20',
            'aunz',
            'sg',
            'jp',
            'en16931',
            'original',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('si11'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

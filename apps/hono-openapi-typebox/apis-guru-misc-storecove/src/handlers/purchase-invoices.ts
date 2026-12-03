import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PurchaseInvoiceSchema, PurchaseInvoiceUblSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const purchaseInvoicesHandler = new Hono()
  .get(
    '/purchase_invoices/:guid',
    describeRoute({
      description: 'Get a specific PurchaseInvoice, in JSON format.',
      operationId: 'get_invoice_json',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PurchaseInvoiceSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ guid: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ pmv: Type.Optional(Type.String({ default: '1.0' })) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PurchaseInvoiceUblSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          guid: Type.String({ format: 'uuid' }),
          packaging: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('ubl'), Type.Literal('original')], {
              default: 'json',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ pmv: Type.Optional(Type.String({ default: '1.0' })) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PurchaseInvoiceUblSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          guid: Type.String({ format: 'uuid' }),
          packaging: Type.Optional(Type.Literal('ubl', { default: 'ubl' })),
          package_version: Type.Optional(
            Type.Union(
              [
                Type.Literal('si11'),
                Type.Literal('si12'),
                Type.Literal('si20'),
                Type.Literal('aunz'),
                Type.Literal('sg'),
                Type.Literal('jp'),
                Type.Literal('en16931'),
                Type.Literal('original'),
              ],
              { default: 'si11' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

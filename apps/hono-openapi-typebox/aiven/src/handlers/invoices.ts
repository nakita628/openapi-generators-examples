import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { InvoiceGetResponseSchema } from '../components'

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
          'application/json': { schema: resolver(toStandardSchemaV1(InvoiceGetResponseSchema)) },
        },
      },
    },
    security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ invoice_number: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)

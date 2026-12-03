import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { InvoiceRemindersSchema } from '../components'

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

export const invoiceRemindersHandler = new Hono().get(
  '/InvoiceReminders/Settings',
  describeRoute({
    security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    tags: ['Accounting'],
    operationId: 'getInvoiceReminders',
    summary: 'Retrieves invoice reminder settings',
    responses: {
      '200': {
        description: 'Success - return response of Invoice Reminders',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvoiceRemindersSchema)),
            example: {
              Id: 'c7cd0953-c012-4be8-b618-63ce4c2c3494',
              Status: 'OK',
              ProviderName: 'Provider Name Example',
              DateTimeUTC: '/Date(1552331430618)/',
              InvoiceReminders: [{ Enabled: false }],
            },
          },
        },
      },
    },
  }),
  validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)

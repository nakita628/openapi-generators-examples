import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InvoiceRemindersSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(InvoiceRemindersSchema)),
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
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)

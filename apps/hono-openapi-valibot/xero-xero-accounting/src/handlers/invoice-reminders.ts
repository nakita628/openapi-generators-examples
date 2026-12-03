import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(InvoiceRemindersSchema),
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
  validator('header', v.object({ 'xero-tenant-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)

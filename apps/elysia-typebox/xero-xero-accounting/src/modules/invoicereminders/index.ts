import { Elysia } from 'elysia'
import { InvoiceReminderSchema, InvoiceRemindersSchema } from '../../components/schemas'
import { InvoiceremindersModel } from './model'

export const invoicereminders = new Elysia()
  .model({ InvoiceReminder: InvoiceReminderSchema, InvoiceReminders: InvoiceRemindersSchema })
  .get('/InvoiceReminders/Settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: InvoiceremindersModel.getInvoiceRemindersHeaders,
    response: { 200: 'InvoiceReminders' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves invoice reminder settings',
      operationId: 'getInvoiceReminders',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })

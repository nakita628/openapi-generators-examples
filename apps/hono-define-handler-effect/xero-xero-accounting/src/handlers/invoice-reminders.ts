import { Hono } from 'hono'
import { getInvoiceRemindersSettingsHandler } from '../routes'

export const invoiceRemindersHandler = new Hono().get(
  '/InvoiceReminders/Settings',
  getInvoiceRemindersSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)

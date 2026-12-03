import { Hono } from 'hono'
import { postSendInvoiceHandler } from '../routes'

export const sendInvoiceHandler = new Hono().post(
  '/sendInvoice',
  postSendInvoiceHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)

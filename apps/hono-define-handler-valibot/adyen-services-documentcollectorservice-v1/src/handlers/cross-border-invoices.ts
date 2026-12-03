import { Hono } from 'hono'
import { postCrossBorderInvoicesHandler } from '../routes'

export const crossBorderInvoicesHandler = new Hono().post(
  '/crossBorderInvoices',
  postCrossBorderInvoicesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

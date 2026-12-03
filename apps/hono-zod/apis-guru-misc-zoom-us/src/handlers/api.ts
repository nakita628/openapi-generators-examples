import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono().get(
  '/api/download/billing/invoices/:invoiceId',
  sValidator('param', z.object({ invoiceId: z.string() })),
  (c) => { throw new Error('Not implemented') },
)

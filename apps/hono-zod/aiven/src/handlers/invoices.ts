import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const invoicesHandler = new Hono().get(
  '/invoices/:invoice_number',
  sValidator('param', z.object({ invoice_number: z.string() })),
  (c) => { throw new Error('Not implemented') },
)

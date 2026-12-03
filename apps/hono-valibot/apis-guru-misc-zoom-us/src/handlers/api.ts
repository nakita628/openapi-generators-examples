import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono().get(
  '/api/download/billing/invoices/:invoiceId',
  sValidator('param', v.object({ invoiceId: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

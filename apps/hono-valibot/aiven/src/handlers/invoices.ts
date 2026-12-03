import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const invoicesHandler = new Hono().get(
  '/invoices/:invoice_number',
  sValidator('param', v.object({ invoice_number: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const invoicesHandler = new Hono().get(
  '/invoices/:invoice_number',
  sValidator('param', type({ invoice_number: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

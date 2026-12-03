import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono().get(
  '/api/download/billing/invoices/:invoiceId',
  sValidator('param', type({ invoiceId: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

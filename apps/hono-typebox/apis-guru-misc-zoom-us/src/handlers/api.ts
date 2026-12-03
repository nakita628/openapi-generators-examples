import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono().get(
  '/api/download/billing/invoices/:invoiceId',
  tbValidator('param', Type.Object({ invoiceId: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const invoicesHandler = new Hono().get(
  '/invoices/:invoice_number',
  tbValidator('param', Type.Object({ invoice_number: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

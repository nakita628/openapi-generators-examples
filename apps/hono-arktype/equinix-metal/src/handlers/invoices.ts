import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const invoicesHandler = new Hono().get(
  '/invoices/:id',
  sValidator('param', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)

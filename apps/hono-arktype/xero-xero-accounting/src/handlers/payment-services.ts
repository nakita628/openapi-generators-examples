import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaymentServicesSchema } from '../components'

export const paymentServicesHandler = new Hono()
  .get('/PaymentServices', sValidator('header', type({ 'xero-tenant-id': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/PaymentServices',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', PaymentServicesSchema),
    (c) => { throw new Error('Not implemented') },
  )

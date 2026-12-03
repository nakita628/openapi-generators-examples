import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaymentServicesSchema } from '../components'

export const paymentServicesHandler = new Hono()
  .get(
    '/PaymentServices',
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/PaymentServices',
    sValidator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    sValidator('json', PaymentServicesSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaymentServicesSchema } from '../components'

export const paymentServicesHandler = new Hono()
  .get(
    '/PaymentServices',
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/PaymentServices',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', PaymentServicesSchema),
    (c) => { throw new Error('Not implemented') },
  )

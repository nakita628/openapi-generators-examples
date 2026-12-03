import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaymentServicesSchema } from '../components'

export const paymentServicesHandler = new Hono()
  .get(
    '/PaymentServices',
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/PaymentServices',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', PaymentServicesSchema),
    (c) => { throw new Error('Not implemented') },
  )

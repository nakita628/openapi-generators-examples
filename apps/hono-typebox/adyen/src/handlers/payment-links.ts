import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaymentLinkRequestSchema, UpdatePaymentLinkRequestSchema } from '../components'

export const paymentLinksHandler = new Hono()
  .post(
    '/paymentLinks',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentLinks/:linkId',
    tbValidator('param', Type.Object({ linkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentLinks/:linkId',
    tbValidator('param', Type.Object({ linkId: Type.String() })),
    tbValidator('json', UpdatePaymentLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

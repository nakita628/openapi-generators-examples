import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaymentLinkRequestSchema, UpdatePaymentLinkRequestSchema } from '../components'

export const paymentLinksHandler = new Hono()
  .post(
    '/paymentLinks',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/paymentLinks/:linkId', sValidator('param', type({ linkId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/paymentLinks/:linkId',
    sValidator('param', type({ linkId: 'string' })),
    sValidator('json', UpdatePaymentLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

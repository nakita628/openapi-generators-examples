import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaymentLinkRequestSchema, UpdatePaymentLinkRequestSchema } from '../components'

export const paymentLinksHandler = new Hono()
  .post(
    '/paymentLinks',
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', PaymentLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/paymentLinks/:linkId', sValidator('param', v.object({ linkId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/paymentLinks/:linkId',
    sValidator('param', v.object({ linkId: v.string() })),
    sValidator('json', UpdatePaymentLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

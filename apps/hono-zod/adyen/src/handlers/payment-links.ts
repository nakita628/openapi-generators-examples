import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaymentLinkRequestSchema, UpdatePaymentLinkRequestSchema } from '../components'

export const paymentLinksHandler = new Hono()
  .post(
    '/paymentLinks',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/paymentLinks/:linkId', sValidator('param', z.object({ linkId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/paymentLinks/:linkId',
    sValidator('param', z.object({ linkId: z.string() })),
    sValidator('json', UpdatePaymentLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

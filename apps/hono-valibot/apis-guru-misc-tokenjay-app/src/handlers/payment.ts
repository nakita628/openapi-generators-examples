import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreatePaymentRequestSchema } from '../components'

export const paymentHandler = new Hono()
  .post('/payment/addrequest', sValidator('json', CreatePaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/payment/state/:requestId',
    sValidator('param', v.object({ requestId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

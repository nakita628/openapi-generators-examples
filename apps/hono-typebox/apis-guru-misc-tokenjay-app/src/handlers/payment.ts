import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreatePaymentRequestSchema } from '../components'

export const paymentHandler = new Hono()
  .post('/payment/addrequest', tbValidator('json', CreatePaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/payment/state/:requestId',
    tbValidator('param', Type.Object({ requestId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

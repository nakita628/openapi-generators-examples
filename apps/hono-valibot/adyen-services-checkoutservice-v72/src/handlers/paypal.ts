import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaypalUpdateOrderRequestSchema } from '../components'

export const paypalHandler = new Hono().post(
  '/paypal/updateOrder',
  sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
  sValidator('json', PaypalUpdateOrderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

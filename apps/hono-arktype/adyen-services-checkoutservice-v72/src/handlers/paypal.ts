import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaypalUpdateOrderRequestSchema } from '../components'

export const paypalHandler = new Hono().post(
  '/paypal/updateOrder',
  sValidator('header', type({ 'idempotency-key?': 'string' })),
  sValidator('json', PaypalUpdateOrderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

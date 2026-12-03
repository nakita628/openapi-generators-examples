import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaypalUpdateOrderRequestSchema } from '../components'

export const paypalHandler = new Hono().post(
  '/paypal/updateOrder',
  sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
  sValidator('json', PaypalUpdateOrderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

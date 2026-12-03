import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrderCancelledSchema } from '../components'

export const orderCancelledHandler = new Hono().post(
  '/order-cancelled',
  sValidator('json', OrderCancelledSchema),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrderCancelledSchema } from '../components'

export const orderCancelledHandler = new Hono().post(
  '/order-cancelled',
  tbValidator('json', OrderCancelledSchema),
  (c) => { throw new Error('Not implemented') },
)

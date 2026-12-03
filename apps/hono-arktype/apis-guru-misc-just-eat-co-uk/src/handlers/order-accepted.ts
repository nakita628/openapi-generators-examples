import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrderAcceptedSchema } from '../components'

export const orderAcceptedHandler = new Hono().post(
  '/order-accepted',
  sValidator('json', OrderAcceptedSchema),
  (c) => { throw new Error('Not implemented') },
)

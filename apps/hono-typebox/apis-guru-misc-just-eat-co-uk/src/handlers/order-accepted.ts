import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrderAcceptedSchema } from '../components'

export const orderAcceptedHandler = new Hono().post(
  '/order-accepted',
  tbValidator('json', OrderAcceptedSchema),
  (c) => { throw new Error('Not implemented') },
)

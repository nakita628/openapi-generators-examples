import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ConnectorderListSchema } from '../components'

export const orderRequiresDeliveryAcceptanceHandler = new Hono().put(
  '/order-requires-delivery-acceptance',
  sValidator('json', ConnectorderListSchema),
  (c) => { throw new Error('Not implemented') },
)

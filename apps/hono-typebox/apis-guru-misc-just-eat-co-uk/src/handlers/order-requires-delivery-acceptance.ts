import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ConnectorderListSchema } from '../components'

export const orderRequiresDeliveryAcceptanceHandler = new Hono().put(
  '/order-requires-delivery-acceptance',
  tbValidator('json', ConnectorderListSchema),
  (c) => { throw new Error('Not implemented') },
)

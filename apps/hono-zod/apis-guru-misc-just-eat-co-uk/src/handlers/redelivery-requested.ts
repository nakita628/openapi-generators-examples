import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AttemptedDeliveryResponseReceivedSchema } from '../components'

export const redeliveryRequestedHandler = new Hono().put(
  '/redelivery-requested',
  sValidator('json', AttemptedDeliveryResponseReceivedSchema),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AttemptedDeliveryResponseReceivedSchema } from '../components'

export const redeliveryRequestedHandler = new Hono().put(
  '/redelivery-requested',
  tbValidator('json', AttemptedDeliveryResponseReceivedSchema),
  (c) => { throw new Error('Not implemented') },
)

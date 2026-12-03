import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AttemptedDeliveryCreatedSchema } from '../components'

export const deliveryFailedHandler = new Hono().put(
  '/delivery-failed',
  sValidator('json', AttemptedDeliveryCreatedSchema),
  (c) => { throw new Error('Not implemented') },
)

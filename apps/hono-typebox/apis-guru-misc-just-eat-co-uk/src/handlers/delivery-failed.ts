import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AttemptedDeliveryCreatedSchema } from '../components'

export const deliveryFailedHandler = new Hono().put(
  '/delivery-failed',
  tbValidator('json', AttemptedDeliveryCreatedSchema),
  (c) => { throw new Error('Not implemented') },
)

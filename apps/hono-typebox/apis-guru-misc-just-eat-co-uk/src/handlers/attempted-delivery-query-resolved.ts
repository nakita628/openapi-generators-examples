import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AttemptedDeliveryResolvedSchema } from '../components'

export const attemptedDeliveryQueryResolvedHandler = new Hono().put(
  '/attempted-delivery-query-resolved',
  tbValidator('json', AttemptedDeliveryResolvedSchema),
  (c) => { throw new Error('Not implemented') },
)

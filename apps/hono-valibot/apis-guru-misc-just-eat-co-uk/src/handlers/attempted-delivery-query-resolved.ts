import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AttemptedDeliveryResolvedSchema } from '../components'

export const attemptedDeliveryQueryResolvedHandler = new Hono().put(
  '/attempted-delivery-query-resolved',
  sValidator('json', AttemptedDeliveryResolvedSchema),
  (c) => { throw new Error('Not implemented') },
)

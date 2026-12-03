import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DeliveryPredictionPayloadSchema } from '../components'

export const mlHandler = new Hono().post(
  '/ml/delivery-prediction',
  sValidator('json', DeliveryPredictionPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)

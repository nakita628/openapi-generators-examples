import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DeliveryPredictionPayloadSchema } from '../components'

export const mlHandler = new Hono().post(
  '/ml/delivery-prediction',
  tbValidator('json', DeliveryPredictionPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)

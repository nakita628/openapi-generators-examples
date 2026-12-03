import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeliveryPredictionPayloadSchema } from '../components'

export const mlHandler = new Hono().post(
  '/ml/delivery-prediction',
  sValidator('json', Schema.toStandardSchemaV1(DeliveryPredictionPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)

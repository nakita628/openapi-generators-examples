import { Hono } from 'hono'
import { postMlDeliveryPredictionHandler } from '../routes'

export const mlHandler = new Hono().post(
  '/ml/delivery-prediction',
  postMlDeliveryPredictionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

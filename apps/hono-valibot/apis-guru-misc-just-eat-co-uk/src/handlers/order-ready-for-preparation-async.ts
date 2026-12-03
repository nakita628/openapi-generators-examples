import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrderReadyForPreparationSchema } from '../components'

export const orderReadyForPreparationAsyncHandler = new Hono().post(
  '/order-ready-for-preparation-async',
  sValidator('json', OrderReadyForPreparationSchema),
  (c) => { throw new Error('Not implemented') },
)

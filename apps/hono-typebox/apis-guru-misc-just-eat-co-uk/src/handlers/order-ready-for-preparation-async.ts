import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrderReadyForPreparationSchema } from '../components'

export const orderReadyForPreparationAsyncHandler = new Hono().post(
  '/order-ready-for-preparation-async',
  tbValidator('json', OrderReadyForPreparationSchema),
  (c) => { throw new Error('Not implemented') },
)

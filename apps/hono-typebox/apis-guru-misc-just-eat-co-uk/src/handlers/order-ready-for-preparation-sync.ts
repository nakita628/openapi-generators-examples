import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrderReadyForPreparationSchema } from '../components'

export const orderReadyForPreparationSyncHandler = new Hono().post(
  '/order-ready-for-preparation-sync',
  tbValidator('json', OrderReadyForPreparationSchema),
  (c) => { throw new Error('Not implemented') },
)

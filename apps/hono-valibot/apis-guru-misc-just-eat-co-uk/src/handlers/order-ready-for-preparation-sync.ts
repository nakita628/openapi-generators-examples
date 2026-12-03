import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrderReadyForPreparationSchema } from '../components'

export const orderReadyForPreparationSyncHandler = new Hono().post(
  '/order-ready-for-preparation-sync',
  sValidator('json', OrderReadyForPreparationSchema),
  (c) => { throw new Error('Not implemented') },
)

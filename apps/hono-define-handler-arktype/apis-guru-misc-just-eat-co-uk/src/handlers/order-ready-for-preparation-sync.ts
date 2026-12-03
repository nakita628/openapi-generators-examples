import { Hono } from 'hono'
import { postOrderReadyForPreparationSyncHandler } from '../routes'

export const orderReadyForPreparationSyncHandler = new Hono().post(
  '/order-ready-for-preparation-sync',
  postOrderReadyForPreparationSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

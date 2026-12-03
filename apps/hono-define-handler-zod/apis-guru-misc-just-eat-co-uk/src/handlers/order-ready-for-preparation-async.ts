import { Hono } from 'hono'
import { postOrderReadyForPreparationAsyncHandler } from '../routes'

export const orderReadyForPreparationAsyncHandler = new Hono().post(
  '/order-ready-for-preparation-async',
  postOrderReadyForPreparationAsyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postNotifyShopperHandler } from '../routes'

export const notifyShopperHandler = new Hono().post(
  '/notifyShopper',
  postNotifyShopperHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

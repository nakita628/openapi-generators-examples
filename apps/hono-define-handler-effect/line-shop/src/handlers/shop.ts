import { Hono } from 'hono'
import { postShopV3MissionHandler } from '../routes'

export const shopHandler = new Hono().post(
  '/shop/v3/mission',
  postShopV3MissionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

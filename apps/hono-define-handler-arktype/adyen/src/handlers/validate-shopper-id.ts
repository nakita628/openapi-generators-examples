import { Hono } from 'hono'
import { postValidateShopperIdHandler } from '../routes'

export const validateShopperIdHandler = new Hono().post(
  '/validateShopperId',
  postValidateShopperIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

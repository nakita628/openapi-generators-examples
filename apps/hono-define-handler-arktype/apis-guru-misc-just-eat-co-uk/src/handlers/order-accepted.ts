import { Hono } from 'hono'
import { postOrderAcceptedHandler } from '../routes'

export const orderAcceptedHandler = new Hono().post(
  '/order-accepted',
  postOrderAcceptedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

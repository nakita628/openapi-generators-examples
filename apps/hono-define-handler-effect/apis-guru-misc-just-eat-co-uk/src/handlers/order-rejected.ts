import { Hono } from 'hono'
import { postOrderRejectedHandler } from '../routes'

export const orderRejectedHandler = new Hono().post(
  '/order-rejected',
  postOrderRejectedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

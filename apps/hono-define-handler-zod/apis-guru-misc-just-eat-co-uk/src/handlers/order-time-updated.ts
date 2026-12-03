import { Hono } from 'hono'
import { postOrderTimeUpdatedHandler } from '../routes'

export const orderTimeUpdatedHandler = new Hono().post(
  '/order-time-updated',
  postOrderTimeUpdatedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

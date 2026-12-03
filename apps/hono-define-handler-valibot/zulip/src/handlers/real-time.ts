import { Hono } from 'hono'
import { postRealTimeHandler } from '../routes'

export const realTimeHandler = new Hono().post(
  '/real-time',
  postRealTimeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

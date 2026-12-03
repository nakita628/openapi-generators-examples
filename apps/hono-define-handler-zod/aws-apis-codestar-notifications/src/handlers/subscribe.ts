import { Hono } from 'hono'
import { postSubscribeHandler } from '../routes'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  postSubscribeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

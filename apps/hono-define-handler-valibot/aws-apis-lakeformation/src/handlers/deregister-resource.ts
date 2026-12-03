import { Hono } from 'hono'
import { postDeregisterResourceHandler } from '../routes'

export const deregisterResourceHandler = new Hono().post(
  '/DeregisterResource',
  postDeregisterResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

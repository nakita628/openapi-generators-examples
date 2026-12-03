import { Hono } from 'hono'
import { postSessionServerHandler } from '../routes'

export const sessionServerHandler = new Hono().post(
  '/session-server',
  postSessionServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

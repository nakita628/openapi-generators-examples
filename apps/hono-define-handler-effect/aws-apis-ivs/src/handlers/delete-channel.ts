import { Hono } from 'hono'
import { postDeleteChannelHandler } from '../routes'

export const deleteChannelHandler = new Hono().post(
  '/DeleteChannel',
  postDeleteChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

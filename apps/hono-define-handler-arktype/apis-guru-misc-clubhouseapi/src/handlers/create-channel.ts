import { Hono } from 'hono'
import { postCreateChannelHandler } from '../routes'

export const createChannelHandler = new Hono().post(
  '/create_channel',
  postCreateChannelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

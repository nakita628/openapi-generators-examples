import { Hono } from 'hono'
import { postJoinChannelHandler } from '../routes'

export const joinChannelHandler = new Hono().post(
  '/join_channel',
  postJoinChannelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

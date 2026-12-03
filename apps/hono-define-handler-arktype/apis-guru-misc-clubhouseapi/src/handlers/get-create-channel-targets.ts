import { Hono } from 'hono'
import { postGetCreateChannelTargetsHandler } from '../routes'

export const getCreateChannelTargetsHandler = new Hono().post(
  '/get_create_channel_targets',
  postGetCreateChannelTargetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

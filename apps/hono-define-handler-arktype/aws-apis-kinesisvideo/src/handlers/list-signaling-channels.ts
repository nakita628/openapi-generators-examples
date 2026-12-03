import { Hono } from 'hono'
import { postListSignalingChannelsHandler } from '../routes'

export const listSignalingChannelsHandler = new Hono().post(
  '/listSignalingChannels',
  postListSignalingChannelsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postChannelsCreateHandler } from '../routes'

export const channelsHandler = new Hono().post(
  '/channels/create',
  postChannelsCreateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

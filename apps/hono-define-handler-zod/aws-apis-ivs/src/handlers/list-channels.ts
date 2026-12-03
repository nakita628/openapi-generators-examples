import { Hono } from 'hono'
import { postListChannelsHandler } from '../routes'

export const listChannelsHandler = new Hono().post(
  '/ListChannels',
  postListChannelsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

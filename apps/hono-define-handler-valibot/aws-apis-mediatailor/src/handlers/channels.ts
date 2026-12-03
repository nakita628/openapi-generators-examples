import { Hono } from 'hono'
import { getChannelsHandler } from '../routes'

export const channelsHandler = new Hono().get(
  '/channels',
  getChannelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)

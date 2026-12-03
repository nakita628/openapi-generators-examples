import { Hono } from 'hono'
import { getGetChannelsHandler } from '../routes'

export const getChannelsHandler = new Hono().get(
  '/get_channels',
  getGetChannelsHandler(async (c) => { throw new Error('Not implemented') }),
)

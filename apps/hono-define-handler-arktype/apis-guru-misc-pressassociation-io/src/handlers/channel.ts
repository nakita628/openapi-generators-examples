import { Hono } from 'hono'
import { getChannelHandler, getChannelChannelIdHandler } from '../routes'

export const channelHandler = new Hono()
  .get(
    '/channel',
    getChannelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channel/:channelId',
    getChannelChannelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

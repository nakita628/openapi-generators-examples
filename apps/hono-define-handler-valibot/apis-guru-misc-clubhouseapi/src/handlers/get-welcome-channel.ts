import { Hono } from 'hono'
import { getGetWelcomeChannelHandler } from '../routes'

export const getWelcomeChannelHandler = new Hono().get(
  '/get_welcome_channel',
  getGetWelcomeChannelHandler(async (c) => { throw new Error('Not implemented') }),
)

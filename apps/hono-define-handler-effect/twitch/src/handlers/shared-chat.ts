import { Hono } from 'hono'
import { getSharedChatSessionHandler } from '../routes'

export const sharedChatHandler = new Hono().get(
  '/shared_chat/session',
  getSharedChatSessionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

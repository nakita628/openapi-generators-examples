import { Hono } from 'hono'
import { getConversationsInfoHandler } from '../routes'

export const conversationsInfoHandler = new Hono().get(
  '/conversations.info',
  getConversationsInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

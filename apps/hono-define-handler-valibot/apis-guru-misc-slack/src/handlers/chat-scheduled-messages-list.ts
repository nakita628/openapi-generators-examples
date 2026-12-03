import { Hono } from 'hono'
import { getChatScheduledMessagesListHandler } from '../routes'

export const chatScheduledMessagesListHandler = new Hono().get(
  '/chat.scheduledMessages.list',
  getChatScheduledMessagesListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)

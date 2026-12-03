import { Hono } from 'hono'
import { getMessagesScheduledBroadcastsHandler } from '../routes'

export const messagesHandler = new Hono().get(
  '/messages/scheduled_broadcasts',
  getMessagesScheduledBroadcastsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

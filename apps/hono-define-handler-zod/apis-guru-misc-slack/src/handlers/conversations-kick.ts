import { Hono } from 'hono'
import { postConversationsKickHandler } from '../routes'

export const conversationsKickHandler = new Hono().post(
  '/conversations.kick',
  postConversationsKickHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)

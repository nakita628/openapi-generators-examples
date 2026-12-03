import { Hono } from 'hono'
import { postConversationsLeaveHandler } from '../routes'

export const conversationsLeaveHandler = new Hono().post(
  '/conversations.leave',
  postConversationsLeaveHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)

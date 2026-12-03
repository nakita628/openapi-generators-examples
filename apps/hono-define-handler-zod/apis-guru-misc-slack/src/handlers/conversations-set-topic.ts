import { Hono } from 'hono'
import { postConversationsSetTopicHandler } from '../routes'

export const conversationsSetTopicHandler = new Hono().post(
  '/conversations.setTopic',
  postConversationsSetTopicHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)

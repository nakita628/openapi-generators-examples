import { Hono } from 'hono'
import { getModerationChatUserUserIdHandler } from '../routes'

export const moderationHandler = new Hono().get(
  '/moderation/chat/user/:userId',
  getModerationChatUserUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)

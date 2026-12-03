import { Hono } from 'hono'
import { getChatGetPermalinkHandler } from '../routes'

export const chatGetPermalinkHandler = new Hono().get(
  '/chat.getPermalink',
  getChatGetPermalinkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postAdminEmojiRemoveHandler } from '../routes'

export const adminEmojiRemoveHandler = new Hono().post(
  '/admin.emoji.remove',
  postAdminEmojiRemoveHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

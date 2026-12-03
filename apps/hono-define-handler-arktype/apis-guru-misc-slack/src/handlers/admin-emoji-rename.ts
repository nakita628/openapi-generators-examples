import { Hono } from 'hono'
import { postAdminEmojiRenameHandler } from '../routes'

export const adminEmojiRenameHandler = new Hono().post(
  '/admin.emoji.rename',
  postAdminEmojiRenameHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

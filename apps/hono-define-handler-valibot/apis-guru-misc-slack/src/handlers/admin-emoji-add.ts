import { Hono } from 'hono'
import { postAdminEmojiAddHandler } from '../routes'

export const adminEmojiAddHandler = new Hono().post(
  '/admin.emoji.add',
  postAdminEmojiAddHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

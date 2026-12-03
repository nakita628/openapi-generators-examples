import { Hono } from 'hono'
import { getAdminEmojiListHandler } from '../routes'

export const adminEmojiListHandler = new Hono().get(
  '/admin.emoji.list',
  getAdminEmojiListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postAdminEmojiAddAliasHandler } from '../routes'

export const adminEmojiAddAliasHandler = new Hono().post(
  '/admin.emoji.addAlias',
  postAdminEmojiAddAliasHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

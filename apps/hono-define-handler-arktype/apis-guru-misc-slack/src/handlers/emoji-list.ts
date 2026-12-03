import { Hono } from 'hono'
import { getEmojiListHandler } from '../routes'

export const emojiListHandler = new Hono().get(
  '/emoji.list',
  getEmojiListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

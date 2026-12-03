import { Hono } from 'hono'
import { getEmojiHandler } from '../routes'

export const emojiHandler = new Hono().get(
  '/emoji',
  getEmojiHandler(async (c) => { throw new Error('Not implemented') }),
)

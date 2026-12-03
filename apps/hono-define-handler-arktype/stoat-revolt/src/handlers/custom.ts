import { Hono } from 'hono'
import {
  getCustomEmojiEmojiIdHandler,
  putCustomEmojiEmojiIdHandler,
  deleteCustomEmojiEmojiIdHandler,
  patchCustomEmojiEmojiIdHandler,
} from '../routes'

export const customHandler = new Hono()
  .get(
    '/custom/emoji/:emoji_id',
    getCustomEmojiEmojiIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/custom/emoji/:emoji_id',
    putCustomEmojiEmojiIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/custom/emoji/:emoji_id',
    deleteCustomEmojiEmojiIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/custom/emoji/:emoji_id',
    patchCustomEmojiEmojiIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )

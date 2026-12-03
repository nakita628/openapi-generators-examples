import { Hono } from 'hono'
import { postDeleteChatStickerSetHandler } from '../routes'

export const deleteChatStickerSetHandler = new Hono().post(
  '/deleteChatStickerSet',
  postDeleteChatStickerSetHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)

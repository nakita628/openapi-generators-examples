import { Hono } from 'hono'
import { postSetChatStickerSetHandler } from '../routes'

export const setChatStickerSetHandler = new Hono().post(
  '/setChatStickerSet',
  postSetChatStickerSetHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)

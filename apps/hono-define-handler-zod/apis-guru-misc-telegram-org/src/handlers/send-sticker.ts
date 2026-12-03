import { Hono } from 'hono'
import { postSendStickerHandler } from '../routes'

export const sendStickerHandler = new Hono().post(
  '/sendSticker',
  postSendStickerHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postSetStickerSetThumbHandler } from '../routes'

export const setStickerSetThumbHandler = new Hono().post(
  '/setStickerSetThumb',
  postSetStickerSetThumbHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postGetStickerSetHandler } from '../routes'

export const getStickerSetHandler = new Hono().post(
  '/getStickerSet',
  postGetStickerSetHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)

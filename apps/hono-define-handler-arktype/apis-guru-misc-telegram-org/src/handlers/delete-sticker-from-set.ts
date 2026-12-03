import { Hono } from 'hono'
import { postDeleteStickerFromSetHandler } from '../routes'

export const deleteStickerFromSetHandler = new Hono().post(
  '/deleteStickerFromSet',
  postDeleteStickerFromSetHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)

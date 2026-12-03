import { Hono } from 'hono'
import { postUploadStickerFileHandler } from '../routes'

export const uploadStickerFileHandler = new Hono().post(
  '/uploadStickerFile',
  postUploadStickerFileHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

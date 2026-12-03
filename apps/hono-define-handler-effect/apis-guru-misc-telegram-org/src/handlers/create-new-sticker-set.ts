import { Hono } from 'hono'
import { postCreateNewStickerSetHandler } from '../routes'

export const createNewStickerSetHandler = new Hono().post(
  '/createNewStickerSet',
  postCreateNewStickerSetHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

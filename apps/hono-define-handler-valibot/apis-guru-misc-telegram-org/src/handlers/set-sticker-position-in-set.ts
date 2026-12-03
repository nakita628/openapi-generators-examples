import { Hono } from 'hono'
import { postSetStickerPositionInSetHandler } from '../routes'

export const setStickerPositionInSetHandler = new Hono().post(
  '/setStickerPositionInSet',
  postSetStickerPositionInSetHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)

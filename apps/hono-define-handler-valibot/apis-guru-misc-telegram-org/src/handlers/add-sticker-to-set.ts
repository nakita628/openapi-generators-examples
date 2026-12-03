import { Hono } from 'hono'
import { postAddStickerToSetHandler } from '../routes'

export const addStickerToSetHandler = new Hono().post(
  '/addStickerToSet',
  postAddStickerToSetHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

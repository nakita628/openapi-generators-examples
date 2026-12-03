import { Hono } from 'hono'
import { postDeletePresetHandler } from '../routes'

export const deletePresetHandler = new Hono().post(
  '/delete_preset',
  postDeletePresetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

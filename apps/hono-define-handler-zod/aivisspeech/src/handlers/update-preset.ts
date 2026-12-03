import { Hono } from 'hono'
import { postUpdatePresetHandler } from '../routes'

export const updatePresetHandler = new Hono().post(
  '/update_preset',
  postUpdatePresetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

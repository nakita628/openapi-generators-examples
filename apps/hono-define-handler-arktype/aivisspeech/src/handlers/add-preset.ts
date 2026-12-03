import { Hono } from 'hono'
import { postAddPresetHandler } from '../routes'

export const addPresetHandler = new Hono().post(
  '/add_preset',
  postAddPresetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

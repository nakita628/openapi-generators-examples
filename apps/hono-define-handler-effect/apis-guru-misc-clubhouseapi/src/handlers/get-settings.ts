import { Hono } from 'hono'
import { getGetSettingsHandler } from '../routes'

export const getSettingsHandler = new Hono().get(
  '/get_settings',
  getGetSettingsHandler(async (c) => { throw new Error('Not implemented') }),
)

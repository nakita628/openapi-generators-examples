import { Hono } from 'hono'
import { getServerSettingsHandler } from '../routes'

export const serverSettingsHandler = new Hono().get(
  '/server_settings',
  getServerSettingsHandler(async (c) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { getSettingsURuffConfigHandler } from '../routes'

export const settingsUHandler = new Hono().get(
  '/settings_u/ruff_config',
  getSettingsURuffConfigHandler(async (c) => { throw new Error('Not implemented') }),
)

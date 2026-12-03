import { Hono } from 'hono'
import { getSettingsHandler } from '../routes'

export const settingsHandler = new Hono().get(
  '/settings',
  getSettingsHandler(async (c) => { throw new Error('Not implemented') }),
)

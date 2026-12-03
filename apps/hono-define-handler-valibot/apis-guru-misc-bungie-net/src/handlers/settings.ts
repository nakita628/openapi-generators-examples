import { Hono } from 'hono'
import { getSettingsIndexHandler } from '../routes'

export const settingsHandler = new Hono().get(
  '/Settings/',
  getSettingsIndexHandler(async (c) => { throw new Error('Not implemented') }),
)

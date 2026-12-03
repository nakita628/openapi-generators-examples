import { Hono } from 'hono'
import { getSettingsChangesHandler } from '../routes'

export const settingsChangesHandler = new Hono().get(
  '/settings_changes',
  getSettingsChangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

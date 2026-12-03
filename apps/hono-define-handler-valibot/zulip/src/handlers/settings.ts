import { Hono } from 'hono'
import { patchSettingsHandler } from '../routes'

export const settingsHandler = new Hono().patch(
  '/settings',
  patchSettingsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

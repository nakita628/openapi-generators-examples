import { Hono } from 'hono'
import { patchGlobalSettingsHandler } from '../routes'

export const globalSettingsHandler = new Hono().patch(
  '/global-settings',
  patchGlobalSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

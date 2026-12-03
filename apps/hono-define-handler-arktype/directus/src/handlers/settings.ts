import { Hono } from 'hono'
import { getSettingsHandler, patchSettingsHandler } from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    getSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings',
    patchSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getSettingsHandler, putSettingsHandler, getSettingsPublicHandler } from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    getSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/settings',
    putSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/public',
    getSettingsPublicHandler(async (c) => { throw new Error('Not implemented') }),
  )

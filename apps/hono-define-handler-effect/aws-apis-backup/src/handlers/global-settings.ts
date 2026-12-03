import { Hono } from 'hono'
import { getGlobalSettingsHandler, putGlobalSettingsHandler } from '../routes'

export const globalSettingsHandler = new Hono()
  .get(
    '/global-settings',
    getGlobalSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/global-settings',
    putGlobalSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )

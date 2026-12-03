import { Hono } from 'hono'
import { getSettingsHandler, postSettingsHandler } from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    getSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings',
    postSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )

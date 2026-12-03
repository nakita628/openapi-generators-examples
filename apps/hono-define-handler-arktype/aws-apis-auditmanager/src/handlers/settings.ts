import { Hono } from 'hono'
import { getSettingsAttributeHandler, putSettingsHandler } from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings/:attribute',
    getSettingsAttributeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/settings',
    putSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )

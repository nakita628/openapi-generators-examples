import { Hono } from 'hono'
import { getSettingsHandler, putSettingsHandler, postSettingsSmtpTestHandler } from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    getSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/settings',
    putSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/smtp/test',
    postSettingsSmtpTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )

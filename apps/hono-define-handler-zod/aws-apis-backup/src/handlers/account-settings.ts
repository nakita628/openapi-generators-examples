import { Hono } from 'hono'
import { getAccountSettingsHandler, putAccountSettingsHandler } from '../routes'

export const accountSettingsHandler = new Hono()
  .get(
    '/account-settings',
    getAccountSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account-settings',
    putAccountSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )

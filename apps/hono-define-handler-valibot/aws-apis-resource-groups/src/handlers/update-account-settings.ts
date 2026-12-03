import { Hono } from 'hono'
import { postUpdateAccountSettingsHandler } from '../routes'

export const updateAccountSettingsHandler = new Hono().post(
  '/update-account-settings',
  postUpdateAccountSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

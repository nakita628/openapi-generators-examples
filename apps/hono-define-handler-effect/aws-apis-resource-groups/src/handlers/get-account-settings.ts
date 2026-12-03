import { Hono } from 'hono'
import { postGetAccountSettingsHandler } from '../routes'

export const getAccountSettingsHandler = new Hono().post(
  '/get-account-settings',
  postGetAccountSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)

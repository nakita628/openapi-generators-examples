import { Hono } from 'hono'
import { get20160819AccountSettingsIndexHandler } from '../routes'

export const _20160819Handler = new Hono().get(
  '/2016-08-19/account-settings/',
  get20160819AccountSettingsIndexHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)

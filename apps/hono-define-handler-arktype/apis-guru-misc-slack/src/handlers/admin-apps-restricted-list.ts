import { Hono } from 'hono'
import { getAdminAppsRestrictedListHandler } from '../routes'

export const adminAppsRestrictedListHandler = new Hono().get(
  '/admin.apps.restricted.list',
  getAdminAppsRestrictedListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

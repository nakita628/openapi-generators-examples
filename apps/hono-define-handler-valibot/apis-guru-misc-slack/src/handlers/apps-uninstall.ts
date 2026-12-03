import { Hono } from 'hono'
import { getAppsUninstallHandler } from '../routes'

export const appsUninstallHandler = new Hono().get(
  '/apps.uninstall',
  getAppsUninstallHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

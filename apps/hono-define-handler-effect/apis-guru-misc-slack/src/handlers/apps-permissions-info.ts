import { Hono } from 'hono'
import { getAppsPermissionsInfoHandler } from '../routes'

export const appsPermissionsInfoHandler = new Hono().get(
  '/apps.permissions.info',
  getAppsPermissionsInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

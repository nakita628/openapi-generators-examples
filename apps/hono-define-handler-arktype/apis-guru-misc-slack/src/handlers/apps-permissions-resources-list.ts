import { Hono } from 'hono'
import { getAppsPermissionsResourcesListHandler } from '../routes'

export const appsPermissionsResourcesListHandler = new Hono().get(
  '/apps.permissions.resources.list',
  getAppsPermissionsResourcesListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { getAppsPermissionsScopesListHandler } from '../routes'

export const appsPermissionsScopesListHandler = new Hono().get(
  '/apps.permissions.scopes.list',
  getAppsPermissionsScopesListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { getAppsPermissionsRequestHandler } from '../routes'

export const appsPermissionsRequestHandler = new Hono().get(
  '/apps.permissions.request',
  getAppsPermissionsRequestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

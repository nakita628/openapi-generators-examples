import { Hono } from 'hono'
import { getPermissionTypesHandler } from '../routes'

export const permissionTypesHandler = new Hono().get(
  '/permission_types',
  getPermissionTypesHandler(async (c) => { throw new Error('Not implemented') }),
)

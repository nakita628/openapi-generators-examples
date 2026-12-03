import { Hono } from 'hono'
import { postGrantPermissionsHandler } from '../routes'

export const grantPermissionsHandler = new Hono().post(
  '/GrantPermissions',
  postGrantPermissionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

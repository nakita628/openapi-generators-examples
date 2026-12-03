import { Hono } from 'hono'
import { postRevokePermissionsHandler } from '../routes'

export const revokePermissionsHandler = new Hono().post(
  '/RevokePermissions',
  postRevokePermissionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

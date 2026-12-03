import { Hono } from 'hono'
import { postListPermissionsHandler } from '../routes'

export const listPermissionsHandler = new Hono().post(
  '/ListPermissions',
  postListPermissionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

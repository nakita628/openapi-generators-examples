import { Hono } from 'hono'
import { deleteDeletepermissionPermissionArnHandler } from '../routes'

export const deletepermissionPermissionArnHandler = new Hono().delete(
  '/deletepermission#permissionArn',
  deleteDeletepermissionPermissionArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)

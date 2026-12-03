import { Hono } from 'hono'
import { deleteDeletepermissionversionPermissionArnPermissionVersionHandler } from '../routes'

export const deletepermissionversionPermissionArnPermissionVersionHandler = new Hono().delete(
  '/deletepermissionversion#permissionArn&permissionVersion',
  deleteDeletepermissionversionPermissionArnPermissionVersionHandler(
    async (c, { query, header }) => { throw new Error('Not implemented') },
  ),
)

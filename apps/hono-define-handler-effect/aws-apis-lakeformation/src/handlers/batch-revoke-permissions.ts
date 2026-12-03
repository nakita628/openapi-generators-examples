import { Hono } from 'hono'
import { postBatchRevokePermissionsHandler } from '../routes'

export const batchRevokePermissionsHandler = new Hono().post(
  '/BatchRevokePermissions',
  postBatchRevokePermissionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

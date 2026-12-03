import { Hono } from 'hono'
import { postBatchGrantPermissionsHandler } from '../routes'

export const batchGrantPermissionsHandler = new Hono().post(
  '/BatchGrantPermissions',
  postBatchGrantPermissionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

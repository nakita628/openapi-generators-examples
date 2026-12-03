import { Hono } from 'hono'
import { postActionRemovePermissionHandler } from '../routes'

export const actionRemovePermissionHandler = new Hono().post(
  '/#Action=RemovePermission',
  postActionRemovePermissionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)

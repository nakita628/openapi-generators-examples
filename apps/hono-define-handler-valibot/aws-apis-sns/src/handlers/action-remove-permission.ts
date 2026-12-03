import { Hono } from 'hono'
import { getActionRemovePermissionHandler, postActionRemovePermissionHandler } from '../routes'

export const actionRemovePermissionHandler = new Hono()
  .get(
    '/#Action=RemovePermission',
    getActionRemovePermissionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RemovePermission',
    postActionRemovePermissionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

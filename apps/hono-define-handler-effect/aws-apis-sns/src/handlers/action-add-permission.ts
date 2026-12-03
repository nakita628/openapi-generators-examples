import { Hono } from 'hono'
import { getActionAddPermissionHandler, postActionAddPermissionHandler } from '../routes'

export const actionAddPermissionHandler = new Hono()
  .get(
    '/#Action=AddPermission',
    getActionAddPermissionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AddPermission',
    postActionAddPermissionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

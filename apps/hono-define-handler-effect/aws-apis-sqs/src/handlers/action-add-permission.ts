import { Hono } from 'hono'
import { postActionAddPermissionHandler } from '../routes'

export const actionAddPermissionHandler = new Hono().post(
  '/#Action=AddPermission',
  postActionAddPermissionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)

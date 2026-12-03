import { Hono } from 'hono'
import { postAdminAppsApproveHandler } from '../routes'

export const adminAppsApproveHandler = new Hono().post(
  '/admin.apps.approve',
  postAdminAppsApproveHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)

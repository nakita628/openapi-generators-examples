import { Hono } from 'hono'
import { postAdminAppsRestrictHandler } from '../routes'

export const adminAppsRestrictHandler = new Hono().post(
  '/admin.apps.restrict',
  postAdminAppsRestrictHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postAdminReloadHandler } from '../routes'

export const adminHandler = new Hono().post(
  '/admin/reload',
  postAdminReloadHandler(async (c) => { throw new Error('Not implemented') }),
)

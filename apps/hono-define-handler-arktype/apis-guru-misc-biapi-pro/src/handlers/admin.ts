import { Hono } from 'hono'
import { postAdminJwtHandler } from '../routes'

export const adminHandler = new Hono().post(
  '/admin/jwt',
  postAdminJwtHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

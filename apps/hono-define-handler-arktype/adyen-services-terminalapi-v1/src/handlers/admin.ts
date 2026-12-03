import { Hono } from 'hono'
import { postAdminHandler } from '../routes'

export const adminHandler = new Hono().post(
  '/admin',
  postAdminHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

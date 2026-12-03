import { Hono } from 'hono'
import { postAdminTopicsHandler } from '../routes'

export const adminHandler = new Hono().post(
  '/admin/topics',
  postAdminTopicsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

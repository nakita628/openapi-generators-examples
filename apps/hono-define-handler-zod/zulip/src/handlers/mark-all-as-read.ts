import { Hono } from 'hono'
import { postMarkAllAsReadHandler } from '../routes'

export const markAllAsReadHandler = new Hono().post(
  '/mark_all_as_read',
  postMarkAllAsReadHandler(async (c) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postSessionsIndexHandler } from '../routes'

export const sessionsHandler = new Hono().post(
  '/sessions/',
  postSessionsIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

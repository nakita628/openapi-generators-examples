import { Hono } from 'hono'
import { postSessionsHandler } from '../routes'

export const sessionsHandler = new Hono().post(
  '/sessions',
  postSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import {
  getSessionsSessionIdHandler,
  deleteSessionsSessionIdHandler,
  getSessionsSessionIdViewsHandler,
  postSessionsSessionIdViewsHandler,
} from '../routes'

export const sessionsHandler = new Hono()
  .get(
    '/sessions/:session_id',
    getSessionsSessionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sessions/:session_id',
    deleteSessionsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sessions/:session_id/views',
    getSessionsSessionIdViewsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sessions/:session_id/views',
    postSessionsSessionIdViewsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

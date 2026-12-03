import { Hono } from 'hono'
import {
  postSessionsHandler,
  getSessionsSessionIdHandler,
  patchSessionsSessionIdHandler,
} from '../routes'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    postSessionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sessions/:sessionId',
    getSessionsSessionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sessions/:sessionId',
    patchSessionsSessionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

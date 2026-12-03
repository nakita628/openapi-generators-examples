import { Hono } from 'hono'
import {
  postSessionsHandler,
  getSessionsSocketHandler,
  putSessionsIdSessionHandler,
  putSessionsIdSessionStatusHandler,
} from '../routes'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    postSessionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sessions/socket',
    getSessionsSocketHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sessions/:idSession',
    putSessionsIdSessionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sessions/:idSession/status',
    putSessionsIdSessionStatusHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )

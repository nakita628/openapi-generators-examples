import { Hono } from 'hono'
import {
  getSessionsHandler,
  postSessionsHandler,
  getSessionsSessionIdHandler,
  patchSessionsSessionIdHandler,
  postSessionsSessionIdRefreshHandler,
  getSessionsSessionIdReverificationsReverificationIdHandler,
  postSessionsSessionIdRevokeHandler,
  postSessionsSessionIdTokensHandler,
  postSessionsSessionIdTokensTemplateNameHandler,
} from '../routes'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    getSessionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sessions',
    postSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sessions/:session_id',
    getSessionsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sessions/:session_id',
    patchSessionsSessionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sessions/:session_id/refresh',
    postSessionsSessionIdRefreshHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sessions/:session_id/reverifications/:reverification_id',
    getSessionsSessionIdReverificationsReverificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sessions/:session_id/revoke',
    postSessionsSessionIdRevokeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sessions/:session_id/tokens',
    postSessionsSessionIdTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sessions/:session_id/tokens/:template_name',
    postSessionsSessionIdTokensTemplateNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

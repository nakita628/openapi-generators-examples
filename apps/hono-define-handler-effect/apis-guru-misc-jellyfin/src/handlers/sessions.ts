import { Hono } from 'hono'
import {
  getSessionsHandler,
  postSessionsCapabilitiesHandler,
  postSessionsCapabilitiesFullHandler,
  postSessionsLogoutHandler,
  postSessionsPlayingHandler,
  postSessionsPlayingPingHandler,
  postSessionsPlayingProgressHandler,
  postSessionsPlayingStoppedHandler,
  postSessionsViewingHandler,
  postSessionsSessionIdCommandHandler,
  postSessionsSessionIdCommandCommandHandler,
  postSessionsSessionIdMessageHandler,
  postSessionsSessionIdPlayingHandler,
  postSessionsSessionIdPlayingCommandHandler,
  postSessionsSessionIdSystemCommandHandler,
  postSessionsSessionIdUserUserIdHandler,
  deleteSessionsSessionIdUserUserIdHandler,
  postSessionsSessionIdViewingHandler,
} from '../routes'

export const sessionsHandler = new Hono()
  .get(
    '/Sessions',
    getSessionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/Capabilities',
    postSessionsCapabilitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/Capabilities/Full',
    postSessionsCapabilitiesFullHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/Logout',
    postSessionsLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/Playing',
    postSessionsPlayingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/Playing/Ping',
    postSessionsPlayingPingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/Playing/Progress',
    postSessionsPlayingProgressHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/Playing/Stopped',
    postSessionsPlayingStoppedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/Viewing',
    postSessionsViewingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/:sessionId/Command',
    postSessionsSessionIdCommandHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/:sessionId/Command/:command',
    postSessionsSessionIdCommandCommandHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/:sessionId/Message',
    postSessionsSessionIdMessageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/:sessionId/Playing',
    postSessionsSessionIdPlayingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/:sessionId/Playing/:command',
    postSessionsSessionIdPlayingCommandHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/:sessionId/System/:command',
    postSessionsSessionIdSystemCommandHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/:sessionId/User/:userId',
    postSessionsSessionIdUserUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Sessions/:sessionId/User/:userId',
    deleteSessionsSessionIdUserUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Sessions/:sessionId/Viewing',
    postSessionsSessionIdViewingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

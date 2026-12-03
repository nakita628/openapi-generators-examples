import { Hono } from 'hono'
import {
  postPortalSessionsHandler,
  postPortalSessionsPortalSessionIdActivateHandler,
  postPortalSessionsPortalSessionIdLogoutHandler,
  getPortalSessionsPortalSessionIdHandler,
} from '../routes'

export const portalSessionsHandler = new Hono()
  .post(
    '/portal_sessions',
    postPortalSessionsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portal_sessions/:portal-session-id/activate',
    postPortalSessionsPortalSessionIdActivateHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portal_sessions/:portal-session-id/logout',
    postPortalSessionsPortalSessionIdLogoutHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/portal_sessions/:portal-session-id',
    getPortalSessionsPortalSessionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

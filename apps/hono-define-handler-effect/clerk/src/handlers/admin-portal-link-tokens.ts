import { Hono } from 'hono'
import {
  postAdminPortalLinkTokensHandler,
  postAdminPortalLinkTokensAdminPortalLinkTokenIDRevokeHandler,
} from '../routes'

export const adminPortalLinkTokensHandler = new Hono()
  .post(
    '/admin_portal_link_tokens',
    postAdminPortalLinkTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin_portal_link_tokens/:adminPortalLinkTokenID/revoke',
    postAdminPortalLinkTokensAdminPortalLinkTokenIDRevokeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

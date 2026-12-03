import { Hono } from 'hono'
import {
  postOauthAuthorizeHandler,
  postOauthBackchannelLogoutHandler,
  postOauthCallbackHandler,
  postOauthLinkHandler,
  getOauthMobileRedirectHandler,
  postOauthUnlinkHandler,
} from '../routes'

export const oauthHandler = new Hono()
  .post(
    '/oauth/authorize',
    postOauthAuthorizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/backchannel-logout',
    postOauthBackchannelLogoutHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/callback',
    postOauthCallbackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/link',
    postOauthLinkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth/mobile-redirect',
    getOauthMobileRedirectHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/unlink',
    postOauthUnlinkHandler(async (c) => { throw new Error('Not implemented') }),
  )

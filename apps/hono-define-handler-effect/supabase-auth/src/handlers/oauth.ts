import { Hono } from 'hono'
import {
  postOauthClientsRegisterHandler,
  postOauthTokenHandler,
  getOauthAuthorizeHandler,
  getOauthAuthorizationsAuthorizationIdHandler,
  postOauthAuthorizationsAuthorizationIdConsentHandler,
} from '../routes'

export const oauthHandler = new Hono()
  .post(
    '/oauth/clients/register',
    postOauthClientsRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/token',
    postOauthTokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth/authorize',
    getOauthAuthorizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth/authorizations/:authorization_id',
    getOauthAuthorizationsAuthorizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/authorizations/:authorization_id/consent',
    postOauthAuthorizationsAuthorizationIdConsentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  postOauth2ClientsClientIdAccessTokenRenewHandler,
  postOauth2RevokeHandler,
  postOauth2TokenHandler,
} from '../routes'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/clients/:client_id/access-token/renew',
    postOauth2ClientsClientIdAccessTokenRenewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/revoke',
    postOauth2RevokeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/token',
    postOauth2TokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )

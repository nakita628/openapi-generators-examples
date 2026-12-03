import { Hono } from 'hono'
import {
  postOauthConversionTokenHandler,
  postOauthTokenHandler,
  postOauthTokenRevokeHandler,
} from '../routes'

export const oauthHandler = new Hono()
  .post(
    '/oauth/conversion_token',
    postOauthConversionTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/token',
    postOauthTokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/token/revoke',
    postOauthTokenRevokeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )

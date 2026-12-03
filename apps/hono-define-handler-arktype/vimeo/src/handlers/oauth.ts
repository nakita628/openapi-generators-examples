import { Hono } from 'hono'
import {
  postOauthAccessTokenHandler,
  postOauthAuthorizeClientHandler,
  postOauthAuthorizeVimeoOauth1Handler,
  getOauthVerifyHandler,
} from '../routes'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    postOauthAccessTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/authorize/client',
    postOauthAuthorizeClientHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/authorize/vimeo_oauth1',
    postOauthAuthorizeVimeoOauth1Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth/verify',
    getOauthVerifyHandler(async (c) => { throw new Error('Not implemented') }),
  )

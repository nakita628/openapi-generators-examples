import { Hono } from 'hono'
import {
  postOauthAccessTokenHandler,
  postOauthLiveSessionTokenHandler,
  postOauthRequestTokenHandler,
} from '../routes'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    postOauthAccessTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/live_session_token',
    postOauthLiveSessionTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/request_token',
    postOauthRequestTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )

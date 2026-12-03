import { Hono } from 'hono'
import {
  postOauthAccessTokenHandler,
  postOauthAccessTokenQueryHandler,
  getOauthAuthorizeHandler,
  postOauthAuthorizeHandler,
  postOauthRequestTokenHandler,
  postOauthRequestTokenQueryHandler,
  getOauthRightsHandler,
} from '../routes'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    postOauthAccessTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/access_token_query',
    postOauthAccessTokenQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth/authorize',
    getOauthAuthorizeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/authorize',
    postOauthAuthorizeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/request_token',
    postOauthRequestTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/request_token_query',
    postOauthRequestTokenQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth/rights',
    getOauthRightsHandler(async (c) => { throw new Error('Not implemented') }),
  )

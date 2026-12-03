import { Hono } from 'hono'
import { getOauthAccessTokenHandler, getOauthRequestTokenHandler } from '../routes'

export const oauthHandler = new Hono()
  .get(
    '/oauth/access_token',
    getOauthAccessTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth/request_token',
    getOauthRequestTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

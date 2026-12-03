import { Hono } from 'hono'
import { postOauthAccessTokenHandler } from '../routes'

export const oauthHandler = new Hono().post(
  '/oauth/access_token',
  postOauthAccessTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

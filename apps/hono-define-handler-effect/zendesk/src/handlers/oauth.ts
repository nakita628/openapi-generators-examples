import { Hono } from 'hono'
import { postOauthTokensHandler } from '../routes'

export const oauthHandler = new Hono().post(
  '/oauth/tokens',
  postOauthTokensHandler(async (c) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { getOauthTokenHandler } from '../routes'

export const oauthTokenHandler = new Hono().get(
  '/oauth.token',
  getOauthTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

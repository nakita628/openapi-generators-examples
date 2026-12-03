import { Hono } from 'hono'
import { getOauthAccessHandler } from '../routes'

export const oauthAccessHandler = new Hono().get(
  '/oauth.access',
  getOauthAccessHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

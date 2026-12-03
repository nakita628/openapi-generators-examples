import { Hono } from 'hono'
import { postOauthTokenHandler } from '../routes'

export const oauthHandler = new Hono().post(
  '/oauth/token',
  postOauthTokenHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)

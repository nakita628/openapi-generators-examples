import { Hono } from 'hono'
import { postAuthOauthTokenHandler } from '../routes'

export const authHandler = new Hono().post(
  '/auth/oauth/token',
  postAuthOauthTokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)

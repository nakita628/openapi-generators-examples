import { Hono } from 'hono'
import { postOpikAuthOauthHandler } from '../routes'

export const opikHandler = new Hono().post(
  '/opik/auth-oauth',
  postOpikAuthOauthHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postOauthAuthenticationsListHandler } from '../routes'

export const oauthAuthenticationsListHandler = new Hono().post(
  '/oauthAuthentications.list',
  postOauthAuthenticationsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

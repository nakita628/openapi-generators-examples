import { Hono } from 'hono'
import { postOauthAuthenticationsDeleteHandler } from '../routes'

export const oauthAuthenticationsDeleteHandler = new Hono().post(
  '/oauthAuthentications.delete',
  postOauthAuthenticationsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

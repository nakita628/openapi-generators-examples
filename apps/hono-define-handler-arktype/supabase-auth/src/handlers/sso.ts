import { Hono } from 'hono'
import { postSsoHandler } from '../routes'

export const ssoHandler = new Hono().post(
  '/sso',
  postSsoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

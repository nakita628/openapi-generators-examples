import { Hono } from 'hono'
import { postLogoutXAmzSsoBearerTokenHandler } from '../routes'

export const logoutXAmzSsoBearerTokenHandler = new Hono().post(
  '/logout#x-amz-sso_bearer_token',
  postLogoutXAmzSsoBearerTokenHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)

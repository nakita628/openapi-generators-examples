import { Hono } from 'hono'
import { getWellKnownOauthAuthorizationServerHandler } from '../routes'

export const wellKnownHandler = new Hono().get(
  '/.well-known/oauth-authorization-server',
  getWellKnownOauthAuthorizationServerHandler(async (c) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { getAppsAccessTokensDeAuthenticateHandler } from '../routes'

export const appsHandler = new Hono().get(
  '/apps/:accessTokens/de-authenticate',
  getAppsAccessTokensDeAuthenticateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)

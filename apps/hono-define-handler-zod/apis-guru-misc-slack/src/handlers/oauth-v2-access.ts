import { Hono } from 'hono'
import { getOauthV2AccessHandler } from '../routes'

export const oauthV2AccessHandler = new Hono().get(
  '/oauth.v2.access',
  getOauthV2AccessHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

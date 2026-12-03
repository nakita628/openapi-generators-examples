import { Hono } from 'hono'
import { getBlockTypeOauthAuthorizeHandler } from '../routes'

export const blockTypeHandler = new Hono().get(
  '/:blockType/oauth/authorize',
  getBlockTypeOauthAuthorizeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)

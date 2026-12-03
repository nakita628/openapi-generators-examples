import { Hono } from 'hono'
import { getOauthConnectionsHandler, getOauthConnectionsOauthConnectionIdHandler } from '../routes'

export const oauthConnectionsHandler = new Hono()
  .get(
    '/oauth_connections',
    getOauthConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth_connections/:oauth_connection_id',
    getOauthConnectionsOauthConnectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

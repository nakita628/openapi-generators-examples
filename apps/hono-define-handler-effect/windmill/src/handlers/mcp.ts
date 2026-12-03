import { Hono } from 'hono'
import {
  getMcpWWorkspaceListToolsHandler,
  getMcpGatewayOauthServerClientClientIdHandler,
  postMcpOauthDiscoverHandler,
  getMcpOauthStartHandler,
  getMcpOauthCallbackHandler,
} from '../routes'

export const mcpHandler = new Hono()
  .get(
    '/mcp/w/:workspace/list_tools',
    getMcpWWorkspaceListToolsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mcp/gateway/oauth/server/client/:client_id',
    getMcpGatewayOauthServerClientClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mcp/oauth/discover',
    postMcpOauthDiscoverHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mcp/oauth/start',
    getMcpOauthStartHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mcp/oauth/callback',
    getMcpOauthCallbackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

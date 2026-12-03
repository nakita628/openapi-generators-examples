import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const mcpHandler = new Hono()
  .get(
    '/mcp/w/:workspace/list_tools',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/gateway/oauth/server/client/:client_id',
    sValidator('param', type({ client_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mcp/oauth/discover',
    sValidator(
      'json',
      type({
        mcp_server_url: type('string').describe(
          'URL of the MCP server to discover OAuth metadata from',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/oauth/start',
    sValidator('query', type({ mcp_server_url: 'string', 'scopes?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/oauth/callback',
    sValidator('query', type({ code: 'string', state: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const mcpHandler = new Hono()
  .get(
    '/mcp/w/:workspace/list_tools',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/gateway/oauth/server/client/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mcp/oauth/discover',
    tbValidator(
      'json',
      Type.Object({
        mcp_server_url: Type.String({
          description: 'URL of the MCP server to discover OAuth metadata from',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/oauth/start',
    tbValidator(
      'query',
      Type.Object({ mcp_server_url: Type.String(), scopes: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/oauth/callback',
    tbValidator('query', Type.Object({ code: Type.String(), state: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

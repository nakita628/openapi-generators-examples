import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const mcpHandler = new Hono()
  .get(
    '/mcp/w/:workspace/list_tools',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/gateway/oauth/server/client/:client_id',
    sValidator('param', v.object({ client_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mcp/oauth/discover',
    sValidator(
      'json',
      v.object({
        mcp_server_url: v.pipe(
          v.string(),
          v.description('URL of the MCP server to discover OAuth metadata from'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/oauth/start',
    sValidator('query', v.object({ mcp_server_url: v.string(), scopes: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/oauth/callback',
    sValidator('query', v.object({ code: v.string(), state: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

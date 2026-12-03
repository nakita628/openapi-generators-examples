import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const mcpHandler = new Hono()
  .get(
    '/mcp/w/:workspace/list_tools',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/gateway/oauth/server/client/:client_id',
    sValidator('param', z.object({ client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mcp/oauth/discover',
    sValidator(
      'json',
      z.object({
        mcp_server_url: z
          .string()
          .meta({ description: 'URL of the MCP server to discover OAuth metadata from' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/oauth/start',
    sValidator(
      'query',
      z.object({ mcp_server_url: z.string(), scopes: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/oauth/callback',
    sValidator('query', z.object({ code: z.string(), state: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

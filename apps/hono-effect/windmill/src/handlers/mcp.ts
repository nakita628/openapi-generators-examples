import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const mcpHandler = new Hono()
  .get(
    '/mcp/w/:workspace/list_tools',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/gateway/oauth/server/client/:client_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mcp/oauth/discover',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mcp_server_url: Schema.String.annotate({
            description: 'URL of the MCP server to discover OAuth metadata from',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/oauth/start',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mcp_server_url: Schema.String, scopes: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/oauth/callback',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String, state: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

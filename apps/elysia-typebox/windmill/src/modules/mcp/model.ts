import { t, type UnwrapSchema } from 'elysia'
import { EndpointToolSchema } from '../../components/schemas'

export const McpModel = {
  listMcpToolsParams: t.Object({ workspace: t.String() }),
  listMcpToolsResponse200: t.Array(EndpointToolSchema),
  getMcpOAuthServerClientParams: t.Object({ client_id: t.String() }),
  getMcpOAuthServerClientResponse200: t.Object({
    client_id: t.String(),
    client_name: t.String({
      description: 'The name the client chose when it registered, unverified.',
    }),
    redirect_uris: t.Array(t.String()),
    created_at: t.Date(),
  }),
  discoverMcpOAuthBody: t.Object({
    mcp_server_url: t.String({
      description: 'URL of the MCP server to discover OAuth metadata from',
    }),
  }),
  discoverMcpOAuthResponse200: t.Object({
    scopes_supported: t.Optional(t.Array(t.String())),
    authorization_endpoint: t.Optional(t.String()),
    token_endpoint: t.Optional(t.String()),
    registration_endpoint: t.Optional(t.String()),
    supports_dynamic_registration: t.Optional(t.Boolean()),
  }),
  startMcpOAuthPopupQuery: t.Object({ mcp_server_url: t.String(), scopes: t.Optional(t.String()) }),
  mcpOAuthCallbackQuery: t.Object({ code: t.String(), state: t.String() }),
} as const

export type McpModel = { [k in keyof typeof McpModel]: UnwrapSchema<(typeof McpModel)[k]> }

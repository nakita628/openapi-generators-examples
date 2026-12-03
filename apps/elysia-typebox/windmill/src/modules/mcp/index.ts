import { Elysia, t } from 'elysia'
import { EndpointToolSchema } from '../../components/schemas'
import { McpModel } from './model'

export const mcp = new Elysia()
  .model({ EndpointTool: EndpointToolSchema })
  .get('/mcp/w/:workspace/list_tools', ({ params }) => { throw new Error('Not implemented') }, {
    params: McpModel.listMcpToolsParams,
    response: { 200: McpModel.listMcpToolsResponse200 },
    detail: { tags: ['mcp'], summary: 'list available MCP tools', operationId: 'listMcpTools' },
  })
  .get('/mcp/gateway/oauth/server/client/:client_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: McpModel.getMcpOAuthServerClientParams,
    response: { 200: McpModel.getMcpOAuthServerClientResponse200 },
    detail: {
      tags: ['mcp_oauth'],
      summary: "get an MCP client registered with Windmill's OAuth server",
      description:
        'The name and redirect URIs a client registered itself with, for the consent page to\nshow from the server rather than from the authorization URL.\n',
      operationId: 'getMcpOAuthServerClient',
    },
  })
  .post('/mcp/oauth/discover', ({ body }) => { throw new Error('Not implemented') }, {
    body: McpModel.discoverMcpOAuthBody,
    response: { 200: McpModel.discoverMcpOAuthResponse200 },
    detail: {
      tags: ['mcp_oauth'],
      summary: 'discover MCP server OAuth metadata',
      operationId: 'discoverMcpOAuth',
    },
  })
  .get('/mcp/oauth/start', ({ query }) => { throw new Error('Not implemented') }, {
    query: McpModel.startMcpOAuthPopupQuery,
    response: { 302: t.Void() },
    detail: {
      tags: ['mcp_oauth'],
      summary: 'start MCP OAuth popup flow',
      description:
        'Opens in a popup, discovers OAuth metadata, registers client, and redirects to OAuth provider',
      operationId: 'startMcpOAuthPopup',
    },
  })
  .get('/mcp/oauth/callback', ({ query }) => { throw new Error('Not implemented') }, {
    query: McpModel.mcpOAuthCallbackQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['mcp_oauth'],
      summary: 'MCP OAuth callback',
      description:
        'Handles OAuth callback, exchanges code for tokens, returns HTML that posts message to opener',
      operationId: 'mcpOAuthCallback',
    },
  })

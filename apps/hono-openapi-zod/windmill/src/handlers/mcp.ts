import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EndpointToolSchema } from '../components'

export const mcpHandler = new Hono()
  .get(
    '/mcp/w/:workspace/list_tools',
    describeRoute({
      summary: 'list available MCP tools',
      operationId: 'listMcpTools',
      tags: ['mcp'],
      responses: {
        '200': {
          description: 'list of MCP tools available for the workspace',
          content: { 'application/json': { schema: resolver(z.array(EndpointToolSchema)) } },
        },
      },
    }),
    validator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/gateway/oauth/server/client/:client_id',
    describeRoute({
      summary: "get an MCP client registered with Windmill's OAuth server",
      description:
        'The name and redirect URIs a client registered itself with, for the consent page to\nshow from the server rather than from the authorization URL.\n',
      operationId: 'getMcpOAuthServerClient',
      tags: ['mcp_oauth'],
      responses: {
        '200': {
          description: 'the registered client',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  client_id: z.string(),
                  client_name: z
                    .string()
                    .meta({
                      description: 'The name the client chose when it registered, unverified.',
                    }),
                  redirect_uris: z.array(z.string()),
                  created_at: z.iso.datetime({ offset: true }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mcp/oauth/discover',
    describeRoute({
      summary: 'discover MCP server OAuth metadata',
      operationId: 'discoverMcpOAuth',
      tags: ['mcp_oauth'],
      responses: {
        '200': {
          description: 'OAuth metadata from MCP server',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  scopes_supported: z.array(z.string()).exactOptional(),
                  authorization_endpoint: z.string().exactOptional(),
                  token_endpoint: z.string().exactOptional(),
                  registration_endpoint: z.string().exactOptional(),
                  supports_dynamic_registration: z.boolean().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'start MCP OAuth popup flow',
      description:
        'Opens in a popup, discovers OAuth metadata, registers client, and redirects to OAuth provider',
      operationId: 'startMcpOAuthPopup',
      tags: ['mcp_oauth'],
      responses: { '302': { description: 'Redirect to OAuth provider authorization URL' } },
    }),
    validator(
      'query',
      z.object({ mcp_server_url: z.string(), scopes: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mcp/oauth/callback',
    describeRoute({
      security: [],
      summary: 'MCP OAuth callback',
      description:
        'Handles OAuth callback, exchanges code for tokens, returns HTML that posts message to opener',
      operationId: 'mcpOAuthCallback',
      tags: ['mcp_oauth'],
      responses: {
        '200': {
          description: 'HTML page with JavaScript that posts tokens to opener window and closes',
          content: { 'text/html': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('query', z.object({ code: z.string(), state: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

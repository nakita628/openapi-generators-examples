import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(EndpointToolSchema)) } },
        },
      },
    }),
    validator('param', v.object({ workspace: v.string() })),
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
                v.object({
                  client_id: v.string(),
                  client_name: v.pipe(
                    v.string(),
                    v.description('The name the client chose when it registered, unverified.'),
                  ),
                  redirect_uris: v.array(v.string()),
                  created_at: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ client_id: v.string() })),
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
                v.partial(
                  v.object({
                    scopes_supported: v.array(v.string()),
                    authorization_endpoint: v.string(),
                    token_endpoint: v.string(),
                    registration_endpoint: v.string(),
                    supports_dynamic_registration: v.boolean(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'start MCP OAuth popup flow',
      description:
        'Opens in a popup, discovers OAuth metadata, registers client, and redirects to OAuth provider',
      operationId: 'startMcpOAuthPopup',
      tags: ['mcp_oauth'],
      responses: { '302': { description: 'Redirect to OAuth provider authorization URL' } },
    }),
    validator('query', v.object({ mcp_server_url: v.string(), scopes: v.optional(v.string()) })),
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
          content: { 'text/html': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator('query', v.object({ code: v.string(), state: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

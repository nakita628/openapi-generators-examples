import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type(EndpointToolSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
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
                type({
                  client_id: 'string',
                  client_name: type('string').describe(
                    'The name the client chose when it registered, unverified.',
                  ),
                  redirect_uris: 'string[]',
                  created_at: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ client_id: 'string' })),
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
                type({
                  'scopes_supported?': 'string[]',
                  'authorization_endpoint?': 'string',
                  'token_endpoint?': 'string',
                  'registration_endpoint?': 'string',
                  'supports_dynamic_registration?': 'boolean',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'start MCP OAuth popup flow',
      description:
        'Opens in a popup, discovers OAuth metadata, registers client, and redirects to OAuth provider',
      operationId: 'startMcpOAuthPopup',
      tags: ['mcp_oauth'],
      responses: { '302': { description: 'Redirect to OAuth provider authorization URL' } },
    }),
    validator('query', type({ mcp_server_url: 'string', 'scopes?': 'string' })),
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
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('query', type({ code: 'string', state: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EndpointToolSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EndpointToolSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    client_id: Type.String(),
                    client_name: Type.String({
                      description: 'The name the client chose when it registered, unverified.',
                    }),
                    redirect_uris: Type.Array(Type.String()),
                    created_at: Type.String({ format: 'date-time' }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client_id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    scopes_supported: Type.Optional(Type.Array(Type.String())),
                    authorization_endpoint: Type.Optional(Type.String()),
                    token_endpoint: Type.Optional(Type.String()),
                    registration_endpoint: Type.Optional(Type.String()),
                    supports_dynamic_registration: Type.Optional(Type.Boolean()),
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
      toStandardSchemaV1(
        Type.Object({
          mcp_server_url: Type.String({
            description: 'URL of the MCP server to discover OAuth metadata from',
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({ mcp_server_url: Type.String(), scopes: Type.Optional(Type.String()) }),
      ),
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
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ code: Type.String(), state: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

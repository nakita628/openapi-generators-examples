import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  McpRequestSchema,
  AdapterSchema,
  McpResponseResponse,
  McpBadRequestResponse,
  McpMethodNotAllowedResponse,
} from '../components'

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

export const adaptersHandler = new Hono()
  .get(
    '/adapters',
    describeRoute({
      summary: 'List all MCP servers the user can access',
      responses: {
        '200': {
          description: 'List of adapters',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AdapterSchema))) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adapters',
    describeRoute({
      summary: 'Deploy and register a new MCP server',
      responses: {
        '200': {
          description: 'Adapter created',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdapterSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          imageName: Type.String(),
          imageVersion: Type.String(),
          description: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adapters/:name',
    describeRoute({
      summary: 'Retrieve metadata for a specific adapter',
      responses: {
        '200': {
          description: 'Adapter metadata',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdapterSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/adapters/:name',
    describeRoute({
      summary: 'Update the deployment',
      responses: {
        '200': {
          description: 'Adapter updated',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdapterSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(AdapterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/adapters/:name',
    describeRoute({
      summary: 'Remove the server',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adapters/:name/status',
    describeRoute({
      summary: 'Check the deployment status',
      responses: {
        '200': {
          description: 'Adapter status',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    readyReplicas: Type.Optional(Type.Integer()),
                    updatedReplicas: Type.Optional(Type.Integer()),
                    availableReplicas: Type.Optional(Type.Integer()),
                    image: Type.Optional(Type.String()),
                    replicaStatus: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adapters/:name/logs',
    describeRoute({
      summary: "Access the server's running logs",
      responses: {
        '200': {
          description: 'Log output',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adapters/:name/mcp',
    describeRoute({
      summary: 'Send a stateless MCP request to an adapter',
      description:
        'Requires a MCP 2026-07-28 adapter and client. Independently selects a ready adapter pod after authorizing access. Legacy session headers and session_id query values do not affect routing. Backend errors and request-scoped SSE are preserved; subscriptions/listen is forwarded when implemented by the adapter. GET and DELETE are not supported.',
      responses: {
        '200': McpResponseResponse,
        '400': McpBadRequestResponse,
        '401': { description: 'Authentication required' },
        '403': { description: 'Adapter access denied or supplied Origin not allowed' },
        '404': {
          description: 'Adapter or MCP method not found; backend error bodies are preserved',
        },
        '405': McpMethodNotAllowedResponse,
        '503': { description: 'No ready adapter instances' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'mcp-protocol-version': Type.Literal('2026-07-28'),
          'mcp-method': Type.String(),
          'mcp-name': Type.Optional(Type.String()),
          accept: Type.String({ examples: ['application/json, text/event-stream'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(McpRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

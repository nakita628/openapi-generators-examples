import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  McpRequestSchema,
  AdapterSchema,
  McpResponseResponse,
  McpBadRequestResponse,
  McpMethodNotAllowedResponse,
} from '../components'

export const adaptersHandler = new Hono()
  .get(
    '/adapters',
    describeRoute({
      summary: 'List all MCP servers the user can access',
      responses: {
        '200': {
          description: 'List of adapters',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AdapterSchema))),
            },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AdapterSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          imageName: Schema.String,
          imageVersion: Schema.String,
          description: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AdapterSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/adapters/:name',
    describeRoute({
      summary: 'Update the deployment',
      responses: {
        '200': {
          description: 'Adapter updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AdapterSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AdapterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/adapters/:name',
    describeRoute({
      summary: 'Remove the server',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    readyReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    updatedReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    availableReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    image: Schema.optionalKey(Schema.String),
                    replicaStatus: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adapters/:name/logs',
    describeRoute({
      summary: "Access the server's running logs",
      responses: {
        '200': {
          description: 'Log output',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mcp-protocol-version': Schema.Literal('2026-07-28'),
          'mcp-method': Schema.String,
          'mcp-name': Schema.optionalKey(Schema.String),
          accept: Schema.String.annotate({
            jsonSchemaExamples: ['application/json, text/event-stream'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(McpRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(AdapterSchema)) } },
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
          content: { 'application/json': { schema: resolver(AdapterSchema) } },
        },
      },
    }),
    validator(
      'json',
      v.object({
        name: v.string(),
        imageName: v.string(),
        imageVersion: v.string(),
        description: v.optional(v.string()),
      }),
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
          content: { 'application/json': { schema: resolver(AdapterSchema) } },
        },
      },
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/adapters/:name',
    describeRoute({
      summary: 'Update the deployment',
      responses: {
        '200': {
          description: 'Adapter updated',
          content: { 'application/json': { schema: resolver(AdapterSchema) } },
        },
      },
    }),
    validator('param', v.object({ name: v.string() })),
    validator('json', AdapterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/adapters/:name',
    describeRoute({
      summary: 'Remove the server',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ name: v.string() })),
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
                v.partial(
                  v.object({
                    readyReplicas: v.pipe(v.number(), v.integer()),
                    updatedReplicas: v.pipe(v.number(), v.integer()),
                    availableReplicas: v.pipe(v.number(), v.integer()),
                    image: v.string(),
                    replicaStatus: v.string(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adapters/:name/logs',
    describeRoute({
      summary: "Access the server's running logs",
      responses: {
        '200': {
          description: 'Log output',
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator('param', v.object({ name: v.string() })),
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
    validator('param', v.object({ name: v.string() })),
    validator(
      'header',
      v.object({
        'mcp-protocol-version': v.literal('2026-07-28'),
        'mcp-method': v.string(),
        'mcp-name': v.optional(v.string()),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json, text/event-stream'] }),
        ),
      }),
    ),
    validator('json', McpRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

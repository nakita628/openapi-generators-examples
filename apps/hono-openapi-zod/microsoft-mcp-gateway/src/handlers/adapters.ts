import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(AdapterSchema)) } },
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
      z.object({
        name: z.string(),
        imageName: z.string(),
        imageVersion: z.string(),
        description: z.string().exactOptional(),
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
    validator('param', z.object({ name: z.string() })),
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
    validator('param', z.object({ name: z.string() })),
    validator('json', AdapterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/adapters/:name',
    describeRoute({
      summary: 'Remove the server',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', z.object({ name: z.string() })),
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
                z.object({
                  readyReplicas: z.int().exactOptional(),
                  updatedReplicas: z.int().exactOptional(),
                  availableReplicas: z.int().exactOptional(),
                  image: z.string().exactOptional(),
                  replicaStatus: z.string().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adapters/:name/logs',
    describeRoute({
      summary: "Access the server's running logs",
      responses: {
        '200': {
          description: 'Log output',
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
    validator('param', z.object({ name: z.string() })),
    validator(
      'header',
      z.object({
        'mcp-protocol-version': z.literal('2026-07-28'),
        'mcp-method': z.string(),
        'mcp-name': z.string().exactOptional(),
        accept: z.string().meta({ examples: ['application/json, text/event-stream'] }),
      }),
    ),
    validator('json', McpRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

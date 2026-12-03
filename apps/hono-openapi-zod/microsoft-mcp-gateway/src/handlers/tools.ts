import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ToolDataSchema, ToolResourceSchema } from '../components'

export const toolsHandler = new Hono()
  .get(
    '/tools',
    describeRoute({
      summary: 'List all registered tools the user can access',
      responses: {
        '200': {
          description: 'List of tools',
          content: { 'application/json': { schema: resolver(z.array(ToolResourceSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools',
    describeRoute({
      summary: 'Register and deploy a new tool with MCP tool definition',
      description:
        'Creates a tool deployment that includes tool definition metadata for routing by the tool gateway router',
      responses: {
        '201': {
          description: 'Tool created',
          content: { 'application/json': { schema: resolver(ToolResourceSchema) } },
        },
        '400': { description: 'Bad request' },
      },
    }),
    validator('json', ToolDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:name',
    describeRoute({
      summary: 'Retrieve metadata for a specific tool',
      responses: {
        '200': {
          description: 'Tool metadata',
          content: { 'application/json': { schema: resolver(ToolResourceSchema) } },
        },
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/:name',
    describeRoute({
      summary: 'Update a tool deployment',
      responses: {
        '200': {
          description: 'Tool updated',
          content: { 'application/json': { schema: resolver(ToolResourceSchema) } },
        },
        '400': { description: 'Bad request' },
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator('json', ToolDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tools/:name',
    describeRoute({
      summary: 'Remove a registered tool',
      responses: { '204': { description: 'Tool deleted' }, '400': { description: 'Bad request' } },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:name/status',
    describeRoute({
      summary: 'Check the deployment status of a tool',
      responses: {
        '200': {
          description: 'Tool deployment status',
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
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:name/logs',
    describeRoute({
      summary: "Access the tool server's running logs",
      responses: {
        '200': {
          description: 'Log output',
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        instance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

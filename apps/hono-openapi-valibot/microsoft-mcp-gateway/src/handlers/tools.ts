import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ToolDataSchema, ToolResourceSchema } from '../components'

export const toolsHandler = new Hono()
  .get(
    '/tools',
    describeRoute({
      summary: 'List all registered tools the user can access',
      responses: {
        '200': {
          description: 'List of tools',
          content: { 'application/json': { schema: resolver(v.array(ToolResourceSchema)) } },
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
    validator('param', v.object({ name: v.string() })),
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
    validator('param', v.object({ name: v.string() })),
    validator('json', ToolDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tools/:name',
    describeRoute({
      summary: 'Remove a registered tool',
      responses: { '204': { description: 'Tool deleted' }, '400': { description: 'Bad request' } },
    }),
    validator('param', v.object({ name: v.string() })),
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
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:name/logs',
    describeRoute({
      summary: "Access the tool server's running logs",
      responses: {
        '200': {
          description: 'Log output',
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        instance: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

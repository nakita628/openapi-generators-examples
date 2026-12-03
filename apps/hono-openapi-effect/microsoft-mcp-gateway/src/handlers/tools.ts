import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ToolDataSchema, ToolResourceSchema } from '../components'

export const toolsHandler = new Hono()
  .get(
    '/tools',
    describeRoute({
      summary: 'List all registered tools the user can access',
      responses: {
        '200': {
          description: 'List of tools',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ToolResourceSchema))),
            },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ToolResourceSchema)) },
          },
        },
        '400': { description: 'Bad request' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ToolDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:name',
    describeRoute({
      summary: 'Retrieve metadata for a specific tool',
      responses: {
        '200': {
          description: 'Tool metadata',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ToolResourceSchema)) },
          },
        },
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/:name',
    describeRoute({
      summary: 'Update a tool deployment',
      responses: {
        '200': {
          description: 'Tool updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ToolResourceSchema)) },
          },
        },
        '400': { description: 'Bad request' },
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ToolDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tools/:name',
    describeRoute({
      summary: 'Remove a registered tool',
      responses: { '204': { description: 'Tool deleted' }, '400': { description: 'Bad request' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:name/logs',
    describeRoute({
      summary: "Access the tool server's running logs",
      responses: {
        '200': {
          description: 'Log output',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instance: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

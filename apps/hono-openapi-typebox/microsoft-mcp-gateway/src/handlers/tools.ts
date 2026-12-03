import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ToolDataSchema, ToolResourceSchema } from '../components'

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
              schema: resolver(toStandardSchemaV1(Type.Array(ToolResourceSchema))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ToolResourceSchema)) },
          },
        },
        '400': { description: 'Bad request' },
      },
    }),
    validator('json', toStandardSchemaV1(ToolDataSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ToolResourceSchema)) },
          },
        },
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ToolResourceSchema)) },
          },
        },
        '400': { description: 'Bad request' },
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(ToolDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tools/:name',
    describeRoute({
      summary: 'Remove a registered tool',
      responses: { '204': { description: 'Tool deleted' }, '400': { description: 'Bad request' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:name/logs',
    describeRoute({
      summary: "Access the tool server's running logs",
      responses: {
        '200': {
          description: 'Log output',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': { description: 'Tool not found' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          instance: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

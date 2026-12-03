import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EdgestacksEdgeStackFromGitRepositoryPayloadSchema,
  EdgestacksEdgeStackFromStringPayloadSchema,
  EdgestacksStackFileResponseSchema,
  EdgestacksUpdateEdgeStackPayloadSchema,
  EdgestacksUpdateStatusPayloadSchema,
  PortainerEdgeStackSchema,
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

export const edgeStacksHandler = new Hono()
  .get(
    '/edge_stacks',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PortainerEdgeStackSchema))),
            },
          },
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Fetches the list of EdgeStacks',
      tags: ['edge_stacks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          summarizeStatuses: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge_stacks/:id',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackInspect',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerEdgeStackSchema)) },
          },
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspect an EdgeStack',
      tags: ['edge_stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/edge_stacks/:id',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackUpdate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerEdgeStackSchema)) },
          },
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update an EdgeStack',
      tags: ['edge_stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EdgestacksUpdateEdgeStackPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge_stacks/:id',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackDelete',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Delete an EdgeStack',
      tags: ['edge_stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge_stacks/:id/file',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackFile',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EdgestacksStackFileResponseSchema)),
            },
          },
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Fetches the stack file for an EdgeStack',
      tags: ['edge_stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/edge_stacks/:id/status',
    describeRoute({
      description: 'Authorized only if the request is done by an Edge Environment(Endpoint)',
      operationId: 'EdgeStackStatusUpdate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerEdgeStackSchema)) },
          },
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Update an EdgeStack status',
      tags: ['edge_stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EdgestacksUpdateStatusPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_stacks/create/file',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackCreateFile',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerEdgeStackSchema)) },
          },
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal server error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create an EdgeStack from file',
      tags: ['edge_stacks'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ dryrun: Type.Optional(Type.String()) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            description:
              'Name of the stack. it must only consist of lowercase alphanumeric characters, hyphens, or underscores as well as start with a letter or number',
          }),
          file: Type.String({ description: 'Content of the Stack file' }),
          EdgeGroups: Type.String({ description: 'JSON stringified array of Edge Groups ids' }),
          DeploymentType: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Registries: Type.Optional(
            Type.String({
              description: 'JSON stringified array of Registry ids to use for this stack',
            }),
          ),
          UseManifestNamespaces: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          PrePullImage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          RetryDeploy: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_stacks/create/repository',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackCreateRepository',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerEdgeStackSchema)) },
          },
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal server error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create an EdgeStack from a git repository',
      tags: ['edge_stacks'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ dryrun: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(EdgestacksEdgeStackFromGitRepositoryPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_stacks/create/string',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackCreateString',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerEdgeStackSchema)) },
          },
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal server error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create an EdgeStack from a text',
      tags: ['edge_stacks'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ dryrun: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(EdgestacksEdgeStackFromStringPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  EdgestacksEdgeStackFromGitRepositoryPayloadSchema,
  EdgestacksEdgeStackFromStringPayloadSchema,
  EdgestacksStackFileResponseSchema,
  EdgestacksUpdateEdgeStackPayloadSchema,
  EdgestacksUpdateStatusPayloadSchema,
  PortainerEdgeStackSchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortainerEdgeStackSchema))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeStatuses: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerEdgeStackSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerEdgeStackSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EdgestacksUpdateEdgeStackPayloadSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
              schema: resolver(Schema.toStandardSchemaV1(EdgestacksStackFileResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerEdgeStackSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EdgestacksUpdateStatusPayloadSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerEdgeStackSchema)),
            },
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ dryrun: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.annotate({
            description:
              'Name of the stack. it must only consist of lowercase alphanumeric characters, hyphens, or underscores as well as start with a letter or number',
          }),
          file: Schema.instanceOf(File).annotate({ description: 'Content of the Stack file' }),
          EdgeGroups: Schema.String.annotate({
            description: 'JSON stringified array of Edge Groups ids',
          }),
          DeploymentType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ description: "deploy type 0 - 'compose', 1 - 'kubernetes'" }),
          Registries: Schema.optionalKey(
            Schema.String.annotate({
              description: 'JSON stringified array of Registry ids to use for this stack',
            }),
          ),
          UseManifestNamespaces: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "Uses the manifest's namespaces instead of the default one, relevant only for kube environments",
              }),
          ),
          PrePullImage: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Pre Pull image' }),
          ),
          RetryDeploy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Retry deploy' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerEdgeStackSchema)),
            },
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ dryrun: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(EdgestacksEdgeStackFromGitRepositoryPayloadSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerEdgeStackSchema)),
            },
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ dryrun: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(EdgestacksEdgeStackFromStringPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )

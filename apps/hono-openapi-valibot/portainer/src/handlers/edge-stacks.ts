import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(PortainerEdgeStackSchema)) } },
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
      v.partial(
        v.object({
          summarizeStatuses: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
          content: { 'application/json': { schema: resolver(PortainerEdgeStackSchema) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(PortainerEdgeStackSchema) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', EdgestacksUpdateEdgeStackPayloadSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(EdgestacksStackFileResponseSchema) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(PortainerEdgeStackSchema) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', EdgestacksUpdateStatusPayloadSchema),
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
          content: { 'application/json': { schema: resolver(PortainerEdgeStackSchema) } },
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal server error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create an EdgeStack from file',
      tags: ['edge_stacks'],
    }),
    validator('query', v.partial(v.object({ dryrun: v.string() }))),
    validator(
      'form',
      v.object({
        Name: v.pipe(
          v.string(),
          v.description(
            'Name of the stack. it must only consist of lowercase alphanumeric characters, hyphens, or underscores as well as start with a letter or number',
          ),
        ),
        file: v.pipe(v.file(), v.description('Content of the Stack file')),
        EdgeGroups: v.pipe(v.string(), v.description('JSON stringified array of Edge Groups ids')),
        DeploymentType: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description("deploy type 0 - 'compose', 1 - 'kubernetes'"),
        ),
        Registries: v.optional(
          v.pipe(
            v.string(),
            v.description('JSON stringified array of Registry ids to use for this stack'),
          ),
        ),
        UseManifestNamespaces: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Uses the manifest's namespaces instead of the default one, relevant only for kube environments",
            ),
          ),
        ),
        PrePullImage: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Pre Pull image'),
          ),
        ),
        RetryDeploy: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Retry deploy'),
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(PortainerEdgeStackSchema) } },
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal server error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create an EdgeStack from a git repository',
      tags: ['edge_stacks'],
    }),
    validator('query', v.partial(v.object({ dryrun: v.string() }))),
    validator('json', EdgestacksEdgeStackFromGitRepositoryPayloadSchema),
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
          content: { 'application/json': { schema: resolver(PortainerEdgeStackSchema) } },
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal server error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create an EdgeStack from a text',
      tags: ['edge_stacks'],
    }),
    validator('query', v.partial(v.object({ dryrun: v.string() }))),
    validator('json', EdgestacksEdgeStackFromStringPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )

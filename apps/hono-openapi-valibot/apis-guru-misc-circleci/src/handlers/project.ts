import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ArtifactsSchema,
  BuildSchema,
  BuildDetailSchema,
  BuildParametersSchema,
  BuildSummarySchema,
  BuildsSchema,
  KeysSchema,
  ParallelSchema,
  RevisionSchema,
  TagSchema,
  TestsSchema,
  EnvvarResponse,
  EnvvarsResponse,
  KeyResponse,
} from '../components'

export const projectHandler = new Hono()
  .get(
    '/project/:username/:project',
    describeRoute({
      description: 'Build summary for each of the last 30 builds for a single git repo.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildsSchema) } },
          description: 'Build summary for each of the last 30 builds',
        },
      },
    }),
    validator('param', v.object({ username: v.string(), project: v.string() })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        offset: v.pipe(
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
        filter: v.optional(v.picklist(['completed', 'successful', 'failed', 'running'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project',
    describeRoute({
      description: 'Triggers a new build, returns a summary of the build.\n',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BuildSummarySchema) } },
          description: 'returns a summary of the build',
        },
      },
    }),
    validator('param', v.object({ username: v.string(), project: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          build_parameters: BuildParametersSchema,
          parallel: ParallelSchema,
          revision: RevisionSchema,
          tag: TagSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/build-cache',
    describeRoute({
      description: 'Clears the cache for a project.\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ status: v.string() }))) },
          },
          description: 'status message',
        },
      },
    }),
    validator('param', v.object({ username: v.string(), project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/checkout-key',
    describeRoute({
      description: 'Lists checkout keys.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KeysSchema) } },
          description: 'checkout keys',
        },
      },
    }),
    validator('param', v.object({ username: v.string(), project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/checkout-key',
    describeRoute({
      description: 'Creates a new checkout key.\nOnly usable with a user API token.\n',
      responses: { '200': KeyResponse },
    }),
    validator('param', v.object({ username: v.string(), project: v.string() })),
    validator('json', v.picklist(['deploy-key', 'github-user-key'])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/checkout-key/:fingerprint',
    describeRoute({ description: 'Get a checkout key.\n', responses: { '200': KeyResponse } }),
    validator(
      'param',
      v.object({ username: v.string(), project: v.string(), fingerprint: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/checkout-key/:fingerprint',
    describeRoute({
      description: 'Delete a checkout key.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ message: v.literal('OK') }))),
            },
          },
          description: 'status message',
        },
      },
    }),
    validator(
      'param',
      v.object({ username: v.string(), project: v.string(), fingerprint: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar',
    describeRoute({
      description: 'Lists the environment variables for :project\n',
      responses: { '200': EnvvarsResponse },
    }),
    validator('param', v.object({ username: v.string(), project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/envvar',
    describeRoute({
      description: 'Creates a new environment variable\n',
      responses: { '200': EnvvarResponse },
    }),
    validator('param', v.object({ username: v.string(), project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar/:name',
    describeRoute({
      description: 'Gets the hidden value of environment variable :name\n',
      responses: { '200': EnvvarResponse },
    }),
    validator('param', v.object({ username: v.string(), project: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/envvar/:name',
    describeRoute({
      description: "Deletes the environment variable named ':name'\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ message: v.literal('OK') }))),
            },
          },
          description: "Deletes the environment variable named ':name'\n",
        },
      },
    }),
    validator('param', v.object({ username: v.string(), project: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/ssh-key',
    describeRoute({
      description:
        'Create an ssh key used to access external systems that require SSH key-based authentication\n',
      responses: {
        default: {
          content: {
            'application/json': {
              examples: { response: { value: { message: 'a private key is required' } } },
              schema: resolver(v.partial(v.object({ message: v.string() }))),
            },
          },
          description: 'no response expected',
        },
      },
    }),
    validator('param', v.object({ username: v.string(), project: v.string() })),
    validator('header', v.object({ 'content-type': v.literal('application/json') })),
    validator('json', v.partial(v.object({ hostname: v.string(), private_key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/tree/:branch',
    describeRoute({
      description:
        'Triggers a new build, returns a summary of the build.\nOptional build parameters can be set using an experimental API.\n\nNote: For more about build parameters, read about [using parameterized builds](https://circleci.com/docs/parameterized-builds/)\n',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BuildSchema) } },
          description: 'returns a summary of the build',
          headers: { Location: { schema: { format: 'uri', type: 'string' } } },
        },
      },
    }),
    validator('param', v.object({ username: v.string(), project: v.string(), branch: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          build_parameters: BuildParametersSchema,
          parallel: ParallelSchema,
          revision: RevisionSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/:build_num',
    describeRoute({
      description:
        "Full details for a single build. The response includes all of the fields from the build summary.\nThis is also the payload for the [notification webhooks](/docs/configuration/#notify), in which case this object is the value to a key named 'payload'.\n",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildDetailSchema) } },
          description: 'Full details for a single build',
        },
      },
    }),
    validator(
      'param',
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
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
    '/project/:username/:project/:build_num/artifacts',
    describeRoute({
      description: 'List the artifacts produced by a given build.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ArtifactsSchema) } },
          description: 'List the artifacts produced by a given build',
        },
      },
    }),
    validator(
      'param',
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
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
  .post(
    '/project/:username/:project/:build_num/cancel',
    describeRoute({
      description: 'Cancels the build, returns a summary of the build.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildSchema) } },
          description: 'returns a summary of the build',
        },
      },
    }),
    validator(
      'param',
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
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
  .post(
    '/project/:username/:project/:build_num/retry',
    describeRoute({
      description: 'Retries the build, returns a summary of the new build.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildSchema) } },
          description: 'returns a summary of the new build',
        },
      },
    }),
    validator(
      'param',
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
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
    '/project/:username/:project/:build_num/tests',
    describeRoute({
      description:
        'Provides test metadata for a build\nNote: [Learn how to set up your builds to collect test metadata](https://circleci.com/docs/test-metadata/)\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TestsSchema) } },
          description: 'test metadata for a build\n',
        },
      },
    }),
    validator(
      'param',
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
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

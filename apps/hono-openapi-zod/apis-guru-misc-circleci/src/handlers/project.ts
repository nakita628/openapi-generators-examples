import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ username: z.string(), project: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(30)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        filter: z.enum(['completed', 'successful', 'failed', 'running']).exactOptional(),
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
    validator('param', z.object({ username: z.string(), project: z.string() })),
    validator(
      'json',
      z.object({
        build_parameters: BuildParametersSchema.exactOptional(),
        parallel: ParallelSchema.exactOptional(),
        revision: RevisionSchema.exactOptional(),
        tag: TagSchema.exactOptional(),
      }),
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
            'application/json': {
              schema: resolver(z.object({ status: z.string().exactOptional() })),
            },
          },
          description: 'status message',
        },
      },
    }),
    validator('param', z.object({ username: z.string(), project: z.string() })),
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
    validator('param', z.object({ username: z.string(), project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/checkout-key',
    describeRoute({
      description: 'Creates a new checkout key.\nOnly usable with a user API token.\n',
      responses: { '200': KeyResponse },
    }),
    validator('param', z.object({ username: z.string(), project: z.string() })),
    validator('json', z.enum(['deploy-key', 'github-user-key'])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/checkout-key/:fingerprint',
    describeRoute({ description: 'Get a checkout key.\n', responses: { '200': KeyResponse } }),
    validator(
      'param',
      z.object({ username: z.string(), project: z.string(), fingerprint: z.string() }),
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
              schema: resolver(z.object({ message: z.literal('OK').exactOptional() })),
            },
          },
          description: 'status message',
        },
      },
    }),
    validator(
      'param',
      z.object({ username: z.string(), project: z.string(), fingerprint: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar',
    describeRoute({
      description: 'Lists the environment variables for :project\n',
      responses: { '200': EnvvarsResponse },
    }),
    validator('param', z.object({ username: z.string(), project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/envvar',
    describeRoute({
      description: 'Creates a new environment variable\n',
      responses: { '200': EnvvarResponse },
    }),
    validator('param', z.object({ username: z.string(), project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar/:name',
    describeRoute({
      description: 'Gets the hidden value of environment variable :name\n',
      responses: { '200': EnvvarResponse },
    }),
    validator('param', z.object({ username: z.string(), project: z.string(), name: z.string() })),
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
              schema: resolver(z.object({ message: z.literal('OK').exactOptional() })),
            },
          },
          description: "Deletes the environment variable named ':name'\n",
        },
      },
    }),
    validator('param', z.object({ username: z.string(), project: z.string(), name: z.string() })),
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
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'no response expected',
        },
      },
    }),
    validator('param', z.object({ username: z.string(), project: z.string() })),
    validator('header', z.object({ 'content-type': z.literal('application/json') })),
    validator(
      'json',
      z.object({ hostname: z.string().exactOptional(), private_key: z.string().exactOptional() }),
    ),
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
    validator('param', z.object({ username: z.string(), project: z.string(), branch: z.string() })),
    validator(
      'json',
      z.object({
        build_parameters: BuildParametersSchema.exactOptional(),
        parallel: ParallelSchema.exactOptional(),
        revision: RevisionSchema.exactOptional(),
      }),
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
      z.object({
        username: z.string(),
        project: z.string(),
        build_num: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        username: z.string(),
        project: z.string(),
        build_num: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        username: z.string(),
        project: z.string(),
        build_num: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        username: z.string(),
        project: z.string(),
        build_num: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        username: z.string(),
        project: z.string(),
        build_num: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const projectHandler = new Hono()
  .get(
    '/project/:username/:project',
    describeRoute({
      description: 'Build summary for each of the last 30 builds for a single git repo.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BuildsSchema)) } },
          description: 'Build summary for each of the last 30 builds',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), project: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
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
          filter: Type.Optional(
            Type.Union([
              Type.Literal('completed'),
              Type.Literal('successful'),
              Type.Literal('failed'),
              Type.Literal('running'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project',
    describeRoute({
      description: 'Triggers a new build, returns a summary of the build.\n',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildSummarySchema)) },
          },
          description: 'returns a summary of the build',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), project: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          build_parameters: Type.Optional(BuildParametersSchema),
          parallel: Type.Optional(ParallelSchema),
          revision: Type.Optional(RevisionSchema),
          tag: Type.Optional(TagSchema),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ status: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'status message',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), project: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/checkout-key',
    describeRoute({
      description: 'Lists checkout keys.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(KeysSchema)) } },
          description: 'checkout keys',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), project: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/checkout-key',
    describeRoute({
      description: 'Creates a new checkout key.\nOnly usable with a user API token.\n',
      responses: { '200': KeyResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), project: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Literal('deploy-key'), Type.Literal('github-user-key')])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/checkout-key/:fingerprint',
    describeRoute({ description: 'Get a checkout key.\n', responses: { '200': KeyResponse } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project: Type.String(),
          fingerprint: Type.String(),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.Literal('OK')) })),
              ),
            },
          },
          description: 'status message',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project: Type.String(),
          fingerprint: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar',
    describeRoute({
      description: 'Lists the environment variables for :project\n',
      responses: { '200': EnvvarsResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), project: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/envvar',
    describeRoute({
      description: 'Creates a new environment variable\n',
      responses: { '200': EnvvarResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), project: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar/:name',
    describeRoute({
      description: 'Gets the hidden value of environment variable :name\n',
      responses: { '200': EnvvarResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ username: Type.String(), project: Type.String(), name: Type.String() }),
      ),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.Literal('OK')) })),
              ),
            },
          },
          description: "Deletes the environment variable named ':name'\n",
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ username: Type.String(), project: Type.String(), name: Type.String() }),
      ),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'no response expected',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), project: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'content-type': Type.Literal('application/json') })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          hostname: Type.Optional(Type.String()),
          private_key: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BuildSchema)) } },
          description: 'returns a summary of the build',
          headers: { Location: { schema: { format: 'uri', type: 'string' } } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ username: Type.String(), project: Type.String(), branch: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          build_parameters: Type.Optional(BuildParametersSchema),
          parallel: Type.Optional(ParallelSchema),
          revision: Type.Optional(RevisionSchema),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildDetailSchema)) },
          },
          description: 'Full details for a single build',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project: Type.String(),
          build_num: Codec(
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
    '/project/:username/:project/:build_num/artifacts',
    describeRoute({
      description: 'List the artifacts produced by a given build.\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ArtifactsSchema)) },
          },
          description: 'List the artifacts produced by a given build',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project: Type.String(),
          build_num: Codec(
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
  .post(
    '/project/:username/:project/:build_num/cancel',
    describeRoute({
      description: 'Cancels the build, returns a summary of the build.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BuildSchema)) } },
          description: 'returns a summary of the build',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project: Type.String(),
          build_num: Codec(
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
  .post(
    '/project/:username/:project/:build_num/retry',
    describeRoute({
      description: 'Retries the build, returns a summary of the new build.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BuildSchema)) } },
          description: 'returns a summary of the new build',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project: Type.String(),
          build_num: Codec(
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
    '/project/:username/:project/:build_num/tests',
    describeRoute({
      description:
        'Provides test metadata for a build\nNote: [Learn how to set up your builds to collect test metadata](https://circleci.com/docs/test-metadata/)\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TestsSchema)) } },
          description: 'test metadata for a build\n',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project: Type.String(),
          build_num: Codec(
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

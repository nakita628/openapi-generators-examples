import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConfigsSchema,
  ScriptLangSchema,
  ConfigSchema,
  AutoscalingEventSchema,
  AutoscalingDiagnosticsSchema,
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

export const configsHandler = new Hono()
  .get(
    '/configs/list_worker_groups',
    describeRoute({
      summary: 'list worker groups',
      operationId: 'listWorkerGroups',
      tags: ['config'],
      responses: {
        '200': {
          description: 'a list of worker group configs',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(Type.Object({ name: Type.String(), config: Type.Any() })),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/configs/get/:name',
    describeRoute({
      summary: 'get config',
      operationId: 'get config',
      tags: ['config'],
      responses: {
        '200': {
          description: 'a config',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ConfigsSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/update/:name',
    describeRoute({
      summary: 'Update config',
      operationId: 'updateConfig',
      tags: ['config'],
      responses: {
        '200': {
          description: 'Update a worker group',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Any())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/configs/update/:name',
    describeRoute({
      summary: 'Delete Config',
      operationId: 'deleteConfig',
      tags: ['config'],
      responses: {
        '200': {
          description: 'Delete config',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/configs/list',
    describeRoute({
      summary: 'list configs',
      operationId: 'listConfigs',
      tags: ['config'],
      responses: {
        '200': {
          description: 'list of configs',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ConfigSchema))) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/configs/list_autoscaling_events/:worker_group',
    describeRoute({
      summary: 'List autoscaling events',
      operationId: 'listAutoscalingEvents',
      tags: ['config'],
      responses: {
        '200': {
          description: 'List of autoscaling events',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AutoscalingEventSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ worker_group: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/configs/autoscaling_diagnostics/:worker_group',
    describeRoute({
      summary:
        'Get the recorded autoscaling decisions of a worker group, and whether a recording is running',
      operationId: 'getAutoscalingDiagnostics',
      tags: ['config'],
      responses: {
        '200': {
          description: 'The recording state and the recorded decisions, oldest first',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AutoscalingDiagnosticsSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ worker_group: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_decisions: Type.Optional(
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
    '/configs/autoscaling_recording/:worker_group',
    describeRoute({
      summary: 'Start recording the autoscaling decisions of a worker group for 24 hours, or stop',
      operationId: 'setAutoscalingRecording',
      tags: ['config'],
      responses: {
        '200': {
          description: 'Recording started or stopped',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ worker_group: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ record: Type.Boolean() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/test_autoscaling/:worker_group',
    describeRoute({
      summary:
        'Run an autoscaling integration once for a worker group, without recording an autoscaling event',
      operationId: 'testAutoscaling',
      tags: ['config'],
      responses: {
        '200': {
          description: 'The job queued for a script integration',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ job_id: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ worker_group: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          desired_workers: Type.Integer({ minimum: 0 }),
          integration: Type.Object(
            {
              type: Type.Union([
                Type.Literal('script'),
                Type.Literal('kubernetes'),
                Type.Literal('dryrun'),
              ]),
              path: Type.Optional(Type.String()),
              tag: Type.Optional(Type.String()),
            },
            { description: "The integration to run, as in the worker group's autoscaling config" },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/configs/native_kubernetes_autoscaling_healthcheck',
    describeRoute({
      summary: 'Check Kubernetes autoscaling health for a worker group',
      operationId: 'nativeKubernetesAutoscalingHealthcheck',
      tags: ['config'],
      responses: {
        '200': { description: 'Kubernetes autoscaling is healthy' },
        '400': {
          description: 'Error',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/configs/list_available_python_versions',
    describeRoute({
      summary: 'Get currently available python versions provided by UV.',
      operationId: 'listAvailablePythonVersions',
      tags: ['config'],
      responses: {
        '200': {
          description: 'List of python versions',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/configs/list_all_workspace_dependencies',
    describeRoute({
      summary: 'list all workspace dependencies',
      operationId: 'listAllWorkspaceDependencies',
      tags: ['config'],
      responses: {
        '200': {
          description: 'a list of workspace dependency summaries',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      workspace_id: Type.String(),
                      name: Type.Optional(Type.String()),
                      language: ScriptLangSchema,
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/configs/list_all_dedicated_with_deps',
    describeRoute({
      summary: 'list all dedicated scripts with their dependencies',
      operationId: 'listAllDedicatedWithDeps',
      tags: ['config'],
      responses: {
        '200': {
          description: 'a list of dedicated scripts with workspace dependencies',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      workspace_id: Type.String(),
                      path: Type.String(),
                      language: ScriptLangSchema,
                      workspace_dep_names: Type.Array(Type.String()),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )

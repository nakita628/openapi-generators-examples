import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConfigsSchema,
  ScriptLangSchema,
  ConfigSchema,
  AutoscalingEventSchema,
  AutoscalingDiagnosticsSchema,
} from '../components'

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
              schema: resolver(type(type({ name: 'string', config: 'unknown' })).array()),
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
          content: { 'application/json': { schema: resolver(ConfigsSchema) } },
        },
      },
    }),
    validator('param', type({ name: 'string' })),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ name: 'string' })),
    validator('json', type('unknown')),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ name: 'string' })),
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
          content: { 'application/json': { schema: resolver(type(ConfigSchema).array()) } },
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
            'application/json': { schema: resolver(type(AutoscalingEventSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ worker_group: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/json': { schema: resolver(AutoscalingDiagnosticsSchema) } },
        },
      },
    }),
    validator('param', type({ worker_group: 'string' })),
    validator(
      'query',
      type({
        'include_decisions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ worker_group: 'string' })),
    validator('json', type({ record: 'boolean' })),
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
            'application/json': { schema: resolver(type({ 'job_id?': 'string | null' })) },
          },
        },
      },
    }),
    validator('param', type({ worker_group: 'string' })),
    validator(
      'json',
      type({
        desired_workers: 'number.integer >= 0',
        integration: type({
          type: "'script' | 'kubernetes' | 'dryrun'",
          'path?': 'string',
          'tag?': 'string',
        }).describe("The integration to run, as in the worker group's autoscaling config"),
      }),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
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
          content: { 'application/json': { schema: resolver(type('string[]')) } },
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
                type(
                  type({ workspace_id: 'string', 'name?': 'string', language: ScriptLangSchema }),
                ).array(),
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
                type(
                  type({
                    workspace_id: 'string',
                    path: 'string',
                    language: ScriptLangSchema,
                    workspace_dep_names: 'string[]',
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )

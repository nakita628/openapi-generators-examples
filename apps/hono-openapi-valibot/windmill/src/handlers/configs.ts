import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.array(v.object({ name: v.string(), config: v.any() }))),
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
    validator('param', v.object({ name: v.string() })),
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
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator('param', v.object({ name: v.string() })),
    validator('json', v.any()),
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
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator('param', v.object({ name: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(ConfigSchema)) } },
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
          content: { 'application/json': { schema: resolver(v.array(AutoscalingEventSchema)) } },
        },
      },
    }),
    validator('param', v.object({ worker_group: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(AutoscalingDiagnosticsSchema) } },
        },
      },
    }),
    validator('param', v.object({ worker_group: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          include_decisions: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator('param', v.object({ worker_group: v.string() })),
    validator('json', v.object({ record: v.boolean() })),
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
              schema: resolver(v.partial(v.object({ job_id: v.nullable(v.string()) }))),
            },
          },
        },
      },
    }),
    validator('param', v.object({ worker_group: v.string() })),
    validator(
      'json',
      v.object({
        desired_workers: v.pipe(v.number(), v.integer(), v.minValue(0)),
        integration: v.pipe(
          v.object({
            type: v.picklist(['script', 'kubernetes', 'dryrun']),
            path: v.optional(v.string()),
            tag: v.optional(v.string()),
          }),
          v.description("The integration to run, as in the worker group's autoscaling config"),
        ),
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
          content: { 'text/plain': { schema: resolver(v.string()) } },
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
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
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
                v.array(
                  v.object({
                    workspace_id: v.string(),
                    name: v.optional(v.string()),
                    language: ScriptLangSchema,
                  }),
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
                v.array(
                  v.object({
                    workspace_id: v.string(),
                    path: v.string(),
                    language: ScriptLangSchema,
                    workspace_dep_names: v.array(v.string()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )

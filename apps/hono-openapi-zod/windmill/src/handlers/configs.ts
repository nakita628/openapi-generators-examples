import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.array(z.object({ name: z.string(), config: z.any() }))),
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
    validator('param', z.object({ name: z.string() })),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator('json', z.any()),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(ConfigSchema)) } },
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
          content: { 'application/json': { schema: resolver(z.array(AutoscalingEventSchema)) } },
        },
      },
    }),
    validator('param', z.object({ worker_group: z.string() })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator('param', z.object({ worker_group: z.string() })),
    validator('query', z.object({ include_decisions: z.stringbool().exactOptional() })),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ worker_group: z.string() })),
    validator('json', z.object({ record: z.boolean() })),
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
              schema: resolver(z.object({ job_id: z.string().nullable().exactOptional() })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ worker_group: z.string() })),
    validator(
      'json',
      z.object({
        desired_workers: z.int().min(0),
        integration: z
          .object({
            type: z.enum(['script', 'kubernetes', 'dryrun']),
            path: z.string().exactOptional(),
            tag: z.string().exactOptional(),
          })
          .meta({
            description: "The integration to run, as in the worker group's autoscaling config",
          }),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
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
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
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
                z.array(
                  z.object({
                    workspace_id: z.string(),
                    name: z.string().exactOptional(),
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
                z.array(
                  z.object({
                    workspace_id: z.string(),
                    path: z.string(),
                    language: ScriptLangSchema,
                    workspace_dep_names: z.array(z.string()),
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

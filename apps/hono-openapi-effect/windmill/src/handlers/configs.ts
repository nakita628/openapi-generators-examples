import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Struct({ name: Schema.String, config: Schema.Unknown })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ConfigSchema))),
            },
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AutoscalingEventSchema))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ worker_group: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              schema: resolver(Schema.toStandardSchemaV1(AutoscalingDiagnosticsSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ worker_group: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_decisions: Schema.optionalKey(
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
  .post(
    '/configs/autoscaling_recording/:worker_group',
    describeRoute({
      summary: 'Start recording the autoscaling decisions of a worker group for 24 hours, or stop',
      operationId: 'setAutoscalingRecording',
      tags: ['config'],
      responses: {
        '200': {
          description: 'Recording started or stopped',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ worker_group: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ record: Schema.Boolean }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ job_id: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ worker_group: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          desired_workers: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          integration: Schema.Struct({
            type: Schema.Literals(['script', 'kubernetes', 'dryrun']),
            path: Schema.optionalKey(Schema.String),
            tag: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "The integration to run, as in the worker group's autoscaling config",
          }),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      workspace_id: Schema.String,
                      name: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      workspace_id: Schema.String,
                      path: Schema.String,
                      language: ScriptLangSchema,
                      workspace_dep_names: Schema.Array(Schema.String),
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

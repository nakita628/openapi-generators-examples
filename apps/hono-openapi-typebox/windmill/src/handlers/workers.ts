import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RunnableStatsSchema, WorkerPingSchema } from '../components'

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

export const workersHandler = new Hono()
  .get(
    '/workers/custom_tags',
    describeRoute({
      summary:
        'get all instance custom tags (tags are used to dispatch jobs to different worker groups)',
      operationId: 'getCustomTags',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'list of custom tags',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          show_workspace_restriction: Type.Optional(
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
  .get(
    '/workers/get_default_tags',
    describeRoute({
      summary: 'get all instance default tags',
      operationId: 'geDefaultTags',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'list of default tags',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workers/is_default_tags_per_workspace',
    describeRoute({
      summary: 'is default tags per workspace',
      operationId: 'isDefaultTagsPerWorkspace',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'is the default tags per workspace',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workers/dev_workspace_isolation',
    describeRoute({
      summary: 'get whether the jobs of dev workspaces and forks run on their own worker groups',
      operationId: 'getDevWorkspaceIsolation',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'dev workspace isolation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Boolean({
                      description:
                        'whether new jobs of dev workspaces and forks are queued on suffixed tags',
                    }),
                    suffix: Type.String({
                      description:
                        'the suffix of those tags, which worker groups serving dev workspaces listen with',
                    }),
                    skip_non_dev_forks: Type.Boolean({
                      description:
                        "whether forks of a workspace that is not a dev workspace, nor under one, run on their parent's workers instead",
                    }),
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
    '/workers/list',
    describeRoute({
      summary: 'list workers',
      operationId: 'listWorkers',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'a list of workers',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkerPingSchema))),
            },
          },
        },
      },
    }),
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
          ping_since: Type.Optional(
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
    '/workers/exists_workers_with_tags',
    describeRoute({
      summary: 'exists workers with tags',
      operationId: 'existsWorkersWithTags',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'map of tags to whether at least one worker with the tag exists',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Boolean()))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ tags: Type.String(), workspace: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workers/queue_metrics',
    describeRoute({
      summary: 'get queue metrics',
      operationId: 'getQueueMetrics',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'metrics',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.String(),
                      values: Type.Array(
                        Type.Object({ created_at: Type.String(), value: Type.Number() }),
                      ),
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
    '/workers/runnable_stats',
    describeRoute({
      summary:
        'get resource usage per runnable and worker group over a time window (require devops role)',
      operationId: 'getRunnableStats',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'resource usage per runnable and worker group, heaviest first',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RunnableStatsSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          window_secs: Type.Optional(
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
          worker_group: Type.Optional(Type.String()),
          workspace: Type.Optional(Type.String()),
          order_by: Type.Optional(
            Type.Union([
              Type.Literal('total_duration'),
              Type.Literal('max_memory'),
              Type.Literal('cpu'),
            ]),
          ),
          limit: Type.Optional(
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
    '/workers/queue_metrics_series',
    describeRoute({
      summary: 'get the queue metrics of a time window, as a bounded line per tag',
      operationId: 'getQueueMetricsSeries',
      tags: ['worker'],
      responses: {
        '200': {
          description:
            'jobs waiting and queue delay per tag, as the vertices of lines joined by straight segments',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    from: Type.Integer({
                      description: 'start of the window, in epoch milliseconds',
                    }),
                    to: Type.Integer({ description: 'end of the window, in epoch milliseconds' }),
                    tags: Type.Array(
                      Type.Object({
                        tag: Type.String(),
                        count: Type.Array(Type.Array(Type.Number()), {
                          description: '[epoch ms, jobs waiting more than 3 seconds] vertices',
                        }),
                        delay: Type.Array(Type.Array(Type.Number()), {
                          description: '[epoch ms, seconds the next job has waited] vertices',
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          window_secs: Type.Optional(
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
    '/workers/queue_status',
    describeRoute({
      summary: 'get the live queue status of every tag with jobs waiting or running',
      operationId: 'getQueueStatus',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'queue status per tag',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      tag: Type.String(),
                      waiting: Type.Integer({
                        description:
                          'jobs due for more than 3 seconds that no worker has picked up',
                      }),
                      delay: Type.Optional(
                        Type.Number({
                          description:
                            'seconds the job the next pull would take has been waiting, absent when none is',
                        }),
                      ),
                      running: Type.Integer(),
                      workers: Type.Integer({
                        description: 'workers that pinged in the last minute and pull this tag',
                      }),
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
    '/workers/queue_counts',
    describeRoute({
      summary: 'get counts of jobs waiting for an executor per tag',
      operationId: 'getCountsOfJobsWaitingPerTag',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'queue counts',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Integer()))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workers/queue_running_counts',
    describeRoute({
      summary: 'get counts of currently running jobs per tag',
      operationId: 'getCountsOfRunningJobsPerTag',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'queue running counts',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Integer()))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workers/workspace_fairness_events',
    describeRoute({
      summary: 'list last 100 workspace-fairness cap/uncap events (cloud-only)',
      operationId: 'getWorkspaceFairnessEvents',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'workspace fairness events (empty on non-cloud)',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      timestamp: Type.String({ format: 'date-time' }),
                      operation: Type.String(),
                      workspace_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      parameters: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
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

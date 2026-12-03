import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { RunnableStatsSchema, WorkerPingSchema } from '../components'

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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          show_workspace_restriction: Schema.optionalKey(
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
    '/workers/is_default_tags_per_workspace',
    describeRoute({
      summary: 'is default tags per workspace',
      operationId: 'isDefaultTagsPerWorkspace',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'is the default tags per workspace',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    enabled: Schema.Boolean.annotate({
                      description:
                        'whether new jobs of dev workspaces and forks are queued on suffixed tags',
                    }),
                    suffix: Schema.String.annotate({
                      description:
                        'the suffix of those tags, which worker groups serving dev workspaces listen with',
                    }),
                    skip_non_dev_forks: Schema.Boolean.annotate({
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WorkerPingSchema))),
            },
          },
        },
      },
    }),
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
          ping_since: Schema.optionalKey(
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Boolean)),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tags: Schema.String, workspace: Schema.optionalKey(Schema.String) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      values: Schema.Array(
                        Schema.Struct({ created_at: Schema.String, value: Schema.Number }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RunnableStatsSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          window_secs: Schema.optionalKey(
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
          worker_group: Schema.optionalKey(Schema.String),
          workspace: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.Literals(['total_duration', 'max_memory', 'cpu'])),
          limit: Schema.optionalKey(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    from: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'start of the window, in epoch milliseconds',
                    }),
                    to: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'end of the window, in epoch milliseconds',
                    }),
                    tags: Schema.Array(
                      Schema.Struct({
                        tag: Schema.String,
                        count: Schema.Array(Schema.Array(Schema.Number)).annotate({
                          description: '[epoch ms, jobs waiting more than 3 seconds] vertices',
                        }),
                        delay: Schema.Array(Schema.Array(Schema.Number)).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          window_secs: Schema.optionalKey(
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      tag: Schema.String,
                      waiting: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'jobs due for more than 3 seconds that no worker has picked up',
                      }),
                      delay: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'seconds the job the next pull would take has been waiting, absent when none is',
                        }),
                      ),
                      running: Schema.Number.check(Schema.isInt()),
                      workers: Schema.Number.check(Schema.isInt()).annotate({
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      timestamp: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      operation: Schema.String,
                      workspace_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      parameters: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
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

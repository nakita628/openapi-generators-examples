import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
        },
      },
    }),
    validator('query', z.object({ show_workspace_restriction: z.stringbool().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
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
          content: { 'application/json': { schema: resolver(z.boolean()) } },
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
                z.object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'whether new jobs of dev workspaces and forks are queued on suffixed tags',
                    }),
                  suffix: z
                    .string()
                    .meta({
                      description:
                        'the suffix of those tags, which worker groups serving dev workspaces listen with',
                    }),
                  skip_non_dev_forks: z
                    .boolean()
                    .meta({
                      description:
                        "whether forks of a workspace that is not a dev workspace, nor under one, run on their parent's workers instead",
                    }),
                }),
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
          content: { 'application/json': { schema: resolver(z.array(WorkerPingSchema)) } },
        },
      },
    }),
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
        ping_since: z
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
    '/workers/exists_workers_with_tags',
    describeRoute({
      summary: 'exists workers with tags',
      operationId: 'existsWorkersWithTags',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'map of tags to whether at least one worker with the tag exists',
          content: { 'application/json': { schema: resolver(z.record(z.string(), z.boolean())) } },
        },
      },
    }),
    validator('query', z.object({ tags: z.string(), workspace: z.string().exactOptional() })),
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
                z.array(
                  z.object({
                    id: z.string(),
                    values: z.array(z.object({ created_at: z.string(), value: z.number() })),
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
    '/workers/runnable_stats',
    describeRoute({
      summary:
        'get resource usage per runnable and worker group over a time window (require devops role)',
      operationId: 'getRunnableStats',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'resource usage per runnable and worker group, heaviest first',
          content: { 'application/json': { schema: resolver(z.array(RunnableStatsSchema)) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        window_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        worker_group: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        order_by: z.enum(['total_duration', 'max_memory', 'cpu']).exactOptional(),
        limit: z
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
                z.object({
                  from: z.int().meta({ description: 'start of the window, in epoch milliseconds' }),
                  to: z.int().meta({ description: 'end of the window, in epoch milliseconds' }),
                  tags: z.array(
                    z.object({
                      tag: z.string(),
                      count: z
                        .array(z.array(z.number()))
                        .meta({
                          description: '[epoch ms, jobs waiting more than 3 seconds] vertices',
                        }),
                      delay: z
                        .array(z.array(z.number()))
                        .meta({
                          description: '[epoch ms, seconds the next job has waited] vertices',
                        }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        window_secs: z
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
                z.array(
                  z.object({
                    tag: z.string(),
                    waiting: z
                      .int()
                      .meta({
                        description:
                          'jobs due for more than 3 seconds that no worker has picked up',
                      }),
                    delay: z
                      .number()
                      .meta({
                        description:
                          'seconds the job the next pull would take has been waiting, absent when none is',
                      })
                      .exactOptional(),
                    running: z.int(),
                    workers: z
                      .int()
                      .meta({
                        description: 'workers that pinged in the last minute and pull this tag',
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
    '/workers/queue_counts',
    describeRoute({
      summary: 'get counts of jobs waiting for an executor per tag',
      operationId: 'getCountsOfJobsWaitingPerTag',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'queue counts',
          content: { 'application/json': { schema: resolver(z.record(z.string(), z.int())) } },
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
          content: { 'application/json': { schema: resolver(z.record(z.string(), z.int())) } },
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
                z.array(
                  z.object({
                    timestamp: z.iso.datetime({ offset: true }),
                    operation: z.string(),
                    workspace_id: z.string().nullable().exactOptional(),
                    parameters: z.any().nullable().exactOptional(),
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

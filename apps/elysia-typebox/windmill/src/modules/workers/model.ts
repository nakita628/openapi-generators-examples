import { t, type UnwrapSchema } from 'elysia'
import { RunnableStatsSchema, WorkerPingSchema } from '../../components/schemas'

export const WorkersModel = {
  getCustomTagsQuery: t.Object({ show_workspace_restriction: t.Optional(t.Boolean()) }),
  getCustomTagsResponse200: t.Array(t.String()),
  geDefaultTagsResponse200: t.Array(t.String()),
  isDefaultTagsPerWorkspaceResponse200: t.Boolean(),
  getDevWorkspaceIsolationResponse200: t.Object({
    enabled: t.Boolean({
      description: 'whether new jobs of dev workspaces and forks are queued on suffixed tags',
    }),
    suffix: t.String({
      description:
        'the suffix of those tags, which worker groups serving dev workspaces listen with',
    }),
    skip_non_dev_forks: t.Boolean({
      description:
        "whether forks of a workspace that is not a dev workspace, nor under one, run on their parent's workers instead",
    }),
  }),
  listWorkersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ping_since: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listWorkersResponse200: t.Array(WorkerPingSchema),
  existsWorkersWithTagsQuery: t.Object({ tags: t.String(), workspace: t.Optional(t.String()) }),
  existsWorkersWithTagsResponse200: t.Record(t.String(), t.Boolean()),
  getQueueMetricsResponse200: t.Array(
    t.Object({
      id: t.String(),
      values: t.Array(t.Object({ created_at: t.String(), value: t.Number() })),
    }),
  ),
  getRunnableStatsQuery: t.Object({
    window_secs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    worker_group: t.Optional(t.String()),
    workspace: t.Optional(t.String()),
    order_by: t.Optional(
      t.UnionEnum(['total_duration', 'max_memory', 'cpu'], { default: undefined }),
    ),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getRunnableStatsResponse200: t.Array(RunnableStatsSchema),
  getQueueMetricsSeriesQuery: t.Object({
    window_secs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getQueueMetricsSeriesResponse200: t.Object({
    from: t.Integer({
      maximum: 9007199254740991,
      description: 'start of the window, in epoch milliseconds',
    }),
    to: t.Integer({
      maximum: 9007199254740991,
      description: 'end of the window, in epoch milliseconds',
    }),
    tags: t.Array(
      t.Object({
        tag: t.String(),
        count: t.Array(t.Array(t.Number()), {
          description: '[epoch ms, jobs waiting more than 3 seconds] vertices',
        }),
        delay: t.Array(t.Array(t.Number()), {
          description: '[epoch ms, seconds the next job has waited] vertices',
        }),
      }),
    ),
  }),
  getQueueStatusResponse200: t.Array(
    t.Object({
      tag: t.String(),
      waiting: t.Integer({
        maximum: 9007199254740991,
        description: 'jobs due for more than 3 seconds that no worker has picked up',
      }),
      delay: t.Optional(
        t.Number({
          description:
            'seconds the job the next pull would take has been waiting, absent when none is',
        }),
      ),
      running: t.Integer({ maximum: 9007199254740991 }),
      workers: t.Integer({
        maximum: 9007199254740991,
        description: 'workers that pinged in the last minute and pull this tag',
      }),
    }),
  ),
  getCountsOfJobsWaitingPerTagResponse200: t.Record(
    t.String(),
    t.Integer({ maximum: 9007199254740991 }),
  ),
  getCountsOfRunningJobsPerTagResponse200: t.Record(
    t.String(),
    t.Integer({ maximum: 9007199254740991 }),
  ),
  getWorkspaceFairnessEventsResponse200: t.Array(
    t.Object({
      timestamp: t.Date(),
      operation: t.String(),
      workspace_id: t.Optional(t.Union([t.String(), t.Null()])),
      parameters: t.Optional(t.Union([t.Object({}), t.Null()])),
    }),
  ),
} as const

export type WorkersModel = {
  [k in keyof typeof WorkersModel]: UnwrapSchema<(typeof WorkersModel)[k]>
}

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RunnableStatsSchema, WorkerPingSchema } from '../components'

const t = initTRPC.create()

export const workersRouter = t.router({
  getWorkersCustomTags: t.procedure
    .input(type({ 'show_workspace_restriction?': 'boolean' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersGetDefaultTags: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkersIsDefaultTagsPerWorkspace: t.procedure.output(type('boolean')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkersDevWorkspaceIsolation: t.procedure
    .output(
      type({
        enabled: type('boolean').describe(
          'whether new jobs of dev workspaces and forks are queued on suffixed tags',
        ),
        suffix: type('string').describe(
          'the suffix of those tags, which worker groups serving dev workspaces listen with',
        ),
        skip_non_dev_forks: type('boolean').describe(
          "whether forks of a workspace that is not a dev workspace, nor under one, run on their parent's workers instead",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersList: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'ping_since?': 'number.integer',
      }),
    )
    .output(type(WorkerPingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersExistsWorkersWithTags: t.procedure
    .input(type({ tags: 'string', 'workspace?': 'string' }))
    .output(type({ '[string]': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueMetrics: t.procedure
    .output(
      type(
        type({
          id: 'string',
          values: type(type({ created_at: 'string', value: 'number' })).array(),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersRunnableStats: t.procedure
    .input(
      type({
        'window_secs?': 'number.integer',
        'worker_group?': 'string',
        'workspace?': 'string',
        'order_by?': "'total_duration' | 'max_memory' | 'cpu'",
        'limit?': 'number.integer',
      }),
    )
    .output(type(RunnableStatsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueMetricsSeries: t.procedure
    .input(type({ 'window_secs?': 'number.integer' }))
    .output(
      type({
        from: type('number.integer').describe('start of the window, in epoch milliseconds'),
        to: type('number.integer').describe('end of the window, in epoch milliseconds'),
        tags: type(
          type({
            tag: 'string',
            count: type('number[][]').describe(
              '[epoch ms, jobs waiting more than 3 seconds] vertices',
            ),
            delay: type('number[][]').describe(
              '[epoch ms, seconds the next job has waited] vertices',
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueStatus: t.procedure
    .output(
      type(
        type({
          tag: 'string',
          waiting: type('number.integer').describe(
            'jobs due for more than 3 seconds that no worker has picked up',
          ),
          'delay?': type('number').describe(
            'seconds the job the next pull would take has been waiting, absent when none is',
          ),
          running: 'number.integer',
          workers: type('number.integer').describe(
            'workers that pinged in the last minute and pull this tag',
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueCounts: t.procedure.output(type({ '[string]': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkersQueueRunningCounts: t.procedure
    .output(type({ '[string]': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersWorkspaceFairnessEvents: t.procedure
    .output(
      type(
        type({
          timestamp: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          operation: 'string',
          'workspace_id?': 'string | null',
          'parameters?': 'unknown | null',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

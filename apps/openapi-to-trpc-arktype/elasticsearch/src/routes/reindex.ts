import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalReindexDestinationSchema,
  GlobalReindexRethrottleReindexNodeSchema,
  GlobalReindexRethrottleReindexTasksSchema,
  GlobalReindexSourceSchema,
  TasksTypesGroupBySchema,
  TypesBulkByPaginatedSearchFailureSchema,
  TypesConflictsSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesDurationValueUnitNanosSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesErrorCauseSchema,
  TypesIdSchema,
  TypesReindexStatusSchema,
  TypesReindexTaskInfoSchema,
  TypesReindexTaskResultSchema,
  TypesRetriesSchema,
  TypesScriptSchema,
  TypesSlicesSchema,
  TypesTaskFailureSchema,
  TypesTaskIdSchema,
  TypesWaitForActiveShardsSchema,
} from '../components'

const t = initTRPC.create()

export const reindexRouter = t.router({
  postReindexTaskIdCancel: t.procedure
    .input(type({ task_id: TypesTaskIdSchema, 'wait_for_completion?': 'boolean' }))
    .output(
      type({
        'acknowledged?': type('boolean').describe(
          'Present and `true` when `wait_for_completion=false`.',
        ),
        'completed?': type('boolean').describe(
          'Whether the reindex task has completed. Present when `wait_for_completion=true`.',
        ),
        'id?': TypesTaskIdSchema.describe(
          'The ID of the reindex task. The value is the ID assigned when the task was first created and remains stable across node-shutdown relocations. Present when `wait_for_completion=true`.',
        ),
        'description?': type('string').describe(
          'A sanitized description of the reindex operation.',
        ),
        'start_time_in_millis?': TypesEpochTimeUnitMillisSchema.describe(
          'The time at which the reindex task started, in milliseconds since the Unix epoch.',
        ),
        'start_time?': type('string').describe(
          'The time at which the reindex task started, as an ISO 8601 formatted string.',
        ),
        'running_time?': TypesDurationSchema.describe(
          'The elapsed running time of the reindex task, in a human-readable format.\nOnly present when the request includes the `?human=true` query parameter.',
        ),
        'running_time_in_nanos?': TypesDurationValueUnitNanosSchema.describe(
          'The elapsed running time of the reindex task, in nanoseconds.',
        ),
        'cancelled?': type('boolean').describe('Whether the reindex task has been cancelled.'),
        'status?': TypesReindexStatusSchema.describe(
          'The status of the reindex operation at the time of cancellation.',
        ),
        'error?': TypesErrorCauseSchema.describe(
          'The error that caused the reindex task to fail, if any.',
        ),
        'response?': TypesReindexTaskResultSchema.describe(
          'The final result of the reindex operation, if it completed before being cancelled.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReindexTaskId: t.procedure
    .input(
      type({
        task_id: TypesTaskIdSchema,
        'wait_for_completion?': 'boolean',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        completed: type('boolean').describe('Whether the reindex task has completed.'),
        id: TypesTaskIdSchema.describe(
          'The ID of the reindex task. The value is the ID assigned when the task was first created and remains stable across node-shutdown relocations.',
        ),
        'description?': type('string').describe(
          'A sanitized description of the reindex operation (source and destination indices, and optionally remote host info).',
        ),
        start_time_in_millis: TypesEpochTimeUnitMillisSchema.describe(
          'The time at which the reindex task started, in milliseconds since the Unix epoch.',
        ),
        'start_time?': type('string').describe(
          'The time at which the reindex task started, as an ISO 8601 formatted string.\nOnly present when the request includes the `?human=true` query parameter.',
        ),
        'running_time?': TypesDurationSchema.describe(
          'The elapsed running time of the reindex task, in a human-readable format.\nOnly present when the request includes the `?human=true` query parameter.',
        ),
        running_time_in_nanos: TypesDurationValueUnitNanosSchema.describe(
          'The elapsed running time of the reindex task, in nanoseconds.',
        ),
        cancelled: type('boolean').describe('Whether the reindex task has been cancelled.'),
        'status?': TypesReindexStatusSchema.describe(
          'The current progress of the reindex operation.',
        ),
        'error?': TypesErrorCauseSchema.describe(
          'The error that caused the reindex task to fail, if any.',
        ),
        'response?': TypesReindexTaskResultSchema.describe(
          'The final result of the completed reindex operation, if the task has finished successfully.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReindex: t.procedure
    .input(type({ 'detailed?': 'boolean' }))
    .output(
      type({
        reindex: type(TypesReindexTaskInfoSchema)
          .array()
          .describe('The list of currently running reindex tasks.'),
        'task_failures?': type(TypesTaskFailureSchema)
          .array()
          .describe(
            'Per-task failures encountered while listing reindex tasks. Tasks that failed are not included in the `reindex` array.',
          ),
        'node_failures?': type(TypesErrorCauseSchema)
          .array()
          .describe(
            'Node-level failures encountered while listing reindex tasks.\nTypically populated when a node disconnects or stops responding mid-request,\nreindex tasks running on such nodes will be missing from the `reindex` array for the duration of the disruption.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReindex: t.procedure
    .input(
      type({
        'refresh?': 'boolean',
        'requests_per_second?': 'number',
        'scroll?': TypesDurationSchema,
        'slices?': TypesSlicesSchema,
        'max_docs?': 'number',
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'wait_for_completion?': 'boolean',
        'require_alias?': 'boolean',
        'conflicts?': TypesConflictsSchema.describe(
          'Indicates whether to continue reindexing even when there are conflicts.',
        ),
        dest: GlobalReindexDestinationSchema.describe('The destination you are copying to.'),
        'script?': TypesScriptSchema.describe(
          'The script to run to update the document source or metadata when reindexing.',
        ),
        source: GlobalReindexSourceSchema.describe('The source you are copying from.'),
      }),
    )
    .output(
      type({
        'batches?': type('number').describe(
          'The number of scroll responses that were pulled back by the reindex.',
        ),
        'created?': type('number').describe(
          'The number of documents that were successfully created.',
        ),
        'deleted?': type('number').describe(
          'The number of documents that were successfully deleted.',
        ),
        'failures?': type(TypesBulkByPaginatedSearchFailureSchema)
          .array()
          .describe(
            'If there were any unrecoverable errors during the process, it is an array of those failures.\nIf this array is not empty, the request ended because of those failures.\nReindex is implemented using batches and any failure causes the entire process to end but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent the reindex from ending on version conflicts.',
          ),
        'noops?': type('number').describe(
          'The number of documents that were ignored because the script used for the reindex returned a `noop` value for `ctx.op`.',
        ),
        'retries?': TypesRetriesSchema.describe('The number of retries attempted by reindex.'),
        'requests_per_second?': type('number').describe(
          'The number of requests per second effectively run during the reindex.',
        ),
        'slice_id?': 'number',
        'slices?': type(TypesReindexStatusSchema)
          .array()
          .describe('Status of each slice if the reindex was sliced'),
        'task?': TypesTaskIdSchema,
        'throttled_millis?': TypesEpochTimeUnitMillisSchema.describe(
          'The number of milliseconds the request slept to conform to `requests_per_second`.',
        ),
        'throttled_until_millis?': TypesEpochTimeUnitMillisSchema.describe(
          'This field should always be equal to zero in a reindex response.\nIt has meaning only when using the task API, where it indicates the next time (in milliseconds since epoch) that a throttled request will be run again in order to conform to `requests_per_second`.',
        ),
        'timed_out?': type('boolean').describe(
          'If any of the requests that ran during the reindex timed out, it is `true`.',
        ),
        'took?': TypesDurationValueUnitMillisSchema.describe(
          'The total milliseconds the entire operation took.',
        ),
        'total?': type('number').describe(
          'The number of documents that were successfully processed.',
        ),
        'updated?': type('number').describe(
          'The number of documents that were successfully updated.\nThat is to say, a document with the same ID already existed before the reindex updated it.',
        ),
        'version_conflicts?': type('number').describe(
          'The number of version conflicts that occurred.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReindexTaskIdRethrottle: t.procedure
    .input(
      type({
        task_id: TypesIdSchema,
        requests_per_second: 'number',
        'group_by?': TasksTypesGroupBySchema,
      }),
    )
    .output(
      type({
        'node_failures?': type(TypesErrorCauseSchema)
          .array()
          .describe(
            'Node-level failures encountered while applying the rethrottle request.\nWill return a `failed_node_exception` wrapping a `no_such_node_exception`,\nif a node handling the task either never existed, or has left the cluster, and one of the following is true:\n1. The task has completed.\n2. The task cannot be found.\n\nNote: Rethrottle handles relocations, so it should succeed if the task can be found and has not completed.',
          ),
        'task_failures?': type(TypesTaskFailureSchema)
          .array()
          .describe(
            'Per-task failures encountered while applying the rethrottle.\nIf a rethrottle is attempted during a relocation handoff, the failure object reports `status: SERVICE_UNAVAILABLE` (the HTTP response itself is still `200 OK`).\nIn this case, the request can be retried until success.',
          ),
        'nodes?': type({ '[string]': GlobalReindexRethrottleReindexNodeSchema }).describe(
          'Tasks grouped by node, returned only when `group_by=nodes` (the default).',
        ),
        'tasks?': GlobalReindexRethrottleReindexTasksSchema.describe(
          'The tasks that were successfully rethrottled.\nAlways returned in serverless.\nReturned with `group_by=none` or `group_by=parents` in stack.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

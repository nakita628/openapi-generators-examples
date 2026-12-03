import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalReindexDestinationSchema,
  GlobalReindexSourceSchema,
  GlobalReindexRethrottleReindexNodeSchema,
  GlobalReindexRethrottleReindexTasksSchema,
  TypesBulkByPaginatedSearchFailureSchema,
  TypesConflictsSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesDurationValueUnitNanosSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesErrorCauseSchema,
  TypesReindexStatusSchema,
  TypesReindexTaskInfoSchema,
  TypesReindexTaskResultSchema,
  TypesRetriesSchema,
  TypesScriptSchema,
  TypesTaskFailureSchema,
  TypesTaskIdSchema,
} from '../../components/schemas'

export const ReindexModel = {
  cancelReindexParams: t.Object({ task_id: t.String() }),
  cancelReindexQuery: t.Object({ wait_for_completion: t.Optional(t.Boolean({ default: true })) }),
  cancelReindexResponse200: t.Object({
    acknowledged: t.Optional(
      t.Boolean({ description: 'Present and `true` when `wait_for_completion=false`.' }),
    ),
    completed: t.Optional(
      t.Boolean({
        description:
          'Whether the reindex task has completed. Present when `wait_for_completion=true`.',
      }),
    ),
    id: t.Optional(TypesTaskIdSchema),
    description: t.Optional(
      t.String({ description: 'A sanitized description of the reindex operation.' }),
    ),
    start_time_in_millis: t.Optional(TypesEpochTimeUnitMillisSchema),
    start_time: t.Optional(
      t.String({
        description: 'The time at which the reindex task started, as an ISO 8601 formatted string.',
      }),
    ),
    running_time: t.Optional(TypesDurationSchema),
    running_time_in_nanos: t.Optional(TypesDurationValueUnitNanosSchema),
    cancelled: t.Optional(
      t.Boolean({ description: 'Whether the reindex task has been cancelled.' }),
    ),
    status: t.Optional(TypesReindexStatusSchema),
    error: t.Optional(TypesErrorCauseSchema),
    response: t.Optional(TypesReindexTaskResultSchema),
  }),
  getReindexParams: t.Object({ task_id: t.String() }),
  getReindexQuery: t.Object({
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  getReindexResponse200: t.Object({
    completed: t.Boolean({ description: 'Whether the reindex task has completed.' }),
    id: TypesTaskIdSchema,
    description: t.Optional(
      t.String({
        description:
          'A sanitized description of the reindex operation (source and destination indices, and optionally remote host info).',
      }),
    ),
    start_time_in_millis: TypesEpochTimeUnitMillisSchema,
    start_time: t.Optional(
      t.String({
        description:
          'The time at which the reindex task started, as an ISO 8601 formatted string.\nOnly present when the request includes the `?human=true` query parameter.',
      }),
    ),
    running_time: t.Optional(TypesDurationSchema),
    running_time_in_nanos: TypesDurationValueUnitNanosSchema,
    cancelled: t.Boolean({ description: 'Whether the reindex task has been cancelled.' }),
    status: t.Optional(TypesReindexStatusSchema),
    error: t.Optional(TypesErrorCauseSchema),
    response: t.Optional(TypesReindexTaskResultSchema),
  }),
  listReindexQuery: t.Object({ detailed: t.Optional(t.Boolean({ default: false })) }),
  listReindexResponse200: t.Object({
    reindex: t.Array(TypesReindexTaskInfoSchema, {
      description: 'The list of currently running reindex tasks.',
    }),
    task_failures: t.Optional(
      t.Array(TypesTaskFailureSchema, {
        description:
          'Per-task failures encountered while listing reindex tasks. Tasks that failed are not included in the `reindex` array.',
      }),
    ),
    node_failures: t.Optional(
      t.Array(TypesErrorCauseSchema, {
        description:
          'Node-level failures encountered while listing reindex tasks.\nTypically populated when a node disconnects or stops responding mid-request,\nreindex tasks running on such nodes will be missing from the `reindex` array for the duration of the disruption.',
      }),
    ),
  }),
  reindexQuery: t.Object({
    refresh: t.Optional(t.Boolean({ default: false })),
    requests_per_second: t.Optional(t.Number({ default: -1 })),
    scroll: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    slices: t.Optional(
      t.Union([t.Number(), t.Literal('auto')], {
        description: 'Slices configuration used to parallelize a process.',
      }),
    ),
    max_docs: t.Optional(t.Number()),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
    require_alias: t.Optional(t.Boolean({ default: false })),
  }),
  reindexBody: t.Object({
    conflicts: t.Optional(TypesConflictsSchema),
    dest: GlobalReindexDestinationSchema,
    max_docs: t.Optional(
      t.Number({
        description:
          'The maximum number of documents to reindex.\nBy default, all documents are reindexed.\nIf it is a value less then or equal to `scroll_size`, a scroll will not be used to retrieve the results for the operation.\n\nIf `conflicts` is set to `proceed`, the reindex operation could attempt to reindex more documents from the source than `max_docs` until it has successfully indexed `max_docs` documents into the target or it has gone through every document in the source query.',
      }),
    ),
    script: t.Optional(TypesScriptSchema),
    source: GlobalReindexSourceSchema,
  }),
  reindexResponse200: t.Object({
    batches: t.Optional(
      t.Number({
        description: 'The number of scroll responses that were pulled back by the reindex.',
      }),
    ),
    created: t.Optional(
      t.Number({ description: 'The number of documents that were successfully created.' }),
    ),
    deleted: t.Optional(
      t.Number({ description: 'The number of documents that were successfully deleted.' }),
    ),
    failures: t.Optional(
      t.Array(TypesBulkByPaginatedSearchFailureSchema, {
        description:
          'If there were any unrecoverable errors during the process, it is an array of those failures.\nIf this array is not empty, the request ended because of those failures.\nReindex is implemented using batches and any failure causes the entire process to end but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent the reindex from ending on version conflicts.',
      }),
    ),
    noops: t.Optional(
      t.Number({
        description:
          'The number of documents that were ignored because the script used for the reindex returned a `noop` value for `ctx.op`.',
      }),
    ),
    retries: t.Optional(TypesRetriesSchema),
    requests_per_second: t.Optional(
      t.Number({
        description: 'The number of requests per second effectively run during the reindex.',
      }),
    ),
    slice_id: t.Optional(t.Number()),
    slices: t.Optional(
      t.Array(TypesReindexStatusSchema, {
        description: 'Status of each slice if the reindex was sliced',
      }),
    ),
    task: t.Optional(TypesTaskIdSchema),
    throttled_millis: t.Optional(TypesEpochTimeUnitMillisSchema),
    throttled_until_millis: t.Optional(TypesEpochTimeUnitMillisSchema),
    timed_out: t.Optional(
      t.Boolean({
        description: 'If any of the requests that ran during the reindex timed out, it is `true`.',
      }),
    ),
    took: t.Optional(TypesDurationValueUnitMillisSchema),
    total: t.Optional(
      t.Number({ description: 'The number of documents that were successfully processed.' }),
    ),
    updated: t.Optional(
      t.Number({
        description:
          'The number of documents that were successfully updated.\nThat is to say, a document with the same ID already existed before the reindex updated it.',
      }),
    ),
    version_conflicts: t.Optional(
      t.Number({ description: 'The number of version conflicts that occurred.' }),
    ),
  }),
  reindexRethrottleParams: t.Object({ task_id: t.String() }),
  reindexRethrottleQuery: t.Object({
    requests_per_second: t.Number(),
    group_by: t.Optional(t.UnionEnum(['nodes', 'parents', 'none'], { default: undefined })),
  }),
  reindexRethrottleResponse200: t.Object({
    node_failures: t.Optional(
      t.Array(TypesErrorCauseSchema, {
        description:
          'Node-level failures encountered while applying the rethrottle request.\nWill return a `failed_node_exception` wrapping a `no_such_node_exception`,\nif a node handling the task either never existed, or has left the cluster, and one of the following is true:\n1. The task has completed.\n2. The task cannot be found.\n\nNote: Rethrottle handles relocations, so it should succeed if the task can be found and has not completed.',
      }),
    ),
    task_failures: t.Optional(
      t.Array(TypesTaskFailureSchema, {
        description:
          'Per-task failures encountered while applying the rethrottle.\nIf a rethrottle is attempted during a relocation handoff, the failure object reports `status: SERVICE_UNAVAILABLE` (the HTTP response itself is still `200 OK`).\nIn this case, the request can be retried until success.',
      }),
    ),
    nodes: t.Optional(
      t.Record(t.String(), GlobalReindexRethrottleReindexNodeSchema, {
        description: 'Tasks grouped by node, returned only when `group_by=nodes` (the default).',
      }),
    ),
    tasks: t.Optional(GlobalReindexRethrottleReindexTasksSchema),
  }),
} as const

export type ReindexModel = {
  [k in keyof typeof ReindexModel]: UnwrapSchema<(typeof ReindexModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
  TypesBulkByPaginatedSearchFailureSchema,
  TypesConflictsSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesReindexStatusSchema,
  TypesRetriesSchema,
  TypesScriptSchema,
  TypesSlicedScrollSchema,
  TypesTaskIdSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslQueryContainerSchema,
} from '../../components/schemas'

export const UpdateByQueryModel = {
  updateByQueryParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  updateByQueryQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    analyzer: t.Optional(t.String()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    conflicts: t.Optional(t.UnionEnum(['abort', 'proceed'], { default: undefined })),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    from: t.Optional(t.Number({ default: 0 })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    lenient: t.Optional(t.Boolean({ default: false })),
    max_docs: t.Optional(t.Number()),
    pipeline: t.Optional(t.String()),
    preference: t.Optional(t.String()),
    q: t.Optional(t.String()),
    refresh: t.Optional(t.Boolean({ default: false })),
    request_cache: t.Optional(t.Boolean()),
    requests_per_second: t.Optional(t.Number({ default: -1 })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    scroll: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    scroll_size: t.Optional(t.Number({ default: 1000 })),
    search_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    slices: t.Optional(
      t.Union([t.Number(), t.Literal('auto')], {
        description: 'Slices configuration used to parallelize a process.',
      }),
    ),
    sort: t.Optional(t.Array(t.String())),
    stats: t.Optional(t.Array(t.String())),
    terminate_after: t.Optional(t.Number()),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    version: t.Optional(t.Boolean()),
    version_type: t.Optional(t.Boolean()),
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
  }),
  updateByQueryBody: t.Object({
    max_docs: t.Optional(t.Number({ description: 'The maximum number of documents to update.' })),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    script: t.Optional(TypesScriptSchema),
    slice: t.Optional(TypesSlicedScrollSchema),
    conflicts: t.Optional(TypesConflictsSchema),
  }),
  updateByQueryResponse200: t.Object({
    batches: t.Optional(
      t.Number({
        description: 'The number of scroll responses pulled back by the update by query.',
      }),
    ),
    failures: t.Optional(
      t.Array(TypesBulkByPaginatedSearchFailureSchema, {
        description:
          'Array of failures if there were any unrecoverable errors during the process.\nIf this is non-empty then the request ended because of those failures.\nUpdate by query is implemented using batches.\nAny failure causes the entire process to end, but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent reindex from ending when version conflicts occur.',
      }),
    ),
    noops: t.Optional(
      t.Number({
        description:
          'The number of documents that were ignored because the script used for the update by query returned a noop value for `ctx.op`.',
      }),
    ),
    deleted: t.Optional(
      t.Number({ description: 'The number of documents that were successfully deleted.' }),
    ),
    requests_per_second: t.Optional(
      t.Number({
        description:
          'The number of requests per second effectively run during the update by query.',
      }),
    ),
    retries: t.Optional(TypesRetriesSchema),
    slices: t.Optional(
      t.Array(TypesReindexStatusSchema, {
        description: 'Status of each slice if the update by query was sliced',
      }),
    ),
    task: t.Optional(TypesTaskIdSchema),
    timed_out: t.Optional(
      t.Boolean({ description: 'If true, some requests timed out during the update by query.' }),
    ),
    took: t.Optional(TypesDurationValueUnitMillisSchema),
    total: t.Optional(
      t.Number({ description: 'The number of documents that were successfully processed.' }),
    ),
    updated: t.Optional(
      t.Number({ description: 'The number of documents that were successfully updated.' }),
    ),
    version_conflicts: t.Optional(
      t.Number({ description: 'The number of version conflicts that the update by query hit.' }),
    ),
    throttled: t.Optional(TypesDurationSchema),
    throttled_millis: t.Optional(TypesDurationValueUnitMillisSchema),
    throttled_until: t.Optional(TypesDurationSchema),
    throttled_until_millis: t.Optional(TypesDurationValueUnitMillisSchema),
  }),
  updateByQueryRethrottleParams: t.Object({ task_id: t.String() }),
  updateByQueryRethrottleQuery: t.Object({ requests_per_second: t.Number() }),
  updateByQueryRethrottleResponse200: t.Object({
    nodes: t.Record(t.String(), GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema),
  }),
} as const

export type UpdateByQueryModel = {
  [k in keyof typeof UpdateByQueryModel]: UnwrapSchema<(typeof UpdateByQueryModel)[k]>
}

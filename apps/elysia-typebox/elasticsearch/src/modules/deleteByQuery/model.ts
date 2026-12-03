import { t, type UnwrapSchema } from 'elysia'
import {
  TypesBulkByPaginatedSearchFailureSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesReindexStatusSchema,
  TypesRetriesSchema,
  TypesSlicedScrollSchema,
  TypesSortSchema,
  TypesTaskIdSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslQueryContainerSchema,
} from '../../components/schemas'

export const DeleteByQueryModel = {
  deleteByQueryParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  deleteByQueryQuery: t.Object({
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
    preference: t.Optional(t.String()),
    refresh: t.Optional(t.Boolean({ default: false })),
    request_cache: t.Optional(t.Boolean()),
    requests_per_second: t.Optional(t.Number({ default: -1 })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    q: t.Optional(t.String()),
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
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
  }),
  deleteByQueryBody: t.Object({
    max_docs: t.Optional(t.Number({ description: 'The maximum number of documents to delete.' })),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    slice: t.Optional(TypesSlicedScrollSchema),
    sort: t.Optional(TypesSortSchema),
  }),
  deleteByQueryResponse200: t.Object({
    batches: t.Optional(
      t.Number({
        description: 'The number of scroll responses pulled back by the delete by query.',
      }),
    ),
    deleted: t.Optional(
      t.Number({ description: 'The number of documents that were successfully deleted.' }),
    ),
    failures: t.Optional(
      t.Array(TypesBulkByPaginatedSearchFailureSchema, {
        description:
          'An array of failures if there were any unrecoverable errors during the process.\nIf this array is not empty, the request ended abnormally because of those failures.\nDelete by query is implemented using batches and any failures cause the entire process to end but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent reindex from ending on version conflicts.',
      }),
    ),
    noops: t.Optional(
      t.Number({
        description:
          'This field is always equal to zero for delete by query.\nIt exists only so that delete by query, update by query, and reindex APIs return responses with the same structure.',
      }),
    ),
    requests_per_second: t.Optional(
      t.Number({
        description:
          'The number of requests per second effectively run during the delete by query.',
      }),
    ),
    retries: t.Optional(TypesRetriesSchema),
    slice_id: t.Optional(t.Number()),
    slices: t.Optional(
      t.Array(TypesReindexStatusSchema, {
        description: 'Status of each slice if the delete by query was sliced',
      }),
    ),
    task: t.Optional(TypesTaskIdSchema),
    throttled: t.Optional(TypesDurationSchema),
    throttled_millis: t.Optional(TypesDurationValueUnitMillisSchema),
    throttled_until: t.Optional(TypesDurationSchema),
    throttled_until_millis: t.Optional(TypesDurationValueUnitMillisSchema),
    timed_out: t.Optional(
      t.Boolean({
        description: 'If `true`, some requests run during the delete by query operation timed out.',
      }),
    ),
    took: t.Optional(TypesDurationValueUnitMillisSchema),
    total: t.Optional(
      t.Number({ description: 'The number of documents that were successfully processed.' }),
    ),
    version_conflicts: t.Optional(
      t.Number({ description: 'The number of version conflicts that the delete by query hit.' }),
    ),
  }),
  deleteByQueryRethrottleParams: t.Object({ task_id: t.String() }),
  deleteByQueryRethrottleQuery: t.Object({ requests_per_second: t.Number() }),
} as const

export type DeleteByQueryModel = {
  [k in keyof typeof DeleteByQueryModel]: UnwrapSchema<(typeof DeleteByQueryModel)[k]>
}

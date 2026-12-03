import { t, type UnwrapSchema } from 'elysia'
import {
  CommonQueryDslQueryContainerSchema,
  CommonBulkByScrollResponseBaseSchema,
  CommonConflictsSchema,
  CommonErrorCauseSchema,
  CommonScriptSchema,
  CommonSlicedScrollSchema,
  CommonTaskIdSchema,
  CoreUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
} from '../../components/schemas'

export const UpdateByQueryModel = {
  updateByQueryRethrottle0Params: t.Object({
    task_id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  updateByQueryRethrottle0Query: t.Object({
    requests_per_second: t.Optional(t.Number({ format: 'float' })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  updateByQueryRethrottle0Response200: t.Object({
    nodes: t.Record(t.String(), CoreUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema),
    node_failures: t.Optional(t.Array(CommonErrorCauseSchema)),
  }),
  updateByQuery0Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  updateByQuery0Query: t.Object({
    _source: t.Optional(
      t.Union(
        [
          t.Boolean({ title: 'fetch' }),
          t.Union(
            [
              t.String({
                description:
                  'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
              }),
              t.Array(
                t.String({
                  description:
                    'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
                }),
              ),
            ],
            {
              title: 'fields',
              description:
                'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            },
          ),
        ],
        {
          description:
            'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
        },
      ),
    ),
    _source_excludes: t.Optional(
      t.Array(t.String(), {
        description: 'List of fields to exclude from the returned `_source` field.',
      }),
    ),
    _source_includes: t.Optional(
      t.Array(t.String(), {
        description: 'List of fields to extract and return from the `_source` field.',
      }),
    ),
    allow_no_indices: t.Optional(t.Boolean()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    analyzer: t.Optional(t.String()),
    conflicts: t.Optional(
      t.Union([
        t.Literal('abort', { description: 'Abort the operation on version conflicts.' }),
        t.Literal('proceed', { description: 'Proceed with the operation on version conflicts.' }),
      ]),
    ),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
        },
      ),
    ),
    from: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    ignore_unavailable: t.Optional(t.Boolean()),
    lenient: t.Optional(t.Boolean()),
    max_docs: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pipeline: t.Optional(t.String()),
    preference: t.Optional(t.String({ default: 'random' })),
    q: t.Optional(t.String({ description: 'Query in the Lucene query string syntax.' })),
    refresh: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether to refresh the affected shards immediately.' }),
        t.Literal('false', { description: 'Do not refresh the affected shards.' }),
        t.Literal('true', { description: 'Refresh the affected shards immediately.' }),
        t.Literal('wait_for', {
          description: 'Wait for the changes to become visible before replying.',
        }),
      ]),
    ),
    request_cache: t.Optional(t.Boolean()),
    requests_per_second: t.Optional(t.Number({ format: 'float', default: 0 })),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    scroll_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    search_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    search_type: t.Optional(
      t.Union([
        t.Literal('dfs_query_then_fetch', {
          description:
            'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
        }),
        t.Literal('query_then_fetch', {
          description:
            'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
        }),
      ]),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Deprecated, use `max_docs` instead.',
      }),
    ),
    slices: t.Optional(
      t.Union(
        [
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'count',
            description: 'The number of slices to use.',
          }),
          t.Literal('auto', { description: 'Automatically determine the number of slices.' }),
        ],
        { description: 'The slice configuration used to parallelize a process.' },
      ),
    ),
    sort: t.Optional(t.Array(t.String())),
    stats: t.Optional(t.Array(t.String())),
    terminate_after: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    version: t.Optional(t.Boolean()),
    wait_for_active_shards: t.Optional(
      t.Union(
        [
          t.Union(
            [t.Integer({ maximum: 9007199254740991 }), t.String({ pattern: '^[+-]?\\d+$' })],
            { title: 'count', description: 'The number of active shards to wait for.' },
          ),
          t.Union(
            [t.Literal('all', { description: 'Wait for all shards to be active.' }), t.Null()],
            { title: 'option', description: 'Determines how many shards to wait for.' },
          ),
        ],
        {
          description:
            'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
        },
      ),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  updateByQuery0Body: t.Object(
    {
      max_docs: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The maximum number of documents to update.',
        }),
      ),
      query: t.Optional(CommonQueryDslQueryContainerSchema),
      script: t.Optional(CommonScriptSchema),
      slice: t.Optional(CommonSlicedScrollSchema),
      conflicts: t.Optional(CommonConflictsSchema),
    },
    { description: 'The search definition using the Query DSL' },
  ),
  updateByQuery0Response200: t.Union([
    CommonBulkByScrollResponseBaseSchema,
    t.Object({ task: t.Optional(CommonTaskIdSchema) }),
  ]),
} as const

export type UpdateByQueryModel = {
  [k in keyof typeof UpdateByQueryModel]: UnwrapSchema<(typeof UpdateByQueryModel)[k]>
}

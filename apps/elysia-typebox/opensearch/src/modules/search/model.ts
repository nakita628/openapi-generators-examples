import { t, type UnwrapSchema } from 'elysia'
import {
  CommonAggregationsAggregationContainerSchema,
  CommonQueryDslFieldAndFormatSchema,
  CommonQueryDslQueryContainerSchema,
  CommonDerivedFieldSchema,
  CommonDurationSchema,
  CommonFieldsSchema,
  CommonIdSchema,
  CommonScriptFieldSchema,
  CommonScrollIdSchema,
  CommonScrollIdsSchema,
  CommonShardStatisticsSchema,
  CommonSlicedScrollSchema,
  CommonSortSchema,
  CommonSortResultsSchema,
  CorePitDeletedPitSchema,
  CorePitPitDetailSchema,
  CoreSearchFieldCollapseSchema,
  CoreSearchHighlightSchema,
  CoreSearchPointInTimeReferenceSchema,
  CoreSearchRescoreSchema,
  CoreSearchSearchResultSchema,
  CoreSearchSourceConfigSchema,
  CoreSearchSuggesterSchema,
  CoreSearchTrackHitsSchema,
} from '../../components/schemas'

export const SearchModel = {
  search0Query: t.Object({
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    _source_includes: t.Optional(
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    allow_no_indices: t.Optional(t.Boolean()),
    allow_partial_search_results: t.Optional(t.Boolean({ default: true })),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    analyzer: t.Optional(t.String()),
    batched_reduce_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 512 }),
    ),
    cancel_after_time_interval: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    docvalue_fields: t.Optional(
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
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
    explain: t.Optional(t.Boolean()),
    from: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    include_named_queries_score: t.Optional(
      t.Boolean({
        description:
          'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
        default: false,
      }),
    ),
    index: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
      }),
    ),
    lenient: t.Optional(t.Boolean()),
    max_concurrent_shard_requests: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
    phase_took: t.Optional(t.Boolean({ default: false })),
    pre_filter_shard_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    preference: t.Optional(t.String({ default: 'random' })),
    q: t.Optional(t.String()),
    request_cache: t.Optional(t.Boolean()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    search_pipeline: t.Optional(
      t.String({
        description: 'Customizable sequence of processing stages applied to search queries.',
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
    seq_no_primary_term: t.Optional(t.Boolean()),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    sort: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    stats: t.Optional(t.Array(t.String())),
    stored_fields: t.Optional(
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    suggest_field: t.Optional(
      t.String({
        description:
          'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
      }),
    ),
    suggest_mode: t.Optional(t.UnionEnum(['always', 'missing', 'popular'], { default: undefined })),
    suggest_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    suggest_text: t.Optional(t.String()),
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
    track_scores: t.Optional(t.Boolean()),
    track_total_hits: t.Optional(
      t.Union(
        [
          t.Boolean({ title: 'enabled' }),
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'count' }),
        ],
        {
          description:
            'The number of hits matching the query. When `true`, the exact\nnumber of hits is returned at the cost of some performance. When `false`, the\nresponse does not include the total number of hits matching the query.\nDefault is `10,000` hits.',
        },
      ),
    ),
    typed_keys: t.Optional(t.Boolean()),
    verbose_pipeline: t.Optional(t.Boolean()),
    version: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  search0Body: t.Object(
    {
      aggregations: t.Optional(
        t.Record(t.String(), CommonAggregationsAggregationContainerSchema, {
          description: 'Defines the aggregations that are run as part of the search request.',
        }),
      ),
      aggs: t.Optional(
        t.Record(t.String(), CommonAggregationsAggregationContainerSchema, {
          description: 'Defines the aggregations that are run as part of the search request.',
        }),
      ),
      collapse: t.Optional(CoreSearchFieldCollapseSchema),
      explain: t.Optional(
        t.Boolean({
          description:
            'If `true`, returns detailed information about score computation as part of a hit.',
        }),
      ),
      ext: t.Optional(
        t.Object(
          {},
          { description: 'Configuration of search extensions defined by OpenSearch plugins.' },
        ),
      ),
      from: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        }),
      ),
      highlight: t.Optional(CoreSearchHighlightSchema),
      track_total_hits: t.Optional(CoreSearchTrackHitsSchema),
      indices_boost: t.Optional(
        t.Array(t.Record(t.String(), t.Number({ format: 'float' })), {
          description: 'Boosts the `_score` of documents from specified indexes.',
        }),
      ),
      docvalue_fields: t.Optional(
        t.Array(CommonQueryDslFieldAndFormatSchema, {
          description:
            'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
        }),
      ),
      min_score: t.Optional(
        t.Number({
          format: 'float',
          description:
            'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
        }),
      ),
      post_filter: t.Optional(CommonQueryDslQueryContainerSchema),
      profile: t.Optional(
        t.Boolean({
          description:
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        }),
      ),
      search_pipeline: t.Optional(
        t.String({
          description: 'Customizable sequence of processing stages applied to search queries.',
        }),
      ),
      verbose_pipeline: t.Optional(
        t.Boolean({ description: 'Enables or disables verbose mode for the search pipeline.' }),
      ),
      query: t.Optional(CommonQueryDslQueryContainerSchema),
      rescore: t.Optional(
        t.Union([CoreSearchRescoreSchema, t.Array(CoreSearchRescoreSchema)], {
          description:
            'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
        }),
      ),
      script_fields: t.Optional(
        t.Record(t.String(), CommonScriptFieldSchema, {
          description: 'Retrieve a script evaluation (based on different fields) for each hit.',
        }),
      ),
      search_after: t.Optional(CommonSortResultsSchema),
      size: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        }),
      ),
      slice: t.Optional(CommonSlicedScrollSchema),
      sort: t.Optional(CommonSortSchema),
      _source: t.Optional(CoreSearchSourceConfigSchema),
      fields: t.Optional(
        t.Array(CommonQueryDslFieldAndFormatSchema, {
          description:
            'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
        }),
      ),
      suggest: t.Optional(CoreSearchSuggesterSchema),
      terminate_after: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
        }),
      ),
      timeout: t.Optional(
        t.String({
          description:
            'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
        }),
      ),
      track_scores: t.Optional(
        t.Boolean({
          description:
            'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
        }),
      ),
      include_named_queries_score: t.Optional(
        t.Boolean({
          description: 'Whether to return scores with named queries. Default is false.',
        }),
      ),
      version: t.Optional(
        t.Boolean({ description: 'If `true`, returns document version as part of a hit.' }),
      ),
      seq_no_primary_term: t.Optional(
        t.Boolean({
          description:
            'If `true`, returns sequence number and primary term of the last modification of each hit.',
        }),
      ),
      stored_fields: t.Optional(CommonFieldsSchema),
      pit: t.Optional(CoreSearchPointInTimeReferenceSchema),
      stats: t.Optional(
        t.Array(t.String(), {
          description:
            'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
        }),
      ),
      derived: t.Optional(t.Record(t.String(), CommonDerivedFieldSchema)),
    },
    { title: 'SearchRequestBody', description: 'The search definition using the Query DSL' },
  ),
  search1Query: t.Object({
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    _source_includes: t.Optional(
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    allow_no_indices: t.Optional(t.Boolean()),
    allow_partial_search_results: t.Optional(t.Boolean({ default: true })),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    analyzer: t.Optional(t.String()),
    batched_reduce_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 512 }),
    ),
    cancel_after_time_interval: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    docvalue_fields: t.Optional(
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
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
    explain: t.Optional(t.Boolean()),
    from: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    include_named_queries_score: t.Optional(
      t.Boolean({
        description:
          'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
        default: false,
      }),
    ),
    index: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
      }),
    ),
    lenient: t.Optional(t.Boolean()),
    max_concurrent_shard_requests: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
    phase_took: t.Optional(t.Boolean({ default: false })),
    pre_filter_shard_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    preference: t.Optional(t.String({ default: 'random' })),
    q: t.Optional(t.String()),
    request_cache: t.Optional(t.Boolean()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    search_pipeline: t.Optional(
      t.String({
        description: 'Customizable sequence of processing stages applied to search queries.',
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
    seq_no_primary_term: t.Optional(t.Boolean()),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    sort: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    stats: t.Optional(t.Array(t.String())),
    stored_fields: t.Optional(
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    suggest_field: t.Optional(
      t.String({
        description:
          'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
      }),
    ),
    suggest_mode: t.Optional(t.UnionEnum(['always', 'missing', 'popular'], { default: undefined })),
    suggest_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    suggest_text: t.Optional(t.String()),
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
    track_scores: t.Optional(t.Boolean()),
    track_total_hits: t.Optional(
      t.Union(
        [
          t.Boolean({ title: 'enabled' }),
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'count' }),
        ],
        {
          description:
            'The number of hits matching the query. When `true`, the exact\nnumber of hits is returned at the cost of some performance. When `false`, the\nresponse does not include the total number of hits matching the query.\nDefault is `10,000` hits.',
        },
      ),
    ),
    typed_keys: t.Optional(t.Boolean()),
    verbose_pipeline: t.Optional(t.Boolean()),
    version: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  search1Body: t.Object(
    {
      aggregations: t.Optional(
        t.Record(t.String(), CommonAggregationsAggregationContainerSchema, {
          description: 'Defines the aggregations that are run as part of the search request.',
        }),
      ),
      aggs: t.Optional(
        t.Record(t.String(), CommonAggregationsAggregationContainerSchema, {
          description: 'Defines the aggregations that are run as part of the search request.',
        }),
      ),
      collapse: t.Optional(CoreSearchFieldCollapseSchema),
      explain: t.Optional(
        t.Boolean({
          description:
            'If `true`, returns detailed information about score computation as part of a hit.',
        }),
      ),
      ext: t.Optional(
        t.Object(
          {},
          { description: 'Configuration of search extensions defined by OpenSearch plugins.' },
        ),
      ),
      from: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        }),
      ),
      highlight: t.Optional(CoreSearchHighlightSchema),
      track_total_hits: t.Optional(CoreSearchTrackHitsSchema),
      indices_boost: t.Optional(
        t.Array(t.Record(t.String(), t.Number({ format: 'float' })), {
          description: 'Boosts the `_score` of documents from specified indexes.',
        }),
      ),
      docvalue_fields: t.Optional(
        t.Array(CommonQueryDslFieldAndFormatSchema, {
          description:
            'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
        }),
      ),
      min_score: t.Optional(
        t.Number({
          format: 'float',
          description:
            'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
        }),
      ),
      post_filter: t.Optional(CommonQueryDslQueryContainerSchema),
      profile: t.Optional(
        t.Boolean({
          description:
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        }),
      ),
      search_pipeline: t.Optional(
        t.String({
          description: 'Customizable sequence of processing stages applied to search queries.',
        }),
      ),
      verbose_pipeline: t.Optional(
        t.Boolean({ description: 'Enables or disables verbose mode for the search pipeline.' }),
      ),
      query: t.Optional(CommonQueryDslQueryContainerSchema),
      rescore: t.Optional(
        t.Union([CoreSearchRescoreSchema, t.Array(CoreSearchRescoreSchema)], {
          description:
            'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
        }),
      ),
      script_fields: t.Optional(
        t.Record(t.String(), CommonScriptFieldSchema, {
          description: 'Retrieve a script evaluation (based on different fields) for each hit.',
        }),
      ),
      search_after: t.Optional(CommonSortResultsSchema),
      size: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        }),
      ),
      slice: t.Optional(CommonSlicedScrollSchema),
      sort: t.Optional(CommonSortSchema),
      _source: t.Optional(CoreSearchSourceConfigSchema),
      fields: t.Optional(
        t.Array(CommonQueryDslFieldAndFormatSchema, {
          description:
            'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
        }),
      ),
      suggest: t.Optional(CoreSearchSuggesterSchema),
      terminate_after: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
        }),
      ),
      timeout: t.Optional(
        t.String({
          description:
            'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
        }),
      ),
      track_scores: t.Optional(
        t.Boolean({
          description:
            'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
        }),
      ),
      include_named_queries_score: t.Optional(
        t.Boolean({
          description: 'Whether to return scores with named queries. Default is false.',
        }),
      ),
      version: t.Optional(
        t.Boolean({ description: 'If `true`, returns document version as part of a hit.' }),
      ),
      seq_no_primary_term: t.Optional(
        t.Boolean({
          description:
            'If `true`, returns sequence number and primary term of the last modification of each hit.',
        }),
      ),
      stored_fields: t.Optional(CommonFieldsSchema),
      pit: t.Optional(CoreSearchPointInTimeReferenceSchema),
      stats: t.Optional(
        t.Array(t.String(), {
          description:
            'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
        }),
      ),
      derived: t.Optional(t.Record(t.String(), CommonDerivedFieldSchema)),
    },
    { title: 'SearchRequestBody', description: 'The search definition using the Query DSL' },
  ),
  searchPipelineGet0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  searchPipelineGet1Params: t.Object({ id: t.String() }),
  searchPipelineGet1Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  searchPipelinePut0Params: t.Object({ id: t.String() }),
  searchPipelinePut0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  searchPipelinePut0Response200: t.Object({ acknowledged: t.Optional(t.Boolean()) }),
  searchPipelineDelete0Params: t.Object({ id: t.String() }),
  searchPipelineDelete0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  searchPipelineDelete0Response200: t.Object({ acknowledged: t.Optional(t.Boolean()) }),
  deletePit0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  deletePit0Body: t.Object(
    { pit_id: t.Array(t.String()) },
    { description: 'The point-in-time ids to be deleted' },
  ),
  deletePit0Response200: t.Object({ pits: t.Optional(t.Array(CorePitDeletedPitSchema)) }),
  getAllPits0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  getAllPits0Response200: t.Object({ pits: t.Optional(t.Array(CorePitPitDetailSchema)) }),
  deleteAllPits0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  deleteAllPits0Response200: t.Object({ pits: t.Optional(t.Array(CorePitDeletedPitSchema)) }),
  scroll0Query: t.Object({
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    scroll_id: t.Optional(t.String()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  scroll0Body: t.Object({
    scroll: t.Optional(CommonDurationSchema),
    scroll_id: t.Optional(CommonScrollIdSchema),
  }),
  scroll1Query: t.Object({
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    scroll_id: t.Optional(t.String()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  scroll1Body: t.Object({
    scroll: t.Optional(CommonDurationSchema),
    scroll_id: t.Optional(CommonScrollIdSchema),
  }),
  clearScroll0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  clearScroll0Body: t.Object(
    { scroll_id: t.Optional(CommonScrollIdsSchema) },
    {
      description:
        'A comma-separated list of scroll IDs to clear if none was specified using the `scroll_id` parameter',
    },
  ),
  clearScroll0Response200: t.Object({
    succeeded: t.Boolean(),
    num_freed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  clearScroll0Response404: t.Object({
    succeeded: t.Boolean(),
    num_freed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  scroll2Params: t.Object({ scroll_id: t.String() }),
  scroll2Query: t.Object({
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    scroll_id: t.Optional(t.String()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  scroll2Body: t.Object({
    scroll: t.Optional(CommonDurationSchema),
    scroll_id: t.Optional(CommonScrollIdSchema),
  }),
  scroll3Params: t.Object({ scroll_id: t.String() }),
  scroll3Query: t.Object({
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    scroll_id: t.Optional(t.String()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  scroll3Body: t.Object({
    scroll: t.Optional(CommonDurationSchema),
    scroll_id: t.Optional(CommonScrollIdSchema),
  }),
  clearScroll1Params: t.Object({
    scroll_id: t.Union([
      t.String({ description: 'A single scroll identifier.' }),
      t.Array(t.String(), { description: 'A list of scroll identifiers.' }),
    ]),
  }),
  clearScroll1Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  clearScroll1Body: t.Object(
    { scroll_id: t.Optional(CommonScrollIdsSchema) },
    {
      description:
        'A comma-separated list of scroll IDs to clear if none was specified using the `scroll_id` parameter',
    },
  ),
  clearScroll1Response200: t.Object({
    succeeded: t.Boolean(),
    num_freed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  clearScroll1Response404: t.Object({
    succeeded: t.Boolean(),
    num_freed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  searchTemplate0Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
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
    explain: t.Optional(t.Boolean()),
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    phase_took: t.Optional(t.Boolean({ default: false })),
    preference: t.Optional(t.String({ default: 'random' })),
    profile: t.Optional(t.Boolean()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    search_pipeline: t.Optional(
      t.String({
        description: 'Customizable sequence of processing stages applied to search queries.',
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
    typed_keys: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  searchTemplate0Body: t.Object(
    {
      explain: t.Optional(
        t.Boolean({
          description:
            'If `true`, returns detailed information about score calculation as part of each hit.',
        }),
      ),
      id: t.Optional(CommonIdSchema),
      params: t.Optional(
        t.Object(
          {},
          {
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          },
        ),
      ),
      profile: t.Optional(
        t.Boolean({ description: 'If `true`, the query execution is profiled.' }),
      ),
      source: t.Optional(
        t.String({
          description:
            'An inline search template. Supports the same parameters as the search API\nrequest body. Also supports Mustache variables. If no id is specified, this\nparameter is required.',
        }),
      ),
    },
    { description: 'The search definition template and its parameters.' },
  ),
  searchTemplate0Response200: t.Intersect([
    CoreSearchSearchResultSchema,
    t.Object({
      status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    }),
  ]),
  searchTemplate1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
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
    explain: t.Optional(t.Boolean()),
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    phase_took: t.Optional(t.Boolean({ default: false })),
    preference: t.Optional(t.String({ default: 'random' })),
    profile: t.Optional(t.Boolean()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    search_pipeline: t.Optional(
      t.String({
        description: 'Customizable sequence of processing stages applied to search queries.',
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
    typed_keys: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  searchTemplate1Body: t.Object(
    {
      explain: t.Optional(
        t.Boolean({
          description:
            'If `true`, returns detailed information about score calculation as part of each hit.',
        }),
      ),
      id: t.Optional(CommonIdSchema),
      params: t.Optional(
        t.Object(
          {},
          {
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          },
        ),
      ),
      profile: t.Optional(
        t.Boolean({ description: 'If `true`, the query execution is profiled.' }),
      ),
      source: t.Optional(
        t.String({
          description:
            'An inline search template. Supports the same parameters as the search API\nrequest body. Also supports Mustache variables. If no id is specified, this\nparameter is required.',
        }),
      ),
    },
    { description: 'The search definition template and its parameters.' },
  ),
  searchTemplate1Response200: t.Intersect([
    CoreSearchSearchResultSchema,
    t.Object({
      status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    }),
  ]),
  search2Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  search2Query: t.Object({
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    _source_includes: t.Optional(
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    allow_no_indices: t.Optional(t.Boolean()),
    allow_partial_search_results: t.Optional(t.Boolean({ default: true })),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    analyzer: t.Optional(t.String()),
    batched_reduce_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 512 }),
    ),
    cancel_after_time_interval: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    docvalue_fields: t.Optional(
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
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
    explain: t.Optional(t.Boolean()),
    from: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    include_named_queries_score: t.Optional(
      t.Boolean({
        description:
          'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
        default: false,
      }),
    ),
    index: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
      }),
    ),
    lenient: t.Optional(t.Boolean()),
    max_concurrent_shard_requests: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
    phase_took: t.Optional(t.Boolean({ default: false })),
    pre_filter_shard_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    preference: t.Optional(t.String({ default: 'random' })),
    q: t.Optional(t.String()),
    request_cache: t.Optional(t.Boolean()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    search_pipeline: t.Optional(
      t.String({
        description: 'Customizable sequence of processing stages applied to search queries.',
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
    seq_no_primary_term: t.Optional(t.Boolean()),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    sort: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    stats: t.Optional(t.Array(t.String())),
    stored_fields: t.Optional(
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    suggest_field: t.Optional(
      t.String({
        description:
          'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
      }),
    ),
    suggest_mode: t.Optional(t.UnionEnum(['always', 'missing', 'popular'], { default: undefined })),
    suggest_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    suggest_text: t.Optional(t.String()),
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
    track_scores: t.Optional(t.Boolean()),
    track_total_hits: t.Optional(
      t.Union(
        [
          t.Boolean({ title: 'enabled' }),
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'count' }),
        ],
        {
          description:
            'The number of hits matching the query. When `true`, the exact\nnumber of hits is returned at the cost of some performance. When `false`, the\nresponse does not include the total number of hits matching the query.\nDefault is `10,000` hits.',
        },
      ),
    ),
    typed_keys: t.Optional(t.Boolean()),
    verbose_pipeline: t.Optional(t.Boolean()),
    version: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  search2Body: t.Object(
    {
      aggregations: t.Optional(
        t.Record(t.String(), CommonAggregationsAggregationContainerSchema, {
          description: 'Defines the aggregations that are run as part of the search request.',
        }),
      ),
      aggs: t.Optional(
        t.Record(t.String(), CommonAggregationsAggregationContainerSchema, {
          description: 'Defines the aggregations that are run as part of the search request.',
        }),
      ),
      collapse: t.Optional(CoreSearchFieldCollapseSchema),
      explain: t.Optional(
        t.Boolean({
          description:
            'If `true`, returns detailed information about score computation as part of a hit.',
        }),
      ),
      ext: t.Optional(
        t.Object(
          {},
          { description: 'Configuration of search extensions defined by OpenSearch plugins.' },
        ),
      ),
      from: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        }),
      ),
      highlight: t.Optional(CoreSearchHighlightSchema),
      track_total_hits: t.Optional(CoreSearchTrackHitsSchema),
      indices_boost: t.Optional(
        t.Array(t.Record(t.String(), t.Number({ format: 'float' })), {
          description: 'Boosts the `_score` of documents from specified indexes.',
        }),
      ),
      docvalue_fields: t.Optional(
        t.Array(CommonQueryDslFieldAndFormatSchema, {
          description:
            'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
        }),
      ),
      min_score: t.Optional(
        t.Number({
          format: 'float',
          description:
            'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
        }),
      ),
      post_filter: t.Optional(CommonQueryDslQueryContainerSchema),
      profile: t.Optional(
        t.Boolean({
          description:
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        }),
      ),
      search_pipeline: t.Optional(
        t.String({
          description: 'Customizable sequence of processing stages applied to search queries.',
        }),
      ),
      verbose_pipeline: t.Optional(
        t.Boolean({ description: 'Enables or disables verbose mode for the search pipeline.' }),
      ),
      query: t.Optional(CommonQueryDslQueryContainerSchema),
      rescore: t.Optional(
        t.Union([CoreSearchRescoreSchema, t.Array(CoreSearchRescoreSchema)], {
          description:
            'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
        }),
      ),
      script_fields: t.Optional(
        t.Record(t.String(), CommonScriptFieldSchema, {
          description: 'Retrieve a script evaluation (based on different fields) for each hit.',
        }),
      ),
      search_after: t.Optional(CommonSortResultsSchema),
      size: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        }),
      ),
      slice: t.Optional(CommonSlicedScrollSchema),
      sort: t.Optional(CommonSortSchema),
      _source: t.Optional(CoreSearchSourceConfigSchema),
      fields: t.Optional(
        t.Array(CommonQueryDslFieldAndFormatSchema, {
          description:
            'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
        }),
      ),
      suggest: t.Optional(CoreSearchSuggesterSchema),
      terminate_after: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
        }),
      ),
      timeout: t.Optional(
        t.String({
          description:
            'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
        }),
      ),
      track_scores: t.Optional(
        t.Boolean({
          description:
            'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
        }),
      ),
      include_named_queries_score: t.Optional(
        t.Boolean({
          description: 'Whether to return scores with named queries. Default is false.',
        }),
      ),
      version: t.Optional(
        t.Boolean({ description: 'If `true`, returns document version as part of a hit.' }),
      ),
      seq_no_primary_term: t.Optional(
        t.Boolean({
          description:
            'If `true`, returns sequence number and primary term of the last modification of each hit.',
        }),
      ),
      stored_fields: t.Optional(CommonFieldsSchema),
      pit: t.Optional(CoreSearchPointInTimeReferenceSchema),
      stats: t.Optional(
        t.Array(t.String(), {
          description:
            'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
        }),
      ),
      derived: t.Optional(t.Record(t.String(), CommonDerivedFieldSchema)),
    },
    { title: 'SearchRequestBody', description: 'The search definition using the Query DSL' },
  ),
  search3Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  search3Query: t.Object({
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    _source_includes: t.Optional(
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    allow_no_indices: t.Optional(t.Boolean()),
    allow_partial_search_results: t.Optional(t.Boolean({ default: true })),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    analyzer: t.Optional(t.String()),
    batched_reduce_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 512 }),
    ),
    cancel_after_time_interval: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    docvalue_fields: t.Optional(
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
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
    explain: t.Optional(t.Boolean()),
    from: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    include_named_queries_score: t.Optional(
      t.Boolean({
        description:
          'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
        default: false,
      }),
    ),
    index: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
      }),
    ),
    lenient: t.Optional(t.Boolean()),
    max_concurrent_shard_requests: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
    phase_took: t.Optional(t.Boolean({ default: false })),
    pre_filter_shard_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    preference: t.Optional(t.String({ default: 'random' })),
    q: t.Optional(t.String()),
    request_cache: t.Optional(t.Boolean()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    search_pipeline: t.Optional(
      t.String({
        description: 'Customizable sequence of processing stages applied to search queries.',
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
    seq_no_primary_term: t.Optional(t.Boolean()),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    sort: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    stats: t.Optional(t.Array(t.String())),
    stored_fields: t.Optional(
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
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    suggest_field: t.Optional(
      t.String({
        description:
          'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
      }),
    ),
    suggest_mode: t.Optional(t.UnionEnum(['always', 'missing', 'popular'], { default: undefined })),
    suggest_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    suggest_text: t.Optional(t.String()),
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
    track_scores: t.Optional(t.Boolean()),
    track_total_hits: t.Optional(
      t.Union(
        [
          t.Boolean({ title: 'enabled' }),
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'count' }),
        ],
        {
          description:
            'The number of hits matching the query. When `true`, the exact\nnumber of hits is returned at the cost of some performance. When `false`, the\nresponse does not include the total number of hits matching the query.\nDefault is `10,000` hits.',
        },
      ),
    ),
    typed_keys: t.Optional(t.Boolean()),
    verbose_pipeline: t.Optional(t.Boolean()),
    version: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  search3Body: t.Object(
    {
      aggregations: t.Optional(
        t.Record(t.String(), CommonAggregationsAggregationContainerSchema, {
          description: 'Defines the aggregations that are run as part of the search request.',
        }),
      ),
      aggs: t.Optional(
        t.Record(t.String(), CommonAggregationsAggregationContainerSchema, {
          description: 'Defines the aggregations that are run as part of the search request.',
        }),
      ),
      collapse: t.Optional(CoreSearchFieldCollapseSchema),
      explain: t.Optional(
        t.Boolean({
          description:
            'If `true`, returns detailed information about score computation as part of a hit.',
        }),
      ),
      ext: t.Optional(
        t.Object(
          {},
          { description: 'Configuration of search extensions defined by OpenSearch plugins.' },
        ),
      ),
      from: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        }),
      ),
      highlight: t.Optional(CoreSearchHighlightSchema),
      track_total_hits: t.Optional(CoreSearchTrackHitsSchema),
      indices_boost: t.Optional(
        t.Array(t.Record(t.String(), t.Number({ format: 'float' })), {
          description: 'Boosts the `_score` of documents from specified indexes.',
        }),
      ),
      docvalue_fields: t.Optional(
        t.Array(CommonQueryDslFieldAndFormatSchema, {
          description:
            'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
        }),
      ),
      min_score: t.Optional(
        t.Number({
          format: 'float',
          description:
            'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
        }),
      ),
      post_filter: t.Optional(CommonQueryDslQueryContainerSchema),
      profile: t.Optional(
        t.Boolean({
          description:
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        }),
      ),
      search_pipeline: t.Optional(
        t.String({
          description: 'Customizable sequence of processing stages applied to search queries.',
        }),
      ),
      verbose_pipeline: t.Optional(
        t.Boolean({ description: 'Enables or disables verbose mode for the search pipeline.' }),
      ),
      query: t.Optional(CommonQueryDslQueryContainerSchema),
      rescore: t.Optional(
        t.Union([CoreSearchRescoreSchema, t.Array(CoreSearchRescoreSchema)], {
          description:
            'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
        }),
      ),
      script_fields: t.Optional(
        t.Record(t.String(), CommonScriptFieldSchema, {
          description: 'Retrieve a script evaluation (based on different fields) for each hit.',
        }),
      ),
      search_after: t.Optional(CommonSortResultsSchema),
      size: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        }),
      ),
      slice: t.Optional(CommonSlicedScrollSchema),
      sort: t.Optional(CommonSortSchema),
      _source: t.Optional(CoreSearchSourceConfigSchema),
      fields: t.Optional(
        t.Array(CommonQueryDslFieldAndFormatSchema, {
          description:
            'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
        }),
      ),
      suggest: t.Optional(CoreSearchSuggesterSchema),
      terminate_after: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
        }),
      ),
      timeout: t.Optional(
        t.String({
          description:
            'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
        }),
      ),
      track_scores: t.Optional(
        t.Boolean({
          description:
            'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
        }),
      ),
      include_named_queries_score: t.Optional(
        t.Boolean({
          description: 'Whether to return scores with named queries. Default is false.',
        }),
      ),
      version: t.Optional(
        t.Boolean({ description: 'If `true`, returns document version as part of a hit.' }),
      ),
      seq_no_primary_term: t.Optional(
        t.Boolean({
          description:
            'If `true`, returns sequence number and primary term of the last modification of each hit.',
        }),
      ),
      stored_fields: t.Optional(CommonFieldsSchema),
      pit: t.Optional(CoreSearchPointInTimeReferenceSchema),
      stats: t.Optional(
        t.Array(t.String(), {
          description:
            'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
        }),
      ),
      derived: t.Optional(t.Record(t.String(), CommonDerivedFieldSchema)),
    },
    { title: 'SearchRequestBody', description: 'The search definition using the Query DSL' },
  ),
  createPit0Params: t.Object({
    alias: t.Array(t.String(), {
      description:
        'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
    }),
  }),
  createPit0Query: t.Object({
    allow_partial_pit_creation: t.Optional(
      t.Boolean({ description: 'Allow if point in time can be created with partial failures.' }),
    ),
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
    keep_alive: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    preference: t.Optional(
      t.String({
        description: 'Specify the node or shard the operation should be performed on.',
        default: 'random',
      }),
    ),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  createPit0Response200: t.Object({
    pit_id: t.Optional(t.String()),
    _shards: t.Optional(CommonShardStatisticsSchema),
    creation_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  searchTemplate2Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  searchTemplate2Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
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
    explain: t.Optional(t.Boolean()),
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    phase_took: t.Optional(t.Boolean({ default: false })),
    preference: t.Optional(t.String({ default: 'random' })),
    profile: t.Optional(t.Boolean()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    search_pipeline: t.Optional(
      t.String({
        description: 'Customizable sequence of processing stages applied to search queries.',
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
    typed_keys: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  searchTemplate2Body: t.Object(
    {
      explain: t.Optional(
        t.Boolean({
          description:
            'If `true`, returns detailed information about score calculation as part of each hit.',
        }),
      ),
      id: t.Optional(CommonIdSchema),
      params: t.Optional(
        t.Object(
          {},
          {
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          },
        ),
      ),
      profile: t.Optional(
        t.Boolean({ description: 'If `true`, the query execution is profiled.' }),
      ),
      source: t.Optional(
        t.String({
          description:
            'An inline search template. Supports the same parameters as the search API\nrequest body. Also supports Mustache variables. If no id is specified, this\nparameter is required.',
        }),
      ),
    },
    { description: 'The search definition template and its parameters.' },
  ),
  searchTemplate2Response200: t.Intersect([
    CoreSearchSearchResultSchema,
    t.Object({
      status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    }),
  ]),
  searchTemplate3Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  searchTemplate3Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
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
    explain: t.Optional(t.Boolean()),
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    phase_took: t.Optional(t.Boolean({ default: false })),
    preference: t.Optional(t.String({ default: 'random' })),
    profile: t.Optional(t.Boolean()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    scroll: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    search_pipeline: t.Optional(
      t.String({
        description: 'Customizable sequence of processing stages applied to search queries.',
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
    typed_keys: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  searchTemplate3Body: t.Object(
    {
      explain: t.Optional(
        t.Boolean({
          description:
            'If `true`, returns detailed information about score calculation as part of each hit.',
        }),
      ),
      id: t.Optional(CommonIdSchema),
      params: t.Optional(
        t.Object(
          {},
          {
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          },
        ),
      ),
      profile: t.Optional(
        t.Boolean({ description: 'If `true`, the query execution is profiled.' }),
      ),
      source: t.Optional(
        t.String({
          description:
            'An inline search template. Supports the same parameters as the search API\nrequest body. Also supports Mustache variables. If no id is specified, this\nparameter is required.',
        }),
      ),
    },
    { description: 'The search definition template and its parameters.' },
  ),
  searchTemplate3Response200: t.Intersect([
    CoreSearchSearchResultSchema,
    t.Object({
      status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    }),
  ]),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }

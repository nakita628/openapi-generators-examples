import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalSearchTypesFieldCollapseSchema,
  GlobalSearchTypesHighlightSchema,
  GlobalSearchTypesPointInTimeReferenceSchema,
  GlobalSearchTypesRescoreSchema,
  GlobalSearchTypesSourceConfigSchema,
  GlobalSearchTypesSuggesterSchema,
  GlobalSearchTypesTrackHitsSchema,
  TypesFieldsSchema,
  TypesKnnSearchSchema,
  TypesScriptFieldSchema,
  TypesSlicedScrollSchema,
  TypesSortSchema,
  TypesSortResultsSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslFieldAndFormatSchema,
  TypesQueryDslQueryContainerSchema,
} from '../../components/schemas'

export const AsyncSearchModel = {
  asyncSearchGetParams: t.Object({ id: t.String() }),
  asyncSearchGetQuery: t.Object({
    keep_alive: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    typed_keys: t.Optional(t.Boolean()),
    wait_for_completion_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    return_intermediate_results: t.Optional(t.Boolean()),
  }),
  asyncSearchDeleteParams: t.Object({ id: t.String() }),
  asyncSearchStatusParams: t.Object({ id: t.String() }),
  asyncSearchStatusQuery: t.Object({
    keep_alive: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  asyncSearchSubmitQuery: t.Object({
    wait_for_completion_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    keep_alive: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    keep_on_completion: t.Optional(t.Boolean({ default: false })),
    allow_no_indices: t.Optional(t.Boolean()),
    allow_partial_search_results: t.Optional(t.Boolean({ default: true })),
    analyzer: t.Optional(t.String()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    batched_reduce_size: t.Optional(t.Number({ default: 5 })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: false })),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    docvalue_fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    explain: t.Optional(t.Boolean()),
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    lenient: t.Optional(t.Boolean()),
    max_concurrent_shard_requests: t.Optional(t.Number({ default: 5 })),
    preference: t.Optional(t.String({ default: 'random' })),
    request_cache: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    stats: t.Optional(t.Array(t.String())),
    stored_fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    suggest_field: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    suggest_mode: t.Optional(t.UnionEnum(['missing', 'popular', 'always'], { default: undefined })),
    suggest_size: t.Optional(t.Number()),
    suggest_text: t.Optional(t.String()),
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
    track_total_hits: t.Optional(
      t.Union([t.Boolean(), t.Number()], {
        description:
          'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
      }),
    ),
    track_scores: t.Optional(t.Boolean()),
    typed_keys: t.Optional(t.Boolean()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Boolean()),
    _source: t.Optional(
      t.Union(
        [
          t.Boolean(),
          t.Union([
            t.String({
              description:
                "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
            }),
            t.Array(
              t.String({
                description:
                  "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
              }),
            ),
          ]),
        ],
        {
          description:
            'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
        },
      ),
    ),
    _source_excludes: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    _source_includes: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    seq_no_primary_term: t.Optional(t.Boolean()),
    q: t.Optional(t.String()),
    size: t.Optional(t.Number({ default: 10 })),
    from: t.Optional(t.Number({ default: 0 })),
    sort: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  asyncSearchSubmitBody: t.Object({
    aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregationContainerSchema)),
    collapse: t.Optional(GlobalSearchTypesFieldCollapseSchema),
    explain: t.Optional(
      t.Boolean({
        description:
          'If true, returns detailed information about score computation as part of a hit.',
        default: false,
      }),
    ),
    ext: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'Configuration of search extensions defined by Elasticsearch plugins.',
      }),
    ),
    from: t.Optional(
      t.Number({
        description:
          'Starting document offset. By default, you cannot page through more than 10,000\nhits using the from and size parameters. To page through more hits, use the\nsearch_after parameter.',
        default: 0,
      }),
    ),
    highlight: t.Optional(GlobalSearchTypesHighlightSchema),
    track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
    indices_boost: t.Optional(
      t.Array(t.Record(t.String(), t.Number(), { minProperties: 1, maxProperties: 1 }), {
        description: 'Boosts the _score of documents from specified indices.',
      }),
    ),
    docvalue_fields: t.Optional(
      t.Array(TypesQueryDslFieldAndFormatSchema, {
        description:
          'Array of wildcard (*) patterns. The request returns doc values for field\nnames matching these patterns in the hits.fields property of the response.',
      }),
    ),
    knn: t.Optional(
      t.Union([TypesKnnSearchSchema, t.Array(TypesKnnSearchSchema)], {
        description: 'Defines the approximate kNN search to run.',
      }),
    ),
    min_score: t.Optional(
      t.Number({
        description:
          'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
      }),
    ),
    post_filter: t.Optional(TypesQueryDslQueryContainerSchema),
    profile: t.Optional(t.Boolean()),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    rescore: t.Optional(
      t.Union([GlobalSearchTypesRescoreSchema, t.Array(GlobalSearchTypesRescoreSchema)]),
    ),
    script_fields: t.Optional(
      t.Record(t.String(), TypesScriptFieldSchema, {
        description: 'Retrieve a script evaluation (based on different fields) for each hit.',
      }),
    ),
    search_after: t.Optional(TypesSortResultsSchema),
    size: t.Optional(
      t.Number({
        description:
          'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the from and size parameters. To page through more\nhits, use the search_after parameter.',
        default: 10,
      }),
    ),
    slice: t.Optional(TypesSlicedScrollSchema),
    sort: t.Optional(TypesSortSchema),
    _source: t.Optional(GlobalSearchTypesSourceConfigSchema),
    fields: t.Optional(
      t.Array(TypesQueryDslFieldAndFormatSchema, {
        description:
          'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
      }),
    ),
    suggest: t.Optional(GlobalSearchTypesSuggesterSchema),
    terminate_after: t.Optional(
      t.Number({
        description:
          'Maximum number of documents to collect for each shard. If a query reaches this\nlimit, Elasticsearch terminates the query early. Elasticsearch collects documents\nbefore sorting. Defaults to 0, which does not terminate query execution early.',
        default: 0,
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
      }),
    ),
    track_scores: t.Optional(
      t.Boolean({
        description:
          'If true, calculate and return document scores, even if the scores are not used for sorting.',
        default: false,
      }),
    ),
    version: t.Optional(
      t.Boolean({
        description: 'If true, returns document version as part of a hit.',
        default: false,
      }),
    ),
    seq_no_primary_term: t.Optional(
      t.Boolean({
        description:
          'If true, returns sequence number and primary term of the last modification\nof each hit. See Optimistic concurrency control.',
      }),
    ),
    stored_fields: t.Optional(TypesFieldsSchema),
    pit: t.Optional(GlobalSearchTypesPointInTimeReferenceSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    stats: t.Optional(
      t.Array(t.String(), {
        description:
          'Stats groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these stats using\nthe indices stats API.',
      }),
    ),
  }),
  asyncSearchSubmit1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  asyncSearchSubmit1Query: t.Object({
    wait_for_completion_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    keep_alive: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    keep_on_completion: t.Optional(t.Boolean({ default: false })),
    allow_no_indices: t.Optional(t.Boolean()),
    allow_partial_search_results: t.Optional(t.Boolean({ default: true })),
    analyzer: t.Optional(t.String()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    batched_reduce_size: t.Optional(t.Number({ default: 5 })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: false })),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    docvalue_fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    explain: t.Optional(t.Boolean()),
    ignore_throttled: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
    lenient: t.Optional(t.Boolean()),
    max_concurrent_shard_requests: t.Optional(t.Number({ default: 5 })),
    preference: t.Optional(t.String({ default: 'random' })),
    request_cache: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    stats: t.Optional(t.Array(t.String())),
    stored_fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    suggest_field: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    suggest_mode: t.Optional(t.UnionEnum(['missing', 'popular', 'always'], { default: undefined })),
    suggest_size: t.Optional(t.Number()),
    suggest_text: t.Optional(t.String()),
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
    track_total_hits: t.Optional(
      t.Union([t.Boolean(), t.Number()], {
        description:
          'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
      }),
    ),
    track_scores: t.Optional(t.Boolean()),
    typed_keys: t.Optional(t.Boolean()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Boolean()),
    _source: t.Optional(
      t.Union(
        [
          t.Boolean(),
          t.Union([
            t.String({
              description:
                "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
            }),
            t.Array(
              t.String({
                description:
                  "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
              }),
            ),
          ]),
        ],
        {
          description:
            'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
        },
      ),
    ),
    _source_excludes: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    _source_includes: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    seq_no_primary_term: t.Optional(t.Boolean()),
    q: t.Optional(t.String()),
    size: t.Optional(t.Number({ default: 10 })),
    from: t.Optional(t.Number({ default: 0 })),
    sort: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  asyncSearchSubmit1Body: t.Object({
    aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregationContainerSchema)),
    collapse: t.Optional(GlobalSearchTypesFieldCollapseSchema),
    explain: t.Optional(
      t.Boolean({
        description:
          'If true, returns detailed information about score computation as part of a hit.',
        default: false,
      }),
    ),
    ext: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'Configuration of search extensions defined by Elasticsearch plugins.',
      }),
    ),
    from: t.Optional(
      t.Number({
        description:
          'Starting document offset. By default, you cannot page through more than 10,000\nhits using the from and size parameters. To page through more hits, use the\nsearch_after parameter.',
        default: 0,
      }),
    ),
    highlight: t.Optional(GlobalSearchTypesHighlightSchema),
    track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
    indices_boost: t.Optional(
      t.Array(t.Record(t.String(), t.Number(), { minProperties: 1, maxProperties: 1 }), {
        description: 'Boosts the _score of documents from specified indices.',
      }),
    ),
    docvalue_fields: t.Optional(
      t.Array(TypesQueryDslFieldAndFormatSchema, {
        description:
          'Array of wildcard (*) patterns. The request returns doc values for field\nnames matching these patterns in the hits.fields property of the response.',
      }),
    ),
    knn: t.Optional(
      t.Union([TypesKnnSearchSchema, t.Array(TypesKnnSearchSchema)], {
        description: 'Defines the approximate kNN search to run.',
      }),
    ),
    min_score: t.Optional(
      t.Number({
        description:
          'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
      }),
    ),
    post_filter: t.Optional(TypesQueryDslQueryContainerSchema),
    profile: t.Optional(t.Boolean()),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    rescore: t.Optional(
      t.Union([GlobalSearchTypesRescoreSchema, t.Array(GlobalSearchTypesRescoreSchema)]),
    ),
    script_fields: t.Optional(
      t.Record(t.String(), TypesScriptFieldSchema, {
        description: 'Retrieve a script evaluation (based on different fields) for each hit.',
      }),
    ),
    search_after: t.Optional(TypesSortResultsSchema),
    size: t.Optional(
      t.Number({
        description:
          'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the from and size parameters. To page through more\nhits, use the search_after parameter.',
        default: 10,
      }),
    ),
    slice: t.Optional(TypesSlicedScrollSchema),
    sort: t.Optional(TypesSortSchema),
    _source: t.Optional(GlobalSearchTypesSourceConfigSchema),
    fields: t.Optional(
      t.Array(TypesQueryDslFieldAndFormatSchema, {
        description:
          'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
      }),
    ),
    suggest: t.Optional(GlobalSearchTypesSuggesterSchema),
    terminate_after: t.Optional(
      t.Number({
        description:
          'Maximum number of documents to collect for each shard. If a query reaches this\nlimit, Elasticsearch terminates the query early. Elasticsearch collects documents\nbefore sorting. Defaults to 0, which does not terminate query execution early.',
        default: 0,
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
      }),
    ),
    track_scores: t.Optional(
      t.Boolean({
        description:
          'If true, calculate and return document scores, even if the scores are not used for sorting.',
        default: false,
      }),
    ),
    version: t.Optional(
      t.Boolean({
        description: 'If true, returns document version as part of a hit.',
        default: false,
      }),
    ),
    seq_no_primary_term: t.Optional(
      t.Boolean({
        description:
          'If true, returns sequence number and primary term of the last modification\nof each hit. See Optimistic concurrency control.',
      }),
    ),
    stored_fields: t.Optional(TypesFieldsSchema),
    pit: t.Optional(GlobalSearchTypesPointInTimeReferenceSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    stats: t.Optional(
      t.Array(t.String(), {
        description:
          'Stats groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these stats using\nthe indices stats API.',
      }),
    ),
  }),
} as const

export type AsyncSearchModel = {
  [k in keyof typeof AsyncSearchModel]: UnwrapSchema<(typeof AsyncSearchModel)[k]>
}

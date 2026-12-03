import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalSearchTypesFieldCollapseSchema,
  GlobalSearchTypesHighlightSchema,
  GlobalSearchTypesHitsMetadataSchema,
  GlobalSearchTypesPointInTimeReferenceSchema,
  GlobalSearchTypesProfileSchema,
  GlobalSearchTypesRescoreSchema,
  GlobalSearchTypesSourceConfigSchema,
  GlobalSearchTypesSuggestSchema,
  GlobalSearchTypesSuggesterSchema,
  GlobalSearchTypesTrackHitsSchema,
  TypesClusterStatisticsSchema,
  TypesDurationSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesKnnSearchSchema,
  TypesRankContainerSchema,
  TypesRetrieverContainerSchema,
  TypesScriptFieldSchema,
  TypesScriptSourceSchema,
  TypesScrollIdSchema,
  TypesScrollIdsSchema,
  TypesShardStatisticsSchema,
  TypesSlicedScrollSchema,
  TypesSortSchema,
  TypesSortResultsSchema,
  TypesAggregationsAggregateSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslFieldAndFormatSchema,
  TypesQueryDslQueryContainerSchema,
} from '../../components/schemas'

export const SearchModel = {
  scrollQuery: t.Object({
    scroll: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    scroll_id: t.Optional(t.String()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
  }),
  scrollBody: t.Object({ scroll: t.Optional(TypesDurationSchema), scroll_id: TypesScrollIdSchema }),
  scroll1Query: t.Object({
    scroll: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    scroll_id: t.Optional(t.String()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
  }),
  scroll1Body: t.Object({
    scroll: t.Optional(TypesDurationSchema),
    scroll_id: TypesScrollIdSchema,
  }),
  clearScrollBody: t.Object({ scroll_id: t.Optional(TypesScrollIdsSchema) }),
  clearScrollResponse200: t.Object({
    succeeded: t.Boolean({
      description:
        'If `true`, the request succeeded.\nThis does not indicate whether any scrolling search requests were cleared.',
    }),
    num_freed: t.Number({ description: 'The number of scrolling search requests cleared.' }),
  }),
  clearScrollResponse404: t.Object({ succeeded: t.Boolean(), num_freed: t.Number() }),
  scroll2Params: t.Object({ scroll_id: t.String() }),
  scroll2Query: t.Object({
    scroll: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    scroll_id: t.Optional(t.String()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
  }),
  scroll2Body: t.Object({
    scroll: t.Optional(TypesDurationSchema),
    scroll_id: TypesScrollIdSchema,
  }),
  scroll3Params: t.Object({ scroll_id: t.String() }),
  scroll3Query: t.Object({
    scroll: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    scroll_id: t.Optional(t.String()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
  }),
  scroll3Body: t.Object({
    scroll: t.Optional(TypesDurationSchema),
    scroll_id: TypesScrollIdSchema,
  }),
  clearScroll1Params: t.Object({ scroll_id: t.Union([t.String(), t.Array(t.String())]) }),
  clearScroll1Body: t.Object({ scroll_id: t.Optional(TypesScrollIdsSchema) }),
  clearScroll1Response200: t.Object({
    succeeded: t.Boolean({
      description:
        'If `true`, the request succeeded.\nThis does not indicate whether any scrolling search requests were cleared.',
    }),
    num_freed: t.Number({ description: 'The number of scrolling search requests cleared.' }),
  }),
  clearScroll1Response404: t.Object({ succeeded: t.Boolean(), num_freed: t.Number() }),
  searchQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    allow_partial_search_results: t.Optional(t.Boolean({ default: true })),
    analyzer: t.Optional(t.String()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    batched_reduce_size: t.Optional(t.Number({ default: 512 })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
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
    explain: t.Optional(t.Boolean({ default: false })),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_named_queries_score: t.Optional(t.Boolean({ default: false })),
    lenient: t.Optional(t.Boolean({ default: false })),
    max_concurrent_shard_requests: t.Optional(t.Number({ default: 5 })),
    preference: t.Optional(t.String()),
    pre_filter_shard_size: t.Optional(t.Number()),
    request_cache: t.Optional(t.Boolean()),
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
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    stats: t.Optional(t.Union([t.Array(t.String()), t.String()])),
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
    terminate_after: t.Optional(t.Number({ default: 0 })),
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
    track_scores: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Boolean({ default: false })),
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
    _source_exclude_vectors: t.Optional(t.Boolean({ default: false })),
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
  searchBody: t.Object({
    aggregations: t.Optional(
      t.Record(t.String(), TypesAggregationsAggregationContainerSchema, {
        externalDocs: {
          url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
        },
        description: 'Defines the aggregations that are run as part of the search request.',
      }),
    ),
    collapse: t.Optional(GlobalSearchTypesFieldCollapseSchema),
    explain: t.Optional(
      t.Boolean({
        description:
          'If `true`, the request returns detailed information about score computation as part of a hit.',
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
          'The starting document offset, which must be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 0,
      }),
    ),
    highlight: t.Optional(GlobalSearchTypesHighlightSchema),
    track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
    indices_boost: t.Optional(
      t.Array(t.Record(t.String(), t.Number(), { minProperties: 1, maxProperties: 1 }), {
        externalDocs: {
          url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
        },
        description:
          'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
      }),
    ),
    docvalue_fields: t.Optional(
      t.Array(TypesQueryDslFieldAndFormatSchema, {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#docvalue-fields',
        },
        description:
          'An array of wildcard (`*`) field patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
      }),
    ),
    knn: t.Optional(
      t.Union([TypesKnnSearchSchema, t.Array(TypesKnnSearchSchema)], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
        },
        description: 'The approximate kNN search to run.',
      }),
    ),
    rank: t.Optional(TypesRankContainerSchema),
    min_score: t.Optional(
      t.Number({
        description:
          'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
      }),
    ),
    post_filter: t.Optional(TypesQueryDslQueryContainerSchema),
    profile: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
        },
        description:
          'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        default: false,
      }),
    ),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    rescore: t.Optional(
      t.Union([GlobalSearchTypesRescoreSchema, t.Array(GlobalSearchTypesRescoreSchema)], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
        },
        description:
          'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
      }),
    ),
    retriever: t.Optional(TypesRetrieverContainerSchema),
    script_fields: t.Optional(
      t.Record(t.String(), TypesScriptFieldSchema, {
        description: 'Retrieve a script evaluation (based on different fields) for each hit.',
      }),
    ),
    search_after: t.Optional(TypesSortResultsSchema),
    size: t.Optional(
      t.Number({
        description:
          'The number of hits to return, which must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` property.',
        default: 10,
      }),
    ),
    slice: t.Optional(TypesSlicedScrollSchema),
    sort: t.Optional(TypesSortSchema),
    _source: t.Optional(GlobalSearchTypesSourceConfigSchema),
    fields: t.Optional(
      t.Array(TypesQueryDslFieldAndFormatSchema, {
        description:
          'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
      }),
    ),
    suggest: t.Optional(GlobalSearchTypesSuggesterSchema),
    terminate_after: t.Optional(
      t.Number({
        description:
          'The maximum number of documents to collect for each shard.\nIf a query reaches this limit, Elasticsearch terminates the query early.\nElasticsearch collects documents before sorting.\n\nIMPORTANT: Use with caution.\nElasticsearch applies this property to each shard handling the request.\nWhen possible, let Elasticsearch perform early termination automatically.\nAvoid specifying this property for requests that target data streams with backing indices across multiple data tiers.\n\nIf set to `0` (default), the query does not terminate early.',
        default: 0,
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'The period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
      }),
    ),
    track_scores: t.Optional(
      t.Boolean({
        description:
          'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
        default: false,
      }),
    ),
    version: t.Optional(
      t.Boolean({
        description: 'If `true`, the request returns the document version as part of a hit.',
        default: false,
      }),
    ),
    seq_no_primary_term: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/optimistic-concurrency-control',
        },
        description:
          'If `true`, the request returns sequence number and primary term of the last modification of each hit.',
      }),
    ),
    stored_fields: t.Optional(TypesFieldsSchema),
    pit: t.Optional(GlobalSearchTypesPointInTimeReferenceSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    stats: t.Optional(
      t.Array(t.String(), {
        description:
          'The stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indices stats API.',
      }),
    ),
  }),
  search1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    allow_partial_search_results: t.Optional(t.Boolean({ default: true })),
    analyzer: t.Optional(t.String()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    batched_reduce_size: t.Optional(t.Number({ default: 512 })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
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
    explain: t.Optional(t.Boolean({ default: false })),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_named_queries_score: t.Optional(t.Boolean({ default: false })),
    lenient: t.Optional(t.Boolean({ default: false })),
    max_concurrent_shard_requests: t.Optional(t.Number({ default: 5 })),
    preference: t.Optional(t.String()),
    pre_filter_shard_size: t.Optional(t.Number()),
    request_cache: t.Optional(t.Boolean()),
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
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    stats: t.Optional(t.Union([t.Array(t.String()), t.String()])),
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
    terminate_after: t.Optional(t.Number({ default: 0 })),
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
    track_scores: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Boolean({ default: false })),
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
    _source_exclude_vectors: t.Optional(t.Boolean({ default: false })),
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
  search1Body: t.Object({
    aggregations: t.Optional(
      t.Record(t.String(), TypesAggregationsAggregationContainerSchema, {
        externalDocs: {
          url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
        },
        description: 'Defines the aggregations that are run as part of the search request.',
      }),
    ),
    collapse: t.Optional(GlobalSearchTypesFieldCollapseSchema),
    explain: t.Optional(
      t.Boolean({
        description:
          'If `true`, the request returns detailed information about score computation as part of a hit.',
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
          'The starting document offset, which must be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 0,
      }),
    ),
    highlight: t.Optional(GlobalSearchTypesHighlightSchema),
    track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
    indices_boost: t.Optional(
      t.Array(t.Record(t.String(), t.Number(), { minProperties: 1, maxProperties: 1 }), {
        externalDocs: {
          url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
        },
        description:
          'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
      }),
    ),
    docvalue_fields: t.Optional(
      t.Array(TypesQueryDslFieldAndFormatSchema, {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#docvalue-fields',
        },
        description:
          'An array of wildcard (`*`) field patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
      }),
    ),
    knn: t.Optional(
      t.Union([TypesKnnSearchSchema, t.Array(TypesKnnSearchSchema)], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
        },
        description: 'The approximate kNN search to run.',
      }),
    ),
    rank: t.Optional(TypesRankContainerSchema),
    min_score: t.Optional(
      t.Number({
        description:
          'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
      }),
    ),
    post_filter: t.Optional(TypesQueryDslQueryContainerSchema),
    profile: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
        },
        description:
          'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        default: false,
      }),
    ),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    rescore: t.Optional(
      t.Union([GlobalSearchTypesRescoreSchema, t.Array(GlobalSearchTypesRescoreSchema)], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
        },
        description:
          'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
      }),
    ),
    retriever: t.Optional(TypesRetrieverContainerSchema),
    script_fields: t.Optional(
      t.Record(t.String(), TypesScriptFieldSchema, {
        description: 'Retrieve a script evaluation (based on different fields) for each hit.',
      }),
    ),
    search_after: t.Optional(TypesSortResultsSchema),
    size: t.Optional(
      t.Number({
        description:
          'The number of hits to return, which must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` property.',
        default: 10,
      }),
    ),
    slice: t.Optional(TypesSlicedScrollSchema),
    sort: t.Optional(TypesSortSchema),
    _source: t.Optional(GlobalSearchTypesSourceConfigSchema),
    fields: t.Optional(
      t.Array(TypesQueryDslFieldAndFormatSchema, {
        description:
          'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
      }),
    ),
    suggest: t.Optional(GlobalSearchTypesSuggesterSchema),
    terminate_after: t.Optional(
      t.Number({
        description:
          'The maximum number of documents to collect for each shard.\nIf a query reaches this limit, Elasticsearch terminates the query early.\nElasticsearch collects documents before sorting.\n\nIMPORTANT: Use with caution.\nElasticsearch applies this property to each shard handling the request.\nWhen possible, let Elasticsearch perform early termination automatically.\nAvoid specifying this property for requests that target data streams with backing indices across multiple data tiers.\n\nIf set to `0` (default), the query does not terminate early.',
        default: 0,
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'The period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
      }),
    ),
    track_scores: t.Optional(
      t.Boolean({
        description:
          'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
        default: false,
      }),
    ),
    version: t.Optional(
      t.Boolean({
        description: 'If `true`, the request returns the document version as part of a hit.',
        default: false,
      }),
    ),
    seq_no_primary_term: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/optimistic-concurrency-control',
        },
        description:
          'If `true`, the request returns sequence number and primary term of the last modification of each hit.',
      }),
    ),
    stored_fields: t.Optional(TypesFieldsSchema),
    pit: t.Optional(GlobalSearchTypesPointInTimeReferenceSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    stats: t.Optional(
      t.Array(t.String(), {
        description:
          'The stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indices stats API.',
      }),
    ),
  }),
  search2Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  search2Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    allow_partial_search_results: t.Optional(t.Boolean({ default: true })),
    analyzer: t.Optional(t.String()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    batched_reduce_size: t.Optional(t.Number({ default: 512 })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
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
    explain: t.Optional(t.Boolean({ default: false })),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_named_queries_score: t.Optional(t.Boolean({ default: false })),
    lenient: t.Optional(t.Boolean({ default: false })),
    max_concurrent_shard_requests: t.Optional(t.Number({ default: 5 })),
    preference: t.Optional(t.String()),
    pre_filter_shard_size: t.Optional(t.Number()),
    request_cache: t.Optional(t.Boolean()),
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
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    stats: t.Optional(t.Union([t.Array(t.String()), t.String()])),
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
    terminate_after: t.Optional(t.Number({ default: 0 })),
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
    track_scores: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Boolean({ default: false })),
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
    _source_exclude_vectors: t.Optional(t.Boolean({ default: false })),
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
  search2Body: t.Object({
    aggregations: t.Optional(
      t.Record(t.String(), TypesAggregationsAggregationContainerSchema, {
        externalDocs: {
          url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
        },
        description: 'Defines the aggregations that are run as part of the search request.',
      }),
    ),
    collapse: t.Optional(GlobalSearchTypesFieldCollapseSchema),
    explain: t.Optional(
      t.Boolean({
        description:
          'If `true`, the request returns detailed information about score computation as part of a hit.',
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
          'The starting document offset, which must be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 0,
      }),
    ),
    highlight: t.Optional(GlobalSearchTypesHighlightSchema),
    track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
    indices_boost: t.Optional(
      t.Array(t.Record(t.String(), t.Number(), { minProperties: 1, maxProperties: 1 }), {
        externalDocs: {
          url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
        },
        description:
          'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
      }),
    ),
    docvalue_fields: t.Optional(
      t.Array(TypesQueryDslFieldAndFormatSchema, {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#docvalue-fields',
        },
        description:
          'An array of wildcard (`*`) field patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
      }),
    ),
    knn: t.Optional(
      t.Union([TypesKnnSearchSchema, t.Array(TypesKnnSearchSchema)], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
        },
        description: 'The approximate kNN search to run.',
      }),
    ),
    rank: t.Optional(TypesRankContainerSchema),
    min_score: t.Optional(
      t.Number({
        description:
          'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
      }),
    ),
    post_filter: t.Optional(TypesQueryDslQueryContainerSchema),
    profile: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
        },
        description:
          'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        default: false,
      }),
    ),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    rescore: t.Optional(
      t.Union([GlobalSearchTypesRescoreSchema, t.Array(GlobalSearchTypesRescoreSchema)], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
        },
        description:
          'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
      }),
    ),
    retriever: t.Optional(TypesRetrieverContainerSchema),
    script_fields: t.Optional(
      t.Record(t.String(), TypesScriptFieldSchema, {
        description: 'Retrieve a script evaluation (based on different fields) for each hit.',
      }),
    ),
    search_after: t.Optional(TypesSortResultsSchema),
    size: t.Optional(
      t.Number({
        description:
          'The number of hits to return, which must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` property.',
        default: 10,
      }),
    ),
    slice: t.Optional(TypesSlicedScrollSchema),
    sort: t.Optional(TypesSortSchema),
    _source: t.Optional(GlobalSearchTypesSourceConfigSchema),
    fields: t.Optional(
      t.Array(TypesQueryDslFieldAndFormatSchema, {
        description:
          'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
      }),
    ),
    suggest: t.Optional(GlobalSearchTypesSuggesterSchema),
    terminate_after: t.Optional(
      t.Number({
        description:
          'The maximum number of documents to collect for each shard.\nIf a query reaches this limit, Elasticsearch terminates the query early.\nElasticsearch collects documents before sorting.\n\nIMPORTANT: Use with caution.\nElasticsearch applies this property to each shard handling the request.\nWhen possible, let Elasticsearch perform early termination automatically.\nAvoid specifying this property for requests that target data streams with backing indices across multiple data tiers.\n\nIf set to `0` (default), the query does not terminate early.',
        default: 0,
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'The period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
      }),
    ),
    track_scores: t.Optional(
      t.Boolean({
        description:
          'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
        default: false,
      }),
    ),
    version: t.Optional(
      t.Boolean({
        description: 'If `true`, the request returns the document version as part of a hit.',
        default: false,
      }),
    ),
    seq_no_primary_term: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/optimistic-concurrency-control',
        },
        description:
          'If `true`, the request returns sequence number and primary term of the last modification of each hit.',
      }),
    ),
    stored_fields: t.Optional(TypesFieldsSchema),
    pit: t.Optional(GlobalSearchTypesPointInTimeReferenceSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    stats: t.Optional(
      t.Array(t.String(), {
        description:
          'The stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indices stats API.',
      }),
    ),
  }),
  search3Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  search3Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    allow_partial_search_results: t.Optional(t.Boolean({ default: true })),
    analyzer: t.Optional(t.String()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    batched_reduce_size: t.Optional(t.Number({ default: 512 })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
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
    explain: t.Optional(t.Boolean({ default: false })),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_named_queries_score: t.Optional(t.Boolean({ default: false })),
    lenient: t.Optional(t.Boolean({ default: false })),
    max_concurrent_shard_requests: t.Optional(t.Number({ default: 5 })),
    preference: t.Optional(t.String()),
    pre_filter_shard_size: t.Optional(t.Number()),
    request_cache: t.Optional(t.Boolean()),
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
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    stats: t.Optional(t.Union([t.Array(t.String()), t.String()])),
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
    terminate_after: t.Optional(t.Number({ default: 0 })),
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
    track_scores: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Boolean({ default: false })),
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
    _source_exclude_vectors: t.Optional(t.Boolean({ default: false })),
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
  search3Body: t.Object({
    aggregations: t.Optional(
      t.Record(t.String(), TypesAggregationsAggregationContainerSchema, {
        externalDocs: {
          url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
        },
        description: 'Defines the aggregations that are run as part of the search request.',
      }),
    ),
    collapse: t.Optional(GlobalSearchTypesFieldCollapseSchema),
    explain: t.Optional(
      t.Boolean({
        description:
          'If `true`, the request returns detailed information about score computation as part of a hit.',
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
          'The starting document offset, which must be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        default: 0,
      }),
    ),
    highlight: t.Optional(GlobalSearchTypesHighlightSchema),
    track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
    indices_boost: t.Optional(
      t.Array(t.Record(t.String(), t.Number(), { minProperties: 1, maxProperties: 1 }), {
        externalDocs: {
          url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
        },
        description:
          'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
      }),
    ),
    docvalue_fields: t.Optional(
      t.Array(TypesQueryDslFieldAndFormatSchema, {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#docvalue-fields',
        },
        description:
          'An array of wildcard (`*`) field patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
      }),
    ),
    knn: t.Optional(
      t.Union([TypesKnnSearchSchema, t.Array(TypesKnnSearchSchema)], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
        },
        description: 'The approximate kNN search to run.',
      }),
    ),
    rank: t.Optional(TypesRankContainerSchema),
    min_score: t.Optional(
      t.Number({
        description:
          'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
      }),
    ),
    post_filter: t.Optional(TypesQueryDslQueryContainerSchema),
    profile: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
        },
        description:
          'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        default: false,
      }),
    ),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    rescore: t.Optional(
      t.Union([GlobalSearchTypesRescoreSchema, t.Array(GlobalSearchTypesRescoreSchema)], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
        },
        description:
          'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
      }),
    ),
    retriever: t.Optional(TypesRetrieverContainerSchema),
    script_fields: t.Optional(
      t.Record(t.String(), TypesScriptFieldSchema, {
        description: 'Retrieve a script evaluation (based on different fields) for each hit.',
      }),
    ),
    search_after: t.Optional(TypesSortResultsSchema),
    size: t.Optional(
      t.Number({
        description:
          'The number of hits to return, which must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` property.',
        default: 10,
      }),
    ),
    slice: t.Optional(TypesSlicedScrollSchema),
    sort: t.Optional(TypesSortSchema),
    _source: t.Optional(GlobalSearchTypesSourceConfigSchema),
    fields: t.Optional(
      t.Array(TypesQueryDslFieldAndFormatSchema, {
        description:
          'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
      }),
    ),
    suggest: t.Optional(GlobalSearchTypesSuggesterSchema),
    terminate_after: t.Optional(
      t.Number({
        description:
          'The maximum number of documents to collect for each shard.\nIf a query reaches this limit, Elasticsearch terminates the query early.\nElasticsearch collects documents before sorting.\n\nIMPORTANT: Use with caution.\nElasticsearch applies this property to each shard handling the request.\nWhen possible, let Elasticsearch perform early termination automatically.\nAvoid specifying this property for requests that target data streams with backing indices across multiple data tiers.\n\nIf set to `0` (default), the query does not terminate early.',
        default: 0,
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'The period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
      }),
    ),
    track_scores: t.Optional(
      t.Boolean({
        description:
          'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
        default: false,
      }),
    ),
    version: t.Optional(
      t.Boolean({
        description: 'If `true`, the request returns the document version as part of a hit.',
        default: false,
      }),
    ),
    seq_no_primary_term: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/optimistic-concurrency-control',
        },
        description:
          'If `true`, the request returns sequence number and primary term of the last modification of each hit.',
      }),
    ),
    stored_fields: t.Optional(TypesFieldsSchema),
    pit: t.Optional(GlobalSearchTypesPointInTimeReferenceSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    stats: t.Optional(
      t.Array(t.String(), {
        description:
          'The stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indices stats API.',
      }),
    ),
  }),
  searchTemplateQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    explain: t.Optional(t.Boolean({ default: false })),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    preference: t.Optional(t.String()),
    profile: t.Optional(t.Boolean({ default: false })),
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
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
  }),
  searchTemplateBody: t.Object({
    explain: t.Optional(
      t.Boolean({
        description:
          'If `true`, returns detailed information about score calculation as part of each hit.\nIf you specify both this and the `explain` query parameter, the API uses only the query parameter.',
        default: false,
      }),
    ),
    id: t.Optional(TypesIdSchema),
    params: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      }),
    ),
    profile: t.Optional(
      t.Boolean({ description: 'If `true`, the query execution is profiled.', default: false }),
    ),
    source: t.Optional(TypesScriptSourceSchema),
  }),
  searchTemplateResponse200: t.Object({
    took: t.Number(),
    timed_out: t.Boolean(),
    _shards: TypesShardStatisticsSchema,
    hits: GlobalSearchTypesHitsMetadataSchema,
    aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregateSchema)),
    _clusters: t.Optional(TypesClusterStatisticsSchema),
    fields: t.Optional(t.Record(t.String(), t.Object({}))),
    max_score: t.Optional(t.Number()),
    num_reduce_phases: t.Optional(t.Number()),
    profile: t.Optional(GlobalSearchTypesProfileSchema),
    pit_id: t.Optional(TypesIdSchema),
    _scroll_id: t.Optional(TypesScrollIdSchema),
    suggest: t.Optional(t.Record(t.String(), t.Array(GlobalSearchTypesSuggestSchema))),
    terminated_early: t.Optional(t.Boolean()),
  }),
  searchTemplate1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    explain: t.Optional(t.Boolean({ default: false })),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    preference: t.Optional(t.String()),
    profile: t.Optional(t.Boolean({ default: false })),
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
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
  }),
  searchTemplate1Body: t.Object({
    explain: t.Optional(
      t.Boolean({
        description:
          'If `true`, returns detailed information about score calculation as part of each hit.\nIf you specify both this and the `explain` query parameter, the API uses only the query parameter.',
        default: false,
      }),
    ),
    id: t.Optional(TypesIdSchema),
    params: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      }),
    ),
    profile: t.Optional(
      t.Boolean({ description: 'If `true`, the query execution is profiled.', default: false }),
    ),
    source: t.Optional(TypesScriptSourceSchema),
  }),
  searchTemplate1Response200: t.Object({
    took: t.Number(),
    timed_out: t.Boolean(),
    _shards: TypesShardStatisticsSchema,
    hits: GlobalSearchTypesHitsMetadataSchema,
    aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregateSchema)),
    _clusters: t.Optional(TypesClusterStatisticsSchema),
    fields: t.Optional(t.Record(t.String(), t.Object({}))),
    max_score: t.Optional(t.Number()),
    num_reduce_phases: t.Optional(t.Number()),
    profile: t.Optional(GlobalSearchTypesProfileSchema),
    pit_id: t.Optional(TypesIdSchema),
    _scroll_id: t.Optional(TypesScrollIdSchema),
    suggest: t.Optional(t.Record(t.String(), t.Array(GlobalSearchTypesSuggestSchema))),
    terminated_early: t.Optional(t.Boolean()),
  }),
  searchTemplate2Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  searchTemplate2Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    explain: t.Optional(t.Boolean({ default: false })),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    preference: t.Optional(t.String()),
    profile: t.Optional(t.Boolean({ default: false })),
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
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
  }),
  searchTemplate2Body: t.Object({
    explain: t.Optional(
      t.Boolean({
        description:
          'If `true`, returns detailed information about score calculation as part of each hit.\nIf you specify both this and the `explain` query parameter, the API uses only the query parameter.',
        default: false,
      }),
    ),
    id: t.Optional(TypesIdSchema),
    params: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      }),
    ),
    profile: t.Optional(
      t.Boolean({ description: 'If `true`, the query execution is profiled.', default: false }),
    ),
    source: t.Optional(TypesScriptSourceSchema),
  }),
  searchTemplate2Response200: t.Object({
    took: t.Number(),
    timed_out: t.Boolean(),
    _shards: TypesShardStatisticsSchema,
    hits: GlobalSearchTypesHitsMetadataSchema,
    aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregateSchema)),
    _clusters: t.Optional(TypesClusterStatisticsSchema),
    fields: t.Optional(t.Record(t.String(), t.Object({}))),
    max_score: t.Optional(t.Number()),
    num_reduce_phases: t.Optional(t.Number()),
    profile: t.Optional(GlobalSearchTypesProfileSchema),
    pit_id: t.Optional(TypesIdSchema),
    _scroll_id: t.Optional(TypesScrollIdSchema),
    suggest: t.Optional(t.Record(t.String(), t.Array(GlobalSearchTypesSuggestSchema))),
    terminated_early: t.Optional(t.Boolean()),
  }),
  searchTemplate3Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  searchTemplate3Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    explain: t.Optional(t.Boolean({ default: false })),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    preference: t.Optional(t.String()),
    profile: t.Optional(t.Boolean({ default: false })),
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
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
  }),
  searchTemplate3Body: t.Object({
    explain: t.Optional(
      t.Boolean({
        description:
          'If `true`, returns detailed information about score calculation as part of each hit.\nIf you specify both this and the `explain` query parameter, the API uses only the query parameter.',
        default: false,
      }),
    ),
    id: t.Optional(TypesIdSchema),
    params: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      }),
    ),
    profile: t.Optional(
      t.Boolean({ description: 'If `true`, the query execution is profiled.', default: false }),
    ),
    source: t.Optional(TypesScriptSourceSchema),
  }),
  searchTemplate3Response200: t.Object({
    took: t.Number(),
    timed_out: t.Boolean(),
    _shards: TypesShardStatisticsSchema,
    hits: GlobalSearchTypesHitsMetadataSchema,
    aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregateSchema)),
    _clusters: t.Optional(TypesClusterStatisticsSchema),
    fields: t.Optional(t.Record(t.String(), t.Object({}))),
    max_score: t.Optional(t.Number()),
    num_reduce_phases: t.Optional(t.Number()),
    profile: t.Optional(GlobalSearchTypesProfileSchema),
    pit_id: t.Optional(TypesIdSchema),
    _scroll_id: t.Optional(TypesScrollIdSchema),
    suggest: t.Optional(t.Record(t.String(), t.Array(GlobalSearchTypesSuggestSchema))),
    terminated_early: t.Optional(t.Boolean()),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }

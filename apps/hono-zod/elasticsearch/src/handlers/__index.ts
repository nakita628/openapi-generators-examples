import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesIndexNameSchema,
  TypesFieldSchema,
  TypesVersionNumberSchema,
  TypesSortResultsSchema,
  TypesUintSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesQueryDslQueryContainerSchema,
  TypesQueryDslOperatorSchema,
  TypesScriptSchema,
  TypesScriptSourceSchema,
  TypesNameSchema,
  GlobalSearchTypesFieldCollapseSchema,
  TypesQueryDslFieldAndFormatSchema,
  GlobalSearchTypesHighlightSchema,
  TypesFieldsSchema,
  TypesScriptFieldSchema,
  TypesSortSchema,
  GlobalSearchTypesSourceConfigSchema,
  TypesIdsSchema,
  TypesVersionTypeSchema,
  GlobalSearchTypesTrackHitsSchema,
  TypesKnnSearchSchema,
  TypesRankContainerSchema,
  GlobalSearchTypesRescoreSchema,
  TypesRetrieverContainerSchema,
  TypesSlicedScrollSchema,
  GlobalSearchTypesSuggesterSchema,
  GlobalSearchTypesPointInTimeReferenceSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesExpandWildcardSchema,
  TypesSearchTypeSchema,
  TypesSuggestModeSchema,
  TypesRefreshSchema,
  TypesWaitForActiveShardOptionsSchema,
  GlobalBulkOperationContainerSchema,
  TypesOpTypeSchema,
  GlobalBulkUpdateActionSchema,
  TypesByteSizeSchema,
  IndicesTypesIndexSettingsSchema,
  TypesUuidSchema,
  TypesAnalysisCharFilterSchema,
  TypesAnalysisTokenFilterSchema,
  TypesAnalysisTokenizerSchema,
  TypesMappingTypeMappingSchema,
  TypesMappingDynamicMappingSchema,
  TypesMappingDynamicTemplateSchema,
  TypesMappingPropertySchema,
  TypesMappingFieldNamesFieldSchema,
  TypesMappingRoutingFieldSchema,
  TypesMappingSourceFieldSchema,
  TypesLevelSchema,
  IndicesTypesAliasSchema,
  TypesConflictsSchema,
  TypesSlicesCalculationSchema,
  EqlSearchResultPositionSchema,
  TypesIndexAliasSchema,
  GlobalMsearchRequestItemSchema,
  GraphTypesHopSchema,
  GraphTypesVertexDefinitionSchema,
  GraphTypesExploreControlsSchema,
  IndicesTypesIndicesBlockOptionsSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
  IndicesTypesDownsampleConfigSchema,
  IndicesGetFeatureSchema,
  IndicesShardStoresShardStoreStatusSchema,
  TypesCommonStatsFlagSchema,
  GlobalKnnEvalKnnEvalQuerySourceSchema,
  GlobalKnnEvalKnnEvalSettingsSchema,
  GlobalMgetOperationSchema,
  GlobalMsearchTemplateRequestItemSchema,
  GlobalMtermvectorsOperationSchema,
  GlobalTermvectorsFilterSchema,
  GlobalRankEvalRankEvalRequestItemSchema,
  GlobalRankEvalRankEvalMetricSchema,
  GlobalRankEvalRankEvalTemplateSchema,
  GlobalSearchMvtTypesGridAggregationTypeSchema,
  GlobalSearchMvtTypesGridTypeSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
} from '../components'

export const indexHandler = new Hono()
  .post(
    '/:index/_async_search',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        wait_for_completion_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1s')
          .exactOptional(),
        keep_alive: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('5d')
          .exactOptional(),
        keep_on_completion: z.stringbool().default(false).exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        allow_partial_search_results: z.stringbool().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        request_cache: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stored_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        suggest_field: TypesFieldSchema.exactOptional(),
        suggest_mode: TypesSuggestModeSchema.default('missing').exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        track_total_hits: z
          .union([
            z.stringbool(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
          ])
          .meta({
            description:
              'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
          })
          .exactOptional(),
        track_scores: z.stringbool().exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        version: z.stringbool().exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        seq_no_primary_term: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10)
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        sort: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .exactOptional(),
        collapse: GlobalSearchTypesFieldCollapseSchema.exactOptional(),
        explain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, returns detailed information about score computation as part of a hit.',
          })
          .exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by Elasticsearch plugins.',
          })
          .exactOptional(),
        from: z
          .number()
          .default(0)
          .meta({
            description:
              'Starting document offset. By default, you cannot page through more than 10,000\nhits using the from and size parameters. To page through more hits, use the\nsearch_after parameter.',
          })
          .exactOptional(),
        highlight: GlobalSearchTypesHighlightSchema.exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.meta({
          description:
            'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
        }).exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({ description: 'Boosts the _score of documents from specified indices.' })
          .exactOptional(),
        docvalue_fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (*) patterns. The request returns doc values for field\nnames matching these patterns in the hits.fields property of the response.',
          })
          .exactOptional(),
        knn: z
          .xor([TypesKnnSearchSchema, z.array(TypesKnnSearchSchema)])
          .meta({ description: 'Defines the approximate kNN search to run.' })
          .exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
          })
          .exactOptional(),
        post_filter: TypesQueryDslQueryContainerSchema.exactOptional(),
        profile: z.boolean().exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Defines the search definition using the Query DSL.',
        }).exactOptional(),
        rescore: z
          .xor([GlobalSearchTypesRescoreSchema, z.array(GlobalSearchTypesRescoreSchema)])
          .exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: TypesSortResultsSchema.exactOptional(),
        size: z
          .number()
          .default(10)
          .meta({
            description:
              'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the from and size parameters. To page through more\nhits, use the search_after parameter.',
          })
          .exactOptional(),
        slice: TypesSlicedScrollSchema.exactOptional(),
        sort: TypesSortSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigSchema.meta({
          description:
            'Indicates which source fields are returned for matching documents. These\nfields are returned in the hits._source property of the search response.',
        }).exactOptional(),
        fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          })
          .exactOptional(),
        suggest: GlobalSearchTypesSuggesterSchema.exactOptional(),
        terminate_after: z
          .number()
          .default(0)
          .meta({
            description:
              'Maximum number of documents to collect for each shard. If a query reaches this\nlimit, Elasticsearch terminates the query early. Elasticsearch collects documents\nbefore sorting. Defaults to 0, which does not terminate query execution early.',
          })
          .exactOptional(),
        timeout: z
          .string()
          .meta({
            description:
              'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
          })
          .exactOptional(),
        track_scores: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, calculate and return document scores, even if the scores are not used for sorting.',
          })
          .exactOptional(),
        version: z
          .boolean()
          .default(false)
          .meta({ description: 'If true, returns document version as part of a hit.' })
          .exactOptional(),
        seq_no_primary_term: z
          .boolean()
          .meta({
            description:
              'If true, returns sequence number and primary term of the last modification\nof each hit. See Optimistic concurrency control.',
          })
          .exactOptional(),
        stored_fields: TypesFieldsSchema.meta({
          description:
            'List of stored fields to return as part of a hit. If no fields are specified,\nno stored fields are included in the response. If this field is specified, the _source\nparameter defaults to false. You can pass _source: true to return both source fields\nand stored fields in the search response.',
        }).exactOptional(),
        pit: GlobalSearchTypesPointInTimeReferenceSchema.meta({
          description:
            'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        }).exactOptional(),
        stats: z
          .array(z.string())
          .meta({
            description:
              'Stats groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these stats using\nthe indices stats API.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_bulk',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        include_source_on_error: z.stringbool().default(true).exactOptional(),
        list_executed_pipelines: z.stringbool().default(false).exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1m')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        require_data_stream: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.xor([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, z.object({})]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_bulk',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        include_source_on_error: z.stringbool().default(true).exactOptional(),
        list_executed_pipelines: z.stringbool().default(false).exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1m')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        require_data_stream: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.xor([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, z.object({})]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_ccr/follow',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('0')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        data_stream_name: z
          .string()
          .meta({
            description:
              'If the leader index is part of a data stream, the name to which the local data stream for the followed index should be renamed.',
          })
          .exactOptional(),
        leader_index: TypesIndexNameSchema.meta({
          description: 'The name of the index in the leader cluster to follow.',
        }),
        max_outstanding_read_requests: z
          .number()
          .meta({
            description:
              'The maximum number of outstanding reads requests from the remote cluster.',
          })
          .exactOptional(),
        max_outstanding_write_requests: z
          .number()
          .meta({
            description: 'The maximum number of outstanding write requests on the follower.',
          })
          .exactOptional(),
        max_read_request_operation_count: z
          .number()
          .meta({
            description:
              'The maximum number of operations to pull per read from the remote cluster.',
          })
          .exactOptional(),
        max_read_request_size: TypesByteSizeSchema.meta({
          description:
            'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
        }).exactOptional(),
        max_retry_delay: TypesDurationSchema.meta({
          description:
            'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when\nretrying.',
        }).exactOptional(),
        max_write_buffer_count: z
          .number()
          .meta({
            description:
              'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be\ndeferred until the number of queued operations goes below the limit.',
          })
          .exactOptional(),
        max_write_buffer_size: TypesByteSizeSchema.meta({
          description:
            'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will\nbe deferred until the total bytes of queued operations goes below the limit.',
        }).exactOptional(),
        max_write_request_operation_count: z
          .number()
          .meta({
            description:
              'The maximum number of operations per bulk write request executed on the follower.',
          })
          .exactOptional(),
        max_write_request_size: TypesByteSizeSchema.meta({
          description:
            'The maximum total bytes of operations per bulk write request executed on the follower.',
        }).exactOptional(),
        read_poll_timeout: TypesDurationSchema.meta({
          description:
            'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index.\nWhen the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics.\nThen the follower will immediately attempt to read from the leader again.',
        }).exactOptional(),
        remote_cluster: z
          .string()
          .meta({ description: 'The remote cluster containing the leader index.' }),
        settings: IndicesTypesIndexSettingsSchema.meta({
          description: 'Settings to override from the leader index.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_ccr/info',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_ccr/stats',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_ccr/forget_follower',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        follower_cluster: z.string().exactOptional(),
        follower_index: TypesIndexNameSchema.exactOptional(),
        follower_index_uuid: TypesUuidSchema.exactOptional(),
        leader_remote_cluster: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_ccr/pause_follow',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_ccr/resume_follow',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        max_outstanding_read_requests: z.number().exactOptional(),
        max_outstanding_write_requests: z.number().exactOptional(),
        max_read_request_operation_count: z.number().exactOptional(),
        max_read_request_size: z.string().exactOptional(),
        max_retry_delay: TypesDurationSchema.exactOptional(),
        max_write_buffer_count: z.number().exactOptional(),
        max_write_buffer_size: z.string().exactOptional(),
        max_write_request_operation_count: z.number().exactOptional(),
        max_write_request_size: z.string().exactOptional(),
        read_poll_timeout: TypesDurationSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_ccr/unfollow',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_count',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_throttled: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        min_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        preference: z.string().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        stats: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.string(),
          ])
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        query: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_count',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_throttled: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        min_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        preference: z.string().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        stats: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.string(),
          ])
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        query: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_create/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        include_source_on_error: z.stringbool().default(true).exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        require_data_stream: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1m')
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_create/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        include_source_on_error: z.stringbool().default(true).exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        require_data_stream: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1m')
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_doc/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        refresh: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_exclude_vectors: z.stringbool().default(false).exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_doc/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        include_source_on_error: z.stringbool().default(true).exactOptional(),
        op_type: TypesOpTypeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1m')
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        require_data_stream: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_doc/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        include_source_on_error: z.stringbool().default(true).exactOptional(),
        op_type: TypesOpTypeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1m')
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        require_data_stream: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index/_doc/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1m')
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:index/_doc/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        refresh: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_delete_by_query',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        conflicts: TypesConflictsSchema.default('abort').exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        max_docs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        preference: z.string().exactOptional(),
        refresh: z.stringbool().default(false).exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(-1)
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        q: z.string().exactOptional(),
        scroll: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        scroll_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1000)
          .exactOptional(),
        search_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        slices: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesSlicesCalculationSchema,
          ])
          .meta({ description: 'Slices configuration used to parallelize a process.' })
          .default('1')
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1m')
          .exactOptional(),
        version: z.stringbool().exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        max_docs: z
          .number()
          .meta({ description: 'The maximum number of documents to delete.' })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The documents to delete specified with Query DSL.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
          },
        }).exactOptional(),
        slice: TypesSlicedScrollSchema.meta({
          description:
            'Slice the request manually using the provided slice ID and total number of slices.',
        }).exactOptional(),
        sort: TypesSortSchema.meta({
          description: 'A sort object that specifies the order of deleted documents.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_eql/search',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        allow_partial_search_results: z.stringbool().default(true).exactOptional(),
        allow_partial_sequence_results: z.stringbool().default(false).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(true).exactOptional(),
        keep_alive: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('5d')
          .exactOptional(),
        keep_on_completion: z.stringbool().default(false).exactOptional(),
        wait_for_completion_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        query: z.string().meta({ description: 'EQL query you wish to run.' }),
        case_sensitive: z.boolean().exactOptional(),
        event_category_field: TypesFieldSchema.default('event.category')
          .meta({
            description:
              'Field containing the event classification, such as process, file, or network.',
          })
          .exactOptional(),
        tiebreaker_field: TypesFieldSchema.meta({
          description: 'Field used to sort hits with the same timestamp in ascending order',
        }).exactOptional(),
        timestamp_field: TypesFieldSchema.default('@timestamp')
          .meta({ description: 'Field containing event timestamp.' })
          .exactOptional(),
        fetch_size: TypesUintSchema.default(1000)
          .meta({
            description: 'Maximum number of events to search at a time for sequence queries.',
          })
          .exactOptional(),
        filter: z
          .xor([TypesQueryDslQueryContainerSchema, z.array(TypesQueryDslQueryContainerSchema)])
          .meta({
            description:
              'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
          })
          .exactOptional(),
        keep_alive: TypesDurationSchema.exactOptional(),
        keep_on_completion: z.boolean().exactOptional(),
        wait_for_completion_timeout: TypesDurationSchema.exactOptional(),
        allow_partial_search_results: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Allow query execution also in case of shard failures.\nIf true, the query will keep running and will return results based on the available shards.\nFor sequences, the behavior can be further refined using allow_partial_sequence_results',
          })
          .exactOptional(),
        allow_partial_sequence_results: z
          .boolean()
          .default(false)
          .meta({
            description:
              'This flag applies only to sequences and has effect only if allow_partial_search_results=true.\nIf true, the sequence query will return results based on the available shards, ignoring the others.\nIf false, the sequence query will return successfully, but will always have empty results.',
          })
          .exactOptional(),
        size: TypesUintSchema.meta({
          description:
            'For basic queries, the maximum number of matching events to return. Defaults to 10',
        }).exactOptional(),
        fields: z
          .xor([TypesQueryDslFieldAndFormatSchema, z.array(TypesQueryDslFieldAndFormatSchema)])
          .meta({
            description:
              'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
          })
          .exactOptional(),
        result_position: EqlSearchResultPositionSchema.default('tail').exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.exactOptional(),
        max_samples_per_key: z
          .number()
          .default(1)
          .meta({
            description:
              'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_eql/search',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        allow_partial_search_results: z.stringbool().default(true).exactOptional(),
        allow_partial_sequence_results: z.stringbool().default(false).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(true).exactOptional(),
        keep_alive: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('5d')
          .exactOptional(),
        keep_on_completion: z.stringbool().default(false).exactOptional(),
        wait_for_completion_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        query: z.string().meta({ description: 'EQL query you wish to run.' }),
        case_sensitive: z.boolean().exactOptional(),
        event_category_field: TypesFieldSchema.default('event.category')
          .meta({
            description:
              'Field containing the event classification, such as process, file, or network.',
          })
          .exactOptional(),
        tiebreaker_field: TypesFieldSchema.meta({
          description: 'Field used to sort hits with the same timestamp in ascending order',
        }).exactOptional(),
        timestamp_field: TypesFieldSchema.default('@timestamp')
          .meta({ description: 'Field containing event timestamp.' })
          .exactOptional(),
        fetch_size: TypesUintSchema.default(1000)
          .meta({
            description: 'Maximum number of events to search at a time for sequence queries.',
          })
          .exactOptional(),
        filter: z
          .xor([TypesQueryDslQueryContainerSchema, z.array(TypesQueryDslQueryContainerSchema)])
          .meta({
            description:
              'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
          })
          .exactOptional(),
        keep_alive: TypesDurationSchema.exactOptional(),
        keep_on_completion: z.boolean().exactOptional(),
        wait_for_completion_timeout: TypesDurationSchema.exactOptional(),
        allow_partial_search_results: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Allow query execution also in case of shard failures.\nIf true, the query will keep running and will return results based on the available shards.\nFor sequences, the behavior can be further refined using allow_partial_sequence_results',
          })
          .exactOptional(),
        allow_partial_sequence_results: z
          .boolean()
          .default(false)
          .meta({
            description:
              'This flag applies only to sequences and has effect only if allow_partial_search_results=true.\nIf true, the sequence query will return results based on the available shards, ignoring the others.\nIf false, the sequence query will return successfully, but will always have empty results.',
          })
          .exactOptional(),
        size: TypesUintSchema.meta({
          description:
            'For basic queries, the maximum number of matching events to return. Defaults to 10',
        }).exactOptional(),
        fields: z
          .xor([TypesQueryDslFieldAndFormatSchema, z.array(TypesQueryDslFieldAndFormatSchema)])
          .meta({
            description:
              'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
          })
          .exactOptional(),
        result_position: EqlSearchResultPositionSchema.default('tail').exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.exactOptional(),
        max_samples_per_key: z
          .number()
          .default(1)
          .meta({
            description:
              'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_source/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        refresh: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:index/_source/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        refresh: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_explain/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        preference: z.string().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Defines the search definition using the Query DSL.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_explain/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        preference: z.string().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Defines the search definition using the Query DSL.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_field_caps',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_unmapped: z.stringbool().default(false).exactOptional(),
        filters: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_empty_fields: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        fields: TypesFieldsSchema.meta({
          description:
            'A list of fields to retrieve capabilities for. Wildcard (`*`) expressions are supported.',
        }).exactOptional(),
        index_filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_field_caps',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_unmapped: z.stringbool().default(false).exactOptional(),
        filters: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_empty_fields: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        fields: TypesFieldsSchema.meta({
          description:
            'A list of fields to retrieve capabilities for. Wildcard (`*`) expressions are supported.',
        }).exactOptional(),
        index_filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_fleet/global_checkpoints',
    sValidator(
      'param',
      z.object({ index: z.union([TypesIndexNameSchema, TypesIndexAliasSchema]) }),
    ),
    sValidator(
      'query',
      z.object({
        wait_for_advance: z.stringbool().default(false).exactOptional(),
        wait_for_index: z.stringbool().default(false).exactOptional(),
        checkpoints: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            ),
          )
          .default([])
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_fleet/_fleet_msearch',
    sValidator(
      'param',
      z.object({ index: z.union([TypesIndexNameSchema, TypesIndexAliasSchema]) }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .exactOptional(),
        ignore_throttled: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        wait_for_checkpoints: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            ),
          )
          .default([])
          .exactOptional(),
        allow_partial_search_results: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', z.array(GlobalMsearchRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_fleet/_fleet_msearch',
    sValidator(
      'param',
      z.object({ index: z.union([TypesIndexNameSchema, TypesIndexAliasSchema]) }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .exactOptional(),
        ignore_throttled: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        wait_for_checkpoints: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            ),
          )
          .default([])
          .exactOptional(),
        allow_partial_search_results: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', z.array(GlobalMsearchRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_fleet/_fleet_search',
    sValidator(
      'param',
      z.object({ index: z.union([TypesIndexNameSchema, TypesIndexAliasSchema]) }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        preference: z.string().exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        scroll: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stored_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        suggest_field: TypesFieldSchema.exactOptional(),
        suggest_mode: TypesSuggestModeSchema.exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        track_total_hits: z
          .union([
            z.stringbool(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
          ])
          .meta({
            description:
              'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
          })
          .exactOptional(),
        track_scores: z.stringbool().exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        seq_no_primary_term: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sort: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        wait_for_checkpoints: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            ),
          )
          .default([])
          .exactOptional(),
        wait_for_checkpoints_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        allow_partial_search_results: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .exactOptional(),
        collapse: GlobalSearchTypesFieldCollapseSchema.exactOptional(),
        explain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, returns detailed information about score computation as part of a hit.',
          })
          .exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by Elasticsearch plugins.',
          })
          .exactOptional(),
        from: z
          .number()
          .default(0)
          .meta({
            description:
              'Starting document offset. By default, you cannot page through more than 10,000\nhits using the from and size parameters. To page through more hits, use the\nsearch_after parameter.',
          })
          .exactOptional(),
        highlight: GlobalSearchTypesHighlightSchema.exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.meta({
          description:
            'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
        }).exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({ description: 'Boosts the _score of documents from specified indices.' })
          .exactOptional(),
        docvalue_fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (*) patterns. The request returns doc values for field\nnames matching these patterns in the hits.fields property of the response.',
          })
          .exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
          })
          .exactOptional(),
        post_filter: TypesQueryDslQueryContainerSchema.exactOptional(),
        profile: z.boolean().exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Defines the search definition using the Query DSL.',
        }).exactOptional(),
        rescore: z
          .xor([GlobalSearchTypesRescoreSchema, z.array(GlobalSearchTypesRescoreSchema)])
          .exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: TypesSortResultsSchema.exactOptional(),
        size: z
          .number()
          .default(10)
          .meta({
            description:
              'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the from and size parameters. To page through more\nhits, use the search_after parameter.',
          })
          .exactOptional(),
        slice: TypesSlicedScrollSchema.exactOptional(),
        sort: TypesSortSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigSchema.meta({
          description:
            'Indicates which source fields are returned for matching documents. These\nfields are returned in the hits._source property of the search response.',
        }).exactOptional(),
        fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          })
          .exactOptional(),
        suggest: GlobalSearchTypesSuggesterSchema.exactOptional(),
        terminate_after: z
          .number()
          .default(0)
          .meta({
            description:
              'Maximum number of documents to collect for each shard. If a query reaches this\nlimit, Elasticsearch terminates the query early. Elasticsearch collects documents\nbefore sorting. Defaults to 0, which does not terminate query execution early.',
          })
          .exactOptional(),
        timeout: z
          .string()
          .meta({
            description:
              'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
          })
          .exactOptional(),
        track_scores: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, calculate and return document scores, even if the scores are not used for sorting.',
          })
          .exactOptional(),
        version: z
          .boolean()
          .default(false)
          .meta({ description: 'If true, returns document version as part of a hit.' })
          .exactOptional(),
        seq_no_primary_term: z
          .boolean()
          .meta({
            description:
              'If true, returns sequence number and primary term of the last modification\nof each hit. See Optimistic concurrency control.',
          })
          .exactOptional(),
        stored_fields: TypesFieldsSchema.meta({
          description:
            'List of stored fields to return as part of a hit. If no fields are specified,\nno stored fields are included in the response. If this field is specified, the _source\nparameter defaults to false. You can pass _source: true to return both source fields\nand stored fields in the search response.',
        }).exactOptional(),
        pit: GlobalSearchTypesPointInTimeReferenceSchema.meta({
          description:
            'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        }).exactOptional(),
        stats: z
          .array(z.string())
          .meta({
            description:
              'Stats groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these stats using\nthe indices stats API.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_fleet/_fleet_search',
    sValidator(
      'param',
      z.object({ index: z.union([TypesIndexNameSchema, TypesIndexAliasSchema]) }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        preference: z.string().exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        scroll: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stored_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        suggest_field: TypesFieldSchema.exactOptional(),
        suggest_mode: TypesSuggestModeSchema.exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        track_total_hits: z
          .union([
            z.stringbool(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
          ])
          .meta({
            description:
              'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
          })
          .exactOptional(),
        track_scores: z.stringbool().exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        seq_no_primary_term: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sort: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        wait_for_checkpoints: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            ),
          )
          .default([])
          .exactOptional(),
        wait_for_checkpoints_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        allow_partial_search_results: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .exactOptional(),
        collapse: GlobalSearchTypesFieldCollapseSchema.exactOptional(),
        explain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, returns detailed information about score computation as part of a hit.',
          })
          .exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by Elasticsearch plugins.',
          })
          .exactOptional(),
        from: z
          .number()
          .default(0)
          .meta({
            description:
              'Starting document offset. By default, you cannot page through more than 10,000\nhits using the from and size parameters. To page through more hits, use the\nsearch_after parameter.',
          })
          .exactOptional(),
        highlight: GlobalSearchTypesHighlightSchema.exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.meta({
          description:
            'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
        }).exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({ description: 'Boosts the _score of documents from specified indices.' })
          .exactOptional(),
        docvalue_fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (*) patterns. The request returns doc values for field\nnames matching these patterns in the hits.fields property of the response.',
          })
          .exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
          })
          .exactOptional(),
        post_filter: TypesQueryDslQueryContainerSchema.exactOptional(),
        profile: z.boolean().exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Defines the search definition using the Query DSL.',
        }).exactOptional(),
        rescore: z
          .xor([GlobalSearchTypesRescoreSchema, z.array(GlobalSearchTypesRescoreSchema)])
          .exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: TypesSortResultsSchema.exactOptional(),
        size: z
          .number()
          .default(10)
          .meta({
            description:
              'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the from and size parameters. To page through more\nhits, use the search_after parameter.',
          })
          .exactOptional(),
        slice: TypesSlicedScrollSchema.exactOptional(),
        sort: TypesSortSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigSchema.meta({
          description:
            'Indicates which source fields are returned for matching documents. These\nfields are returned in the hits._source property of the search response.',
        }).exactOptional(),
        fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          })
          .exactOptional(),
        suggest: GlobalSearchTypesSuggesterSchema.exactOptional(),
        terminate_after: z
          .number()
          .default(0)
          .meta({
            description:
              'Maximum number of documents to collect for each shard. If a query reaches this\nlimit, Elasticsearch terminates the query early. Elasticsearch collects documents\nbefore sorting. Defaults to 0, which does not terminate query execution early.',
          })
          .exactOptional(),
        timeout: z
          .string()
          .meta({
            description:
              'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
          })
          .exactOptional(),
        track_scores: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, calculate and return document scores, even if the scores are not used for sorting.',
          })
          .exactOptional(),
        version: z
          .boolean()
          .default(false)
          .meta({ description: 'If true, returns document version as part of a hit.' })
          .exactOptional(),
        seq_no_primary_term: z
          .boolean()
          .meta({
            description:
              'If true, returns sequence number and primary term of the last modification\nof each hit. See Optimistic concurrency control.',
          })
          .exactOptional(),
        stored_fields: TypesFieldsSchema.meta({
          description:
            'List of stored fields to return as part of a hit. If no fields are specified,\nno stored fields are included in the response. If this field is specified, the _source\nparameter defaults to false. You can pass _source: true to return both source fields\nand stored fields in the search response.',
        }).exactOptional(),
        pit: GlobalSearchTypesPointInTimeReferenceSchema.meta({
          description:
            'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        }).exactOptional(),
        stats: z
          .array(z.string())
          .meta({
            description:
              'Stats groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these stats using\nthe indices stats API.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_graph/explore',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        connections: GraphTypesHopSchema.meta({
          description:
            'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
        }).exactOptional(),
        controls: GraphTypesExploreControlsSchema.meta({
          description: 'Direct the Graph API how to build the graph.',
        }).exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description:
            'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
        }).exactOptional(),
        vertices: z
          .array(GraphTypesVertexDefinitionSchema)
          .meta({
            description:
              'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_graph/explore',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        connections: GraphTypesHopSchema.meta({
          description:
            'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
        }).exactOptional(),
        controls: GraphTypesExploreControlsSchema.meta({
          description: 'Direct the Graph API how to build the graph.',
        }).exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description:
            'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
        }).exactOptional(),
        vertices: z
          .array(GraphTypesVertexDefinitionSchema)
          .meta({
            description:
              'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_ilm/explain',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        only_errors: z.stringbool().exactOptional(),
        only_managed: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_ilm/remove',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_ilm/retry',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_doc',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        include_source_on_error: z.stringbool().default(true).exactOptional(),
        op_type: TypesOpTypeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1m')
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        require_data_stream: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_block/:block',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        block: IndicesTypesIndicesBlockOptionsSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index/_block/:block',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        block: IndicesTypesIndicesBlockOptionsSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_analyze',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator('query', z.object({ index: TypesIndexNameSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        analyzer: z
          .string()
          .meta({
            description:
              'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
          })
          .exactOptional(),
        attributes: z
          .array(z.string())
          .meta({
            description:
              'Array of token attributes used to filter the output of the `explain` parameter.',
          })
          .exactOptional(),
        char_filter: z
          .array(TypesAnalysisCharFilterSchema)
          .meta({
            description:
              'Array of character filters used to preprocess characters before the tokenizer.',
          })
          .exactOptional(),
        explain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the response includes token attributes and additional details.',
          })
          .exactOptional(),
        field: TypesFieldSchema.meta({
          description:
            'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
        }).exactOptional(),
        filter: z
          .array(TypesAnalysisTokenFilterSchema)
          .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
          .exactOptional(),
        normalizer: z
          .string()
          .meta({ description: 'Normalizer to use to convert text into a single token.' })
          .exactOptional(),
        text: IndicesAnalyzeTextToAnalyzeSchema.meta({
          description:
            'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
        }).exactOptional(),
        tokenizer: TypesAnalysisTokenizerSchema.meta({
          description: 'Tokenizer to use to convert text into tokens.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_analyze',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator('query', z.object({ index: TypesIndexNameSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        analyzer: z
          .string()
          .meta({
            description:
              'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
          })
          .exactOptional(),
        attributes: z
          .array(z.string())
          .meta({
            description:
              'Array of token attributes used to filter the output of the `explain` parameter.',
          })
          .exactOptional(),
        char_filter: z
          .array(TypesAnalysisCharFilterSchema)
          .meta({
            description:
              'Array of character filters used to preprocess characters before the tokenizer.',
          })
          .exactOptional(),
        explain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the response includes token attributes and additional details.',
          })
          .exactOptional(),
        field: TypesFieldSchema.meta({
          description:
            'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
        }).exactOptional(),
        filter: z
          .array(TypesAnalysisTokenFilterSchema)
          .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
          .exactOptional(),
        normalizer: z
          .string()
          .meta({ description: 'Normalizer to use to convert text into a single token.' })
          .exactOptional(),
        text: IndicesAnalyzeTextToAnalyzeSchema.meta({
          description:
            'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
        }).exactOptional(),
        tokenizer: TypesAnalysisTokenizerSchema.meta({
          description: 'Tokenizer to use to convert text into tokens.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_cache/clear',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        index: z
          .union([
            TypesIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesIndexNameSchema),
            ),
          ])
          .exactOptional(),
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        fielddata: z.stringbool().exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        query: z.stringbool().exactOptional(),
        request: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_clone/:target',
    sValidator('param', z.object({ index: TypesIndexNameSchema, target: TypesNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_clone/:target',
    sValidator('param', z.object({ index: TypesIndexNameSchema, target: TypesNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_close',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        features: z
          .union([
            IndicesGetFeatureSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(IndicesGetFeatureSchema),
            ),
          ])
          .default("['aliases', 'mappings', 'settings']")
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'Aliases for the index.' })
          .exactOptional(),
        mappings: TypesMappingTypeMappingSchema.meta({
          description:
            'Mapping for fields in the index. If specified, this mapping can include:\n- Field names\n- Field data types\n- Mapping parameters',
        }).exactOptional(),
        settings: IndicesTypesIndexSettingsSchema.meta({
          description: 'Configuration options for the index.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open,closed')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:index',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_alias/:name',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        name: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('all')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_alias/:name',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        name: TypesNameSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        filter: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query used to limit documents the alias can access.',
        }).exactOptional(),
        index_routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
          })
          .exactOptional(),
        routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        search_routing: z
          .string()
          .meta({
            description:
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_alias/:name',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        name: TypesNameSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        filter: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query used to limit documents the alias can access.',
        }).exactOptional(),
        index_routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
          })
          .exactOptional(),
        routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        search_routing: z
          .string()
          .meta({
            description:
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index/_alias/:name',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        name: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:index/_alias/:name',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        name: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('all')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_aliases/:name',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        name: TypesNameSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        filter: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query used to limit documents the alias can access.',
        }).exactOptional(),
        index_routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
          })
          .exactOptional(),
        routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        search_routing: z
          .string()
          .meta({
            description:
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_aliases/:name',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        name: TypesNameSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        filter: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query used to limit documents the alias can access.',
        }).exactOptional(),
        index_routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
          })
          .exactOptional(),
        routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        search_routing: z
          .string()
          .meta({
            description:
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index/_aliases/:name',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        name: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_disk_usage',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        flush: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        run_expensive_tasks: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_downsample/:target_index',
    sValidator(
      'param',
      z.object({ index: TypesIndexNameSchema, target_index: TypesIndexNameSchema }),
    ),
    sValidator('json', IndicesTypesDownsampleConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_lifecycle/explain',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        include_defaults: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_field_usage_stats',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_flush',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        force: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        wait_if_ongoing: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_flush',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        force: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        wait_if_ongoing: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_forcemerge',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        flush: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        max_num_segments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        only_expunge_deletes: z.stringbool().default(false).exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_alias',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('all')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mapping/field/:fields',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        fields: z.union([
          TypesFieldSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesFieldSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mapping',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_mapping',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        write_index_only: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        date_detection: z
          .boolean()
          .meta({ description: 'Controls whether dynamic date detection is enabled.' })
          .exactOptional(),
        dynamic: TypesMappingDynamicMappingSchema.meta({
          description: 'Controls whether new fields are added dynamically.',
        }).exactOptional(),
        dynamic_date_formats: z
          .array(z.string())
          .meta({
            description:
              "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
          })
          .exactOptional(),
        dynamic_templates: z
          .array(z.record(z.string(), TypesMappingDynamicTemplateSchema))
          .meta({ description: 'Specify dynamic templates for the mapping.' })
          .exactOptional(),
        _field_names: TypesMappingFieldNamesFieldSchema.meta({
          description: 'Control whether field names are enabled for the index.',
        }).exactOptional(),
        _meta: TypesMetadataSchema.meta({
          description:
            'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
        }).exactOptional(),
        numeric_detection: z
          .boolean()
          .default(false)
          .meta({
            description: 'Automatically map strings into numeric data types for all fields.',
          })
          .exactOptional(),
        properties: z
          .record(z.string(), TypesMappingPropertySchema)
          .meta({
            description:
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
          })
          .exactOptional(),
        _routing: TypesMappingRoutingFieldSchema.meta({
          description: 'Enable making a routing value required on indexed documents.',
        }).exactOptional(),
        _source: TypesMappingSourceFieldSchema.meta({
          description: 'Control whether the _source field is enabled on the index.',
        }).exactOptional(),
        runtime: TypesMappingRuntimeFieldsSchema.meta({
          description: 'Mapping of runtime fields for the index.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_mapping',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        write_index_only: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        date_detection: z
          .boolean()
          .meta({ description: 'Controls whether dynamic date detection is enabled.' })
          .exactOptional(),
        dynamic: TypesMappingDynamicMappingSchema.meta({
          description: 'Controls whether new fields are added dynamically.',
        }).exactOptional(),
        dynamic_date_formats: z
          .array(z.string())
          .meta({
            description:
              "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
          })
          .exactOptional(),
        dynamic_templates: z
          .array(z.record(z.string(), TypesMappingDynamicTemplateSchema))
          .meta({ description: 'Specify dynamic templates for the mapping.' })
          .exactOptional(),
        _field_names: TypesMappingFieldNamesFieldSchema.meta({
          description: 'Control whether field names are enabled for the index.',
        }).exactOptional(),
        _meta: TypesMetadataSchema.meta({
          description:
            'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
        }).exactOptional(),
        numeric_detection: z
          .boolean()
          .default(false)
          .meta({
            description: 'Automatically map strings into numeric data types for all fields.',
          })
          .exactOptional(),
        properties: z
          .record(z.string(), TypesMappingPropertySchema)
          .meta({
            description:
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
          })
          .exactOptional(),
        _routing: TypesMappingRoutingFieldSchema.meta({
          description: 'Enable making a routing value required on indexed documents.',
        }).exactOptional(),
        _source: TypesMappingSourceFieldSchema.meta({
          description: 'Control whether the _source field is enabled on the index.',
        }).exactOptional(),
        runtime: TypesMappingRuntimeFieldsSchema.meta({
          description: 'Mapping of runtime fields for the index.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_settings',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_settings',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(false).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        preserve_existing: z.stringbool().default(false).exactOptional(),
        reopen: z.stringbool().default(false).exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    sValidator('json', IndicesTypesIndexSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_settings/:name',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        name: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_open',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('closed')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_recovery',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        active_only: z.stringbool().default(false).exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_refresh',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_refresh',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_reload_search_analyzers',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        resource: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_reload_search_analyzers',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        resource: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_segments',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_auto_calibration: z.stringbool().default(false).exactOptional(),
        vector_formats: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_shard_stores',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        status: z
          .union([
            IndicesShardStoresShardStoreStatusSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(IndicesShardStoresShardStoreStatusSchema),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_shrink/:target',
    sValidator('param', z.object({ index: TypesIndexNameSchema, target: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'The key is the alias name.\nIndex alias names support date math.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_shrink/:target',
    sValidator('param', z.object({ index: TypesIndexNameSchema, target: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'The key is the alias name.\nIndex alias names support date math.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_split/:target',
    sValidator('param', z.object({ index: TypesIndexNameSchema, target: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_split/:target',
    sValidator('param', z.object({ index: TypesIndexNameSchema, target: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_stats',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        completion_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        fielddata_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        forbid_closed_indices: z.stringbool().default(true).exactOptional(),
        groups: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        include_auto_calibration: z.stringbool().default(false).exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        level: TypesLevelSchema.default('indices').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_stats/:metric',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        metric: z.union([
          TypesCommonStatsFlagSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesCommonStatsFlagSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        completion_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        fielddata_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        forbid_closed_indices: z.stringbool().default(true).exactOptional(),
        groups: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        include_auto_calibration: z.stringbool().default(false).exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        level: TypesLevelSchema.default('indices').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_validate/query',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        all_shards: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        explain: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        rewrite: z.stringbool().default(false).exactOptional(),
        q: z.string().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query in the Lucene query string syntax.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_validate/query',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        all_shards: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        explain: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        rewrite: z.stringbool().default(false).exactOptional(),
        q: z.string().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query in the Lucene query string syntax.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_knn_eval',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        field: TypesFieldSchema.meta({ description: 'The `dense_vector` field to evaluate.' }),
        k: z
          .number()
          .meta({
            description:
              'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
          }),
        query_source: GlobalKnnEvalKnnEvalQuerySourceSchema.meta({
          description: 'The source of the query vectors.',
        }),
        baseline: GlobalKnnEvalKnnEvalSettingsSchema.meta({
          description:
            'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
        }).exactOptional(),
        knn_settings: z
          .array(GlobalKnnEvalKnnEvalSettingsSchema)
          .meta({
            description: 'The kNN search settings to evaluate, from 1 to 32 unique entries.',
          }),
        allow_exact_baseline: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_knn_eval',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        field: TypesFieldSchema.meta({ description: 'The `dense_vector` field to evaluate.' }),
        k: z
          .number()
          .meta({
            description:
              'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
          }),
        query_source: GlobalKnnEvalKnnEvalQuerySourceSchema.meta({
          description: 'The source of the query vectors.',
        }),
        baseline: GlobalKnnEvalKnnEvalSettingsSchema.meta({
          description:
            'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
        }).exactOptional(),
        knn_settings: z
          .array(GlobalKnnEvalKnnEvalSettingsSchema)
          .meta({
            description: 'The kNN search settings to evaluate, from 1 to 32 unique entries.',
          }),
        allow_exact_baseline: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mget',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        refresh: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .default('false')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(GlobalMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: TypesIdsSchema.meta({
          description:
            'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_mget',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        refresh: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .default('false')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(GlobalMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: TypesIdsSchema.meta({
          description:
            'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_migration/deprecations',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_msearch',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_throttled: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_named_queries_score: z.stringbool().default(false).exactOptional(),
        index: z
          .union([
            TypesIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesIndexNameSchema),
            ),
          ])
          .exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', z.array(GlobalMsearchRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_msearch',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_throttled: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_named_queries_score: z.stringbool().default(false).exactOptional(),
        index: z
          .union([
            TypesIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesIndexNameSchema),
            ),
          ])
          .exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', z.array(GlobalMsearchRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_msearch/template',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        typed_keys: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', z.array(GlobalMsearchTemplateRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_msearch/template',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        typed_keys: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', z.array(GlobalMsearchTemplateRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mtermvectors',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          )
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        field_statistics: z.stringbool().default(true).exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(GlobalMtermvectorsOperationSchema)
          .meta({ description: 'An array of existing or artificial documents.' })
          .exactOptional(),
        ids: z
          .array(TypesIdSchema)
          .meta({
            description:
              "A simplified syntax to specify documents by their ID if they're in the same index.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_mtermvectors',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          )
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        field_statistics: z.stringbool().default(true).exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(GlobalMtermvectorsOperationSchema)
          .meta({ description: 'An array of existing or artificial documents.' })
          .exactOptional(),
        ids: z
          .array(TypesIdSchema)
          .meta({
            description:
              "A simplified syntax to specify documents by their ID if they're in the same index.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_pit',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        keep_alive: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          }),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        preference: z.string().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        allow_partial_search_results: z.stringbool().default(false).exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        index_filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Filter indices if the provided query rewrites to `match_none` on every shard.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_rank_eval',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        requests: z
          .array(GlobalRankEvalRankEvalRequestItemSchema)
          .meta({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
        metric: GlobalRankEvalRankEvalMetricSchema.meta({
          description: 'Definition of the evaluation metric to calculate.',
        }).exactOptional(),
        templates: z
          .array(GlobalRankEvalRankEvalTemplateSchema)
          .meta({
            description:
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_rank_eval',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        requests: z
          .array(GlobalRankEvalRankEvalRequestItemSchema)
          .meta({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
        metric: GlobalRankEvalRankEvalMetricSchema.meta({
          description: 'Definition of the evaluation metric to calculate.',
        }).exactOptional(),
        templates: z
          .array(GlobalRankEvalRankEvalTemplateSchema)
          .meta({
            description:
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_rollup/data',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_rollup_search',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        typed_keys: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description: 'Specifies aggregations.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
            },
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Specifies a DSL query that is subject to some limitations.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-search-limitations',
          },
        }).exactOptional(),
        size: z
          .number()
          .meta({ description: 'Must be zero if set, as rollups work on pre-aggregated data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_rollup_search',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        typed_keys: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description: 'Specifies aggregations.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
            },
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Specifies a DSL query that is subject to some limitations.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-search-limitations',
          },
        }).exactOptional(),
        size: z
          .number()
          .meta({ description: 'Must be zero if set, as rollups work on pre-aggregated data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_search',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        allow_partial_search_results: z.stringbool().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(512)
          .exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        explain: z.stringbool().default(false).exactOptional(),
        ignore_throttled: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_named_queries_score: z.stringbool().default(false).exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        preference: z.string().exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        scroll: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        stats: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.string(),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        suggest_field: TypesFieldSchema.exactOptional(),
        suggest_mode: TypesSuggestModeSchema.default('missing').exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        track_total_hits: z
          .union([
            z.stringbool(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
          ])
          .meta({
            description:
              'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
          })
          .default(10000)
          .exactOptional(),
        track_scores: z.stringbool().default(false).exactOptional(),
        typed_keys: z.stringbool().default(false).exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        version: z.stringbool().default(false).exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .default('true')
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_exclude_vectors: z.stringbool().default(false).exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        seq_no_primary_term: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10)
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        sort: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
            },
          })
          .exactOptional(),
        collapse: GlobalSearchTypesFieldCollapseSchema.meta({
          description: 'Collapses search results the values of the specified field.',
        }).exactOptional(),
        explain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the request returns detailed information about score computation as part of a hit.',
          })
          .exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by Elasticsearch plugins.',
          })
          .exactOptional(),
        from: z
          .number()
          .default(0)
          .meta({
            description:
              'The starting document offset, which must be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          })
          .exactOptional(),
        highlight: GlobalSearchTypesHighlightSchema.meta({
          description:
            'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
          },
        }).exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.default('10000')
          .meta({
            description:
              'Number of hits matching the query to count accurately.\nIf `true`, the exact number of hits is returned at the cost of some performance.\nIf `false`, the  response does not include the total number of hits matching the query.',
          })
          .exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({
            description:
              'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
            },
          })
          .exactOptional(),
        docvalue_fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'An array of wildcard (`*`) field patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#docvalue-fields',
            },
          })
          .exactOptional(),
        knn: z
          .xor([TypesKnnSearchSchema, z.array(TypesKnnSearchSchema)])
          .meta({
            description: 'The approximate kNN search to run.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
            },
          })
          .exactOptional(),
        rank: TypesRankContainerSchema.meta({
          description: 'The Reciprocal Rank Fusion (RRF) to use.',
        }).exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
          })
          .exactOptional(),
        post_filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
          },
        }).exactOptional(),
        profile: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The search definition using the Query DSL.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
          },
        }).exactOptional(),
        rescore: z
          .xor([GlobalSearchTypesRescoreSchema, z.array(GlobalSearchTypesRescoreSchema)])
          .meta({
            description:
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
            },
          })
          .exactOptional(),
        retriever: TypesRetrieverContainerSchema.meta({
          description:
            'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
          },
        }).exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: TypesSortResultsSchema.meta({
          description:
            'Used to retrieve the next page of hits using a set of sort values from the previous page.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
          },
        }).exactOptional(),
        size: z
          .number()
          .default(10)
          .meta({
            description:
              'The number of hits to return, which must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` property.',
          })
          .exactOptional(),
        slice: TypesSlicedScrollSchema.meta({
          description:
            'Split a scrolled search into multiple slices that can be consumed independently.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
          },
        }).exactOptional(),
        sort: TypesSortSchema.meta({
          description: 'A comma-separated list of <field>:<direction> pairs.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
          },
        }).exactOptional(),
        _source: GlobalSearchTypesSourceConfigSchema.meta({
          description:
            'The source fields that are returned for matching documents.\nThese fields are returned in the `hits._source` property of the search response.\nIf the `stored_fields` property is specified, the `_source` property defaults to `false`.\nOtherwise, it defaults to `true`.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#source-filtering',
          },
        }).exactOptional(),
        fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        suggest: GlobalSearchTypesSuggesterSchema.meta({
          description:
            'Defines a suggester that provides similar looking terms based on a provided text.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
          },
        }).exactOptional(),
        terminate_after: z
          .number()
          .default(0)
          .meta({
            description:
              'The maximum number of documents to collect for each shard.\nIf a query reaches this limit, Elasticsearch terminates the query early.\nElasticsearch collects documents before sorting.\n\nIMPORTANT: Use with caution.\nElasticsearch applies this property to each shard handling the request.\nWhen possible, let Elasticsearch perform early termination automatically.\nAvoid specifying this property for requests that target data streams with backing indices across multiple data tiers.\n\nIf set to `0` (default), the query does not terminate early.',
          })
          .exactOptional(),
        timeout: z
          .string()
          .meta({
            description:
              'The period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
          })
          .exactOptional(),
        track_scores: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
          })
          .exactOptional(),
        version: z
          .boolean()
          .default(false)
          .meta({
            description: 'If `true`, the request returns the document version as part of a hit.',
          })
          .exactOptional(),
        seq_no_primary_term: z
          .boolean()
          .meta({
            description:
              'If `true`, the request returns sequence number and primary term of the last modification of each hit.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/optimistic-concurrency-control',
            },
          })
          .exactOptional(),
        stored_fields: TypesFieldsSchema.meta({
          description:
            'A comma-separated list of stored fields to return as part of a hit.\nIf no fields are specified, no stored fields are included in the response.\nIf this field is specified, the `_source` property defaults to `false`.\nYou can pass `_source: true` to return both source fields and stored fields in the search response.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#stored-fields',
          },
        }).exactOptional(),
        pit: GlobalSearchTypesPointInTimeReferenceSchema.meta({
          description:
            'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
          },
        }).exactOptional(),
        stats: z
          .array(z.string())
          .meta({
            description:
              'The stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indices stats API.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_search',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        allow_partial_search_results: z.stringbool().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(512)
          .exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        explain: z.stringbool().default(false).exactOptional(),
        ignore_throttled: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_named_queries_score: z.stringbool().default(false).exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        preference: z.string().exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        scroll: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        stats: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.string(),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        suggest_field: TypesFieldSchema.exactOptional(),
        suggest_mode: TypesSuggestModeSchema.default('missing').exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        track_total_hits: z
          .union([
            z.stringbool(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
          ])
          .meta({
            description:
              'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
          })
          .default(10000)
          .exactOptional(),
        track_scores: z.stringbool().default(false).exactOptional(),
        typed_keys: z.stringbool().default(false).exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        version: z.stringbool().default(false).exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .default('true')
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_exclude_vectors: z.stringbool().default(false).exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        seq_no_primary_term: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10)
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        sort: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
            },
          })
          .exactOptional(),
        collapse: GlobalSearchTypesFieldCollapseSchema.meta({
          description: 'Collapses search results the values of the specified field.',
        }).exactOptional(),
        explain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the request returns detailed information about score computation as part of a hit.',
          })
          .exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by Elasticsearch plugins.',
          })
          .exactOptional(),
        from: z
          .number()
          .default(0)
          .meta({
            description:
              'The starting document offset, which must be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          })
          .exactOptional(),
        highlight: GlobalSearchTypesHighlightSchema.meta({
          description:
            'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
          },
        }).exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.default('10000')
          .meta({
            description:
              'Number of hits matching the query to count accurately.\nIf `true`, the exact number of hits is returned at the cost of some performance.\nIf `false`, the  response does not include the total number of hits matching the query.',
          })
          .exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({
            description:
              'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
            },
          })
          .exactOptional(),
        docvalue_fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'An array of wildcard (`*`) field patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#docvalue-fields',
            },
          })
          .exactOptional(),
        knn: z
          .xor([TypesKnnSearchSchema, z.array(TypesKnnSearchSchema)])
          .meta({
            description: 'The approximate kNN search to run.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
            },
          })
          .exactOptional(),
        rank: TypesRankContainerSchema.meta({
          description: 'The Reciprocal Rank Fusion (RRF) to use.',
        }).exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
          })
          .exactOptional(),
        post_filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
          },
        }).exactOptional(),
        profile: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The search definition using the Query DSL.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
          },
        }).exactOptional(),
        rescore: z
          .xor([GlobalSearchTypesRescoreSchema, z.array(GlobalSearchTypesRescoreSchema)])
          .meta({
            description:
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
            },
          })
          .exactOptional(),
        retriever: TypesRetrieverContainerSchema.meta({
          description:
            'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
          },
        }).exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: TypesSortResultsSchema.meta({
          description:
            'Used to retrieve the next page of hits using a set of sort values from the previous page.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
          },
        }).exactOptional(),
        size: z
          .number()
          .default(10)
          .meta({
            description:
              'The number of hits to return, which must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` property.',
          })
          .exactOptional(),
        slice: TypesSlicedScrollSchema.meta({
          description:
            'Split a scrolled search into multiple slices that can be consumed independently.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
          },
        }).exactOptional(),
        sort: TypesSortSchema.meta({
          description: 'A comma-separated list of <field>:<direction> pairs.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
          },
        }).exactOptional(),
        _source: GlobalSearchTypesSourceConfigSchema.meta({
          description:
            'The source fields that are returned for matching documents.\nThese fields are returned in the `hits._source` property of the search response.\nIf the `stored_fields` property is specified, the `_source` property defaults to `false`.\nOtherwise, it defaults to `true`.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#source-filtering',
          },
        }).exactOptional(),
        fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        suggest: GlobalSearchTypesSuggesterSchema.meta({
          description:
            'Defines a suggester that provides similar looking terms based on a provided text.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
          },
        }).exactOptional(),
        terminate_after: z
          .number()
          .default(0)
          .meta({
            description:
              'The maximum number of documents to collect for each shard.\nIf a query reaches this limit, Elasticsearch terminates the query early.\nElasticsearch collects documents before sorting.\n\nIMPORTANT: Use with caution.\nElasticsearch applies this property to each shard handling the request.\nWhen possible, let Elasticsearch perform early termination automatically.\nAvoid specifying this property for requests that target data streams with backing indices across multiple data tiers.\n\nIf set to `0` (default), the query does not terminate early.',
          })
          .exactOptional(),
        timeout: z
          .string()
          .meta({
            description:
              'The period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
          })
          .exactOptional(),
        track_scores: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
          })
          .exactOptional(),
        version: z
          .boolean()
          .default(false)
          .meta({
            description: 'If `true`, the request returns the document version as part of a hit.',
          })
          .exactOptional(),
        seq_no_primary_term: z
          .boolean()
          .meta({
            description:
              'If `true`, the request returns sequence number and primary term of the last modification of each hit.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/optimistic-concurrency-control',
            },
          })
          .exactOptional(),
        stored_fields: TypesFieldsSchema.meta({
          description:
            'A comma-separated list of stored fields to return as part of a hit.\nIf no fields are specified, no stored fields are included in the response.\nIf this field is specified, the `_source` property defaults to `false`.\nYou can pass `_source: true` to return both source fields and stored fields in the search response.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#stored-fields',
          },
        }).exactOptional(),
        pit: GlobalSearchTypesPointInTimeReferenceSchema.meta({
          description:
            'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
          },
        }).exactOptional(),
        stats: z
          .array(z.string())
          .meta({
            description:
              'The stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indices stats API.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mvt/:field/:zoom/:x/:y',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        field: TypesFieldSchema,
        zoom: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        x: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        y: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        exact_bounds: z.stringbool().default(false).exactOptional(),
        extent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(4096)
          .exactOptional(),
        grid_agg: GlobalSearchMvtTypesGridAggregationTypeSchema.default('geotile').exactOptional(),
        grid_precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(8)
          .exactOptional(),
        grid_type: GlobalSearchMvtTypesGridTypeSchema.default('grid').exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10000)
          .exactOptional(),
        track_total_hits: z
          .union([
            z.stringbool(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
          ])
          .meta({
            description:
              'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
          })
          .default(10000)
          .exactOptional(),
        with_labels: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aggs: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description:
              "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
          })
          .exactOptional(),
        buffer: z
          .number()
          .default(5)
          .meta({
            description:
              'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
          })
          .exactOptional(),
        exact_bounds: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If `false`, the meta layer's feature is the bounding box of the tile.\nIf `true`, the meta layer's feature is a bounding box resulting from a\n`geo_bounds` aggregation. The aggregation runs on <field> values that intersect\nthe `<zoom>/<x>/<y>` tile with `wrap_longitude` set to `false`. The resulting\nbounding box may be larger than the vector tile.",
          })
          .exactOptional(),
        extent: z
          .number()
          .default(4096)
          .meta({
            description:
              'The size, in pixels, of a side of the tile. Vector tiles are square with equal sides.',
          })
          .exactOptional(),
        fields: TypesFieldsSchema.meta({
          description:
            'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
        }).exactOptional(),
        grid_agg: GlobalSearchMvtTypesGridAggregationTypeSchema.meta({
          description: 'The aggregation used to create a grid for the `field`.',
        }).exactOptional(),
        grid_precision: z
          .number()
          .default(8)
          .meta({
            description:
              "Additional zoom levels available through the aggs layer. For example, if `<zoom>` is `7`\nand `grid_precision` is `8`, you can zoom in up to level 15. Accepts 0-8. If 0, results\ndon't include the aggs layer.",
          })
          .exactOptional(),
        grid_type: GlobalSearchMvtTypesGridTypeSchema.default('grid')
          .meta({
            description:
              'Determines the geometry type for features in the aggs layer. In the aggs layer,\neach feature represents a `geotile_grid` cell. If `grid, each feature is a polygon\nof the cells bounding box. If `point`, each feature is a Point that is the centroid\nof the cell.',
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The query DSL used to filter documents for the search.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        }).exactOptional(),
        size: z
          .number()
          .default(10000)
          .meta({
            description:
              "The maximum number of features to return in the hits layer. Accepts 0-10000.\nIf 0, results don't include the hits layer.",
          })
          .exactOptional(),
        sort: TypesSortSchema.meta({
          description:
            "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
        }).exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.default('10000')
          .meta({
            description:
              'The number of hits matching the query to count accurately. If `true`, the exact number\nof hits is returned at the cost of some performance. If `false`, the response does\nnot include the total number of hits matching the query.',
          })
          .exactOptional(),
        with_labels: z
          .boolean()
          .meta({
            description:
              'If `true`, the hits and aggs layers will contain additional point features representing\nsuggested label positions for the original features.\n\n* `Point` and `MultiPoint` features will have one of the points selected.\n* `Polygon` and `MultiPolygon` features will have a single point generated, either the centroid, if it is within the polygon, or another point within the polygon selected from the sorted triangle-tree.\n* `LineString` features will likewise provide a roughly central point selected from the triangle-tree.\n* The aggregation results will provide one central point for each aggregation bucket.\n\nAll attributes from the original features will also be copied to the new label features.\nIn addition, the new features will be distinguishable using the tag `_mvt_label_position`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_mvt/:field/:zoom/:x/:y',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
        field: TypesFieldSchema,
        zoom: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        x: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        y: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        exact_bounds: z.stringbool().default(false).exactOptional(),
        extent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(4096)
          .exactOptional(),
        grid_agg: GlobalSearchMvtTypesGridAggregationTypeSchema.default('geotile').exactOptional(),
        grid_precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(8)
          .exactOptional(),
        grid_type: GlobalSearchMvtTypesGridTypeSchema.default('grid').exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10000)
          .exactOptional(),
        track_total_hits: z
          .union([
            z.stringbool(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
          ])
          .meta({
            description:
              'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
          })
          .default(10000)
          .exactOptional(),
        with_labels: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aggs: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description:
              "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
          })
          .exactOptional(),
        buffer: z
          .number()
          .default(5)
          .meta({
            description:
              'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
          })
          .exactOptional(),
        exact_bounds: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If `false`, the meta layer's feature is the bounding box of the tile.\nIf `true`, the meta layer's feature is a bounding box resulting from a\n`geo_bounds` aggregation. The aggregation runs on <field> values that intersect\nthe `<zoom>/<x>/<y>` tile with `wrap_longitude` set to `false`. The resulting\nbounding box may be larger than the vector tile.",
          })
          .exactOptional(),
        extent: z
          .number()
          .default(4096)
          .meta({
            description:
              'The size, in pixels, of a side of the tile. Vector tiles are square with equal sides.',
          })
          .exactOptional(),
        fields: TypesFieldsSchema.meta({
          description:
            'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
        }).exactOptional(),
        grid_agg: GlobalSearchMvtTypesGridAggregationTypeSchema.meta({
          description: 'The aggregation used to create a grid for the `field`.',
        }).exactOptional(),
        grid_precision: z
          .number()
          .default(8)
          .meta({
            description:
              "Additional zoom levels available through the aggs layer. For example, if `<zoom>` is `7`\nand `grid_precision` is `8`, you can zoom in up to level 15. Accepts 0-8. If 0, results\ndon't include the aggs layer.",
          })
          .exactOptional(),
        grid_type: GlobalSearchMvtTypesGridTypeSchema.default('grid')
          .meta({
            description:
              'Determines the geometry type for features in the aggs layer. In the aggs layer,\neach feature represents a `geotile_grid` cell. If `grid, each feature is a polygon\nof the cells bounding box. If `point`, each feature is a Point that is the centroid\nof the cell.',
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The query DSL used to filter documents for the search.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        }).exactOptional(),
        size: z
          .number()
          .default(10000)
          .meta({
            description:
              "The maximum number of features to return in the hits layer. Accepts 0-10000.\nIf 0, results don't include the hits layer.",
          })
          .exactOptional(),
        sort: TypesSortSchema.meta({
          description:
            "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
        }).exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.default('10000')
          .meta({
            description:
              'The number of hits matching the query to count accurately. If `true`, the exact number\nof hits is returned at the cost of some performance. If `false`, the response does\nnot include the total number of hits matching the query.',
          })
          .exactOptional(),
        with_labels: z
          .boolean()
          .meta({
            description:
              'If `true`, the hits and aggs layers will contain additional point features representing\nsuggested label positions for the original features.\n\n* `Point` and `MultiPoint` features will have one of the points selected.\n* `Polygon` and `MultiPolygon` features will have a single point generated, either the centroid, if it is within the polygon, or another point within the polygon selected from the sorted triangle-tree.\n* `LineString` features will likewise provide a roughly central point selected from the triangle-tree.\n* The aggregation results will provide one central point for each aggregation bucket.\n\nAll attributes from the original features will also be copied to the new label features.\nIn addition, the new features will be distinguishable using the tag `_mvt_label_position`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_search_shards',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(false).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        preference: z.string().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_search_shards',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(false).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        preference: z.string().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_search/template',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        explain: z.stringbool().default(false).exactOptional(),
        ignore_throttled: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        preference: z.string().exactOptional(),
        profile: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        scroll: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        typed_keys: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        explain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, returns detailed information about score calculation as part of each hit.\nIf you specify both this and the `explain` query parameter, the API uses only the query parameter.',
          })
          .exactOptional(),
        id: TypesIdSchema.meta({
          description:
            'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
        }).exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        profile: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the query execution is profiled.' })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_search/template',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        explain: z.stringbool().default(false).exactOptional(),
        ignore_throttled: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        preference: z.string().exactOptional(),
        profile: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        scroll: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        typed_keys: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        explain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, returns detailed information about score calculation as part of each hit.\nIf you specify both this and the `explain` query parameter, the API uses only the query parameter.',
          })
          .exactOptional(),
        id: TypesIdSchema.meta({
          description:
            'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
        }).exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        profile: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the query execution is profiled.' })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_searchable_snapshots/cache/clear',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_searchable_snapshots/stats',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        level: SearchableSnapshotsTypesStatsLevelSchema.default('indices').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_terms_enum',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'json',
      z.object({
        field: TypesFieldSchema.meta({
          description:
            'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
        }),
        size: z
          .number()
          .default(10)
          .meta({ description: 'The number of matching terms to return.' })
          .exactOptional(),
        timeout: TypesDurationSchema.default('1s')
          .meta({
            description:
              'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
          })
          .exactOptional(),
        case_insensitive: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, the provided search string is matched against index terms without case sensitivity.',
          })
          .exactOptional(),
        index_filter: TypesQueryDslQueryContainerSchema.meta({
          description: 'Filter an index shard if the provided query rewrites to `match_none`.',
        }).exactOptional(),
        string: z
          .string()
          .meta({
            description:
              "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
          })
          .exactOptional(),
        search_after: z
          .string()
          .meta({
            description:
              'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_terms_enum',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'json',
      z.object({
        field: TypesFieldSchema.meta({
          description:
            'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
        }),
        size: z
          .number()
          .default(10)
          .meta({ description: 'The number of matching terms to return.' })
          .exactOptional(),
        timeout: TypesDurationSchema.default('1s')
          .meta({
            description:
              'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
          })
          .exactOptional(),
        case_insensitive: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, the provided search string is matched against index terms without case sensitivity.',
          })
          .exactOptional(),
        index_filter: TypesQueryDslQueryContainerSchema.meta({
          description: 'Filter an index shard if the provided query rewrites to `match_none`.',
        }).exactOptional(),
        string: z
          .string()
          .meta({
            description:
              "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
          })
          .exactOptional(),
        search_after: z
          .string()
          .meta({
            description:
              'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_termvectors/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        field_statistics: z.stringbool().default(true).exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: GlobalTermvectorsFilterSchema.meta({
          description:
            'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
          },
        }).exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
          })
          .exactOptional(),
        fields: z
          .array(TypesFieldSchema)
          .meta({
            description:
              'A list of fields to include in the statistics.\nIt is used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        field_statistics: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If `true`, the response includes:\n\n* The document count (how many documents contain this field).\n* The sum of document frequencies (the sum of document frequencies for all terms in this field).\n* The sum of total term frequencies (the sum of total term frequencies of each term in this field).',
          })
          .exactOptional(),
        offsets: z
          .boolean()
          .default(true)
          .meta({ description: 'If `true`, the response includes term offsets.' })
          .exactOptional(),
        payloads: z
          .boolean()
          .default(true)
          .meta({ description: 'If `true`, the response includes term payloads.' })
          .exactOptional(),
        positions: z
          .boolean()
          .default(true)
          .meta({ description: 'If `true`, the response includes term positions.' })
          .exactOptional(),
        term_statistics: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the response includes:\n\n* The total term frequency (how often a term occurs in all documents).\n* The document frequency (the number of documents containing the current term).\n\nBy default these values are not returned since term statistics can have a serious performance impact.',
          })
          .exactOptional(),
        routing: z
          .string()
          .meta({
            description: 'A custom value that is used to route operations to a specific shard.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-shard-routing',
            },
          })
          .exactOptional(),
        version: TypesVersionNumberSchema.meta({
          description: 'If `true`, returns the document version as part of a hit.',
        }).exactOptional(),
        version_type: TypesVersionTypeSchema.meta({
          description: 'The version type.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_termvectors/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        field_statistics: z.stringbool().default(true).exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: GlobalTermvectorsFilterSchema.meta({
          description:
            'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
          },
        }).exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
          })
          .exactOptional(),
        fields: z
          .array(TypesFieldSchema)
          .meta({
            description:
              'A list of fields to include in the statistics.\nIt is used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        field_statistics: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If `true`, the response includes:\n\n* The document count (how many documents contain this field).\n* The sum of document frequencies (the sum of document frequencies for all terms in this field).\n* The sum of total term frequencies (the sum of total term frequencies of each term in this field).',
          })
          .exactOptional(),
        offsets: z
          .boolean()
          .default(true)
          .meta({ description: 'If `true`, the response includes term offsets.' })
          .exactOptional(),
        payloads: z
          .boolean()
          .default(true)
          .meta({ description: 'If `true`, the response includes term payloads.' })
          .exactOptional(),
        positions: z
          .boolean()
          .default(true)
          .meta({ description: 'If `true`, the response includes term positions.' })
          .exactOptional(),
        term_statistics: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the response includes:\n\n* The total term frequency (how often a term occurs in all documents).\n* The document frequency (the number of documents containing the current term).\n\nBy default these values are not returned since term statistics can have a serious performance impact.',
          })
          .exactOptional(),
        routing: z
          .string()
          .meta({
            description: 'A custom value that is used to route operations to a specific shard.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-shard-routing',
            },
          })
          .exactOptional(),
        version: TypesVersionNumberSchema.meta({
          description: 'If `true`, returns the document version as part of a hit.',
        }).exactOptional(),
        version_type: TypesVersionTypeSchema.meta({
          description: 'The version type.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_termvectors',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        field_statistics: z.stringbool().default(true).exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: GlobalTermvectorsFilterSchema.meta({
          description:
            'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
          },
        }).exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
          })
          .exactOptional(),
        fields: z
          .array(TypesFieldSchema)
          .meta({
            description:
              'A list of fields to include in the statistics.\nIt is used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        field_statistics: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If `true`, the response includes:\n\n* The document count (how many documents contain this field).\n* The sum of document frequencies (the sum of document frequencies for all terms in this field).\n* The sum of total term frequencies (the sum of total term frequencies of each term in this field).',
          })
          .exactOptional(),
        offsets: z
          .boolean()
          .default(true)
          .meta({ description: 'If `true`, the response includes term offsets.' })
          .exactOptional(),
        payloads: z
          .boolean()
          .default(true)
          .meta({ description: 'If `true`, the response includes term payloads.' })
          .exactOptional(),
        positions: z
          .boolean()
          .default(true)
          .meta({ description: 'If `true`, the response includes term positions.' })
          .exactOptional(),
        term_statistics: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the response includes:\n\n* The total term frequency (how often a term occurs in all documents).\n* The document frequency (the number of documents containing the current term).\n\nBy default these values are not returned since term statistics can have a serious performance impact.',
          })
          .exactOptional(),
        routing: z
          .string()
          .meta({
            description: 'A custom value that is used to route operations to a specific shard.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-shard-routing',
            },
          })
          .exactOptional(),
        version: TypesVersionNumberSchema.meta({
          description: 'If `true`, returns the document version as part of a hit.',
        }).exactOptional(),
        version_type: TypesVersionTypeSchema.meta({
          description: 'The version type.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_termvectors',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        field_statistics: z.stringbool().default(true).exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: GlobalTermvectorsFilterSchema.meta({
          description:
            'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
          },
        }).exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
          })
          .exactOptional(),
        fields: z
          .array(TypesFieldSchema)
          .meta({
            description:
              'A list of fields to include in the statistics.\nIt is used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        field_statistics: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If `true`, the response includes:\n\n* The document count (how many documents contain this field).\n* The sum of document frequencies (the sum of document frequencies for all terms in this field).\n* The sum of total term frequencies (the sum of total term frequencies of each term in this field).',
          })
          .exactOptional(),
        offsets: z
          .boolean()
          .default(true)
          .meta({ description: 'If `true`, the response includes term offsets.' })
          .exactOptional(),
        payloads: z
          .boolean()
          .default(true)
          .meta({ description: 'If `true`, the response includes term payloads.' })
          .exactOptional(),
        positions: z
          .boolean()
          .default(true)
          .meta({ description: 'If `true`, the response includes term positions.' })
          .exactOptional(),
        term_statistics: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the response includes:\n\n* The total term frequency (how often a term occurs in all documents).\n* The document frequency (the number of documents containing the current term).\n\nBy default these values are not returned since term statistics can have a serious performance impact.',
          })
          .exactOptional(),
        routing: z
          .string()
          .meta({
            description: 'A custom value that is used to route operations to a specific shard.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-shard-routing',
            },
          })
          .exactOptional(),
        version: TypesVersionNumberSchema.meta({
          description: 'If `true`, returns the document version as part of a hit.',
        }).exactOptional(),
        version_type: TypesVersionTypeSchema.meta({
          description: 'The version type.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_update/:id',
    sValidator('param', z.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        include_source_on_error: z.stringbool().default(true).exactOptional(),
        lang: z.string().default('painless').exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        retry_on_conflict: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1m')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .default('true')
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        detect_noop: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If `true`, the `result` in the response is set to `noop` (no operation) when there are no changes to the document.',
          })
          .exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'A partial update to an existing document.\nIf both `doc` and `script` are specified, `doc` is ignored.',
          })
          .exactOptional(),
        doc_as_upsert: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If `true`, use the contents of 'doc' as the value of 'upsert'.\nNOTE: Using ingest pipelines with `doc_as_upsert` is not supported.",
          })
          .exactOptional(),
        script: TypesScriptSchema.meta({
          description: 'The script to run to update the document.',
        }).exactOptional(),
        scripted_upsert: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, run the script whether or not the document exists.' })
          .exactOptional(),
        _source: GlobalSearchTypesSourceConfigSchema.default('true')
          .meta({
            description:
              'If `false`, turn off source retrieval.\nYou can also specify a comma-separated list of the fields you want to retrieve.',
          })
          .exactOptional(),
        upsert: z
          .object({})
          .meta({
            description:
              "If the document does not already exist, the contents of 'upsert' are inserted as a new document.\nIf the document exists, the 'script' is run.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_update_by_query',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        conflicts: TypesConflictsSchema.default('abort').exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        lenient: z.stringbool().default(false).exactOptional(),
        max_docs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pipeline: z.string().exactOptional(),
        preference: z.string().exactOptional(),
        q: z.string().exactOptional(),
        refresh: z.stringbool().default(false).exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(-1)
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        scroll: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('5m')
          .exactOptional(),
        scroll_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1000)
          .exactOptional(),
        search_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        slices: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesSlicesCalculationSchema,
          ])
          .meta({ description: 'Slices configuration used to parallelize a process.' })
          .default('1')
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1m')
          .exactOptional(),
        version: z.stringbool().exactOptional(),
        version_type: z.stringbool().exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        max_docs: z
          .number()
          .meta({ description: 'The maximum number of documents to update.' })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The documents to update using the Query DSL.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
          },
        }).exactOptional(),
        script: TypesScriptSchema.meta({
          description: 'The script to run to update the document source or metadata when updating.',
        }).exactOptional(),
        slice: TypesSlicedScrollSchema.meta({
          description:
            'Slice the request manually using the provided slice ID and total number of slices.',
        }).exactOptional(),
        conflicts: TypesConflictsSchema.default('abort')
          .meta({
            description:
              'The preferred behavior when update by query hits version conflicts: `abort` or `proceed`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

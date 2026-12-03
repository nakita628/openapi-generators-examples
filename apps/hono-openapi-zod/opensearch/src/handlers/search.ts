import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDerivedFieldSchema,
  CommonDurationSchema,
  CommonFieldSchema,
  CommonFieldsSchema,
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonScriptFieldSchema,
  CommonScrollIdSchema,
  CommonScrollIdsSchema,
  CommonSlicedScrollSchema,
  CommonSortSchema,
  CommonSortResultsSchema,
  CommonSuggestModeSchema,
  CommonAggregationsAggregationContainerSchema,
  CommonQueryDslFieldAndFormatSchema,
  CommonQueryDslOperatorSchema,
  CommonQueryDslQueryContainerSchema,
  CoreSearchFieldCollapseSchema,
  CoreSearchHighlightSchema,
  CoreSearchPointInTimeReferenceSchema,
  CoreSearchRescoreSchema,
  CoreSearchSourceConfigSchema,
  CoreSearchSuggesterSchema,
  CoreSearchTrackHitsSchema,
  SearchPipelineCommonSearchPipelineStructureSchema,
  ClearScroll200Response,
  ClearScroll404Response,
  DeleteAllPits200Response,
  DeletePit200Response,
  GetAllPits200Response,
  Scroll200Response,
  SearchPipelineDelete200Response,
  SearchPipelineGet200Response,
  SearchPipelinePut200Response,
  SearchTemplate200Response,
  Search200Response,
  Search400Response,
  Search404Response,
} from '../components'

export const searchHandler = new Hono()
  .get(
    '/_search',
    describeRoute({
      operationId: 'search.0',
      description: 'Returns results matching a query.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/search/' },
      responses: { '200': Search200Response, '400': Search400Response, '404': Search404Response },
    }),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        allow_partial_search_results: z.stringbool().default(true).exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(512)
          .exactOptional(),
        cancel_after_time_interval: CommonDurationSchema.exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_named_queries_score: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          })
          .exactOptional(),
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          })
          .exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        seq_no_primary_term: z.stringbool().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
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
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stored_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        suggest_field: CommonFieldSchema.exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z.stringbool().exactOptional(),
        track_total_hits: z
          .union([
            z.stringbool(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ])
          .meta({
            description:
              'The number of hits matching the query. When `true`, the exact\nnumber of hits is returned at the cost of some performance. When `false`, the\nresponse does not include the total number of hits matching the query.\nDefault is `10,000` hits.',
          })
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        verbose_pipeline: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    validator(
      'json',
      z
        .object({
          aggregations: z
            .record(z.string(), CommonAggregationsAggregationContainerSchema)
            .meta({
              description: 'Defines the aggregations that are run as part of the search request.',
            })
            .exactOptional(),
          aggs: z
            .record(z.string(), CommonAggregationsAggregationContainerSchema)
            .meta({
              description: 'Defines the aggregations that are run as part of the search request.',
            })
            .exactOptional(),
          collapse: CoreSearchFieldCollapseSchema.exactOptional(),
          explain: z
            .boolean()
            .meta({
              description:
                'If `true`, returns detailed information about score computation as part of a hit.',
            })
            .exactOptional(),
          ext: z
            .any()
            .meta({
              description: 'Configuration of search extensions defined by OpenSearch plugins.',
            })
            .exactOptional(),
          from: z
            .int32()
            .meta({
              description:
                'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            })
            .exactOptional(),
          highlight: CoreSearchHighlightSchema.exactOptional(),
          track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
          indices_boost: z
            .array(z.record(z.string(), z.float32()))
            .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
            .exactOptional(),
          docvalue_fields: z
            .array(CommonQueryDslFieldAndFormatSchema)
            .meta({
              description:
                'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
            })
            .exactOptional(),
          min_score: z
            .float32()
            .meta({
              description:
                'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
            })
            .exactOptional(),
          post_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
          profile: z
            .boolean()
            .meta({
              description:
                'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            })
            .exactOptional(),
          search_pipeline: z
            .string()
            .meta({
              description: 'Customizable sequence of processing stages applied to search queries.',
            })
            .exactOptional(),
          verbose_pipeline: z
            .boolean()
            .meta({ description: 'Enables or disables verbose mode for the search pipeline.' })
            .exactOptional(),
          query: CommonQueryDslQueryContainerSchema.exactOptional(),
          rescore: z
            .xor([CoreSearchRescoreSchema, z.array(CoreSearchRescoreSchema)])
            .meta({
              description:
                'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            })
            .exactOptional(),
          script_fields: z
            .record(z.string(), CommonScriptFieldSchema)
            .meta({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            })
            .exactOptional(),
          search_after: CommonSortResultsSchema.exactOptional(),
          size: z
            .int32()
            .meta({
              description:
                'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            })
            .exactOptional(),
          slice: CommonSlicedScrollSchema.exactOptional(),
          sort: CommonSortSchema.exactOptional(),
          _source: CoreSearchSourceConfigSchema.exactOptional(),
          fields: z
            .array(CommonQueryDslFieldAndFormatSchema)
            .meta({
              description:
                'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            })
            .exactOptional(),
          suggest: CoreSearchSuggesterSchema.exactOptional(),
          terminate_after: z
            .int32()
            .meta({
              description:
                'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
            })
            .exactOptional(),
          timeout: z
            .string()
            .meta({
              description:
                'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
            })
            .exactOptional(),
          track_scores: z
            .boolean()
            .meta({
              description:
                'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
            })
            .exactOptional(),
          include_named_queries_score: z
            .boolean()
            .meta({ description: 'Whether to return scores with named queries. Default is false.' })
            .exactOptional(),
          version: z
            .boolean()
            .meta({ description: 'If `true`, returns document version as part of a hit.' })
            .exactOptional(),
          seq_no_primary_term: z
            .boolean()
            .meta({
              description:
                'If `true`, returns sequence number and primary term of the last modification of each hit.',
            })
            .exactOptional(),
          stored_fields: CommonFieldsSchema.exactOptional(),
          pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
          stats: z
            .array(z.string())
            .meta({
              description:
                'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
            })
            .exactOptional(),
          derived: z.record(z.string(), CommonDerivedFieldSchema).exactOptional(),
        })
        .meta({ description: 'The search definition using the Query DSL' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_search',
    describeRoute({
      operationId: 'search.1',
      description: 'Returns results matching a query.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/search/' },
      responses: { '200': Search200Response, '400': Search400Response, '404': Search404Response },
    }),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        allow_partial_search_results: z.stringbool().default(true).exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(512)
          .exactOptional(),
        cancel_after_time_interval: CommonDurationSchema.exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_named_queries_score: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          })
          .exactOptional(),
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          })
          .exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        seq_no_primary_term: z.stringbool().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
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
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stored_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        suggest_field: CommonFieldSchema.exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z.stringbool().exactOptional(),
        track_total_hits: z
          .union([
            z.stringbool(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ])
          .meta({
            description:
              'The number of hits matching the query. When `true`, the exact\nnumber of hits is returned at the cost of some performance. When `false`, the\nresponse does not include the total number of hits matching the query.\nDefault is `10,000` hits.',
          })
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        verbose_pipeline: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    validator(
      'json',
      z
        .object({
          aggregations: z
            .record(z.string(), CommonAggregationsAggregationContainerSchema)
            .meta({
              description: 'Defines the aggregations that are run as part of the search request.',
            })
            .exactOptional(),
          aggs: z
            .record(z.string(), CommonAggregationsAggregationContainerSchema)
            .meta({
              description: 'Defines the aggregations that are run as part of the search request.',
            })
            .exactOptional(),
          collapse: CoreSearchFieldCollapseSchema.exactOptional(),
          explain: z
            .boolean()
            .meta({
              description:
                'If `true`, returns detailed information about score computation as part of a hit.',
            })
            .exactOptional(),
          ext: z
            .any()
            .meta({
              description: 'Configuration of search extensions defined by OpenSearch plugins.',
            })
            .exactOptional(),
          from: z
            .int32()
            .meta({
              description:
                'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            })
            .exactOptional(),
          highlight: CoreSearchHighlightSchema.exactOptional(),
          track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
          indices_boost: z
            .array(z.record(z.string(), z.float32()))
            .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
            .exactOptional(),
          docvalue_fields: z
            .array(CommonQueryDslFieldAndFormatSchema)
            .meta({
              description:
                'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
            })
            .exactOptional(),
          min_score: z
            .float32()
            .meta({
              description:
                'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
            })
            .exactOptional(),
          post_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
          profile: z
            .boolean()
            .meta({
              description:
                'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            })
            .exactOptional(),
          search_pipeline: z
            .string()
            .meta({
              description: 'Customizable sequence of processing stages applied to search queries.',
            })
            .exactOptional(),
          verbose_pipeline: z
            .boolean()
            .meta({ description: 'Enables or disables verbose mode for the search pipeline.' })
            .exactOptional(),
          query: CommonQueryDslQueryContainerSchema.exactOptional(),
          rescore: z
            .xor([CoreSearchRescoreSchema, z.array(CoreSearchRescoreSchema)])
            .meta({
              description:
                'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            })
            .exactOptional(),
          script_fields: z
            .record(z.string(), CommonScriptFieldSchema)
            .meta({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            })
            .exactOptional(),
          search_after: CommonSortResultsSchema.exactOptional(),
          size: z
            .int32()
            .meta({
              description:
                'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            })
            .exactOptional(),
          slice: CommonSlicedScrollSchema.exactOptional(),
          sort: CommonSortSchema.exactOptional(),
          _source: CoreSearchSourceConfigSchema.exactOptional(),
          fields: z
            .array(CommonQueryDslFieldAndFormatSchema)
            .meta({
              description:
                'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            })
            .exactOptional(),
          suggest: CoreSearchSuggesterSchema.exactOptional(),
          terminate_after: z
            .int32()
            .meta({
              description:
                'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
            })
            .exactOptional(),
          timeout: z
            .string()
            .meta({
              description:
                'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
            })
            .exactOptional(),
          track_scores: z
            .boolean()
            .meta({
              description:
                'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
            })
            .exactOptional(),
          include_named_queries_score: z
            .boolean()
            .meta({ description: 'Whether to return scores with named queries. Default is false.' })
            .exactOptional(),
          version: z
            .boolean()
            .meta({ description: 'If `true`, returns document version as part of a hit.' })
            .exactOptional(),
          seq_no_primary_term: z
            .boolean()
            .meta({
              description:
                'If `true`, returns sequence number and primary term of the last modification of each hit.',
            })
            .exactOptional(),
          stored_fields: CommonFieldsSchema.exactOptional(),
          pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
          stats: z
            .array(z.string())
            .meta({
              description:
                'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
            })
            .exactOptional(),
          derived: z.record(z.string(), CommonDerivedFieldSchema).exactOptional(),
        })
        .meta({ description: 'The search definition using the Query DSL' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_search/pipeline',
    describeRoute({
      operationId: 'search_pipeline.get.0',
      description: 'Retrieves information about a specified search pipeline.',
      responses: { '200': SearchPipelineGet200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_search/pipeline/:id',
    describeRoute({
      operationId: 'search_pipeline.get.1',
      description: 'Retrieves information about a specified search pipeline.',
      responses: { '200': SearchPipelineGet200Response },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_search/pipeline/:id',
    describeRoute({
      operationId: 'search_pipeline.put.0',
      description: 'Creates or replaces the specified search pipeline.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/search-plugins/search-pipelines/creating-search-pipeline/',
      },
      responses: { '200': SearchPipelinePut200Response },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    validator('json', SearchPipelineCommonSearchPipelineStructureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_search/pipeline/:id',
    describeRoute({
      operationId: 'search_pipeline.delete.0',
      description: 'Deletes the specified search pipeline.',
      responses: { '200': SearchPipelineDelete200Response },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_search/point_in_time',
    describeRoute({
      operationId: 'delete_pit.0',
      description: 'Deletes one or more point in time searches based on the IDs passed.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/search-plugins/point-in-time-api/#delete-pits',
      },
      responses: { '200': DeletePit200Response },
    }),
    validator(
      'query',
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    validator(
      'json',
      z
        .object({ pit_id: z.array(z.string()) })
        .meta({ description: 'The point-in-time ids to be deleted' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_search/point_in_time/_all',
    describeRoute({
      operationId: 'get_all_pits.0',
      description: 'Lists all active point in time searches.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/search-plugins/point-in-time-api/#list-all-pits',
      },
      responses: { '200': GetAllPits200Response },
    }),
    validator(
      'query',
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_search/point_in_time/_all',
    describeRoute({
      operationId: 'delete_all_pits.0',
      description: 'Deletes all active point in time searches.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/search-plugins/point-in-time-api/#delete-pits',
      },
      responses: { '200': DeleteAllPits200Response },
    }),
    validator(
      'query',
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_search/scroll',
    describeRoute({
      operationId: 'scroll.0',
      description: 'Allows to retrieve a large numbers of results from a single search request.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/scroll/#path-and-http-methods',
      },
      responses: { '200': Scroll200Response },
    }),
    validator(
      'query',
      z.object({
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        scroll_id: CommonScrollIdSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    validator(
      'json',
      z.object({
        scroll: CommonDurationSchema.exactOptional(),
        scroll_id: CommonScrollIdSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_search/scroll',
    describeRoute({
      operationId: 'scroll.1',
      description: 'Allows to retrieve a large numbers of results from a single search request.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/scroll/#path-and-http-methods',
      },
      responses: { '200': Scroll200Response },
    }),
    validator(
      'query',
      z.object({
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        scroll_id: CommonScrollIdSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    validator(
      'json',
      z.object({
        scroll: CommonDurationSchema.exactOptional(),
        scroll_id: CommonScrollIdSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_search/scroll',
    describeRoute({
      operationId: 'clear_scroll.0',
      description: 'Explicitly clears the search context for a scroll.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/scroll/' },
      responses: { '200': ClearScroll200Response, '404': ClearScroll404Response },
    }),
    validator(
      'query',
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    validator(
      'json',
      z
        .object({ scroll_id: CommonScrollIdsSchema.exactOptional() })
        .meta({
          description:
            'A comma-separated list of scroll IDs to clear if none was specified using the `scroll_id` parameter',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_search/scroll/:scroll_id',
    describeRoute({
      operationId: 'scroll.2',
      deprecated: true,
      description: 'Allows to retrieve a large numbers of results from a single search request.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/scroll/#path-and-http-methods',
      },
      responses: { '200': Scroll200Response },
    }),
    validator('param', z.object({ scroll_id: CommonScrollIdSchema })),
    validator(
      'query',
      z.object({
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        scroll_id: CommonScrollIdSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    validator(
      'json',
      z.object({
        scroll: CommonDurationSchema.exactOptional(),
        scroll_id: CommonScrollIdSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_search/scroll/:scroll_id',
    describeRoute({
      operationId: 'scroll.3',
      deprecated: true,
      description: 'Allows to retrieve a large numbers of results from a single search request.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/scroll/#path-and-http-methods',
      },
      responses: { '200': Scroll200Response },
    }),
    validator('param', z.object({ scroll_id: CommonScrollIdSchema })),
    validator(
      'query',
      z.object({
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        scroll_id: CommonScrollIdSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    validator(
      'json',
      z.object({
        scroll: CommonDurationSchema.exactOptional(),
        scroll_id: CommonScrollIdSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_search/scroll/:scroll_id',
    describeRoute({
      operationId: 'clear_scroll.1',
      deprecated: true,
      description: 'Explicitly clears the search context for a scroll.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/scroll/' },
      responses: { '200': ClearScroll200Response, '404': ClearScroll404Response },
    }),
    validator(
      'param',
      z.object({
        scroll_id: z.union([
          CommonScrollIdSchema.meta({ description: 'A single scroll identifier.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonScrollIdSchema),
            )
            .meta({ description: 'A list of scroll identifiers.' }),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    validator(
      'json',
      z
        .object({ scroll_id: CommonScrollIdsSchema.exactOptional() })
        .meta({
          description:
            'A comma-separated list of scroll IDs to clear if none was specified using the `scroll_id` parameter',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_search/template',
    describeRoute({
      operationId: 'search_template.0',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/search-plugins/search-template/' },
      responses: { '200': SearchTemplate200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        profile: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    validator(
      'json',
      z
        .object({
          explain: z
            .boolean()
            .meta({
              description:
                'If `true`, returns detailed information about score calculation as part of each hit.',
            })
            .exactOptional(),
          id: CommonIdSchema.exactOptional(),
          params: z
            .any()
            .meta({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            })
            .exactOptional(),
          profile: z
            .boolean()
            .meta({ description: 'If `true`, the query execution is profiled.' })
            .exactOptional(),
          source: z
            .string()
            .meta({
              description:
                'An inline search template. Supports the same parameters as the search API\nrequest body. Also supports Mustache variables. If no id is specified, this\nparameter is required.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The search definition template and its parameters.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_search/template',
    describeRoute({
      operationId: 'search_template.1',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/search-plugins/search-template/' },
      responses: { '200': SearchTemplate200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        profile: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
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
    validator(
      'json',
      z
        .object({
          explain: z
            .boolean()
            .meta({
              description:
                'If `true`, returns detailed information about score calculation as part of each hit.',
            })
            .exactOptional(),
          id: CommonIdSchema.exactOptional(),
          params: z
            .any()
            .meta({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            })
            .exactOptional(),
          profile: z
            .boolean()
            .meta({ description: 'If `true`, the query execution is profiled.' })
            .exactOptional(),
          source: z
            .string()
            .meta({
              description:
                'An inline search template. Supports the same parameters as the search API\nrequest body. Also supports Mustache variables. If no id is specified, this\nparameter is required.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The search definition template and its parameters.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

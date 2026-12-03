import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalSearchResponseBodySchema,
  GlobalSearchTypesFieldCollapseSchema,
  GlobalSearchTypesHighlightSchema,
  GlobalSearchTypesHitsMetadataSchema,
  GlobalSearchTypesPointInTimeReferenceSchema,
  GlobalSearchTypesProfileSchema,
  GlobalSearchTypesRescoreSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  GlobalSearchTypesSuggestSchema,
  GlobalSearchTypesSuggesterSchema,
  GlobalSearchTypesTrackHitsSchema,
  TypesAggregationsAggregateSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesClusterStatisticsSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesFieldSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesKnnSearchSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslFieldAndFormatSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRankContainerSchema,
  TypesRetrieverContainerSchema,
  TypesRoutingSchema,
  TypesScriptFieldSchema,
  TypesScriptSourceSchema,
  TypesScrollIdSchema,
  TypesScrollIdsSchema,
  TypesSearchTypeSchema,
  TypesShardStatisticsSchema,
  TypesSlicedScrollSchema,
  TypesSortResultsSchema,
  TypesSuggestModeSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchScroll: t.procedure
    .input(
      type({
        'scroll?': TypesDurationSchema,
        'scroll_id?': TypesScrollIdSchema,
        'rest_total_hits_as_int?': 'boolean',
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchScroll: t.procedure
    .input(
      type({
        'scroll?': TypesDurationSchema,
        'scroll_id?': TypesScrollIdSchema,
        'rest_total_hits_as_int?': 'boolean',
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchScroll: t.procedure
    .input(
      type({
        'scroll_id?': TypesScrollIdsSchema.describe(
          'The scroll IDs to clear.\nTo clear all scroll IDs, use `_all`.',
        ),
      }),
    )
    .output(
      type({
        succeeded: type('boolean').describe(
          'If `true`, the request succeeded.\nThis does not indicate whether any scrolling search requests were cleared.',
        ),
        num_freed: type('number').describe('The number of scrolling search requests cleared.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchScrollScrollId: t.procedure
    .input(
      type({
        scroll_id: TypesScrollIdSchema,
        'scroll?': TypesDurationSchema,
        'rest_total_hits_as_int?': 'boolean',
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchScrollScrollId: t.procedure
    .input(
      type({
        scroll_id: TypesScrollIdSchema,
        'scroll?': TypesDurationSchema,
        'rest_total_hits_as_int?': 'boolean',
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchScrollScrollId: t.procedure
    .input(type({ scroll_id: TypesScrollIdsSchema }))
    .output(
      type({
        succeeded: type('boolean').describe(
          'If `true`, the request succeeded.\nThis does not indicate whether any scrolling search requests were cleared.',
        ),
        num_freed: type('number').describe('The number of scrolling search requests cleared.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearch: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'allow_partial_search_results?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'batched_reduce_size?': 'number',
        'ccs_minimize_roundtrips?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'docvalue_fields?': TypesFieldsSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_named_queries_score?': 'boolean',
        'lenient?': 'boolean',
        'max_concurrent_shard_requests?': 'number',
        'preference?': 'string',
        'pre_filter_shard_size?': 'number',
        'request_cache?': 'boolean',
        'routing?': TypesRoutingSchema,
        'scroll?': TypesDurationSchema,
        'search_type?': TypesSearchTypeSchema,
        'stats?': 'string[] | string',
        'stored_fields?': TypesFieldsSchema,
        'suggest_field?': TypesFieldSchema,
        'suggest_mode?': TypesSuggestModeSchema,
        'suggest_size?': 'number',
        'suggest_text?': 'string',
        'terminate_after?': 'number',
        'timeout?': TypesDurationSchema,
        'track_total_hits?': GlobalSearchTypesTrackHitsSchema,
        'track_scores?': 'boolean',
        'typed_keys?': 'boolean',
        'rest_total_hits_as_int?': 'boolean',
        'version?': 'boolean',
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_exclude_vectors?': 'boolean',
        '_source_includes?': TypesFieldsSchema,
        'seq_no_primary_term?': 'boolean',
        'q?': 'string',
        'size?': 'number',
        'from?': 'number',
        'sort?': 'string | string[]',
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }).describe(
          'Defines the aggregations that are run as part of the search request.',
        ),
        'collapse?': GlobalSearchTypesFieldCollapseSchema.describe(
          'Collapses search results the values of the specified field.',
        ),
        'ext?': type({ '[string]': type({}) }).describe(
          'Configuration of search extensions defined by Elasticsearch plugins.',
        ),
        'highlight?': GlobalSearchTypesHighlightSchema.describe(
          'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
        ),
        'indices_boost?': type(type({ '[string]': 'number' }))
          .array()
          .describe(
            'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
          ),
        'knn?': type(TypesKnnSearchSchema)
          .or(type(TypesKnnSearchSchema).array())
          .describe('The approximate kNN search to run.'),
        'rank?': TypesRankContainerSchema.describe('The Reciprocal Rank Fusion (RRF) to use.'),
        'min_score?': type('number').describe(
          'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
        ),
        'post_filter?': TypesQueryDslQueryContainerSchema.describe(
          'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
        ),
        'profile?': type('boolean').describe(
          'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        ),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'The search definition using the Query DSL.',
        ),
        'rescore?': type(GlobalSearchTypesRescoreSchema)
          .or(type(GlobalSearchTypesRescoreSchema).array())
          .describe(
            'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
          ),
        'retriever?': TypesRetrieverContainerSchema.describe(
          'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
        ),
        'script_fields?': type({ '[string]': TypesScriptFieldSchema }).describe(
          'Retrieve a script evaluation (based on different fields) for each hit.',
        ),
        'search_after?': TypesSortResultsSchema.describe(
          'Used to retrieve the next page of hits using a set of sort values from the previous page.',
        ),
        'slice?': TypesSlicedScrollSchema.describe(
          'Split a scrolled search into multiple slices that can be consumed independently.',
        ),
        'fields?': type(TypesQueryDslFieldAndFormatSchema)
          .array()
          .describe(
            'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          ),
        'suggest?': GlobalSearchTypesSuggesterSchema.describe(
          'Defines a suggester that provides similar looking terms based on a provided text.',
        ),
        'pit?': GlobalSearchTypesPointInTimeReferenceSchema.describe(
          'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
        ),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearch: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'allow_partial_search_results?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'batched_reduce_size?': 'number',
        'ccs_minimize_roundtrips?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'docvalue_fields?': TypesFieldsSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_named_queries_score?': 'boolean',
        'lenient?': 'boolean',
        'max_concurrent_shard_requests?': 'number',
        'preference?': 'string',
        'pre_filter_shard_size?': 'number',
        'request_cache?': 'boolean',
        'routing?': TypesRoutingSchema,
        'scroll?': TypesDurationSchema,
        'search_type?': TypesSearchTypeSchema,
        'stats?': 'string[] | string',
        'stored_fields?': TypesFieldsSchema,
        'suggest_field?': TypesFieldSchema,
        'suggest_mode?': TypesSuggestModeSchema,
        'suggest_size?': 'number',
        'suggest_text?': 'string',
        'terminate_after?': 'number',
        'timeout?': TypesDurationSchema,
        'track_total_hits?': GlobalSearchTypesTrackHitsSchema,
        'track_scores?': 'boolean',
        'typed_keys?': 'boolean',
        'rest_total_hits_as_int?': 'boolean',
        'version?': 'boolean',
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_exclude_vectors?': 'boolean',
        '_source_includes?': TypesFieldsSchema,
        'seq_no_primary_term?': 'boolean',
        'q?': 'string',
        'size?': 'number',
        'from?': 'number',
        'sort?': 'string | string[]',
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }).describe(
          'Defines the aggregations that are run as part of the search request.',
        ),
        'collapse?': GlobalSearchTypesFieldCollapseSchema.describe(
          'Collapses search results the values of the specified field.',
        ),
        'ext?': type({ '[string]': type({}) }).describe(
          'Configuration of search extensions defined by Elasticsearch plugins.',
        ),
        'highlight?': GlobalSearchTypesHighlightSchema.describe(
          'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
        ),
        'indices_boost?': type(type({ '[string]': 'number' }))
          .array()
          .describe(
            'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
          ),
        'knn?': type(TypesKnnSearchSchema)
          .or(type(TypesKnnSearchSchema).array())
          .describe('The approximate kNN search to run.'),
        'rank?': TypesRankContainerSchema.describe('The Reciprocal Rank Fusion (RRF) to use.'),
        'min_score?': type('number').describe(
          'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
        ),
        'post_filter?': TypesQueryDslQueryContainerSchema.describe(
          'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
        ),
        'profile?': type('boolean').describe(
          'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        ),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'The search definition using the Query DSL.',
        ),
        'rescore?': type(GlobalSearchTypesRescoreSchema)
          .or(type(GlobalSearchTypesRescoreSchema).array())
          .describe(
            'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
          ),
        'retriever?': TypesRetrieverContainerSchema.describe(
          'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
        ),
        'script_fields?': type({ '[string]': TypesScriptFieldSchema }).describe(
          'Retrieve a script evaluation (based on different fields) for each hit.',
        ),
        'search_after?': TypesSortResultsSchema.describe(
          'Used to retrieve the next page of hits using a set of sort values from the previous page.',
        ),
        'slice?': TypesSlicedScrollSchema.describe(
          'Split a scrolled search into multiple slices that can be consumed independently.',
        ),
        'fields?': type(TypesQueryDslFieldAndFormatSchema)
          .array()
          .describe(
            'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          ),
        'suggest?': GlobalSearchTypesSuggesterSchema.describe(
          'Defines a suggester that provides similar looking terms based on a provided text.',
        ),
        'pit?': GlobalSearchTypesPointInTimeReferenceSchema.describe(
          'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
        ),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchTemplate: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'ccs_minimize_roundtrips?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'preference?': 'string',
        'profile?': 'boolean',
        'routing?': TypesRoutingSchema,
        'scroll?': TypesDurationSchema,
        'search_type?': TypesSearchTypeSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        'id?': TypesIdSchema.describe(
          'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
        ),
        'params?': type({ '[string]': type({}) }).describe(
          'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        ),
        'source?': TypesScriptSourceSchema.describe(
          "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
        ),
      }),
    )
    .output(
      type({
        took: 'number',
        timed_out: 'boolean',
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        'aggregations?': type({ '[string]': TypesAggregationsAggregateSchema }),
        '_clusters?': TypesClusterStatisticsSchema,
        'fields?': type({ '[string]': type({}) }),
        'max_score?': 'number',
        'num_reduce_phases?': 'number',
        'profile?': GlobalSearchTypesProfileSchema,
        'pit_id?': TypesIdSchema,
        '_scroll_id?': TypesScrollIdSchema,
        'suggest?': type({ '[string]': type(GlobalSearchTypesSuggestSchema).array() }),
        'terminated_early?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchTemplate: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'ccs_minimize_roundtrips?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'preference?': 'string',
        'profile?': 'boolean',
        'routing?': TypesRoutingSchema,
        'scroll?': TypesDurationSchema,
        'search_type?': TypesSearchTypeSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        'id?': TypesIdSchema.describe(
          'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
        ),
        'params?': type({ '[string]': type({}) }).describe(
          'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        ),
        'source?': TypesScriptSourceSchema.describe(
          "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
        ),
      }),
    )
    .output(
      type({
        took: 'number',
        timed_out: 'boolean',
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        'aggregations?': type({ '[string]': TypesAggregationsAggregateSchema }),
        '_clusters?': TypesClusterStatisticsSchema,
        'fields?': type({ '[string]': type({}) }),
        'max_score?': 'number',
        'num_reduce_phases?': 'number',
        'profile?': GlobalSearchTypesProfileSchema,
        'pit_id?': TypesIdSchema,
        '_scroll_id?': TypesScrollIdSchema,
        'suggest?': type({ '[string]': type(GlobalSearchTypesSuggestSchema).array() }),
        'terminated_early?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AsyncSearchStatusStatusResponseBaseSchema,
  AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema,
  GlobalSearchTypesFieldCollapseSchema,
  GlobalSearchTypesHighlightSchema,
  GlobalSearchTypesPointInTimeReferenceSchema,
  GlobalSearchTypesRescoreSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  GlobalSearchTypesSuggesterSchema,
  GlobalSearchTypesTrackHitsSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesAggregationsAggregationContainerSchema,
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
  TypesRoutingSchema,
  TypesScriptFieldSchema,
  TypesSearchTypeSchema,
  TypesSlicedScrollSchema,
  TypesSortResultsSchema,
  TypesSuggestModeSchema,
} from '../components'

const t = initTRPC.create()

export const asyncSearchRouter = t.router({
  getAsyncSearchId: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'keep_alive?': TypesDurationSchema,
        'typed_keys?': 'boolean',
        'wait_for_completion_timeout?': TypesDurationSchema,
        'return_intermediate_results?': 'boolean',
      }),
    )
    .output(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsyncSearchId: t.procedure
    .input(type({ id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsyncSearchStatusId: t.procedure
    .input(type({ id: TypesIdSchema, 'keep_alive?': TypesDurationSchema }))
    .output(AsyncSearchStatusStatusResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsyncSearch: t.procedure
    .input(
      type({
        'wait_for_completion_timeout?': TypesDurationSchema,
        'keep_alive?': TypesDurationSchema,
        'keep_on_completion?': 'boolean',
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
        'lenient?': 'boolean',
        'max_concurrent_shard_requests?': 'number',
        'preference?': 'string',
        'request_cache?': 'boolean',
        'routing?': TypesRoutingSchema,
        'search_type?': TypesSearchTypeSchema,
        'stats?': 'string[]',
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
        '_source_includes?': TypesFieldsSchema,
        'seq_no_primary_term?': 'boolean',
        'q?': 'string',
        'size?': 'number',
        'from?': 'number',
        'sort?': 'string | string[]',
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }),
        'collapse?': GlobalSearchTypesFieldCollapseSchema,
        'ext?': type({ '[string]': type({}) }).describe(
          'Configuration of search extensions defined by Elasticsearch plugins.',
        ),
        'highlight?': GlobalSearchTypesHighlightSchema,
        'indices_boost?': type(type({ '[string]': 'number' }))
          .array()
          .describe('Boosts the _score of documents from specified indices.'),
        'knn?': type(TypesKnnSearchSchema)
          .or(type(TypesKnnSearchSchema).array())
          .describe('Defines the approximate kNN search to run.'),
        'min_score?': type('number').describe(
          'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
        ),
        'post_filter?': TypesQueryDslQueryContainerSchema,
        'profile?': 'boolean',
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Defines the search definition using the Query DSL.',
        ),
        'rescore?': type(GlobalSearchTypesRescoreSchema).or(
          type(GlobalSearchTypesRescoreSchema).array(),
        ),
        'script_fields?': type({ '[string]': TypesScriptFieldSchema }).describe(
          'Retrieve a script evaluation (based on different fields) for each hit.',
        ),
        'search_after?': TypesSortResultsSchema,
        'slice?': TypesSlicedScrollSchema,
        'fields?': type(TypesQueryDslFieldAndFormatSchema)
          .array()
          .describe(
            'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          ),
        'suggest?': GlobalSearchTypesSuggesterSchema,
        'pit?': GlobalSearchTypesPointInTimeReferenceSchema.describe(
          'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        ),
      }),
    )
    .output(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

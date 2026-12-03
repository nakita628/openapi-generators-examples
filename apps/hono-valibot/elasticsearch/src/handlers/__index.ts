import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        wait_for_completion_timeout: v.optional(TypesDurationSchema, '1s'),
        keep_alive: v.optional(TypesDurationSchema, '5d'),
        keep_on_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        allow_partial_search_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        batched_reduce_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        preference: v.optional(v.string(), 'random'),
        request_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        search_type: v.optional(TypesSearchTypeSchema),
        stats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        stored_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        suggest_field: v.optional(TypesFieldSchema),
        suggest_mode: v.optional(TypesSuggestModeSchema, 'missing'),
        suggest_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        timeout: v.optional(TypesDurationSchema),
        track_total_hits: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ]),
            v.description(
              'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
            ),
          ),
        ),
        track_scores: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        q: v.optional(v.string()),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregationContainerSchema)),
        collapse: v.optional(GlobalSearchTypesFieldCollapseSchema),
        explain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, returns detailed information about score computation as part of a hit.',
          ),
        ),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
          ),
        ),
        from: v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'Starting document offset. By default, you cannot page through more than 10,000\nhits using the from and size parameters. To page through more hits, use the\nsearch_after parameter.',
          ),
        ),
        highlight: v.optional(GlobalSearchTypesHighlightSchema),
        track_total_hits: v.optional(
          v.pipe(
            GlobalSearchTypesTrackHitsSchema,
            v.description(
              'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
            ),
          ),
        ),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description('Boosts the _score of documents from specified indices.'),
          ),
        ),
        docvalue_fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (*) patterns. The request returns doc values for field\nnames matching these patterns in the hits.fields property of the response.',
            ),
          ),
        ),
        knn: v.optional(
          v.pipe(
            v.union([TypesKnnSearchSchema, v.array(TypesKnnSearchSchema)]),
            v.description('Defines the approximate kNN search to run.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
            ),
          ),
        ),
        post_filter: v.optional(TypesQueryDslQueryContainerSchema),
        profile: v.optional(v.boolean()),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Defines the search definition using the Query DSL.'),
          ),
        ),
        rescore: v.optional(
          v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(TypesSortResultsSchema),
        size: v.pipe(
          v.optional(v.number(), 10),
          v.description(
            'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the from and size parameters. To page through more\nhits, use the search_after parameter.',
          ),
        ),
        slice: v.optional(TypesSlicedScrollSchema),
        sort: v.optional(TypesSortSchema),
        _source: v.optional(
          v.pipe(
            GlobalSearchTypesSourceConfigSchema,
            v.description(
              'Indicates which source fields are returned for matching documents. These\nfields are returned in the hits._source property of the search response.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
            ),
          ),
        ),
        suggest: v.optional(GlobalSearchTypesSuggesterSchema),
        terminate_after: v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'Maximum number of documents to collect for each shard. If a query reaches this\nlimit, Elasticsearch terminates the query early. Elasticsearch collects documents\nbefore sorting. Defaults to 0, which does not terminate query execution early.',
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
            ),
          ),
        ),
        track_scores: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, calculate and return document scores, even if the scores are not used for sorting.',
          ),
        ),
        version: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If true, returns document version as part of a hit.'),
        ),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, returns sequence number and primary term of the last modification\nof each hit. See Optimistic concurrency control.',
            ),
          ),
        ),
        stored_fields: v.optional(
          v.pipe(
            TypesFieldsSchema,
            v.description(
              'List of stored fields to return as part of a hit. If no fields are specified,\nno stored fields are included in the response. If this field is specified, the _source\nparameter defaults to false. You can pass _source: true to return both source fields\nand stored fields in the search response.',
            ),
          ),
        ),
        pit: v.optional(
          v.pipe(
            GlobalSearchTypesPointInTimeReferenceSchema,
            v.description(
              'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            ),
          ),
        ),
        stats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Stats groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these stats using\nthe indices stats API.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_bulk',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        include_source_on_error: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        list_executed_pipelines: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        timeout: v.optional(TypesDurationSchema, '1m'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        require_data_stream: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.array(
        v.union([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, v.object({})]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_bulk',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        include_source_on_error: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        list_executed_pipelines: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        timeout: v.optional(TypesDurationSchema, '1m'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        require_data_stream: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.array(
        v.union([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, v.object({})]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_ccr/follow',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '0',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        data_stream_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the leader index is part of a data stream, the name to which the local data stream for the followed index should be renamed.',
            ),
          ),
        ),
        leader_index: v.pipe(
          TypesIndexNameSchema,
          v.description('The name of the index in the leader cluster to follow.'),
        ),
        max_outstanding_read_requests: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The maximum number of outstanding reads requests from the remote cluster.',
            ),
          ),
        ),
        max_outstanding_write_requests: v.optional(
          v.pipe(
            v.number(),
            v.description('The maximum number of outstanding write requests on the follower.'),
          ),
        ),
        max_read_request_operation_count: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The maximum number of operations to pull per read from the remote cluster.',
            ),
          ),
        ),
        max_read_request_size: v.optional(
          v.pipe(
            TypesByteSizeSchema,
            v.description(
              'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
            ),
          ),
        ),
        max_retry_delay: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when\nretrying.',
            ),
          ),
        ),
        max_write_buffer_count: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be\ndeferred until the number of queued operations goes below the limit.',
            ),
          ),
        ),
        max_write_buffer_size: v.optional(
          v.pipe(
            TypesByteSizeSchema,
            v.description(
              'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will\nbe deferred until the total bytes of queued operations goes below the limit.',
            ),
          ),
        ),
        max_write_request_operation_count: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The maximum number of operations per bulk write request executed on the follower.',
            ),
          ),
        ),
        max_write_request_size: v.optional(
          v.pipe(
            TypesByteSizeSchema,
            v.description(
              'The maximum total bytes of operations per bulk write request executed on the follower.',
            ),
          ),
        ),
        read_poll_timeout: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index.\nWhen the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics.\nThen the follower will immediately attempt to read from the leader again.',
            ),
          ),
        ),
        remote_cluster: v.pipe(
          v.string(),
          v.description('The remote cluster containing the leader index.'),
        ),
        settings: v.optional(
          v.pipe(
            IndicesTypesIndexSettingsSchema,
            v.description('Settings to override from the leader index.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_ccr/info',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_ccr/stats',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_ccr/forget_follower',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.partial(
        v.object({
          follower_cluster: v.string(),
          follower_index: TypesIndexNameSchema,
          follower_index_uuid: TypesUuidSchema,
          leader_remote_cluster: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_ccr/pause_follow',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_ccr/resume_follow',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.partial(
        v.object({
          max_outstanding_read_requests: v.number(),
          max_outstanding_write_requests: v.number(),
          max_read_request_operation_count: v.number(),
          max_read_request_size: v.string(),
          max_retry_delay: TypesDurationSchema,
          max_write_buffer_count: v.number(),
          max_write_buffer_size: v.string(),
          max_write_request_operation_count: v.number(),
          max_write_request_size: v.string(),
          read_poll_timeout: TypesDurationSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_ccr/unfollow',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_count',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        min_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        preference: v.optional(v.string()),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        stats: v.optional(
          v.union([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.string(),
          ]),
        ),
        terminate_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        q: v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          query: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_count',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        min_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        preference: v.optional(v.string()),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        stats: v.optional(
          v.union([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.string(),
          ]),
        ),
        terminate_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        q: v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          query: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_create/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        include_source_on_error: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        require_data_stream: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_create/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        include_source_on_error: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        require_data_stream: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_doc/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_exclude_vectors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        stored_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_doc/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        if_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        if_seq_no: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        include_source_on_error: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        op_type: v.optional(TypesOpTypeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        require_data_stream: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_doc/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        if_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        if_seq_no: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        include_source_on_error: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        op_type: v.optional(TypesOpTypeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        require_data_stream: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index/_doc/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        if_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        if_seq_no: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:index/_doc/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        stored_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_delete_by_query',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        conflicts: v.optional(TypesConflictsSchema, 'abort'),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        max_docs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        preference: v.optional(v.string()),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        request_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        requests_per_second: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        q: v.optional(v.string()),
        scroll: v.optional(TypesDurationSchema),
        scroll_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        search_timeout: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        slices: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              TypesSlicesCalculationSchema,
            ]),
            v.description('Slices configuration used to parallelize a process.'),
          ),
          '1',
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        stats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        terminate_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          max_docs: v.pipe(v.number(), v.description('The maximum number of documents to delete.')),
          query: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The documents to delete specified with Query DSL.'),
          ),
          runtime_mappings: v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
          slice: v.pipe(
            TypesSlicedScrollSchema,
            v.description(
              'Slice the request manually using the provided slice ID and total number of slices.',
            ),
          ),
          sort: v.pipe(
            TypesSortSchema,
            v.description('A sort object that specifies the order of deleted documents.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_eql/search',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        allow_partial_search_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        allow_partial_sequence_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        keep_alive: v.optional(TypesDurationSchema, '5d'),
        keep_on_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        wait_for_completion_timeout: v.optional(TypesDurationSchema),
      }),
    ),
    sValidator(
      'json',
      v.object({
        query: v.pipe(v.string(), v.description('EQL query you wish to run.')),
        case_sensitive: v.optional(v.boolean()),
        event_category_field: v.pipe(
          v.optional(TypesFieldSchema, 'event.category'),
          v.description(
            'Field containing the event classification, such as process, file, or network.',
          ),
        ),
        tiebreaker_field: v.optional(
          v.pipe(
            TypesFieldSchema,
            v.description('Field used to sort hits with the same timestamp in ascending order'),
          ),
        ),
        timestamp_field: v.pipe(
          v.optional(TypesFieldSchema, '@timestamp'),
          v.description('Field containing event timestamp.'),
        ),
        fetch_size: v.pipe(
          v.optional(TypesUintSchema, 1000),
          v.description('Maximum number of events to search at a time for sequence queries.'),
        ),
        filter: v.optional(
          v.pipe(
            v.union([
              TypesQueryDslQueryContainerSchema,
              v.array(TypesQueryDslQueryContainerSchema),
            ]),
            v.description(
              'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
            ),
          ),
        ),
        keep_alive: v.optional(TypesDurationSchema),
        keep_on_completion: v.optional(v.boolean()),
        wait_for_completion_timeout: v.optional(TypesDurationSchema),
        allow_partial_search_results: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Allow query execution also in case of shard failures.\nIf true, the query will keep running and will return results based on the available shards.\nFor sequences, the behavior can be further refined using allow_partial_sequence_results',
          ),
        ),
        allow_partial_sequence_results: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This flag applies only to sequences and has effect only if allow_partial_search_results=true.\nIf true, the sequence query will return results based on the available shards, ignoring the others.\nIf false, the sequence query will return successfully, but will always have empty results.',
          ),
        ),
        size: v.optional(
          v.pipe(
            TypesUintSchema,
            v.description(
              'For basic queries, the maximum number of matching events to return. Defaults to 10',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              TypesQueryDslFieldAndFormatSchema,
              v.array(TypesQueryDslFieldAndFormatSchema),
            ]),
            v.description(
              'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
            ),
          ),
        ),
        result_position: v.optional(EqlSearchResultPositionSchema, 'tail'),
        runtime_mappings: v.optional(TypesMappingRuntimeFieldsSchema),
        max_samples_per_key: v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_eql/search',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        allow_partial_search_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        allow_partial_sequence_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        keep_alive: v.optional(TypesDurationSchema, '5d'),
        keep_on_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        wait_for_completion_timeout: v.optional(TypesDurationSchema),
      }),
    ),
    sValidator(
      'json',
      v.object({
        query: v.pipe(v.string(), v.description('EQL query you wish to run.')),
        case_sensitive: v.optional(v.boolean()),
        event_category_field: v.pipe(
          v.optional(TypesFieldSchema, 'event.category'),
          v.description(
            'Field containing the event classification, such as process, file, or network.',
          ),
        ),
        tiebreaker_field: v.optional(
          v.pipe(
            TypesFieldSchema,
            v.description('Field used to sort hits with the same timestamp in ascending order'),
          ),
        ),
        timestamp_field: v.pipe(
          v.optional(TypesFieldSchema, '@timestamp'),
          v.description('Field containing event timestamp.'),
        ),
        fetch_size: v.pipe(
          v.optional(TypesUintSchema, 1000),
          v.description('Maximum number of events to search at a time for sequence queries.'),
        ),
        filter: v.optional(
          v.pipe(
            v.union([
              TypesQueryDslQueryContainerSchema,
              v.array(TypesQueryDslQueryContainerSchema),
            ]),
            v.description(
              'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
            ),
          ),
        ),
        keep_alive: v.optional(TypesDurationSchema),
        keep_on_completion: v.optional(v.boolean()),
        wait_for_completion_timeout: v.optional(TypesDurationSchema),
        allow_partial_search_results: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Allow query execution also in case of shard failures.\nIf true, the query will keep running and will return results based on the available shards.\nFor sequences, the behavior can be further refined using allow_partial_sequence_results',
          ),
        ),
        allow_partial_sequence_results: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This flag applies only to sequences and has effect only if allow_partial_search_results=true.\nIf true, the sequence query will return results based on the available shards, ignoring the others.\nIf false, the sequence query will return successfully, but will always have empty results.',
          ),
        ),
        size: v.optional(
          v.pipe(
            TypesUintSchema,
            v.description(
              'For basic queries, the maximum number of matching events to return. Defaults to 10',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              TypesQueryDslFieldAndFormatSchema,
              v.array(TypesQueryDslFieldAndFormatSchema),
            ]),
            v.description(
              'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
            ),
          ),
        ),
        result_position: v.optional(EqlSearchResultPositionSchema, 'tail'),
        runtime_mappings: v.optional(TypesMappingRuntimeFieldsSchema),
        max_samples_per_key: v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_source/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:index/_source/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_explain/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        preference: v.optional(v.string()),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        stored_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        q: v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          query: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Defines the search definition using the Query DSL.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_explain/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        preference: v.optional(v.string()),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        stored_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        q: v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          query: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Defines the search definition using the Query DSL.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_field_caps',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_unmapped: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        filters: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include_empty_fields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          fields: v.pipe(
            TypesFieldsSchema,
            v.description(
              'A list of fields to retrieve capabilities for. Wildcard (`*`) expressions are supported.',
            ),
          ),
          index_filter: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
            ),
          ),
          runtime_mappings: v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_field_caps',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_unmapped: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        filters: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include_empty_fields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          fields: v.pipe(
            TypesFieldsSchema,
            v.description(
              'A list of fields to retrieve capabilities for. Wildcard (`*`) expressions are supported.',
            ),
          ),
          index_filter: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
            ),
          ),
          runtime_mappings: v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_fleet/global_checkpoints',
    sValidator(
      'param',
      v.object({ index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]) }),
    ),
    sValidator(
      'query',
      v.object({
        wait_for_advance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        wait_for_index: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        checkpoints: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          [],
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_fleet/_fleet_msearch',
    sValidator(
      'param',
      v.object({ index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]) }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        max_concurrent_searches: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        wait_for_checkpoints: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          [],
        ),
        allow_partial_search_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator('json', v.array(GlobalMsearchRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_fleet/_fleet_msearch',
    sValidator(
      'param',
      v.object({ index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]) }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        max_concurrent_searches: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        wait_for_checkpoints: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          [],
        ),
        allow_partial_search_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator('json', v.array(GlobalMsearchRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_fleet/_fleet_search',
    sValidator(
      'param',
      v.object({ index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]) }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        batched_reduce_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        default_operator: v.optional(TypesQueryDslOperatorSchema),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max_concurrent_shard_requests: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        preference: v.optional(v.string()),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        request_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        stats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        stored_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        suggest_field: v.optional(TypesFieldSchema),
        suggest_mode: v.optional(TypesSuggestModeSchema),
        suggest_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        timeout: v.optional(TypesDurationSchema),
        track_total_hits: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ]),
            v.description(
              'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
            ),
          ),
        ),
        track_scores: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        q: v.optional(v.string()),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sort: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        wait_for_checkpoints: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          [],
        ),
        wait_for_checkpoints_timeout: v.optional(TypesDurationSchema, '30s'),
        allow_partial_search_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregationContainerSchema)),
        collapse: v.optional(GlobalSearchTypesFieldCollapseSchema),
        explain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, returns detailed information about score computation as part of a hit.',
          ),
        ),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
          ),
        ),
        from: v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'Starting document offset. By default, you cannot page through more than 10,000\nhits using the from and size parameters. To page through more hits, use the\nsearch_after parameter.',
          ),
        ),
        highlight: v.optional(GlobalSearchTypesHighlightSchema),
        track_total_hits: v.optional(
          v.pipe(
            GlobalSearchTypesTrackHitsSchema,
            v.description(
              'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
            ),
          ),
        ),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description('Boosts the _score of documents from specified indices.'),
          ),
        ),
        docvalue_fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (*) patterns. The request returns doc values for field\nnames matching these patterns in the hits.fields property of the response.',
            ),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
            ),
          ),
        ),
        post_filter: v.optional(TypesQueryDslQueryContainerSchema),
        profile: v.optional(v.boolean()),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Defines the search definition using the Query DSL.'),
          ),
        ),
        rescore: v.optional(
          v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(TypesSortResultsSchema),
        size: v.pipe(
          v.optional(v.number(), 10),
          v.description(
            'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the from and size parameters. To page through more\nhits, use the search_after parameter.',
          ),
        ),
        slice: v.optional(TypesSlicedScrollSchema),
        sort: v.optional(TypesSortSchema),
        _source: v.optional(
          v.pipe(
            GlobalSearchTypesSourceConfigSchema,
            v.description(
              'Indicates which source fields are returned for matching documents. These\nfields are returned in the hits._source property of the search response.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
            ),
          ),
        ),
        suggest: v.optional(GlobalSearchTypesSuggesterSchema),
        terminate_after: v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'Maximum number of documents to collect for each shard. If a query reaches this\nlimit, Elasticsearch terminates the query early. Elasticsearch collects documents\nbefore sorting. Defaults to 0, which does not terminate query execution early.',
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
            ),
          ),
        ),
        track_scores: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, calculate and return document scores, even if the scores are not used for sorting.',
          ),
        ),
        version: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If true, returns document version as part of a hit.'),
        ),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, returns sequence number and primary term of the last modification\nof each hit. See Optimistic concurrency control.',
            ),
          ),
        ),
        stored_fields: v.optional(
          v.pipe(
            TypesFieldsSchema,
            v.description(
              'List of stored fields to return as part of a hit. If no fields are specified,\nno stored fields are included in the response. If this field is specified, the _source\nparameter defaults to false. You can pass _source: true to return both source fields\nand stored fields in the search response.',
            ),
          ),
        ),
        pit: v.optional(
          v.pipe(
            GlobalSearchTypesPointInTimeReferenceSchema,
            v.description(
              'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            ),
          ),
        ),
        stats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Stats groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these stats using\nthe indices stats API.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_fleet/_fleet_search',
    sValidator(
      'param',
      v.object({ index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]) }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        batched_reduce_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        default_operator: v.optional(TypesQueryDslOperatorSchema),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max_concurrent_shard_requests: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        preference: v.optional(v.string()),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        request_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        stats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        stored_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        suggest_field: v.optional(TypesFieldSchema),
        suggest_mode: v.optional(TypesSuggestModeSchema),
        suggest_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        timeout: v.optional(TypesDurationSchema),
        track_total_hits: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ]),
            v.description(
              'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
            ),
          ),
        ),
        track_scores: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        q: v.optional(v.string()),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sort: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        wait_for_checkpoints: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          [],
        ),
        wait_for_checkpoints_timeout: v.optional(TypesDurationSchema, '30s'),
        allow_partial_search_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregationContainerSchema)),
        collapse: v.optional(GlobalSearchTypesFieldCollapseSchema),
        explain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, returns detailed information about score computation as part of a hit.',
          ),
        ),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
          ),
        ),
        from: v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'Starting document offset. By default, you cannot page through more than 10,000\nhits using the from and size parameters. To page through more hits, use the\nsearch_after parameter.',
          ),
        ),
        highlight: v.optional(GlobalSearchTypesHighlightSchema),
        track_total_hits: v.optional(
          v.pipe(
            GlobalSearchTypesTrackHitsSchema,
            v.description(
              'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
            ),
          ),
        ),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description('Boosts the _score of documents from specified indices.'),
          ),
        ),
        docvalue_fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (*) patterns. The request returns doc values for field\nnames matching these patterns in the hits.fields property of the response.',
            ),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
            ),
          ),
        ),
        post_filter: v.optional(TypesQueryDslQueryContainerSchema),
        profile: v.optional(v.boolean()),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Defines the search definition using the Query DSL.'),
          ),
        ),
        rescore: v.optional(
          v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(TypesSortResultsSchema),
        size: v.pipe(
          v.optional(v.number(), 10),
          v.description(
            'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the from and size parameters. To page through more\nhits, use the search_after parameter.',
          ),
        ),
        slice: v.optional(TypesSlicedScrollSchema),
        sort: v.optional(TypesSortSchema),
        _source: v.optional(
          v.pipe(
            GlobalSearchTypesSourceConfigSchema,
            v.description(
              'Indicates which source fields are returned for matching documents. These\nfields are returned in the hits._source property of the search response.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
            ),
          ),
        ),
        suggest: v.optional(GlobalSearchTypesSuggesterSchema),
        terminate_after: v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'Maximum number of documents to collect for each shard. If a query reaches this\nlimit, Elasticsearch terminates the query early. Elasticsearch collects documents\nbefore sorting. Defaults to 0, which does not terminate query execution early.',
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
            ),
          ),
        ),
        track_scores: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, calculate and return document scores, even if the scores are not used for sorting.',
          ),
        ),
        version: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If true, returns document version as part of a hit.'),
        ),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, returns sequence number and primary term of the last modification\nof each hit. See Optimistic concurrency control.',
            ),
          ),
        ),
        stored_fields: v.optional(
          v.pipe(
            TypesFieldsSchema,
            v.description(
              'List of stored fields to return as part of a hit. If no fields are specified,\nno stored fields are included in the response. If this field is specified, the _source\nparameter defaults to false. You can pass _source: true to return both source fields\nand stored fields in the search response.',
            ),
          ),
        ),
        pit: v.optional(
          v.pipe(
            GlobalSearchTypesPointInTimeReferenceSchema,
            v.description(
              'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            ),
          ),
        ),
        stats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Stats groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these stats using\nthe indices stats API.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_graph/explore',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          routing: v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
          timeout: TypesDurationSchema,
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          connections: v.pipe(
            GraphTypesHopSchema,
            v.description(
              'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
            ),
          ),
          controls: v.pipe(
            GraphTypesExploreControlsSchema,
            v.description('Direct the Graph API how to build the graph.'),
          ),
          query: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
            ),
          ),
          vertices: v.pipe(
            v.array(GraphTypesVertexDefinitionSchema),
            v.description(
              'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_graph/explore',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          routing: v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
          timeout: TypesDurationSchema,
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          connections: v.pipe(
            GraphTypesHopSchema,
            v.description(
              'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
            ),
          ),
          controls: v.pipe(
            GraphTypesExploreControlsSchema,
            v.description('Direct the Graph API how to build the graph.'),
          ),
          query: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
            ),
          ),
          vertices: v.pipe(
            v.array(GraphTypesVertexDefinitionSchema),
            v.description(
              'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_ilm/explain',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        only_errors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        only_managed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_ilm/remove',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_ilm/retry',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_doc',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        if_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        if_seq_no: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        include_source_on_error: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        op_type: v.optional(TypesOpTypeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        require_data_stream: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_block/:block',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        block: IndicesTypesIndicesBlockOptionsSchema,
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index/_block/:block',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        block: IndicesTypesIndicesBlockOptionsSchema,
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_analyze',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator('query', v.partial(v.object({ index: TypesIndexNameSchema }))),
    sValidator(
      'json',
      v.object({
        analyzer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
            ),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of token attributes used to filter the output of the `explain` parameter.',
            ),
          ),
        ),
        char_filter: v.optional(
          v.pipe(
            v.array(TypesAnalysisCharFilterSchema),
            v.description(
              'Array of character filters used to preprocess characters before the tokenizer.',
            ),
          ),
        ),
        explain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response includes token attributes and additional details.',
          ),
        ),
        field: v.optional(
          v.pipe(
            TypesFieldSchema,
            v.description(
              'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.array(TypesAnalysisTokenFilterSchema),
            v.description('Array of token filters used to apply after the tokenizer.'),
          ),
        ),
        normalizer: v.optional(
          v.pipe(
            v.string(),
            v.description('Normalizer to use to convert text into a single token.'),
          ),
        ),
        text: v.optional(
          v.pipe(
            IndicesAnalyzeTextToAnalyzeSchema,
            v.description(
              'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
            ),
          ),
        ),
        tokenizer: v.optional(
          v.pipe(
            TypesAnalysisTokenizerSchema,
            v.description('Tokenizer to use to convert text into tokens.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_analyze',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator('query', v.partial(v.object({ index: TypesIndexNameSchema }))),
    sValidator(
      'json',
      v.object({
        analyzer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
            ),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of token attributes used to filter the output of the `explain` parameter.',
            ),
          ),
        ),
        char_filter: v.optional(
          v.pipe(
            v.array(TypesAnalysisCharFilterSchema),
            v.description(
              'Array of character filters used to preprocess characters before the tokenizer.',
            ),
          ),
        ),
        explain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response includes token attributes and additional details.',
          ),
        ),
        field: v.optional(
          v.pipe(
            TypesFieldSchema,
            v.description(
              'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.array(TypesAnalysisTokenFilterSchema),
            v.description('Array of token filters used to apply after the tokenizer.'),
          ),
        ),
        normalizer: v.optional(
          v.pipe(
            v.string(),
            v.description('Normalizer to use to convert text into a single token.'),
          ),
        ),
        text: v.optional(
          v.pipe(
            IndicesAnalyzeTextToAnalyzeSchema,
            v.description(
              'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
            ),
          ),
        ),
        tokenizer: v.optional(
          v.pipe(
            TypesAnalysisTokenizerSchema,
            v.description('Tokenizer to use to convert text into tokens.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_cache/clear',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        index: v.optional(
          v.union([
            TypesIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesIndexNameSchema),
            ),
          ]),
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        fielddata: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        request: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_clone/:target',
    sValidator('param', v.object({ index: TypesIndexNameSchema, target: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          aliases: v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('Aliases for the resulting index.'),
          ),
          settings: v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration options for the target index.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_clone/:target',
    sValidator('param', v.object({ index: TypesIndexNameSchema, target: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          aliases: v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('Aliases for the resulting index.'),
          ),
          settings: v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration options for the target index.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_close',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        features: v.optional(
          v.union([
            IndicesGetFeatureSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(IndicesGetFeatureSchema),
            ),
          ]),
          "['aliases', 'mappings', 'settings']",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          aliases: v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('Aliases for the index.'),
          ),
          mappings: v.pipe(
            TypesMappingTypeMappingSchema,
            v.description(
              'Mapping for fields in the index. If specified, this mapping can include:\n- Field names\n- Field data types\n- Mapping parameters',
            ),
          ),
          settings: v.pipe(
            IndicesTypesIndexSettingsSchema,
            v.description('Configuration options for the index.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open,closed',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:index',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_alias/:name',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        name: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'all',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_alias/:name',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        name: TypesNameSchema,
      }),
    ),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          filter: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query used to limit documents the alias can access.'),
          ),
          index_routing: v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
          is_write_index: v.pipe(
            v.boolean(),
            v.description(
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
            ),
          ),
          routing: v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
            ),
          ),
          search_routing: v.pipe(
            v.string(),
            v.description(
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_alias/:name',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        name: TypesNameSchema,
      }),
    ),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          filter: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query used to limit documents the alias can access.'),
          ),
          index_routing: v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
          is_write_index: v.pipe(
            v.boolean(),
            v.description(
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
            ),
          ),
          routing: v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
            ),
          ),
          search_routing: v.pipe(
            v.string(),
            v.description(
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index/_alias/:name',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        name: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:index/_alias/:name',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        name: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'all',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_aliases/:name',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        name: TypesNameSchema,
      }),
    ),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          filter: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query used to limit documents the alias can access.'),
          ),
          index_routing: v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
          is_write_index: v.pipe(
            v.boolean(),
            v.description(
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
            ),
          ),
          routing: v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
            ),
          ),
          search_routing: v.pipe(
            v.string(),
            v.description(
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_aliases/:name',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        name: TypesNameSchema,
      }),
    ),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          filter: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query used to limit documents the alias can access.'),
          ),
          index_routing: v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
          is_write_index: v.pipe(
            v.boolean(),
            v.description(
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
            ),
          ),
          routing: v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
            ),
          ),
          search_routing: v.pipe(
            v.string(),
            v.description(
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index/_aliases/:name',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        name: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_disk_usage',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        flush: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        run_expensive_tasks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_downsample/:target_index',
    sValidator(
      'param',
      v.object({ index: TypesIndexNameSchema, target_index: TypesIndexNameSchema }),
    ),
    sValidator('json', IndicesTypesDownsampleConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_lifecycle/explain',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_field_usage_stats',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_flush',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        wait_if_ongoing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_flush',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        wait_if_ongoing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_forcemerge',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        flush: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max_num_segments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        only_expunge_deletes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_alias',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'all',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mapping/field/:fields',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        fields: v.union([
          TypesFieldSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesFieldSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mapping',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_mapping',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        write_index_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        date_detection: v.optional(
          v.pipe(v.boolean(), v.description('Controls whether dynamic date detection is enabled.')),
        ),
        dynamic: v.optional(
          v.pipe(
            TypesMappingDynamicMappingSchema,
            v.description('Controls whether new fields are added dynamically.'),
          ),
        ),
        dynamic_date_formats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
            ),
          ),
        ),
        dynamic_templates: v.optional(
          v.pipe(
            v.array(v.record(v.string(), TypesMappingDynamicTemplateSchema)),
            v.description('Specify dynamic templates for the mapping.'),
          ),
        ),
        _field_names: v.optional(
          v.pipe(
            TypesMappingFieldNamesFieldSchema,
            v.description('Control whether field names are enabled for the index.'),
          ),
        ),
        _meta: v.optional(
          v.pipe(
            TypesMetadataSchema,
            v.description(
              'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
            ),
          ),
        ),
        numeric_detection: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Automatically map strings into numeric data types for all fields.'),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), TypesMappingPropertySchema),
            v.description(
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
            ),
          ),
        ),
        _routing: v.optional(
          v.pipe(
            TypesMappingRoutingFieldSchema,
            v.description('Enable making a routing value required on indexed documents.'),
          ),
        ),
        _source: v.optional(
          v.pipe(
            TypesMappingSourceFieldSchema,
            v.description('Control whether the _source field is enabled on the index.'),
          ),
        ),
        runtime: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description('Mapping of runtime fields for the index.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_mapping',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        write_index_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        date_detection: v.optional(
          v.pipe(v.boolean(), v.description('Controls whether dynamic date detection is enabled.')),
        ),
        dynamic: v.optional(
          v.pipe(
            TypesMappingDynamicMappingSchema,
            v.description('Controls whether new fields are added dynamically.'),
          ),
        ),
        dynamic_date_formats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
            ),
          ),
        ),
        dynamic_templates: v.optional(
          v.pipe(
            v.array(v.record(v.string(), TypesMappingDynamicTemplateSchema)),
            v.description('Specify dynamic templates for the mapping.'),
          ),
        ),
        _field_names: v.optional(
          v.pipe(
            TypesMappingFieldNamesFieldSchema,
            v.description('Control whether field names are enabled for the index.'),
          ),
        ),
        _meta: v.optional(
          v.pipe(
            TypesMetadataSchema,
            v.description(
              'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
            ),
          ),
        ),
        numeric_detection: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Automatically map strings into numeric data types for all fields.'),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), TypesMappingPropertySchema),
            v.description(
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
            ),
          ),
        ),
        _routing: v.optional(
          v.pipe(
            TypesMappingRoutingFieldSchema,
            v.description('Enable making a routing value required on indexed documents.'),
          ),
        ),
        _source: v.optional(
          v.pipe(
            TypesMappingSourceFieldSchema,
            v.description('Control whether the _source field is enabled on the index.'),
          ),
        ),
        runtime: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description('Mapping of runtime fields for the index.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_settings',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_settings',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        preserve_existing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        reopen: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator('json', IndicesTypesIndexSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_settings/:name',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        name: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_open',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'closed',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_recovery',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        active_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        detailed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_refresh',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_refresh',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_reload_search_analyzers',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        resource: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_reload_search_analyzers',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        resource: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_segments',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_auto_calibration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        vector_formats: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_shard_stores',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        status: v.optional(
          v.union([
            IndicesShardStoresShardStoreStatusSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(IndicesShardStoresShardStoreStatusSchema),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_shrink/:target',
    sValidator('param', v.object({ index: TypesIndexNameSchema, target: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          aliases: v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('The key is the alias name.\nIndex alias names support date math.'),
          ),
          settings: v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration options for the target index.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_shrink/:target',
    sValidator('param', v.object({ index: TypesIndexNameSchema, target: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          aliases: v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('The key is the alias name.\nIndex alias names support date math.'),
          ),
          settings: v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration options for the target index.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_split/:target',
    sValidator('param', v.object({ index: TypesIndexNameSchema, target: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          aliases: v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('Aliases for the resulting index.'),
          ),
          settings: v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration options for the target index.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_split/:target',
    sValidator('param', v.object({ index: TypesIndexNameSchema, target: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          aliases: v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('Aliases for the resulting index.'),
          ),
          settings: v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration options for the target index.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_stats',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        completion_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        fielddata_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        forbid_closed_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        groups: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        include_auto_calibration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_segment_file_sizes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_unloaded_segments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        level: v.optional(TypesLevelSchema, 'indices'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_stats/:metric',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        metric: v.union([
          TypesCommonStatsFlagSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesCommonStatsFlagSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        completion_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        fielddata_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        forbid_closed_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        groups: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        include_auto_calibration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_segment_file_sizes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_unloaded_segments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        level: v.optional(TypesLevelSchema, 'indices'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_validate/query',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        all_shards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        rewrite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        q: v.optional(v.string()),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          query: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query in the Lucene query string syntax.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_validate/query',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        all_shards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        rewrite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        q: v.optional(v.string()),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          query: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query in the Lucene query string syntax.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_knn_eval',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        field: v.pipe(TypesFieldSchema, v.description('The `dense_vector` field to evaluate.')),
        k: v.pipe(
          v.number(),
          v.description(
            'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
          ),
        ),
        query_source: v.pipe(
          GlobalKnnEvalKnnEvalQuerySourceSchema,
          v.description('The source of the query vectors.'),
        ),
        baseline: v.optional(
          v.pipe(
            GlobalKnnEvalKnnEvalSettingsSchema,
            v.description(
              'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
            ),
          ),
        ),
        knn_settings: v.pipe(
          v.array(GlobalKnnEvalKnnEvalSettingsSchema),
          v.description('The kNN search settings to evaluate, from 1 to 32 unique entries.'),
        ),
        allow_exact_baseline: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_knn_eval',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        field: v.pipe(TypesFieldSchema, v.description('The `dense_vector` field to evaluate.')),
        k: v.pipe(
          v.number(),
          v.description(
            'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
          ),
        ),
        query_source: v.pipe(
          GlobalKnnEvalKnnEvalQuerySourceSchema,
          v.description('The source of the query vectors.'),
        ),
        baseline: v.optional(
          v.pipe(
            GlobalKnnEvalKnnEvalSettingsSchema,
            v.description(
              'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
            ),
          ),
        ),
        knn_settings: v.pipe(
          v.array(GlobalKnnEvalKnnEvalSettingsSchema),
          v.description('The kNN search settings to evaluate, from 1 to 32 unique entries.'),
        ),
        allow_exact_baseline: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mget',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        stored_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          docs: v.pipe(
            v.array(GlobalMgetOperationSchema),
            v.description(
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
            ),
          ),
          ids: v.pipe(
            TypesIdsSchema,
            v.description(
              'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_mget',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        stored_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          docs: v.pipe(
            v.array(GlobalMgetOperationSchema),
            v.description(
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
            ),
          ),
          ids: v.pipe(
            TypesIdsSchema,
            v.description(
              'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_migration/deprecations',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_msearch',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_named_queries_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        index: v.optional(
          v.union([
            TypesIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesIndexNameSchema),
            ),
          ]),
        ),
        max_concurrent_searches: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        search_type: v.optional(TypesSearchTypeSchema),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator('json', v.array(GlobalMsearchRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_msearch',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_named_queries_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        index: v.optional(
          v.union([
            TypesIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesIndexNameSchema),
            ),
          ]),
        ),
        max_concurrent_searches: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        search_type: v.optional(TypesSearchTypeSchema),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator('json', v.array(GlobalMsearchRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_msearch/template',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        max_concurrent_searches: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', v.array(GlobalMsearchTemplateRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_msearch/template',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        max_concurrent_searches: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', v.array(GlobalMsearchTemplateRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mtermvectors',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIdSchema),
          ),
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        field_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        offsets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        payloads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        positions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        term_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          docs: v.pipe(
            v.array(GlobalMtermvectorsOperationSchema),
            v.description('An array of existing or artificial documents.'),
          ),
          ids: v.pipe(
            v.array(TypesIdSchema),
            v.description(
              "A simplified syntax to specify documents by their ID if they're in the same index.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_mtermvectors',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIdSchema),
          ),
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        field_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        offsets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        payloads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        positions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        term_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          docs: v.pipe(
            v.array(GlobalMtermvectorsOperationSchema),
            v.description('An array of existing or artificial documents.'),
          ),
          ids: v.pipe(
            v.array(TypesIdSchema),
            v.description(
              "A simplified syntax to specify documents by their ID if they're in the same index.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_pit',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        keep_alive: TypesDurationSchema,
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        preference: v.optional(v.string()),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        allow_partial_search_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          index_filter: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Filter indices if the provided query rewrites to `match_none` on every shard.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_rank_eval',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        search_type: v.optional(TypesSearchTypeSchema),
      }),
    ),
    sValidator(
      'json',
      v.object({
        requests: v.pipe(
          v.array(GlobalRankEvalRankEvalRequestItemSchema),
          v.description('A set of typical search requests, together with their provided ratings.'),
        ),
        metric: v.optional(
          v.pipe(
            GlobalRankEvalRankEvalMetricSchema,
            v.description('Definition of the evaluation metric to calculate.'),
          ),
        ),
        templates: v.optional(
          v.pipe(
            v.array(GlobalRankEvalRankEvalTemplateSchema),
            v.description(
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_rank_eval',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        search_type: v.optional(TypesSearchTypeSchema),
      }),
    ),
    sValidator(
      'json',
      v.object({
        requests: v.pipe(
          v.array(GlobalRankEvalRankEvalRequestItemSchema),
          v.description('A set of typical search requests, together with their provided ratings.'),
        ),
        metric: v.optional(
          v.pipe(
            GlobalRankEvalRankEvalMetricSchema,
            v.description('Definition of the evaluation metric to calculate.'),
          ),
        ),
        templates: v.optional(
          v.pipe(
            v.array(GlobalRankEvalRankEvalTemplateSchema),
            v.description(
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_rollup/data',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIdSchema),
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
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          aggregations: v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description('Specifies aggregations.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
              },
            }),
          ),
          query: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Specifies a DSL query that is subject to some limitations.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-search-limitations',
              },
            }),
          ),
          size: v.pipe(
            v.number(),
            v.description('Must be zero if set, as rollups work on pre-aggregated data.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_rollup_search',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          aggregations: v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description('Specifies aggregations.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
              },
            }),
          ),
          query: v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Specifies a DSL query that is subject to some limitations.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-search-limitations',
              },
            }),
          ),
          size: v.pipe(
            v.number(),
            v.description('Must be zero if set, as rollups work on pre-aggregated data.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_search',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        allow_partial_search_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        batched_reduce_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '512',
          ),
          v.metadata({ default: 512 }),
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_named_queries_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        preference: v.optional(v.string()),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        request_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        stats: v.optional(
          v.union([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.string(),
          ]),
        ),
        stored_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        suggest_field: v.optional(TypesFieldSchema),
        suggest_mode: v.optional(TypesSuggestModeSchema, 'missing'),
        suggest_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        suggest_text: v.optional(v.string()),
        terminate_after: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        timeout: v.optional(TypesDurationSchema),
        track_total_hits: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ]),
              v.description(
                'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
              ),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
        track_scores: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
          'true',
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_exclude_vectors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        q: v.optional(v.string()),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
              },
            }),
          ),
        ),
        collapse: v.optional(
          v.pipe(
            GlobalSearchTypesFieldCollapseSchema,
            v.description('Collapses search results the values of the specified field.'),
          ),
        ),
        explain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the request returns detailed information about score computation as part of a hit.',
          ),
        ),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
          ),
        ),
        from: v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'The starting document offset, which must be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          ),
        ),
        highlight: v.optional(
          v.pipe(
            GlobalSearchTypesHighlightSchema,
            v.description(
              'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
              },
            }),
          ),
        ),
        track_total_hits: v.pipe(
          v.optional(GlobalSearchTypesTrackHitsSchema, '10000'),
          v.description(
            'Number of hits matching the query to count accurately.\nIf `true`, the exact number of hits is returned at the cost of some performance.\nIf `false`, the  response does not include the total number of hits matching the query.',
          ),
        ),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description(
              'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
              },
            }),
          ),
        ),
        docvalue_fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'An array of wildcard (`*`) field patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#docvalue-fields',
              },
            }),
          ),
        ),
        knn: v.optional(
          v.pipe(
            v.union([TypesKnnSearchSchema, v.array(TypesKnnSearchSchema)]),
            v.description('The approximate kNN search to run.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
              },
            }),
          ),
        ),
        rank: v.optional(
          v.pipe(
            TypesRankContainerSchema,
            v.description('The Reciprocal Rank Fusion (RRF) to use.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
            ),
          ),
        ),
        post_filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
              },
            }),
          ),
        ),
        profile: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          }),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The search definition using the Query DSL.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
              },
            }),
          ),
        ),
        rescore: v.optional(
          v.pipe(
            v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
            v.description(
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
              },
            }),
          ),
        ),
        retriever: v.optional(
          v.pipe(
            TypesRetrieverContainerSchema,
            v.description(
              'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
              },
            }),
          ),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            TypesSortResultsSchema,
            v.description(
              'Used to retrieve the next page of hits using a set of sort values from the previous page.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        ),
        size: v.pipe(
          v.optional(v.number(), 10),
          v.description(
            'The number of hits to return, which must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` property.',
          ),
        ),
        slice: v.optional(
          v.pipe(
            TypesSlicedScrollSchema,
            v.description(
              'Split a scrolled search into multiple slices that can be consumed independently.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
              },
            }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            TypesSortSchema,
            v.description('A comma-separated list of <field>:<direction> pairs.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
              },
            }),
          ),
        ),
        _source: v.optional(
          v.pipe(
            GlobalSearchTypesSourceConfigSchema,
            v.description(
              'The source fields that are returned for matching documents.\nThese fields are returned in the `hits._source` property of the search response.\nIf the `stored_fields` property is specified, the `_source` property defaults to `false`.\nOtherwise, it defaults to `true`.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#source-filtering',
              },
            }),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
          ),
        ),
        suggest: v.optional(
          v.pipe(
            GlobalSearchTypesSuggesterSchema,
            v.description(
              'Defines a suggester that provides similar looking terms based on a provided text.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
              },
            }),
          ),
        ),
        terminate_after: v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'The maximum number of documents to collect for each shard.\nIf a query reaches this limit, Elasticsearch terminates the query early.\nElasticsearch collects documents before sorting.\n\nIMPORTANT: Use with caution.\nElasticsearch applies this property to each shard handling the request.\nWhen possible, let Elasticsearch perform early termination automatically.\nAvoid specifying this property for requests that target data streams with backing indices across multiple data tiers.\n\nIf set to `0` (default), the query does not terminate early.',
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
            ),
          ),
        ),
        track_scores: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
          ),
        ),
        version: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the request returns the document version as part of a hit.'),
        ),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, the request returns sequence number and primary term of the last modification of each hit.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/optimistic-concurrency-control',
              },
            }),
          ),
        ),
        stored_fields: v.optional(
          v.pipe(
            TypesFieldsSchema,
            v.description(
              'A comma-separated list of stored fields to return as part of a hit.\nIf no fields are specified, no stored fields are included in the response.\nIf this field is specified, the `_source` property defaults to `false`.\nYou can pass `_source: true` to return both source fields and stored fields in the search response.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#stored-fields',
              },
            }),
          ),
        ),
        pit: v.optional(
          v.pipe(
            GlobalSearchTypesPointInTimeReferenceSchema,
            v.description(
              'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
        ),
        stats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indices stats API.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_search',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        allow_partial_search_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        batched_reduce_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '512',
          ),
          v.metadata({ default: 512 }),
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_named_queries_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        preference: v.optional(v.string()),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        request_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        stats: v.optional(
          v.union([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.string(),
          ]),
        ),
        stored_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        suggest_field: v.optional(TypesFieldSchema),
        suggest_mode: v.optional(TypesSuggestModeSchema, 'missing'),
        suggest_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        suggest_text: v.optional(v.string()),
        terminate_after: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        timeout: v.optional(TypesDurationSchema),
        track_total_hits: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ]),
              v.description(
                'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
              ),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
        track_scores: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
          'true',
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_exclude_vectors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        q: v.optional(v.string()),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
              },
            }),
          ),
        ),
        collapse: v.optional(
          v.pipe(
            GlobalSearchTypesFieldCollapseSchema,
            v.description('Collapses search results the values of the specified field.'),
          ),
        ),
        explain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the request returns detailed information about score computation as part of a hit.',
          ),
        ),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
          ),
        ),
        from: v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'The starting document offset, which must be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          ),
        ),
        highlight: v.optional(
          v.pipe(
            GlobalSearchTypesHighlightSchema,
            v.description(
              'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
              },
            }),
          ),
        ),
        track_total_hits: v.pipe(
          v.optional(GlobalSearchTypesTrackHitsSchema, '10000'),
          v.description(
            'Number of hits matching the query to count accurately.\nIf `true`, the exact number of hits is returned at the cost of some performance.\nIf `false`, the  response does not include the total number of hits matching the query.',
          ),
        ),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description(
              'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
              },
            }),
          ),
        ),
        docvalue_fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'An array of wildcard (`*`) field patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#docvalue-fields',
              },
            }),
          ),
        ),
        knn: v.optional(
          v.pipe(
            v.union([TypesKnnSearchSchema, v.array(TypesKnnSearchSchema)]),
            v.description('The approximate kNN search to run.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
              },
            }),
          ),
        ),
        rank: v.optional(
          v.pipe(
            TypesRankContainerSchema,
            v.description('The Reciprocal Rank Fusion (RRF) to use.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
            ),
          ),
        ),
        post_filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
              },
            }),
          ),
        ),
        profile: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          }),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The search definition using the Query DSL.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
              },
            }),
          ),
        ),
        rescore: v.optional(
          v.pipe(
            v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
            v.description(
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
              },
            }),
          ),
        ),
        retriever: v.optional(
          v.pipe(
            TypesRetrieverContainerSchema,
            v.description(
              'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
              },
            }),
          ),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            TypesSortResultsSchema,
            v.description(
              'Used to retrieve the next page of hits using a set of sort values from the previous page.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        ),
        size: v.pipe(
          v.optional(v.number(), 10),
          v.description(
            'The number of hits to return, which must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` property.',
          ),
        ),
        slice: v.optional(
          v.pipe(
            TypesSlicedScrollSchema,
            v.description(
              'Split a scrolled search into multiple slices that can be consumed independently.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
              },
            }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            TypesSortSchema,
            v.description('A comma-separated list of <field>:<direction> pairs.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
              },
            }),
          ),
        ),
        _source: v.optional(
          v.pipe(
            GlobalSearchTypesSourceConfigSchema,
            v.description(
              'The source fields that are returned for matching documents.\nThese fields are returned in the `hits._source` property of the search response.\nIf the `stored_fields` property is specified, the `_source` property defaults to `false`.\nOtherwise, it defaults to `true`.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#source-filtering',
              },
            }),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
          ),
        ),
        suggest: v.optional(
          v.pipe(
            GlobalSearchTypesSuggesterSchema,
            v.description(
              'Defines a suggester that provides similar looking terms based on a provided text.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
              },
            }),
          ),
        ),
        terminate_after: v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'The maximum number of documents to collect for each shard.\nIf a query reaches this limit, Elasticsearch terminates the query early.\nElasticsearch collects documents before sorting.\n\nIMPORTANT: Use with caution.\nElasticsearch applies this property to each shard handling the request.\nWhen possible, let Elasticsearch perform early termination automatically.\nAvoid specifying this property for requests that target data streams with backing indices across multiple data tiers.\n\nIf set to `0` (default), the query does not terminate early.',
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
            ),
          ),
        ),
        track_scores: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
          ),
        ),
        version: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the request returns the document version as part of a hit.'),
        ),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, the request returns sequence number and primary term of the last modification of each hit.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/optimistic-concurrency-control',
              },
            }),
          ),
        ),
        stored_fields: v.optional(
          v.pipe(
            TypesFieldsSchema,
            v.description(
              'A comma-separated list of stored fields to return as part of a hit.\nIf no fields are specified, no stored fields are included in the response.\nIf this field is specified, the `_source` property defaults to `false`.\nYou can pass `_source: true` to return both source fields and stored fields in the search response.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#stored-fields',
              },
            }),
          ),
        ),
        pit: v.optional(
          v.pipe(
            GlobalSearchTypesPointInTimeReferenceSchema,
            v.description(
              'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
        ),
        stats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indices stats API.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mvt/:field/:zoom/:x/:y',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        field: TypesFieldSchema,
        zoom: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        exact_bounds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        extent: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '4096',
          ),
          v.metadata({ default: 4096 }),
        ),
        grid_agg: v.optional(GlobalSearchMvtTypesGridAggregationTypeSchema, 'geotile'),
        grid_precision: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '8',
          ),
          v.metadata({ default: 8 }),
        ),
        grid_type: v.optional(GlobalSearchMvtTypesGridTypeSchema, 'grid'),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
        track_total_hits: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ]),
              v.description(
                'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
              ),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
        with_labels: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        aggs: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description(
              "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
            ),
          ),
        ),
        buffer: v.pipe(
          v.optional(v.number(), 5),
          v.description(
            'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
          ),
        ),
        exact_bounds: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If `false`, the meta layer's feature is the bounding box of the tile.\nIf `true`, the meta layer's feature is a bounding box resulting from a\n`geo_bounds` aggregation. The aggregation runs on <field> values that intersect\nthe `<zoom>/<x>/<y>` tile with `wrap_longitude` set to `false`. The resulting\nbounding box may be larger than the vector tile.",
          ),
        ),
        extent: v.pipe(
          v.optional(v.number(), 4096),
          v.description(
            'The size, in pixels, of a side of the tile. Vector tiles are square with equal sides.',
          ),
        ),
        fields: v.optional(
          v.pipe(
            TypesFieldsSchema,
            v.description(
              'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
            ),
          ),
        ),
        grid_agg: v.optional(
          v.pipe(
            GlobalSearchMvtTypesGridAggregationTypeSchema,
            v.description('The aggregation used to create a grid for the `field`.'),
          ),
        ),
        grid_precision: v.pipe(
          v.optional(v.number(), 8),
          v.description(
            "Additional zoom levels available through the aggs layer. For example, if `<zoom>` is `7`\nand `grid_precision` is `8`, you can zoom in up to level 15. Accepts 0-8. If 0, results\ndon't include the aggs layer.",
          ),
        ),
        grid_type: v.pipe(
          v.optional(GlobalSearchMvtTypesGridTypeSchema, 'grid'),
          v.description(
            'Determines the geometry type for features in the aggs layer. In the aggs layer,\neach feature represents a `geotile_grid` cell. If `grid, each feature is a polygon\nof the cells bounding box. If `point`, each feature is a Point that is the centroid\nof the cell.',
          ),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The query DSL used to filter documents for the search.'),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            ),
          ),
        ),
        size: v.pipe(
          v.optional(v.number(), 10000),
          v.description(
            "The maximum number of features to return in the hits layer. Accepts 0-10000.\nIf 0, results don't include the hits layer.",
          ),
        ),
        sort: v.optional(
          v.pipe(
            TypesSortSchema,
            v.description(
              "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
            ),
          ),
        ),
        track_total_hits: v.pipe(
          v.optional(GlobalSearchTypesTrackHitsSchema, '10000'),
          v.description(
            'The number of hits matching the query to count accurately. If `true`, the exact number\nof hits is returned at the cost of some performance. If `false`, the response does\nnot include the total number of hits matching the query.',
          ),
        ),
        with_labels: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, the hits and aggs layers will contain additional point features representing\nsuggested label positions for the original features.\n\n* `Point` and `MultiPoint` features will have one of the points selected.\n* `Polygon` and `MultiPolygon` features will have a single point generated, either the centroid, if it is within the polygon, or another point within the polygon selected from the sorted triangle-tree.\n* `LineString` features will likewise provide a roughly central point selected from the triangle-tree.\n* The aggregation results will provide one central point for each aggregation bucket.\n\nAll attributes from the original features will also be copied to the new label features.\nIn addition, the new features will be distinguishable using the tag `_mvt_label_position`.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_mvt/:field/:zoom/:x/:y',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
        field: TypesFieldSchema,
        zoom: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        exact_bounds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        extent: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '4096',
          ),
          v.metadata({ default: 4096 }),
        ),
        grid_agg: v.optional(GlobalSearchMvtTypesGridAggregationTypeSchema, 'geotile'),
        grid_precision: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '8',
          ),
          v.metadata({ default: 8 }),
        ),
        grid_type: v.optional(GlobalSearchMvtTypesGridTypeSchema, 'grid'),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
        track_total_hits: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ]),
              v.description(
                'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
              ),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
        with_labels: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        aggs: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description(
              "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
            ),
          ),
        ),
        buffer: v.pipe(
          v.optional(v.number(), 5),
          v.description(
            'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
          ),
        ),
        exact_bounds: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If `false`, the meta layer's feature is the bounding box of the tile.\nIf `true`, the meta layer's feature is a bounding box resulting from a\n`geo_bounds` aggregation. The aggregation runs on <field> values that intersect\nthe `<zoom>/<x>/<y>` tile with `wrap_longitude` set to `false`. The resulting\nbounding box may be larger than the vector tile.",
          ),
        ),
        extent: v.pipe(
          v.optional(v.number(), 4096),
          v.description(
            'The size, in pixels, of a side of the tile. Vector tiles are square with equal sides.',
          ),
        ),
        fields: v.optional(
          v.pipe(
            TypesFieldsSchema,
            v.description(
              'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
            ),
          ),
        ),
        grid_agg: v.optional(
          v.pipe(
            GlobalSearchMvtTypesGridAggregationTypeSchema,
            v.description('The aggregation used to create a grid for the `field`.'),
          ),
        ),
        grid_precision: v.pipe(
          v.optional(v.number(), 8),
          v.description(
            "Additional zoom levels available through the aggs layer. For example, if `<zoom>` is `7`\nand `grid_precision` is `8`, you can zoom in up to level 15. Accepts 0-8. If 0, results\ndon't include the aggs layer.",
          ),
        ),
        grid_type: v.pipe(
          v.optional(GlobalSearchMvtTypesGridTypeSchema, 'grid'),
          v.description(
            'Determines the geometry type for features in the aggs layer. In the aggs layer,\neach feature represents a `geotile_grid` cell. If `grid, each feature is a polygon\nof the cells bounding box. If `point`, each feature is a Point that is the centroid\nof the cell.',
          ),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The query DSL used to filter documents for the search.'),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            ),
          ),
        ),
        size: v.pipe(
          v.optional(v.number(), 10000),
          v.description(
            "The maximum number of features to return in the hits layer. Accepts 0-10000.\nIf 0, results don't include the hits layer.",
          ),
        ),
        sort: v.optional(
          v.pipe(
            TypesSortSchema,
            v.description(
              "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
            ),
          ),
        ),
        track_total_hits: v.pipe(
          v.optional(GlobalSearchTypesTrackHitsSchema, '10000'),
          v.description(
            'The number of hits matching the query to count accurately. If `true`, the exact number\nof hits is returned at the cost of some performance. If `false`, the response does\nnot include the total number of hits matching the query.',
          ),
        ),
        with_labels: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, the hits and aggs layers will contain additional point features representing\nsuggested label positions for the original features.\n\n* `Point` and `MultiPoint` features will have one of the points selected.\n* `Polygon` and `MultiPolygon` features will have a single point generated, either the centroid, if it is within the polygon, or another point within the polygon selected from the sorted triangle-tree.\n* `LineString` features will likewise provide a roughly central point selected from the triangle-tree.\n* The aggregation results will provide one central point for each aggregation bucket.\n\nAll attributes from the original features will also be copied to the new label features.\nIn addition, the new features will be distinguishable using the tag `_mvt_label_position`.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_search_shards',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        preference: v.optional(v.string()),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_search_shards',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        preference: v.optional(v.string()),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_search/template',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        preference: v.optional(v.string()),
        profile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        explain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, returns detailed information about score calculation as part of each hit.\nIf you specify both this and the `explain` query parameter, the API uses only the query parameter.',
          ),
        ),
        id: v.optional(
          v.pipe(
            TypesIdSchema,
            v.description(
              'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
        ),
        profile: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the query execution is profiled.'),
        ),
        source: v.optional(
          v.pipe(
            TypesScriptSourceSchema,
            v.description(
              "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_search/template',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        preference: v.optional(v.string()),
        profile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        explain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, returns detailed information about score calculation as part of each hit.\nIf you specify both this and the `explain` query parameter, the API uses only the query parameter.',
          ),
        ),
        id: v.optional(
          v.pipe(
            TypesIdSchema,
            v.description(
              'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
        ),
        profile: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the query execution is profiled.'),
        ),
        source: v.optional(
          v.pipe(
            TypesScriptSourceSchema,
            v.description(
              "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_searchable_snapshots/cache/clear',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_searchable_snapshots/stats',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({ level: v.optional(SearchableSnapshotsTypesStatsLevelSchema, 'indices') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_terms_enum',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'json',
      v.object({
        field: v.pipe(
          TypesFieldSchema,
          v.description(
            'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
          ),
        ),
        size: v.pipe(
          v.optional(v.number(), 10),
          v.description('The number of matching terms to return.'),
        ),
        timeout: v.pipe(
          v.optional(TypesDurationSchema, '1s'),
          v.description(
            'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
          ),
        ),
        case_insensitive: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, the provided search string is matched against index terms without case sensitivity.',
          ),
        ),
        index_filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Filter an index shard if the provided query rewrites to `match_none`.'),
          ),
        ),
        string: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
            ),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_terms_enum',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'json',
      v.object({
        field: v.pipe(
          TypesFieldSchema,
          v.description(
            'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
          ),
        ),
        size: v.pipe(
          v.optional(v.number(), 10),
          v.description('The number of matching terms to return.'),
        ),
        timeout: v.pipe(
          v.optional(TypesDurationSchema, '1s'),
          v.description(
            'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
          ),
        ),
        case_insensitive: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, the provided search string is matched against index terms without case sensitivity.',
          ),
        ),
        index_filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Filter an index shard if the provided query rewrites to `match_none`.'),
          ),
        ),
        string: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
            ),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_termvectors/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        field_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        offsets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        payloads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        positions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        term_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    ),
    sValidator(
      'json',
      v.object({
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            GlobalTermvectorsFilterSchema,
            v.description(
              'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
              },
            }),
          ),
        ),
        per_field_analyzer: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(TypesFieldSchema),
            v.description(
              'A list of fields to include in the statistics.\nIt is used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        field_statistics: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If `true`, the response includes:\n\n* The document count (how many documents contain this field).\n* The sum of document frequencies (the sum of document frequencies for all terms in this field).\n* The sum of total term frequencies (the sum of total term frequencies of each term in this field).',
          ),
        ),
        offsets: v.pipe(
          v.optional(v.boolean(), true),
          v.description('If `true`, the response includes term offsets.'),
        ),
        payloads: v.pipe(
          v.optional(v.boolean(), true),
          v.description('If `true`, the response includes term payloads.'),
        ),
        positions: v.pipe(
          v.optional(v.boolean(), true),
          v.description('If `true`, the response includes term positions.'),
        ),
        term_statistics: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response includes:\n\n* The total term frequency (how often a term occurs in all documents).\n* The document frequency (the number of documents containing the current term).\n\nBy default these values are not returned since term statistics can have a serious performance impact.',
          ),
        ),
        routing: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom value that is used to route operations to a specific shard.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-shard-routing',
              },
            }),
          ),
        ),
        version: v.optional(
          v.pipe(
            TypesVersionNumberSchema,
            v.description('If `true`, returns the document version as part of a hit.'),
          ),
        ),
        version_type: v.optional(
          v.pipe(TypesVersionTypeSchema, v.description('The version type.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_termvectors/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        field_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        offsets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        payloads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        positions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        term_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    ),
    sValidator(
      'json',
      v.object({
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            GlobalTermvectorsFilterSchema,
            v.description(
              'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
              },
            }),
          ),
        ),
        per_field_analyzer: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(TypesFieldSchema),
            v.description(
              'A list of fields to include in the statistics.\nIt is used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        field_statistics: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If `true`, the response includes:\n\n* The document count (how many documents contain this field).\n* The sum of document frequencies (the sum of document frequencies for all terms in this field).\n* The sum of total term frequencies (the sum of total term frequencies of each term in this field).',
          ),
        ),
        offsets: v.pipe(
          v.optional(v.boolean(), true),
          v.description('If `true`, the response includes term offsets.'),
        ),
        payloads: v.pipe(
          v.optional(v.boolean(), true),
          v.description('If `true`, the response includes term payloads.'),
        ),
        positions: v.pipe(
          v.optional(v.boolean(), true),
          v.description('If `true`, the response includes term positions.'),
        ),
        term_statistics: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response includes:\n\n* The total term frequency (how often a term occurs in all documents).\n* The document frequency (the number of documents containing the current term).\n\nBy default these values are not returned since term statistics can have a serious performance impact.',
          ),
        ),
        routing: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom value that is used to route operations to a specific shard.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-shard-routing',
              },
            }),
          ),
        ),
        version: v.optional(
          v.pipe(
            TypesVersionNumberSchema,
            v.description('If `true`, returns the document version as part of a hit.'),
          ),
        ),
        version_type: v.optional(
          v.pipe(TypesVersionTypeSchema, v.description('The version type.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_termvectors',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        field_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        offsets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        payloads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        positions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        term_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    ),
    sValidator(
      'json',
      v.object({
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            GlobalTermvectorsFilterSchema,
            v.description(
              'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
              },
            }),
          ),
        ),
        per_field_analyzer: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(TypesFieldSchema),
            v.description(
              'A list of fields to include in the statistics.\nIt is used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        field_statistics: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If `true`, the response includes:\n\n* The document count (how many documents contain this field).\n* The sum of document frequencies (the sum of document frequencies for all terms in this field).\n* The sum of total term frequencies (the sum of total term frequencies of each term in this field).',
          ),
        ),
        offsets: v.pipe(
          v.optional(v.boolean(), true),
          v.description('If `true`, the response includes term offsets.'),
        ),
        payloads: v.pipe(
          v.optional(v.boolean(), true),
          v.description('If `true`, the response includes term payloads.'),
        ),
        positions: v.pipe(
          v.optional(v.boolean(), true),
          v.description('If `true`, the response includes term positions.'),
        ),
        term_statistics: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response includes:\n\n* The total term frequency (how often a term occurs in all documents).\n* The document frequency (the number of documents containing the current term).\n\nBy default these values are not returned since term statistics can have a serious performance impact.',
          ),
        ),
        routing: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom value that is used to route operations to a specific shard.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-shard-routing',
              },
            }),
          ),
        ),
        version: v.optional(
          v.pipe(
            TypesVersionNumberSchema,
            v.description('If `true`, returns the document version as part of a hit.'),
          ),
        ),
        version_type: v.optional(
          v.pipe(TypesVersionTypeSchema, v.description('The version type.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_termvectors',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        field_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        offsets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        payloads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        positions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        term_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    ),
    sValidator(
      'json',
      v.object({
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            GlobalTermvectorsFilterSchema,
            v.description(
              'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
              },
            }),
          ),
        ),
        per_field_analyzer: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(TypesFieldSchema),
            v.description(
              'A list of fields to include in the statistics.\nIt is used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        field_statistics: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If `true`, the response includes:\n\n* The document count (how many documents contain this field).\n* The sum of document frequencies (the sum of document frequencies for all terms in this field).\n* The sum of total term frequencies (the sum of total term frequencies of each term in this field).',
          ),
        ),
        offsets: v.pipe(
          v.optional(v.boolean(), true),
          v.description('If `true`, the response includes term offsets.'),
        ),
        payloads: v.pipe(
          v.optional(v.boolean(), true),
          v.description('If `true`, the response includes term payloads.'),
        ),
        positions: v.pipe(
          v.optional(v.boolean(), true),
          v.description('If `true`, the response includes term positions.'),
        ),
        term_statistics: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response includes:\n\n* The total term frequency (how often a term occurs in all documents).\n* The document frequency (the number of documents containing the current term).\n\nBy default these values are not returned since term statistics can have a serious performance impact.',
          ),
        ),
        routing: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom value that is used to route operations to a specific shard.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-shard-routing',
              },
            }),
          ),
        ),
        version: v.optional(
          v.pipe(
            TypesVersionNumberSchema,
            v.description('If `true`, returns the document version as part of a hit.'),
          ),
        ),
        version_type: v.optional(
          v.pipe(TypesVersionTypeSchema, v.description('The version type.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_update/:id',
    sValidator('param', v.object({ index: TypesIndexNameSchema, id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        if_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        if_seq_no: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        include_source_on_error: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        lang: v.optional(v.string(), 'painless'),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        retry_on_conflict: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        timeout: v.optional(TypesDurationSchema, '1m'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
          'true',
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        detect_noop: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If `true`, the `result` in the response is set to `noop` (no operation) when there are no changes to the document.',
          ),
        ),
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'A partial update to an existing document.\nIf both `doc` and `script` are specified, `doc` is ignored.',
            ),
          ),
        ),
        doc_as_upsert: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If `true`, use the contents of 'doc' as the value of 'upsert'.\nNOTE: Using ingest pipelines with `doc_as_upsert` is not supported.",
          ),
        ),
        script: v.optional(
          v.pipe(TypesScriptSchema, v.description('The script to run to update the document.')),
        ),
        scripted_upsert: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, run the script whether or not the document exists.'),
        ),
        _source: v.pipe(
          v.optional(GlobalSearchTypesSourceConfigSchema, 'true'),
          v.description(
            'If `false`, turn off source retrieval.\nYou can also specify a comma-separated list of the fields you want to retrieve.',
          ),
        ),
        upsert: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "If the document does not already exist, the contents of 'upsert' are inserted as a new document.\nIf the document exists, the 'script' is run.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_update_by_query',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        conflicts: v.optional(TypesConflictsSchema, 'abort'),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        max_docs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pipeline: v.optional(v.string()),
        preference: v.optional(v.string()),
        q: v.optional(v.string()),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        request_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        requests_per_second: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
        routing: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        scroll: v.optional(TypesDurationSchema, '5m'),
        scroll_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        search_timeout: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        slices: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              TypesSlicesCalculationSchema,
            ]),
            v.description('Slices configuration used to parallelize a process.'),
          ),
          '1',
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        stats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        terminate_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        version_type: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        max_docs: v.optional(
          v.pipe(v.number(), v.description('The maximum number of documents to update.')),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The documents to update using the Query DSL.'),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
        ),
        script: v.optional(
          v.pipe(
            TypesScriptSchema,
            v.description(
              'The script to run to update the document source or metadata when updating.',
            ),
          ),
        ),
        slice: v.optional(
          v.pipe(
            TypesSlicedScrollSchema,
            v.description(
              'Slice the request manually using the provided slice ID and total number of slices.',
            ),
          ),
        ),
        conflicts: v.pipe(
          v.optional(TypesConflictsSchema, 'abort'),
          v.description(
            'The preferred behavior when update by query hits version conflicts: `abort` or `proceed`.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

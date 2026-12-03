import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesFieldSchema,
  TypesSortResultsSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesQueryDslQueryContainerSchema,
  TypesQueryDslOperatorSchema,
  TypesScriptSourceSchema,
  GlobalSearchTypesFieldCollapseSchema,
  TypesQueryDslFieldAndFormatSchema,
  GlobalSearchTypesHighlightSchema,
  TypesFieldsSchema,
  TypesScriptFieldSchema,
  TypesSortSchema,
  GlobalSearchTypesSourceConfigSchema,
  GlobalSearchTypesTrackHitsSchema,
  TypesKnnSearchSchema,
  TypesRankContainerSchema,
  GlobalSearchTypesRescoreSchema,
  TypesRetrieverContainerSchema,
  TypesSlicedScrollSchema,
  GlobalSearchTypesSuggesterSchema,
  GlobalSearchTypesPointInTimeReferenceSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesScrollIdSchema,
  TypesExpandWildcardSchema,
  TypesSearchTypeSchema,
  TypesSuggestModeSchema,
  TypesScrollIdsSchema,
} from '../components'

export const searchHandler = new Hono()
  .get(
    '/_search/scroll',
    sValidator(
      'query',
      v.object({
        scroll: v.optional(TypesDurationSchema, '1d'),
        scroll_id: v.optional(TypesScrollIdSchema),
        rest_total_hits_as_int: v.optional(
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
        scroll: v.pipe(
          v.optional(TypesDurationSchema, '1d'),
          v.description('The period to retain the search context for scrolling.'),
        ),
        scroll_id: v.pipe(TypesScrollIdSchema, v.description('The scroll ID of the search.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_search/scroll',
    sValidator(
      'query',
      v.object({
        scroll: v.optional(TypesDurationSchema, '1d'),
        scroll_id: v.optional(TypesScrollIdSchema),
        rest_total_hits_as_int: v.optional(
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
        scroll: v.pipe(
          v.optional(TypesDurationSchema, '1d'),
          v.description('The period to retain the search context for scrolling.'),
        ),
        scroll_id: v.pipe(TypesScrollIdSchema, v.description('The scroll ID of the search.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_search/scroll',
    sValidator(
      'json',
      v.partial(
        v.object({
          scroll_id: v.pipe(
            TypesScrollIdsSchema,
            v.description('The scroll IDs to clear.\nTo clear all scroll IDs, use `_all`.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_search/scroll/:scroll_id',
    sValidator('param', v.object({ scroll_id: TypesScrollIdSchema })),
    sValidator(
      'query',
      v.object({
        scroll: v.optional(TypesDurationSchema, '1d'),
        scroll_id: v.optional(TypesScrollIdSchema),
        rest_total_hits_as_int: v.optional(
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
        scroll: v.pipe(
          v.optional(TypesDurationSchema, '1d'),
          v.description('The period to retain the search context for scrolling.'),
        ),
        scroll_id: v.pipe(TypesScrollIdSchema, v.description('The scroll ID of the search.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_search/scroll/:scroll_id',
    sValidator('param', v.object({ scroll_id: TypesScrollIdSchema })),
    sValidator(
      'query',
      v.object({
        scroll: v.optional(TypesDurationSchema, '1d'),
        scroll_id: v.optional(TypesScrollIdSchema),
        rest_total_hits_as_int: v.optional(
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
        scroll: v.pipe(
          v.optional(TypesDurationSchema, '1d'),
          v.description('The period to retain the search context for scrolling.'),
        ),
        scroll_id: v.pipe(TypesScrollIdSchema, v.description('The scroll ID of the search.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_search/scroll/:scroll_id',
    sValidator(
      'param',
      v.object({
        scroll_id: v.union([
          TypesScrollIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesScrollIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          scroll_id: v.pipe(
            TypesScrollIdsSchema,
            v.description('The scroll IDs to clear.\nTo clear all scroll IDs, use `_all`.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_search',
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
    '/_search',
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
    '/_search/template',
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
    '/_search/template',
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

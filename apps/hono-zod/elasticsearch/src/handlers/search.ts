import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        scroll: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1d')
          .exactOptional(),
        scroll_id: TypesScrollIdSchema.exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        scroll: TypesDurationSchema.default('1d')
          .meta({ description: 'The period to retain the search context for scrolling.' })
          .exactOptional(),
        scroll_id: TypesScrollIdSchema.meta({ description: 'The scroll ID of the search.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_search/scroll',
    sValidator(
      'query',
      z.object({
        scroll: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1d')
          .exactOptional(),
        scroll_id: TypesScrollIdSchema.exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        scroll: TypesDurationSchema.default('1d')
          .meta({ description: 'The period to retain the search context for scrolling.' })
          .exactOptional(),
        scroll_id: TypesScrollIdSchema.meta({ description: 'The scroll ID of the search.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_search/scroll',
    sValidator(
      'json',
      z.object({
        scroll_id: TypesScrollIdsSchema.meta({
          description: 'The scroll IDs to clear.\nTo clear all scroll IDs, use `_all`.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_search/scroll/:scroll_id',
    sValidator('param', z.object({ scroll_id: TypesScrollIdSchema })),
    sValidator(
      'query',
      z.object({
        scroll: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1d')
          .exactOptional(),
        scroll_id: TypesScrollIdSchema.exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        scroll: TypesDurationSchema.default('1d')
          .meta({ description: 'The period to retain the search context for scrolling.' })
          .exactOptional(),
        scroll_id: TypesScrollIdSchema.meta({ description: 'The scroll ID of the search.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_search/scroll/:scroll_id',
    sValidator('param', z.object({ scroll_id: TypesScrollIdSchema })),
    sValidator(
      'query',
      z.object({
        scroll: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1d')
          .exactOptional(),
        scroll_id: TypesScrollIdSchema.exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        scroll: TypesDurationSchema.default('1d')
          .meta({ description: 'The period to retain the search context for scrolling.' })
          .exactOptional(),
        scroll_id: TypesScrollIdSchema.meta({ description: 'The scroll ID of the search.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_search/scroll/:scroll_id',
    sValidator(
      'param',
      z.object({
        scroll_id: z.union([
          TypesScrollIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesScrollIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'json',
      z.object({
        scroll_id: TypesScrollIdsSchema.meta({
          description: 'The scroll IDs to clear.\nTo clear all scroll IDs, use `_all`.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_search',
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
    '/_search',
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
    '/_search/template',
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
    '/_search/template',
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

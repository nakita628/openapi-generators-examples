import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema,
  TypesFieldSchema,
  TypesSortResultsSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesQueryDslQueryContainerSchema,
  TypesQueryDslOperatorSchema,
  GlobalSearchTypesFieldCollapseSchema,
  TypesQueryDslFieldAndFormatSchema,
  GlobalSearchTypesHighlightSchema,
  TypesFieldsSchema,
  TypesScriptFieldSchema,
  TypesSortSchema,
  GlobalSearchTypesSourceConfigSchema,
  GlobalSearchTypesTrackHitsSchema,
  TypesKnnSearchSchema,
  GlobalSearchTypesRescoreSchema,
  TypesSlicedScrollSchema,
  GlobalSearchTypesSuggesterSchema,
  GlobalSearchTypesPointInTimeReferenceSchema,
  TypesMappingRuntimeFieldsSchema,
  AsyncSearchTypesAsyncSearchResponseExceptionSchema,
  AsyncSearchStatusStatusResponseBaseSchema,
  TypesExpandWildcardSchema,
  TypesSearchTypeSchema,
  TypesSuggestModeSchema,
  AsyncSearchSubmit200Response,
  AsyncSearchSubmit404Response,
  AsyncSearchSubmit400Response,
  AsyncSearchSubmit500Response,
  AsyncSearchSubmit429Response,
} from '../components'

export const asyncSearchHandler = new Hono()
  .get(
    '/_async_search/:id',
    describeRoute({
      tags: ['search'],
      summary: 'Get async search results',
      description:
        'Retrieve the results of a previously submitted asynchronous search request.\nIf the Elasticsearch security features are enabled, access to the results of a specific async search is restricted to the user or API key that submitted it.',
      operationId: 'async-search-get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema),
              examples: {
                AsyncSearchGetResponseExample1: {
                  description:
                    'A succesful response from `GET /_async_search/FmRldE8zREVEUzA2ZVpUeGs2ejJFUFEaMkZ5QTVrSTZSaVN3WlNFVmtlWHJsdzoxMDc=`.',
                  value:
                    '{\n  "id" : "FmRldE8zREVEUzA2ZVpUeGs2ejJFUFEaMkZ5QTVrSTZSaVN3WlNFVmtlWHJsdzoxMDc=",\n  "is_partial" : false, \n  "is_running" : false, \n  "start_time_in_millis" : 1583945890986,\n  "expiration_time_in_millis" : 1584377890986, \n  "completion_time_in_millis" : 1583945903130, \n  "response" : {\n    "took" : 12144,\n    "timed_out" : false,\n    "num_reduce_phases" : 46, \n    "_shards" : {\n      "total" : 562,\n      "successful" : 188, \n      "skipped" : 0,\n      "failed" : 0\n    },\n    "hits" : {\n      "total" : {\n        "value" : 456433,\n        "relation" : "eq"\n      },\n      "max_score" : null,\n      "hits" : [ ]\n    },\n    "aggregations" : { \n      "sale_date" :  {\n        "buckets" : []\n      }\n    }\n  }\n}',
                },
              },
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(AsyncSearchTypesAsyncSearchResponseExceptionSchema),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(AsyncSearchTypesAsyncSearchResponseExceptionSchema),
            },
          },
        },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(AsyncSearchTypesAsyncSearchResponseExceptionSchema),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(AsyncSearchTypesAsyncSearchResponseExceptionSchema),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: TypesIdSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          keep_alive: TypesDurationSchema,
          typed_keys: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          wait_for_completion_timeout: TypesDurationSchema,
          return_intermediate_results: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_async_search/:id',
    describeRoute({
      tags: ['search'],
      summary: 'Delete an async search',
      description:
        'If the asynchronous search is still running, it is cancelled.\nOtherwise, the saved search results are deleted.\nIf the Elasticsearch security features are enabled, the deletion of a specific async search is restricted to: the authenticated user that submitted the original search request; users that have the `cancel_task` cluster privilege.\n\n## Required authorization\n\n* Cluster privileges: `cancel_task`\n',
      operationId: 'async-search-delete',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_async_search/status/:id',
    describeRoute({
      tags: ['search'],
      summary: 'Get the async search status',
      description:
        'Get the status of a previously submitted async search request given its identifier, without retrieving search results.\nIf the Elasticsearch security features are enabled, the access to the status of a specific async search is restricted to:\n\n* The user or API key that submitted the original async search request.\n* Users that have the `monitor` cluster privilege or greater privileges.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'async-search-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(AsyncSearchStatusStatusResponseBaseSchema),
              examples: {
                AsyncSearchStatusResponseExample1: {
                  summary: 'An active async search',
                  description:
                    'A succesful response from `GET /_async_search/status/FmRldE8zREVEUzA2ZVpUeGs2ejJFUFEaMkZ5QTVrSTZSaVN3WlNFVmtlWHJsdzoxMDc=`, which retrieves the status of a previously submitted async search without the results.',
                  value:
                    '{\n  "id" : "FmRldE8zREVEUzA2ZVpUeGs2ejJFUFEaMkZ5QTVrSTZSaVN3WlNFVmtlWHJsdzoxMDc=",\n  "is_running" : true,\n  "is_partial" : true,\n  "start_time_in_millis" : 1583945890986,\n  "expiration_time_in_millis" : 1584377890986,\n  "_shards" : {\n      "total" : 562,\n      "successful" : 188, \n      "skipped" : 0,\n      "failed" : 0\n  }\n}',
                },
                AsyncSearchStatusResponseExample2: {
                  summary: 'A completed async search',
                  description:
                    'A succesful response from `GET /_async_search/status/FmRldE8zREVEUzA2ZVpUeGs2ejJFUFEaMkZ5QTVrSTZSaVN3WlNFVmtlWHJsdzoxMDc=` for an async search that has completed. The status response has an additional `completion_status` field that shows the status code of the completed async search.\n',
                  value:
                    '{\n  "id" : "FmRldE8zREVEUzA2ZVpUeGs2ejJFUFEaMkZ5QTVrSTZSaVN3WlNFVmtlWHJsdzoxMDc=",\n  "is_running" : false,\n  "is_partial" : false,\n  "start_time_in_millis" : 1583945890986,\n  "expiration_time_in_millis" : 1584377890986,\n  "_shards" : {\n      "total" : 562,\n      "successful" : 562,\n      "skipped" : 0,\n      "failed" : 0\n  },\n"completion_status" : 200 \n}',
                },
                AsyncSearchStatusResponseExample3: {
                  summary: 'A failed async search',
                  description:
                    'A response from `GET /_async_search/status/FmRldE8zREVEUzA2ZVpUeGs2ejJFUFEaMkZ5QTVrSTZSaVN3WlNFVmtlWHJsdzoxMDc=` for an async search that has completed with an error. The status response has an additional `completion_status` field that shows the status code of the completed async search.\n',
                  value:
                    '{\n  "id" : "FmRldE8zREVEUzA2ZVpUeGs2ejJFUFEaMkZ5QTVrSTZSaVN3WlNFVmtlWHJsdzoxMDc=",\n  "is_running" : false,\n  "is_partial" : true,\n  "start_time_in_millis" : 1583945890986,\n  "expiration_time_in_millis" : 1584377890986,\n  "_shards" : {\n      "total" : 562,\n      "successful" : 450,\n      "skipped" : 0,\n      "failed" : 112\n  },\n"completion_status" : 503 \n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: TypesIdSchema })),
    validator('query', v.object({ keep_alive: v.optional(TypesDurationSchema, '5d') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_async_search',
    describeRoute({
      tags: ['search'],
      summary: 'Run an async search',
      description:
        'When the primary sort of the results is an indexed field, shards get sorted based on minimum and maximum value that they hold for that field. Partial results become available following the sort criteria that was requested.\n\nWarning: Asynchronous search does not support scroll or search requests that include only the suggest section.\n\nBy default, Elasticsearch does not allow you to store an async search response larger than 10Mb and an attempt to do this results in an error.\nThe maximum allowed size for a stored async search response can be set by changing the `search.max_async_search_response_size` cluster level setting.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'async-search-submit',
      responses: {
        '200': AsyncSearchSubmit200Response,
        '400': AsyncSearchSubmit400Response,
        '404': AsyncSearchSubmit404Response,
        '429': AsyncSearchSubmit429Response,
        '500': AsyncSearchSubmit500Response,
      },
    }),
    validator(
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
    validator(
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

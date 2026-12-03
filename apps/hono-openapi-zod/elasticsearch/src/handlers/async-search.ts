import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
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
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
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
          })
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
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
        return_intermediate_results: z.stringbool().exactOptional(),
      }),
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
    validator('param', z.object({ id: TypesIdSchema })),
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
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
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
          })
          .default('5d')
          .exactOptional(),
      }),
    ),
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
    validator(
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

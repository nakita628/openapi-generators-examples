import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ id: TypesIdSchema })),
    validator(
      'query',
      type({
        'keep_alive?': TypesDurationSchema,
        'typed_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'wait_for_completion_timeout?': TypesDurationSchema,
        'return_intermediate_results?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    validator('param', type({ id: TypesIdSchema })),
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
    validator('param', type({ id: TypesIdSchema })),
    validator('query', type({ 'keep_alive?': TypesDurationSchema })),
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
      type({
        'wait_for_completion_timeout?': TypesDurationSchema,
        'keep_alive?': TypesDurationSchema,
        'keep_on_completion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allow_partial_search_results?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'analyzer?': 'string',
        'analyze_wildcard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'batched_reduce_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ccs_minimize_roundtrips?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'docvalue_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ignore_throttled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'lenient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max_concurrent_shard_requests?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'preference?': 'string',
        'request_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'routing?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Only to be used in query and path parameters, as the array form is actually a csv',
          ),
        'search_type?': TypesSearchTypeSchema,
        'stats?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'stored_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'suggest_field?': TypesFieldSchema,
        'suggest_mode?': TypesSuggestModeSchema,
        'suggest_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'suggest_text?': 'string',
        'terminate_after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': TypesDurationSchema,
        'track_total_hits?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
          ),
        'track_scores?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'typed_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'rest_total_hits_as_int?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        '_source?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  TypesFieldSchema,
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(TypesFieldSchema).array(),
                  ),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          ),
        '_source_excludes?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        '_source_includes?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'seq_no_primary_term?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'q?': 'string',
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }),
        'collapse?': GlobalSearchTypesFieldCollapseSchema,
        'explain?': type('boolean').describe(
          'If true, returns detailed information about score computation as part of a hit.',
        ),
        'ext?': type({ '[string]': type({}) }).describe(
          'Configuration of search extensions defined by Elasticsearch plugins.',
        ),
        'from?': type('number').describe(
          'Starting document offset. By default, you cannot page through more than 10,000\nhits using the from and size parameters. To page through more hits, use the\nsearch_after parameter.',
        ),
        'highlight?': GlobalSearchTypesHighlightSchema,
        'track_total_hits?': GlobalSearchTypesTrackHitsSchema.describe(
          'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
        ),
        'indices_boost?': type(type({ '[string]': 'number' }))
          .array()
          .describe('Boosts the _score of documents from specified indices.'),
        'docvalue_fields?': type(TypesQueryDslFieldAndFormatSchema)
          .array()
          .describe(
            'Array of wildcard (*) patterns. The request returns doc values for field\nnames matching these patterns in the hits.fields property of the response.',
          ),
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
        'size?': type('number').describe(
          'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the from and size parameters. To page through more\nhits, use the search_after parameter.',
        ),
        'slice?': TypesSlicedScrollSchema,
        'sort?': TypesSortSchema,
        '_source?': GlobalSearchTypesSourceConfigSchema.describe(
          'Indicates which source fields are returned for matching documents. These\nfields are returned in the hits._source property of the search response.',
        ),
        'fields?': type(TypesQueryDslFieldAndFormatSchema)
          .array()
          .describe(
            'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          ),
        'suggest?': GlobalSearchTypesSuggesterSchema,
        'terminate_after?': type('number').describe(
          'Maximum number of documents to collect for each shard. If a query reaches this\nlimit, Elasticsearch terminates the query early. Elasticsearch collects documents\nbefore sorting. Defaults to 0, which does not terminate query execution early.',
        ),
        'timeout?': type('string').describe(
          'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
        ),
        'track_scores?': type('boolean').describe(
          'If true, calculate and return document scores, even if the scores are not used for sorting.',
        ),
        'version?': type('boolean').describe('If true, returns document version as part of a hit.'),
        'seq_no_primary_term?': type('boolean').describe(
          'If true, returns sequence number and primary term of the last modification\nof each hit. See Optimistic concurrency control.',
        ),
        'stored_fields?': TypesFieldsSchema.describe(
          'List of stored fields to return as part of a hit. If no fields are specified,\nno stored fields are included in the response. If this field is specified, the _source\nparameter defaults to false. You can pass _source: true to return both source fields\nand stored fields in the search response.',
        ),
        'pit?': GlobalSearchTypesPointInTimeReferenceSchema.describe(
          'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        ),
        'stats?': type('string[]').describe(
          'Stats groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these stats using\nthe indices stats API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

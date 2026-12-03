import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  TypesExpandWildcardsSchema,
  TypesRoutingSchema,
  TypesSearchTypeSchema,
  TypesSuggestModeSchema,
  AsyncSearchSubmit200Response,
  AsyncSearchSubmit404Response,
  AsyncSearchSubmit400Response,
  AsyncSearchSubmit500Response,
  AsyncSearchSubmit429Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(
                toStandardSchemaV1(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema),
              ),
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
              schema: resolver(
                toStandardSchemaV1(AsyncSearchTypesAsyncSearchResponseExceptionSchema),
              ),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(AsyncSearchTypesAsyncSearchResponseExceptionSchema),
              ),
            },
          },
        },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(AsyncSearchTypesAsyncSearchResponseExceptionSchema),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(AsyncSearchTypesAsyncSearchResponseExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          keep_alive: Type.Optional(TypesDurationSchema),
          typed_keys: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          wait_for_completion_timeout: Type.Optional(TypesDurationSchema),
          return_intermediate_results: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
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
              schema: resolver(toStandardSchemaV1(AsyncSearchStatusStatusResponseBaseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          keep_alive: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '5d' })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          wait_for_completion_timeout: Type.Optional(
            Type.Intersect([TypesDurationSchema], { default: '1s' }),
          ),
          keep_alive: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '5d' })),
          keep_on_completion: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_no_indices: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_partial_search_results: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          analyzer: Type.Optional(Type.String()),
          analyze_wildcard: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          batched_reduce_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '5',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ccs_minimize_roundtrips: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          default_operator: Type.Optional(
            Type.Intersect([TypesQueryDslOperatorSchema], { default: 'or' }),
          ),
          df: Type.Optional(Type.String()),
          docvalue_fields: Type.Optional(TypesFieldsSchema),
          expand_wildcards: Type.Optional(
            Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
          ),
          explain: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ignore_throttled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ignore_unavailable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          lenient: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          max_concurrent_shard_requests: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '5',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          preference: Type.Optional(Type.String({ default: 'random' })),
          request_cache: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          routing: Type.Optional(TypesRoutingSchema),
          search_type: Type.Optional(TypesSearchTypeSchema),
          stats: Type.Optional(Type.Array(Type.String())),
          stored_fields: Type.Optional(TypesFieldsSchema),
          suggest_field: Type.Optional(TypesFieldSchema),
          suggest_mode: Type.Optional(
            Type.Intersect([TypesSuggestModeSchema], { default: 'missing' }),
          ),
          suggest_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          suggest_text: Type.Optional(Type.String()),
          terminate_after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(TypesDurationSchema),
          track_total_hits: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
              },
            ),
          ),
          track_scores: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          typed_keys: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          rest_total_hits_as_int: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          version: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          _source: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                TypesFieldsSchema,
              ],
              {
                description:
                  'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
              },
            ),
          ),
          _source_excludes: Type.Optional(TypesFieldsSchema),
          _source_includes: Type.Optional(TypesFieldsSchema),
          seq_no_primary_term: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          q: Type.Optional(Type.String()),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          aggregations: Type.Optional(
            Type.Record(Type.String(), TypesAggregationsAggregationContainerSchema),
          ),
          collapse: Type.Optional(GlobalSearchTypesFieldCollapseSchema),
          explain: Type.Optional(
            Type.Boolean({
              description:
                'If true, returns detailed information about score computation as part of a hit.',
              default: false,
            }),
          ),
          ext: Type.Optional(
            Type.Record(Type.String(), Type.Object({}), {
              description: 'Configuration of search extensions defined by Elasticsearch plugins.',
            }),
          ),
          from: Type.Optional(
            Type.Number({
              description:
                'Starting document offset. By default, you cannot page through more than 10,000\nhits using the from and size parameters. To page through more hits, use the\nsearch_after parameter.',
              default: 0,
            }),
          ),
          highlight: Type.Optional(GlobalSearchTypesHighlightSchema),
          track_total_hits: Type.Optional(GlobalSearchTypesTrackHitsSchema),
          indices_boost: Type.Optional(
            Type.Array(
              Type.Record(Type.String(), Type.Number(), { minProperties: 1, maxProperties: 1 }),
              { description: 'Boosts the _score of documents from specified indices.' },
            ),
          ),
          docvalue_fields: Type.Optional(
            Type.Array(TypesQueryDslFieldAndFormatSchema, {
              description:
                'Array of wildcard (*) patterns. The request returns doc values for field\nnames matching these patterns in the hits.fields property of the response.',
            }),
          ),
          knn: Type.Optional(
            Type.Union([TypesKnnSearchSchema, Type.Array(TypesKnnSearchSchema)], {
              description: 'Defines the approximate kNN search to run.',
            }),
          ),
          min_score: Type.Optional(
            Type.Number({
              description:
                'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
            }),
          ),
          post_filter: Type.Optional(TypesQueryDslQueryContainerSchema),
          profile: Type.Optional(Type.Boolean()),
          query: Type.Optional(TypesQueryDslQueryContainerSchema),
          rescore: Type.Optional(
            Type.Union([
              GlobalSearchTypesRescoreSchema,
              Type.Array(GlobalSearchTypesRescoreSchema),
            ]),
          ),
          script_fields: Type.Optional(
            Type.Record(Type.String(), TypesScriptFieldSchema, {
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            }),
          ),
          search_after: Type.Optional(TypesSortResultsSchema),
          size: Type.Optional(
            Type.Number({
              description:
                'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the from and size parameters. To page through more\nhits, use the search_after parameter.',
              default: 10,
            }),
          ),
          slice: Type.Optional(TypesSlicedScrollSchema),
          sort: Type.Optional(TypesSortSchema),
          _source: Type.Optional(GlobalSearchTypesSourceConfigSchema),
          fields: Type.Optional(
            Type.Array(TypesQueryDslFieldAndFormatSchema, {
              description:
                'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
            }),
          ),
          suggest: Type.Optional(GlobalSearchTypesSuggesterSchema),
          terminate_after: Type.Optional(
            Type.Number({
              description:
                'Maximum number of documents to collect for each shard. If a query reaches this\nlimit, Elasticsearch terminates the query early. Elasticsearch collects documents\nbefore sorting. Defaults to 0, which does not terminate query execution early.',
              default: 0,
            }),
          ),
          timeout: Type.Optional(
            Type.String({
              description:
                'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
            }),
          ),
          track_scores: Type.Optional(
            Type.Boolean({
              description:
                'If true, calculate and return document scores, even if the scores are not used for sorting.',
              default: false,
            }),
          ),
          version: Type.Optional(
            Type.Boolean({
              description: 'If true, returns document version as part of a hit.',
              default: false,
            }),
          ),
          seq_no_primary_term: Type.Optional(
            Type.Boolean({
              description:
                'If true, returns sequence number and primary term of the last modification\nof each hit. See Optimistic concurrency control.',
            }),
          ),
          stored_fields: Type.Optional(TypesFieldsSchema),
          pit: Type.Optional(GlobalSearchTypesPointInTimeReferenceSchema),
          runtime_mappings: Type.Optional(TypesMappingRuntimeFieldsSchema),
          stats: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Stats groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these stats using\nthe indices stats API.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

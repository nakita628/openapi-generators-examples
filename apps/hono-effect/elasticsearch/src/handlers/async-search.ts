import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesIdSchema,
  TypesDurationSchema,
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
  TypesExpandWildcardSchema,
  TypesSearchTypeSchema,
  TypesSuggestModeSchema,
} from '../components'

export const asyncSearchHandler = new Hono()
  .get(
    '/_async_search/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keep_alive: Schema.optionalKey(TypesDurationSchema),
          typed_keys: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          wait_for_completion_timeout: Schema.optionalKey(TypesDurationSchema),
          return_intermediate_results: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_async_search/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_async_search/status/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keep_alive: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('5d')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_async_search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wait_for_completion_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1s')),
          ),
          keep_alive: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('5d')),
          ),
          keep_on_completion: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          allow_no_indices: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          allow_partial_search_results: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          batched_reduce_size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
          ccs_minimize_roundtrips: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          docvalue_fields: Schema.optionalKey(
            Schema.Union([
              TypesFieldSchema,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(TypesFieldSchema)),
              ),
            ]),
          ),
          expand_wildcards: Schema.Union([
            TypesExpandWildcardSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesExpandWildcardSchema)),
            ),
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('open'))),
          explain: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          ignore_throttled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          ignore_unavailable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          lenient: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          max_concurrent_shard_requests: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
          preference: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('random'))),
          request_cache: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          routing: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]).annotate({
              description:
                'Only to be used in query and path parameters, as the array form is actually a csv',
            }),
          ),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          stats: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          stored_fields: Schema.optionalKey(
            Schema.Union([
              TypesFieldSchema,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(TypesFieldSchema)),
              ),
            ]),
          ),
          suggest_field: Schema.optionalKey(TypesFieldSchema),
          suggest_mode: TypesSuggestModeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('missing')),
          ),
          suggest_size: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          suggest_text: Schema.optionalKey(Schema.String),
          terminate_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          timeout: Schema.optionalKey(TypesDurationSchema),
          track_total_hits: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ]).annotate({
              description:
                'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
            }),
          ),
          track_scores: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          typed_keys: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          rest_total_hits_as_int: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          _source: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
              Schema.Union([
                TypesFieldSchema,
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(TypesFieldSchema)),
                ),
              ]),
            ]).annotate({
              description:
                'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            }),
          ),
          _source_excludes: Schema.optionalKey(
            Schema.Union([
              TypesFieldSchema,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(TypesFieldSchema)),
              ),
            ]),
          ),
          _source_includes: Schema.optionalKey(
            Schema.Union([
              TypesFieldSchema,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(TypesFieldSchema)),
              ),
            ]),
          ),
          seq_no_primary_term: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          q: Schema.optionalKey(Schema.String),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          from: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sort: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema),
          ),
          collapse: Schema.optionalKey(GlobalSearchTypesFieldCollapseSchema),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If true, returns detailed information about score computation as part of a hit.',
          }),
          ext: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration of search extensions defined by Elasticsearch plugins.',
            }),
          ),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            description:
              'Starting document offset. By default, you cannot page through more than 10,000\nhits using the from and size parameters. To page through more hits, use the\nsearch_after parameter.',
          }),
          highlight: Schema.optionalKey(GlobalSearchTypesHighlightSchema),
          track_total_hits: Schema.optionalKey(
            GlobalSearchTypesTrackHitsSchema.annotate({
              description:
                'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
            }),
          ),
          indices_boost: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, Schema.Number)).annotate({
              description: 'Boosts the _score of documents from specified indices.',
            }),
          ),
          docvalue_fields: Schema.optionalKey(
            Schema.Array(TypesQueryDslFieldAndFormatSchema).annotate({
              description:
                'Array of wildcard (*) patterns. The request returns doc values for field\nnames matching these patterns in the hits.fields property of the response.',
            }),
          ),
          knn: Schema.optionalKey(
            Schema.Union([TypesKnnSearchSchema, Schema.Array(TypesKnnSearchSchema)]).annotate({
              description: 'Defines the approximate kNN search to run.',
            }),
          ),
          min_score: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
            }),
          ),
          post_filter: Schema.optionalKey(TypesQueryDslQueryContainerSchema),
          profile: Schema.optionalKey(Schema.Boolean),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Defines the search definition using the Query DSL.',
            }),
          ),
          rescore: Schema.optionalKey(
            Schema.Union([
              GlobalSearchTypesRescoreSchema,
              Schema.Array(GlobalSearchTypesRescoreSchema),
            ]),
          ),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, TypesScriptFieldSchema).annotate({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            }),
          ),
          search_after: Schema.optionalKey(TypesSortResultsSchema),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))).annotate({
            description:
              'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the from and size parameters. To page through more\nhits, use the search_after parameter.',
          }),
          slice: Schema.optionalKey(TypesSlicedScrollSchema),
          sort: Schema.optionalKey(TypesSortSchema),
          _source: Schema.optionalKey(
            GlobalSearchTypesSourceConfigSchema.annotate({
              description:
                'Indicates which source fields are returned for matching documents. These\nfields are returned in the hits._source property of the search response.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.Array(TypesQueryDslFieldAndFormatSchema).annotate({
              description:
                'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
            }),
          ),
          suggest: Schema.optionalKey(GlobalSearchTypesSuggesterSchema),
          terminate_after: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ).annotate({
            description:
              'Maximum number of documents to collect for each shard. If a query reaches this\nlimit, Elasticsearch terminates the query early. Elasticsearch collects documents\nbefore sorting. Defaults to 0, which does not terminate query execution early.',
          }),
          timeout: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
            }),
          ),
          track_scores: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, calculate and return document scores, even if the scores are not used for sorting.',
          }),
          version: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'If true, returns document version as part of a hit.',
          }),
          seq_no_primary_term: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, returns sequence number and primary term of the last modification\nof each hit. See Optimistic concurrency control.',
            }),
          ),
          stored_fields: Schema.optionalKey(
            TypesFieldsSchema.annotate({
              description:
                'List of stored fields to return as part of a hit. If no fields are specified,\nno stored fields are included in the response. If this field is specified, the _source\nparameter defaults to false. You can pass _source: true to return both source fields\nand stored fields in the search response.',
            }),
          ),
          pit: Schema.optionalKey(
            GlobalSearchTypesPointInTimeReferenceSchema.annotate({
              description:
                'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            }),
          ),
          stats: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Stats groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these stats using\nthe indices stats API.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

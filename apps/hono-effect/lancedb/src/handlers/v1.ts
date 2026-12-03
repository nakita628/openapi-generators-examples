import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/table/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/create/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/query/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vector: Schema.Unknown.annotate({
            description: 'The targeted vector to search for. Required.\n',
          }),
          vector_column: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The column to query, it can be inferred from the schema if there is only one vector column.\n',
            }),
          ),
          prefilter: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to prefilter the data. Optional.\n' }),
          ),
          k: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of search results to return. Default is 10.\n',
            }),
          ),
          distance_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The distance metric to use for search. l2, Cosine, Dot and Hamming are supported. Default is l2.\n',
            }),
          ),
          bypass_vector_index: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to bypass vector index. Optional.\n' }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A filter expression that specifies the rows to query. Optional.\n',
            }),
          ),
          columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The columns to return. Optional.\n',
            }),
          ),
          nprobe: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of probes to use for search. Optional.\n',
            }),
          ),
          refine_factor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The refine factor to use for search. Optional.\n',
            }),
          ),
          fast_search: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to use fast search. Optional.\n' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/insert/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/merge_insert/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          on: Schema.String,
          when_matched_update_all: Schema.optionalKey(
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
          when_matched_update_all_filt: Schema.optionalKey(Schema.String),
          when_not_matched_insert_all: Schema.optionalKey(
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
          when_not_matched_by_source_delete: Schema.optionalKey(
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
          when_not_matched_by_source_delete_filt: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/delete/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          predicate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A filter expression that specifies the rows to delete.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/drop/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/describe/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/index/list/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/create_index/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          column: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional name for the created index.' }),
          ),
          replace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              'Whether to replace an existing index with the same resolved\nname. Defaults to true.\n',
          }),
          metric_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The metric type to use for the index. l2, Cosine, Dot are supported.\n',
            }),
          ),
          index_type: Schema.optionalKey(Schema.String),
          custom_stop_words: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                "The custom stop-word list for an FTS index. A non-null\narray replaces the language's built-in stop-word list and is only\napplied when remove_stop_words is enabled. Null uses the built-in\nlanguage list, while an empty array explicitly replaces it with no\nstop words.\n",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/create_scalar_index/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          column: Schema.optionalKey(Schema.String),
          index_type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/index/:index_name/drop/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, index_name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

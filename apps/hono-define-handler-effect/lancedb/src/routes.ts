import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const TableNameParamsSchema = Schema.String
export const IndexNameParamsSchema = Schema.String

export const KeyAuthSecurityScheme = { name: 'x-api-key', type: 'apiKey', in: 'header' }

export const ArrowStreamBufferRequestBody = {
  description: 'Arrow IPC stream buffer',
  required: true,
  content: { 'application/vnd.apache.arrow.stream': { schema: Schema.instanceOf(File) } },
}

export const InvalidRequestResponse = {
  description: 'Invalid request',
  content: { 'text/plain': { schema: Schema.String } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'text/plain': { schema: Schema.String } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: Schema.String } },
}

export const getV1TableIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      tables: Schema.optionalKey(Schema.Array(Schema.String)),
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postV1TableNameCreateIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const postV1TableNameQueryIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ description: 'The columns to return. Optional.\n' }),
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
      fast_search: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Whether to use fast search. Optional.\n',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      results: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            selected_col_1_to_return: Schema.optionalKey(Schema.Unknown),
            selected_col_n_to_return: Schema.optionalKey(Schema.Unknown),
            _distance: Schema.optionalKey(Schema.Unknown),
          }),
        ),
      ),
    }),
  ),
})

export const postV1TableNameInsertIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const postV1TableNameMergeInsertIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
})

export const postV1TableNameDeleteIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      predicate: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A filter expression that specifies the rows to delete.\n',
        }),
      ),
    }),
  ),
})

export const postV1TableNameDropIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const postV1TableNameDescribeIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      table: Schema.optionalKey(Schema.String),
      version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      schema: Schema.optionalKey(Schema.String),
      stats: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
})

export const postV1TableNameIndexListIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            columns: Schema.optionalKey(Schema.Array(Schema.String)),
            index_name: Schema.optionalKey(Schema.String),
            index_uuid: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const postV1TableNameCreateIndexIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
})

export const postV1TableNameCreateScalarIndexIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      column: Schema.optionalKey(Schema.String),
      index_type: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postV1TableNameIndexIndexNameDropIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, index_name: Schema.String }),
  ),
})

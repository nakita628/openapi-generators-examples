import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TableNameParamsSchema = v.string()
export const IndexNameParamsSchema = v.string()

export const KeyAuthSecurityScheme = { name: 'x-api-key', type: 'apiKey', in: 'header' }

export const ArrowStreamBufferRequestBody = {
  description: 'Arrow IPC stream buffer',
  required: true,
  content: { 'application/vnd.apache.arrow.stream': { schema: v.file() } },
}

export const InvalidRequestResponse = {
  description: 'Invalid request',
  content: { 'text/plain': { schema: v.string() } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'text/plain': { schema: v.string() } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: v.string() } },
}

export const getV1TableIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_token: v.string(),
    }),
  ),
  response: v.partial(v.object({ tables: v.array(v.string()), page_token: v.string() })),
})

export const postV1TableNameCreateIndexHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const postV1TableNameQueryIndexHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.object({
    vector: v.pipe(v.any(), v.description('The targeted vector to search for. Required.\n')),
    vector_column: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The column to query, it can be inferred from the schema if there is only one vector column.\n',
        ),
      ),
    ),
    prefilter: v.optional(
      v.pipe(v.boolean(), v.description('Whether to prefilter the data. Optional.\n')),
    ),
    k: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of search results to return. Default is 10.\n'),
      ),
    ),
    distance_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The distance metric to use for search. l2, Cosine, Dot and Hamming are supported. Default is l2.\n',
        ),
      ),
    ),
    bypass_vector_index: v.optional(
      v.pipe(v.boolean(), v.description('Whether to bypass vector index. Optional.\n')),
    ),
    filter: v.optional(
      v.pipe(
        v.string(),
        v.description('A filter expression that specifies the rows to query. Optional.\n'),
      ),
    ),
    columns: v.optional(
      v.pipe(v.array(v.string()), v.description('The columns to return. Optional.\n')),
    ),
    nprobe: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of probes to use for search. Optional.\n'),
      ),
    ),
    refine_factor: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The refine factor to use for search. Optional.\n'),
      ),
    ),
    fast_search: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to use fast search. Optional.\n'),
    ),
  }),
  response: v.partial(
    v.object({
      results: v.array(
        v.partial(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            selected_col_1_to_return: v.any(),
            selected_col_n_to_return: v.any(),
            _distance: v.any(),
          }),
        ),
      ),
    }),
  ),
})

export const postV1TableNameInsertIndexHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const postV1TableNameMergeInsertIndexHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    on: v.string(),
    when_matched_update_all: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    when_matched_update_all_filt: v.optional(v.string()),
    when_not_matched_insert_all: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    when_not_matched_by_source_delete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    when_not_matched_by_source_delete_filt: v.optional(v.string()),
  }),
})

export const postV1TableNameDeleteIndexHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.partial(
    v.object({
      predicate: v.pipe(
        v.string(),
        v.description('A filter expression that specifies the rows to delete.\n'),
      ),
    }),
  ),
})

export const postV1TableNameDropIndexHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const postV1TableNameDescribeIndexHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: v.partial(
    v.object({
      table: v.string(),
      version: v.pipe(v.number(), v.integer()),
      schema: v.string(),
      stats: v.object({}),
    }),
  ),
})

export const postV1TableNameIndexListIndexHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: v.partial(
    v.object({
      indexes: v.array(
        v.partial(
          v.object({
            columns: v.array(v.string()),
            index_name: v.string(),
            index_uuid: v.string(),
          }),
        ),
      ),
    }),
  ),
})

export const postV1TableNameCreateIndexIndexHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.object({
    column: v.optional(v.string()),
    name: v.optional(v.pipe(v.string(), v.description('Optional name for the created index.'))),
    replace: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether to replace an existing index with the same resolved\nname. Defaults to true.\n',
      ),
    ),
    metric_type: v.optional(
      v.pipe(
        v.string(),
        v.description('The metric type to use for the index. l2, Cosine, Dot are supported.\n'),
      ),
    ),
    index_type: v.optional(v.string()),
    custom_stop_words: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          "The custom stop-word list for an FTS index. A non-null\narray replaces the language's built-in stop-word list and is only\napplied when remove_stop_words is enabled. Null uses the built-in\nlanguage list, while an empty array explicitly replaces it with no\nstop words.\n",
        ),
      ),
    ),
  }),
})

export const postV1TableNameCreateScalarIndexIndexHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.partial(v.object({ column: v.string(), index_type: v.string() })),
})

export const postV1TableNameIndexIndexNameDropIndexHandler = defineHandler({
  param: v.object({ name: v.string(), index_name: v.string() }),
})

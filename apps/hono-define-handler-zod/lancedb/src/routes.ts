import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TableNameParamsSchema = z.string()
export const IndexNameParamsSchema = z.string()

export const KeyAuthSecurityScheme = { name: 'x-api-key', type: 'apiKey', in: 'header' }

export const ArrowStreamBufferRequestBody = {
  description: 'Arrow IPC stream buffer',
  required: true,
  content: { 'application/vnd.apache.arrow.stream': { schema: z.file() } },
}

export const InvalidRequestResponse = {
  description: 'Invalid request',
  content: { 'text/plain': { schema: z.string() } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'text/plain': { schema: z.string() } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: z.string() } },
}

export const getV1TableIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: z.object({
    tables: z.array(z.string()).exactOptional(),
    page_token: z.string().exactOptional(),
  }),
})

export const postV1TableNameCreateIndexHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const postV1TableNameQueryIndexHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.object({
    vector: z.any().meta({ description: 'The targeted vector to search for. Required.\n' }),
    vector_column: z
      .string()
      .meta({
        description:
          'The column to query, it can be inferred from the schema if there is only one vector column.\n',
      })
      .exactOptional(),
    prefilter: z
      .boolean()
      .meta({ description: 'Whether to prefilter the data. Optional.\n' })
      .exactOptional(),
    k: z
      .int()
      .meta({ description: 'The number of search results to return. Default is 10.\n' })
      .exactOptional(),
    distance_type: z
      .string()
      .meta({
        description:
          'The distance metric to use for search. l2, Cosine, Dot and Hamming are supported. Default is l2.\n',
      })
      .exactOptional(),
    bypass_vector_index: z
      .boolean()
      .meta({ description: 'Whether to bypass vector index. Optional.\n' })
      .exactOptional(),
    filter: z
      .string()
      .meta({ description: 'A filter expression that specifies the rows to query. Optional.\n' })
      .exactOptional(),
    columns: z
      .array(z.string())
      .meta({ description: 'The columns to return. Optional.\n' })
      .exactOptional(),
    nprobe: z
      .int()
      .meta({ description: 'The number of probes to use for search. Optional.\n' })
      .exactOptional(),
    refine_factor: z
      .int()
      .meta({ description: 'The refine factor to use for search. Optional.\n' })
      .exactOptional(),
    fast_search: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether to use fast search. Optional.\n' })
      .exactOptional(),
  }),
  response: z.object({
    results: z
      .array(
        z.object({
          id: z.int().exactOptional(),
          selected_col_1_to_return: z.any().exactOptional(),
          selected_col_n_to_return: z.any().exactOptional(),
          _distance: z.any().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postV1TableNameInsertIndexHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const postV1TableNameMergeInsertIndexHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    on: z.string(),
    when_matched_update_all: z.stringbool().exactOptional(),
    when_matched_update_all_filt: z.string().exactOptional(),
    when_not_matched_insert_all: z.stringbool().exactOptional(),
    when_not_matched_by_source_delete: z.stringbool().exactOptional(),
    when_not_matched_by_source_delete_filt: z.string().exactOptional(),
  }),
})

export const postV1TableNameDeleteIndexHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.object({
    predicate: z
      .string()
      .meta({ description: 'A filter expression that specifies the rows to delete.\n' })
      .exactOptional(),
  }),
})

export const postV1TableNameDropIndexHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const postV1TableNameDescribeIndexHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({
    table: z.string().exactOptional(),
    version: z.int().exactOptional(),
    schema: z.string().exactOptional(),
    stats: z.object({}).exactOptional(),
  }),
})

export const postV1TableNameIndexListIndexHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({
    indexes: z
      .array(
        z.object({
          columns: z.array(z.string()).exactOptional(),
          index_name: z.string().exactOptional(),
          index_uuid: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postV1TableNameCreateIndexIndexHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.object({
    column: z.string().exactOptional(),
    name: z.string().meta({ description: 'Optional name for the created index.' }).exactOptional(),
    replace: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether to replace an existing index with the same resolved\nname. Defaults to true.\n',
      })
      .exactOptional(),
    metric_type: z
      .string()
      .meta({
        description: 'The metric type to use for the index. l2, Cosine, Dot are supported.\n',
      })
      .exactOptional(),
    index_type: z.string().exactOptional(),
    custom_stop_words: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          "The custom stop-word list for an FTS index. A non-null\narray replaces the language's built-in stop-word list and is only\napplied when remove_stop_words is enabled. Null uses the built-in\nlanguage list, while an empty array explicitly replaces it with no\nstop words.\n",
      })
      .exactOptional(),
  }),
})

export const postV1TableNameCreateScalarIndexIndexHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.object({ column: z.string().exactOptional(), index_type: z.string().exactOptional() }),
})

export const postV1TableNameIndexIndexNameDropIndexHandler = defineHandler({
  param: z.object({ name: z.string(), index_name: z.string() }),
})

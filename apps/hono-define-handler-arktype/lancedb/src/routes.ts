import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TableNameParamsSchema = type('string')
export const IndexNameParamsSchema = type('string')

export const KeyAuthSecurityScheme = { name: 'x-api-key', type: 'apiKey', in: 'header' }

export const ArrowStreamBufferRequestBody = {
  description: 'Arrow IPC stream buffer',
  required: true,
  content: { 'application/vnd.apache.arrow.stream': { schema: type('File') } },
}

export const InvalidRequestResponse = {
  description: 'Invalid request',
  content: { 'text/plain': { schema: type('string') } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'text/plain': { schema: type('string') } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: type('string') } },
}

export const getV1TableIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'tables?': 'string[]', 'page_token?': 'string' })['~standard'] },
})

export const postV1TableNameCreateIndexHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const postV1TableNameQueryIndexHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      vector: type('unknown').describe('The targeted vector to search for. Required.\n'),
      'vector_column?': type('string').describe(
        'The column to query, it can be inferred from the schema if there is only one vector column.\n',
      ),
      'prefilter?': type('boolean').describe('Whether to prefilter the data. Optional.\n'),
      'k?': type('number.integer').describe(
        'The number of search results to return. Default is 10.\n',
      ),
      'distance_type?': type('string').describe(
        'The distance metric to use for search. l2, Cosine, Dot and Hamming are supported. Default is l2.\n',
      ),
      'bypass_vector_index?': type('boolean').describe(
        'Whether to bypass vector index. Optional.\n',
      ),
      'filter?': type('string').describe(
        'A filter expression that specifies the rows to query. Optional.\n',
      ),
      'columns?': type('string[]').describe('The columns to return. Optional.\n'),
      'nprobe?': type('number.integer').describe(
        'The number of probes to use for search. Optional.\n',
      ),
      'refine_factor?': type('number.integer').describe(
        'The refine factor to use for search. Optional.\n',
      ),
      'fast_search?': type('boolean').describe('Whether to use fast search. Optional.\n'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'results?': type(
        type({
          'id?': 'number.integer',
          'selected_col_1_to_return?': 'unknown',
          'selected_col_n_to_return?': 'unknown',
          '_distance?': 'unknown',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postV1TableNameInsertIndexHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const postV1TableNameMergeInsertIndexHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      on: 'string',
      'when_matched_update_all?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'when_matched_update_all_filt?': 'string',
      'when_not_matched_insert_all?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'when_not_matched_by_source_delete?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'when_not_matched_by_source_delete_filt?': 'string',
    })['~standard'],
  },
})

export const postV1TableNameDeleteIndexHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'predicate?': type('string').describe(
        'A filter expression that specifies the rows to delete.\n',
      ),
    })['~standard'],
  },
})

export const postV1TableNameDropIndexHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const postV1TableNameDescribeIndexHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'table?': 'string',
      'version?': 'number.integer',
      'schema?': 'string',
      'stats?': type({}),
    })['~standard'],
  },
})

export const postV1TableNameIndexListIndexHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'indexes?': type(
        type({ 'columns?': 'string[]', 'index_name?': 'string', 'index_uuid?': 'string' }),
      ).array(),
    })['~standard'],
  },
})

export const postV1TableNameCreateIndexIndexHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'column?': 'string',
      'name?': type('string').describe('Optional name for the created index.'),
      'replace?': type('boolean').describe(
        'Whether to replace an existing index with the same resolved\nname. Defaults to true.\n',
      ),
      'metric_type?': type('string').describe(
        'The metric type to use for the index. l2, Cosine, Dot are supported.\n',
      ),
      'index_type?': 'string',
      'custom_stop_words?': type('string[] | null').describe(
        "The custom stop-word list for an FTS index. A non-null\narray replaces the language's built-in stop-word list and is only\napplied when remove_stop_words is enabled. Null uses the built-in\nlanguage list, while an empty array explicitly replaces it with no\nstop words.\n",
      ),
    })['~standard'],
  },
})

export const postV1TableNameCreateScalarIndexIndexHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': type({ 'column?': 'string', 'index_type?': 'string' })['~standard'] },
})

export const postV1TableNameIndexIndexNameDropIndexHandler = defineHandler({
  param: { '~standard': type({ name: 'string', index_name: 'string' })['~standard'] },
})

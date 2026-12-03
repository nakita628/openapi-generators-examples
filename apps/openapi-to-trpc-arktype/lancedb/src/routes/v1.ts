import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Table: t.procedure
    .input(type({ 'limit?': 'number.integer', 'page_token?': 'string' }))
    .output(type({ 'tables?': 'string[]', 'page_token?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameCreate: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TableNameQuery: t.procedure
    .input(
      type({
        name: 'string',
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
      }),
    )
    .output(
      type({
        'results?': type(
          type({
            'id?': 'number.integer',
            'selected_col_1_to_return?': 'unknown',
            'selected_col_n_to_return?': 'unknown',
            '_distance?': 'unknown',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameInsert: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TableNameMergeInsert: t.procedure
    .input(
      type({
        name: 'string',
        on: 'string',
        'when_matched_update_all?': 'boolean',
        'when_matched_update_all_filt?': 'string',
        'when_not_matched_insert_all?': 'boolean',
        'when_not_matched_by_source_delete?': 'boolean',
        'when_not_matched_by_source_delete_filt?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameDelete: t.procedure
    .input(
      type({
        name: 'string',
        'predicate?': type('string').describe(
          'A filter expression that specifies the rows to delete.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameDrop: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TableNameDescribe: t.procedure
    .input(type({ name: 'string' }))
    .output(
      type({
        'table?': 'string',
        'version?': 'number.integer',
        'schema?': 'string',
        'stats?': type({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameIndexList: t.procedure
    .input(type({ name: 'string' }))
    .output(
      type({
        'indexes?': type(
          type({ 'columns?': 'string[]', 'index_name?': 'string', 'index_uuid?': 'string' }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameCreateIndex: t.procedure
    .input(
      type({
        name: 'string',
        'column?': 'string',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameCreateScalarIndex: t.procedure
    .input(type({ name: 'string', 'column?': 'string', 'index_type?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TableNameIndexIndexNameDrop: t.procedure
    .input(type({ name: 'string', index_name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

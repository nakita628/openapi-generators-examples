import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  listTablesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_token: t.Optional(t.String()),
  }),
  listTablesResponse200: t.Object({
    tables: t.Optional(t.Array(t.String())),
    page_token: t.Optional(t.String()),
  }),
  createTableParams: t.Object({ name: t.String() }),
  postV1TableByNameQueryParams: t.Object({ name: t.String() }),
  postV1TableByNameQueryBody: t.Object({
    vector: t.Unknown(),
    vector_column: t.Optional(
      t.String({
        description:
          'The column to query, it can be inferred from the schema if there is only one vector column.\n',
      }),
    ),
    prefilter: t.Optional(t.Boolean({ description: 'Whether to prefilter the data. Optional.\n' })),
    k: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of search results to return. Default is 10.\n',
      }),
    ),
    distance_type: t.Optional(
      t.String({
        description:
          'The distance metric to use for search. l2, Cosine, Dot and Hamming are supported. Default is l2.\n',
      }),
    ),
    bypass_vector_index: t.Optional(
      t.Boolean({ description: 'Whether to bypass vector index. Optional.\n' }),
    ),
    filter: t.Optional(
      t.String({
        description: 'A filter expression that specifies the rows to query. Optional.\n',
      }),
    ),
    columns: t.Optional(t.Array(t.String(), { description: 'The columns to return. Optional.\n' })),
    nprobe: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of probes to use for search. Optional.\n',
      }),
    ),
    refine_factor: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The refine factor to use for search. Optional.\n',
        default: null,
      }),
    ),
    fast_search: t.Optional(
      t.Boolean({ description: 'Whether to use fast search. Optional.\n', default: false }),
    ),
  }),
  postV1TableByNameQueryResponse200: t.Object({
    results: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          selected_col_1_to_return: t.Optional(t.Unknown()),
          selected_col_n_to_return: t.Optional(t.Unknown()),
          _distance: t.Optional(t.Unknown()),
        }),
      ),
    ),
  }),
  insertDataParams: t.Object({ name: t.String() }),
  mergeInsertParams: t.Object({ name: t.String() }),
  mergeInsertQuery: t.Object({
    on: t.String(),
    when_matched_update_all: t.Optional(t.Boolean()),
    when_matched_update_all_filt: t.Optional(t.String()),
    when_not_matched_insert_all: t.Optional(t.Boolean()),
    when_not_matched_by_source_delete: t.Optional(t.Boolean()),
    when_not_matched_by_source_delete_filt: t.Optional(t.String()),
  }),
  deleteDataParams: t.Object({ name: t.String() }),
  deleteDataBody: t.Object({
    predicate: t.Optional(
      t.String({ description: 'A filter expression that specifies the rows to delete.\n' }),
    ),
  }),
  dropTableParams: t.Object({ name: t.String() }),
  describeTableParams: t.Object({ name: t.String() }),
  describeTableResponse200: t.Object({
    table: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    schema: t.Optional(t.String()),
    stats: t.Optional(t.Object({})),
  }),
  listIndexesParams: t.Object({ name: t.String() }),
  listIndexesResponse200: t.Object({
    indexes: t.Optional(
      t.Array(
        t.Object({
          columns: t.Optional(t.Array(t.String())),
          index_name: t.Optional(t.String()),
          index_uuid: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  createIndexParams: t.Object({ name: t.String() }),
  createIndexBody: t.Object({
    column: t.Optional(t.String()),
    name: t.Optional(t.String({ description: 'Optional name for the created index.' })),
    replace: t.Optional(
      t.Boolean({
        description:
          'Whether to replace an existing index with the same resolved\nname. Defaults to true.\n',
        default: true,
      }),
    ),
    metric_type: t.Optional(
      t.String({
        description: 'The metric type to use for the index. l2, Cosine, Dot are supported.\n',
      }),
    ),
    index_type: t.Optional(t.String()),
    custom_stop_words: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            "The custom stop-word list for an FTS index. A non-null\narray replaces the language's built-in stop-word list and is only\napplied when remove_stop_words is enabled. Null uses the built-in\nlanguage list, while an empty array explicitly replaces it with no\nstop words.\n",
        }),
        t.Null(),
      ]),
    ),
  }),
  createScalarIndexParams: t.Object({ name: t.String() }),
  createScalarIndexBody: t.Object({
    column: t.Optional(t.String()),
    index_type: t.Optional(t.String()),
  }),
  dropIndexParams: t.Object({ name: t.String(), index_name: t.String() }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }

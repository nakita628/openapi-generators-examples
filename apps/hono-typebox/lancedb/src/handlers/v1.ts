import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/table/',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/create/',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/query/',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        vector: Type.Any({ description: 'The targeted vector to search for. Required.\n' }),
        vector_column: Type.Optional(
          Type.String({
            description:
              'The column to query, it can be inferred from the schema if there is only one vector column.\n',
          }),
        ),
        prefilter: Type.Optional(
          Type.Boolean({ description: 'Whether to prefilter the data. Optional.\n' }),
        ),
        k: Type.Optional(
          Type.Integer({ description: 'The number of search results to return. Default is 10.\n' }),
        ),
        distance_type: Type.Optional(
          Type.String({
            description:
              'The distance metric to use for search. l2, Cosine, Dot and Hamming are supported. Default is l2.\n',
          }),
        ),
        bypass_vector_index: Type.Optional(
          Type.Boolean({ description: 'Whether to bypass vector index. Optional.\n' }),
        ),
        filter: Type.Optional(
          Type.String({
            description: 'A filter expression that specifies the rows to query. Optional.\n',
          }),
        ),
        columns: Type.Optional(
          Type.Array(Type.String(), { description: 'The columns to return. Optional.\n' }),
        ),
        nprobe: Type.Optional(
          Type.Integer({ description: 'The number of probes to use for search. Optional.\n' }),
        ),
        refine_factor: Type.Optional(
          Type.Integer({ description: 'The refine factor to use for search. Optional.\n' }),
        ),
        fast_search: Type.Optional(
          Type.Boolean({ description: 'Whether to use fast search. Optional.\n', default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/insert/',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/merge_insert/',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        on: Type.String(),
        when_matched_update_all: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        when_matched_update_all_filt: Type.Optional(Type.String()),
        when_not_matched_insert_all: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        when_not_matched_by_source_delete: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        when_not_matched_by_source_delete_filt: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/delete/',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        predicate: Type.Optional(
          Type.String({ description: 'A filter expression that specifies the rows to delete.\n' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/drop/',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/describe/',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/index/list/',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/create_index/',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        column: Type.Optional(Type.String()),
        name: Type.Optional(Type.String({ description: 'Optional name for the created index.' })),
        replace: Type.Optional(
          Type.Boolean({
            description:
              'Whether to replace an existing index with the same resolved\nname. Defaults to true.\n',
            default: true,
          }),
        ),
        metric_type: Type.Optional(
          Type.String({
            description: 'The metric type to use for the index. l2, Cosine, Dot are supported.\n',
          }),
        ),
        index_type: Type.Optional(Type.String()),
        custom_stop_words: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                "The custom stop-word list for an FTS index. A non-null\narray replaces the language's built-in stop-word list and is only\napplied when remove_stop_words is enabled. Null uses the built-in\nlanguage list, while an empty array explicitly replaces it with no\nstop words.\n",
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/create_scalar_index/',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        column: Type.Optional(Type.String()),
        index_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/index/:index_name/drop/',
    tbValidator('param', Type.Object({ name: Type.String(), index_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

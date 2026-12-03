import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/table/',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/table/:name/create/', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/table/:name/query/',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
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
          .meta({
            description: 'A filter expression that specifies the rows to query. Optional.\n',
          })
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/table/:name/insert/', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/table/:name/merge_insert/',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        on: z.string(),
        when_matched_update_all: z.stringbool().exactOptional(),
        when_matched_update_all_filt: z.string().exactOptional(),
        when_not_matched_insert_all: z.stringbool().exactOptional(),
        when_not_matched_by_source_delete: z.stringbool().exactOptional(),
        when_not_matched_by_source_delete_filt: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/delete/',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        predicate: z
          .string()
          .meta({ description: 'A filter expression that specifies the rows to delete.\n' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/table/:name/drop/', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v1/table/:name/describe/', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/table/:name/index/list/',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/create_index/',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        column: z.string().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Optional name for the created index.' })
          .exactOptional(),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/create_scalar_index/',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({ column: z.string().exactOptional(), index_type: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/index/:index_name/drop/',
    sValidator('param', z.object({ name: z.string(), index_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

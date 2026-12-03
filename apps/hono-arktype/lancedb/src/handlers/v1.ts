import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get(
    '/v1/table/',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/table/:name/create/', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/table/:name/query/',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/table/:name/insert/', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/table/:name/merge_insert/',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/delete/',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
        'predicate?': type('string').describe(
          'A filter expression that specifies the rows to delete.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/table/:name/drop/', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v1/table/:name/describe/', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v1/table/:name/index/list/', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/table/:name/create_index/',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/create_scalar_index/',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type({ 'column?': 'string', 'index_type?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/index/:index_name/drop/',
    sValidator('param', type({ name: 'string', index_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { InvalidRequestResponse, NotFoundResponse, UnauthorizedResponse } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/table/',
    describeRoute({
      description: 'List tables, optionally, with pagination.',
      tags: ['Tables'],
      summary: 'List Tables',
      operationId: 'listTables',
      responses: {
        '200': {
          description: 'Successfully returned a list of tables in the DB',
          content: {
            'application/json': {
              schema: resolver(type({ 'tables?': 'string[]', 'page_token?': 'string' })),
            },
          },
        },
        '400': InvalidRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
  .post(
    '/v1/table/:name/create/',
    describeRoute({
      description: 'Create a new table',
      summary: 'Create a new table',
      operationId: 'createTable',
      tags: ['Tables'],
      responses: {
        '200': { description: 'Table successfully created' },
        '400': InvalidRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/query/',
    describeRoute({
      description: 'Vector Query',
      tags: ['Data'],
      summary: 'Vector Query',
      responses: {
        '200': {
          description: 'top k results if query is successfully executed',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '400': InvalidRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ name: 'string' })),
    validator(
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
  .post(
    '/v1/table/:name/insert/',
    describeRoute({
      description: 'Insert new data to the Table.',
      tags: ['Data'],
      operationId: 'insertData',
      summary: 'Insert new data.',
      responses: {
        '200': { description: 'Insert successful' },
        '400': InvalidRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/merge_insert/',
    describeRoute({
      description:
        'Create a "merge insert" operation This operation can add rows, update rows, and remove rows all in a single transaction. See python method `lancedb.table.Table.merge_insert` for examples.',
      tags: ['Data'],
      summary: 'Merge Insert',
      operationId: 'mergeInsert',
      responses: {
        '200': { description: 'Merge Insert successful' },
        '400': InvalidRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ name: 'string' })),
    validator(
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
    describeRoute({
      description: 'Delete rows from a table.',
      tags: ['Data'],
      summary: 'Delete rows from a table',
      operationId: 'deleteData',
      responses: { '200': { description: 'Delete successful' }, '401': UnauthorizedResponse },
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'json',
      type({
        'predicate?': type('string').describe(
          'A filter expression that specifies the rows to delete.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/drop/',
    describeRoute({
      description: 'Drop a table',
      tags: ['Tables'],
      summary: 'Drop a table',
      operationId: 'dropTable',
      responses: { '200': { description: 'Drop successful' }, '401': UnauthorizedResponse },
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/describe/',
    describeRoute({
      description: 'Describe a table and return Table Information.',
      tags: ['Tables'],
      summary: 'Describe a table',
      operationId: 'describeTable',
      responses: {
        '200': {
          description: 'Table information',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'table?': 'string',
                  'version?': 'number.integer',
                  'schema?': 'string',
                  'stats?': type({}),
                }),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/index/list/',
    describeRoute({
      description: 'List indexes of a table',
      tags: ['Tables'],
      summary: 'List indexes of a table',
      operationId: 'listIndexes',
      responses: {
        '200': {
          description: 'Available list of indexes on the table.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'indexes?': type(
                    type({
                      'columns?': 'string[]',
                      'index_name?': 'string',
                      'index_uuid?': 'string',
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/create_index/',
    describeRoute({
      description: 'Create vector index on a Table',
      tags: ['Tables'],
      summary: 'Create vector index on a Table',
      operationId: 'createIndex',
      responses: {
        '200': { description: 'Index successfully created' },
        '400': InvalidRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ name: 'string' })),
    validator(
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
    describeRoute({
      description: 'Create a scalar index on a table',
      tags: ['Tables'],
      summary: 'Create a scalar index on a table',
      operationId: 'createScalarIndex',
      responses: {
        '200': { description: 'Scalar Index successfully created' },
        '400': InvalidRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ name: 'string' })),
    validator('json', type({ 'column?': 'string', 'index_type?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/table/:name/index/:index_name/drop/',
    describeRoute({
      description: 'Drop an index from the table',
      tags: ['Tables'],
      summary: 'Drop an index from the table',
      operationId: 'dropIndex',
      responses: {
        '200': { description: 'Index successfully dropped' },
        '400': InvalidRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ name: 'string', index_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

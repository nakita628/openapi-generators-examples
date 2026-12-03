import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(
                v.partial(v.object({ tables: v.array(v.string()), page_token: v.string() })),
              ),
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
      v.partial(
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
    validator('param', v.object({ name: v.string() })),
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
                v.partial(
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
              ),
            },
          },
        },
        '400': InvalidRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'json',
      v.object({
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
    validator('param', v.object({ name: v.string() })),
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
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    validator('param', v.object({ name: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          predicate: v.pipe(
            v.string(),
            v.description('A filter expression that specifies the rows to delete.\n'),
          ),
        }),
      ),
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
    validator('param', v.object({ name: v.string() })),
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
                v.partial(
                  v.object({
                    table: v.string(),
                    version: v.pipe(v.number(), v.integer()),
                    schema: v.string(),
                    stats: v.object({}),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ name: v.string() })),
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
                v.partial(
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
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ name: v.string() })),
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
    validator('param', v.object({ name: v.string() })),
    validator(
      'json',
      v.object({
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
    validator('param', v.object({ name: v.string() })),
    validator('json', v.partial(v.object({ column: v.string(), index_type: v.string() }))),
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
    validator('param', v.object({ name: v.string(), index_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  tables: z.array(z.string()).exactOptional(),
                  page_token: z.string().exactOptional(),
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
    validator(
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
    validator('param', z.object({ name: z.string() })),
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
                z.object({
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
              ),
            },
          },
        },
        '400': InvalidRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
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
    validator('param', z.object({ name: z.string() })),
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
    validator('param', z.object({ name: z.string() })),
    validator(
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
    describeRoute({
      description: 'Delete rows from a table.',
      tags: ['Data'],
      summary: 'Delete rows from a table',
      operationId: 'deleteData',
      responses: { '200': { description: 'Delete successful' }, '401': UnauthorizedResponse },
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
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
  .post(
    '/v1/table/:name/drop/',
    describeRoute({
      description: 'Drop a table',
      tags: ['Tables'],
      summary: 'Drop a table',
      operationId: 'dropTable',
      responses: { '200': { description: 'Drop successful' }, '401': UnauthorizedResponse },
    }),
    validator('param', z.object({ name: z.string() })),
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
                z.object({
                  table: z.string().exactOptional(),
                  version: z.int().exactOptional(),
                  schema: z.string().exactOptional(),
                  stats: z.object({}).exactOptional(),
                }),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
                z.object({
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
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
    validator('param', z.object({ name: z.string() })),
    validator(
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
    validator('param', z.object({ name: z.string() })),
    validator(
      'json',
      z.object({ column: z.string().exactOptional(), index_type: z.string().exactOptional() }),
    ),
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
    validator('param', z.object({ name: z.string(), index_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

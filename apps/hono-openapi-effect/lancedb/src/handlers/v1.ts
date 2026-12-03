import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    tables: Schema.optionalKey(Schema.Array(Schema.String)),
                    page_token: Schema.optionalKey(Schema.String),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_token: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          selected_col_1_to_return: Schema.optionalKey(Schema.Unknown),
                          selected_col_n_to_return: Schema.optionalKey(Schema.Unknown),
                          _distance: Schema.optionalKey(Schema.Unknown),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vector: Schema.Unknown.annotate({
            description: 'The targeted vector to search for. Required.\n',
          }),
          vector_column: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The column to query, it can be inferred from the schema if there is only one vector column.\n',
            }),
          ),
          prefilter: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to prefilter the data. Optional.\n' }),
          ),
          k: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of search results to return. Default is 10.\n',
            }),
          ),
          distance_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The distance metric to use for search. l2, Cosine, Dot and Hamming are supported. Default is l2.\n',
            }),
          ),
          bypass_vector_index: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to bypass vector index. Optional.\n' }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A filter expression that specifies the rows to query. Optional.\n',
            }),
          ),
          columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The columns to return. Optional.\n',
            }),
          ),
          nprobe: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of probes to use for search. Optional.\n',
            }),
          ),
          refine_factor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The refine factor to use for search. Optional.\n',
            }),
          ),
          fast_search: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to use fast search. Optional.\n' }),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          on: Schema.String,
          when_matched_update_all: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          when_matched_update_all_filt: Schema.optionalKey(Schema.String),
          when_not_matched_insert_all: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          when_not_matched_by_source_delete: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          when_not_matched_by_source_delete_filt: Schema.optionalKey(Schema.String),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          predicate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A filter expression that specifies the rows to delete.\n',
            }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    table: Schema.optionalKey(Schema.String),
                    version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    schema: Schema.optionalKey(Schema.String),
                    stats: Schema.optionalKey(Schema.Struct({})),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    indexes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          columns: Schema.optionalKey(Schema.Array(Schema.String)),
                          index_name: Schema.optionalKey(Schema.String),
                          index_uuid: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          column: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional name for the created index.' }),
          ),
          replace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              'Whether to replace an existing index with the same resolved\nname. Defaults to true.\n',
          }),
          metric_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The metric type to use for the index. l2, Cosine, Dot are supported.\n',
            }),
          ),
          index_type: Schema.optionalKey(Schema.String),
          custom_stop_words: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                "The custom stop-word list for an FTS index. A non-null\narray replaces the language's built-in stop-word list and is only\napplied when remove_stop_words is enabled. Null uses the built-in\nlanguage list, while an empty array explicitly replaces it with no\nstop words.\n",
            }),
          ),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          column: Schema.optionalKey(Schema.String),
          index_type: Schema.optionalKey(Schema.String),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, index_name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

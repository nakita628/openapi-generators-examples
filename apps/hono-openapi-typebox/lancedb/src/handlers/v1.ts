import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { InvalidRequestResponse, NotFoundResponse, UnauthorizedResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    tables: Type.Optional(Type.Array(Type.String())),
                    page_token: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          selected_col_1_to_return: Type.Optional(Type.Any()),
                          selected_col_n_to_return: Type.Optional(Type.Any()),
                          _distance: Type.Optional(Type.Any()),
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
            Type.Integer({
              description: 'The number of search results to return. Default is 10.\n',
            }),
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
            Type.Boolean({
              description: 'Whether to use fast search. Optional.\n',
              default: false,
            }),
          ),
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          predicate: Type.Optional(
            Type.String({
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    table: Type.Optional(Type.String()),
                    version: Type.Optional(Type.Integer()),
                    schema: Type.Optional(Type.String()),
                    stats: Type.Optional(Type.Object({})),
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    indexes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          columns: Type.Optional(Type.Array(Type.String())),
                          index_name: Type.Optional(Type.String()),
                          index_uuid: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          column: Type.Optional(Type.String()),
          index_type: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ name: Type.String(), index_name: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

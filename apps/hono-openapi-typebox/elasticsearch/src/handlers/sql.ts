import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesUintSchema,
  TypesQueryDslQueryContainerSchema,
  TypesTimeZoneSchema,
  TypesMappingRuntimeFieldsSchema,
  SqlTypesColumnSchema,
  SqlTypesRowSchema,
  SqlQuerySqlFormatSchema,
  SqlQuery200Response,
  SqlTranslate200Response,
} from '../components'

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

export const sqlHandler = new Hono()
  .post(
    '/_sql/close',
    describeRoute({
      tags: ['sql'],
      summary: 'Clear an SQL search cursor',
      operationId: 'sql-clear-cursor',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ succeeded: Type.Boolean() }))),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ cursor: Type.String({ description: 'Cursor to clear.' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_sql/async/delete/:id',
    describeRoute({
      tags: ['sql'],
      summary: 'Delete an async SQL search',
      description:
        'Delete an async SQL search or a stored synchronous SQL search.\nIf the search is still running, the API cancels it.\n\nIf the Elasticsearch security features are enabled, only the following users can use this API to delete a search:\n\n* Users with the `cancel_task` cluster privilege.\n* The user who first submitted the search.\n\n## Required authorization\n\n* Cluster privileges: `cancel_task`\n',
      operationId: 'sql-delete-async',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql/async/:id',
    describeRoute({
      tags: ['sql'],
      summary: 'Get async SQL search results',
      description:
        'Get the current status and available results for an async SQL search or stored synchronous SQL search.\n\nIf the Elasticsearch security features are enabled, only the user who first submitted the SQL search can retrieve the search using this API.',
      operationId: 'sql-get-async',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: TypesIdSchema,
                    is_running: Type.Boolean({
                      description:
                        'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
                    }),
                    is_partial: Type.Boolean({
                      description:
                        'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
                    }),
                    columns: Type.Optional(
                      Type.Array(SqlTypesColumnSchema, {
                        description:
                          'Column headings for the search results. Each object is a column.',
                      }),
                    ),
                    cursor: Type.Optional(
                      Type.String({
                        description:
                          'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
                      }),
                    ),
                    rows: Type.Array(SqlTypesRowSchema, {
                      description: 'The values for the search results.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          delimiter: Type.Optional(Type.String({ default: ',' })),
          format: Type.Optional(Type.String()),
          keep_alive: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '5d' })),
          wait_for_completion_timeout: Type.Optional(TypesDurationSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql/async/status/:id',
    describeRoute({
      tags: ['sql'],
      summary: 'Get the async SQL search status',
      description:
        'Get the current status of an async SQL search or a stored synchronous SQL search.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'sql-get-async-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    expiration_time_in_millis: TypesEpochTimeUnitMillisSchema,
                    id: Type.String({ description: 'The identifier for the search.' }),
                    is_running: Type.Boolean({
                      description:
                        'If `true`, the search is still running.\nIf `false`, the search has finished.',
                    }),
                    is_partial: Type.Boolean({
                      description:
                        'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.',
                    }),
                    start_time_in_millis: TypesEpochTimeUnitMillisSchema,
                    completion_status: Type.Optional(TypesUintSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql',
    describeRoute({
      tags: ['sql'],
      summary: 'Get SQL search results',
      description:
        'Run an SQL request.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'sql-query-1',
      responses: { '200': SqlQuery200Response },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ format: Type.Optional(SqlQuerySqlFormatSchema) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          allow_partial_search_results: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
              default: false,
            }),
          ),
          catalog: Type.Optional(
            Type.String({
              description:
                'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
            }),
          ),
          columnar: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
              },
              default: false,
            }),
          ),
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
            }),
          ),
          fetch_size: Type.Optional(
            Type.Number({
              description: 'The maximum number of rows (or entries) to return in one response.',
              default: 1000,
            }),
          ),
          field_multi_value_leniency: Type.Optional(
            Type.Boolean({
              description:
                'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
              default: false,
            }),
          ),
          filter: Type.Optional(
            Type.Intersect([TypesQueryDslQueryContainerSchema], {
              default: 'none',
              description: 'The Elasticsearch query DSL for additional filtering.',
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
              },
            }),
          ),
          index_using_frozen: Type.Optional(
            Type.Boolean({
              description: 'If `true`, the search can run on frozen indices.',
              default: false,
            }),
          ),
          keep_alive: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '5d',
              description: 'The retention period for an async or saved synchronous search.',
            }),
          ),
          keep_on_completion: Type.Optional(
            Type.Boolean({
              description:
                "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
              default: false,
            }),
          ),
          page_timeout: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '45s',
              description:
                'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
            }),
          ),
          params: Type.Optional(
            Type.Array(Type.Object({}), { description: 'The values for parameters in the query.' }),
          ),
          query: Type.Optional(
            Type.String({
              description: 'The SQL query to run.',
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec',
              },
            }),
          ),
          request_timeout: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '90s',
              description: 'The timeout before the request fails.',
            }),
          ),
          runtime_mappings: Type.Optional(TypesMappingRuntimeFieldsSchema),
          time_zone: Type.Optional(
            Type.Intersect([TypesTimeZoneSchema], {
              default: 'Z',
              description: 'The ISO-8601 time zone ID for the search.',
              externalDocs: {
                url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
              },
            }),
          ),
          wait_for_completion_timeout: Type.Optional(TypesDurationSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_sql',
    describeRoute({
      tags: ['sql'],
      summary: 'Get SQL search results',
      description:
        'Run an SQL request.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'sql-query',
      responses: { '200': SqlQuery200Response },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ format: Type.Optional(SqlQuerySqlFormatSchema) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          allow_partial_search_results: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
              default: false,
            }),
          ),
          catalog: Type.Optional(
            Type.String({
              description:
                'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
            }),
          ),
          columnar: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
              },
              default: false,
            }),
          ),
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
            }),
          ),
          fetch_size: Type.Optional(
            Type.Number({
              description: 'The maximum number of rows (or entries) to return in one response.',
              default: 1000,
            }),
          ),
          field_multi_value_leniency: Type.Optional(
            Type.Boolean({
              description:
                'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
              default: false,
            }),
          ),
          filter: Type.Optional(
            Type.Intersect([TypesQueryDslQueryContainerSchema], {
              default: 'none',
              description: 'The Elasticsearch query DSL for additional filtering.',
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
              },
            }),
          ),
          index_using_frozen: Type.Optional(
            Type.Boolean({
              description: 'If `true`, the search can run on frozen indices.',
              default: false,
            }),
          ),
          keep_alive: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '5d',
              description: 'The retention period for an async or saved synchronous search.',
            }),
          ),
          keep_on_completion: Type.Optional(
            Type.Boolean({
              description:
                "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
              default: false,
            }),
          ),
          page_timeout: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '45s',
              description:
                'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
            }),
          ),
          params: Type.Optional(
            Type.Array(Type.Object({}), { description: 'The values for parameters in the query.' }),
          ),
          query: Type.Optional(
            Type.String({
              description: 'The SQL query to run.',
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec',
              },
            }),
          ),
          request_timeout: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '90s',
              description: 'The timeout before the request fails.',
            }),
          ),
          runtime_mappings: Type.Optional(TypesMappingRuntimeFieldsSchema),
          time_zone: Type.Optional(
            Type.Intersect([TypesTimeZoneSchema], {
              default: 'Z',
              description: 'The ISO-8601 time zone ID for the search.',
              externalDocs: {
                url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
              },
            }),
          ),
          wait_for_completion_timeout: Type.Optional(TypesDurationSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql/translate',
    describeRoute({
      tags: ['sql'],
      summary: 'Translate SQL into Elasticsearch queries',
      description:
        'Translate an SQL search into a search API request containing Query DSL.\nIt accepts the same request body parameters as the SQL search API, excluding `cursor`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'sql-translate-1',
      responses: { '200': SqlTranslate200Response },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          fetch_size: Type.Optional(
            Type.Number({
              description: 'The maximum number of rows (or entries) to return in one response.',
              default: 1000,
            }),
          ),
          filter: Type.Optional(
            Type.Intersect([TypesQueryDslQueryContainerSchema], {
              default: 'none',
              description: 'The Elasticsearch query DSL for additional filtering.',
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
              },
            }),
          ),
          query: Type.String({ description: 'The SQL query to run.' }),
          time_zone: Type.Optional(
            Type.Intersect([TypesTimeZoneSchema], {
              default: 'Z',
              description: 'The ISO-8601 time zone ID for the search.',
              externalDocs: {
                url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_sql/translate',
    describeRoute({
      tags: ['sql'],
      summary: 'Translate SQL into Elasticsearch queries',
      description:
        'Translate an SQL search into a search API request containing Query DSL.\nIt accepts the same request body parameters as the SQL search API, excluding `cursor`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'sql-translate',
      responses: { '200': SqlTranslate200Response },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          fetch_size: Type.Optional(
            Type.Number({
              description: 'The maximum number of rows (or entries) to return in one response.',
              default: 1000,
            }),
          ),
          filter: Type.Optional(
            Type.Intersect([TypesQueryDslQueryContainerSchema], {
              default: 'none',
              description: 'The Elasticsearch query DSL for additional filtering.',
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
              },
            }),
          ),
          query: Type.String({ description: 'The SQL query to run.' }),
          time_zone: Type.Optional(
            Type.Intersect([TypesTimeZoneSchema], {
              default: 'Z',
              description: 'The ISO-8601 time zone ID for the search.',
              externalDocs: {
                url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesQueryDslQueryContainerSchema,
  TypesTimeZoneSchema,
  TypesMappingRuntimeFieldsSchema,
  SqlQuerySqlFormatSchema,
} from '../components'

export const sqlHandler = new Hono()
  .post(
    '/_sql/close',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cursor: Schema.String.annotate({ description: 'Cursor to clear.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_sql/async/delete/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql/async/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delimiter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(','))),
          format: Schema.optionalKey(Schema.String),
          keep_alive: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('5d')),
          ),
          wait_for_completion_timeout: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql/async/status/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(SqlQuerySqlFormatSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
          }),
          catalog: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
            }),
          ),
          columnar: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
              },
            },
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
            }),
          ),
          fetch_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1000))).annotate(
            { description: 'The maximum number of rows (or entries) to return in one response.' },
          ),
          field_multi_value_leniency: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
          }),
          filter: TypesQueryDslQueryContainerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ).annotate({
            description: 'The Elasticsearch query DSL for additional filtering.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          }),
          index_using_frozen: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'If `true`, the search can run on frozen indices.' }),
          keep_alive: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('5d')),
          ).annotate({
            description: 'The retention period for an async or saved synchronous search.',
          }),
          keep_on_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
          }),
          page_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('45s')),
          ).annotate({
            description:
              'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
          }),
          params: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'The values for parameters in the query.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The SQL query to run.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec',
              },
            }),
          ),
          request_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('90s')),
          ).annotate({ description: 'The timeout before the request fails.' }),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
            }),
          ),
          time_zone: TypesTimeZoneSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('Z')),
          ).annotate({
            description: 'The ISO-8601 time zone ID for the search.',
            jsonSchemaExternalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          }),
          wait_for_completion_timeout: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_sql',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(SqlQuerySqlFormatSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
          }),
          catalog: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
            }),
          ),
          columnar: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
              },
            },
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
            }),
          ),
          fetch_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1000))).annotate(
            { description: 'The maximum number of rows (or entries) to return in one response.' },
          ),
          field_multi_value_leniency: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
          }),
          filter: TypesQueryDslQueryContainerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ).annotate({
            description: 'The Elasticsearch query DSL for additional filtering.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          }),
          index_using_frozen: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'If `true`, the search can run on frozen indices.' }),
          keep_alive: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('5d')),
          ).annotate({
            description: 'The retention period for an async or saved synchronous search.',
          }),
          keep_on_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
          }),
          page_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('45s')),
          ).annotate({
            description:
              'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
          }),
          params: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'The values for parameters in the query.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The SQL query to run.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec',
              },
            }),
          ),
          request_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('90s')),
          ).annotate({ description: 'The timeout before the request fails.' }),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
            }),
          ),
          time_zone: TypesTimeZoneSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('Z')),
          ).annotate({
            description: 'The ISO-8601 time zone ID for the search.',
            jsonSchemaExternalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          }),
          wait_for_completion_timeout: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql/translate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fetch_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1000))).annotate(
            { description: 'The maximum number of rows (or entries) to return in one response.' },
          ),
          filter: TypesQueryDslQueryContainerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ).annotate({
            description: 'The Elasticsearch query DSL for additional filtering.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          }),
          query: Schema.String.annotate({ description: 'The SQL query to run.' }),
          time_zone: TypesTimeZoneSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('Z')),
          ).annotate({
            description: 'The ISO-8601 time zone ID for the search.',
            jsonSchemaExternalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_sql/translate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fetch_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1000))).annotate(
            { description: 'The maximum number of rows (or entries) to return in one response.' },
          ),
          filter: TypesQueryDslQueryContainerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ).annotate({
            description: 'The Elasticsearch query DSL for additional filtering.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          }),
          query: Schema.String.annotate({ description: 'The SQL query to run.' }),
          time_zone: TypesTimeZoneSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('Z')),
          ).annotate({
            description: 'The ISO-8601 time zone ID for the search.',
            jsonSchemaExternalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

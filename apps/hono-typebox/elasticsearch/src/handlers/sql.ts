import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('json', Type.Object({ cursor: Type.String({ description: 'Cursor to clear.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_sql/async/delete/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql/async/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        delimiter: Type.Optional(Type.String({ default: ',' })),
        format: Type.Optional(Type.String()),
        keep_alive: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '5d' })),
        wait_for_completion_timeout: Type.Optional(TypesDurationSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql/async/status/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql',
    tbValidator('query', Type.Object({ format: Type.Optional(SqlQuerySqlFormatSchema) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_sql',
    tbValidator('query', Type.Object({ format: Type.Optional(SqlQuerySqlFormatSchema) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql/translate',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_sql/translate',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )

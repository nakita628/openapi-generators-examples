import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('json', z.object({ cursor: z.string().meta({ description: 'Cursor to clear.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_sql/async/delete/:id', sValidator('param', z.object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/_sql/async/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        delimiter: z.string().default(',').exactOptional(),
        format: z.string().exactOptional(),
        keep_alive: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('5d')
          .exactOptional(),
        wait_for_completion_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_sql/async/status/:id', sValidator('param', z.object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/_sql',
    sValidator('query', z.object({ format: SqlQuerySqlFormatSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        allow_partial_search_results: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
          })
          .exactOptional(),
        catalog: z
          .string()
          .meta({
            description:
              'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
          })
          .exactOptional(),
        columnar: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
            },
          })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
          })
          .exactOptional(),
        fetch_size: z
          .number()
          .default(1000)
          .meta({
            description: 'The maximum number of rows (or entries) to return in one response.',
          })
          .exactOptional(),
        field_multi_value_leniency: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
          })
          .exactOptional(),
        filter: TypesQueryDslQueryContainerSchema.default('none')
          .meta({
            description: 'The Elasticsearch query DSL for additional filtering.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          })
          .exactOptional(),
        index_using_frozen: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the search can run on frozen indices.' })
          .exactOptional(),
        keep_alive: TypesDurationSchema.default('5d')
          .meta({ description: 'The retention period for an async or saved synchronous search.' })
          .exactOptional(),
        keep_on_completion: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
          })
          .exactOptional(),
        page_timeout: TypesDurationSchema.default('45s')
          .meta({
            description:
              'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
          })
          .exactOptional(),
        params: z
          .array(z.object({}))
          .meta({ description: 'The values for parameters in the query.' })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description: 'The SQL query to run.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec',
            },
          })
          .exactOptional(),
        request_timeout: TypesDurationSchema.default('90s')
          .meta({ description: 'The timeout before the request fails.' })
          .exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
        }).exactOptional(),
        time_zone: TypesTimeZoneSchema.default('Z')
          .meta({
            description: 'The ISO-8601 time zone ID for the search.',
            externalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          })
          .exactOptional(),
        wait_for_completion_timeout: TypesDurationSchema.meta({
          description:
            "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_sql',
    sValidator('query', z.object({ format: SqlQuerySqlFormatSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        allow_partial_search_results: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
          })
          .exactOptional(),
        catalog: z
          .string()
          .meta({
            description:
              'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
          })
          .exactOptional(),
        columnar: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
            },
          })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
          })
          .exactOptional(),
        fetch_size: z
          .number()
          .default(1000)
          .meta({
            description: 'The maximum number of rows (or entries) to return in one response.',
          })
          .exactOptional(),
        field_multi_value_leniency: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
          })
          .exactOptional(),
        filter: TypesQueryDslQueryContainerSchema.default('none')
          .meta({
            description: 'The Elasticsearch query DSL for additional filtering.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          })
          .exactOptional(),
        index_using_frozen: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the search can run on frozen indices.' })
          .exactOptional(),
        keep_alive: TypesDurationSchema.default('5d')
          .meta({ description: 'The retention period for an async or saved synchronous search.' })
          .exactOptional(),
        keep_on_completion: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
          })
          .exactOptional(),
        page_timeout: TypesDurationSchema.default('45s')
          .meta({
            description:
              'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
          })
          .exactOptional(),
        params: z
          .array(z.object({}))
          .meta({ description: 'The values for parameters in the query.' })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description: 'The SQL query to run.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec',
            },
          })
          .exactOptional(),
        request_timeout: TypesDurationSchema.default('90s')
          .meta({ description: 'The timeout before the request fails.' })
          .exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
        }).exactOptional(),
        time_zone: TypesTimeZoneSchema.default('Z')
          .meta({
            description: 'The ISO-8601 time zone ID for the search.',
            externalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          })
          .exactOptional(),
        wait_for_completion_timeout: TypesDurationSchema.meta({
          description:
            "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql/translate',
    sValidator(
      'json',
      z.object({
        fetch_size: z
          .number()
          .default(1000)
          .meta({
            description: 'The maximum number of rows (or entries) to return in one response.',
          })
          .exactOptional(),
        filter: TypesQueryDslQueryContainerSchema.default('none')
          .meta({
            description: 'The Elasticsearch query DSL for additional filtering.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          })
          .exactOptional(),
        query: z.string().meta({ description: 'The SQL query to run.' }),
        time_zone: TypesTimeZoneSchema.default('Z')
          .meta({
            description: 'The ISO-8601 time zone ID for the search.',
            externalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_sql/translate',
    sValidator(
      'json',
      z.object({
        fetch_size: z
          .number()
          .default(1000)
          .meta({
            description: 'The maximum number of rows (or entries) to return in one response.',
          })
          .exactOptional(),
        filter: TypesQueryDslQueryContainerSchema.default('none')
          .meta({
            description: 'The Elasticsearch query DSL for additional filtering.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          })
          .exactOptional(),
        query: z.string().meta({ description: 'The SQL query to run.' }),
        time_zone: TypesTimeZoneSchema.default('Z')
          .meta({
            description: 'The ISO-8601 time zone ID for the search.',
            externalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

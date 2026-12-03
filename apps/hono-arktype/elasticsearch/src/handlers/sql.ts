import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('json', type({ cursor: type('string').describe('Cursor to clear.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_sql/async/delete/:id', sValidator('param', type({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/_sql/async/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'delimiter?': 'string',
        'format?': 'string',
        'keep_alive?': TypesDurationSchema,
        'wait_for_completion_timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_sql/async/status/:id', sValidator('param', type({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/_sql',
    sValidator('query', type({ 'format?': SqlQuerySqlFormatSchema })),
    sValidator(
      'json',
      type({
        'allow_partial_search_results?': type('boolean').describe(
          'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
        ),
        'catalog?': type('string').describe(
          'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
        ),
        'columnar?': type('boolean').describe(
          'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
        ),
        'cursor?': type('string').describe(
          'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
        ),
        'fetch_size?': type('number').describe(
          'The maximum number of rows (or entries) to return in one response.',
        ),
        'field_multi_value_leniency?': type('boolean').describe(
          'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
        ),
        'filter?': TypesQueryDslQueryContainerSchema.describe(
          'The Elasticsearch query DSL for additional filtering.',
        ),
        'index_using_frozen?': type('boolean').describe(
          'If `true`, the search can run on frozen indices.',
        ),
        'keep_alive?': TypesDurationSchema.describe(
          'The retention period for an async or saved synchronous search.',
        ),
        'keep_on_completion?': type('boolean').describe(
          "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
        ),
        'page_timeout?': TypesDurationSchema.describe(
          'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
        ),
        'params?': type(type({})).array().describe('The values for parameters in the query.'),
        'query?': type('string').describe('The SQL query to run.'),
        'request_timeout?': TypesDurationSchema.describe('The timeout before the request fails.'),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
        ),
        'time_zone?': TypesTimeZoneSchema.describe('The ISO-8601 time zone ID for the search.'),
        'wait_for_completion_timeout?': TypesDurationSchema.describe(
          "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_sql',
    sValidator('query', type({ 'format?': SqlQuerySqlFormatSchema })),
    sValidator(
      'json',
      type({
        'allow_partial_search_results?': type('boolean').describe(
          'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
        ),
        'catalog?': type('string').describe(
          'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
        ),
        'columnar?': type('boolean').describe(
          'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
        ),
        'cursor?': type('string').describe(
          'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
        ),
        'fetch_size?': type('number').describe(
          'The maximum number of rows (or entries) to return in one response.',
        ),
        'field_multi_value_leniency?': type('boolean').describe(
          'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
        ),
        'filter?': TypesQueryDslQueryContainerSchema.describe(
          'The Elasticsearch query DSL for additional filtering.',
        ),
        'index_using_frozen?': type('boolean').describe(
          'If `true`, the search can run on frozen indices.',
        ),
        'keep_alive?': TypesDurationSchema.describe(
          'The retention period for an async or saved synchronous search.',
        ),
        'keep_on_completion?': type('boolean').describe(
          "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
        ),
        'page_timeout?': TypesDurationSchema.describe(
          'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
        ),
        'params?': type(type({})).array().describe('The values for parameters in the query.'),
        'query?': type('string').describe('The SQL query to run.'),
        'request_timeout?': TypesDurationSchema.describe('The timeout before the request fails.'),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
        ),
        'time_zone?': TypesTimeZoneSchema.describe('The ISO-8601 time zone ID for the search.'),
        'wait_for_completion_timeout?': TypesDurationSchema.describe(
          "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_sql/translate',
    sValidator(
      'json',
      type({
        'fetch_size?': type('number').describe(
          'The maximum number of rows (or entries) to return in one response.',
        ),
        'filter?': TypesQueryDslQueryContainerSchema.describe(
          'The Elasticsearch query DSL for additional filtering.',
        ),
        query: type('string').describe('The SQL query to run.'),
        'time_zone?': TypesTimeZoneSchema.describe('The ISO-8601 time zone ID for the search.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_sql/translate',
    sValidator(
      'json',
      type({
        'fetch_size?': type('number').describe(
          'The maximum number of rows (or entries) to return in one response.',
        ),
        'filter?': TypesQueryDslQueryContainerSchema.describe(
          'The Elasticsearch query DSL for additional filtering.',
        ),
        query: type('string').describe('The SQL query to run.'),
        'time_zone?': TypesTimeZoneSchema.describe('The ISO-8601 time zone ID for the search.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

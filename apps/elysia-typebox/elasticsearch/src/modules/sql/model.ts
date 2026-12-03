import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalSearchTypesSourceConfigSchema,
  GlobalSearchTypesTrackHitsSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIdSchema,
  TypesSortSchema,
  TypesTimeZoneSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslFieldAndFormatSchema,
  TypesQueryDslQueryContainerSchema,
  TypesUintSchema,
  SqlTypesColumnSchema,
  SqlTypesRowSchema,
} from '../../components/schemas'

export const SqlModel = {
  sqlClearCursorBody: t.Object({ cursor: t.String({ description: 'Cursor to clear.' }) }),
  sqlClearCursorResponse200: t.Object({ succeeded: t.Boolean() }),
  sqlDeleteAsyncParams: t.Object({ id: t.String() }),
  sqlGetAsyncParams: t.Object({ id: t.String() }),
  sqlGetAsyncQuery: t.Object({
    delimiter: t.Optional(t.String({ default: ',' })),
    format: t.Optional(t.String()),
    keep_alive: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_completion_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  sqlGetAsyncResponse200: t.Object({
    id: TypesIdSchema,
    is_running: t.Boolean({
      description:
        'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
    }),
    is_partial: t.Boolean({
      description:
        'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
    }),
    columns: t.Optional(
      t.Array(SqlTypesColumnSchema, {
        description: 'Column headings for the search results. Each object is a column.',
      }),
    ),
    cursor: t.Optional(
      t.String({
        description:
          'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
      }),
    ),
    rows: t.Array(SqlTypesRowSchema, { description: 'The values for the search results.' }),
  }),
  sqlGetAsyncStatusParams: t.Object({ id: t.String() }),
  sqlGetAsyncStatusResponse200: t.Object({
    expiration_time_in_millis: TypesEpochTimeUnitMillisSchema,
    id: t.String({ description: 'The identifier for the search.' }),
    is_running: t.Boolean({
      description: 'If `true`, the search is still running.\nIf `false`, the search has finished.',
    }),
    is_partial: t.Boolean({
      description:
        'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.',
    }),
    start_time_in_millis: TypesEpochTimeUnitMillisSchema,
    completion_status: t.Optional(TypesUintSchema),
  }),
  sqlQuery1Query: t.Object({
    format: t.Optional(
      t.UnionEnum(['csv', 'json', 'tsv', 'txt', 'yaml', 'cbor', 'smile'], { default: undefined }),
    ),
  }),
  sqlQuery1Body: t.Object({
    allow_partial_search_results: t.Optional(
      t.Boolean({
        description:
          'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
        default: false,
      }),
    ),
    catalog: t.Optional(
      t.String({
        description:
          'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
      }),
    ),
    columnar: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
        },
        description:
          'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
        default: false,
      }),
    ),
    cursor: t.Optional(
      t.String({
        description:
          'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
      }),
    ),
    fetch_size: t.Optional(
      t.Number({
        description: 'The maximum number of rows (or entries) to return in one response.',
        default: 1000,
      }),
    ),
    field_multi_value_leniency: t.Optional(
      t.Boolean({
        description:
          'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
        default: false,
      }),
    ),
    filter: t.Optional(TypesQueryDslQueryContainerSchema),
    index_using_frozen: t.Optional(
      t.Boolean({
        description: 'If `true`, the search can run on frozen indices.',
        default: false,
      }),
    ),
    keep_alive: t.Optional(TypesDurationSchema),
    keep_on_completion: t.Optional(
      t.Boolean({
        description:
          "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
        default: false,
      }),
    ),
    page_timeout: t.Optional(TypesDurationSchema),
    params: t.Optional(
      t.Array(t.Object({}), { description: 'The values for parameters in the query.' }),
    ),
    query: t.Optional(
      t.String({
        externalDocs: { url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec' },
        description: 'The SQL query to run.',
      }),
    ),
    request_timeout: t.Optional(TypesDurationSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    time_zone: t.Optional(TypesTimeZoneSchema),
    wait_for_completion_timeout: t.Optional(TypesDurationSchema),
  }),
  sqlQuery1Response200: t.Object({
    columns: t.Optional(
      t.Array(SqlTypesColumnSchema, {
        description: 'Column headings for the search results. Each object is a column.',
      }),
    ),
    cursor: t.Optional(
      t.String({
        description:
          'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
      }),
    ),
    id: t.Optional(TypesIdSchema),
    is_running: t.Optional(
      t.Boolean({
        description:
          'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
      }),
    ),
    is_partial: t.Optional(
      t.Boolean({
        description:
          'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
      }),
    ),
    rows: t.Array(SqlTypesRowSchema, { description: 'The values for the search results.' }),
  }),
  sqlQueryQuery: t.Object({
    format: t.Optional(
      t.UnionEnum(['csv', 'json', 'tsv', 'txt', 'yaml', 'cbor', 'smile'], { default: undefined }),
    ),
  }),
  sqlQueryBody: t.Object({
    allow_partial_search_results: t.Optional(
      t.Boolean({
        description:
          'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
        default: false,
      }),
    ),
    catalog: t.Optional(
      t.String({
        description:
          'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
      }),
    ),
    columnar: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
        },
        description:
          'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
        default: false,
      }),
    ),
    cursor: t.Optional(
      t.String({
        description:
          'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
      }),
    ),
    fetch_size: t.Optional(
      t.Number({
        description: 'The maximum number of rows (or entries) to return in one response.',
        default: 1000,
      }),
    ),
    field_multi_value_leniency: t.Optional(
      t.Boolean({
        description:
          'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
        default: false,
      }),
    ),
    filter: t.Optional(TypesQueryDslQueryContainerSchema),
    index_using_frozen: t.Optional(
      t.Boolean({
        description: 'If `true`, the search can run on frozen indices.',
        default: false,
      }),
    ),
    keep_alive: t.Optional(TypesDurationSchema),
    keep_on_completion: t.Optional(
      t.Boolean({
        description:
          "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
        default: false,
      }),
    ),
    page_timeout: t.Optional(TypesDurationSchema),
    params: t.Optional(
      t.Array(t.Object({}), { description: 'The values for parameters in the query.' }),
    ),
    query: t.Optional(
      t.String({
        externalDocs: { url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec' },
        description: 'The SQL query to run.',
      }),
    ),
    request_timeout: t.Optional(TypesDurationSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    time_zone: t.Optional(TypesTimeZoneSchema),
    wait_for_completion_timeout: t.Optional(TypesDurationSchema),
  }),
  sqlQueryResponse200: t.Object({
    columns: t.Optional(
      t.Array(SqlTypesColumnSchema, {
        description: 'Column headings for the search results. Each object is a column.',
      }),
    ),
    cursor: t.Optional(
      t.String({
        description:
          'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
      }),
    ),
    id: t.Optional(TypesIdSchema),
    is_running: t.Optional(
      t.Boolean({
        description:
          'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
      }),
    ),
    is_partial: t.Optional(
      t.Boolean({
        description:
          'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
      }),
    ),
    rows: t.Array(SqlTypesRowSchema, { description: 'The values for the search results.' }),
  }),
  sqlTranslate1Body: t.Object({
    fetch_size: t.Optional(
      t.Number({
        description: 'The maximum number of rows (or entries) to return in one response.',
        default: 1000,
      }),
    ),
    filter: t.Optional(TypesQueryDslQueryContainerSchema),
    query: t.String({ description: 'The SQL query to run.' }),
    time_zone: t.Optional(TypesTimeZoneSchema),
  }),
  sqlTranslate1Response200: t.Object({
    aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregationContainerSchema)),
    size: t.Optional(t.Number()),
    _source: t.Optional(GlobalSearchTypesSourceConfigSchema),
    fields: t.Optional(t.Array(TypesQueryDslFieldAndFormatSchema)),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    sort: t.Optional(TypesSortSchema),
    track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
  }),
  sqlTranslateBody: t.Object({
    fetch_size: t.Optional(
      t.Number({
        description: 'The maximum number of rows (or entries) to return in one response.',
        default: 1000,
      }),
    ),
    filter: t.Optional(TypesQueryDslQueryContainerSchema),
    query: t.String({ description: 'The SQL query to run.' }),
    time_zone: t.Optional(TypesTimeZoneSchema),
  }),
  sqlTranslateResponse200: t.Object({
    aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregationContainerSchema)),
    size: t.Optional(t.Number()),
    _source: t.Optional(GlobalSearchTypesSourceConfigSchema),
    fields: t.Optional(t.Array(TypesQueryDslFieldAndFormatSchema)),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    sort: t.Optional(TypesSortSchema),
    track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
  }),
} as const

export type SqlModel = { [k in keyof typeof SqlModel]: UnwrapSchema<(typeof SqlModel)[k]> }

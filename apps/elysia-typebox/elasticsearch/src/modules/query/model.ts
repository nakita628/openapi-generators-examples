import { t, type UnwrapSchema } from 'elysia'
import {
  TypesDurationSchema,
  TypesNameSchema,
  TypesNodeIdSchema,
  TypesQueryDslQueryContainerSchema,
  EsqlTypesDatasetMappingSchema,
  EsqlTypesESQLDataSourceSchema,
  EsqlTypesESQLDatasetSchema,
  EsqlTypesESQLParamsSchema,
  EsqlTypesESQLViewSchema,
  EsqlTypesEsqlQuerySettingsSchema,
  EsqlTypesTableValuesContainerSchema,
  EsqlListQueriesBodySchema,
} from '../../components/schemas'

export const QueryModel = {
  esqlAsyncQueryQuery: t.Object({
    allow_partial_results: t.Optional(t.Boolean({ default: true })),
    delimiter: t.Optional(t.String({ default: ',' })),
    drop_null_columns: t.Optional(t.Boolean({ default: false })),
    format: t.Optional(
      t.UnionEnum(['csv', 'json', 'tsv', 'txt', 'yaml', 'cbor', 'smile', 'arrow'], {
        default: undefined,
      }),
    ),
  }),
  esqlAsyncQueryBody: t.Object({
    columnar: t.Optional(
      t.Boolean({
        description:
          'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
      }),
    ),
    filter: t.Optional(TypesQueryDslQueryContainerSchema),
    time_zone: t.Optional(t.String({ description: 'Sets the default timezone of the query.' })),
    locale: t.Optional(
      t.String({
        description:
          'Returns results (especially dates) formatted per the conventions of the locale.',
      }),
    ),
    params: t.Optional(EsqlTypesESQLParamsSchema),
    profile: t.Optional(
      t.Boolean({
        description:
          'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
      }),
    ),
    query: t.String({
      description:
        'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
    }),
    tables: t.Optional(
      t.Record(t.String(), t.Record(t.String(), EsqlTypesTableValuesContainerSchema), {
        description:
          'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
      }),
    ),
    include_ccs_metadata: t.Optional(
      t.Boolean({
        description:
          'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
        default: false,
      }),
    ),
    include_execution_metadata: t.Optional(
      t.Boolean({
        description:
          'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
        default: false,
      }),
    ),
    wait_for_completion_timeout: t.Optional(TypesDurationSchema),
    keep_alive: t.Optional(TypesDurationSchema),
    keep_on_completion: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the query and its results are stored in the cluster.\nIf false, the query and its results are stored in the cluster only if the request does not complete during the period set by the `wait_for_completion_timeout` parameter.',
        default: false,
      }),
    ),
    settings: t.Optional(EsqlTypesEsqlQuerySettingsSchema),
  }),
  esqlAsyncQueryGetParams: t.Object({ id: t.String() }),
  esqlAsyncQueryGetQuery: t.Object({
    drop_null_columns: t.Optional(t.Boolean({ default: false })),
    format: t.Optional(
      t.UnionEnum(['csv', 'json', 'tsv', 'txt', 'yaml', 'cbor', 'smile', 'arrow'], {
        default: undefined,
      }),
    ),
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
  esqlAsyncQueryDeleteParams: t.Object({ id: t.String() }),
  esqlAsyncQueryStopParams: t.Object({ id: t.String() }),
  esqlAsyncQueryStopQuery: t.Object({
    drop_null_columns: t.Optional(t.Boolean({ default: false })),
  }),
  esqlGetDataSource1Params: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  esqlGetDataSource1Query: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  esqlGetDataSource1Response200: t.Object({
    data_sources: t.Array(EsqlTypesESQLDataSourceSchema, {
      description:
        "The matching data sources.\nCredential values in each data source's settings are redacted as `::es_redacted::` in the response.",
    }),
  }),
  esqlPutDataSourceParams: t.Object({ name: t.String() }),
  esqlPutDataSourceQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  esqlPutDataSourceBody: t.Object({
    type: t.String({
      description:
        'The data source type. Currently, `s3` is supported.\nThe value must be lowercase and contain no whitespace.',
    }),
    description: t.Optional(
      t.String({ description: 'A free-text description of the data source.' }),
    ),
    settings: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Type-specific connection and authentication settings.\nFor `s3`, connection settings include `region` and `endpoint`. Authentication settings\ninclude `auth` and the credentials required by the selected authentication method.',
      }),
    ),
  }),
  esqlDeleteDataSourceParams: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  esqlDeleteDataSourceQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  esqlGetDataset1Params: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  esqlGetDataset1Query: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  esqlGetDataset1Response200: t.Object({
    datasets: t.Array(EsqlTypesESQLDatasetSchema, { description: 'The matching datasets.' }),
  }),
  esqlPutDatasetParams: t.Object({ name: t.String() }),
  esqlPutDatasetQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  esqlPutDatasetBody: t.Object({
    data_source: TypesNameSchema,
    resource: t.String({
      description:
        'The URI that identifies the data to read, resolved against the referenced data source.\nIt can include glob patterns. For example, a recursive pattern can match\nall Parquet files under the `s3://logs-bucket/access` prefix.',
    }),
    description: t.Optional(t.String({ description: 'A free-text description of the dataset.' })),
    mappings: t.Optional(EsqlTypesDatasetMappingSchema),
    settings: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Format and parsing-specific settings that configure how the resource is read.\nCommon keys include `format`, which explicitly selects a registered format, and\n`partition_detection`, which accepts `auto`, `hive`, `template`, or `none`. Additional\nkeys depend on the format reader. Compression can be inferred from the resource URI.',
      }),
    ),
  }),
  esqlDeleteDatasetParams: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  esqlDeleteDatasetQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  esqlGetView1Params: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  esqlGetView1Response200: t.Object({ views: t.Array(EsqlTypesESQLViewSchema) }),
  esqlPutViewParams: t.Object({ name: t.String() }),
  esqlPutViewQuery: t.Object({ validate: t.Optional(t.Boolean({ default: false })) }),
  esqlPutViewBody: t.Object({
    query: t.String({
      description:
        'The ES|QL query string that defines the view. A query that cannot be parsed is rejected.',
    }),
    description: t.Optional(t.String({ description: 'A free-text description of the view.' })),
  }),
  esqlDeleteViewParams: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  esqlGetDataSourceQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  esqlGetDataSourceResponse200: t.Object({
    data_sources: t.Array(EsqlTypesESQLDataSourceSchema, {
      description:
        "The matching data sources.\nCredential values in each data source's settings are redacted as `::es_redacted::` in the response.",
    }),
  }),
  esqlGetDatasetQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  esqlGetDatasetResponse200: t.Object({
    datasets: t.Array(EsqlTypesESQLDatasetSchema, { description: 'The matching datasets.' }),
  }),
  esqlGetQueryParams: t.Object({ id: t.String() }),
  esqlGetQueryResponse200: t.Object({
    id: t.Number(),
    node: TypesNodeIdSchema,
    start_time_millis: t.Number(),
    running_time_nanos: t.Number(),
    query: t.String(),
    coordinating_node: TypesNodeIdSchema,
    data_nodes: t.Array(TypesNodeIdSchema),
  }),
  esqlGetViewResponse200: t.Object({ views: t.Array(EsqlTypesESQLViewSchema) }),
  esqlListQueriesResponse200: t.Object({
    queries: t.Record(t.String(), EsqlListQueriesBodySchema),
  }),
  esqlQueryQuery: t.Object({
    format: t.Optional(
      t.UnionEnum(['csv', 'json', 'tsv', 'txt', 'yaml', 'cbor', 'smile', 'arrow'], {
        default: undefined,
      }),
    ),
    delimiter: t.Optional(t.String({ default: ',' })),
    drop_null_columns: t.Optional(t.Boolean({ default: false })),
    allow_partial_results: t.Optional(t.Boolean({ default: true })),
  }),
  esqlQueryBody: t.Object({
    columnar: t.Optional(
      t.Boolean({
        description:
          'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
      }),
    ),
    filter: t.Optional(TypesQueryDslQueryContainerSchema),
    time_zone: t.Optional(t.String({ description: 'Sets the default timezone of the query.' })),
    locale: t.Optional(
      t.String({
        description:
          'Returns results (especially dates) formatted per the conventions of the locale.',
      }),
    ),
    params: t.Optional(EsqlTypesESQLParamsSchema),
    profile: t.Optional(
      t.Boolean({
        description:
          'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
      }),
    ),
    query: t.String({
      description:
        'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
    }),
    tables: t.Optional(
      t.Record(t.String(), t.Record(t.String(), EsqlTypesTableValuesContainerSchema), {
        description:
          'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
      }),
    ),
    include_ccs_metadata: t.Optional(
      t.Boolean({
        description:
          'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
        default: false,
      }),
    ),
    include_execution_metadata: t.Optional(
      t.Boolean({
        description:
          'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
        default: false,
      }),
    ),
    settings: t.Optional(EsqlTypesEsqlQuerySettingsSchema),
  }),
} as const

export type QueryModel = { [k in keyof typeof QueryModel]: UnwrapSchema<(typeof QueryModel)[k]> }

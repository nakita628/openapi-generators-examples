import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesNodeIdSchema,
  TypesQueryDslQueryContainerSchema,
  TypesNameSchema,
  EsqlTypesEsqlFormatSchema,
  EsqlTypesESQLParamsSchema,
  EsqlTypesTableValuesContainerSchema,
  EsqlTypesEsqlQuerySettingsSchema,
  EsqlTypesAsyncEsqlResultSchema,
  EsqlTypesEsqlResultSchema,
  EsqlTypesDatasetMappingSchema,
  EsqlListQueriesBodySchema,
  EsqlGetDataSource200Response,
  EsqlGetDataset200Response,
  EsqlGetView200Response,
} from '../components'

export const queryHandler = new Hono()
  .post(
    '/_query/async',
    describeRoute({
      tags: ['esql'],
      summary: 'Run an async ES|QL query',
      description:
        'Asynchronously run an ES|QL (Elasticsearch query language) query, monitor its progress, and retrieve results when they become available.\n\nThe API accepts the same parameters and request body as the synchronous query API, along with additional async related properties.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      externalDocs: {
        description: 'More about ES|QL reference',
        url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/esql',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/esql-async-query-api.html',
      },
      operationId: 'esql-async-query',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(EsqlTypesAsyncEsqlResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        allow_partial_results: z.stringbool().default(true).exactOptional(),
        delimiter: z.string().default(',').exactOptional(),
        drop_null_columns: z.stringbool().default(false).exactOptional(),
        format: EsqlTypesEsqlFormatSchema.exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        columnar: z
          .boolean()
          .meta({
            description:
              'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
          })
          .exactOptional(),
        filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Specify a Query DSL query in the filter parameter to filter the set of documents that an ES|QL query runs on.',
        }).exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'Sets the default timezone of the query.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              'Returns results (especially dates) formatted per the conventions of the locale.',
          })
          .exactOptional(),
        params: EsqlTypesESQLParamsSchema.meta({
          description:
            'To avoid any attempts of hacking or code injection, extract the values in a separate list of parameters. Use question mark placeholders (?) in the query string for each of the parameters.',
        }).exactOptional(),
        profile: z
          .boolean()
          .meta({
            description:
              'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
          }),
        tables: z
          .record(z.string(), z.record(z.string(), EsqlTypesTableValuesContainerSchema))
          .meta({
            description:
              'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
          })
          .exactOptional(),
        include_ccs_metadata: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
          })
          .exactOptional(),
        include_execution_metadata: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
          })
          .exactOptional(),
        wait_for_completion_timeout: TypesDurationSchema.default('1s')
          .meta({
            description:
              'The period to wait for the request to finish.\nBy default, the request waits for 1 second for the query results.\nIf the query completes during this period, results are returned\nOtherwise, a query ID is returned that can later be used to retrieve the results.',
          })
          .exactOptional(),
        keep_alive: TypesDurationSchema.default('5d')
          .meta({
            description:
              'The period for which the query and its results are stored in the cluster.\nThe default period is five days.\nWhen this period expires, the query and its results are deleted, even if the query is still ongoing.\nIf the `keep_on_completion` parameter is false, Elasticsearch only stores async queries that do not complete within the period set by the `wait_for_completion_timeout` parameter, regardless of this value.',
          })
          .exactOptional(),
        keep_on_completion: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Indicates whether the query and its results are stored in the cluster.\nIf false, the query and its results are stored in the cluster only if the request does not complete during the period set by the `wait_for_completion_timeout` parameter.',
          })
          .exactOptional(),
        settings: EsqlTypesEsqlQuerySettingsSchema.meta({
          description:
            'Per-query settings, the request-body equivalent of the in-query `SET` command.\nFor example, `time_zone` can be supplied here instead of as a top-level field.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/async/:id',
    describeRoute({
      tags: ['esql'],
      summary: 'Get async ES|QL query results',
      description:
        'Get the current status and available results or stored results for an ES|QL asynchronous query.\nIf the Elasticsearch security features are enabled, only the user who first submitted the ES|QL query can retrieve the results using this API.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      externalDocs: {
        description: 'More about ES|QL reference',
        url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/esql',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/esql-async-query-get-api.html',
      },
      operationId: 'esql-async-query-get',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(EsqlTypesAsyncEsqlResultSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        drop_null_columns: z.stringbool().default(false).exactOptional(),
        format: EsqlTypesEsqlFormatSchema.exactOptional(),
        keep_alive: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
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
  .delete(
    '/_query/async/:id',
    describeRoute({
      tags: ['esql'],
      summary: 'Delete an async ES|QL query',
      description:
        'If the query is still running, it is cancelled.\nOtherwise, the stored results are deleted.\n\nIf the Elasticsearch security features are enabled, only the following users can use this API to delete a query:\n\n* The authenticated user that submitted the original query request\n* Users with the `cancel_task` cluster privilege\n\n## Required authorization\n\n* Cluster privileges: `cancel_task`\n',
      externalDocs: {
        description: 'More about ES|QL reference',
        url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/esql',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/esql-async-query-delete-api.html',
      },
      operationId: 'esql-async-query-delete',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_query/async/:id/stop',
    describeRoute({
      tags: ['esql'],
      summary: 'Stop async ES|QL query',
      description:
        'This API interrupts the query execution and returns the results so far.\nIf the Elasticsearch security features are enabled, only the user who first submitted the ES|QL query can stop it.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      externalDocs: {
        description: 'More about ES|QL reference',
        url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/esql',
      },
      operationId: 'esql-async-query-stop',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(EsqlTypesAsyncEsqlResultSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
      'query',
      z.object({ drop_null_columns: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/data_source/:name',
    describeRoute({
      tags: ['esql'],
      summary: 'Get ES|QL data sources',
      description:
        'Returns one or more data sources used in ES|QL data federation.\nA concrete-name miss returns `404`; a wildcard pattern or list-all request with no match\nreturns `200` with an empty array.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'ES|QL Data Federation',
        url: 'https://www.elastic.co/docs/reference/query-languages/esql/esql-data-federation',
      },
      operationId: 'esql-get-data-source-1',
      responses: { '200': EsqlGetDataSource200Response },
    }),
    validator(
      'param',
      z.object({
        name: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query/data_source/:name',
    describeRoute({
      tags: ['esql'],
      summary: 'Create or update an ES|QL data source',
      description:
        'Creates or replaces a named, type-specific data source configuration for ES|QL data federation.\nDatasets reference data source configurations to access external data. Names must be lowercase\nand follow index or alias naming rules.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'ES|QL Data Federation',
        url: 'https://www.elastic.co/docs/reference/query-languages/esql/esql-data-federation',
      },
      operationId: 'esql-put-data-source',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                PutDataSourceResponseExample1: {
                  summary: 'Data source created',
                  description: 'The data source configuration was stored successfully.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: TypesNameSchema })),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        type: z
          .string()
          .meta({
            description:
              'The data source type. Currently, `s3` is supported.\nThe value must be lowercase and contain no whitespace.',
          }),
        description: z
          .string()
          .meta({ description: 'A free-text description of the data source.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Type-specific connection and authentication settings.\nFor `s3`, connection settings include `region` and `endpoint`. Authentication settings\ninclude `auth` and the credentials required by the selected authentication method.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query/data_source/:name',
    describeRoute({
      tags: ['esql'],
      summary: 'Delete ES|QL data sources',
      description:
        'Deletes one or more data sources used in ES|QL data federation.\nFails with `409` if any dataset references one of the named data sources;\ndelete the dependent datasets first.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'ES|QL Data Federation',
        url: 'https://www.elastic.co/docs/reference/query-languages/esql/esql-data-federation',
      },
      operationId: 'esql-delete-data-source',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                DeleteDataSourceResponseExample1: {
                  summary: 'Data source deleted',
                  description: 'The data source configuration was deleted successfully.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        name: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/dataset/:name',
    describeRoute({
      tags: ['esql'],
      summary: 'Get ES|QL datasets',
      description:
        'Returns one or more datasets used in ES|QL data federation.\nA concrete-name miss returns `404`; a wildcard pattern or list-all request with no match\nreturns `200` with an empty array.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      externalDocs: {
        description: 'ES|QL Data Federation',
        url: 'https://www.elastic.co/docs/reference/query-languages/esql/esql-data-federation',
      },
      operationId: 'esql-get-dataset-1',
      responses: { '200': EsqlGetDataset200Response },
    }),
    validator(
      'param',
      z.object({
        name: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query/dataset/:name',
    describeRoute({
      tags: ['esql'],
      summary: 'Create or update an ES|QL dataset',
      description:
        'Creates or replaces a dataset that references a data source in ES|QL data federation.\nDataset names participate in the index namespace and must follow index or alias naming rules.\nReturns `404` if the referenced data source does not exist.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      externalDocs: {
        description: 'ES|QL Data Federation',
        url: 'https://www.elastic.co/docs/reference/query-languages/esql/esql-data-federation',
      },
      operationId: 'esql-put-dataset',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                PutDatasetResponseExample1: {
                  summary: 'Dataset created',
                  description: 'The dataset definition was stored successfully.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: TypesNameSchema })),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        data_source: TypesNameSchema.meta({
          description:
            'The name of the referenced data source. The data source must already exist.',
        }),
        resource: z
          .string()
          .meta({
            description:
              'The URI that identifies the data to read, resolved against the referenced data source.\nIt can include glob patterns. For example, a recursive pattern can match\nall Parquet files under the `s3://logs-bucket/access` prefix.',
          }),
        description: z
          .string()
          .meta({ description: 'A free-text description of the dataset.' })
          .exactOptional(),
        mappings: EsqlTypesDatasetMappingSchema.meta({
          description: 'User-declared mapping on the dataset definition',
        }).exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Format and parsing-specific settings that configure how the resource is read.\nCommon keys include `format`, which explicitly selects a registered format, and\n`partition_detection`, which accepts `auto`, `hive`, `template`, or `none`. Additional\nkeys depend on the format reader. Compression can be inferred from the resource URI.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query/dataset/:name',
    describeRoute({
      tags: ['esql'],
      summary: 'Delete ES|QL datasets',
      description:
        'Deletes one or more datasets used in ES|QL data federation.\nIf any specified dataset does not exist, the request fails and no datasets are deleted.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      externalDocs: {
        description: 'ES|QL Data Federation',
        url: 'https://www.elastic.co/docs/reference/query-languages/esql/esql-data-federation',
      },
      operationId: 'esql-delete-dataset',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                DeleteDatasetResponseExample1: {
                  summary: 'Dataset deleted',
                  description: 'The dataset definition was deleted successfully.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        name: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/view/:name',
    describeRoute({
      tags: ['esql'],
      summary: 'Get an ES|QL view',
      description:
        'Returns one or more stored views. A reserved view includes `reserved` set to `true`.\n\n## Required authorization\n\n* Index privileges: `read_view_metadata`\n',
      externalDocs: {
        description: 'Define reusable queries with ES|QL views',
        url: 'https://www.elastic.co/docs/reference/query-languages/esql/esql-views',
      },
      operationId: 'esql-get-view-1',
      responses: { '200': EsqlGetView200Response },
    }),
    validator(
      'param',
      z.object({
        name: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query/view/:name',
    describeRoute({
      tags: ['esql'],
      summary: 'Create or update an ES|QL view',
      description:
        'Stores an ES|QL query that runs whenever the view is referenced.\nA query that cannot be parsed is rejected. Replacing a reserved view fails.\n\n## Required authorization\n\n* Index privileges: `create_view`\n',
      externalDocs: {
        description: 'Define reusable queries with ES|QL views',
        url: 'https://www.elastic.co/docs/reference/query-languages/esql/esql-views',
      },
      operationId: 'esql-put-view',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                PutViewResponseExample1: {
                  summary: 'View created',
                  description: 'The view definition was stored successfully.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: TypesIdSchema })),
    validator('query', z.object({ validate: z.stringbool().default(false).exactOptional() })),
    validator(
      'json',
      z.object({
        query: z
          .string()
          .meta({
            description:
              'The ES|QL query string that defines the view. A query that cannot be parsed is rejected.',
          }),
        description: z
          .string()
          .meta({ description: 'A free-text description of the view.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query/view/:name',
    describeRoute({
      tags: ['esql'],
      summary: 'Delete an ES|QL view',
      description:
        'Deletes a stored ES|QL view. Deleting a reserved view fails.\n\n## Required authorization\n\n* Index privileges: `delete_view`\n',
      externalDocs: {
        description: 'Define reusable queries with ES|QL views',
        url: 'https://www.elastic.co/docs/reference/query-languages/esql/esql-views',
      },
      operationId: 'esql-delete-view',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                DeleteViewResponseExample1: {
                  summary: 'View deleted',
                  description: 'The view definition was deleted successfully.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        name: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/data_source',
    describeRoute({
      tags: ['esql'],
      summary: 'Get ES|QL data sources',
      description:
        'Returns one or more data sources used in ES|QL data federation.\nA concrete-name miss returns `404`; a wildcard pattern or list-all request with no match\nreturns `200` with an empty array.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'ES|QL Data Federation',
        url: 'https://www.elastic.co/docs/reference/query-languages/esql/esql-data-federation',
      },
      operationId: 'esql-get-data-source',
      responses: { '200': EsqlGetDataSource200Response },
    }),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/dataset',
    describeRoute({
      tags: ['esql'],
      summary: 'Get ES|QL datasets',
      description:
        'Returns one or more datasets used in ES|QL data federation.\nA concrete-name miss returns `404`; a wildcard pattern or list-all request with no match\nreturns `200` with an empty array.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      externalDocs: {
        description: 'ES|QL Data Federation',
        url: 'https://www.elastic.co/docs/reference/query-languages/esql/esql-data-federation',
      },
      operationId: 'esql-get-dataset',
      responses: { '200': EsqlGetDataset200Response },
    }),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/queries/:id',
    describeRoute({
      tags: ['esql'],
      summary: 'Get a specific running ES|QL query information',
      description:
        'Returns an object extended information about a running ES|QL query.\n\n## Required authorization\n\n* Cluster privileges: `monitor_esql`\n',
      operationId: 'esql-get-query',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.number(),
                  node: TypesNodeIdSchema,
                  start_time_millis: z.number(),
                  running_time_nanos: z.number(),
                  query: z.string(),
                  coordinating_node: TypesNodeIdSchema,
                  data_nodes: z.array(TypesNodeIdSchema),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/view',
    describeRoute({
      tags: ['esql'],
      summary: 'Get an ES|QL view',
      description:
        'Returns one or more stored views. A reserved view includes `reserved` set to `true`.\n\n## Required authorization\n\n* Index privileges: `read_view_metadata`\n',
      externalDocs: {
        description: 'Define reusable queries with ES|QL views',
        url: 'https://www.elastic.co/docs/reference/query-languages/esql/esql-views',
      },
      operationId: 'esql-get-view',
      responses: { '200': EsqlGetView200Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/queries',
    describeRoute({
      tags: ['esql'],
      summary: 'Get running ES|QL queries information',
      description:
        'Returns an object containing IDs and other information about the running ES|QL queries.\n\n## Required authorization\n\n* Cluster privileges: `monitor_esql`\n',
      operationId: 'esql-list-queries',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ queries: z.record(z.string(), EsqlListQueriesBodySchema) }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_query',
    describeRoute({
      tags: ['esql'],
      summary: 'Run an ES|QL query',
      description:
        'Get search results for an ES|QL (Elasticsearch query language) query.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      externalDocs: {
        description: 'More about ES|QL reference',
        url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/esql',
      },
      operationId: 'esql-query',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(EsqlTypesEsqlResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        format: EsqlTypesEsqlFormatSchema.exactOptional(),
        delimiter: z.string().default(',').exactOptional(),
        drop_null_columns: z.stringbool().default(false).exactOptional(),
        allow_partial_results: z.stringbool().default(true).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        columnar: z
          .boolean()
          .meta({
            description:
              'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
          })
          .exactOptional(),
        filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Specify a Query DSL query in the filter parameter to filter the set of documents that an ES|QL query runs on.',
        }).exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'Sets the default timezone of the query.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              'Returns results (especially dates) formatted per the conventions of the locale.',
          })
          .exactOptional(),
        params: EsqlTypesESQLParamsSchema.meta({
          description:
            'To avoid any attempts of hacking or code injection, extract the values in a separate list of parameters. Use question mark placeholders (?) in the query string for each of the parameters.',
        }).exactOptional(),
        profile: z
          .boolean()
          .meta({
            description:
              'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
          }),
        tables: z
          .record(z.string(), z.record(z.string(), EsqlTypesTableValuesContainerSchema))
          .meta({
            description:
              'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
          })
          .exactOptional(),
        include_ccs_metadata: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
          })
          .exactOptional(),
        include_execution_metadata: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
          })
          .exactOptional(),
        settings: EsqlTypesEsqlQuerySettingsSchema.meta({
          description:
            'Per-query settings, the request-body equivalent of the in-query `SET` command.\nFor example, `time_zone` can be supplied here instead of as a top-level field.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

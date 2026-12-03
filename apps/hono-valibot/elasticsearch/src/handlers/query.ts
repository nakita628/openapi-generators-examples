import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesQueryDslQueryContainerSchema,
  TypesNameSchema,
  EsqlTypesEsqlFormatSchema,
  EsqlTypesESQLParamsSchema,
  EsqlTypesTableValuesContainerSchema,
  EsqlTypesEsqlQuerySettingsSchema,
  EsqlTypesDatasetMappingSchema,
} from '../components'

export const queryHandler = new Hono()
  .post(
    '/_query/async',
    sValidator(
      'query',
      v.object({
        allow_partial_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        delimiter: v.optional(v.string(), ','),
        drop_null_columns: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        format: v.optional(EsqlTypesEsqlFormatSchema),
      }),
    ),
    sValidator(
      'json',
      v.object({
        columnar: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Specify a Query DSL query in the filter parameter to filter the set of documents that an ES|QL query runs on.',
            ),
          ),
        ),
        time_zone: v.optional(
          v.pipe(v.string(), v.description('Sets the default timezone of the query.')),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Returns results (especially dates) formatted per the conventions of the locale.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            EsqlTypesESQLParamsSchema,
            v.description(
              'To avoid any attempts of hacking or code injection, extract the values in a separate list of parameters. Use question mark placeholders (?) in the query string for each of the parameters.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
            ),
          ),
        ),
        query: v.pipe(
          v.string(),
          v.description(
            'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
          ),
        ),
        tables: v.optional(
          v.pipe(
            v.record(v.string(), v.record(v.string(), EsqlTypesTableValuesContainerSchema)),
            v.description(
              'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
            ),
          ),
        ),
        include_ccs_metadata: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
          ),
        ),
        include_execution_metadata: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
          ),
        ),
        wait_for_completion_timeout: v.pipe(
          v.optional(TypesDurationSchema, '1s'),
          v.description(
            'The period to wait for the request to finish.\nBy default, the request waits for 1 second for the query results.\nIf the query completes during this period, results are returned\nOtherwise, a query ID is returned that can later be used to retrieve the results.',
          ),
        ),
        keep_alive: v.pipe(
          v.optional(TypesDurationSchema, '5d'),
          v.description(
            'The period for which the query and its results are stored in the cluster.\nThe default period is five days.\nWhen this period expires, the query and its results are deleted, even if the query is still ongoing.\nIf the `keep_on_completion` parameter is false, Elasticsearch only stores async queries that do not complete within the period set by the `wait_for_completion_timeout` parameter, regardless of this value.',
          ),
        ),
        keep_on_completion: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates whether the query and its results are stored in the cluster.\nIf false, the query and its results are stored in the cluster only if the request does not complete during the period set by the `wait_for_completion_timeout` parameter.',
          ),
        ),
        settings: v.optional(
          v.pipe(
            EsqlTypesEsqlQuerySettingsSchema,
            v.description(
              'Per-query settings, the request-body equivalent of the in-query `SET` command.\nFor example, `time_zone` can be supplied here instead of as a top-level field.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/async/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        drop_null_columns: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        format: v.optional(EsqlTypesEsqlFormatSchema),
        keep_alive: v.optional(TypesDurationSchema),
        wait_for_completion_timeout: v.optional(TypesDurationSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_query/async/:id', sValidator('param', v.object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/_query/async/:id/stop',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        drop_null_columns: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/data_source/:name',
    sValidator(
      'param',
      v.object({
        name: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query/data_source/:name',
    sValidator('param', v.object({ name: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        type: v.pipe(
          v.string(),
          v.description(
            'The data source type. Currently, `s3` is supported.\nThe value must be lowercase and contain no whitespace.',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A free-text description of the data source.')),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Type-specific connection and authentication settings.\nFor `s3`, connection settings include `region` and `endpoint`. Authentication settings\ninclude `auth` and the credentials required by the selected authentication method.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query/data_source/:name',
    sValidator(
      'param',
      v.object({
        name: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/dataset/:name',
    sValidator(
      'param',
      v.object({
        name: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query/dataset/:name',
    sValidator('param', v.object({ name: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        data_source: v.pipe(
          TypesNameSchema,
          v.description(
            'The name of the referenced data source. The data source must already exist.',
          ),
        ),
        resource: v.pipe(
          v.string(),
          v.description(
            'The URI that identifies the data to read, resolved against the referenced data source.\nIt can include glob patterns. For example, a recursive pattern can match\nall Parquet files under the `s3://logs-bucket/access` prefix.',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A free-text description of the dataset.')),
        ),
        mappings: v.optional(
          v.pipe(
            EsqlTypesDatasetMappingSchema,
            v.description('User-declared mapping on the dataset definition'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Format and parsing-specific settings that configure how the resource is read.\nCommon keys include `format`, which explicitly selects a registered format, and\n`partition_detection`, which accepts `auto`, `hive`, `template`, or `none`. Additional\nkeys depend on the format reader. Compression can be inferred from the resource URI.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query/dataset/:name',
    sValidator(
      'param',
      v.object({
        name: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/view/:name',
    sValidator(
      'param',
      v.object({
        name: v.union([
          TypesIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query/view/:name',
    sValidator('param', v.object({ name: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        validate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        query: v.pipe(
          v.string(),
          v.description(
            'The ES|QL query string that defines the view. A query that cannot be parsed is rejected.',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A free-text description of the view.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query/view/:name',
    sValidator(
      'param',
      v.object({
        name: v.union([
          TypesIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/data_source',
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/dataset',
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_query/queries/:id', sValidator('param', v.object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/_query/view', (c) => { throw new Error('Not implemented') })
  .get('/_query/queries', (c) => { throw new Error('Not implemented') })
  .post(
    '/_query',
    sValidator(
      'query',
      v.object({
        format: v.optional(EsqlTypesEsqlFormatSchema),
        delimiter: v.optional(v.string(), ','),
        drop_null_columns: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        allow_partial_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        columnar: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Specify a Query DSL query in the filter parameter to filter the set of documents that an ES|QL query runs on.',
            ),
          ),
        ),
        time_zone: v.optional(
          v.pipe(v.string(), v.description('Sets the default timezone of the query.')),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Returns results (especially dates) formatted per the conventions of the locale.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            EsqlTypesESQLParamsSchema,
            v.description(
              'To avoid any attempts of hacking or code injection, extract the values in a separate list of parameters. Use question mark placeholders (?) in the query string for each of the parameters.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
            ),
          ),
        ),
        query: v.pipe(
          v.string(),
          v.description(
            'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
          ),
        ),
        tables: v.optional(
          v.pipe(
            v.record(v.string(), v.record(v.string(), EsqlTypesTableValuesContainerSchema)),
            v.description(
              'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
            ),
          ),
        ),
        include_ccs_metadata: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
          ),
        ),
        include_execution_metadata: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
          ),
        ),
        settings: v.optional(
          v.pipe(
            EsqlTypesEsqlQuerySettingsSchema,
            v.description(
              'Per-query settings, the request-body equivalent of the in-query `SET` command.\nFor example, `time_zone` can be supplied here instead of as a top-level field.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

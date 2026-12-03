import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'allow_partial_results?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'delimiter?': 'string',
        'drop_null_columns?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'format?': EsqlTypesEsqlFormatSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        'columnar?': type('boolean').describe(
          'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
        ),
        'filter?': TypesQueryDslQueryContainerSchema.describe(
          'Specify a Query DSL query in the filter parameter to filter the set of documents that an ES|QL query runs on.',
        ),
        'time_zone?': type('string').describe('Sets the default timezone of the query.'),
        'locale?': type('string').describe(
          'Returns results (especially dates) formatted per the conventions of the locale.',
        ),
        'params?': EsqlTypesESQLParamsSchema.describe(
          'To avoid any attempts of hacking or code injection, extract the values in a separate list of parameters. Use question mark placeholders (?) in the query string for each of the parameters.',
        ),
        'profile?': type('boolean').describe(
          'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
        ),
        query: type('string').describe(
          'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
        ),
        'tables?': type({
          '[string]': type({ '[string]': EsqlTypesTableValuesContainerSchema }),
        }).describe(
          'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
        ),
        'include_ccs_metadata?': type('boolean').describe(
          'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
        ),
        'include_execution_metadata?': type('boolean').describe(
          'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
        ),
        'wait_for_completion_timeout?': TypesDurationSchema.describe(
          'The period to wait for the request to finish.\nBy default, the request waits for 1 second for the query results.\nIf the query completes during this period, results are returned\nOtherwise, a query ID is returned that can later be used to retrieve the results.',
        ),
        'keep_alive?': TypesDurationSchema.describe(
          'The period for which the query and its results are stored in the cluster.\nThe default period is five days.\nWhen this period expires, the query and its results are deleted, even if the query is still ongoing.\nIf the `keep_on_completion` parameter is false, Elasticsearch only stores async queries that do not complete within the period set by the `wait_for_completion_timeout` parameter, regardless of this value.',
        ),
        'keep_on_completion?': type('boolean').describe(
          'Indicates whether the query and its results are stored in the cluster.\nIf false, the query and its results are stored in the cluster only if the request does not complete during the period set by the `wait_for_completion_timeout` parameter.',
        ),
        'settings?': EsqlTypesEsqlQuerySettingsSchema.describe(
          'Per-query settings, the request-body equivalent of the in-query `SET` command.\nFor example, `time_zone` can be supplied here instead of as a top-level field.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/async/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'drop_null_columns?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'format?': EsqlTypesEsqlFormatSchema,
        'keep_alive?': TypesDurationSchema,
        'wait_for_completion_timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_query/async/:id', sValidator('param', type({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/_query/async/:id/stop',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'drop_null_columns?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/data_source/:name',
    sValidator(
      'param',
      type({
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query/data_source/:name',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    sValidator(
      'json',
      type({
        type: type('string').describe(
          'The data source type. Currently, `s3` is supported.\nThe value must be lowercase and contain no whitespace.',
        ),
        'description?': type('string').describe('A free-text description of the data source.'),
        'settings?': type({ '[string]': type({}) }).describe(
          'Type-specific connection and authentication settings.\nFor `s3`, connection settings include `region` and `endpoint`. Authentication settings\ninclude `auth` and the credentials required by the selected authentication method.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query/data_source/:name',
    sValidator(
      'param',
      type({
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/dataset/:name',
    sValidator(
      'param',
      type({
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query/dataset/:name',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    sValidator(
      'json',
      type({
        data_source: TypesNameSchema.describe(
          'The name of the referenced data source. The data source must already exist.',
        ),
        resource: type('string').describe(
          'The URI that identifies the data to read, resolved against the referenced data source.\nIt can include glob patterns. For example, a recursive pattern can match\nall Parquet files under the `s3://logs-bucket/access` prefix.',
        ),
        'description?': type('string').describe('A free-text description of the dataset.'),
        'mappings?': EsqlTypesDatasetMappingSchema.describe(
          'User-declared mapping on the dataset definition',
        ),
        'settings?': type({ '[string]': type({}) }).describe(
          'Format and parsing-specific settings that configure how the resource is read.\nCommon keys include `format`, which explicitly selects a registered format, and\n`partition_detection`, which accepts `auto`, `hive`, `template`, or `none`. Additional\nkeys depend on the format reader. Compression can be inferred from the resource URI.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query/dataset/:name',
    sValidator(
      'param',
      type({
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/view/:name',
    sValidator(
      'param',
      type({
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query/view/:name',
    sValidator('param', type({ name: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'validate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        query: type('string').describe(
          'The ES|QL query string that defines the view. A query that cannot be parsed is rejected.',
        ),
        'description?': type('string').describe('A free-text description of the view.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query/view/:name',
    sValidator(
      'param',
      type({
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/data_source',
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/dataset',
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_query/queries/:id', sValidator('param', type({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/_query/view', (c) => { throw new Error('Not implemented') })
  .get('/_query/queries', (c) => { throw new Error('Not implemented') })
  .post(
    '/_query',
    sValidator(
      'query',
      type({
        'format?': EsqlTypesEsqlFormatSchema,
        'delimiter?': 'string',
        'drop_null_columns?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allow_partial_results?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'json',
      type({
        'columnar?': type('boolean').describe(
          'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
        ),
        'filter?': TypesQueryDslQueryContainerSchema.describe(
          'Specify a Query DSL query in the filter parameter to filter the set of documents that an ES|QL query runs on.',
        ),
        'time_zone?': type('string').describe('Sets the default timezone of the query.'),
        'locale?': type('string').describe(
          'Returns results (especially dates) formatted per the conventions of the locale.',
        ),
        'params?': EsqlTypesESQLParamsSchema.describe(
          'To avoid any attempts of hacking or code injection, extract the values in a separate list of parameters. Use question mark placeholders (?) in the query string for each of the parameters.',
        ),
        'profile?': type('boolean').describe(
          'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
        ),
        query: type('string').describe(
          'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
        ),
        'tables?': type({
          '[string]': type({ '[string]': EsqlTypesTableValuesContainerSchema }),
        }).describe(
          'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
        ),
        'include_ccs_metadata?': type('boolean').describe(
          'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
        ),
        'include_execution_metadata?': type('boolean').describe(
          'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
        ),
        'settings?': EsqlTypesEsqlQuerySettingsSchema.describe(
          'Per-query settings, the request-body equivalent of the in-query `SET` command.\nFor example, `time_zone` can be supplied here instead of as a top-level field.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

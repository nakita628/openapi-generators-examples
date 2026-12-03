import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesQueryDslQueryContainerSchema,
  TypesNameSchema,
  TypesIdsSchema,
  TypesNamesSchema,
  EsqlTypesEsqlFormatSchema,
  EsqlTypesESQLParamsSchema,
  EsqlTypesTableValuesContainerSchema,
  EsqlTypesEsqlQuerySettingsSchema,
  EsqlTypesDatasetMappingSchema,
} from '../components'

export const queryHandler = new Hono()
  .post(
    '/_query/async',
    tbValidator(
      'query',
      Type.Object({
        allow_partial_results: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        delimiter: Type.Optional(Type.String({ default: ',' })),
        drop_null_columns: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        format: Type.Optional(EsqlTypesEsqlFormatSchema),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        columnar: Type.Optional(
          Type.Boolean({
            description:
              'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
          }),
        ),
        filter: Type.Optional(TypesQueryDslQueryContainerSchema),
        time_zone: Type.Optional(
          Type.String({ description: 'Sets the default timezone of the query.' }),
        ),
        locale: Type.Optional(
          Type.String({
            description:
              'Returns results (especially dates) formatted per the conventions of the locale.',
          }),
        ),
        params: Type.Optional(EsqlTypesESQLParamsSchema),
        profile: Type.Optional(
          Type.Boolean({
            description:
              'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
          }),
        ),
        query: Type.String({
          description:
            'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
        }),
        tables: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Record(Type.String(), EsqlTypesTableValuesContainerSchema),
            {
              description:
                'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
            },
          ),
        ),
        include_ccs_metadata: Type.Optional(
          Type.Boolean({
            description:
              'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
            default: false,
          }),
        ),
        include_execution_metadata: Type.Optional(
          Type.Boolean({
            description:
              'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
            default: false,
          }),
        ),
        wait_for_completion_timeout: Type.Optional(
          Type.Intersect([TypesDurationSchema], {
            default: '1s',
            description:
              'The period to wait for the request to finish.\nBy default, the request waits for 1 second for the query results.\nIf the query completes during this period, results are returned\nOtherwise, a query ID is returned that can later be used to retrieve the results.',
          }),
        ),
        keep_alive: Type.Optional(
          Type.Intersect([TypesDurationSchema], {
            default: '5d',
            description:
              'The period for which the query and its results are stored in the cluster.\nThe default period is five days.\nWhen this period expires, the query and its results are deleted, even if the query is still ongoing.\nIf the `keep_on_completion` parameter is false, Elasticsearch only stores async queries that do not complete within the period set by the `wait_for_completion_timeout` parameter, regardless of this value.',
          }),
        ),
        keep_on_completion: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether the query and its results are stored in the cluster.\nIf false, the query and its results are stored in the cluster only if the request does not complete during the period set by the `wait_for_completion_timeout` parameter.',
            default: false,
          }),
        ),
        settings: Type.Optional(EsqlTypesEsqlQuerySettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/async/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        drop_null_columns: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        format: Type.Optional(EsqlTypesEsqlFormatSchema),
        keep_alive: Type.Optional(TypesDurationSchema),
        wait_for_completion_timeout: Type.Optional(TypesDurationSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_query/async/:id', tbValidator('param', Type.Object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/_query/async/:id/stop',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        drop_null_columns: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/data_source/:name',
    tbValidator('param', Type.Object({ name: TypesNamesSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query/data_source/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        type: Type.String({
          description:
            'The data source type. Currently, `s3` is supported.\nThe value must be lowercase and contain no whitespace.',
        }),
        description: Type.Optional(
          Type.String({ description: 'A free-text description of the data source.' }),
        ),
        settings: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Type-specific connection and authentication settings.\nFor `s3`, connection settings include `region` and `endpoint`. Authentication settings\ninclude `auth` and the credentials required by the selected authentication method.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query/data_source/:name',
    tbValidator('param', Type.Object({ name: TypesNamesSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/dataset/:name',
    tbValidator('param', Type.Object({ name: TypesNamesSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query/dataset/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        data_source: TypesNameSchema,
        resource: Type.String({
          description:
            'The URI that identifies the data to read, resolved against the referenced data source.\nIt can include glob patterns. For example, a recursive pattern can match\nall Parquet files under the `s3://logs-bucket/access` prefix.',
        }),
        description: Type.Optional(
          Type.String({ description: 'A free-text description of the dataset.' }),
        ),
        mappings: Type.Optional(EsqlTypesDatasetMappingSchema),
        settings: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Format and parsing-specific settings that configure how the resource is read.\nCommon keys include `format`, which explicitly selects a registered format, and\n`partition_detection`, which accepts `auto`, `hive`, `template`, or `none`. Additional\nkeys depend on the format reader. Compression can be inferred from the resource URI.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query/dataset/:name',
    tbValidator('param', Type.Object({ name: TypesNamesSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_query/view/:name', tbValidator('param', Type.Object({ name: TypesIdsSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/_query/view/:name',
    tbValidator('param', Type.Object({ name: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        validate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        query: Type.String({
          description:
            'The ES|QL query string that defines the view. A query that cannot be parsed is rejected.',
        }),
        description: Type.Optional(
          Type.String({ description: 'A free-text description of the view.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query/view/:name',
    tbValidator('param', Type.Object({ name: TypesIdsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/data_source',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query/dataset',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_query/queries/:id', tbValidator('param', Type.Object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/_query/view', (c) => { throw new Error('Not implemented') })
  .get('/_query/queries', (c) => { throw new Error('Not implemented') })
  .post(
    '/_query',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(EsqlTypesEsqlFormatSchema),
        delimiter: Type.Optional(Type.String({ default: ',' })),
        drop_null_columns: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        allow_partial_results: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        columnar: Type.Optional(
          Type.Boolean({
            description:
              'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
          }),
        ),
        filter: Type.Optional(TypesQueryDslQueryContainerSchema),
        time_zone: Type.Optional(
          Type.String({ description: 'Sets the default timezone of the query.' }),
        ),
        locale: Type.Optional(
          Type.String({
            description:
              'Returns results (especially dates) formatted per the conventions of the locale.',
          }),
        ),
        params: Type.Optional(EsqlTypesESQLParamsSchema),
        profile: Type.Optional(
          Type.Boolean({
            description:
              'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
          }),
        ),
        query: Type.String({
          description:
            'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
        }),
        tables: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Record(Type.String(), EsqlTypesTableValuesContainerSchema),
            {
              description:
                'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
            },
          ),
        ),
        include_ccs_metadata: Type.Optional(
          Type.Boolean({
            description:
              'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
            default: false,
          }),
        ),
        include_execution_metadata: Type.Optional(
          Type.Boolean({
            description:
              'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
            default: false,
          }),
        ),
        settings: Type.Optional(EsqlTypesEsqlQuerySettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

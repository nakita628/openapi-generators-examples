import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const SecurablePropertiesMapSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description: 'A map of key-value properties attached to the securable.',
})

export type SecurablePropertiesMap = Schema.Schema.Type<typeof SecurablePropertiesMapSchema>

export const VolumeTypeSchema = Schema.Literals(['MANAGED', 'EXTERNAL']).annotate({
  description: 'The type of the volume',
})

export type VolumeType = Schema.Schema.Type<typeof VolumeTypeSchema>

export const CreateVolumeRequestContentSchema = Schema.Struct({
  catalog_name: Schema.String.annotate({
    description: 'The name of the catalog where the schema and the volume are',
  }),
  schema_name: Schema.String.annotate({
    description: 'The name of the schema where the volume is',
  }),
  name: Schema.String.annotate({ description: 'The name of the volume' }),
  volume_type: VolumeTypeSchema,
  comment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 65536, {
        expected: 'a string of at most 65536 characters',
      }),
    ).annotate({ description: 'The comment attached to the volume' }),
  ),
  storage_location: Schema.optionalKey(
    Schema.String.annotate({ description: 'The storage location of the volume' }),
  ),
})

export type CreateVolumeRequestContent = Schema.Schema.Type<typeof CreateVolumeRequestContentSchema>

export const VolumeInfoSchema = Schema.Struct({
  browse_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  catalog_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the catalog where the schema and the volume are',
    }),
  ),
  schema_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the schema where the volume is' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the volume' })),
  comment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 65536, {
        expected: 'a string of at most 65536 characters',
      }),
    ).annotate({ description: 'The comment attached to the volume' }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier of the user who owns the volume' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Time at which this volume was created, in epoch milliseconds.' }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'TThe identifier of the user who created the volume' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Time at which this volume was last modified, in epoch milliseconds.',
      }),
  ),
  updated_by: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the user who updated the volume last time',
    }),
  ),
  volume_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the volume' }),
  ),
  volume_type: Schema.optionalKey(VolumeTypeSchema),
  storage_location: Schema.optionalKey(
    Schema.String.annotate({ description: 'The storage location of the volume' }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full name of volume, in form of __catalog_name__.__schema_name__.__volume_name__.',
    }),
  ),
})

export type VolumeInfo = Schema.Schema.Type<typeof VolumeInfoSchema>

export const ListVolumesResponseContentSchema = Schema.Struct({
  volumes: Schema.optionalKey(Schema.Array(VolumeInfoSchema)),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request to retrieve the next page of results.\n',
    }),
  ),
})

export type ListVolumesResponseContent = Schema.Schema.Type<typeof ListVolumesResponseContentSchema>

export const UpdateVolumeRequestContentSchema = Schema.Struct({
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username of the new owner. The user must already exist.',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 65536, {
        expected: 'a string of at most 65536 characters',
      }),
    ).annotate({ description: 'The comment attached to the volume' }),
  ),
  new_name: Schema.optionalKey(Schema.String.annotate({ description: 'New name for the volume.' })),
})

export type UpdateVolumeRequestContent = Schema.Schema.Type<typeof UpdateVolumeRequestContentSchema>

export const ColumnTypeNameSchema = Schema.Literals([
  'BOOLEAN',
  'BYTE',
  'SHORT',
  'INT',
  'LONG',
  'FLOAT',
  'DOUBLE',
  'DATE',
  'TIMESTAMP',
  'TIMESTAMP_NTZ',
  'STRING',
  'BINARY',
  'DECIMAL',
  'INTERVAL',
  'ARRAY',
  'STRUCT',
  'MAP',
  'VARIANT',
  'CHAR',
  'NULL',
  'USER_DEFINED_TYPE',
  'TABLE_TYPE',
]).annotate({ description: 'Name of type (INT, STRUCT, MAP, etc.).' })

export type ColumnTypeName = Schema.Schema.Type<typeof ColumnTypeNameSchema>

export const ColumnInfoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of Column.' })),
  type_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full data type specification as SQL/catalogString text.',
    }),
  ),
  type_json: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full data type specification, JSON-serialized.' }),
  ),
  type_name: Schema.optionalKey(ColumnTypeNameSchema),
  type_precision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Digits of precision; required for DecimalTypes.',
    }),
  ),
  type_scale: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Digits to right of decimal; Required for DecimalTypes.',
    }),
  ),
  type_interval_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Format of IntervalType.' }),
  ),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Ordinal position of column (starting at position 0).',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  nullable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether field may be Null.',
  }),
  partition_index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Partition index for column.' }),
  ),
})

export type ColumnInfo = Schema.Schema.Type<typeof ColumnInfoSchema>

export const TableTypeSchema = Schema.Literals([
  'MANAGED',
  'EXTERNAL',
  'STREAMING_TABLE',
  'MATERIALIZED_VIEW',
  'METRIC_VIEW',
  'VIEW',
])

export type TableType = Schema.Schema.Type<typeof TableTypeSchema>

export const DataSourceFormatSchema = Schema.Literals([
  'DELTA',
  'ICEBERG',
  'CSV',
  'JSON',
  'AVRO',
  'PARQUET',
  'ORC',
  'TEXT',
]).annotate({ description: 'Data source format' })

export type DataSourceFormat = Schema.Schema.Type<typeof DataSourceFormatSchema>

export const TableDependencySchema = Schema.Struct({
  table_full_name: Schema.String.annotate({
    description:
      'Full name of the dependent table, in the form of __catalog_name__.__schema_name__.__table_name__.',
  }),
}).annotate({ description: 'A table that is dependent on a SQL object.' })

export type TableDependency = Schema.Schema.Type<typeof TableDependencySchema>

export const FunctionDependencySchema = Schema.Struct({
  function_full_name: Schema.String.annotate({
    description:
      'Full name of the dependent function, in the form of __catalog_name__.__schema_name__.__function_name__.',
  }),
}).annotate({ description: 'A function that is dependent on a SQL object.' })

export type FunctionDependency = Schema.Schema.Type<typeof FunctionDependencySchema>

export const DependencySchema = Schema.Struct({
  table: Schema.optionalKey(TableDependencySchema),
  function: Schema.optionalKey(FunctionDependencySchema),
}).annotate({
  description:
    'A dependency of a SQL object. Either the __table__ field or the __function__ field must be defined.',
})

export type Dependency = Schema.Schema.Type<typeof DependencySchema>

export const DependencyListSchema = Schema.Struct({
  dependencies: Schema.optionalKey(
    Schema.Array(DependencySchema).annotate({ description: 'Array of dependencies.' }),
  ),
}).annotate({ description: 'A list of dependencies.' })

export type DependencyList = Schema.Schema.Type<typeof DependencyListSchema>

export const TableInfoSchema = Schema.Struct({
  browse_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of table, relative to parent schema.' }),
  ),
  catalog_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of parent catalog.' }),
  ),
  schema_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of parent schema relative to its parent catalog.',
    }),
  ),
  table_type: Schema.optionalKey(TableTypeSchema),
  data_source_format: Schema.optionalKey(DataSourceFormatSchema),
  columns: Schema.optionalKey(
    Schema.Array(ColumnInfoSchema).annotate({
      description: "The array of __ColumnInfo__ definitions of the table's columns.",
    }),
  ),
  storage_location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Storage root URL for table (for **MANAGED**, **EXTERNAL** tables)',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  properties: Schema.optionalKey(SecurablePropertiesMapSchema),
  owner: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of current owner of table.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Time at which this table was created, in epoch milliseconds.' }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of table creator.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Time at which this table was last modified, in epoch milliseconds.',
      }),
  ),
  updated_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of user who last modified the table.' }),
  ),
  table_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the table.' }),
  ),
  view_definition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Definition text for view-like table types such as VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, and METRIC_VIEW. The format depends on the table type (SQL for views, YAML for metric views).',
    }),
  ),
  view_dependencies: Schema.optionalKey(DependencyListSchema),
})

export type TableInfo = Schema.Schema.Type<typeof TableInfoSchema>

export const CreateTableSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of table, relative to parent schema.' }),
  catalog_name: Schema.String.annotate({ description: 'Name of parent catalog.' }),
  schema_name: Schema.String.annotate({
    description: 'Name of parent schema relative to its parent catalog.',
  }),
  table_type: TableTypeSchema,
  data_source_format: Schema.optionalKey(DataSourceFormatSchema),
  columns: Schema.Array(ColumnInfoSchema).annotate({
    description: "The array of __ColumnInfo__ definitions of the table's columns.",
  }),
  storage_location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Storage root URL for external table' }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  properties: Schema.optionalKey(SecurablePropertiesMapSchema),
  view_definition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Definition text for view-like table types such as VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, and METRIC_VIEW. The format depends on the table type (SQL for views, YAML for metric views).',
    }),
  ),
  view_dependencies: Schema.optionalKey(DependencyListSchema),
})

export type CreateTable = Schema.Schema.Type<typeof CreateTableSchema>

export const StagingTableInfoSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of table, relative to parent schema.' }),
  ),
  catalog_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of parent catalog.' }),
  ),
  schema_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of parent schema relative to its parent catalog.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the table.' }),
  ),
  staging_location: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI generated for the staging table' }),
  ),
})

export type StagingTableInfo = Schema.Schema.Type<typeof StagingTableInfoSchema>

export const CreateStagingTableSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of table, relative to parent schema.' }),
  catalog_name: Schema.String.annotate({ description: 'Name of parent catalog.' }),
  schema_name: Schema.String.annotate({
    description: 'Name of parent schema relative to its parent catalog.',
  }),
})

export type CreateStagingTable = Schema.Schema.Type<typeof CreateStagingTableSchema>

export const ListTablesResponseSchema = Schema.Struct({
  tables: Schema.optionalKey(
    Schema.Array(TableInfoSchema).annotate({
      description: 'An array of table information objects.',
    }),
  ),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export type ListTablesResponse = Schema.Schema.Type<typeof ListTablesResponseSchema>

export const SchemaInfoSchema = Schema.Struct({
  browse_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of schema, relative to parent catalog.' }),
  ),
  catalog_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of parent catalog.' }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  properties: Schema.optionalKey(SecurablePropertiesMapSchema),
  full_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full name of schema, in form of __catalog_name__.__schema_name__.',
    }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of current owner of schema.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Time at which this schema was created, in epoch milliseconds.' }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of schema creator.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Time at which this schema was last modified, in epoch milliseconds.',
      }),
  ),
  updated_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of user who last modified schema.' }),
  ),
  schema_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the schema.' }),
  ),
  storage_root: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Storage root URL for managed storage location of schema. This can be set when creating a\nschema. Example: s3://bucket/ucroot\n',
    }),
  ),
  storage_location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Storage Location URL (full path) for managed storage location of schema. This is an\nautomatically generated unique path under storage_root. If it is absent, managed\nsecurables under this schema will try to use storage_location of the parent catalog\ninstead. Example: s3://bucket/ucroot/__unitystorage/schemas/{schema_id}\n',
    }),
  ),
})

export type SchemaInfo = Schema.Schema.Type<typeof SchemaInfoSchema>

export const CreateSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of schema, relative to parent catalog.' }),
  catalog_name: Schema.String.annotate({ description: 'Name of parent catalog.' }),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  properties: Schema.optionalKey(SecurablePropertiesMapSchema),
  storage_root: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Storage root URL for managed storage location of schema. If not set, managed securables\nunder this schema will try to use the storage_location of the parent catalog instead.\nExample: s3://bucket/ucroot\n',
    }),
  ),
})

export type CreateSchema = Schema.Schema.Type<typeof CreateSchemaSchema>

export const UpdateSchemaSchema = Schema.Struct({
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username of the new owner. The user must already exist.',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  properties: Schema.optionalKey(SecurablePropertiesMapSchema),
  new_name: Schema.optionalKey(Schema.String.annotate({ description: 'New name for the schema.' })),
})

export type UpdateSchema = Schema.Schema.Type<typeof UpdateSchemaSchema>

export const ListSchemasResponseSchema = Schema.Struct({
  schemas: Schema.optionalKey(
    Schema.Array(SchemaInfoSchema).annotate({
      description: 'An array of schema information objects.',
    }),
  ),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export type ListSchemasResponse = Schema.Schema.Type<typeof ListSchemasResponseSchema>

export const CatalogInfoSchema = Schema.Struct({
  browse_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of catalog.' })),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  properties: Schema.optionalKey(SecurablePropertiesMapSchema),
  owner: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of current owner of catalog.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Time at which this catalog was created, in epoch milliseconds.' }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of catalog creator.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Time at which this catalog was last modified, in epoch milliseconds.',
      }),
  ),
  updated_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of user who last modified catalog.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the catalog.' }),
  ),
  storage_root: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Storage root URL for managed storage location of catalog. This can be set when creating\na catalog. Example: s3://bucket/ucroot\n',
    }),
  ),
  storage_location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Storage Location URL (full path) for managed storage location of catalog. This is an\nautomatically generated unique path under storage_root.\nExample: s3://bucket/ucroot/__unitystorage/catalogs/{catalog_id}\n',
    }),
  ),
})

export type CatalogInfo = Schema.Schema.Type<typeof CatalogInfoSchema>

export const CreateCatalogSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of catalog.' }),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  properties: Schema.optionalKey(SecurablePropertiesMapSchema),
  storage_root: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Storage root URL for managed storage location of catalog. Example: s3://bucket/ucroot\n',
    }),
  ),
})

export type CreateCatalog = Schema.Schema.Type<typeof CreateCatalogSchema>

export const UpdateCatalogSchema = Schema.Struct({
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username of the new owner. The user must already exist.',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  properties: Schema.optionalKey(SecurablePropertiesMapSchema),
  new_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'New name for the catalog.' }),
  ),
})

export type UpdateCatalog = Schema.Schema.Type<typeof UpdateCatalogSchema>

export const ListCatalogsResponseSchema = Schema.Struct({
  catalogs: Schema.optionalKey(
    Schema.Array(CatalogInfoSchema).annotate({
      description: 'An array of catalog information objects.',
    }),
  ),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export type ListCatalogsResponse = Schema.Schema.Type<typeof ListCatalogsResponseSchema>

export const FunctionParameterTypeSchema = Schema.Literals(['PARAM', 'COLUMN']).annotate({
  description: 'The type of function parameter.',
})

export type FunctionParameterType = Schema.Schema.Type<typeof FunctionParameterTypeSchema>

export const FunctionParameterModeSchema = Schema.Literal('IN').annotate({
  description: 'The mode of the function parameter.',
})

export type FunctionParameterMode = Schema.Schema.Type<typeof FunctionParameterModeSchema>

export const FunctionParameterInfoSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of parameter.' }),
  type_text: Schema.String.annotate({
    description: 'Full data type spec, SQL/catalogString text.',
  }),
  type_json: Schema.String.annotate({ description: 'Full data type spec, JSON-serialized.' }),
  type_name: ColumnTypeNameSchema,
  type_precision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Digits of precision; required on Create for DecimalTypes.',
    }),
  ),
  type_scale: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Digits to right of decimal; Required on Create for DecimalTypes.',
    }),
  ),
  type_interval_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Format of IntervalType.' }),
  ),
  position: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Ordinal position of column (starting at position 0).',
  }),
  parameter_mode: Schema.optionalKey(FunctionParameterModeSchema),
  parameter_type: Schema.optionalKey(FunctionParameterTypeSchema),
  parameter_default: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default value of the parameter.' }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
})

export type FunctionParameterInfo = Schema.Schema.Type<typeof FunctionParameterInfoSchema>

export const FunctionParameterInfosSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Array(FunctionParameterInfoSchema).annotate({
      description:
        "The array of __FunctionParameterInfo__ definitions of the function's parameters.",
    }),
  ),
})

export type FunctionParameterInfos = Schema.Schema.Type<typeof FunctionParameterInfosSchema>

export const CreateFunctionSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of function, relative to parent schema.' }),
  catalog_name: Schema.String.annotate({ description: 'Name of parent catalog.' }),
  schema_name: Schema.String.annotate({
    description: 'Name of parent schema relative to its parent catalog.',
  }),
  input_params: FunctionParameterInfosSchema,
  data_type: ColumnTypeNameSchema,
  full_data_type: Schema.String.annotate({ description: 'Pretty printed function data type.' }),
  return_params: Schema.optionalKey(FunctionParameterInfosSchema),
  routine_body: Schema.Literals(['SQL', 'EXTERNAL']).annotate({
    description:
      'Function language. When **EXTERNAL** is used, the language of the routine function should be specified in the __external_language__ field, \nand the __return_params__ of the function cannot be used (as **TABLE** return type is not supported),\nand the __sql_data_access__ field must be **NO_SQL**.\n',
  }),
  routine_definition: Schema.String.annotate({ description: 'Function body.' }),
  routine_dependencies: Schema.optionalKey(DependencyListSchema),
  parameter_style: Schema.Literal('S').annotate({
    description: 'Function parameter style. **S** is the value for SQL.',
  }),
  is_deterministic: Schema.Boolean.annotate({
    description: 'Whether the function is deterministic.',
  }),
  sql_data_access: Schema.Literals(['CONTAINS_SQL', 'READS_SQL_DATA', 'NO_SQL']).annotate({
    description: 'Function SQL data access.',
  }),
  is_null_call: Schema.Boolean.annotate({ description: 'Function null call.' }),
  security_type: Schema.Literal('DEFINER').annotate({ description: 'Function security type.' }),
  specific_name: Schema.String.annotate({
    description: 'Specific name of the function; Reserved for future use.',
  }),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  properties: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JSON-serialized key-value pair map, encoded (escaped) as a string.',
    }),
  ),
  external_language: Schema.optionalKey(
    Schema.String.annotate({ description: 'External language of the function.' }),
  ),
})

export type CreateFunction = Schema.Schema.Type<typeof CreateFunctionSchema>

export const CreateFunctionRequestSchema = Schema.Struct({ function_info: CreateFunctionSchema })

export type CreateFunctionRequest = Schema.Schema.Type<typeof CreateFunctionRequestSchema>

export const UpdateFunctionSchema = Schema.Struct({
  owner: Schema.String.annotate({
    description:
      'Username of the new owner. Only a metastore admin can transfer a function to another user.',
  }),
})

export type UpdateFunction = Schema.Schema.Type<typeof UpdateFunctionSchema>

export const UpdateTableSchema = Schema.Struct({
  owner: Schema.String.annotate({
    description:
      'Username of the new owner. Only a metastore admin can transfer a view to another user.',
  }),
})

export type UpdateTable = Schema.Schema.Type<typeof UpdateTableSchema>

export const FunctionInfoSchema = Schema.Struct({
  browse_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of function, relative to parent schema.' }),
  ),
  catalog_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of parent catalog.' }),
  ),
  schema_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of parent schema relative to its parent catalog.',
    }),
  ),
  input_params: Schema.optionalKey(FunctionParameterInfosSchema),
  data_type: Schema.optionalKey(ColumnTypeNameSchema),
  full_data_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Pretty printed function data type.' }),
  ),
  return_params: Schema.optionalKey(FunctionParameterInfosSchema),
  routine_body: Schema.optionalKey(
    Schema.Literals(['SQL', 'EXTERNAL']).annotate({
      description:
        'Function language. When **EXTERNAL** is used, the language of the routine function should be specified in the __external_language__ field, \nand the __return_params__ of the function cannot be used (as **TABLE** return type is not supported),\nand the __sql_data_access__ field must be **NO_SQL**.\n',
    }),
  ),
  routine_definition: Schema.optionalKey(Schema.String.annotate({ description: 'Function body.' })),
  routine_dependencies: Schema.optionalKey(DependencyListSchema),
  parameter_style: Schema.optionalKey(
    Schema.Literal('S').annotate({
      description: 'Function parameter style. **S** is the value for SQL.',
    }),
  ),
  is_deterministic: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the function is deterministic.' }),
  ),
  sql_data_access: Schema.optionalKey(
    Schema.Literals(['CONTAINS_SQL', 'READS_SQL_DATA', 'NO_SQL']).annotate({
      description: 'Function SQL data access.',
    }),
  ),
  is_null_call: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Function null call.' })),
  security_type: Schema.optionalKey(
    Schema.Literal('DEFINER').annotate({ description: 'Function security type.' }),
  ),
  specific_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specific name of the function; Reserved for future use.',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  properties: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JSON-serialized key-value pair map, encoded (escaped) as a string.',
    }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full name of function, in form of __catalog_name__.__schema_name__.__function__name__',
    }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of current owner of function.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Time at which this function was created, in epoch milliseconds.' }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of function creator.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Time at which this function was last updated, in epoch milliseconds.',
      }),
  ),
  updated_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of user who last modified function.' }),
  ),
  function_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id of Function, relative to parent schema.' }),
  ),
  external_language: Schema.optionalKey(
    Schema.String.annotate({ description: 'External language of the function.' }),
  ),
})

export type FunctionInfo = Schema.Schema.Type<typeof FunctionInfoSchema>

export const ListFunctionsResponseSchema = Schema.Struct({
  functions: Schema.optionalKey(
    Schema.Array(FunctionInfoSchema).annotate({
      description: 'An array of function information objects.',
    }),
  ),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export type ListFunctionsResponse = Schema.Schema.Type<typeof ListFunctionsResponseSchema>

export const ModelVersionOperationSchema = Schema.Literals([
  'UNKNOWN_MODEL_VERSION_OPERATION',
  'READ_MODEL_VERSION',
  'READ_WRITE_MODEL_VERSION',
])

export type ModelVersionOperation = Schema.Schema.Type<typeof ModelVersionOperationSchema>

export const GenerateTemporaryModelVersionCredentialSchema = Schema.Struct({
  catalog_name: Schema.String.annotate({
    description:
      'Catalog name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
  }),
  schema_name: Schema.String.annotate({
    description:
      'Schema name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
  }),
  model_name: Schema.String.annotate({
    description:
      'Model name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
  }),
  version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Model version for which temporary credentials are generated.\n' }),
  operation: ModelVersionOperationSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      catalog_name: 'catalog_name',
      schema_name: 'schema_name',
      model_name: 'model_name',
      version: 'version',
      operation: null,
    },
  ],
})

export type GenerateTemporaryModelVersionCredential = Schema.Schema.Type<
  typeof GenerateTemporaryModelVersionCredentialSchema
>

export const TableOperationSchema = Schema.Literals([
  'UNKNOWN_TABLE_OPERATION',
  'READ',
  'READ_WRITE',
])

export type TableOperation = Schema.Schema.Type<typeof TableOperationSchema>

export const GenerateTemporaryTableCredentialSchema = Schema.Struct({
  table_id: Schema.String.annotate({
    description:
      'Table id for which temporary credentials are generated. \nCan be obtained from tables/{full_name} (get table info) API.\n',
  }),
  operation: TableOperationSchema,
}).annotate({ jsonSchemaExamples: [{ table_id: 'table_id', operation: null }] })

export type GenerateTemporaryTableCredential = Schema.Schema.Type<
  typeof GenerateTemporaryTableCredentialSchema
>

export const AwsCredentialsSchema = Schema.Struct({
  access_key_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The access key ID that identifies the temporary credentials.',
    }),
  ),
  secret_access_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The secret access key that can be used to sign AWS API requests.',
    }),
  ),
  session_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token that users must pass to AWS API to use the temporary credentials.',
    }),
  ),
  s3_endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'EXPERIMENTAL. The S3 API endpoint to send requests for the path to, set when the path is on S3-compatible storage. It is the `s3_endpoint` of the storage credential of the external location covering the path. Requests to it always use path-style addressing. Absent for AWS S3. When that credential does not vend keys, this and `s3_region` are the only fields set. A client that does not support this field must not use the credentials, and must not send their requests to AWS S3.',
    }),
  ),
  s3_region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "EXPERIMENTAL. The region to sign S3 requests with, set together with `s3_endpoint`. Unity Catalog asks the storage for the bucket's region, and uses `us-east-1` if it does not say.",
    }),
  ),
})

export type AwsCredentials = Schema.Schema.Type<typeof AwsCredentialsSchema>

export const AzureUserDelegationSASSchema = Schema.Struct({
  sas_token: Schema.optionalKey(Schema.String.annotate({ description: 'Azure SAS Token' })),
})

export type AzureUserDelegationSAS = Schema.Schema.Type<typeof AzureUserDelegationSASSchema>

export const GcpOauthTokenSchema = Schema.Struct({
  oauth_token: Schema.optionalKey(Schema.String.annotate({ description: 'Gcp Token' })),
})

export type GcpOauthToken = Schema.Schema.Type<typeof GcpOauthTokenSchema>

export const VolumeOperationSchema = Schema.Literals([
  'UNKNOWN_VOLUME_OPERATION',
  'READ_VOLUME',
  'WRITE_VOLUME',
])

export type VolumeOperation = Schema.Schema.Type<typeof VolumeOperationSchema>

export const GenerateTemporaryVolumeCredentialSchema = Schema.Struct({
  volume_id: Schema.String.annotate({
    description:
      'Volume id for which temporary credentials are generated. \nCan be obtained from volumes/{full_name} (get volume info) API.\n',
  }),
  operation: VolumeOperationSchema,
})

export type GenerateTemporaryVolumeCredential = Schema.Schema.Type<
  typeof GenerateTemporaryVolumeCredentialSchema
>

export const RegisteredModelInfoSchema = Schema.Struct({
  browse_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the registered model' }),
  ),
  catalog_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the catalog where the schema and the registered model reside',
    }),
  ),
  schema_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the schema where the registered model resides',
    }),
  ),
  storage_location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The storage location on the cloud under which model version data files are stored',
    }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The three-level (fully qualified) name of the registered model',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'The comment attached to the registered model' }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the user who owns the registered model',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Creation timestamp of the registered model in milliseconds since the Unix epoch',
      }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the user who created the registered model',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Last-update timestamp of the registered model in milliseconds since the Unix epoch',
      }),
  ),
  updated_by: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the user who updated the registered model last time',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the registered model.' }),
  ),
})

export type RegisteredModelInfo = Schema.Schema.Type<typeof RegisteredModelInfoSchema>

export const ModelVersionStatusSchema = Schema.Literals([
  'MODEL_VERSION_STATUS_UNKNOWN',
  'PENDING_REGISTRATION',
  'FAILED_REGISTRATION',
  'READY',
]).annotate({ description: 'All possible model version statuses.' })

export type ModelVersionStatus = Schema.Schema.Type<typeof ModelVersionStatusSchema>

export const ModelVersionInfoSchema = Schema.Struct({
  model_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the parent registered model of the model version, relative to parent schema',
    }),
  ),
  catalog_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the catalog containing the model version' }),
  ),
  schema_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the schema containing the model version, relative to parent catalog',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Integer model version number, used to reference the model version in API requests.',
      }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI indicating the location of the source artifacts (files) for the model version',
    }),
  ),
  run_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The run id used by the ML package that generated the model.',
    }),
  ),
  status: Schema.optionalKey(ModelVersionStatusSchema),
  storage_location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The storage location on the cloud under which model version data files are stored',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'The comment attached to the model version' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Time at which this model version was created, in epoch milliseconds.',
      }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the user who created the model version',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Time at which this model version was last modified, in epoch milliseconds.',
      }),
  ),
  updated_by: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the user who updated the model version last time',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the model version.' }),
  ),
})

export type ModelVersionInfo = Schema.Schema.Type<typeof ModelVersionInfoSchema>

export const CreateRegisteredModelSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of model, relative to parent schema.' }),
  catalog_name: Schema.String.annotate({ description: 'Name of parent catalog.' }),
  schema_name: Schema.String.annotate({
    description: 'Name of parent schema relative to its parent catalog.',
  }),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
})

export type CreateRegisteredModel = Schema.Schema.Type<typeof CreateRegisteredModelSchema>

export const UpdateRegisteredModelSchema = Schema.Struct({
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Username of the new owner. Only a metastore admin can transfer a model to another user.',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  new_name: Schema.optionalKey(Schema.String.annotate({ description: 'New name for the model.' })),
})

export type UpdateRegisteredModel = Schema.Schema.Type<typeof UpdateRegisteredModelSchema>

export const ListRegisteredModelsResponseSchema = Schema.Struct({
  registered_models: Schema.optionalKey(
    Schema.Array(RegisteredModelInfoSchema).annotate({
      description: 'An array of model information objects.',
    }),
  ),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export type ListRegisteredModelsResponse = Schema.Schema.Type<
  typeof ListRegisteredModelsResponseSchema
>

export const CreateModelVersionSchema = Schema.Struct({
  model_name: Schema.String.annotate({
    description: 'Name of registered model, relative to parent schema.',
  }),
  catalog_name: Schema.String.annotate({ description: 'Name of parent catalog.' }),
  schema_name: Schema.String.annotate({
    description: 'Name of parent schema relative to its parent catalog.',
  }),
  source: Schema.String.annotate({
    description: 'URI indicating the location of the source model artifacts.',
  }),
  run_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The run id used by the ML package that generated the model.',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
})

export type CreateModelVersion = Schema.Schema.Type<typeof CreateModelVersionSchema>

export const UpdateModelVersionSchema = Schema.Struct({
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
})

export type UpdateModelVersion = Schema.Schema.Type<typeof UpdateModelVersionSchema>

export const ListModelVersionsResponseSchema = Schema.Struct({
  model_versions: Schema.optionalKey(
    Schema.Array(ModelVersionInfoSchema).annotate({
      description: 'An array of model version information objects.',
    }),
  ),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export type ListModelVersionsResponse = Schema.Schema.Type<typeof ListModelVersionsResponseSchema>

export const FinalizeModelVersionSchema = Schema.Struct({
  full_name: Schema.String.annotate({
    description: 'The full name of the registered model to finalize.',
  }),
  version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Version number of the version to finalize.' }),
})

export type FinalizeModelVersion = Schema.Schema.Type<typeof FinalizeModelVersionSchema>

export const PathOperationSchema = Schema.Literals([
  'UNKNOWN_PATH_OPERATION',
  'PATH_READ',
  'PATH_READ_WRITE',
  'PATH_CREATE_TABLE',
])

export type PathOperation = Schema.Schema.Type<typeof PathOperationSchema>

export const GenerateTemporaryPathCredentialSchema = Schema.Struct({
  url: Schema.String.annotate({
    description:
      'The URL of the storage path for which temporary credentials need to be generated.',
  }),
  operation: PathOperationSchema,
})

export type GenerateTemporaryPathCredential = Schema.Schema.Type<
  typeof GenerateTemporaryPathCredentialSchema
>

export const TemporaryCredentialsSchema = Schema.Struct({
  aws_temp_credentials: Schema.optionalKey(AwsCredentialsSchema),
  azure_user_delegation_sas: Schema.optionalKey(AzureUserDelegationSASSchema),
  gcp_oauth_token: Schema.optionalKey(GcpOauthTokenSchema),
  expiration_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Server time when the credential will expire, in epoch milliseconds.\nThe API client is advised to cache the credential given this expiration time.\nEXPERIMENTAL: for S3-compatible storage without `assume_role`, it is a refetch time an\nhour ahead, not when the keys expire: a vended key pair stays valid until the storage\nrotates or revokes it, and a vend without keys has none to expire. A running client\nneed not fetch again then; the UC Hadoop connector picks up a changed endpoint on its\nfirst table load after this time.\n',
      }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The normalized URL of the storage path the temporary credential was generated for.',
    }),
  ),
})

export type TemporaryCredentials = Schema.Schema.Type<typeof TemporaryCredentialsSchema>

export const PrincipalTypeSchema = Schema.Literals(['USER', 'GROUP']).annotate({
  description: 'The type of the principal.',
})

export type PrincipalType = Schema.Schema.Type<typeof PrincipalTypeSchema>

export const SecurableTypeSchema = Schema.Literals([
  'metastore',
  'catalog',
  'schema',
  'table',
  'function',
  'volume',
  'registered_model',
  'external_location',
  'credential',
]).annotate({ description: 'The type of the resource.' })

export type SecurableType = Schema.Schema.Type<typeof SecurableTypeSchema>

export const PrivilegeSchema = Schema.Literals([
  'CREATE CATALOG',
  'USE CATALOG',
  'CREATE SCHEMA',
  'USE SCHEMA',
  'CREATE TABLE',
  'SELECT',
  'MODIFY',
  'CREATE FUNCTION',
  'EXECUTE',
  'CREATE VOLUME',
  'READ VOLUME',
  'CREATE MODEL',
  'CREATE EXTERNAL LOCATION',
  'READ FILES',
  'WRITE FILES',
  'CREATE EXTERNAL TABLE',
  'CREATE EXTERNAL VOLUME',
  'CREATE MANAGED STORAGE',
  'CREATE STORAGE CREDENTIAL',
  'BROWSE',
  'MANAGE',
  'WRITE VOLUME',
  'CREATE MODEL VERSION',
  'READ METADATA',
]).annotate({ description: 'The privilege to grant.' })

export type Privilege = Schema.Schema.Type<typeof PrivilegeSchema>

export const PermissionsChangeSchema = Schema.Struct({
  principal: Schema.String.annotate({
    description: 'The principal whose privileges we are changing.',
  }),
  add: Schema.Array(PrivilegeSchema).annotate({ description: 'The set of privileges to add.' }),
  remove: Schema.Array(PrivilegeSchema).annotate({
    description: 'The set of privileges to remove.',
  }),
})

export type PermissionsChange = Schema.Schema.Type<typeof PermissionsChangeSchema>

export const UpdatePermissionsSchema = Schema.Struct({
  changes: Schema.Array(PermissionsChangeSchema).annotate({
    description: 'Array of permissions change objects.',
  }),
})

export type UpdatePermissions = Schema.Schema.Type<typeof UpdatePermissionsSchema>

export const PrivilegeAssignmentSchema = Schema.Struct({
  principal: Schema.String.annotate({
    description: 'The principal (user email address or group name).',
  }),
  privileges: Schema.Array(PrivilegeSchema).annotate({
    description: 'The privileges assigned to the principal.',
  }),
})

export type PrivilegeAssignment = Schema.Schema.Type<typeof PrivilegeAssignmentSchema>

export const PermissionsListSchema = Schema.Struct({
  privilege_assignments: Schema.Array(PrivilegeAssignmentSchema).annotate({
    description: 'The privileges assigned to each principal.',
  }),
})

export type PermissionsList = Schema.Schema.Type<typeof PermissionsListSchema>

export const GetMetastoreSummaryResponseSchema = Schema.Struct({
  metastore_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the metastore.' }),
  ),
})

export type GetMetastoreSummaryResponse = Schema.Schema.Type<
  typeof GetMetastoreSummaryResponseSchema
>

export const AwsIamRoleArnSchema = Schema.String.annotate({
  description:
    'The Amazon Resource Name (ARN) of the AWS IAM role used to vend temporary credentials.',
})

export type AwsIamRoleArn = Schema.Schema.Type<typeof AwsIamRoleArnSchema>

export const AwsIamRoleResponseSchema = Schema.Struct({
  role_arn: AwsIamRoleArnSchema,
  unity_catalog_iam_arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Amazon Resource Name (ARN) of the AWS IAM used by the Unity Catalog Server. This is the identity that is going to assume the AWS IAM role.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external ID used in role assumption to prevent confused deputy problem.',
    }),
  ),
})

export type AwsIamRoleResponse = Schema.Schema.Type<typeof AwsIamRoleResponseSchema>

export const S3CompatibleS3EndpointSchema = Schema.String.annotate({
  description:
    'EXPERIMENTAL. S3 API endpoint of the S3-compatible storage, for example\n`https://minio.example.com:9000`: an http or https URL with a host, and without user info, a\nquery or a fragment; other values fail with `INVALID_ARGUMENT`. Credential vending returns\nit with the region engines need to reach the storage; requests to it use path-style\naddressing.\n',
})

export type S3CompatibleS3Endpoint = Schema.Schema.Type<typeof S3CompatibleS3EndpointSchema>

export const S3AssumeRoleSchema = Schema.Struct({
  sts_endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "EXPERIMENTAL. STS endpoint of the storage to call AssumeRole on, for example\n`https://minio.example.com:9000`: an http or https URL with a host, and without user\ninfo, a query or a fragment; other values fail with `INVALID_ARGUMENT`. Absent when not\nset: AssumeRole then goes to the credential's `s3_endpoint`, so a change of\n`s3_endpoint` moves it too.\n",
    }),
  ),
  role_arn: Schema.String.annotate({ description: 'EXPERIMENTAL. The role to assume.' }),
  sts_region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "EXPERIMENTAL. The region to sign the AssumeRole request with, of letters, digits, '.',\n'_' and '-'. If not set, the region of the S3-compatible storage holding the requested\npath is used.\n",
    }),
  ),
}).annotate({
  description:
    "EXPERIMENTAL. AssumeRole on the STS of S3-compatible storage, signed with the credential's\nkey pair; see `S3CompatibleRequest`.\n",
})

export type S3AssumeRole = Schema.Schema.Type<typeof S3AssumeRoleSchema>

export const S3CompatibleResponseSchema = Schema.Struct({
  s3_endpoint: S3CompatibleS3EndpointSchema,
  access_key_id: Schema.String.annotate({ description: 'EXPERIMENTAL. The access key ID.' }),
  assume_role: Schema.optionalKey(S3AssumeRoleSchema),
}).annotate({
  description:
    'EXPERIMENTAL. An `s3_compatible` storage credential as returned, without its write-only\n`secret_access_key`; see `S3CompatibleRequest`.\n',
})

export type S3CompatibleResponse = Schema.Schema.Type<typeof S3CompatibleResponseSchema>

export const CredentialPurposeSchema = Schema.Literal('STORAGE')

export type CredentialPurpose = Schema.Schema.Type<typeof CredentialPurposeSchema>

export const CredentialInfoSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credential name. The name must be unique within the metastore.',
    }),
  ),
  aws_iam_role: Schema.optionalKey(AwsIamRoleResponseSchema),
  s3_compatible: Schema.optionalKey(S3CompatibleResponseSchema),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Comment associated with the credential.' }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of current owner of credential.' }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full name of the credential.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the credential.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Time at which this Credential was created, in epoch milliseconds.',
      }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of credential creator.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Time at which this credential was last modified, in epoch milliseconds.',
      }),
  ),
  updated_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of user who last modified the credential.' }),
  ),
  purpose: Schema.optionalKey(CredentialPurposeSchema),
})

export type CredentialInfo = Schema.Schema.Type<typeof CredentialInfoSchema>

export const AwsIamRoleRequestSchema = Schema.Struct({ role_arn: AwsIamRoleArnSchema })

export type AwsIamRoleRequest = Schema.Schema.Type<typeof AwsIamRoleRequestSchema>

export const S3CompatibleRequestSchema = Schema.Struct({
  s3_endpoint: S3CompatibleS3EndpointSchema,
  access_key_id: Schema.String.annotate({ description: 'EXPERIMENTAL. The access key ID.' }),
  secret_access_key: Schema.String.annotate({
    description: 'EXPERIMENTAL. The secret access key. Write-only; never returned.',
  }),
  assume_role: Schema.optionalKey(S3AssumeRoleSchema),
}).annotate({
  description:
    "EXPERIMENTAL. Available only when the server property `server.s3-compatible-storage.enabled`\nis `true`; otherwise a create or update request that sets one, and vending for paths under\none, fail with `INVALID_ARGUMENT`. Access key pair of S3-compatible storage, and the\nstorage's S3 endpoint. With `assume_role`, the key pair signs AssumeRole on the storage's\nSTS, and Unity Catalog vends the resulting short-lived credentials scoped to the requested\npath and privilege. Without `assume_role`, the key pair is the only identity, and the\nserver property `server.s3-compatible-storage.static-key-vending` decides what clients\nreceive:\n * `endpoint-only` (default): the S3 endpoint and region, but no keys. The server uses the\n   key pair for its own storage access; engines bring their own keys. Its\n   `expiration_time`, an hour ahead, tells engines when they may fetch again, to pick up a\n   changed endpoint; one that does not, such as the UC Hadoop connector, picks it up on\n   its first table load after that time.\n * `static-key`: the key pair itself. Its `expiration_time`, an hour ahead, only\n   tells engines when to fetch credentials again, so that they pick up an updated key pair:\n   the key pair stays valid until the storage rotates or revokes it, and changing Unity\n   Catalog permissions does not revoke a key pair already vended. The storage applies the\n   key pair's own permissions rather than the requested path and privilege. The Iceberg REST\n   table config carries no expiration, so Iceberg clients keep the key pair until they\n   load the table again.\nPaths stay `s3://<bucket>/<path>` everywhere: a path reaches the storage of the credential\nof the external location covering it. External locations cannot overlap, so each path has\none storage, and one bucket name can be on several storage systems under different\nlocations. An update replaces the whole object (see `updateCredential`); changing the\nendpoint moves every path under the credential's locations, for example to the storage's new\nhost name.\n",
})

export type S3CompatibleRequest = Schema.Schema.Type<typeof S3CompatibleRequestSchema>

export const CreateCredentialRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The credential name. The name must be unique within the metastore.',
  }),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Comment associated with the credential.' }),
  ),
  aws_iam_role: Schema.optionalKey(AwsIamRoleRequestSchema),
  s3_compatible: Schema.optionalKey(S3CompatibleRequestSchema),
  purpose: CredentialPurposeSchema,
})

export type CreateCredentialRequest = Schema.Schema.Type<typeof CreateCredentialRequestSchema>

export const UpdateCredentialRequestSchema = Schema.Struct({
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Comment associated with the credential.' }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username of the new owner. The user must already exist.',
    }),
  ),
  aws_iam_role: Schema.optionalKey(AwsIamRoleRequestSchema),
  s3_compatible: Schema.optionalKey(S3CompatibleRequestSchema),
  new_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'New name for the credential.' }),
  ),
})

export type UpdateCredentialRequest = Schema.Schema.Type<typeof UpdateCredentialRequestSchema>

export const ListCredentialsResponseSchema = Schema.Struct({
  credentials: Schema.optionalKey(
    Schema.Array(CredentialInfoSchema).annotate({
      description: 'An array of credential information objects.',
    }),
  ),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export type ListCredentialsResponse = Schema.Schema.Type<typeof ListCredentialsResponseSchema>

export const ExternalLocationInfoSchema = Schema.Struct({
  browse_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the external location.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the external location.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path URL of the external location.' }),
  ),
  credential_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the storage credential used with this location. Omitted when the credential no longer exists, for example after it was force-deleted. Updating the external location with a new credential_name repairs it.',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({ description: 'The owner of the external location.' }),
  ),
  credential_id: Schema.optionalKey(
    Schema.String.annotate({ description: "Unique ID of the location's storage credential." }),
  ),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Time at which this external location was created, in epoch milliseconds.',
      }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of external location creator.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Time at which external location this was last modified, in epoch milliseconds.',
      }),
  ),
  updated_by: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username of user who last modified the external location.',
    }),
  ),
})

export type ExternalLocationInfo = Schema.Schema.Type<typeof ExternalLocationInfoSchema>

export const CreateExternalLocationSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the external location.' }),
  url: Schema.String.annotate({ description: 'Path URL of the external location.' }),
  credential_name: Schema.String.annotate({
    description: 'Name of the storage credential used with this location.',
  }),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
})

export type CreateExternalLocation = Schema.Schema.Type<typeof CreateExternalLocationSchema>

export const UpdateExternalLocationSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path URL of the external location.' }),
  ),
  credential_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the storage credential used with this location. Setting it on an external location whose credential was force-deleted repairs the location.',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided free-form text description.' }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username of the new owner. The user must already exist.',
    }),
  ),
  new_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'New name for the external location.' }),
  ),
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Force the url change even if the external location is in use.',
    }),
  ),
})

export type UpdateExternalLocation = Schema.Schema.Type<typeof UpdateExternalLocationSchema>

export const ListExternalLocationsResponseSchema = Schema.Struct({
  external_locations: Schema.optionalKey(
    Schema.Array(ExternalLocationInfoSchema).annotate({
      description: 'An array of external locations.',
    }),
  ),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages. __page_token__ should be set to this value for the next request (for the next page of results).',
    }),
  ),
})

export type ListExternalLocationsResponse = Schema.Schema.Type<
  typeof ListExternalLocationsResponseSchema
>

export const DeltaCommitInfoSchema = Schema.Struct({
  version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The version of this commit.' }),
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The timestamp for when the commit was made. This is the in-commit timestamp as produced by the Delta client writing to the table.',
    }),
  file_name: Schema.String.annotate({ description: 'The filename of the UUID-based commit file.' }),
  file_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The size of the commit file in bytes.' }),
  file_modification_timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The modification time of the commit file. This is the mod time of the file as written to the file system.',
    }),
}).annotate({ description: 'Represents a Delta commit version.' })

export type DeltaCommitInfo = Schema.Schema.Type<typeof DeltaCommitInfoSchema>

export const ColumnInfosSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(ColumnInfoSchema)
      .check(Schema.isMaxLength(32768))
      .annotate({ description: 'The array of column descriptions.' }),
  ),
}).annotate({ description: 'The schema of the table.' })

export type ColumnInfos = Schema.Schema.Type<typeof ColumnInfosSchema>

export const DeltaCommitMetadataPropertiesSchema = Schema.Struct({
  properties: Schema.optionalKey(SecurablePropertiesMapSchema),
}).annotate({ description: 'The properties of the Delta table. Updated by UC if set.' })

export type DeltaCommitMetadataProperties = Schema.Schema.Type<
  typeof DeltaCommitMetadataPropertiesSchema
>

export const DeltaMetadataSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String.annotate({ description: 'The table comment.' })),
  schema: Schema.optionalKey(ColumnInfosSchema),
  properties: Schema.optionalKey(DeltaCommitMetadataPropertiesSchema),
}).annotate({
  description:
    'Represents a Delta metadata action (see https://github.com/delta-io/delta/blob/master/PROTOCOL.md#change-metadata for more information).',
})

export type DeltaMetadata = Schema.Schema.Type<typeof DeltaMetadataSchema>

export const DeltaUniformIcebergSchema = Schema.Struct({
  metadata_location: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
  ).annotate({
    description: 'The latest Iceberg metadata location.\nExample: s3://abc/def/metadata/v1.json\n',
  }),
  converted_delta_version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The Delta version that was converted to Iceberg to produce the Iceberg metadata location.\nIt should match the Delta version in the commit info.\nExample: 1044\n',
    }),
  converted_delta_timestamp: Schema.String.annotate({
    description:
      'The timestamp that Delta finished conversion to produce the Iceberg metadata location.\nThe string must represent a valid instant in UTC with ISO 8601 format.\nExample: 2025-01-04T03:13:11.423Z\n',
  }),
  base_converted_delta_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Optional Delta version used to incrementally convert Delta changes to Iceberg changes to\nproduce the latest Iceberg metadata at the metadata_location.\nExample: 1042\n',
      }),
  ),
}).annotate({
  description:
    'Iceberg conversion metadata tracking the Delta-to-Iceberg conversion state.\nIt contains the metadata location pointer, converted Delta version, timestamp, and \noptional base converted Delta version of the corresponding conversion.\n',
})

export type DeltaUniformIceberg = Schema.Schema.Type<typeof DeltaUniformIcebergSchema>

export const DeltaUniformSchema = Schema.Struct({
  iceberg: DeltaUniformIcebergSchema.annotate({
    description: 'Metadata for Delta UniForm Iceberg conversion.',
  }),
}).annotate({
  description:
    "Uniform metadata that can be atomically committed alongside a Delta commit.\nUniform enables Delta tables to be read by other table formats (e.g. Iceberg)\nwithout data conversion. When this message is provided in a Commit request,\nUC will atomically update the table's format-specific metadata during the commit.\n",
})

export type DeltaUniform = Schema.Schema.Type<typeof DeltaUniformSchema>

export const DeltaCommitSchema = Schema.Struct({
  table_id: Schema.String.annotate({
    description: 'The ID of the table to commit to. This ID uniquely identifies a table.',
  }),
  table_uri: Schema.String.annotate({
    description:
      'The URI of the storage location of the table. If the table_id exists but the table_uri is \ndifferent from the one previously registered (e.g., if the client moved the table), the request will fail.\nExample: s3://bucket-name/tables/some-table-id\n',
  }),
  commit_info: Schema.optionalKey(DeltaCommitInfoSchema),
  latest_backfilled_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The highest version of the commits that have been backfilled for this table; meaning UC no longer \nneeds to keep track of commits of versions <= this version.\n',
      }),
  ),
  metadata: Schema.optionalKey(DeltaMetadataSchema),
  uniform: Schema.optionalKey(
    DeltaUniformSchema.annotate({
      description:
        "Optional UniForm metadata to be committed alongside this Delta commit. Whether this field is\nstrictly required by a UC API compatible implementation is left up to the implementation.\nIt is set by UniForm conversion processes after converting a Delta commit. When set, \nUC will atomically update the table's format-specific metadata (e.g. DeltaUniformIceberg),\nkeeping the conversion state synchronized with the Delta version.\nUniform enables Delta tables to be read by other table formats (e.g., Iceberg) without data conversion.\nIndependent of the `metadata` field, both can be provided together or separately.\n`commit_info` must be set for this to be set. A request that only sets `latest_backfilled_version`\nadds no commit to convert.\n",
    }),
  ),
}).annotate({
  description:
    'Request body for committing changes to a specified Delta table. At least one of commit_info and latest_backfilled_version must be present.',
})

export type DeltaCommit = Schema.Schema.Type<typeof DeltaCommitSchema>

export const DeltaCommitResponseSchema = Schema.Struct({}).annotate({
  description: 'The response for the Delta commit action',
})

export type DeltaCommitResponse = Schema.Schema.Type<typeof DeltaCommitResponseSchema>

export const DeltaGetCommitsSchema = Schema.Struct({
  table_id: Schema.String.annotate({
    description: 'The ID of the table to get the commits for. This ID uniquely identifies a table.',
  }),
  table_uri: Schema.String.annotate({
    description:
      'The URI of the storage location of the table. If the table_id exists but the table_uri is \ndifferent from the one previously registered (e.g., if the client moved the table), the request will fail.\nExample: s3://bucket-name/tables/some-table-id\n',
  }),
  start_version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The start version from which to retrieve commits (inclusive). This along with the\noptional end_version specifies the range of commit versions that this request wants.\n',
    }),
  end_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The end version upto which to retrieve commits (inclusive).\nIf not set, the latest version will be used as the end version. This does not affect the\nlatest_table_version in the response.\nIf num of commits that meet this criteria is larger than a limit set by server config,\nthe response will be limited to the first X commits. Call can send request again with a\nlarger start_version according to the response to get the remaining commits.\n',
      }),
  ),
})

export type DeltaGetCommits = Schema.Schema.Type<typeof DeltaGetCommitsSchema>

export const DeltaGetCommitsResponseSchema = Schema.Struct({
  commits: Schema.Array(DeltaCommitInfoSchema).annotate({
    description: 'The list of unbackfilled Delta table commits. Can be in arbitrary order.',
  }),
  latest_table_version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        "Represents the latest version of the table tracked by UC. For a newly created managed table\nwith no commits, this returns 0. Use this field to manage pagination —\nif the returned commits don't cover the range up to latest_table_version or end_version (whichever is smaller),\nit indicates that more unbackfilled commits may be available.\n",
    }),
})

export type DeltaGetCommitsResponse = Schema.Schema.Type<typeof DeltaGetCommitsResponseSchema>

export const IncludeBrowseParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))

export const getCatalogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_token: Schema.optionalKey(Schema.String),
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(1000)),
      ),
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCatalogsResponseSchema),
})

export const postCatalogsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateCatalogSchema),
  response: Schema.toStandardSchemaV1(CatalogInfoSchema),
})

export const getCatalogsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CatalogInfoSchema),
})

export const deleteCatalogsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const patchCatalogsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateCatalogSchema),
  response: Schema.toStandardSchemaV1(CatalogInfoSchema),
})

export const getSchemasHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalog_name: Schema.String,
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(1000)),
      ),
      page_token: Schema.optionalKey(Schema.String),
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSchemasResponseSchema),
})

export const postSchemasHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateSchemaSchema),
  response: Schema.toStandardSchemaV1(SchemaInfoSchema),
})

export const getSchemasFullNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SchemaInfoSchema),
})

export const deleteSchemasFullNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const patchSchemasFullNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateSchemaSchema),
  response: Schema.toStandardSchemaV1(SchemaInfoSchema),
})

export const postStagingTablesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateStagingTableSchema),
  response: Schema.toStandardSchemaV1(StagingTableInfoSchema),
})

export const getTablesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalog_name: Schema.String,
      schema_name: Schema.String,
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(50)),
      ),
      page_token: Schema.optionalKey(Schema.String),
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTablesResponseSchema),
})

export const postTablesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateTableSchema),
  response: Schema.toStandardSchemaV1(TableInfoSchema),
})

export const getTablesFullNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      read_streaming_table_as_managed: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      read_materialized_view_as_managed: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TableInfoSchema),
})

export const deleteTablesFullNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const patchTablesFullNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateTableSchema),
  response: Schema.toStandardSchemaV1(TableInfoSchema),
})

export const getVolumesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalog_name: Schema.String,
      schema_name: Schema.String,
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(10000)),
      ),
      page_token: Schema.optionalKey(Schema.String),
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListVolumesResponseContentSchema),
})

export const postVolumesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateVolumeRequestContentSchema),
  response: Schema.toStandardSchemaV1(VolumeInfoSchema),
})

export const getVolumesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumeInfoSchema),
})

export const deleteVolumesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const patchVolumesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateVolumeRequestContentSchema),
  response: Schema.toStandardSchemaV1(VolumeInfoSchema),
})

export const postTemporaryModelVersionCredentialsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GenerateTemporaryModelVersionCredentialSchema),
  response: Schema.toStandardSchemaV1(TemporaryCredentialsSchema),
})

export const postTemporaryTableCredentialsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GenerateTemporaryTableCredentialSchema),
  response: Schema.toStandardSchemaV1(TemporaryCredentialsSchema),
})

export const postTemporaryVolumeCredentialsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GenerateTemporaryVolumeCredentialSchema),
  response: Schema.toStandardSchemaV1(TemporaryCredentialsSchema),
})

export const getFunctionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalog_name: Schema.String,
      schema_name: Schema.String,
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(1000)),
      ),
      page_token: Schema.optionalKey(Schema.String),
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFunctionsResponseSchema),
})

export const postFunctionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateFunctionRequestSchema),
  response: Schema.toStandardSchemaV1(FunctionInfoSchema),
})

export const getFunctionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(FunctionInfoSchema),
})

export const deleteFunctionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const patchFunctionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateFunctionSchema),
  response: Schema.toStandardSchemaV1(FunctionInfoSchema),
})

export const getModelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalog_name: Schema.optionalKey(Schema.String),
      schema_name: Schema.optionalKey(Schema.String),
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(50)),
      ),
      page_token: Schema.optionalKey(Schema.String),
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRegisteredModelsResponseSchema),
})

export const postModelsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateRegisteredModelSchema),
  response: Schema.toStandardSchemaV1(RegisteredModelInfoSchema),
})

export const getModelsFullNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RegisteredModelInfoSchema),
})

export const deleteModelsFullNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const patchModelsFullNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateRegisteredModelSchema),
  response: Schema.toStandardSchemaV1(RegisteredModelInfoSchema),
})

export const postModelsVersionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateModelVersionSchema),
  response: Schema.toStandardSchemaV1(ModelVersionInfoSchema),
})

export const getModelsFullNameVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(50)),
      ),
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListModelVersionsResponseSchema),
})

export const getModelsFullNameVersionsVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      full_name: Schema.String,
      version: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelVersionInfoSchema),
})

export const deleteModelsFullNameVersionsVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      full_name: Schema.String,
      version: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const patchModelsFullNameVersionsVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      full_name: Schema.String,
      version: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateModelVersionSchema),
  response: Schema.toStandardSchemaV1(ModelVersionInfoSchema),
})

export const patchModelsFullNameVersionsVersionFinalizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      full_name: Schema.String,
      version: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FinalizeModelVersionSchema),
  response: Schema.toStandardSchemaV1(ModelVersionInfoSchema),
})

export const postTemporaryPathCredentialsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GenerateTemporaryPathCredentialSchema),
  response: Schema.toStandardSchemaV1(TemporaryCredentialsSchema),
})

export const getPermissionsSecurableTypeFullNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ securable_type: SecurableTypeSchema, full_name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ principal: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(PermissionsListSchema),
})

export const patchPermissionsSecurableTypeFullNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ securable_type: SecurableTypeSchema, full_name: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePermissionsSchema),
  response: Schema.toStandardSchemaV1(PermissionsListSchema),
})

export const getMetastoreSummaryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetMetastoreSummaryResponseSchema),
})

export const getCredentialsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(1000)),
      ),
      page_token: Schema.optionalKey(Schema.String),
      purpose: Schema.optionalKey(CredentialPurposeSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCredentialsResponseSchema),
})

export const postCredentialsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateCredentialRequestSchema),
  response: Schema.toStandardSchemaV1(CredentialInfoSchema),
})

export const getCredentialsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(CredentialInfoSchema),
})

export const deleteCredentialsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const patchCredentialsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateCredentialRequestSchema),
  response: Schema.toStandardSchemaV1(CredentialInfoSchema),
})

export const getExternalLocationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(1000)),
      ),
      page_token: Schema.optionalKey(Schema.String),
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListExternalLocationsResponseSchema),
})

export const postExternalLocationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateExternalLocationSchema),
  response: Schema.toStandardSchemaV1(ExternalLocationInfoSchema),
})

export const getExternalLocationsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_browse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExternalLocationInfoSchema),
})

export const deleteExternalLocationsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const patchExternalLocationsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateExternalLocationSchema),
  response: Schema.toStandardSchemaV1(ExternalLocationInfoSchema),
})

export const getDeltaPreviewCommitsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeltaGetCommitsSchema),
  response: Schema.toStandardSchemaV1(DeltaGetCommitsResponseSchema),
})

export const postDeltaPreviewCommitsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeltaCommitSchema),
  response: Schema.toStandardSchemaV1(DeltaCommitResponseSchema),
})

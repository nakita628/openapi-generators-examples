import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const SecurablePropertiesMapSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.string()),
    v.description('A map of key-value properties attached to the securable.'),
  ),
  v.metadata({ ref: 'SecurablePropertiesMap' }),
)

export type SecurablePropertiesMap = v.InferOutput<typeof SecurablePropertiesMapSchema>

export const VolumeTypeSchema = v.pipe(
  v.pipe(v.picklist(['MANAGED', 'EXTERNAL']), v.description('The type of the volume')),
  v.metadata({ ref: 'VolumeType' }),
)

export type VolumeType = v.InferOutput<typeof VolumeTypeSchema>

export const CreateVolumeRequestContentSchema = v.pipe(
  v.object({
    catalog_name: v.pipe(
      v.string(),
      v.description('The name of the catalog where the schema and the volume are'),
    ),
    schema_name: v.pipe(v.string(), v.description('The name of the schema where the volume is')),
    name: v.pipe(v.string(), v.description('The name of the volume')),
    volume_type: VolumeTypeSchema,
    comment: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)),
        v.description('The comment attached to the volume'),
      ),
    ),
    storage_location: v.optional(
      v.pipe(v.string(), v.description('The storage location of the volume')),
    ),
  }),
  v.metadata({ ref: 'CreateVolumeRequestContent' }),
)

export type CreateVolumeRequestContent = v.InferOutput<typeof CreateVolumeRequestContentSchema>

export const VolumeInfoSchema = v.pipe(
  v.partial(
    v.object({
      browse_only: v.pipe(
        v.boolean(),
        v.description(
          'True when the response contains only discovery metadata authorized by BROWSE.',
        ),
      ),
      catalog_name: v.pipe(
        v.string(),
        v.description('The name of the catalog where the schema and the volume are'),
      ),
      schema_name: v.pipe(v.string(), v.description('The name of the schema where the volume is')),
      name: v.pipe(v.string(), v.description('The name of the volume')),
      comment: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)),
        v.description('The comment attached to the volume'),
      ),
      owner: v.pipe(v.string(), v.description('The identifier of the user who owns the volume')),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this volume was created, in epoch milliseconds.'),
      ),
      created_by: v.pipe(
        v.string(),
        v.description('TThe identifier of the user who created the volume'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this volume was last modified, in epoch milliseconds.'),
      ),
      updated_by: v.pipe(
        v.string(),
        v.description('The identifier of the user who updated the volume last time'),
      ),
      volume_id: v.pipe(v.string(), v.description('Unique identifier of the volume')),
      volume_type: VolumeTypeSchema,
      storage_location: v.pipe(v.string(), v.description('The storage location of the volume')),
      full_name: v.pipe(
        v.string(),
        v.description(
          'Full name of volume, in form of __catalog_name__.__schema_name__.__volume_name__.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'VolumeInfo' }),
)

export type VolumeInfo = v.InferOutput<typeof VolumeInfoSchema>

export const ListVolumesResponseContentSchema = v.pipe(
  v.partial(
    v.object({
      volumes: v.array(VolumeInfoSchema),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request to retrieve the next page of results.\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListVolumesResponseContent' }),
)

export type ListVolumesResponseContent = v.InferOutput<typeof ListVolumesResponseContentSchema>

export const UpdateVolumeRequestContentSchema = v.pipe(
  v.partial(
    v.object({
      owner: v.pipe(
        v.string(),
        v.description('Username of the new owner. The user must already exist.'),
      ),
      comment: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)),
        v.description('The comment attached to the volume'),
      ),
      new_name: v.pipe(v.string(), v.description('New name for the volume.')),
    }),
  ),
  v.metadata({ ref: 'UpdateVolumeRequestContent' }),
)

export type UpdateVolumeRequestContent = v.InferOutput<typeof UpdateVolumeRequestContentSchema>

export const ColumnTypeNameSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Name of type (INT, STRUCT, MAP, etc.).'),
  ),
  v.metadata({ ref: 'ColumnTypeName' }),
)

export type ColumnTypeName = v.InferOutput<typeof ColumnTypeNameSchema>

export const ColumnInfoSchema = v.pipe(
  v.object({
    name: v.optional(v.pipe(v.string(), v.description('Name of Column.'))),
    type_text: v.optional(
      v.pipe(v.string(), v.description('Full data type specification as SQL/catalogString text.')),
    ),
    type_json: v.optional(
      v.pipe(v.string(), v.description('Full data type specification, JSON-serialized.')),
    ),
    type_name: v.optional(ColumnTypeNameSchema),
    type_precision: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Digits of precision; required for DecimalTypes.'),
      ),
    ),
    type_scale: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Digits to right of decimal; Required for DecimalTypes.'),
      ),
    ),
    type_interval_type: v.optional(v.pipe(v.string(), v.description('Format of IntervalType.'))),
    position: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Ordinal position of column (starting at position 0).'),
      ),
    ),
    comment: v.optional(
      v.pipe(v.string(), v.description('User-provided free-form text description.')),
    ),
    nullable: v.pipe(v.optional(v.boolean(), true), v.description('Whether field may be Null.')),
    partition_index: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Partition index for column.'),
      ),
    ),
  }),
  v.metadata({ ref: 'ColumnInfo' }),
)

export type ColumnInfo = v.InferOutput<typeof ColumnInfoSchema>

export const TableTypeSchema = v.pipe(
  v.picklist([
    'MANAGED',
    'EXTERNAL',
    'STREAMING_TABLE',
    'MATERIALIZED_VIEW',
    'METRIC_VIEW',
    'VIEW',
  ]),
  v.metadata({ ref: 'TableType' }),
)

export type TableType = v.InferOutput<typeof TableTypeSchema>

export const DataSourceFormatSchema = v.pipe(
  v.pipe(
    v.picklist(['DELTA', 'ICEBERG', 'CSV', 'JSON', 'AVRO', 'PARQUET', 'ORC', 'TEXT']),
    v.description('Data source format'),
  ),
  v.metadata({ ref: 'DataSourceFormat' }),
)

export type DataSourceFormat = v.InferOutput<typeof DataSourceFormatSchema>

export const TableDependencySchema = v.pipe(
  v.pipe(
    v.object({
      table_full_name: v.pipe(
        v.string(),
        v.description(
          'Full name of the dependent table, in the form of __catalog_name__.__schema_name__.__table_name__.',
        ),
      ),
    }),
    v.description('A table that is dependent on a SQL object.'),
  ),
  v.metadata({ ref: 'TableDependency' }),
)

export type TableDependency = v.InferOutput<typeof TableDependencySchema>

export const FunctionDependencySchema = v.pipe(
  v.pipe(
    v.object({
      function_full_name: v.pipe(
        v.string(),
        v.description(
          'Full name of the dependent function, in the form of __catalog_name__.__schema_name__.__function_name__.',
        ),
      ),
    }),
    v.description('A function that is dependent on a SQL object.'),
  ),
  v.metadata({ ref: 'FunctionDependency' }),
)

export type FunctionDependency = v.InferOutput<typeof FunctionDependencySchema>

export const DependencySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ table: TableDependencySchema, function: FunctionDependencySchema })),
    v.description(
      'A dependency of a SQL object. Either the __table__ field or the __function__ field must be defined.',
    ),
  ),
  v.metadata({ ref: 'Dependency' }),
)

export type Dependency = v.InferOutput<typeof DependencySchema>

export const DependencyListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dependencies: v.pipe(v.array(DependencySchema), v.description('Array of dependencies.')),
      }),
    ),
    v.description('A list of dependencies.'),
  ),
  v.metadata({ ref: 'DependencyList' }),
)

export type DependencyList = v.InferOutput<typeof DependencyListSchema>

export const TableInfoSchema = v.pipe(
  v.partial(
    v.object({
      browse_only: v.pipe(
        v.boolean(),
        v.description(
          'True when the response contains only discovery metadata authorized by BROWSE.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of table, relative to parent schema.')),
      catalog_name: v.pipe(v.string(), v.description('Name of parent catalog.')),
      schema_name: v.pipe(
        v.string(),
        v.description('Name of parent schema relative to its parent catalog.'),
      ),
      table_type: TableTypeSchema,
      data_source_format: DataSourceFormatSchema,
      columns: v.pipe(
        v.array(ColumnInfoSchema),
        v.description("The array of __ColumnInfo__ definitions of the table's columns."),
      ),
      storage_location: v.pipe(
        v.string(),
        v.description('Storage root URL for table (for **MANAGED**, **EXTERNAL** tables)'),
      ),
      comment: v.pipe(v.string(), v.description('User-provided free-form text description.')),
      properties: SecurablePropertiesMapSchema,
      owner: v.pipe(v.string(), v.description('Username of current owner of table.')),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this table was created, in epoch milliseconds.'),
      ),
      created_by: v.pipe(v.string(), v.description('Username of table creator.')),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this table was last modified, in epoch milliseconds.'),
      ),
      updated_by: v.pipe(
        v.string(),
        v.description('Username of user who last modified the table.'),
      ),
      table_id: v.pipe(v.string(), v.description('Unique identifier for the table.')),
      view_definition: v.pipe(
        v.string(),
        v.description(
          'Definition text for view-like table types such as VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, and METRIC_VIEW. The format depends on the table type (SQL for views, YAML for metric views).',
        ),
      ),
      view_dependencies: DependencyListSchema,
    }),
  ),
  v.metadata({ ref: 'TableInfo' }),
)

export type TableInfo = v.InferOutput<typeof TableInfoSchema>

export const CreateTableSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of table, relative to parent schema.')),
    catalog_name: v.pipe(v.string(), v.description('Name of parent catalog.')),
    schema_name: v.pipe(
      v.string(),
      v.description('Name of parent schema relative to its parent catalog.'),
    ),
    table_type: TableTypeSchema,
    data_source_format: v.optional(DataSourceFormatSchema),
    columns: v.pipe(
      v.array(ColumnInfoSchema),
      v.description("The array of __ColumnInfo__ definitions of the table's columns."),
    ),
    storage_location: v.optional(
      v.pipe(v.string(), v.description('Storage root URL for external table')),
    ),
    comment: v.optional(
      v.pipe(v.string(), v.description('User-provided free-form text description.')),
    ),
    properties: v.optional(SecurablePropertiesMapSchema),
    view_definition: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Definition text for view-like table types such as VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, and METRIC_VIEW. The format depends on the table type (SQL for views, YAML for metric views).',
        ),
      ),
    ),
    view_dependencies: v.optional(DependencyListSchema),
  }),
  v.metadata({ ref: 'CreateTable' }),
)

export type CreateTable = v.InferOutput<typeof CreateTableSchema>

export const StagingTableInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name of table, relative to parent schema.')),
      catalog_name: v.pipe(v.string(), v.description('Name of parent catalog.')),
      schema_name: v.pipe(
        v.string(),
        v.description('Name of parent schema relative to its parent catalog.'),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for the table.')),
      staging_location: v.pipe(v.string(), v.description('URI generated for the staging table')),
    }),
  ),
  v.metadata({ ref: 'StagingTableInfo' }),
)

export type StagingTableInfo = v.InferOutput<typeof StagingTableInfoSchema>

export const CreateStagingTableSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of table, relative to parent schema.')),
    catalog_name: v.pipe(v.string(), v.description('Name of parent catalog.')),
    schema_name: v.pipe(
      v.string(),
      v.description('Name of parent schema relative to its parent catalog.'),
    ),
  }),
  v.metadata({ ref: 'CreateStagingTable' }),
)

export type CreateStagingTable = v.InferOutput<typeof CreateStagingTableSchema>

export const ListTablesResponseSchema = v.pipe(
  v.partial(
    v.object({
      tables: v.pipe(
        v.array(TableInfoSchema),
        v.description('An array of table information objects.'),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListTablesResponse' }),
)

export type ListTablesResponse = v.InferOutput<typeof ListTablesResponseSchema>

export const SchemaInfoSchema = v.pipe(
  v.partial(
    v.object({
      browse_only: v.pipe(
        v.boolean(),
        v.description(
          'True when the response contains only discovery metadata authorized by BROWSE.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of schema, relative to parent catalog.')),
      catalog_name: v.pipe(v.string(), v.description('Name of parent catalog.')),
      comment: v.pipe(v.string(), v.description('User-provided free-form text description.')),
      properties: SecurablePropertiesMapSchema,
      full_name: v.pipe(
        v.string(),
        v.description('Full name of schema, in form of __catalog_name__.__schema_name__.'),
      ),
      owner: v.pipe(v.string(), v.description('Username of current owner of schema.')),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this schema was created, in epoch milliseconds.'),
      ),
      created_by: v.pipe(v.string(), v.description('Username of schema creator.')),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this schema was last modified, in epoch milliseconds.'),
      ),
      updated_by: v.pipe(v.string(), v.description('Username of user who last modified schema.')),
      schema_id: v.pipe(v.string(), v.description('Unique identifier for the schema.')),
      storage_root: v.pipe(
        v.string(),
        v.description(
          'Storage root URL for managed storage location of schema. This can be set when creating a\nschema. Example: s3://bucket/ucroot\n',
        ),
      ),
      storage_location: v.pipe(
        v.string(),
        v.description(
          'Storage Location URL (full path) for managed storage location of schema. This is an\nautomatically generated unique path under storage_root. If it is absent, managed\nsecurables under this schema will try to use storage_location of the parent catalog\ninstead. Example: s3://bucket/ucroot/__unitystorage/schemas/{schema_id}\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SchemaInfo' }),
)

export type SchemaInfo = v.InferOutput<typeof SchemaInfoSchema>

export const CreateSchemaSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of schema, relative to parent catalog.')),
    catalog_name: v.pipe(v.string(), v.description('Name of parent catalog.')),
    comment: v.optional(
      v.pipe(v.string(), v.description('User-provided free-form text description.')),
    ),
    properties: v.optional(SecurablePropertiesMapSchema),
    storage_root: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Storage root URL for managed storage location of schema. If not set, managed securables\nunder this schema will try to use the storage_location of the parent catalog instead.\nExample: s3://bucket/ucroot\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateSchema' }),
)

export type CreateSchema = v.InferOutput<typeof CreateSchemaSchema>

export const UpdateSchemaSchema = v.pipe(
  v.partial(
    v.object({
      owner: v.pipe(
        v.string(),
        v.description('Username of the new owner. The user must already exist.'),
      ),
      comment: v.pipe(v.string(), v.description('User-provided free-form text description.')),
      properties: SecurablePropertiesMapSchema,
      new_name: v.pipe(v.string(), v.description('New name for the schema.')),
    }),
  ),
  v.metadata({ ref: 'UpdateSchema' }),
)

export type UpdateSchema = v.InferOutput<typeof UpdateSchemaSchema>

export const ListSchemasResponseSchema = v.pipe(
  v.partial(
    v.object({
      schemas: v.pipe(
        v.array(SchemaInfoSchema),
        v.description('An array of schema information objects.'),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListSchemasResponse' }),
)

export type ListSchemasResponse = v.InferOutput<typeof ListSchemasResponseSchema>

export const CatalogInfoSchema = v.pipe(
  v.partial(
    v.object({
      browse_only: v.pipe(
        v.boolean(),
        v.description(
          'True when the response contains only discovery metadata authorized by BROWSE.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of catalog.')),
      comment: v.pipe(v.string(), v.description('User-provided free-form text description.')),
      properties: SecurablePropertiesMapSchema,
      owner: v.pipe(v.string(), v.description('Username of current owner of catalog.')),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this catalog was created, in epoch milliseconds.'),
      ),
      created_by: v.pipe(v.string(), v.description('Username of catalog creator.')),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this catalog was last modified, in epoch milliseconds.'),
      ),
      updated_by: v.pipe(v.string(), v.description('Username of user who last modified catalog.')),
      id: v.pipe(v.string(), v.description('Unique identifier for the catalog.')),
      storage_root: v.pipe(
        v.string(),
        v.description(
          'Storage root URL for managed storage location of catalog. This can be set when creating\na catalog. Example: s3://bucket/ucroot\n',
        ),
      ),
      storage_location: v.pipe(
        v.string(),
        v.description(
          'Storage Location URL (full path) for managed storage location of catalog. This is an\nautomatically generated unique path under storage_root.\nExample: s3://bucket/ucroot/__unitystorage/catalogs/{catalog_id}\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CatalogInfo' }),
)

export type CatalogInfo = v.InferOutput<typeof CatalogInfoSchema>

export const CreateCatalogSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of catalog.')),
    comment: v.optional(
      v.pipe(v.string(), v.description('User-provided free-form text description.')),
    ),
    properties: v.optional(SecurablePropertiesMapSchema),
    storage_root: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Storage root URL for managed storage location of catalog. Example: s3://bucket/ucroot\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateCatalog' }),
)

export type CreateCatalog = v.InferOutput<typeof CreateCatalogSchema>

export const UpdateCatalogSchema = v.pipe(
  v.partial(
    v.object({
      owner: v.pipe(
        v.string(),
        v.description('Username of the new owner. The user must already exist.'),
      ),
      comment: v.pipe(v.string(), v.description('User-provided free-form text description.')),
      properties: SecurablePropertiesMapSchema,
      new_name: v.pipe(v.string(), v.description('New name for the catalog.')),
    }),
  ),
  v.metadata({ ref: 'UpdateCatalog' }),
)

export type UpdateCatalog = v.InferOutput<typeof UpdateCatalogSchema>

export const ListCatalogsResponseSchema = v.pipe(
  v.partial(
    v.object({
      catalogs: v.pipe(
        v.array(CatalogInfoSchema),
        v.description('An array of catalog information objects.'),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListCatalogsResponse' }),
)

export type ListCatalogsResponse = v.InferOutput<typeof ListCatalogsResponseSchema>

export const FunctionParameterTypeSchema = v.pipe(
  v.pipe(v.picklist(['PARAM', 'COLUMN']), v.description('The type of function parameter.')),
  v.metadata({ ref: 'FunctionParameterType' }),
)

export type FunctionParameterType = v.InferOutput<typeof FunctionParameterTypeSchema>

export const FunctionParameterModeSchema = v.pipe(
  v.pipe(v.literal('IN'), v.description('The mode of the function parameter.')),
  v.metadata({ ref: 'FunctionParameterMode' }),
)

export type FunctionParameterMode = v.InferOutput<typeof FunctionParameterModeSchema>

export const FunctionParameterInfoSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of parameter.')),
    type_text: v.pipe(v.string(), v.description('Full data type spec, SQL/catalogString text.')),
    type_json: v.pipe(v.string(), v.description('Full data type spec, JSON-serialized.')),
    type_name: ColumnTypeNameSchema,
    type_precision: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Digits of precision; required on Create for DecimalTypes.'),
      ),
    ),
    type_scale: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Digits to right of decimal; Required on Create for DecimalTypes.'),
      ),
    ),
    type_interval_type: v.optional(v.pipe(v.string(), v.description('Format of IntervalType.'))),
    position: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Ordinal position of column (starting at position 0).'),
    ),
    parameter_mode: v.optional(FunctionParameterModeSchema),
    parameter_type: v.optional(FunctionParameterTypeSchema),
    parameter_default: v.optional(
      v.pipe(v.string(), v.description('Default value of the parameter.')),
    ),
    comment: v.optional(
      v.pipe(v.string(), v.description('User-provided free-form text description.')),
    ),
  }),
  v.metadata({ ref: 'FunctionParameterInfo' }),
)

export type FunctionParameterInfo = v.InferOutput<typeof FunctionParameterInfoSchema>

export const FunctionParameterInfosSchema = v.pipe(
  v.partial(
    v.object({
      parameters: v.pipe(
        v.array(FunctionParameterInfoSchema),
        v.description(
          "The array of __FunctionParameterInfo__ definitions of the function's parameters.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'FunctionParameterInfos' }),
)

export type FunctionParameterInfos = v.InferOutput<typeof FunctionParameterInfosSchema>

export const CreateFunctionSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of function, relative to parent schema.')),
    catalog_name: v.pipe(v.string(), v.description('Name of parent catalog.')),
    schema_name: v.pipe(
      v.string(),
      v.description('Name of parent schema relative to its parent catalog.'),
    ),
    input_params: FunctionParameterInfosSchema,
    data_type: ColumnTypeNameSchema,
    full_data_type: v.pipe(v.string(), v.description('Pretty printed function data type.')),
    return_params: v.optional(FunctionParameterInfosSchema),
    routine_body: v.pipe(
      v.picklist(['SQL', 'EXTERNAL']),
      v.description(
        'Function language. When **EXTERNAL** is used, the language of the routine function should be specified in the __external_language__ field, \nand the __return_params__ of the function cannot be used (as **TABLE** return type is not supported),\nand the __sql_data_access__ field must be **NO_SQL**.\n',
      ),
    ),
    routine_definition: v.pipe(v.string(), v.description('Function body.')),
    routine_dependencies: v.optional(DependencyListSchema),
    parameter_style: v.pipe(
      v.literal('S'),
      v.description('Function parameter style. **S** is the value for SQL.'),
    ),
    is_deterministic: v.pipe(v.boolean(), v.description('Whether the function is deterministic.')),
    sql_data_access: v.pipe(
      v.picklist(['CONTAINS_SQL', 'READS_SQL_DATA', 'NO_SQL']),
      v.description('Function SQL data access.'),
    ),
    is_null_call: v.pipe(v.boolean(), v.description('Function null call.')),
    security_type: v.pipe(v.literal('DEFINER'), v.description('Function security type.')),
    specific_name: v.pipe(
      v.string(),
      v.description('Specific name of the function; Reserved for future use.'),
    ),
    comment: v.optional(
      v.pipe(v.string(), v.description('User-provided free-form text description.')),
    ),
    properties: v.optional(
      v.pipe(
        v.string(),
        v.description('JSON-serialized key-value pair map, encoded (escaped) as a string.'),
      ),
    ),
    external_language: v.optional(
      v.pipe(v.string(), v.description('External language of the function.')),
    ),
  }),
  v.metadata({ ref: 'CreateFunction' }),
)

export type CreateFunction = v.InferOutput<typeof CreateFunctionSchema>

export const CreateFunctionRequestSchema = v.pipe(
  v.object({ function_info: CreateFunctionSchema }),
  v.metadata({ ref: 'CreateFunctionRequest' }),
)

export type CreateFunctionRequest = v.InferOutput<typeof CreateFunctionRequestSchema>

export const UpdateFunctionSchema = v.pipe(
  v.object({
    owner: v.pipe(
      v.string(),
      v.description(
        'Username of the new owner. Only a metastore admin can transfer a function to another user.',
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateFunction' }),
)

export type UpdateFunction = v.InferOutput<typeof UpdateFunctionSchema>

export const UpdateTableSchema = v.pipe(
  v.object({
    owner: v.pipe(
      v.string(),
      v.description(
        'Username of the new owner. Only a metastore admin can transfer a view to another user.',
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateTable' }),
)

export type UpdateTable = v.InferOutput<typeof UpdateTableSchema>

export const FunctionInfoSchema = v.pipe(
  v.partial(
    v.object({
      browse_only: v.pipe(
        v.boolean(),
        v.description(
          'True when the response contains only discovery metadata authorized by BROWSE.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of function, relative to parent schema.')),
      catalog_name: v.pipe(v.string(), v.description('Name of parent catalog.')),
      schema_name: v.pipe(
        v.string(),
        v.description('Name of parent schema relative to its parent catalog.'),
      ),
      input_params: FunctionParameterInfosSchema,
      data_type: ColumnTypeNameSchema,
      full_data_type: v.pipe(v.string(), v.description('Pretty printed function data type.')),
      return_params: FunctionParameterInfosSchema,
      routine_body: v.pipe(
        v.picklist(['SQL', 'EXTERNAL']),
        v.description(
          'Function language. When **EXTERNAL** is used, the language of the routine function should be specified in the __external_language__ field, \nand the __return_params__ of the function cannot be used (as **TABLE** return type is not supported),\nand the __sql_data_access__ field must be **NO_SQL**.\n',
        ),
      ),
      routine_definition: v.pipe(v.string(), v.description('Function body.')),
      routine_dependencies: DependencyListSchema,
      parameter_style: v.pipe(
        v.literal('S'),
        v.description('Function parameter style. **S** is the value for SQL.'),
      ),
      is_deterministic: v.pipe(
        v.boolean(),
        v.description('Whether the function is deterministic.'),
      ),
      sql_data_access: v.pipe(
        v.picklist(['CONTAINS_SQL', 'READS_SQL_DATA', 'NO_SQL']),
        v.description('Function SQL data access.'),
      ),
      is_null_call: v.pipe(v.boolean(), v.description('Function null call.')),
      security_type: v.pipe(v.literal('DEFINER'), v.description('Function security type.')),
      specific_name: v.pipe(
        v.string(),
        v.description('Specific name of the function; Reserved for future use.'),
      ),
      comment: v.pipe(v.string(), v.description('User-provided free-form text description.')),
      properties: v.pipe(
        v.string(),
        v.description('JSON-serialized key-value pair map, encoded (escaped) as a string.'),
      ),
      full_name: v.pipe(
        v.string(),
        v.description(
          'Full name of function, in form of __catalog_name__.__schema_name__.__function__name__',
        ),
      ),
      owner: v.pipe(v.string(), v.description('Username of current owner of function.')),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this function was created, in epoch milliseconds.'),
      ),
      created_by: v.pipe(v.string(), v.description('Username of function creator.')),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this function was last updated, in epoch milliseconds.'),
      ),
      updated_by: v.pipe(v.string(), v.description('Username of user who last modified function.')),
      function_id: v.pipe(v.string(), v.description('Id of Function, relative to parent schema.')),
      external_language: v.pipe(v.string(), v.description('External language of the function.')),
    }),
  ),
  v.metadata({ ref: 'FunctionInfo' }),
)

export type FunctionInfo = v.InferOutput<typeof FunctionInfoSchema>

export const ListFunctionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      functions: v.pipe(
        v.array(FunctionInfoSchema),
        v.description('An array of function information objects.'),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListFunctionsResponse' }),
)

export type ListFunctionsResponse = v.InferOutput<typeof ListFunctionsResponseSchema>

export const ModelVersionOperationSchema = v.pipe(
  v.picklist(['UNKNOWN_MODEL_VERSION_OPERATION', 'READ_MODEL_VERSION', 'READ_WRITE_MODEL_VERSION']),
  v.metadata({ ref: 'ModelVersionOperation' }),
)

export type ModelVersionOperation = v.InferOutput<typeof ModelVersionOperationSchema>

export const GenerateTemporaryModelVersionCredentialSchema = v.pipe(
  v.pipe(
    v.object({
      catalog_name: v.pipe(
        v.string(),
        v.description(
          'Catalog name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
        ),
      ),
      schema_name: v.pipe(
        v.string(),
        v.description(
          'Schema name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
        ),
      ),
      model_name: v.pipe(
        v.string(),
        v.description(
          'Model name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
        ),
      ),
      version: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Model version for which temporary credentials are generated.\n'),
      ),
      operation: ModelVersionOperationSchema,
    }),
    v.metadata({
      examples: [
        {
          catalog_name: 'catalog_name',
          schema_name: 'schema_name',
          model_name: 'model_name',
          version: 'version',
          operation: null,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'GenerateTemporaryModelVersionCredential' }),
)

export type GenerateTemporaryModelVersionCredential = v.InferOutput<
  typeof GenerateTemporaryModelVersionCredentialSchema
>

export const TableOperationSchema = v.pipe(
  v.picklist(['UNKNOWN_TABLE_OPERATION', 'READ', 'READ_WRITE']),
  v.metadata({ ref: 'TableOperation' }),
)

export type TableOperation = v.InferOutput<typeof TableOperationSchema>

export const GenerateTemporaryTableCredentialSchema = v.pipe(
  v.pipe(
    v.object({
      table_id: v.pipe(
        v.string(),
        v.description(
          'Table id for which temporary credentials are generated. \nCan be obtained from tables/{full_name} (get table info) API.\n',
        ),
      ),
      operation: TableOperationSchema,
    }),
    v.metadata({ examples: [{ table_id: 'table_id', operation: null }] }),
  ),
  v.metadata({ ref: 'GenerateTemporaryTableCredential' }),
)

export type GenerateTemporaryTableCredential = v.InferOutput<
  typeof GenerateTemporaryTableCredentialSchema
>

export const AwsCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      access_key_id: v.pipe(
        v.string(),
        v.description('The access key ID that identifies the temporary credentials.'),
      ),
      secret_access_key: v.pipe(
        v.string(),
        v.description('The secret access key that can be used to sign AWS API requests.'),
      ),
      session_token: v.pipe(
        v.string(),
        v.description(
          'The token that users must pass to AWS API to use the temporary credentials.',
        ),
      ),
      s3_endpoint: v.pipe(
        v.string(),
        v.description(
          'EXPERIMENTAL. The S3 API endpoint to send requests for the path to, set when the path is on S3-compatible storage. It is the `s3_endpoint` of the storage credential of the external location covering the path. Requests to it always use path-style addressing. Absent for AWS S3. When that credential does not vend keys, this and `s3_region` are the only fields set. A client that does not support this field must not use the credentials, and must not send their requests to AWS S3.',
        ),
      ),
      s3_region: v.pipe(
        v.string(),
        v.description(
          "EXPERIMENTAL. The region to sign S3 requests with, set together with `s3_endpoint`. Unity Catalog asks the storage for the bucket's region, and uses `us-east-1` if it does not say.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AwsCredentials' }),
)

export type AwsCredentials = v.InferOutput<typeof AwsCredentialsSchema>

export const AzureUserDelegationSASSchema = v.pipe(
  v.partial(v.object({ sas_token: v.pipe(v.string(), v.description('Azure SAS Token')) })),
  v.metadata({ ref: 'AzureUserDelegationSAS' }),
)

export type AzureUserDelegationSAS = v.InferOutput<typeof AzureUserDelegationSASSchema>

export const GcpOauthTokenSchema = v.pipe(
  v.partial(v.object({ oauth_token: v.pipe(v.string(), v.description('Gcp Token')) })),
  v.metadata({ ref: 'GcpOauthToken' }),
)

export type GcpOauthToken = v.InferOutput<typeof GcpOauthTokenSchema>

export const VolumeOperationSchema = v.pipe(
  v.picklist(['UNKNOWN_VOLUME_OPERATION', 'READ_VOLUME', 'WRITE_VOLUME']),
  v.metadata({ ref: 'VolumeOperation' }),
)

export type VolumeOperation = v.InferOutput<typeof VolumeOperationSchema>

export const GenerateTemporaryVolumeCredentialSchema = v.pipe(
  v.object({
    volume_id: v.pipe(
      v.string(),
      v.description(
        'Volume id for which temporary credentials are generated. \nCan be obtained from volumes/{full_name} (get volume info) API.\n',
      ),
    ),
    operation: VolumeOperationSchema,
  }),
  v.metadata({ ref: 'GenerateTemporaryVolumeCredential' }),
)

export type GenerateTemporaryVolumeCredential = v.InferOutput<
  typeof GenerateTemporaryVolumeCredentialSchema
>

export const RegisteredModelInfoSchema = v.pipe(
  v.partial(
    v.object({
      browse_only: v.pipe(
        v.boolean(),
        v.description(
          'True when the response contains only discovery metadata authorized by BROWSE.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the registered model')),
      catalog_name: v.pipe(
        v.string(),
        v.description('The name of the catalog where the schema and the registered model reside'),
      ),
      schema_name: v.pipe(
        v.string(),
        v.description('The name of the schema where the registered model resides'),
      ),
      storage_location: v.pipe(
        v.string(),
        v.description(
          'The storage location on the cloud under which model version data files are stored',
        ),
      ),
      full_name: v.pipe(
        v.string(),
        v.description('The three-level (fully qualified) name of the registered model'),
      ),
      comment: v.pipe(v.string(), v.description('The comment attached to the registered model')),
      owner: v.pipe(
        v.string(),
        v.description('The identifier of the user who owns the registered model'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Creation timestamp of the registered model in milliseconds since the Unix epoch',
        ),
      ),
      created_by: v.pipe(
        v.string(),
        v.description('The identifier of the user who created the registered model'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Last-update timestamp of the registered model in milliseconds since the Unix epoch',
        ),
      ),
      updated_by: v.pipe(
        v.string(),
        v.description('The identifier of the user who updated the registered model last time'),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for the registered model.')),
    }),
  ),
  v.metadata({ ref: 'RegisteredModelInfo' }),
)

export type RegisteredModelInfo = v.InferOutput<typeof RegisteredModelInfoSchema>

export const ModelVersionStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
      'MODEL_VERSION_STATUS_UNKNOWN',
      'PENDING_REGISTRATION',
      'FAILED_REGISTRATION',
      'READY',
    ]),
    v.description('All possible model version statuses.'),
  ),
  v.metadata({ ref: 'ModelVersionStatus' }),
)

export type ModelVersionStatus = v.InferOutput<typeof ModelVersionStatusSchema>

export const ModelVersionInfoSchema = v.pipe(
  v.partial(
    v.object({
      model_name: v.pipe(
        v.string(),
        v.description(
          'The name of the parent registered model of the model version, relative to parent schema',
        ),
      ),
      catalog_name: v.pipe(
        v.string(),
        v.description('The name of the catalog containing the model version'),
      ),
      schema_name: v.pipe(
        v.string(),
        v.description(
          'The name of the schema containing the model version, relative to parent catalog',
        ),
      ),
      version: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Integer model version number, used to reference the model version in API requests.',
        ),
      ),
      source: v.pipe(
        v.string(),
        v.description(
          'URI indicating the location of the source artifacts (files) for the model version',
        ),
      ),
      run_id: v.pipe(
        v.string(),
        v.description('The run id used by the ML package that generated the model.'),
      ),
      status: ModelVersionStatusSchema,
      storage_location: v.pipe(
        v.string(),
        v.description(
          'The storage location on the cloud under which model version data files are stored',
        ),
      ),
      comment: v.pipe(v.string(), v.description('The comment attached to the model version')),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this model version was created, in epoch milliseconds.'),
      ),
      created_by: v.pipe(
        v.string(),
        v.description('The identifier of the user who created the model version'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this model version was last modified, in epoch milliseconds.'),
      ),
      updated_by: v.pipe(
        v.string(),
        v.description('The identifier of the user who updated the model version last time'),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for the model version.')),
    }),
  ),
  v.metadata({ ref: 'ModelVersionInfo' }),
)

export type ModelVersionInfo = v.InferOutput<typeof ModelVersionInfoSchema>

export const CreateRegisteredModelSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of model, relative to parent schema.')),
    catalog_name: v.pipe(v.string(), v.description('Name of parent catalog.')),
    schema_name: v.pipe(
      v.string(),
      v.description('Name of parent schema relative to its parent catalog.'),
    ),
    comment: v.optional(
      v.pipe(v.string(), v.description('User-provided free-form text description.')),
    ),
  }),
  v.metadata({ ref: 'CreateRegisteredModel' }),
)

export type CreateRegisteredModel = v.InferOutput<typeof CreateRegisteredModelSchema>

export const UpdateRegisteredModelSchema = v.pipe(
  v.partial(
    v.object({
      owner: v.pipe(
        v.string(),
        v.description(
          'Username of the new owner. Only a metastore admin can transfer a model to another user.',
        ),
      ),
      comment: v.pipe(v.string(), v.description('User-provided free-form text description.')),
      new_name: v.pipe(v.string(), v.description('New name for the model.')),
    }),
  ),
  v.metadata({ ref: 'UpdateRegisteredModel' }),
)

export type UpdateRegisteredModel = v.InferOutput<typeof UpdateRegisteredModelSchema>

export const ListRegisteredModelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      registered_models: v.pipe(
        v.array(RegisteredModelInfoSchema),
        v.description('An array of model information objects.'),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListRegisteredModelsResponse' }),
)

export type ListRegisteredModelsResponse = v.InferOutput<typeof ListRegisteredModelsResponseSchema>

export const CreateModelVersionSchema = v.pipe(
  v.object({
    model_name: v.pipe(
      v.string(),
      v.description('Name of registered model, relative to parent schema.'),
    ),
    catalog_name: v.pipe(v.string(), v.description('Name of parent catalog.')),
    schema_name: v.pipe(
      v.string(),
      v.description('Name of parent schema relative to its parent catalog.'),
    ),
    source: v.pipe(
      v.string(),
      v.description('URI indicating the location of the source model artifacts.'),
    ),
    run_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The run id used by the ML package that generated the model.'),
      ),
    ),
    comment: v.optional(
      v.pipe(v.string(), v.description('User-provided free-form text description.')),
    ),
  }),
  v.metadata({ ref: 'CreateModelVersion' }),
)

export type CreateModelVersion = v.InferOutput<typeof CreateModelVersionSchema>

export const UpdateModelVersionSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.pipe(v.string(), v.description('User-provided free-form text description.')),
    }),
  ),
  v.metadata({ ref: 'UpdateModelVersion' }),
)

export type UpdateModelVersion = v.InferOutput<typeof UpdateModelVersionSchema>

export const ListModelVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      model_versions: v.pipe(
        v.array(ModelVersionInfoSchema),
        v.description('An array of model version information objects.'),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListModelVersionsResponse' }),
)

export type ListModelVersionsResponse = v.InferOutput<typeof ListModelVersionsResponseSchema>

export const FinalizeModelVersionSchema = v.pipe(
  v.object({
    full_name: v.pipe(
      v.string(),
      v.description('The full name of the registered model to finalize.'),
    ),
    version: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Version number of the version to finalize.'),
    ),
  }),
  v.metadata({ ref: 'FinalizeModelVersion' }),
)

export type FinalizeModelVersion = v.InferOutput<typeof FinalizeModelVersionSchema>

export const PathOperationSchema = v.pipe(
  v.picklist(['UNKNOWN_PATH_OPERATION', 'PATH_READ', 'PATH_READ_WRITE', 'PATH_CREATE_TABLE']),
  v.metadata({ ref: 'PathOperation' }),
)

export type PathOperation = v.InferOutput<typeof PathOperationSchema>

export const GenerateTemporaryPathCredentialSchema = v.pipe(
  v.object({
    url: v.pipe(
      v.string(),
      v.description(
        'The URL of the storage path for which temporary credentials need to be generated.',
      ),
    ),
    operation: PathOperationSchema,
  }),
  v.metadata({ ref: 'GenerateTemporaryPathCredential' }),
)

export type GenerateTemporaryPathCredential = v.InferOutput<
  typeof GenerateTemporaryPathCredentialSchema
>

export const TemporaryCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      aws_temp_credentials: AwsCredentialsSchema,
      azure_user_delegation_sas: AzureUserDelegationSASSchema,
      gcp_oauth_token: GcpOauthTokenSchema,
      expiration_time: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Server time when the credential will expire, in epoch milliseconds.\nThe API client is advised to cache the credential given this expiration time.\nEXPERIMENTAL: for S3-compatible storage without `assume_role`, it is a refetch time an\nhour ahead, not when the keys expire: a vended key pair stays valid until the storage\nrotates or revokes it, and a vend without keys has none to expire. A running client\nneed not fetch again then; the UC Hadoop connector picks up a changed endpoint on its\nfirst table load after this time.\n',
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The normalized URL of the storage path the temporary credential was generated for.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TemporaryCredentials' }),
)

export type TemporaryCredentials = v.InferOutput<typeof TemporaryCredentialsSchema>

export const PrincipalTypeSchema = v.pipe(
  v.pipe(v.picklist(['USER', 'GROUP']), v.description('The type of the principal.')),
  v.metadata({ ref: 'PrincipalType' }),
)

export type PrincipalType = v.InferOutput<typeof PrincipalTypeSchema>

export const SecurableTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'metastore',
      'catalog',
      'schema',
      'table',
      'function',
      'volume',
      'registered_model',
      'external_location',
      'credential',
    ]),
    v.description('The type of the resource.'),
  ),
  v.metadata({ ref: 'SecurableType' }),
)

export type SecurableType = v.InferOutput<typeof SecurableTypeSchema>

export const PrivilegeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The privilege to grant.'),
  ),
  v.metadata({ ref: 'Privilege' }),
)

export type Privilege = v.InferOutput<typeof PrivilegeSchema>

export const PermissionsChangeSchema = v.pipe(
  v.object({
    principal: v.pipe(v.string(), v.description('The principal whose privileges we are changing.')),
    add: v.pipe(v.array(PrivilegeSchema), v.description('The set of privileges to add.')),
    remove: v.pipe(v.array(PrivilegeSchema), v.description('The set of privileges to remove.')),
  }),
  v.metadata({ ref: 'PermissionsChange' }),
)

export type PermissionsChange = v.InferOutput<typeof PermissionsChangeSchema>

export const UpdatePermissionsSchema = v.pipe(
  v.object({
    changes: v.pipe(
      v.array(PermissionsChangeSchema),
      v.description('Array of permissions change objects.'),
    ),
  }),
  v.metadata({ ref: 'UpdatePermissions' }),
)

export type UpdatePermissions = v.InferOutput<typeof UpdatePermissionsSchema>

export const PrivilegeAssignmentSchema = v.pipe(
  v.object({
    principal: v.pipe(
      v.string(),
      v.description('The principal (user email address or group name).'),
    ),
    privileges: v.pipe(
      v.array(PrivilegeSchema),
      v.description('The privileges assigned to the principal.'),
    ),
  }),
  v.metadata({ ref: 'PrivilegeAssignment' }),
)

export type PrivilegeAssignment = v.InferOutput<typeof PrivilegeAssignmentSchema>

export const PermissionsListSchema = v.pipe(
  v.object({
    privilege_assignments: v.pipe(
      v.array(PrivilegeAssignmentSchema),
      v.description('The privileges assigned to each principal.'),
    ),
  }),
  v.metadata({ ref: 'PermissionsList' }),
)

export type PermissionsList = v.InferOutput<typeof PermissionsListSchema>

export const GetMetastoreSummaryResponseSchema = v.pipe(
  v.partial(
    v.object({
      metastore_id: v.pipe(v.string(), v.description('Unique identifier of the metastore.')),
    }),
  ),
  v.metadata({ ref: 'GetMetastoreSummaryResponse' }),
)

export type GetMetastoreSummaryResponse = v.InferOutput<typeof GetMetastoreSummaryResponseSchema>

export const AwsIamRoleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The Amazon Resource Name (ARN) of the AWS IAM role used to vend temporary credentials.',
    ),
  ),
  v.metadata({ ref: 'AwsIamRoleArn' }),
)

export type AwsIamRoleArn = v.InferOutput<typeof AwsIamRoleArnSchema>

export const AwsIamRoleResponseSchema = v.pipe(
  v.object({
    role_arn: AwsIamRoleArnSchema,
    unity_catalog_iam_arn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Amazon Resource Name (ARN) of the AWS IAM used by the Unity Catalog Server. This is the identity that is going to assume the AWS IAM role.',
        ),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The external ID used in role assumption to prevent confused deputy problem.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AwsIamRoleResponse' }),
)

export type AwsIamRoleResponse = v.InferOutput<typeof AwsIamRoleResponseSchema>

export const S3CompatibleS3EndpointSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'EXPERIMENTAL. S3 API endpoint of the S3-compatible storage, for example\n`https://minio.example.com:9000`: an http or https URL with a host, and without user info, a\nquery or a fragment; other values fail with `INVALID_ARGUMENT`. Credential vending returns\nit with the region engines need to reach the storage; requests to it use path-style\naddressing.\n',
    ),
  ),
  v.metadata({ ref: 'S3CompatibleS3Endpoint' }),
)

export type S3CompatibleS3Endpoint = v.InferOutput<typeof S3CompatibleS3EndpointSchema>

export const S3AssumeRoleSchema = v.pipe(
  v.pipe(
    v.object({
      sts_endpoint: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "EXPERIMENTAL. STS endpoint of the storage to call AssumeRole on, for example\n`https://minio.example.com:9000`: an http or https URL with a host, and without user\ninfo, a query or a fragment; other values fail with `INVALID_ARGUMENT`. Absent when not\nset: AssumeRole then goes to the credential's `s3_endpoint`, so a change of\n`s3_endpoint` moves it too.\n",
          ),
        ),
      ),
      role_arn: v.pipe(v.string(), v.description('EXPERIMENTAL. The role to assume.')),
      sts_region: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "EXPERIMENTAL. The region to sign the AssumeRole request with, of letters, digits, '.',\n'_' and '-'. If not set, the region of the S3-compatible storage holding the requested\npath is used.\n",
          ),
        ),
      ),
    }),
    v.description(
      "EXPERIMENTAL. AssumeRole on the STS of S3-compatible storage, signed with the credential's\nkey pair; see `S3CompatibleRequest`.\n",
    ),
  ),
  v.metadata({ ref: 'S3AssumeRole' }),
)

export type S3AssumeRole = v.InferOutput<typeof S3AssumeRoleSchema>

export const S3CompatibleResponseSchema = v.pipe(
  v.pipe(
    v.object({
      s3_endpoint: S3CompatibleS3EndpointSchema,
      access_key_id: v.pipe(v.string(), v.description('EXPERIMENTAL. The access key ID.')),
      assume_role: v.optional(S3AssumeRoleSchema),
    }),
    v.description(
      'EXPERIMENTAL. An `s3_compatible` storage credential as returned, without its write-only\n`secret_access_key`; see `S3CompatibleRequest`.\n',
    ),
  ),
  v.metadata({ ref: 'S3CompatibleResponse' }),
)

export type S3CompatibleResponse = v.InferOutput<typeof S3CompatibleResponseSchema>

export const CredentialPurposeSchema = v.pipe(
  v.literal('STORAGE'),
  v.metadata({ ref: 'CredentialPurpose' }),
)

export type CredentialPurpose = v.InferOutput<typeof CredentialPurposeSchema>

export const CredentialInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The credential name. The name must be unique within the metastore.'),
      ),
      aws_iam_role: AwsIamRoleResponseSchema,
      s3_compatible: S3CompatibleResponseSchema,
      comment: v.pipe(v.string(), v.description('Comment associated with the credential.')),
      owner: v.pipe(v.string(), v.description('Username of current owner of credential.')),
      full_name: v.pipe(v.string(), v.description('The full name of the credential.')),
      id: v.pipe(v.string(), v.description('The unique identifier of the credential.')),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this Credential was created, in epoch milliseconds.'),
      ),
      created_by: v.pipe(v.string(), v.description('Username of credential creator.')),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this credential was last modified, in epoch milliseconds.'),
      ),
      updated_by: v.pipe(
        v.string(),
        v.description('Username of user who last modified the credential.'),
      ),
      purpose: CredentialPurposeSchema,
    }),
  ),
  v.metadata({ ref: 'CredentialInfo' }),
)

export type CredentialInfo = v.InferOutput<typeof CredentialInfoSchema>

export const AwsIamRoleRequestSchema = v.pipe(
  v.object({ role_arn: AwsIamRoleArnSchema }),
  v.metadata({ ref: 'AwsIamRoleRequest' }),
)

export type AwsIamRoleRequest = v.InferOutput<typeof AwsIamRoleRequestSchema>

export const S3CompatibleRequestSchema = v.pipe(
  v.pipe(
    v.object({
      s3_endpoint: S3CompatibleS3EndpointSchema,
      access_key_id: v.pipe(v.string(), v.description('EXPERIMENTAL. The access key ID.')),
      secret_access_key: v.pipe(
        v.string(),
        v.description('EXPERIMENTAL. The secret access key. Write-only; never returned.'),
      ),
      assume_role: v.optional(S3AssumeRoleSchema),
    }),
    v.description(
      "EXPERIMENTAL. Available only when the server property `server.s3-compatible-storage.enabled`\nis `true`; otherwise a create or update request that sets one, and vending for paths under\none, fail with `INVALID_ARGUMENT`. Access key pair of S3-compatible storage, and the\nstorage's S3 endpoint. With `assume_role`, the key pair signs AssumeRole on the storage's\nSTS, and Unity Catalog vends the resulting short-lived credentials scoped to the requested\npath and privilege. Without `assume_role`, the key pair is the only identity, and the\nserver property `server.s3-compatible-storage.static-key-vending` decides what clients\nreceive:\n * `endpoint-only` (default): the S3 endpoint and region, but no keys. The server uses the\n   key pair for its own storage access; engines bring their own keys. Its\n   `expiration_time`, an hour ahead, tells engines when they may fetch again, to pick up a\n   changed endpoint; one that does not, such as the UC Hadoop connector, picks it up on\n   its first table load after that time.\n * `static-key`: the key pair itself. Its `expiration_time`, an hour ahead, only\n   tells engines when to fetch credentials again, so that they pick up an updated key pair:\n   the key pair stays valid until the storage rotates or revokes it, and changing Unity\n   Catalog permissions does not revoke a key pair already vended. The storage applies the\n   key pair's own permissions rather than the requested path and privilege. The Iceberg REST\n   table config carries no expiration, so Iceberg clients keep the key pair until they\n   load the table again.\nPaths stay `s3://<bucket>/<path>` everywhere: a path reaches the storage of the credential\nof the external location covering it. External locations cannot overlap, so each path has\none storage, and one bucket name can be on several storage systems under different\nlocations. An update replaces the whole object (see `updateCredential`); changing the\nendpoint moves every path under the credential's locations, for example to the storage's new\nhost name.\n",
    ),
  ),
  v.metadata({ ref: 'S3CompatibleRequest' }),
)

export type S3CompatibleRequest = v.InferOutput<typeof S3CompatibleRequestSchema>

export const CreateCredentialRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The credential name. The name must be unique within the metastore.'),
    ),
    comment: v.optional(
      v.pipe(v.string(), v.description('Comment associated with the credential.')),
    ),
    aws_iam_role: v.optional(AwsIamRoleRequestSchema),
    s3_compatible: v.optional(S3CompatibleRequestSchema),
    purpose: CredentialPurposeSchema,
  }),
  v.metadata({ ref: 'CreateCredentialRequest' }),
)

export type CreateCredentialRequest = v.InferOutput<typeof CreateCredentialRequestSchema>

export const UpdateCredentialRequestSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.pipe(v.string(), v.description('Comment associated with the credential.')),
      owner: v.pipe(
        v.string(),
        v.description('Username of the new owner. The user must already exist.'),
      ),
      aws_iam_role: AwsIamRoleRequestSchema,
      s3_compatible: S3CompatibleRequestSchema,
      new_name: v.pipe(v.string(), v.description('New name for the credential.')),
    }),
  ),
  v.metadata({ ref: 'UpdateCredentialRequest' }),
)

export type UpdateCredentialRequest = v.InferOutput<typeof UpdateCredentialRequestSchema>

export const ListCredentialsResponseSchema = v.pipe(
  v.partial(
    v.object({
      credentials: v.pipe(
        v.array(CredentialInfoSchema),
        v.description('An array of credential information objects.'),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListCredentialsResponse' }),
)

export type ListCredentialsResponse = v.InferOutput<typeof ListCredentialsResponseSchema>

export const ExternalLocationInfoSchema = v.pipe(
  v.partial(
    v.object({
      browse_only: v.pipe(
        v.boolean(),
        v.description(
          'True when the response contains only discovery metadata authorized by BROWSE.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the external location.')),
      id: v.pipe(v.string(), v.description('Unique identifier for the external location.')),
      url: v.pipe(v.string(), v.description('Path URL of the external location.')),
      credential_name: v.pipe(
        v.string(),
        v.description(
          'Name of the storage credential used with this location. Omitted when the credential no longer exists, for example after it was force-deleted. Updating the external location with a new credential_name repairs it.',
        ),
      ),
      comment: v.pipe(v.string(), v.description('User-provided free-form text description.')),
      owner: v.pipe(v.string(), v.description('The owner of the external location.')),
      credential_id: v.pipe(
        v.string(),
        v.description("Unique ID of the location's storage credential."),
      ),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time at which this external location was created, in epoch milliseconds.'),
      ),
      created_by: v.pipe(v.string(), v.description('Username of external location creator.')),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Time at which external location this was last modified, in epoch milliseconds.',
        ),
      ),
      updated_by: v.pipe(
        v.string(),
        v.description('Username of user who last modified the external location.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ExternalLocationInfo' }),
)

export type ExternalLocationInfo = v.InferOutput<typeof ExternalLocationInfoSchema>

export const CreateExternalLocationSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the external location.')),
    url: v.pipe(v.string(), v.description('Path URL of the external location.')),
    credential_name: v.pipe(
      v.string(),
      v.description('Name of the storage credential used with this location.'),
    ),
    comment: v.optional(
      v.pipe(v.string(), v.description('User-provided free-form text description.')),
    ),
  }),
  v.metadata({ ref: 'CreateExternalLocation' }),
)

export type CreateExternalLocation = v.InferOutput<typeof CreateExternalLocationSchema>

export const UpdateExternalLocationSchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(v.string(), v.description('Path URL of the external location.')),
      credential_name: v.pipe(
        v.string(),
        v.description(
          'Name of the storage credential used with this location. Setting it on an external location whose credential was force-deleted repairs the location.',
        ),
      ),
      comment: v.pipe(v.string(), v.description('User-provided free-form text description.')),
      owner: v.pipe(
        v.string(),
        v.description('Username of the new owner. The user must already exist.'),
      ),
      new_name: v.pipe(v.string(), v.description('New name for the external location.')),
      force: v.pipe(
        v.boolean(),
        v.description('Force the url change even if the external location is in use.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateExternalLocation' }),
)

export type UpdateExternalLocation = v.InferOutput<typeof UpdateExternalLocationSchema>

export const ListExternalLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      external_locations: v.pipe(
        v.array(ExternalLocationInfoSchema),
        v.description('An array of external locations.'),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'Opaque token to retrieve the next page of results. Absent if there are no more pages. __page_token__ should be set to this value for the next request (for the next page of results).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListExternalLocationsResponse' }),
)

export type ListExternalLocationsResponse = v.InferOutput<
  typeof ListExternalLocationsResponseSchema
>

export const DeltaCommitInfoSchema = v.pipe(
  v.pipe(
    v.object({
      version: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The version of this commit.'),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The timestamp for when the commit was made. This is the in-commit timestamp as produced by the Delta client writing to the table.',
        ),
      ),
      file_name: v.pipe(v.string(), v.description('The filename of the UUID-based commit file.')),
      file_size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The size of the commit file in bytes.'),
      ),
      file_modification_timestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The modification time of the commit file. This is the mod time of the file as written to the file system.',
        ),
      ),
    }),
    v.description('Represents a Delta commit version.'),
  ),
  v.metadata({ ref: 'DeltaCommitInfo' }),
)

export type DeltaCommitInfo = v.InferOutput<typeof DeltaCommitInfoSchema>

export const ColumnInfosSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columns: v.pipe(
          v.pipe(v.array(ColumnInfoSchema), v.maxLength(32768)),
          v.description('The array of column descriptions.'),
        ),
      }),
    ),
    v.description('The schema of the table.'),
  ),
  v.metadata({ ref: 'ColumnInfos' }),
)

export type ColumnInfos = v.InferOutput<typeof ColumnInfosSchema>

export const DeltaCommitMetadataPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ properties: SecurablePropertiesMapSchema })),
    v.description('The properties of the Delta table. Updated by UC if set.'),
  ),
  v.metadata({ ref: 'DeltaCommitMetadataProperties' }),
)

export type DeltaCommitMetadataProperties = v.InferOutput<
  typeof DeltaCommitMetadataPropertiesSchema
>

export const DeltaMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('The table comment.')),
        schema: ColumnInfosSchema,
        properties: DeltaCommitMetadataPropertiesSchema,
      }),
    ),
    v.description(
      'Represents a Delta metadata action (see https://github.com/delta-io/delta/blob/master/PROTOCOL.md#change-metadata for more information).',
    ),
  ),
  v.metadata({ ref: 'DeltaMetadata' }),
)

export type DeltaMetadata = v.InferOutput<typeof DeltaMetadataSchema>

export const DeltaUniformIcebergSchema = v.pipe(
  v.pipe(
    v.object({
      metadata_location: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The latest Iceberg metadata location.\nExample: s3://abc/def/metadata/v1.json\n',
        ),
      ),
      converted_delta_version: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The Delta version that was converted to Iceberg to produce the Iceberg metadata location.\nIt should match the Delta version in the commit info.\nExample: 1044\n',
        ),
      ),
      converted_delta_timestamp: v.pipe(
        v.string(),
        v.description(
          'The timestamp that Delta finished conversion to produce the Iceberg metadata location.\nThe string must represent a valid instant in UTC with ISO 8601 format.\nExample: 2025-01-04T03:13:11.423Z\n',
        ),
      ),
      base_converted_delta_version: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Optional Delta version used to incrementally convert Delta changes to Iceberg changes to\nproduce the latest Iceberg metadata at the metadata_location.\nExample: 1042\n',
          ),
        ),
      ),
    }),
    v.description(
      'Iceberg conversion metadata tracking the Delta-to-Iceberg conversion state.\nIt contains the metadata location pointer, converted Delta version, timestamp, and \noptional base converted Delta version of the corresponding conversion.\n',
    ),
  ),
  v.metadata({ ref: 'DeltaUniformIceberg' }),
)

export type DeltaUniformIceberg = v.InferOutput<typeof DeltaUniformIcebergSchema>

export const DeltaUniformSchema = v.pipe(
  v.pipe(
    v.object({
      iceberg: v.pipe(
        DeltaUniformIcebergSchema,
        v.description('Metadata for Delta UniForm Iceberg conversion.'),
      ),
    }),
    v.description(
      "Uniform metadata that can be atomically committed alongside a Delta commit.\nUniform enables Delta tables to be read by other table formats (e.g. Iceberg)\nwithout data conversion. When this message is provided in a Commit request,\nUC will atomically update the table's format-specific metadata during the commit.\n",
    ),
  ),
  v.metadata({ ref: 'DeltaUniform' }),
)

export type DeltaUniform = v.InferOutput<typeof DeltaUniformSchema>

export const DeltaCommitSchema = v.pipe(
  v.pipe(
    v.object({
      table_id: v.pipe(
        v.string(),
        v.description('The ID of the table to commit to. This ID uniquely identifies a table.'),
      ),
      table_uri: v.pipe(
        v.string(),
        v.description(
          'The URI of the storage location of the table. If the table_id exists but the table_uri is \ndifferent from the one previously registered (e.g., if the client moved the table), the request will fail.\nExample: s3://bucket-name/tables/some-table-id\n',
        ),
      ),
      commit_info: v.optional(DeltaCommitInfoSchema),
      latest_backfilled_version: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The highest version of the commits that have been backfilled for this table; meaning UC no longer \nneeds to keep track of commits of versions <= this version.\n',
          ),
        ),
      ),
      metadata: v.optional(DeltaMetadataSchema),
      uniform: v.optional(
        v.pipe(
          DeltaUniformSchema,
          v.description(
            "Optional UniForm metadata to be committed alongside this Delta commit. Whether this field is\nstrictly required by a UC API compatible implementation is left up to the implementation.\nIt is set by UniForm conversion processes after converting a Delta commit. When set, \nUC will atomically update the table's format-specific metadata (e.g. DeltaUniformIceberg),\nkeeping the conversion state synchronized with the Delta version.\nUniform enables Delta tables to be read by other table formats (e.g., Iceberg) without data conversion.\nIndependent of the `metadata` field, both can be provided together or separately.\n`commit_info` must be set for this to be set. A request that only sets `latest_backfilled_version`\nadds no commit to convert.\n",
          ),
        ),
      ),
    }),
    v.description(
      'Request body for committing changes to a specified Delta table. At least one of commit_info and latest_backfilled_version must be present.',
    ),
  ),
  v.metadata({ ref: 'DeltaCommit' }),
)

export type DeltaCommit = v.InferOutput<typeof DeltaCommitSchema>

export const DeltaCommitResponseSchema = v.pipe(
  v.pipe(v.object({}), v.description('The response for the Delta commit action')),
  v.metadata({ ref: 'DeltaCommitResponse' }),
)

export type DeltaCommitResponse = v.InferOutput<typeof DeltaCommitResponseSchema>

export const DeltaGetCommitsSchema = v.pipe(
  v.object({
    table_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the table to get the commits for. This ID uniquely identifies a table.',
      ),
    ),
    table_uri: v.pipe(
      v.string(),
      v.description(
        'The URI of the storage location of the table. If the table_id exists but the table_uri is \ndifferent from the one previously registered (e.g., if the client moved the table), the request will fail.\nExample: s3://bucket-name/tables/some-table-id\n',
      ),
    ),
    start_version: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The start version from which to retrieve commits (inclusive). This along with the\noptional end_version specifies the range of commit versions that this request wants.\n',
      ),
    ),
    end_version: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The end version upto which to retrieve commits (inclusive).\nIf not set, the latest version will be used as the end version. This does not affect the\nlatest_table_version in the response.\nIf num of commits that meet this criteria is larger than a limit set by server config,\nthe response will be limited to the first X commits. Call can send request again with a\nlarger start_version according to the response to get the remaining commits.\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'DeltaGetCommits' }),
)

export type DeltaGetCommits = v.InferOutput<typeof DeltaGetCommitsSchema>

export const DeltaGetCommitsResponseSchema = v.pipe(
  v.object({
    commits: v.pipe(
      v.array(DeltaCommitInfoSchema),
      v.description('The list of unbackfilled Delta table commits. Can be in arbitrary order.'),
    ),
    latest_table_version: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        "Represents the latest version of the table tracked by UC. For a newly created managed table\nwith no commits, this returns 0. Use this field to manage pagination —\nif the returned commits don't cover the range up to latest_table_version or end_version (whichever is smaller),\nit indicates that more unbackfilled commits may be available.\n",
      ),
    ),
  }),
  v.metadata({ ref: 'DeltaGetCommitsResponse' }),
)

export type DeltaGetCommitsResponse = v.InferOutput<typeof DeltaGetCommitsResponseSchema>

export const IncludeBrowseParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)

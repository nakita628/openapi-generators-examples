import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SecurablePropertiesMapSchema = z
  .record(z.string(), z.string())
  .meta({ description: 'A map of key-value properties attached to the securable.' })

export type SecurablePropertiesMap = z.infer<typeof SecurablePropertiesMapSchema>

export const VolumeTypeSchema = z
  .enum(['MANAGED', 'EXTERNAL'])
  .meta({ description: 'The type of the volume' })

export type VolumeType = z.infer<typeof VolumeTypeSchema>

export const CreateVolumeRequestContentSchema = z.object({
  catalog_name: z
    .string()
    .meta({ description: 'The name of the catalog where the schema and the volume are' }),
  schema_name: z.string().meta({ description: 'The name of the schema where the volume is' }),
  name: z.string().meta({ description: 'The name of the volume' }),
  volume_type: VolumeTypeSchema,
  comment: z
    .string()
    .min(1)
    .max(65536)
    .meta({ description: 'The comment attached to the volume' })
    .exactOptional(),
  storage_location: z
    .string()
    .meta({ description: 'The storage location of the volume' })
    .exactOptional(),
})

export type CreateVolumeRequestContent = z.infer<typeof CreateVolumeRequestContentSchema>

export const VolumeInfoSchema = z.object({
  browse_only: z
    .boolean()
    .meta({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    })
    .exactOptional(),
  catalog_name: z
    .string()
    .meta({ description: 'The name of the catalog where the schema and the volume are' })
    .exactOptional(),
  schema_name: z
    .string()
    .meta({ description: 'The name of the schema where the volume is' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the volume' }).exactOptional(),
  comment: z
    .string()
    .min(1)
    .max(65536)
    .meta({ description: 'The comment attached to the volume' })
    .exactOptional(),
  owner: z
    .string()
    .meta({ description: 'The identifier of the user who owns the volume' })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Time at which this volume was created, in epoch milliseconds.' })
    .exactOptional(),
  created_by: z
    .string()
    .meta({ description: 'TThe identifier of the user who created the volume' })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Time at which this volume was last modified, in epoch milliseconds.' })
    .exactOptional(),
  updated_by: z
    .string()
    .meta({ description: 'The identifier of the user who updated the volume last time' })
    .exactOptional(),
  volume_id: z.string().meta({ description: 'Unique identifier of the volume' }).exactOptional(),
  volume_type: VolumeTypeSchema.exactOptional(),
  storage_location: z
    .string()
    .meta({ description: 'The storage location of the volume' })
    .exactOptional(),
  full_name: z
    .string()
    .meta({
      description:
        'Full name of volume, in form of __catalog_name__.__schema_name__.__volume_name__.',
    })
    .exactOptional(),
})

export type VolumeInfo = z.infer<typeof VolumeInfoSchema>

export const ListVolumesResponseContentSchema = z.object({
  volumes: z.array(VolumeInfoSchema).exactOptional(),
  next_page_token: z
    .string()
    .meta({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request to retrieve the next page of results.\n',
    })
    .exactOptional(),
})

export type ListVolumesResponseContent = z.infer<typeof ListVolumesResponseContentSchema>

export const UpdateVolumeRequestContentSchema = z.object({
  owner: z
    .string()
    .meta({ description: 'Username of the new owner. The user must already exist.' })
    .exactOptional(),
  comment: z
    .string()
    .min(1)
    .max(65536)
    .meta({ description: 'The comment attached to the volume' })
    .exactOptional(),
  new_name: z.string().meta({ description: 'New name for the volume.' }).exactOptional(),
})

export type UpdateVolumeRequestContent = z.infer<typeof UpdateVolumeRequestContentSchema>

export const ColumnTypeNameSchema = z
  .enum([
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
  ])
  .meta({ description: 'Name of type (INT, STRUCT, MAP, etc.).' })

export type ColumnTypeName = z.infer<typeof ColumnTypeNameSchema>

export const ColumnInfoSchema = z.object({
  name: z.string().meta({ description: 'Name of Column.' }).exactOptional(),
  type_text: z
    .string()
    .meta({ description: 'Full data type specification as SQL/catalogString text.' })
    .exactOptional(),
  type_json: z
    .string()
    .meta({ description: 'Full data type specification, JSON-serialized.' })
    .exactOptional(),
  type_name: ColumnTypeNameSchema.exactOptional(),
  type_precision: z
    .int32()
    .meta({ description: 'Digits of precision; required for DecimalTypes.' })
    .exactOptional(),
  type_scale: z
    .int32()
    .meta({ description: 'Digits to right of decimal; Required for DecimalTypes.' })
    .exactOptional(),
  type_interval_type: z.string().meta({ description: 'Format of IntervalType.' }).exactOptional(),
  position: z
    .int32()
    .meta({ description: 'Ordinal position of column (starting at position 0).' })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  nullable: z
    .boolean()
    .default(true)
    .meta({ description: 'Whether field may be Null.' })
    .exactOptional(),
  partition_index: z.int32().meta({ description: 'Partition index for column.' }).exactOptional(),
})

export type ColumnInfo = z.infer<typeof ColumnInfoSchema>

export const TableTypeSchema = z.enum([
  'MANAGED',
  'EXTERNAL',
  'STREAMING_TABLE',
  'MATERIALIZED_VIEW',
  'METRIC_VIEW',
  'VIEW',
])

export type TableType = z.infer<typeof TableTypeSchema>

export const DataSourceFormatSchema = z
  .enum(['DELTA', 'ICEBERG', 'CSV', 'JSON', 'AVRO', 'PARQUET', 'ORC', 'TEXT'])
  .meta({ description: 'Data source format' })

export type DataSourceFormat = z.infer<typeof DataSourceFormatSchema>

export const TableDependencySchema = z
  .object({
    table_full_name: z
      .string()
      .meta({
        description:
          'Full name of the dependent table, in the form of __catalog_name__.__schema_name__.__table_name__.',
      }),
  })
  .meta({ description: 'A table that is dependent on a SQL object.' })

export type TableDependency = z.infer<typeof TableDependencySchema>

export const FunctionDependencySchema = z
  .object({
    function_full_name: z
      .string()
      .meta({
        description:
          'Full name of the dependent function, in the form of __catalog_name__.__schema_name__.__function_name__.',
      }),
  })
  .meta({ description: 'A function that is dependent on a SQL object.' })

export type FunctionDependency = z.infer<typeof FunctionDependencySchema>

export const DependencySchema = z
  .object({
    table: TableDependencySchema.exactOptional(),
    function: FunctionDependencySchema.exactOptional(),
  })
  .meta({
    description:
      'A dependency of a SQL object. Either the __table__ field or the __function__ field must be defined.',
  })

export type Dependency = z.infer<typeof DependencySchema>

export const DependencyListSchema = z
  .object({
    dependencies: z
      .array(DependencySchema)
      .meta({ description: 'Array of dependencies.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of dependencies.' })

export type DependencyList = z.infer<typeof DependencyListSchema>

export const TableInfoSchema = z.object({
  browse_only: z
    .boolean()
    .meta({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of table, relative to parent schema.' })
    .exactOptional(),
  catalog_name: z.string().meta({ description: 'Name of parent catalog.' }).exactOptional(),
  schema_name: z
    .string()
    .meta({ description: 'Name of parent schema relative to its parent catalog.' })
    .exactOptional(),
  table_type: TableTypeSchema.exactOptional(),
  data_source_format: DataSourceFormatSchema.exactOptional(),
  columns: z
    .array(ColumnInfoSchema)
    .meta({ description: "The array of __ColumnInfo__ definitions of the table's columns." })
    .exactOptional(),
  storage_location: z
    .string()
    .meta({ description: 'Storage root URL for table (for **MANAGED**, **EXTERNAL** tables)' })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  properties: SecurablePropertiesMapSchema.exactOptional(),
  owner: z.string().meta({ description: 'Username of current owner of table.' }).exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Time at which this table was created, in epoch milliseconds.' })
    .exactOptional(),
  created_by: z.string().meta({ description: 'Username of table creator.' }).exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Time at which this table was last modified, in epoch milliseconds.' })
    .exactOptional(),
  updated_by: z
    .string()
    .meta({ description: 'Username of user who last modified the table.' })
    .exactOptional(),
  table_id: z.string().meta({ description: 'Unique identifier for the table.' }).exactOptional(),
  view_definition: z
    .string()
    .meta({
      description:
        'Definition text for view-like table types such as VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, and METRIC_VIEW. The format depends on the table type (SQL for views, YAML for metric views).',
    })
    .exactOptional(),
  view_dependencies: DependencyListSchema.exactOptional(),
})

export type TableInfo = z.infer<typeof TableInfoSchema>

export const CreateTableSchema = z.object({
  name: z.string().meta({ description: 'Name of table, relative to parent schema.' }),
  catalog_name: z.string().meta({ description: 'Name of parent catalog.' }),
  schema_name: z
    .string()
    .meta({ description: 'Name of parent schema relative to its parent catalog.' }),
  table_type: TableTypeSchema,
  data_source_format: DataSourceFormatSchema.exactOptional(),
  columns: z
    .array(ColumnInfoSchema)
    .meta({ description: "The array of __ColumnInfo__ definitions of the table's columns." }),
  storage_location: z
    .string()
    .meta({ description: 'Storage root URL for external table' })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  properties: SecurablePropertiesMapSchema.exactOptional(),
  view_definition: z
    .string()
    .meta({
      description:
        'Definition text for view-like table types such as VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, and METRIC_VIEW. The format depends on the table type (SQL for views, YAML for metric views).',
    })
    .exactOptional(),
  view_dependencies: DependencyListSchema.exactOptional(),
})

export type CreateTable = z.infer<typeof CreateTableSchema>

export const StagingTableInfoSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of table, relative to parent schema.' })
    .exactOptional(),
  catalog_name: z.string().meta({ description: 'Name of parent catalog.' }).exactOptional(),
  schema_name: z
    .string()
    .meta({ description: 'Name of parent schema relative to its parent catalog.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier for the table.' }).exactOptional(),
  staging_location: z
    .string()
    .meta({ description: 'URI generated for the staging table' })
    .exactOptional(),
})

export type StagingTableInfo = z.infer<typeof StagingTableInfoSchema>

export const CreateStagingTableSchema = z.object({
  name: z.string().meta({ description: 'Name of table, relative to parent schema.' }),
  catalog_name: z.string().meta({ description: 'Name of parent catalog.' }),
  schema_name: z
    .string()
    .meta({ description: 'Name of parent schema relative to its parent catalog.' }),
})

export type CreateStagingTable = z.infer<typeof CreateStagingTableSchema>

export const ListTablesResponseSchema = z.object({
  tables: z
    .array(TableInfoSchema)
    .meta({ description: 'An array of table information objects.' })
    .exactOptional(),
  next_page_token: z
    .string()
    .meta({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    })
    .exactOptional(),
})

export type ListTablesResponse = z.infer<typeof ListTablesResponseSchema>

export const SchemaInfoSchema = z.object({
  browse_only: z
    .boolean()
    .meta({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of schema, relative to parent catalog.' })
    .exactOptional(),
  catalog_name: z.string().meta({ description: 'Name of parent catalog.' }).exactOptional(),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  properties: SecurablePropertiesMapSchema.exactOptional(),
  full_name: z
    .string()
    .meta({ description: 'Full name of schema, in form of __catalog_name__.__schema_name__.' })
    .exactOptional(),
  owner: z.string().meta({ description: 'Username of current owner of schema.' }).exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Time at which this schema was created, in epoch milliseconds.' })
    .exactOptional(),
  created_by: z.string().meta({ description: 'Username of schema creator.' }).exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Time at which this schema was last modified, in epoch milliseconds.' })
    .exactOptional(),
  updated_by: z
    .string()
    .meta({ description: 'Username of user who last modified schema.' })
    .exactOptional(),
  schema_id: z.string().meta({ description: 'Unique identifier for the schema.' }).exactOptional(),
  storage_root: z
    .string()
    .meta({
      description:
        'Storage root URL for managed storage location of schema. This can be set when creating a\nschema. Example: s3://bucket/ucroot\n',
    })
    .exactOptional(),
  storage_location: z
    .string()
    .meta({
      description:
        'Storage Location URL (full path) for managed storage location of schema. This is an\nautomatically generated unique path under storage_root. If it is absent, managed\nsecurables under this schema will try to use storage_location of the parent catalog\ninstead. Example: s3://bucket/ucroot/__unitystorage/schemas/{schema_id}\n',
    })
    .exactOptional(),
})

export type SchemaInfo = z.infer<typeof SchemaInfoSchema>

export const CreateSchemaSchema = z.object({
  name: z.string().meta({ description: 'Name of schema, relative to parent catalog.' }),
  catalog_name: z.string().meta({ description: 'Name of parent catalog.' }),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  properties: SecurablePropertiesMapSchema.exactOptional(),
  storage_root: z
    .string()
    .meta({
      description:
        'Storage root URL for managed storage location of schema. If not set, managed securables\nunder this schema will try to use the storage_location of the parent catalog instead.\nExample: s3://bucket/ucroot\n',
    })
    .exactOptional(),
})

export type CreateSchema = z.infer<typeof CreateSchemaSchema>

export const UpdateSchemaSchema = z.object({
  owner: z
    .string()
    .meta({ description: 'Username of the new owner. The user must already exist.' })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  properties: SecurablePropertiesMapSchema.exactOptional(),
  new_name: z.string().meta({ description: 'New name for the schema.' }).exactOptional(),
})

export type UpdateSchema = z.infer<typeof UpdateSchemaSchema>

export const ListSchemasResponseSchema = z.object({
  schemas: z
    .array(SchemaInfoSchema)
    .meta({ description: 'An array of schema information objects.' })
    .exactOptional(),
  next_page_token: z
    .string()
    .meta({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    })
    .exactOptional(),
})

export type ListSchemasResponse = z.infer<typeof ListSchemasResponseSchema>

export const CatalogInfoSchema = z.object({
  browse_only: z
    .boolean()
    .meta({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of catalog.' }).exactOptional(),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  properties: SecurablePropertiesMapSchema.exactOptional(),
  owner: z.string().meta({ description: 'Username of current owner of catalog.' }).exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Time at which this catalog was created, in epoch milliseconds.' })
    .exactOptional(),
  created_by: z.string().meta({ description: 'Username of catalog creator.' }).exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Time at which this catalog was last modified, in epoch milliseconds.' })
    .exactOptional(),
  updated_by: z
    .string()
    .meta({ description: 'Username of user who last modified catalog.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier for the catalog.' }).exactOptional(),
  storage_root: z
    .string()
    .meta({
      description:
        'Storage root URL for managed storage location of catalog. This can be set when creating\na catalog. Example: s3://bucket/ucroot\n',
    })
    .exactOptional(),
  storage_location: z
    .string()
    .meta({
      description:
        'Storage Location URL (full path) for managed storage location of catalog. This is an\nautomatically generated unique path under storage_root.\nExample: s3://bucket/ucroot/__unitystorage/catalogs/{catalog_id}\n',
    })
    .exactOptional(),
})

export type CatalogInfo = z.infer<typeof CatalogInfoSchema>

export const CreateCatalogSchema = z.object({
  name: z.string().meta({ description: 'Name of catalog.' }),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  properties: SecurablePropertiesMapSchema.exactOptional(),
  storage_root: z
    .string()
    .meta({
      description:
        'Storage root URL for managed storage location of catalog. Example: s3://bucket/ucroot\n',
    })
    .exactOptional(),
})

export type CreateCatalog = z.infer<typeof CreateCatalogSchema>

export const UpdateCatalogSchema = z.object({
  owner: z
    .string()
    .meta({ description: 'Username of the new owner. The user must already exist.' })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  properties: SecurablePropertiesMapSchema.exactOptional(),
  new_name: z.string().meta({ description: 'New name for the catalog.' }).exactOptional(),
})

export type UpdateCatalog = z.infer<typeof UpdateCatalogSchema>

export const ListCatalogsResponseSchema = z.object({
  catalogs: z
    .array(CatalogInfoSchema)
    .meta({ description: 'An array of catalog information objects.' })
    .exactOptional(),
  next_page_token: z
    .string()
    .meta({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    })
    .exactOptional(),
})

export type ListCatalogsResponse = z.infer<typeof ListCatalogsResponseSchema>

export const FunctionParameterTypeSchema = z
  .enum(['PARAM', 'COLUMN'])
  .meta({ description: 'The type of function parameter.' })

export type FunctionParameterType = z.infer<typeof FunctionParameterTypeSchema>

export const FunctionParameterModeSchema = z
  .literal('IN')
  .meta({ description: 'The mode of the function parameter.' })

export type FunctionParameterMode = z.infer<typeof FunctionParameterModeSchema>

export const FunctionParameterInfoSchema = z.object({
  name: z.string().meta({ description: 'Name of parameter.' }),
  type_text: z.string().meta({ description: 'Full data type spec, SQL/catalogString text.' }),
  type_json: z.string().meta({ description: 'Full data type spec, JSON-serialized.' }),
  type_name: ColumnTypeNameSchema,
  type_precision: z
    .int32()
    .meta({ description: 'Digits of precision; required on Create for DecimalTypes.' })
    .exactOptional(),
  type_scale: z
    .int32()
    .meta({ description: 'Digits to right of decimal; Required on Create for DecimalTypes.' })
    .exactOptional(),
  type_interval_type: z.string().meta({ description: 'Format of IntervalType.' }).exactOptional(),
  position: z.int32().meta({ description: 'Ordinal position of column (starting at position 0).' }),
  parameter_mode: FunctionParameterModeSchema.exactOptional(),
  parameter_type: FunctionParameterTypeSchema.exactOptional(),
  parameter_default: z
    .string()
    .meta({ description: 'Default value of the parameter.' })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
})

export type FunctionParameterInfo = z.infer<typeof FunctionParameterInfoSchema>

export const FunctionParameterInfosSchema = z.object({
  parameters: z
    .array(FunctionParameterInfoSchema)
    .meta({
      description:
        "The array of __FunctionParameterInfo__ definitions of the function's parameters.",
    })
    .exactOptional(),
})

export type FunctionParameterInfos = z.infer<typeof FunctionParameterInfosSchema>

export const CreateFunctionSchema = z.object({
  name: z.string().meta({ description: 'Name of function, relative to parent schema.' }),
  catalog_name: z.string().meta({ description: 'Name of parent catalog.' }),
  schema_name: z
    .string()
    .meta({ description: 'Name of parent schema relative to its parent catalog.' }),
  input_params: FunctionParameterInfosSchema,
  data_type: ColumnTypeNameSchema,
  full_data_type: z.string().meta({ description: 'Pretty printed function data type.' }),
  return_params: FunctionParameterInfosSchema.exactOptional(),
  routine_body: z
    .enum(['SQL', 'EXTERNAL'])
    .meta({
      description:
        'Function language. When **EXTERNAL** is used, the language of the routine function should be specified in the __external_language__ field, \nand the __return_params__ of the function cannot be used (as **TABLE** return type is not supported),\nand the __sql_data_access__ field must be **NO_SQL**.\n',
    }),
  routine_definition: z.string().meta({ description: 'Function body.' }),
  routine_dependencies: DependencyListSchema.exactOptional(),
  parameter_style: z
    .literal('S')
    .meta({ description: 'Function parameter style. **S** is the value for SQL.' }),
  is_deterministic: z.boolean().meta({ description: 'Whether the function is deterministic.' }),
  sql_data_access: z
    .enum(['CONTAINS_SQL', 'READS_SQL_DATA', 'NO_SQL'])
    .meta({ description: 'Function SQL data access.' }),
  is_null_call: z.boolean().meta({ description: 'Function null call.' }),
  security_type: z.literal('DEFINER').meta({ description: 'Function security type.' }),
  specific_name: z
    .string()
    .meta({ description: 'Specific name of the function; Reserved for future use.' }),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  properties: z
    .string()
    .meta({ description: 'JSON-serialized key-value pair map, encoded (escaped) as a string.' })
    .exactOptional(),
  external_language: z
    .string()
    .meta({ description: 'External language of the function.' })
    .exactOptional(),
})

export type CreateFunction = z.infer<typeof CreateFunctionSchema>

export const CreateFunctionRequestSchema = z.object({ function_info: CreateFunctionSchema })

export type CreateFunctionRequest = z.infer<typeof CreateFunctionRequestSchema>

export const UpdateFunctionSchema = z.object({
  owner: z
    .string()
    .meta({
      description:
        'Username of the new owner. Only a metastore admin can transfer a function to another user.',
    }),
})

export type UpdateFunction = z.infer<typeof UpdateFunctionSchema>

export const UpdateTableSchema = z.object({
  owner: z
    .string()
    .meta({
      description:
        'Username of the new owner. Only a metastore admin can transfer a view to another user.',
    }),
})

export type UpdateTable = z.infer<typeof UpdateTableSchema>

export const FunctionInfoSchema = z.object({
  browse_only: z
    .boolean()
    .meta({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of function, relative to parent schema.' })
    .exactOptional(),
  catalog_name: z.string().meta({ description: 'Name of parent catalog.' }).exactOptional(),
  schema_name: z
    .string()
    .meta({ description: 'Name of parent schema relative to its parent catalog.' })
    .exactOptional(),
  input_params: FunctionParameterInfosSchema.exactOptional(),
  data_type: ColumnTypeNameSchema.exactOptional(),
  full_data_type: z
    .string()
    .meta({ description: 'Pretty printed function data type.' })
    .exactOptional(),
  return_params: FunctionParameterInfosSchema.exactOptional(),
  routine_body: z
    .enum(['SQL', 'EXTERNAL'])
    .meta({
      description:
        'Function language. When **EXTERNAL** is used, the language of the routine function should be specified in the __external_language__ field, \nand the __return_params__ of the function cannot be used (as **TABLE** return type is not supported),\nand the __sql_data_access__ field must be **NO_SQL**.\n',
    })
    .exactOptional(),
  routine_definition: z.string().meta({ description: 'Function body.' }).exactOptional(),
  routine_dependencies: DependencyListSchema.exactOptional(),
  parameter_style: z
    .literal('S')
    .meta({ description: 'Function parameter style. **S** is the value for SQL.' })
    .exactOptional(),
  is_deterministic: z
    .boolean()
    .meta({ description: 'Whether the function is deterministic.' })
    .exactOptional(),
  sql_data_access: z
    .enum(['CONTAINS_SQL', 'READS_SQL_DATA', 'NO_SQL'])
    .meta({ description: 'Function SQL data access.' })
    .exactOptional(),
  is_null_call: z.boolean().meta({ description: 'Function null call.' }).exactOptional(),
  security_type: z
    .literal('DEFINER')
    .meta({ description: 'Function security type.' })
    .exactOptional(),
  specific_name: z
    .string()
    .meta({ description: 'Specific name of the function; Reserved for future use.' })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  properties: z
    .string()
    .meta({ description: 'JSON-serialized key-value pair map, encoded (escaped) as a string.' })
    .exactOptional(),
  full_name: z
    .string()
    .meta({
      description:
        'Full name of function, in form of __catalog_name__.__schema_name__.__function__name__',
    })
    .exactOptional(),
  owner: z.string().meta({ description: 'Username of current owner of function.' }).exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Time at which this function was created, in epoch milliseconds.' })
    .exactOptional(),
  created_by: z.string().meta({ description: 'Username of function creator.' }).exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Time at which this function was last updated, in epoch milliseconds.' })
    .exactOptional(),
  updated_by: z
    .string()
    .meta({ description: 'Username of user who last modified function.' })
    .exactOptional(),
  function_id: z
    .string()
    .meta({ description: 'Id of Function, relative to parent schema.' })
    .exactOptional(),
  external_language: z
    .string()
    .meta({ description: 'External language of the function.' })
    .exactOptional(),
})

export type FunctionInfo = z.infer<typeof FunctionInfoSchema>

export const ListFunctionsResponseSchema = z.object({
  functions: z
    .array(FunctionInfoSchema)
    .meta({ description: 'An array of function information objects.' })
    .exactOptional(),
  next_page_token: z
    .string()
    .meta({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    })
    .exactOptional(),
})

export type ListFunctionsResponse = z.infer<typeof ListFunctionsResponseSchema>

export const ModelVersionOperationSchema = z.enum([
  'UNKNOWN_MODEL_VERSION_OPERATION',
  'READ_MODEL_VERSION',
  'READ_WRITE_MODEL_VERSION',
])

export type ModelVersionOperation = z.infer<typeof ModelVersionOperationSchema>

export const GenerateTemporaryModelVersionCredentialSchema = z
  .object({
    catalog_name: z
      .string()
      .meta({
        description:
          'Catalog name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
      }),
    schema_name: z
      .string()
      .meta({
        description:
          'Schema name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
      }),
    model_name: z
      .string()
      .meta({
        description:
          'Model name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
      }),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Model version for which temporary credentials are generated.\n' }),
    operation: ModelVersionOperationSchema,
  })
  .meta({
    examples: [
      {
        catalog_name: 'catalog_name',
        schema_name: 'schema_name',
        model_name: 'model_name',
        version: 'version',
        operation: null,
      },
    ],
  })

export type GenerateTemporaryModelVersionCredential = z.infer<
  typeof GenerateTemporaryModelVersionCredentialSchema
>

export const TableOperationSchema = z.enum(['UNKNOWN_TABLE_OPERATION', 'READ', 'READ_WRITE'])

export type TableOperation = z.infer<typeof TableOperationSchema>

export const GenerateTemporaryTableCredentialSchema = z
  .object({
    table_id: z
      .string()
      .meta({
        description:
          'Table id for which temporary credentials are generated. \nCan be obtained from tables/{full_name} (get table info) API.\n',
      }),
    operation: TableOperationSchema,
  })
  .meta({ examples: [{ table_id: 'table_id', operation: null }] })

export type GenerateTemporaryTableCredential = z.infer<
  typeof GenerateTemporaryTableCredentialSchema
>

export const AwsCredentialsSchema = z.object({
  access_key_id: z
    .string()
    .meta({ description: 'The access key ID that identifies the temporary credentials.' })
    .exactOptional(),
  secret_access_key: z
    .string()
    .meta({ description: 'The secret access key that can be used to sign AWS API requests.' })
    .exactOptional(),
  session_token: z
    .string()
    .meta({
      description: 'The token that users must pass to AWS API to use the temporary credentials.',
    })
    .exactOptional(),
  s3_endpoint: z
    .string()
    .meta({
      description:
        'EXPERIMENTAL. The S3 API endpoint to send requests for the path to, set when the path is on S3-compatible storage. It is the `s3_endpoint` of the storage credential of the external location covering the path. Requests to it always use path-style addressing. Absent for AWS S3. When that credential does not vend keys, this and `s3_region` are the only fields set. A client that does not support this field must not use the credentials, and must not send their requests to AWS S3.',
    })
    .exactOptional(),
  s3_region: z
    .string()
    .meta({
      description:
        "EXPERIMENTAL. The region to sign S3 requests with, set together with `s3_endpoint`. Unity Catalog asks the storage for the bucket's region, and uses `us-east-1` if it does not say.",
    })
    .exactOptional(),
})

export type AwsCredentials = z.infer<typeof AwsCredentialsSchema>

export const AzureUserDelegationSASSchema = z.object({
  sas_token: z.string().meta({ description: 'Azure SAS Token' }).exactOptional(),
})

export type AzureUserDelegationSAS = z.infer<typeof AzureUserDelegationSASSchema>

export const GcpOauthTokenSchema = z.object({
  oauth_token: z.string().meta({ description: 'Gcp Token' }).exactOptional(),
})

export type GcpOauthToken = z.infer<typeof GcpOauthTokenSchema>

export const VolumeOperationSchema = z.enum([
  'UNKNOWN_VOLUME_OPERATION',
  'READ_VOLUME',
  'WRITE_VOLUME',
])

export type VolumeOperation = z.infer<typeof VolumeOperationSchema>

export const GenerateTemporaryVolumeCredentialSchema = z.object({
  volume_id: z
    .string()
    .meta({
      description:
        'Volume id for which temporary credentials are generated. \nCan be obtained from volumes/{full_name} (get volume info) API.\n',
    }),
  operation: VolumeOperationSchema,
})

export type GenerateTemporaryVolumeCredential = z.infer<
  typeof GenerateTemporaryVolumeCredentialSchema
>

export const RegisteredModelInfoSchema = z.object({
  browse_only: z
    .boolean()
    .meta({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the registered model' }).exactOptional(),
  catalog_name: z
    .string()
    .meta({
      description: 'The name of the catalog where the schema and the registered model reside',
    })
    .exactOptional(),
  schema_name: z
    .string()
    .meta({ description: 'The name of the schema where the registered model resides' })
    .exactOptional(),
  storage_location: z
    .string()
    .meta({
      description:
        'The storage location on the cloud under which model version data files are stored',
    })
    .exactOptional(),
  full_name: z
    .string()
    .meta({ description: 'The three-level (fully qualified) name of the registered model' })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: 'The comment attached to the registered model' })
    .exactOptional(),
  owner: z
    .string()
    .meta({ description: 'The identifier of the user who owns the registered model' })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Creation timestamp of the registered model in milliseconds since the Unix epoch',
    })
    .exactOptional(),
  created_by: z
    .string()
    .meta({ description: 'The identifier of the user who created the registered model' })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Last-update timestamp of the registered model in milliseconds since the Unix epoch',
    })
    .exactOptional(),
  updated_by: z
    .string()
    .meta({ description: 'The identifier of the user who updated the registered model last time' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Unique identifier for the registered model.' })
    .exactOptional(),
})

export type RegisteredModelInfo = z.infer<typeof RegisteredModelInfoSchema>

export const ModelVersionStatusSchema = z
  .enum(['MODEL_VERSION_STATUS_UNKNOWN', 'PENDING_REGISTRATION', 'FAILED_REGISTRATION', 'READY'])
  .meta({ description: 'All possible model version statuses.' })

export type ModelVersionStatus = z.infer<typeof ModelVersionStatusSchema>

export const ModelVersionInfoSchema = z.object({
  model_name: z
    .string()
    .meta({
      description:
        'The name of the parent registered model of the model version, relative to parent schema',
    })
    .exactOptional(),
  catalog_name: z
    .string()
    .meta({ description: 'The name of the catalog containing the model version' })
    .exactOptional(),
  schema_name: z
    .string()
    .meta({
      description:
        'The name of the schema containing the model version, relative to parent catalog',
    })
    .exactOptional(),
  version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Integer model version number, used to reference the model version in API requests.',
    })
    .exactOptional(),
  source: z
    .string()
    .meta({
      description:
        'URI indicating the location of the source artifacts (files) for the model version',
    })
    .exactOptional(),
  run_id: z
    .string()
    .meta({ description: 'The run id used by the ML package that generated the model.' })
    .exactOptional(),
  status: ModelVersionStatusSchema.exactOptional(),
  storage_location: z
    .string()
    .meta({
      description:
        'The storage location on the cloud under which model version data files are stored',
    })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: 'The comment attached to the model version' })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Time at which this model version was created, in epoch milliseconds.' })
    .exactOptional(),
  created_by: z
    .string()
    .meta({ description: 'The identifier of the user who created the model version' })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Time at which this model version was last modified, in epoch milliseconds.',
    })
    .exactOptional(),
  updated_by: z
    .string()
    .meta({ description: 'The identifier of the user who updated the model version last time' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier for the model version.' }).exactOptional(),
})

export type ModelVersionInfo = z.infer<typeof ModelVersionInfoSchema>

export const CreateRegisteredModelSchema = z.object({
  name: z.string().meta({ description: 'Name of model, relative to parent schema.' }),
  catalog_name: z.string().meta({ description: 'Name of parent catalog.' }),
  schema_name: z
    .string()
    .meta({ description: 'Name of parent schema relative to its parent catalog.' }),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
})

export type CreateRegisteredModel = z.infer<typeof CreateRegisteredModelSchema>

export const UpdateRegisteredModelSchema = z.object({
  owner: z
    .string()
    .meta({
      description:
        'Username of the new owner. Only a metastore admin can transfer a model to another user.',
    })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  new_name: z.string().meta({ description: 'New name for the model.' }).exactOptional(),
})

export type UpdateRegisteredModel = z.infer<typeof UpdateRegisteredModelSchema>

export const ListRegisteredModelsResponseSchema = z.object({
  registered_models: z
    .array(RegisteredModelInfoSchema)
    .meta({ description: 'An array of model information objects.' })
    .exactOptional(),
  next_page_token: z
    .string()
    .meta({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    })
    .exactOptional(),
})

export type ListRegisteredModelsResponse = z.infer<typeof ListRegisteredModelsResponseSchema>

export const CreateModelVersionSchema = z.object({
  model_name: z
    .string()
    .meta({ description: 'Name of registered model, relative to parent schema.' }),
  catalog_name: z.string().meta({ description: 'Name of parent catalog.' }),
  schema_name: z
    .string()
    .meta({ description: 'Name of parent schema relative to its parent catalog.' }),
  source: z
    .string()
    .meta({ description: 'URI indicating the location of the source model artifacts.' }),
  run_id: z
    .string()
    .meta({ description: 'The run id used by the ML package that generated the model.' })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
})

export type CreateModelVersion = z.infer<typeof CreateModelVersionSchema>

export const UpdateModelVersionSchema = z.object({
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
})

export type UpdateModelVersion = z.infer<typeof UpdateModelVersionSchema>

export const ListModelVersionsResponseSchema = z.object({
  model_versions: z
    .array(ModelVersionInfoSchema)
    .meta({ description: 'An array of model version information objects.' })
    .exactOptional(),
  next_page_token: z
    .string()
    .meta({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    })
    .exactOptional(),
})

export type ListModelVersionsResponse = z.infer<typeof ListModelVersionsResponseSchema>

export const FinalizeModelVersionSchema = z.object({
  full_name: z.string().meta({ description: 'The full name of the registered model to finalize.' }),
  version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Version number of the version to finalize.' }),
})

export type FinalizeModelVersion = z.infer<typeof FinalizeModelVersionSchema>

export const PathOperationSchema = z.enum([
  'UNKNOWN_PATH_OPERATION',
  'PATH_READ',
  'PATH_READ_WRITE',
  'PATH_CREATE_TABLE',
])

export type PathOperation = z.infer<typeof PathOperationSchema>

export const GenerateTemporaryPathCredentialSchema = z.object({
  url: z
    .string()
    .meta({
      description:
        'The URL of the storage path for which temporary credentials need to be generated.',
    }),
  operation: PathOperationSchema,
})

export type GenerateTemporaryPathCredential = z.infer<typeof GenerateTemporaryPathCredentialSchema>

export const TemporaryCredentialsSchema = z.object({
  aws_temp_credentials: AwsCredentialsSchema.exactOptional(),
  azure_user_delegation_sas: AzureUserDelegationSASSchema.exactOptional(),
  gcp_oauth_token: GcpOauthTokenSchema.exactOptional(),
  expiration_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Server time when the credential will expire, in epoch milliseconds.\nThe API client is advised to cache the credential given this expiration time.\nEXPERIMENTAL: for S3-compatible storage without `assume_role`, it is a refetch time an\nhour ahead, not when the keys expire: a vended key pair stays valid until the storage\nrotates or revokes it, and a vend without keys has none to expire. A running client\nneed not fetch again then; the UC Hadoop connector picks up a changed endpoint on its\nfirst table load after this time.\n',
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description:
        'The normalized URL of the storage path the temporary credential was generated for.',
    })
    .exactOptional(),
})

export type TemporaryCredentials = z.infer<typeof TemporaryCredentialsSchema>

export const PrincipalTypeSchema = z
  .enum(['USER', 'GROUP'])
  .meta({ description: 'The type of the principal.' })

export type PrincipalType = z.infer<typeof PrincipalTypeSchema>

export const SecurableTypeSchema = z
  .enum([
    'metastore',
    'catalog',
    'schema',
    'table',
    'function',
    'volume',
    'registered_model',
    'external_location',
    'credential',
  ])
  .meta({ description: 'The type of the resource.' })

export type SecurableType = z.infer<typeof SecurableTypeSchema>

export const PrivilegeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The privilege to grant.' })

export type Privilege = z.infer<typeof PrivilegeSchema>

export const PermissionsChangeSchema = z.object({
  principal: z.string().meta({ description: 'The principal whose privileges we are changing.' }),
  add: z.array(PrivilegeSchema).meta({ description: 'The set of privileges to add.' }),
  remove: z.array(PrivilegeSchema).meta({ description: 'The set of privileges to remove.' }),
})

export type PermissionsChange = z.infer<typeof PermissionsChangeSchema>

export const UpdatePermissionsSchema = z.object({
  changes: z
    .array(PermissionsChangeSchema)
    .meta({ description: 'Array of permissions change objects.' }),
})

export type UpdatePermissions = z.infer<typeof UpdatePermissionsSchema>

export const PrivilegeAssignmentSchema = z.object({
  principal: z.string().meta({ description: 'The principal (user email address or group name).' }),
  privileges: z
    .array(PrivilegeSchema)
    .meta({ description: 'The privileges assigned to the principal.' }),
})

export type PrivilegeAssignment = z.infer<typeof PrivilegeAssignmentSchema>

export const PermissionsListSchema = z.object({
  privilege_assignments: z
    .array(PrivilegeAssignmentSchema)
    .meta({ description: 'The privileges assigned to each principal.' }),
})

export type PermissionsList = z.infer<typeof PermissionsListSchema>

export const GetMetastoreSummaryResponseSchema = z.object({
  metastore_id: z
    .string()
    .meta({ description: 'Unique identifier of the metastore.' })
    .exactOptional(),
})

export type GetMetastoreSummaryResponse = z.infer<typeof GetMetastoreSummaryResponseSchema>

export const AwsIamRoleArnSchema = z
  .string()
  .meta({
    description:
      'The Amazon Resource Name (ARN) of the AWS IAM role used to vend temporary credentials.',
  })

export type AwsIamRoleArn = z.infer<typeof AwsIamRoleArnSchema>

export const AwsIamRoleResponseSchema = z.object({
  role_arn: AwsIamRoleArnSchema,
  unity_catalog_iam_arn: z
    .string()
    .meta({
      description:
        'The Amazon Resource Name (ARN) of the AWS IAM used by the Unity Catalog Server. This is the identity that is going to assume the AWS IAM role.',
    })
    .exactOptional(),
  external_id: z
    .string()
    .meta({
      description: 'The external ID used in role assumption to prevent confused deputy problem.',
    })
    .exactOptional(),
})

export type AwsIamRoleResponse = z.infer<typeof AwsIamRoleResponseSchema>

export const S3CompatibleS3EndpointSchema = z
  .string()
  .meta({
    description:
      'EXPERIMENTAL. S3 API endpoint of the S3-compatible storage, for example\n`https://minio.example.com:9000`: an http or https URL with a host, and without user info, a\nquery or a fragment; other values fail with `INVALID_ARGUMENT`. Credential vending returns\nit with the region engines need to reach the storage; requests to it use path-style\naddressing.\n',
  })

export type S3CompatibleS3Endpoint = z.infer<typeof S3CompatibleS3EndpointSchema>

export const S3AssumeRoleSchema = z
  .object({
    sts_endpoint: z
      .string()
      .meta({
        description:
          "EXPERIMENTAL. STS endpoint of the storage to call AssumeRole on, for example\n`https://minio.example.com:9000`: an http or https URL with a host, and without user\ninfo, a query or a fragment; other values fail with `INVALID_ARGUMENT`. Absent when not\nset: AssumeRole then goes to the credential's `s3_endpoint`, so a change of\n`s3_endpoint` moves it too.\n",
      })
      .exactOptional(),
    role_arn: z.string().meta({ description: 'EXPERIMENTAL. The role to assume.' }),
    sts_region: z
      .string()
      .meta({
        description:
          "EXPERIMENTAL. The region to sign the AssumeRole request with, of letters, digits, '.',\n'_' and '-'. If not set, the region of the S3-compatible storage holding the requested\npath is used.\n",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "EXPERIMENTAL. AssumeRole on the STS of S3-compatible storage, signed with the credential's\nkey pair; see `S3CompatibleRequest`.\n",
  })

export type S3AssumeRole = z.infer<typeof S3AssumeRoleSchema>

export const S3CompatibleResponseSchema = z
  .object({
    s3_endpoint: S3CompatibleS3EndpointSchema,
    access_key_id: z.string().meta({ description: 'EXPERIMENTAL. The access key ID.' }),
    assume_role: S3AssumeRoleSchema.exactOptional(),
  })
  .meta({
    description:
      'EXPERIMENTAL. An `s3_compatible` storage credential as returned, without its write-only\n`secret_access_key`; see `S3CompatibleRequest`.\n',
  })

export type S3CompatibleResponse = z.infer<typeof S3CompatibleResponseSchema>

export const CredentialPurposeSchema = z.literal('STORAGE')

export type CredentialPurpose = z.infer<typeof CredentialPurposeSchema>

export const CredentialInfoSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The credential name. The name must be unique within the metastore.' })
    .exactOptional(),
  aws_iam_role: AwsIamRoleResponseSchema.exactOptional(),
  s3_compatible: S3CompatibleResponseSchema.exactOptional(),
  comment: z
    .string()
    .meta({ description: 'Comment associated with the credential.' })
    .exactOptional(),
  owner: z
    .string()
    .meta({ description: 'Username of current owner of credential.' })
    .exactOptional(),
  full_name: z.string().meta({ description: 'The full name of the credential.' }).exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the credential.' }).exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Time at which this Credential was created, in epoch milliseconds.' })
    .exactOptional(),
  created_by: z.string().meta({ description: 'Username of credential creator.' }).exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Time at which this credential was last modified, in epoch milliseconds.',
    })
    .exactOptional(),
  updated_by: z
    .string()
    .meta({ description: 'Username of user who last modified the credential.' })
    .exactOptional(),
  purpose: CredentialPurposeSchema.exactOptional(),
})

export type CredentialInfo = z.infer<typeof CredentialInfoSchema>

export const AwsIamRoleRequestSchema = z.object({ role_arn: AwsIamRoleArnSchema })

export type AwsIamRoleRequest = z.infer<typeof AwsIamRoleRequestSchema>

export const S3CompatibleRequestSchema = z
  .object({
    s3_endpoint: S3CompatibleS3EndpointSchema,
    access_key_id: z.string().meta({ description: 'EXPERIMENTAL. The access key ID.' }),
    secret_access_key: z
      .string()
      .meta({ description: 'EXPERIMENTAL. The secret access key. Write-only; never returned.' }),
    assume_role: S3AssumeRoleSchema.exactOptional(),
  })
  .meta({
    description:
      "EXPERIMENTAL. Available only when the server property `server.s3-compatible-storage.enabled`\nis `true`; otherwise a create or update request that sets one, and vending for paths under\none, fail with `INVALID_ARGUMENT`. Access key pair of S3-compatible storage, and the\nstorage's S3 endpoint. With `assume_role`, the key pair signs AssumeRole on the storage's\nSTS, and Unity Catalog vends the resulting short-lived credentials scoped to the requested\npath and privilege. Without `assume_role`, the key pair is the only identity, and the\nserver property `server.s3-compatible-storage.static-key-vending` decides what clients\nreceive:\n * `endpoint-only` (default): the S3 endpoint and region, but no keys. The server uses the\n   key pair for its own storage access; engines bring their own keys. Its\n   `expiration_time`, an hour ahead, tells engines when they may fetch again, to pick up a\n   changed endpoint; one that does not, such as the UC Hadoop connector, picks it up on\n   its first table load after that time.\n * `static-key`: the key pair itself. Its `expiration_time`, an hour ahead, only\n   tells engines when to fetch credentials again, so that they pick up an updated key pair:\n   the key pair stays valid until the storage rotates or revokes it, and changing Unity\n   Catalog permissions does not revoke a key pair already vended. The storage applies the\n   key pair's own permissions rather than the requested path and privilege. The Iceberg REST\n   table config carries no expiration, so Iceberg clients keep the key pair until they\n   load the table again.\nPaths stay `s3://<bucket>/<path>` everywhere: a path reaches the storage of the credential\nof the external location covering it. External locations cannot overlap, so each path has\none storage, and one bucket name can be on several storage systems under different\nlocations. An update replaces the whole object (see `updateCredential`); changing the\nendpoint moves every path under the credential's locations, for example to the storage's new\nhost name.\n",
  })

export type S3CompatibleRequest = z.infer<typeof S3CompatibleRequestSchema>

export const CreateCredentialRequestSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The credential name. The name must be unique within the metastore.' }),
  comment: z
    .string()
    .meta({ description: 'Comment associated with the credential.' })
    .exactOptional(),
  aws_iam_role: AwsIamRoleRequestSchema.exactOptional(),
  s3_compatible: S3CompatibleRequestSchema.exactOptional(),
  purpose: CredentialPurposeSchema,
})

export type CreateCredentialRequest = z.infer<typeof CreateCredentialRequestSchema>

export const UpdateCredentialRequestSchema = z.object({
  comment: z
    .string()
    .meta({ description: 'Comment associated with the credential.' })
    .exactOptional(),
  owner: z
    .string()
    .meta({ description: 'Username of the new owner. The user must already exist.' })
    .exactOptional(),
  aws_iam_role: AwsIamRoleRequestSchema.exactOptional(),
  s3_compatible: S3CompatibleRequestSchema.exactOptional(),
  new_name: z.string().meta({ description: 'New name for the credential.' }).exactOptional(),
})

export type UpdateCredentialRequest = z.infer<typeof UpdateCredentialRequestSchema>

export const ListCredentialsResponseSchema = z.object({
  credentials: z
    .array(CredentialInfoSchema)
    .meta({ description: 'An array of credential information objects.' })
    .exactOptional(),
  next_page_token: z
    .string()
    .meta({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    })
    .exactOptional(),
})

export type ListCredentialsResponse = z.infer<typeof ListCredentialsResponseSchema>

export const ExternalLocationInfoSchema = z.object({
  browse_only: z
    .boolean()
    .meta({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the external location.' }).exactOptional(),
  id: z
    .string()
    .meta({ description: 'Unique identifier for the external location.' })
    .exactOptional(),
  url: z.string().meta({ description: 'Path URL of the external location.' }).exactOptional(),
  credential_name: z
    .string()
    .meta({
      description:
        'Name of the storage credential used with this location. Omitted when the credential no longer exists, for example after it was force-deleted. Updating the external location with a new credential_name repairs it.',
    })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  owner: z.string().meta({ description: 'The owner of the external location.' }).exactOptional(),
  credential_id: z
    .string()
    .meta({ description: "Unique ID of the location's storage credential." })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Time at which this external location was created, in epoch milliseconds.',
    })
    .exactOptional(),
  created_by: z
    .string()
    .meta({ description: 'Username of external location creator.' })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Time at which external location this was last modified, in epoch milliseconds.',
    })
    .exactOptional(),
  updated_by: z
    .string()
    .meta({ description: 'Username of user who last modified the external location.' })
    .exactOptional(),
})

export type ExternalLocationInfo = z.infer<typeof ExternalLocationInfoSchema>

export const CreateExternalLocationSchema = z.object({
  name: z.string().meta({ description: 'Name of the external location.' }),
  url: z.string().meta({ description: 'Path URL of the external location.' }),
  credential_name: z
    .string()
    .meta({ description: 'Name of the storage credential used with this location.' }),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
})

export type CreateExternalLocation = z.infer<typeof CreateExternalLocationSchema>

export const UpdateExternalLocationSchema = z.object({
  url: z.string().meta({ description: 'Path URL of the external location.' }).exactOptional(),
  credential_name: z
    .string()
    .meta({
      description:
        'Name of the storage credential used with this location. Setting it on an external location whose credential was force-deleted repairs the location.',
    })
    .exactOptional(),
  comment: z
    .string()
    .meta({ description: 'User-provided free-form text description.' })
    .exactOptional(),
  owner: z
    .string()
    .meta({ description: 'Username of the new owner. The user must already exist.' })
    .exactOptional(),
  new_name: z.string().meta({ description: 'New name for the external location.' }).exactOptional(),
  force: z
    .boolean()
    .meta({ description: 'Force the url change even if the external location is in use.' })
    .exactOptional(),
})

export type UpdateExternalLocation = z.infer<typeof UpdateExternalLocationSchema>

export const ListExternalLocationsResponseSchema = z.object({
  external_locations: z
    .array(ExternalLocationInfoSchema)
    .meta({ description: 'An array of external locations.' })
    .exactOptional(),
  next_page_token: z
    .string()
    .meta({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages. __page_token__ should be set to this value for the next request (for the next page of results).',
    })
    .exactOptional(),
})

export type ListExternalLocationsResponse = z.infer<typeof ListExternalLocationsResponseSchema>

export const DeltaCommitInfoSchema = z
  .object({
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The version of this commit.' }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp for when the commit was made. This is the in-commit timestamp as produced by the Delta client writing to the table.',
      }),
    file_name: z.string().meta({ description: 'The filename of the UUID-based commit file.' }),
    file_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the commit file in bytes.' }),
    file_modification_timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The modification time of the commit file. This is the mod time of the file as written to the file system.',
      }),
  })
  .meta({ description: 'Represents a Delta commit version.' })

export type DeltaCommitInfo = z.infer<typeof DeltaCommitInfoSchema>

export const ColumnInfosSchema = z
  .object({
    columns: z
      .array(ColumnInfoSchema)
      .max(32768)
      .meta({ description: 'The array of column descriptions.' })
      .exactOptional(),
  })
  .meta({ description: 'The schema of the table.' })

export type ColumnInfos = z.infer<typeof ColumnInfosSchema>

export const DeltaCommitMetadataPropertiesSchema = z
  .object({ properties: SecurablePropertiesMapSchema.exactOptional() })
  .meta({ description: 'The properties of the Delta table. Updated by UC if set.' })

export type DeltaCommitMetadataProperties = z.infer<typeof DeltaCommitMetadataPropertiesSchema>

export const DeltaMetadataSchema = z
  .object({
    description: z.string().meta({ description: 'The table comment.' }).exactOptional(),
    schema: ColumnInfosSchema.exactOptional(),
    properties: DeltaCommitMetadataPropertiesSchema.exactOptional(),
  })
  .meta({
    description:
      'Represents a Delta metadata action (see https://github.com/delta-io/delta/blob/master/PROTOCOL.md#change-metadata for more information).',
  })

export type DeltaMetadata = z.infer<typeof DeltaMetadataSchema>

export const DeltaUniformIcebergSchema = z
  .object({
    metadata_location: z
      .url()
      .meta({
        description:
          'The latest Iceberg metadata location.\nExample: s3://abc/def/metadata/v1.json\n',
      }),
    converted_delta_version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The Delta version that was converted to Iceberg to produce the Iceberg metadata location.\nIt should match the Delta version in the commit info.\nExample: 1044\n',
      }),
    converted_delta_timestamp: z
      .string()
      .meta({
        description:
          'The timestamp that Delta finished conversion to produce the Iceberg metadata location.\nThe string must represent a valid instant in UTC with ISO 8601 format.\nExample: 2025-01-04T03:13:11.423Z\n',
      }),
    base_converted_delta_version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Optional Delta version used to incrementally convert Delta changes to Iceberg changes to\nproduce the latest Iceberg metadata at the metadata_location.\nExample: 1042\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Iceberg conversion metadata tracking the Delta-to-Iceberg conversion state.\nIt contains the metadata location pointer, converted Delta version, timestamp, and \noptional base converted Delta version of the corresponding conversion.\n',
  })

export type DeltaUniformIceberg = z.infer<typeof DeltaUniformIcebergSchema>

export const DeltaUniformSchema = z
  .object({
    iceberg: DeltaUniformIcebergSchema.meta({
      description: 'Metadata for Delta UniForm Iceberg conversion.',
    }),
  })
  .meta({
    description:
      "Uniform metadata that can be atomically committed alongside a Delta commit.\nUniform enables Delta tables to be read by other table formats (e.g. Iceberg)\nwithout data conversion. When this message is provided in a Commit request,\nUC will atomically update the table's format-specific metadata during the commit.\n",
  })

export type DeltaUniform = z.infer<typeof DeltaUniformSchema>

export const DeltaCommitSchema = z
  .object({
    table_id: z
      .string()
      .meta({
        description: 'The ID of the table to commit to. This ID uniquely identifies a table.',
      }),
    table_uri: z
      .string()
      .meta({
        description:
          'The URI of the storage location of the table. If the table_id exists but the table_uri is \ndifferent from the one previously registered (e.g., if the client moved the table), the request will fail.\nExample: s3://bucket-name/tables/some-table-id\n',
      }),
    commit_info: DeltaCommitInfoSchema.exactOptional(),
    latest_backfilled_version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The highest version of the commits that have been backfilled for this table; meaning UC no longer \nneeds to keep track of commits of versions <= this version.\n',
      })
      .exactOptional(),
    metadata: DeltaMetadataSchema.exactOptional(),
    uniform: DeltaUniformSchema.meta({
      description:
        "Optional UniForm metadata to be committed alongside this Delta commit. Whether this field is\nstrictly required by a UC API compatible implementation is left up to the implementation.\nIt is set by UniForm conversion processes after converting a Delta commit. When set, \nUC will atomically update the table's format-specific metadata (e.g. DeltaUniformIceberg),\nkeeping the conversion state synchronized with the Delta version.\nUniform enables Delta tables to be read by other table formats (e.g., Iceberg) without data conversion.\nIndependent of the `metadata` field, both can be provided together or separately.\n`commit_info` must be set for this to be set. A request that only sets `latest_backfilled_version`\nadds no commit to convert.\n",
    }).exactOptional(),
  })
  .meta({
    description:
      'Request body for committing changes to a specified Delta table. At least one of commit_info and latest_backfilled_version must be present.',
  })

export type DeltaCommit = z.infer<typeof DeltaCommitSchema>

export const DeltaCommitResponseSchema = z
  .object({})
  .meta({ description: 'The response for the Delta commit action' })

export type DeltaCommitResponse = z.infer<typeof DeltaCommitResponseSchema>

export const DeltaGetCommitsSchema = z.object({
  table_id: z
    .string()
    .meta({
      description:
        'The ID of the table to get the commits for. This ID uniquely identifies a table.',
    }),
  table_uri: z
    .string()
    .meta({
      description:
        'The URI of the storage location of the table. If the table_id exists but the table_uri is \ndifferent from the one previously registered (e.g., if the client moved the table), the request will fail.\nExample: s3://bucket-name/tables/some-table-id\n',
    }),
  start_version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The start version from which to retrieve commits (inclusive). This along with the\noptional end_version specifies the range of commit versions that this request wants.\n',
    }),
  end_version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The end version upto which to retrieve commits (inclusive).\nIf not set, the latest version will be used as the end version. This does not affect the\nlatest_table_version in the response.\nIf num of commits that meet this criteria is larger than a limit set by server config,\nthe response will be limited to the first X commits. Call can send request again with a\nlarger start_version according to the response to get the remaining commits.\n',
    })
    .exactOptional(),
})

export type DeltaGetCommits = z.infer<typeof DeltaGetCommitsSchema>

export const DeltaGetCommitsResponseSchema = z.object({
  commits: z
    .array(DeltaCommitInfoSchema)
    .meta({
      description: 'The list of unbackfilled Delta table commits. Can be in arbitrary order.',
    }),
  latest_table_version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        "Represents the latest version of the table tracked by UC. For a newly created managed table\nwith no commits, this returns 0. Use this field to manage pagination —\nif the returned commits don't cover the range up to latest_table_version or end_version (whichever is smaller),\nit indicates that more unbackfilled commits may be available.\n",
    }),
})

export type DeltaGetCommitsResponse = z.infer<typeof DeltaGetCommitsResponseSchema>

export const IncludeBrowseParamsSchema = z.stringbool().default(false)

export const getCatalogsHandler = defineHandler({
  query: z.object({
    page_token: z.string().exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(1000),
      )
      .exactOptional(),
    include_browse: z.stringbool().default(false).exactOptional(),
  }),
  response: ListCatalogsResponseSchema,
})

export const postCatalogsHandler = defineHandler({
  json: CreateCatalogSchema,
  response: CatalogInfoSchema,
})

export const getCatalogsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ include_browse: z.stringbool().default(false).exactOptional() }),
  response: CatalogInfoSchema,
})

export const deleteCatalogsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
  response: z.any(),
})

export const patchCatalogsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: UpdateCatalogSchema,
  response: CatalogInfoSchema,
})

export const getSchemasHandler = defineHandler({
  query: z.object({
    catalog_name: z.string(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(1000),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
    include_browse: z.stringbool().default(false).exactOptional(),
  }),
  response: ListSchemasResponseSchema,
})

export const postSchemasHandler = defineHandler({
  json: CreateSchemaSchema,
  response: SchemaInfoSchema,
})

export const getSchemasFullNameHandler = defineHandler({
  param: z.object({ full_name: z.string() }),
  query: z.object({ include_browse: z.stringbool().default(false).exactOptional() }),
  response: SchemaInfoSchema,
})

export const deleteSchemasFullNameHandler = defineHandler({
  param: z.object({ full_name: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
  response: z.any(),
})

export const patchSchemasFullNameHandler = defineHandler({
  param: z.object({ full_name: z.string() }),
  json: UpdateSchemaSchema,
  response: SchemaInfoSchema,
})

export const postStagingTablesHandler = defineHandler({
  json: CreateStagingTableSchema,
  response: StagingTableInfoSchema,
})

export const getTablesHandler = defineHandler({
  query: z.object({
    catalog_name: z.string(),
    schema_name: z.string(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(50),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
    include_browse: z.stringbool().default(false).exactOptional(),
  }),
  response: ListTablesResponseSchema,
})

export const postTablesHandler = defineHandler({
  json: CreateTableSchema,
  response: TableInfoSchema,
})

export const getTablesFullNameHandler = defineHandler({
  param: z.object({ full_name: z.string() }),
  query: z.object({
    read_streaming_table_as_managed: z.stringbool().default(true).exactOptional(),
    read_materialized_view_as_managed: z.stringbool().default(true).exactOptional(),
    include_browse: z.stringbool().default(false).exactOptional(),
  }),
  response: TableInfoSchema,
})

export const deleteTablesFullNameHandler = defineHandler({
  param: z.object({ full_name: z.string() }),
  response: z.any(),
})

export const patchTablesFullNameHandler = defineHandler({
  param: z.object({ full_name: z.string() }),
  json: UpdateTableSchema,
  response: TableInfoSchema,
})

export const getVolumesHandler = defineHandler({
  query: z.object({
    catalog_name: z.string(),
    schema_name: z.string(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(10000),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
    include_browse: z.stringbool().default(false).exactOptional(),
  }),
  response: ListVolumesResponseContentSchema,
})

export const postVolumesHandler = defineHandler({
  json: CreateVolumeRequestContentSchema,
  response: VolumeInfoSchema,
})

export const getVolumesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ include_browse: z.stringbool().default(false).exactOptional() }),
  response: VolumeInfoSchema,
})

export const deleteVolumesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.any(),
})

export const patchVolumesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: UpdateVolumeRequestContentSchema,
  response: VolumeInfoSchema,
})

export const postTemporaryModelVersionCredentialsHandler = defineHandler({
  json: GenerateTemporaryModelVersionCredentialSchema,
  response: TemporaryCredentialsSchema,
})

export const postTemporaryTableCredentialsHandler = defineHandler({
  json: GenerateTemporaryTableCredentialSchema,
  response: TemporaryCredentialsSchema,
})

export const postTemporaryVolumeCredentialsHandler = defineHandler({
  json: GenerateTemporaryVolumeCredentialSchema,
  response: TemporaryCredentialsSchema,
})

export const getFunctionsHandler = defineHandler({
  query: z.object({
    catalog_name: z.string(),
    schema_name: z.string(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(1000),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
    include_browse: z.stringbool().default(false).exactOptional(),
  }),
  response: ListFunctionsResponseSchema,
})

export const postFunctionsHandler = defineHandler({
  json: CreateFunctionRequestSchema,
  response: FunctionInfoSchema,
})

export const getFunctionsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ include_browse: z.stringbool().default(false).exactOptional() }),
  response: FunctionInfoSchema,
})

export const deleteFunctionsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.any(),
})

export const patchFunctionsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: UpdateFunctionSchema,
  response: FunctionInfoSchema,
})

export const getModelsHandler = defineHandler({
  query: z.object({
    catalog_name: z.string().exactOptional(),
    schema_name: z.string().exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(50),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
    include_browse: z.stringbool().default(false).exactOptional(),
  }),
  response: ListRegisteredModelsResponseSchema,
})

export const postModelsHandler = defineHandler({
  json: CreateRegisteredModelSchema,
  response: RegisteredModelInfoSchema,
})

export const getModelsFullNameHandler = defineHandler({
  param: z.object({ full_name: z.string() }),
  query: z.object({ include_browse: z.stringbool().default(false).exactOptional() }),
  response: RegisteredModelInfoSchema,
})

export const deleteModelsFullNameHandler = defineHandler({
  param: z.object({ full_name: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
  response: z.any(),
})

export const patchModelsFullNameHandler = defineHandler({
  param: z.object({ full_name: z.string() }),
  json: UpdateRegisteredModelSchema,
  response: RegisteredModelInfoSchema,
})

export const postModelsVersionsHandler = defineHandler({
  json: CreateModelVersionSchema,
  response: ModelVersionInfoSchema,
})

export const getModelsFullNameVersionsHandler = defineHandler({
  param: z.object({ full_name: z.string() }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(50),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: ListModelVersionsResponseSchema,
})

export const getModelsFullNameVersionsVersionHandler = defineHandler({
  param: z.object({ full_name: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
  response: ModelVersionInfoSchema,
})

export const deleteModelsFullNameVersionsVersionHandler = defineHandler({
  param: z.object({ full_name: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
  response: z.any(),
})

export const patchModelsFullNameVersionsVersionHandler = defineHandler({
  param: z.object({ full_name: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
  json: UpdateModelVersionSchema,
  response: ModelVersionInfoSchema,
})

export const patchModelsFullNameVersionsVersionFinalizeHandler = defineHandler({
  param: z.object({ full_name: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
  json: FinalizeModelVersionSchema,
  response: ModelVersionInfoSchema,
})

export const postTemporaryPathCredentialsHandler = defineHandler({
  json: GenerateTemporaryPathCredentialSchema,
  response: TemporaryCredentialsSchema,
})

export const getPermissionsSecurableTypeFullNameHandler = defineHandler({
  param: z.object({ securable_type: SecurableTypeSchema, full_name: z.string() }),
  query: z.object({ principal: z.string().exactOptional() }),
  response: PermissionsListSchema,
})

export const patchPermissionsSecurableTypeFullNameHandler = defineHandler({
  param: z.object({ securable_type: SecurableTypeSchema, full_name: z.string() }),
  json: UpdatePermissionsSchema,
  response: PermissionsListSchema,
})

export const getMetastoreSummaryHandler = defineHandler({
  response: GetMetastoreSummaryResponseSchema,
})

export const getCredentialsHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(1000),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
    purpose: CredentialPurposeSchema.exactOptional(),
  }),
  response: ListCredentialsResponseSchema,
})

export const postCredentialsHandler = defineHandler({
  json: CreateCredentialRequestSchema,
  response: CredentialInfoSchema,
})

export const getCredentialsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: CredentialInfoSchema,
})

export const deleteCredentialsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
  response: z.any(),
})

export const patchCredentialsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: UpdateCredentialRequestSchema,
  response: CredentialInfoSchema,
})

export const getExternalLocationsHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(1000),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
    include_browse: z.stringbool().default(false).exactOptional(),
  }),
  response: ListExternalLocationsResponseSchema,
})

export const postExternalLocationsHandler = defineHandler({
  json: CreateExternalLocationSchema,
  response: ExternalLocationInfoSchema,
})

export const getExternalLocationsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ include_browse: z.stringbool().default(false).exactOptional() }),
  response: ExternalLocationInfoSchema,
})

export const deleteExternalLocationsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
})

export const patchExternalLocationsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: UpdateExternalLocationSchema,
  response: ExternalLocationInfoSchema,
})

export const getDeltaPreviewCommitsHandler = defineHandler({
  json: DeltaGetCommitsSchema,
  response: DeltaGetCommitsResponseSchema,
})

export const postDeltaPreviewCommitsHandler = defineHandler({
  json: DeltaCommitSchema,
  response: DeltaCommitResponseSchema,
})

import { t } from 'elysia'

export const SecurablePropertiesMapSchema = t.Record(t.String(), t.String(), {
  description: 'A map of key-value properties attached to the securable.',
})

export const VolumeTypeSchema = t.UnionEnum(['MANAGED', 'EXTERNAL'], {
  description: 'The type of the volume',
  default: undefined,
})

export const CreateVolumeRequestContentSchema = t.Object({
  catalog_name: t.String({
    description: 'The name of the catalog where the schema and the volume are',
  }),
  schema_name: t.String({ description: 'The name of the schema where the volume is' }),
  name: t.String({ description: 'The name of the volume' }),
  volume_type: VolumeTypeSchema,
  comment: t.Optional(
    t.String({ minLength: 1, maxLength: 65536, description: 'The comment attached to the volume' }),
  ),
  storage_location: t.Optional(t.String({ description: 'The storage location of the volume' })),
})

export const VolumeInfoSchema = t.Object({
  browse_only: t.Optional(
    t.Boolean({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  catalog_name: t.Optional(
    t.String({ description: 'The name of the catalog where the schema and the volume are' }),
  ),
  schema_name: t.Optional(t.String({ description: 'The name of the schema where the volume is' })),
  name: t.Optional(t.String({ description: 'The name of the volume' })),
  comment: t.Optional(
    t.String({ minLength: 1, maxLength: 65536, description: 'The comment attached to the volume' }),
  ),
  owner: t.Optional(t.String({ description: 'The identifier of the user who owns the volume' })),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this volume was created, in epoch milliseconds.',
    }),
  ),
  created_by: t.Optional(
    t.String({ description: 'TThe identifier of the user who created the volume' }),
  ),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this volume was last modified, in epoch milliseconds.',
    }),
  ),
  updated_by: t.Optional(
    t.String({ description: 'The identifier of the user who updated the volume last time' }),
  ),
  volume_id: t.Optional(t.String({ description: 'Unique identifier of the volume' })),
  volume_type: t.Optional(VolumeTypeSchema),
  storage_location: t.Optional(t.String({ description: 'The storage location of the volume' })),
  full_name: t.Optional(
    t.String({
      description:
        'Full name of volume, in form of __catalog_name__.__schema_name__.__volume_name__.',
    }),
  ),
})

export const ListVolumesResponseContentSchema = t.Object({
  volumes: t.Optional(t.Array(VolumeInfoSchema)),
  next_page_token: t.Optional(
    t.String({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request to retrieve the next page of results.\n',
    }),
  ),
})

export const UpdateVolumeRequestContentSchema = t.Object({
  owner: t.Optional(
    t.String({ description: 'Username of the new owner. The user must already exist.' }),
  ),
  comment: t.Optional(
    t.String({ minLength: 1, maxLength: 65536, description: 'The comment attached to the volume' }),
  ),
  new_name: t.Optional(t.String({ description: 'New name for the volume.' })),
})

export const ColumnTypeNameSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Name of type (INT, STRUCT, MAP, etc.).', default: undefined },
)

export const ColumnInfoSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of Column.' })),
  type_text: t.Optional(
    t.String({ description: 'Full data type specification as SQL/catalogString text.' }),
  ),
  type_json: t.Optional(
    t.String({ description: 'Full data type specification, JSON-serialized.' }),
  ),
  type_name: t.Optional(ColumnTypeNameSchema),
  type_precision: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Digits of precision; required for DecimalTypes.',
    }),
  ),
  type_scale: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Digits to right of decimal; Required for DecimalTypes.',
    }),
  ),
  type_interval_type: t.Optional(t.String({ description: 'Format of IntervalType.' })),
  position: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Ordinal position of column (starting at position 0).',
    }),
  ),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  nullable: t.Optional(t.Boolean({ description: 'Whether field may be Null.', default: 'true' })),
  partition_index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Partition index for column.',
    }),
  ),
})

export const TableTypeSchema = t.UnionEnum(
  ['MANAGED', 'EXTERNAL', 'STREAMING_TABLE', 'MATERIALIZED_VIEW', 'METRIC_VIEW', 'VIEW'],
  { default: undefined },
)

export const DataSourceFormatSchema = t.UnionEnum(
  ['DELTA', 'ICEBERG', 'CSV', 'JSON', 'AVRO', 'PARQUET', 'ORC', 'TEXT'],
  { description: 'Data source format', default: undefined },
)

export const TableDependencySchema = t.Object(
  {
    table_full_name: t.String({
      description:
        'Full name of the dependent table, in the form of __catalog_name__.__schema_name__.__table_name__.',
    }),
  },
  { description: 'A table that is dependent on a SQL object.' },
)

export const FunctionDependencySchema = t.Object(
  {
    function_full_name: t.String({
      description:
        'Full name of the dependent function, in the form of __catalog_name__.__schema_name__.__function_name__.',
    }),
  },
  { description: 'A function that is dependent on a SQL object.' },
)

export const DependencySchema = t.Object(
  { table: t.Optional(TableDependencySchema), function: t.Optional(FunctionDependencySchema) },
  {
    description:
      'A dependency of a SQL object. Either the __table__ field or the __function__ field must be defined.',
  },
)

export const DependencyListSchema = t.Object(
  {
    dependencies: t.Optional(t.Array(DependencySchema, { description: 'Array of dependencies.' })),
  },
  { description: 'A list of dependencies.' },
)

export const TableInfoSchema = t.Object({
  browse_only: t.Optional(
    t.Boolean({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of table, relative to parent schema.' })),
  catalog_name: t.Optional(t.String({ description: 'Name of parent catalog.' })),
  schema_name: t.Optional(
    t.String({ description: 'Name of parent schema relative to its parent catalog.' }),
  ),
  table_type: t.Optional(TableTypeSchema),
  data_source_format: t.Optional(DataSourceFormatSchema),
  columns: t.Optional(
    t.Array(ColumnInfoSchema, {
      description: "The array of __ColumnInfo__ definitions of the table's columns.",
    }),
  ),
  storage_location: t.Optional(
    t.String({ description: 'Storage root URL for table (for **MANAGED**, **EXTERNAL** tables)' }),
  ),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  properties: t.Optional(SecurablePropertiesMapSchema),
  owner: t.Optional(t.String({ description: 'Username of current owner of table.' })),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this table was created, in epoch milliseconds.',
    }),
  ),
  created_by: t.Optional(t.String({ description: 'Username of table creator.' })),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this table was last modified, in epoch milliseconds.',
    }),
  ),
  updated_by: t.Optional(
    t.String({ description: 'Username of user who last modified the table.' }),
  ),
  table_id: t.Optional(t.String({ description: 'Unique identifier for the table.' })),
  view_definition: t.Optional(
    t.String({
      description:
        'Definition text for view-like table types such as VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, and METRIC_VIEW. The format depends on the table type (SQL for views, YAML for metric views).',
    }),
  ),
  view_dependencies: t.Optional(DependencyListSchema),
})

export const CreateTableSchema = t.Object({
  name: t.String({ description: 'Name of table, relative to parent schema.' }),
  catalog_name: t.String({ description: 'Name of parent catalog.' }),
  schema_name: t.String({ description: 'Name of parent schema relative to its parent catalog.' }),
  table_type: TableTypeSchema,
  data_source_format: t.Optional(DataSourceFormatSchema),
  columns: t.Array(ColumnInfoSchema, {
    description: "The array of __ColumnInfo__ definitions of the table's columns.",
  }),
  storage_location: t.Optional(t.String({ description: 'Storage root URL for external table' })),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  properties: t.Optional(SecurablePropertiesMapSchema),
  view_definition: t.Optional(
    t.String({
      description:
        'Definition text for view-like table types such as VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, and METRIC_VIEW. The format depends on the table type (SQL for views, YAML for metric views).',
    }),
  ),
  view_dependencies: t.Optional(DependencyListSchema),
})

export const StagingTableInfoSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of table, relative to parent schema.' })),
  catalog_name: t.Optional(t.String({ description: 'Name of parent catalog.' })),
  schema_name: t.Optional(
    t.String({ description: 'Name of parent schema relative to its parent catalog.' }),
  ),
  id: t.Optional(t.String({ description: 'Unique identifier for the table.' })),
  staging_location: t.Optional(t.String({ description: 'URI generated for the staging table' })),
})

export const CreateStagingTableSchema = t.Object({
  name: t.String({ description: 'Name of table, relative to parent schema.' }),
  catalog_name: t.String({ description: 'Name of parent catalog.' }),
  schema_name: t.String({ description: 'Name of parent schema relative to its parent catalog.' }),
})

export const ListTablesResponseSchema = t.Object({
  tables: t.Optional(
    t.Array(TableInfoSchema, { description: 'An array of table information objects.' }),
  ),
  next_page_token: t.Optional(
    t.String({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export const SchemaInfoSchema = t.Object({
  browse_only: t.Optional(
    t.Boolean({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of schema, relative to parent catalog.' })),
  catalog_name: t.Optional(t.String({ description: 'Name of parent catalog.' })),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  properties: t.Optional(SecurablePropertiesMapSchema),
  full_name: t.Optional(
    t.String({ description: 'Full name of schema, in form of __catalog_name__.__schema_name__.' }),
  ),
  owner: t.Optional(t.String({ description: 'Username of current owner of schema.' })),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this schema was created, in epoch milliseconds.',
    }),
  ),
  created_by: t.Optional(t.String({ description: 'Username of schema creator.' })),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this schema was last modified, in epoch milliseconds.',
    }),
  ),
  updated_by: t.Optional(t.String({ description: 'Username of user who last modified schema.' })),
  schema_id: t.Optional(t.String({ description: 'Unique identifier for the schema.' })),
  storage_root: t.Optional(
    t.String({
      description:
        'Storage root URL for managed storage location of schema. This can be set when creating a\nschema. Example: s3://bucket/ucroot\n',
    }),
  ),
  storage_location: t.Optional(
    t.String({
      description:
        'Storage Location URL (full path) for managed storage location of schema. This is an\nautomatically generated unique path under storage_root. If it is absent, managed\nsecurables under this schema will try to use storage_location of the parent catalog\ninstead. Example: s3://bucket/ucroot/__unitystorage/schemas/{schema_id}\n',
    }),
  ),
})

export const CreateSchemaSchema = t.Object({
  name: t.String({ description: 'Name of schema, relative to parent catalog.' }),
  catalog_name: t.String({ description: 'Name of parent catalog.' }),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  properties: t.Optional(SecurablePropertiesMapSchema),
  storage_root: t.Optional(
    t.String({
      description:
        'Storage root URL for managed storage location of schema. If not set, managed securables\nunder this schema will try to use the storage_location of the parent catalog instead.\nExample: s3://bucket/ucroot\n',
    }),
  ),
})

export const UpdateSchemaSchema = t.Object({
  owner: t.Optional(
    t.String({ description: 'Username of the new owner. The user must already exist.' }),
  ),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  properties: t.Optional(SecurablePropertiesMapSchema),
  new_name: t.Optional(t.String({ description: 'New name for the schema.' })),
})

export const ListSchemasResponseSchema = t.Object({
  schemas: t.Optional(
    t.Array(SchemaInfoSchema, { description: 'An array of schema information objects.' }),
  ),
  next_page_token: t.Optional(
    t.String({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export const CatalogInfoSchema = t.Object({
  browse_only: t.Optional(
    t.Boolean({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of catalog.' })),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  properties: t.Optional(SecurablePropertiesMapSchema),
  owner: t.Optional(t.String({ description: 'Username of current owner of catalog.' })),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this catalog was created, in epoch milliseconds.',
    }),
  ),
  created_by: t.Optional(t.String({ description: 'Username of catalog creator.' })),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this catalog was last modified, in epoch milliseconds.',
    }),
  ),
  updated_by: t.Optional(t.String({ description: 'Username of user who last modified catalog.' })),
  id: t.Optional(t.String({ description: 'Unique identifier for the catalog.' })),
  storage_root: t.Optional(
    t.String({
      description:
        'Storage root URL for managed storage location of catalog. This can be set when creating\na catalog. Example: s3://bucket/ucroot\n',
    }),
  ),
  storage_location: t.Optional(
    t.String({
      description:
        'Storage Location URL (full path) for managed storage location of catalog. This is an\nautomatically generated unique path under storage_root.\nExample: s3://bucket/ucroot/__unitystorage/catalogs/{catalog_id}\n',
    }),
  ),
})

export const CreateCatalogSchema = t.Object({
  name: t.String({ description: 'Name of catalog.' }),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  properties: t.Optional(SecurablePropertiesMapSchema),
  storage_root: t.Optional(
    t.String({
      description:
        'Storage root URL for managed storage location of catalog. Example: s3://bucket/ucroot\n',
    }),
  ),
})

export const UpdateCatalogSchema = t.Object({
  owner: t.Optional(
    t.String({ description: 'Username of the new owner. The user must already exist.' }),
  ),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  properties: t.Optional(SecurablePropertiesMapSchema),
  new_name: t.Optional(t.String({ description: 'New name for the catalog.' })),
})

export const ListCatalogsResponseSchema = t.Object({
  catalogs: t.Optional(
    t.Array(CatalogInfoSchema, { description: 'An array of catalog information objects.' }),
  ),
  next_page_token: t.Optional(
    t.String({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export const FunctionParameterTypeSchema = t.UnionEnum(['PARAM', 'COLUMN'], {
  description: 'The type of function parameter.',
  default: undefined,
})

export const FunctionParameterModeSchema = t.Literal('IN', {
  description: 'The mode of the function parameter.',
})

export const FunctionParameterInfoSchema = t.Object({
  name: t.String({ description: 'Name of parameter.' }),
  type_text: t.String({ description: 'Full data type spec, SQL/catalogString text.' }),
  type_json: t.String({ description: 'Full data type spec, JSON-serialized.' }),
  type_name: ColumnTypeNameSchema,
  type_precision: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Digits of precision; required on Create for DecimalTypes.',
    }),
  ),
  type_scale: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Digits to right of decimal; Required on Create for DecimalTypes.',
    }),
  ),
  type_interval_type: t.Optional(t.String({ description: 'Format of IntervalType.' })),
  position: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Ordinal position of column (starting at position 0).',
  }),
  parameter_mode: t.Optional(FunctionParameterModeSchema),
  parameter_type: t.Optional(FunctionParameterTypeSchema),
  parameter_default: t.Optional(t.String({ description: 'Default value of the parameter.' })),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
})

export const FunctionParameterInfosSchema = t.Object({
  parameters: t.Optional(
    t.Array(FunctionParameterInfoSchema, {
      description:
        "The array of __FunctionParameterInfo__ definitions of the function's parameters.",
    }),
  ),
})

export const CreateFunctionSchema = t.Object({
  name: t.String({ description: 'Name of function, relative to parent schema.' }),
  catalog_name: t.String({ description: 'Name of parent catalog.' }),
  schema_name: t.String({ description: 'Name of parent schema relative to its parent catalog.' }),
  input_params: FunctionParameterInfosSchema,
  data_type: ColumnTypeNameSchema,
  full_data_type: t.String({ description: 'Pretty printed function data type.' }),
  return_params: t.Optional(FunctionParameterInfosSchema),
  routine_body: t.UnionEnum(['SQL', 'EXTERNAL'], {
    description:
      'Function language. When **EXTERNAL** is used, the language of the routine function should be specified in the __external_language__ field, \nand the __return_params__ of the function cannot be used (as **TABLE** return type is not supported),\nand the __sql_data_access__ field must be **NO_SQL**.\n',
    default: undefined,
  }),
  routine_definition: t.String({ description: 'Function body.' }),
  routine_dependencies: t.Optional(DependencyListSchema),
  parameter_style: t.Literal('S', {
    description: 'Function parameter style. **S** is the value for SQL.',
  }),
  is_deterministic: t.Boolean({ description: 'Whether the function is deterministic.' }),
  sql_data_access: t.UnionEnum(['CONTAINS_SQL', 'READS_SQL_DATA', 'NO_SQL'], {
    description: 'Function SQL data access.',
    default: undefined,
  }),
  is_null_call: t.Boolean({ description: 'Function null call.' }),
  security_type: t.Literal('DEFINER', { description: 'Function security type.' }),
  specific_name: t.String({
    description: 'Specific name of the function; Reserved for future use.',
  }),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  properties: t.Optional(
    t.String({ description: 'JSON-serialized key-value pair map, encoded (escaped) as a string.' }),
  ),
  external_language: t.Optional(t.String({ description: 'External language of the function.' })),
})

export const CreateFunctionRequestSchema = t.Object({ function_info: CreateFunctionSchema })

export const UpdateFunctionSchema = t.Object({
  owner: t.String({
    description:
      'Username of the new owner. Only a metastore admin can transfer a function to another user.',
  }),
})

export const UpdateTableSchema = t.Object({
  owner: t.String({
    description:
      'Username of the new owner. Only a metastore admin can transfer a view to another user.',
  }),
})

export const FunctionInfoSchema = t.Object({
  browse_only: t.Optional(
    t.Boolean({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of function, relative to parent schema.' })),
  catalog_name: t.Optional(t.String({ description: 'Name of parent catalog.' })),
  schema_name: t.Optional(
    t.String({ description: 'Name of parent schema relative to its parent catalog.' }),
  ),
  input_params: t.Optional(FunctionParameterInfosSchema),
  data_type: t.Optional(ColumnTypeNameSchema),
  full_data_type: t.Optional(t.String({ description: 'Pretty printed function data type.' })),
  return_params: t.Optional(FunctionParameterInfosSchema),
  routine_body: t.Optional(
    t.UnionEnum(['SQL', 'EXTERNAL'], {
      description:
        'Function language. When **EXTERNAL** is used, the language of the routine function should be specified in the __external_language__ field, \nand the __return_params__ of the function cannot be used (as **TABLE** return type is not supported),\nand the __sql_data_access__ field must be **NO_SQL**.\n',
      default: undefined,
    }),
  ),
  routine_definition: t.Optional(t.String({ description: 'Function body.' })),
  routine_dependencies: t.Optional(DependencyListSchema),
  parameter_style: t.Optional(
    t.Literal('S', { description: 'Function parameter style. **S** is the value for SQL.' }),
  ),
  is_deterministic: t.Optional(
    t.Boolean({ description: 'Whether the function is deterministic.' }),
  ),
  sql_data_access: t.Optional(
    t.UnionEnum(['CONTAINS_SQL', 'READS_SQL_DATA', 'NO_SQL'], {
      description: 'Function SQL data access.',
      default: undefined,
    }),
  ),
  is_null_call: t.Optional(t.Boolean({ description: 'Function null call.' })),
  security_type: t.Optional(t.Literal('DEFINER', { description: 'Function security type.' })),
  specific_name: t.Optional(
    t.String({ description: 'Specific name of the function; Reserved for future use.' }),
  ),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  properties: t.Optional(
    t.String({ description: 'JSON-serialized key-value pair map, encoded (escaped) as a string.' }),
  ),
  full_name: t.Optional(
    t.String({
      description:
        'Full name of function, in form of __catalog_name__.__schema_name__.__function__name__',
    }),
  ),
  owner: t.Optional(t.String({ description: 'Username of current owner of function.' })),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this function was created, in epoch milliseconds.',
    }),
  ),
  created_by: t.Optional(t.String({ description: 'Username of function creator.' })),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this function was last updated, in epoch milliseconds.',
    }),
  ),
  updated_by: t.Optional(t.String({ description: 'Username of user who last modified function.' })),
  function_id: t.Optional(t.String({ description: 'Id of Function, relative to parent schema.' })),
  external_language: t.Optional(t.String({ description: 'External language of the function.' })),
})

export const ListFunctionsResponseSchema = t.Object({
  functions: t.Optional(
    t.Array(FunctionInfoSchema, { description: 'An array of function information objects.' }),
  ),
  next_page_token: t.Optional(
    t.String({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export const ModelVersionOperationSchema = t.UnionEnum(
  ['UNKNOWN_MODEL_VERSION_OPERATION', 'READ_MODEL_VERSION', 'READ_WRITE_MODEL_VERSION'],
  { default: undefined },
)

export const GenerateTemporaryModelVersionCredentialSchema = t.Object(
  {
    catalog_name: t.String({
      description:
        'Catalog name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
    }),
    schema_name: t.String({
      description:
        'Schema name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
    }),
    model_name: t.String({
      description:
        'Model name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
    }),
    version: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Model version for which temporary credentials are generated.\n',
    }),
    operation: ModelVersionOperationSchema,
  },
  {
    example: {
      catalog_name: 'catalog_name',
      schema_name: 'schema_name',
      model_name: 'model_name',
      version: 'version',
      operation: null,
    },
  },
)

export const TableOperationSchema = t.UnionEnum(['UNKNOWN_TABLE_OPERATION', 'READ', 'READ_WRITE'], {
  default: undefined,
})

export const GenerateTemporaryTableCredentialSchema = t.Object(
  {
    table_id: t.String({
      description:
        'Table id for which temporary credentials are generated. \nCan be obtained from tables/{full_name} (get table info) API.\n',
    }),
    operation: TableOperationSchema,
  },
  { example: { table_id: 'table_id', operation: null } },
)

export const AwsCredentialsSchema = t.Object({
  access_key_id: t.Optional(
    t.String({ description: 'The access key ID that identifies the temporary credentials.' }),
  ),
  secret_access_key: t.Optional(
    t.String({ description: 'The secret access key that can be used to sign AWS API requests.' }),
  ),
  session_token: t.Optional(
    t.String({
      description: 'The token that users must pass to AWS API to use the temporary credentials.',
    }),
  ),
  s3_endpoint: t.Optional(
    t.String({
      description:
        'EXPERIMENTAL. The S3 API endpoint to send requests for the path to, set when the path is on S3-compatible storage. It is the `s3_endpoint` of the storage credential of the external location covering the path. Requests to it always use path-style addressing. Absent for AWS S3. When that credential does not vend keys, this and `s3_region` are the only fields set. A client that does not support this field must not use the credentials, and must not send their requests to AWS S3.',
    }),
  ),
  s3_region: t.Optional(
    t.String({
      description:
        "EXPERIMENTAL. The region to sign S3 requests with, set together with `s3_endpoint`. Unity Catalog asks the storage for the bucket's region, and uses `us-east-1` if it does not say.",
    }),
  ),
})

export const AzureUserDelegationSASSchema = t.Object({
  sas_token: t.Optional(t.String({ description: 'Azure SAS Token' })),
})

export const GcpOauthTokenSchema = t.Object({
  oauth_token: t.Optional(t.String({ description: 'Gcp Token' })),
})

export const VolumeOperationSchema = t.UnionEnum(
  ['UNKNOWN_VOLUME_OPERATION', 'READ_VOLUME', 'WRITE_VOLUME'],
  { default: undefined },
)

export const GenerateTemporaryVolumeCredentialSchema = t.Object({
  volume_id: t.String({
    description:
      'Volume id for which temporary credentials are generated. \nCan be obtained from volumes/{full_name} (get volume info) API.\n',
  }),
  operation: VolumeOperationSchema,
})

export const RegisteredModelInfoSchema = t.Object({
  browse_only: t.Optional(
    t.Boolean({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the registered model' })),
  catalog_name: t.Optional(
    t.String({
      description: 'The name of the catalog where the schema and the registered model reside',
    }),
  ),
  schema_name: t.Optional(
    t.String({ description: 'The name of the schema where the registered model resides' }),
  ),
  storage_location: t.Optional(
    t.String({
      description:
        'The storage location on the cloud under which model version data files are stored',
    }),
  ),
  full_name: t.Optional(
    t.String({ description: 'The three-level (fully qualified) name of the registered model' }),
  ),
  comment: t.Optional(t.String({ description: 'The comment attached to the registered model' })),
  owner: t.Optional(
    t.String({ description: 'The identifier of the user who owns the registered model' }),
  ),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Creation timestamp of the registered model in milliseconds since the Unix epoch',
    }),
  ),
  created_by: t.Optional(
    t.String({ description: 'The identifier of the user who created the registered model' }),
  ),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Last-update timestamp of the registered model in milliseconds since the Unix epoch',
    }),
  ),
  updated_by: t.Optional(
    t.String({
      description: 'The identifier of the user who updated the registered model last time',
    }),
  ),
  id: t.Optional(t.String({ description: 'Unique identifier for the registered model.' })),
})

export const ModelVersionStatusSchema = t.UnionEnum(
  ['MODEL_VERSION_STATUS_UNKNOWN', 'PENDING_REGISTRATION', 'FAILED_REGISTRATION', 'READY'],
  { description: 'All possible model version statuses.', default: undefined },
)

export const ModelVersionInfoSchema = t.Object({
  model_name: t.Optional(
    t.String({
      description:
        'The name of the parent registered model of the model version, relative to parent schema',
    }),
  ),
  catalog_name: t.Optional(
    t.String({ description: 'The name of the catalog containing the model version' }),
  ),
  schema_name: t.Optional(
    t.String({
      description:
        'The name of the schema containing the model version, relative to parent catalog',
    }),
  ),
  version: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Integer model version number, used to reference the model version in API requests.',
    }),
  ),
  source: t.Optional(
    t.String({
      description:
        'URI indicating the location of the source artifacts (files) for the model version',
    }),
  ),
  run_id: t.Optional(
    t.String({ description: 'The run id used by the ML package that generated the model.' }),
  ),
  status: t.Optional(ModelVersionStatusSchema),
  storage_location: t.Optional(
    t.String({
      description:
        'The storage location on the cloud under which model version data files are stored',
    }),
  ),
  comment: t.Optional(t.String({ description: 'The comment attached to the model version' })),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this model version was created, in epoch milliseconds.',
    }),
  ),
  created_by: t.Optional(
    t.String({ description: 'The identifier of the user who created the model version' }),
  ),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this model version was last modified, in epoch milliseconds.',
    }),
  ),
  updated_by: t.Optional(
    t.String({ description: 'The identifier of the user who updated the model version last time' }),
  ),
  id: t.Optional(t.String({ description: 'Unique identifier for the model version.' })),
})

export const CreateRegisteredModelSchema = t.Object({
  name: t.String({ description: 'Name of model, relative to parent schema.' }),
  catalog_name: t.String({ description: 'Name of parent catalog.' }),
  schema_name: t.String({ description: 'Name of parent schema relative to its parent catalog.' }),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
})

export const UpdateRegisteredModelSchema = t.Object({
  owner: t.Optional(
    t.String({
      description:
        'Username of the new owner. Only a metastore admin can transfer a model to another user.',
    }),
  ),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  new_name: t.Optional(t.String({ description: 'New name for the model.' })),
})

export const ListRegisteredModelsResponseSchema = t.Object({
  registered_models: t.Optional(
    t.Array(RegisteredModelInfoSchema, { description: 'An array of model information objects.' }),
  ),
  next_page_token: t.Optional(
    t.String({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export const CreateModelVersionSchema = t.Object({
  model_name: t.String({ description: 'Name of registered model, relative to parent schema.' }),
  catalog_name: t.String({ description: 'Name of parent catalog.' }),
  schema_name: t.String({ description: 'Name of parent schema relative to its parent catalog.' }),
  source: t.String({ description: 'URI indicating the location of the source model artifacts.' }),
  run_id: t.Optional(
    t.String({ description: 'The run id used by the ML package that generated the model.' }),
  ),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
})

export const UpdateModelVersionSchema = t.Object({
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
})

export const ListModelVersionsResponseSchema = t.Object({
  model_versions: t.Optional(
    t.Array(ModelVersionInfoSchema, {
      description: 'An array of model version information objects.',
    }),
  ),
  next_page_token: t.Optional(
    t.String({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export const FinalizeModelVersionSchema = t.Object({
  full_name: t.String({ description: 'The full name of the registered model to finalize.' }),
  version: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Version number of the version to finalize.',
  }),
})

export const PathOperationSchema = t.UnionEnum(
  ['UNKNOWN_PATH_OPERATION', 'PATH_READ', 'PATH_READ_WRITE', 'PATH_CREATE_TABLE'],
  { default: undefined },
)

export const GenerateTemporaryPathCredentialSchema = t.Object({
  url: t.String({
    description:
      'The URL of the storage path for which temporary credentials need to be generated.',
  }),
  operation: PathOperationSchema,
})

export const TemporaryCredentialsSchema = t.Object({
  aws_temp_credentials: t.Optional(AwsCredentialsSchema),
  azure_user_delegation_sas: t.Optional(AzureUserDelegationSASSchema),
  gcp_oauth_token: t.Optional(GcpOauthTokenSchema),
  expiration_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Server time when the credential will expire, in epoch milliseconds.\nThe API client is advised to cache the credential given this expiration time.\nEXPERIMENTAL: for S3-compatible storage without `assume_role`, it is a refetch time an\nhour ahead, not when the keys expire: a vended key pair stays valid until the storage\nrotates or revokes it, and a vend without keys has none to expire. A running client\nneed not fetch again then; the UC Hadoop connector picks up a changed endpoint on its\nfirst table load after this time.\n',
    }),
  ),
  url: t.Optional(
    t.String({
      description:
        'The normalized URL of the storage path the temporary credential was generated for.',
    }),
  ),
})

export const PrincipalTypeSchema = t.UnionEnum(['USER', 'GROUP'], {
  description: 'The type of the principal.',
  default: undefined,
})

export const SecurableTypeSchema = t.UnionEnum(
  [
    'metastore',
    'catalog',
    'schema',
    'table',
    'function',
    'volume',
    'registered_model',
    'external_location',
    'credential',
  ],
  { description: 'The type of the resource.', default: undefined },
)

export const PrivilegeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The privilege to grant.', default: undefined },
)

export const PermissionsChangeSchema = t.Object({
  principal: t.String({ description: 'The principal whose privileges we are changing.' }),
  add: t.Array(PrivilegeSchema, { description: 'The set of privileges to add.' }),
  remove: t.Array(PrivilegeSchema, { description: 'The set of privileges to remove.' }),
})

export const UpdatePermissionsSchema = t.Object({
  changes: t.Array(PermissionsChangeSchema, {
    description: 'Array of permissions change objects.',
  }),
})

export const PrivilegeAssignmentSchema = t.Object({
  principal: t.String({ description: 'The principal (user email address or group name).' }),
  privileges: t.Array(PrivilegeSchema, {
    description: 'The privileges assigned to the principal.',
  }),
})

export const PermissionsListSchema = t.Object({
  privilege_assignments: t.Array(PrivilegeAssignmentSchema, {
    description: 'The privileges assigned to each principal.',
  }),
})

export const GetMetastoreSummaryResponseSchema = t.Object({
  metastore_id: t.Optional(t.String({ description: 'Unique identifier of the metastore.' })),
})

export const AwsIamRoleArnSchema = t.String({
  description:
    'The Amazon Resource Name (ARN) of the AWS IAM role used to vend temporary credentials.',
})

export const AwsIamRoleResponseSchema = t.Object({
  role_arn: AwsIamRoleArnSchema,
  unity_catalog_iam_arn: t.Optional(
    t.String({
      description:
        'The Amazon Resource Name (ARN) of the AWS IAM used by the Unity Catalog Server. This is the identity that is going to assume the AWS IAM role.',
    }),
  ),
  external_id: t.Optional(
    t.String({
      description: 'The external ID used in role assumption to prevent confused deputy problem.',
    }),
  ),
})

export const S3CompatibleS3EndpointSchema = t.String({
  description:
    'EXPERIMENTAL. S3 API endpoint of the S3-compatible storage, for example\n`https://minio.example.com:9000`: an http or https URL with a host, and without user info, a\nquery or a fragment; other values fail with `INVALID_ARGUMENT`. Credential vending returns\nit with the region engines need to reach the storage; requests to it use path-style\naddressing.\n',
})

export const S3AssumeRoleSchema = t.Object(
  {
    sts_endpoint: t.Optional(
      t.String({
        description:
          "EXPERIMENTAL. STS endpoint of the storage to call AssumeRole on, for example\n`https://minio.example.com:9000`: an http or https URL with a host, and without user\ninfo, a query or a fragment; other values fail with `INVALID_ARGUMENT`. Absent when not\nset: AssumeRole then goes to the credential's `s3_endpoint`, so a change of\n`s3_endpoint` moves it too.\n",
      }),
    ),
    role_arn: t.String({ description: 'EXPERIMENTAL. The role to assume.' }),
    sts_region: t.Optional(
      t.String({
        description:
          "EXPERIMENTAL. The region to sign the AssumeRole request with, of letters, digits, '.',\n'_' and '-'. If not set, the region of the S3-compatible storage holding the requested\npath is used.\n",
      }),
    ),
  },
  {
    description:
      "EXPERIMENTAL. AssumeRole on the STS of S3-compatible storage, signed with the credential's\nkey pair; see `S3CompatibleRequest`.\n",
  },
)

export const S3CompatibleResponseSchema = t.Object(
  {
    s3_endpoint: S3CompatibleS3EndpointSchema,
    access_key_id: t.String({ description: 'EXPERIMENTAL. The access key ID.' }),
    assume_role: t.Optional(S3AssumeRoleSchema),
  },
  {
    description:
      'EXPERIMENTAL. An `s3_compatible` storage credential as returned, without its write-only\n`secret_access_key`; see `S3CompatibleRequest`.\n',
  },
)

export const CredentialPurposeSchema = t.Literal('STORAGE')

export const CredentialInfoSchema = t.Object({
  name: t.Optional(
    t.String({ description: 'The credential name. The name must be unique within the metastore.' }),
  ),
  aws_iam_role: t.Optional(AwsIamRoleResponseSchema),
  s3_compatible: t.Optional(S3CompatibleResponseSchema),
  comment: t.Optional(t.String({ description: 'Comment associated with the credential.' })),
  owner: t.Optional(t.String({ description: 'Username of current owner of credential.' })),
  full_name: t.Optional(t.String({ description: 'The full name of the credential.' })),
  id: t.Optional(t.String({ description: 'The unique identifier of the credential.' })),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this Credential was created, in epoch milliseconds.',
    }),
  ),
  created_by: t.Optional(t.String({ description: 'Username of credential creator.' })),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this credential was last modified, in epoch milliseconds.',
    }),
  ),
  updated_by: t.Optional(
    t.String({ description: 'Username of user who last modified the credential.' }),
  ),
  purpose: t.Optional(CredentialPurposeSchema),
})

export const AwsIamRoleRequestSchema = t.Object({ role_arn: AwsIamRoleArnSchema })

export const S3CompatibleRequestSchema = t.Object(
  {
    s3_endpoint: S3CompatibleS3EndpointSchema,
    access_key_id: t.String({ description: 'EXPERIMENTAL. The access key ID.' }),
    secret_access_key: t.String({
      description: 'EXPERIMENTAL. The secret access key. Write-only; never returned.',
    }),
    assume_role: t.Optional(S3AssumeRoleSchema),
  },
  {
    description:
      "EXPERIMENTAL. Available only when the server property `server.s3-compatible-storage.enabled`\nis `true`; otherwise a create or update request that sets one, and vending for paths under\none, fail with `INVALID_ARGUMENT`. Access key pair of S3-compatible storage, and the\nstorage's S3 endpoint. With `assume_role`, the key pair signs AssumeRole on the storage's\nSTS, and Unity Catalog vends the resulting short-lived credentials scoped to the requested\npath and privilege. Without `assume_role`, the key pair is the only identity, and the\nserver property `server.s3-compatible-storage.static-key-vending` decides what clients\nreceive:\n * `endpoint-only` (default): the S3 endpoint and region, but no keys. The server uses the\n   key pair for its own storage access; engines bring their own keys. Its\n   `expiration_time`, an hour ahead, tells engines when they may fetch again, to pick up a\n   changed endpoint; one that does not, such as the UC Hadoop connector, picks it up on\n   its first table load after that time.\n * `static-key`: the key pair itself. Its `expiration_time`, an hour ahead, only\n   tells engines when to fetch credentials again, so that they pick up an updated key pair:\n   the key pair stays valid until the storage rotates or revokes it, and changing Unity\n   Catalog permissions does not revoke a key pair already vended. The storage applies the\n   key pair's own permissions rather than the requested path and privilege. The Iceberg REST\n   table config carries no expiration, so Iceberg clients keep the key pair until they\n   load the table again.\nPaths stay `s3://<bucket>/<path>` everywhere: a path reaches the storage of the credential\nof the external location covering it. External locations cannot overlap, so each path has\none storage, and one bucket name can be on several storage systems under different\nlocations. An update replaces the whole object (see `updateCredential`); changing the\nendpoint moves every path under the credential's locations, for example to the storage's new\nhost name.\n",
  },
)

export const CreateCredentialRequestSchema = t.Object({
  name: t.String({
    description: 'The credential name. The name must be unique within the metastore.',
  }),
  comment: t.Optional(t.String({ description: 'Comment associated with the credential.' })),
  aws_iam_role: t.Optional(AwsIamRoleRequestSchema),
  s3_compatible: t.Optional(S3CompatibleRequestSchema),
  purpose: CredentialPurposeSchema,
})

export const UpdateCredentialRequestSchema = t.Object({
  comment: t.Optional(t.String({ description: 'Comment associated with the credential.' })),
  owner: t.Optional(
    t.String({ description: 'Username of the new owner. The user must already exist.' }),
  ),
  aws_iam_role: t.Optional(AwsIamRoleRequestSchema),
  s3_compatible: t.Optional(S3CompatibleRequestSchema),
  new_name: t.Optional(t.String({ description: 'New name for the credential.' })),
})

export const ListCredentialsResponseSchema = t.Object({
  credentials: t.Optional(
    t.Array(CredentialInfoSchema, { description: 'An array of credential information objects.' }),
  ),
  next_page_token: t.Optional(
    t.String({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
    }),
  ),
})

export const ExternalLocationInfoSchema = t.Object({
  browse_only: t.Optional(
    t.Boolean({
      description: 'True when the response contains only discovery metadata authorized by BROWSE.',
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of the external location.' })),
  id: t.Optional(t.String({ description: 'Unique identifier for the external location.' })),
  url: t.Optional(t.String({ description: 'Path URL of the external location.' })),
  credential_name: t.Optional(
    t.String({
      description:
        'Name of the storage credential used with this location. Omitted when the credential no longer exists, for example after it was force-deleted. Updating the external location with a new credential_name repairs it.',
    }),
  ),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  owner: t.Optional(t.String({ description: 'The owner of the external location.' })),
  credential_id: t.Optional(
    t.String({ description: "Unique ID of the location's storage credential." }),
  ),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which this external location was created, in epoch milliseconds.',
    }),
  ),
  created_by: t.Optional(t.String({ description: 'Username of external location creator.' })),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time at which external location this was last modified, in epoch milliseconds.',
    }),
  ),
  updated_by: t.Optional(
    t.String({ description: 'Username of user who last modified the external location.' }),
  ),
})

export const CreateExternalLocationSchema = t.Object({
  name: t.String({ description: 'Name of the external location.' }),
  url: t.String({ description: 'Path URL of the external location.' }),
  credential_name: t.String({
    description: 'Name of the storage credential used with this location.',
  }),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
})

export const UpdateExternalLocationSchema = t.Object({
  url: t.Optional(t.String({ description: 'Path URL of the external location.' })),
  credential_name: t.Optional(
    t.String({
      description:
        'Name of the storage credential used with this location. Setting it on an external location whose credential was force-deleted repairs the location.',
    }),
  ),
  comment: t.Optional(t.String({ description: 'User-provided free-form text description.' })),
  owner: t.Optional(
    t.String({ description: 'Username of the new owner. The user must already exist.' }),
  ),
  new_name: t.Optional(t.String({ description: 'New name for the external location.' })),
  force: t.Optional(
    t.Boolean({ description: 'Force the url change even if the external location is in use.' }),
  ),
})

export const ListExternalLocationsResponseSchema = t.Object({
  external_locations: t.Optional(
    t.Array(ExternalLocationInfoSchema, { description: 'An array of external locations.' }),
  ),
  next_page_token: t.Optional(
    t.String({
      description:
        'Opaque token to retrieve the next page of results. Absent if there are no more pages. __page_token__ should be set to this value for the next request (for the next page of results).',
    }),
  ),
})

export const DeltaCommitInfoSchema = t.Object(
  {
    version: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The version of this commit.',
    }),
    timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The timestamp for when the commit was made. This is the in-commit timestamp as produced by the Delta client writing to the table.',
    }),
    file_name: t.String({ description: 'The filename of the UUID-based commit file.' }),
    file_size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The size of the commit file in bytes.',
    }),
    file_modification_timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The modification time of the commit file. This is the mod time of the file as written to the file system.',
    }),
  },
  { description: 'Represents a Delta commit version.' },
)

export const ColumnInfosSchema = t.Object(
  {
    columns: t.Optional(
      t.Array(ColumnInfoSchema, {
        maxItems: 32768,
        description: 'The array of column descriptions.',
      }),
    ),
  },
  { description: 'The schema of the table.' },
)

export const DeltaCommitMetadataPropertiesSchema = t.Object(
  { properties: t.Optional(SecurablePropertiesMapSchema) },
  { description: 'The properties of the Delta table. Updated by UC if set.' },
)

export const DeltaMetadataSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The table comment.' })),
    schema: t.Optional(ColumnInfosSchema),
    properties: t.Optional(DeltaCommitMetadataPropertiesSchema),
  },
  {
    description:
      'Represents a Delta metadata action (see https://github.com/delta-io/delta/blob/master/PROTOCOL.md#change-metadata for more information).',
  },
)

export const DeltaUniformIcebergSchema = t.Object(
  {
    metadata_location: t.String({
      format: 'uri',
      description:
        'The latest Iceberg metadata location.\nExample: s3://abc/def/metadata/v1.json\n',
    }),
    converted_delta_version: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The Delta version that was converted to Iceberg to produce the Iceberg metadata location.\nIt should match the Delta version in the commit info.\nExample: 1044\n',
    }),
    converted_delta_timestamp: t.String({
      description:
        'The timestamp that Delta finished conversion to produce the Iceberg metadata location.\nThe string must represent a valid instant in UTC with ISO 8601 format.\nExample: 2025-01-04T03:13:11.423Z\n',
    }),
    base_converted_delta_version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Optional Delta version used to incrementally convert Delta changes to Iceberg changes to\nproduce the latest Iceberg metadata at the metadata_location.\nExample: 1042\n',
      }),
    ),
  },
  {
    description:
      'Iceberg conversion metadata tracking the Delta-to-Iceberg conversion state.\nIt contains the metadata location pointer, converted Delta version, timestamp, and \noptional base converted Delta version of the corresponding conversion.\n',
  },
)

export const DeltaUniformSchema = t.Object(
  { iceberg: DeltaUniformIcebergSchema },
  {
    description:
      "Uniform metadata that can be atomically committed alongside a Delta commit.\nUniform enables Delta tables to be read by other table formats (e.g. Iceberg)\nwithout data conversion. When this message is provided in a Commit request,\nUC will atomically update the table's format-specific metadata during the commit.\n",
  },
)

export const DeltaCommitSchema = t.Object(
  {
    table_id: t.String({
      description: 'The ID of the table to commit to. This ID uniquely identifies a table.',
    }),
    table_uri: t.String({
      description:
        'The URI of the storage location of the table. If the table_id exists but the table_uri is \ndifferent from the one previously registered (e.g., if the client moved the table), the request will fail.\nExample: s3://bucket-name/tables/some-table-id\n',
    }),
    commit_info: t.Optional(DeltaCommitInfoSchema),
    latest_backfilled_version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The highest version of the commits that have been backfilled for this table; meaning UC no longer \nneeds to keep track of commits of versions <= this version.\n',
      }),
    ),
    metadata: t.Optional(DeltaMetadataSchema),
    uniform: t.Optional(DeltaUniformSchema),
  },
  {
    description:
      'Request body for committing changes to a specified Delta table. At least one of commit_info and latest_backfilled_version must be present.',
  },
)

export const DeltaCommitResponseSchema = t.Object(
  {},
  { description: 'The response for the Delta commit action' },
)

export const DeltaGetCommitsSchema = t.Object({
  table_id: t.String({
    description: 'The ID of the table to get the commits for. This ID uniquely identifies a table.',
  }),
  table_uri: t.String({
    description:
      'The URI of the storage location of the table. If the table_id exists but the table_uri is \ndifferent from the one previously registered (e.g., if the client moved the table), the request will fail.\nExample: s3://bucket-name/tables/some-table-id\n',
  }),
  start_version: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The start version from which to retrieve commits (inclusive). This along with the\noptional end_version specifies the range of commit versions that this request wants.\n',
  }),
  end_version: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The end version upto which to retrieve commits (inclusive).\nIf not set, the latest version will be used as the end version. This does not affect the\nlatest_table_version in the response.\nIf num of commits that meet this criteria is larger than a limit set by server config,\nthe response will be limited to the first X commits. Call can send request again with a\nlarger start_version according to the response to get the remaining commits.\n',
    }),
  ),
})

export const DeltaGetCommitsResponseSchema = t.Object({
  commits: t.Array(DeltaCommitInfoSchema, {
    description: 'The list of unbackfilled Delta table commits. Can be in arbitrary order.',
  }),
  latest_table_version: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      "Represents the latest version of the table tracked by UC. For a newly created managed table\nwith no commits, this returns 0. Use this field to manage pagination —\nif the returned commits don't cover the range up to latest_table_version or end_version (whichever is smaller),\nit indicates that more unbackfilled commits may be available.\n",
  }),
})

import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SecurablePropertiesMapSchema = type({ '[string]': 'string' }).describe(
  'A map of key-value properties attached to the securable.',
)

export type SecurablePropertiesMap = typeof SecurablePropertiesMapSchema.infer

export const VolumeTypeSchema = type("'MANAGED' | 'EXTERNAL'").describe('The type of the volume')

export type VolumeType = typeof VolumeTypeSchema.infer

export const CreateVolumeRequestContentSchema = type({
  catalog_name: type('string').describe(
    'The name of the catalog where the schema and the volume are',
  ),
  schema_name: type('string').describe('The name of the schema where the volume is'),
  name: type('string').describe('The name of the volume'),
  volume_type: VolumeTypeSchema,
  'comment?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
    .describe('The comment attached to the volume'),
  'storage_location?': type('string').describe('The storage location of the volume'),
})

export type CreateVolumeRequestContent = typeof CreateVolumeRequestContentSchema.infer

export const VolumeInfoSchema = type({
  'browse_only?': type('boolean').describe(
    'True when the response contains only discovery metadata authorized by BROWSE.',
  ),
  'catalog_name?': type('string').describe(
    'The name of the catalog where the schema and the volume are',
  ),
  'schema_name?': type('string').describe('The name of the schema where the volume is'),
  'name?': type('string').describe('The name of the volume'),
  'comment?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
    .describe('The comment attached to the volume'),
  'owner?': type('string').describe('The identifier of the user who owns the volume'),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this volume was created, in epoch milliseconds.'),
  'created_by?': type('string').describe('TThe identifier of the user who created the volume'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this volume was last modified, in epoch milliseconds.'),
  'updated_by?': type('string').describe(
    'The identifier of the user who updated the volume last time',
  ),
  'volume_id?': type('string').describe('Unique identifier of the volume'),
  'volume_type?': VolumeTypeSchema,
  'storage_location?': type('string').describe('The storage location of the volume'),
  'full_name?': type('string').describe(
    'Full name of volume, in form of __catalog_name__.__schema_name__.__volume_name__.',
  ),
})

export type VolumeInfo = typeof VolumeInfoSchema.infer

export const ListVolumesResponseContentSchema = type({
  'volumes?': type(VolumeInfoSchema).array(),
  'next_page_token?': type('string').describe(
    'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request to retrieve the next page of results.\n',
  ),
})

export type ListVolumesResponseContent = typeof ListVolumesResponseContentSchema.infer

export const UpdateVolumeRequestContentSchema = type({
  'owner?': type('string').describe('Username of the new owner. The user must already exist.'),
  'comment?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
    .describe('The comment attached to the volume'),
  'new_name?': type('string').describe('New name for the volume.'),
})

export type UpdateVolumeRequestContent = typeof UpdateVolumeRequestContentSchema.infer

export const ColumnTypeNameSchema = type
  .enumerated(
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
  )
  .describe('Name of type (INT, STRUCT, MAP, etc.).')

export type ColumnTypeName = typeof ColumnTypeNameSchema.infer

export const ColumnInfoSchema = type({
  'name?': type('string').describe('Name of Column.'),
  'type_text?': type('string').describe('Full data type specification as SQL/catalogString text.'),
  'type_json?': type('string').describe('Full data type specification, JSON-serialized.'),
  'type_name?': ColumnTypeNameSchema,
  'type_precision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Digits of precision; required for DecimalTypes.',
  ),
  'type_scale?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Digits to right of decimal; Required for DecimalTypes.',
  ),
  'type_interval_type?': type('string').describe('Format of IntervalType.'),
  'position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Ordinal position of column (starting at position 0).',
  ),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'nullable?': type('boolean').describe('Whether field may be Null.'),
  'partition_index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Partition index for column.',
  ),
})

export type ColumnInfo = typeof ColumnInfoSchema.infer

export const TableTypeSchema = type(
  "'MANAGED' | 'EXTERNAL' | 'STREAMING_TABLE' | 'MATERIALIZED_VIEW' | 'METRIC_VIEW' | 'VIEW'",
)

export type TableType = typeof TableTypeSchema.infer

export const DataSourceFormatSchema = type(
  "'DELTA' | 'ICEBERG' | 'CSV' | 'JSON' | 'AVRO' | 'PARQUET' | 'ORC' | 'TEXT'",
).describe('Data source format')

export type DataSourceFormat = typeof DataSourceFormatSchema.infer

export const TableDependencySchema = type({
  table_full_name: type('string').describe(
    'Full name of the dependent table, in the form of __catalog_name__.__schema_name__.__table_name__.',
  ),
}).describe('A table that is dependent on a SQL object.')

export type TableDependency = typeof TableDependencySchema.infer

export const FunctionDependencySchema = type({
  function_full_name: type('string').describe(
    'Full name of the dependent function, in the form of __catalog_name__.__schema_name__.__function_name__.',
  ),
}).describe('A function that is dependent on a SQL object.')

export type FunctionDependency = typeof FunctionDependencySchema.infer

export const DependencySchema = type({
  'table?': TableDependencySchema,
  'function?': FunctionDependencySchema,
}).describe(
  'A dependency of a SQL object. Either the __table__ field or the __function__ field must be defined.',
)

export type Dependency = typeof DependencySchema.infer

export const DependencyListSchema = type({
  'dependencies?': type(DependencySchema).array().describe('Array of dependencies.'),
}).describe('A list of dependencies.')

export type DependencyList = typeof DependencyListSchema.infer

export const TableInfoSchema = type({
  'browse_only?': type('boolean').describe(
    'True when the response contains only discovery metadata authorized by BROWSE.',
  ),
  'name?': type('string').describe('Name of table, relative to parent schema.'),
  'catalog_name?': type('string').describe('Name of parent catalog.'),
  'schema_name?': type('string').describe('Name of parent schema relative to its parent catalog.'),
  'table_type?': TableTypeSchema,
  'data_source_format?': DataSourceFormatSchema,
  'columns?': type(ColumnInfoSchema)
    .array()
    .describe("The array of __ColumnInfo__ definitions of the table's columns."),
  'storage_location?': type('string').describe(
    'Storage root URL for table (for **MANAGED**, **EXTERNAL** tables)',
  ),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'properties?': SecurablePropertiesMapSchema,
  'owner?': type('string').describe('Username of current owner of table.'),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this table was created, in epoch milliseconds.'),
  'created_by?': type('string').describe('Username of table creator.'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this table was last modified, in epoch milliseconds.'),
  'updated_by?': type('string').describe('Username of user who last modified the table.'),
  'table_id?': type('string').describe('Unique identifier for the table.'),
  'view_definition?': type('string').describe(
    'Definition text for view-like table types such as VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, and METRIC_VIEW. The format depends on the table type (SQL for views, YAML for metric views).',
  ),
  'view_dependencies?': DependencyListSchema,
})

export type TableInfo = typeof TableInfoSchema.infer

export const CreateTableSchema = type({
  name: type('string').describe('Name of table, relative to parent schema.'),
  catalog_name: type('string').describe('Name of parent catalog.'),
  schema_name: type('string').describe('Name of parent schema relative to its parent catalog.'),
  table_type: TableTypeSchema,
  'data_source_format?': DataSourceFormatSchema,
  columns: type(ColumnInfoSchema)
    .array()
    .describe("The array of __ColumnInfo__ definitions of the table's columns."),
  'storage_location?': type('string').describe('Storage root URL for external table'),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'properties?': SecurablePropertiesMapSchema,
  'view_definition?': type('string').describe(
    'Definition text for view-like table types such as VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, and METRIC_VIEW. The format depends on the table type (SQL for views, YAML for metric views).',
  ),
  'view_dependencies?': DependencyListSchema,
})

export type CreateTable = typeof CreateTableSchema.infer

export const StagingTableInfoSchema = type({
  'name?': type('string').describe('Name of table, relative to parent schema.'),
  'catalog_name?': type('string').describe('Name of parent catalog.'),
  'schema_name?': type('string').describe('Name of parent schema relative to its parent catalog.'),
  'id?': type('string').describe('Unique identifier for the table.'),
  'staging_location?': type('string').describe('URI generated for the staging table'),
})

export type StagingTableInfo = typeof StagingTableInfoSchema.infer

export const CreateStagingTableSchema = type({
  name: type('string').describe('Name of table, relative to parent schema.'),
  catalog_name: type('string').describe('Name of parent catalog.'),
  schema_name: type('string').describe('Name of parent schema relative to its parent catalog.'),
})

export type CreateStagingTable = typeof CreateStagingTableSchema.infer

export const ListTablesResponseSchema = type({
  'tables?': type(TableInfoSchema).array().describe('An array of table information objects.'),
  'next_page_token?': type('string').describe(
    'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
  ),
})

export type ListTablesResponse = typeof ListTablesResponseSchema.infer

export const SchemaInfoSchema = type({
  'browse_only?': type('boolean').describe(
    'True when the response contains only discovery metadata authorized by BROWSE.',
  ),
  'name?': type('string').describe('Name of schema, relative to parent catalog.'),
  'catalog_name?': type('string').describe('Name of parent catalog.'),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'properties?': SecurablePropertiesMapSchema,
  'full_name?': type('string').describe(
    'Full name of schema, in form of __catalog_name__.__schema_name__.',
  ),
  'owner?': type('string').describe('Username of current owner of schema.'),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this schema was created, in epoch milliseconds.'),
  'created_by?': type('string').describe('Username of schema creator.'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this schema was last modified, in epoch milliseconds.'),
  'updated_by?': type('string').describe('Username of user who last modified schema.'),
  'schema_id?': type('string').describe('Unique identifier for the schema.'),
  'storage_root?': type('string').describe(
    'Storage root URL for managed storage location of schema. This can be set when creating a\nschema. Example: s3://bucket/ucroot\n',
  ),
  'storage_location?': type('string').describe(
    'Storage Location URL (full path) for managed storage location of schema. This is an\nautomatically generated unique path under storage_root. If it is absent, managed\nsecurables under this schema will try to use storage_location of the parent catalog\ninstead. Example: s3://bucket/ucroot/__unitystorage/schemas/{schema_id}\n',
  ),
})

export type SchemaInfo = typeof SchemaInfoSchema.infer

export const CreateSchemaSchema = type({
  name: type('string').describe('Name of schema, relative to parent catalog.'),
  catalog_name: type('string').describe('Name of parent catalog.'),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'properties?': SecurablePropertiesMapSchema,
  'storage_root?': type('string').describe(
    'Storage root URL for managed storage location of schema. If not set, managed securables\nunder this schema will try to use the storage_location of the parent catalog instead.\nExample: s3://bucket/ucroot\n',
  ),
})

export type CreateSchema = typeof CreateSchemaSchema.infer

export const UpdateSchemaSchema = type({
  'owner?': type('string').describe('Username of the new owner. The user must already exist.'),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'properties?': SecurablePropertiesMapSchema,
  'new_name?': type('string').describe('New name for the schema.'),
})

export type UpdateSchema = typeof UpdateSchemaSchema.infer

export const ListSchemasResponseSchema = type({
  'schemas?': type(SchemaInfoSchema).array().describe('An array of schema information objects.'),
  'next_page_token?': type('string').describe(
    'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
  ),
})

export type ListSchemasResponse = typeof ListSchemasResponseSchema.infer

export const CatalogInfoSchema = type({
  'browse_only?': type('boolean').describe(
    'True when the response contains only discovery metadata authorized by BROWSE.',
  ),
  'name?': type('string').describe('Name of catalog.'),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'properties?': SecurablePropertiesMapSchema,
  'owner?': type('string').describe('Username of current owner of catalog.'),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this catalog was created, in epoch milliseconds.'),
  'created_by?': type('string').describe('Username of catalog creator.'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this catalog was last modified, in epoch milliseconds.'),
  'updated_by?': type('string').describe('Username of user who last modified catalog.'),
  'id?': type('string').describe('Unique identifier for the catalog.'),
  'storage_root?': type('string').describe(
    'Storage root URL for managed storage location of catalog. This can be set when creating\na catalog. Example: s3://bucket/ucroot\n',
  ),
  'storage_location?': type('string').describe(
    'Storage Location URL (full path) for managed storage location of catalog. This is an\nautomatically generated unique path under storage_root.\nExample: s3://bucket/ucroot/__unitystorage/catalogs/{catalog_id}\n',
  ),
})

export type CatalogInfo = typeof CatalogInfoSchema.infer

export const CreateCatalogSchema = type({
  name: type('string').describe('Name of catalog.'),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'properties?': SecurablePropertiesMapSchema,
  'storage_root?': type('string').describe(
    'Storage root URL for managed storage location of catalog. Example: s3://bucket/ucroot\n',
  ),
})

export type CreateCatalog = typeof CreateCatalogSchema.infer

export const UpdateCatalogSchema = type({
  'owner?': type('string').describe('Username of the new owner. The user must already exist.'),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'properties?': SecurablePropertiesMapSchema,
  'new_name?': type('string').describe('New name for the catalog.'),
})

export type UpdateCatalog = typeof UpdateCatalogSchema.infer

export const ListCatalogsResponseSchema = type({
  'catalogs?': type(CatalogInfoSchema).array().describe('An array of catalog information objects.'),
  'next_page_token?': type('string').describe(
    'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
  ),
})

export type ListCatalogsResponse = typeof ListCatalogsResponseSchema.infer

export const FunctionParameterTypeSchema = type("'PARAM' | 'COLUMN'").describe(
  'The type of function parameter.',
)

export type FunctionParameterType = typeof FunctionParameterTypeSchema.infer

export const FunctionParameterModeSchema = type("'IN'").describe(
  'The mode of the function parameter.',
)

export type FunctionParameterMode = typeof FunctionParameterModeSchema.infer

export const FunctionParameterInfoSchema = type({
  name: type('string').describe('Name of parameter.'),
  type_text: type('string').describe('Full data type spec, SQL/catalogString text.'),
  type_json: type('string').describe('Full data type spec, JSON-serialized.'),
  type_name: ColumnTypeNameSchema,
  'type_precision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Digits of precision; required on Create for DecimalTypes.',
  ),
  'type_scale?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Digits to right of decimal; Required on Create for DecimalTypes.',
  ),
  'type_interval_type?': type('string').describe('Format of IntervalType.'),
  position: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Ordinal position of column (starting at position 0).',
  ),
  'parameter_mode?': FunctionParameterModeSchema,
  'parameter_type?': FunctionParameterTypeSchema,
  'parameter_default?': type('string').describe('Default value of the parameter.'),
  'comment?': type('string').describe('User-provided free-form text description.'),
})

export type FunctionParameterInfo = typeof FunctionParameterInfoSchema.infer

export const FunctionParameterInfosSchema = type({
  'parameters?': type(FunctionParameterInfoSchema)
    .array()
    .describe("The array of __FunctionParameterInfo__ definitions of the function's parameters."),
})

export type FunctionParameterInfos = typeof FunctionParameterInfosSchema.infer

export const CreateFunctionSchema = type({
  name: type('string').describe('Name of function, relative to parent schema.'),
  catalog_name: type('string').describe('Name of parent catalog.'),
  schema_name: type('string').describe('Name of parent schema relative to its parent catalog.'),
  input_params: FunctionParameterInfosSchema,
  data_type: ColumnTypeNameSchema,
  full_data_type: type('string').describe('Pretty printed function data type.'),
  'return_params?': FunctionParameterInfosSchema,
  routine_body: type("'SQL' | 'EXTERNAL'").describe(
    'Function language. When **EXTERNAL** is used, the language of the routine function should be specified in the __external_language__ field, \nand the __return_params__ of the function cannot be used (as **TABLE** return type is not supported),\nand the __sql_data_access__ field must be **NO_SQL**.\n',
  ),
  routine_definition: type('string').describe('Function body.'),
  'routine_dependencies?': DependencyListSchema,
  parameter_style: type("'S'").describe('Function parameter style. **S** is the value for SQL.'),
  is_deterministic: type('boolean').describe('Whether the function is deterministic.'),
  sql_data_access: type("'CONTAINS_SQL' | 'READS_SQL_DATA' | 'NO_SQL'").describe(
    'Function SQL data access.',
  ),
  is_null_call: type('boolean').describe('Function null call.'),
  security_type: type("'DEFINER'").describe('Function security type.'),
  specific_name: type('string').describe('Specific name of the function; Reserved for future use.'),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'properties?': type('string').describe(
    'JSON-serialized key-value pair map, encoded (escaped) as a string.',
  ),
  'external_language?': type('string').describe('External language of the function.'),
})

export type CreateFunction = typeof CreateFunctionSchema.infer

export const CreateFunctionRequestSchema = type({ function_info: CreateFunctionSchema })

export type CreateFunctionRequest = typeof CreateFunctionRequestSchema.infer

export const UpdateFunctionSchema = type({
  owner: type('string').describe(
    'Username of the new owner. Only a metastore admin can transfer a function to another user.',
  ),
})

export type UpdateFunction = typeof UpdateFunctionSchema.infer

export const UpdateTableSchema = type({
  owner: type('string').describe(
    'Username of the new owner. Only a metastore admin can transfer a view to another user.',
  ),
})

export type UpdateTable = typeof UpdateTableSchema.infer

export const FunctionInfoSchema = type({
  'browse_only?': type('boolean').describe(
    'True when the response contains only discovery metadata authorized by BROWSE.',
  ),
  'name?': type('string').describe('Name of function, relative to parent schema.'),
  'catalog_name?': type('string').describe('Name of parent catalog.'),
  'schema_name?': type('string').describe('Name of parent schema relative to its parent catalog.'),
  'input_params?': FunctionParameterInfosSchema,
  'data_type?': ColumnTypeNameSchema,
  'full_data_type?': type('string').describe('Pretty printed function data type.'),
  'return_params?': FunctionParameterInfosSchema,
  'routine_body?': type("'SQL' | 'EXTERNAL'").describe(
    'Function language. When **EXTERNAL** is used, the language of the routine function should be specified in the __external_language__ field, \nand the __return_params__ of the function cannot be used (as **TABLE** return type is not supported),\nand the __sql_data_access__ field must be **NO_SQL**.\n',
  ),
  'routine_definition?': type('string').describe('Function body.'),
  'routine_dependencies?': DependencyListSchema,
  'parameter_style?': type("'S'").describe('Function parameter style. **S** is the value for SQL.'),
  'is_deterministic?': type('boolean').describe('Whether the function is deterministic.'),
  'sql_data_access?': type("'CONTAINS_SQL' | 'READS_SQL_DATA' | 'NO_SQL'").describe(
    'Function SQL data access.',
  ),
  'is_null_call?': type('boolean').describe('Function null call.'),
  'security_type?': type("'DEFINER'").describe('Function security type.'),
  'specific_name?': type('string').describe(
    'Specific name of the function; Reserved for future use.',
  ),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'properties?': type('string').describe(
    'JSON-serialized key-value pair map, encoded (escaped) as a string.',
  ),
  'full_name?': type('string').describe(
    'Full name of function, in form of __catalog_name__.__schema_name__.__function__name__',
  ),
  'owner?': type('string').describe('Username of current owner of function.'),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this function was created, in epoch milliseconds.'),
  'created_by?': type('string').describe('Username of function creator.'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this function was last updated, in epoch milliseconds.'),
  'updated_by?': type('string').describe('Username of user who last modified function.'),
  'function_id?': type('string').describe('Id of Function, relative to parent schema.'),
  'external_language?': type('string').describe('External language of the function.'),
})

export type FunctionInfo = typeof FunctionInfoSchema.infer

export const ListFunctionsResponseSchema = type({
  'functions?': type(FunctionInfoSchema)
    .array()
    .describe('An array of function information objects.'),
  'next_page_token?': type('string').describe(
    'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
  ),
})

export type ListFunctionsResponse = typeof ListFunctionsResponseSchema.infer

export const ModelVersionOperationSchema = type(
  "'UNKNOWN_MODEL_VERSION_OPERATION' | 'READ_MODEL_VERSION' | 'READ_WRITE_MODEL_VERSION'",
)

export type ModelVersionOperation = typeof ModelVersionOperationSchema.infer

export const GenerateTemporaryModelVersionCredentialSchema = type({
  catalog_name: type('string').describe(
    'Catalog name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
  ),
  schema_name: type('string').describe(
    'Schema name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
  ),
  model_name: type('string').describe(
    'Model name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
  ),
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Model version for which temporary credentials are generated.\n'),
  operation: ModelVersionOperationSchema,
})

export type GenerateTemporaryModelVersionCredential =
  typeof GenerateTemporaryModelVersionCredentialSchema.infer

export const TableOperationSchema = type("'UNKNOWN_TABLE_OPERATION' | 'READ' | 'READ_WRITE'")

export type TableOperation = typeof TableOperationSchema.infer

export const GenerateTemporaryTableCredentialSchema = type({
  table_id: type('string').describe(
    'Table id for which temporary credentials are generated. \nCan be obtained from tables/{full_name} (get table info) API.\n',
  ),
  operation: TableOperationSchema,
})

export type GenerateTemporaryTableCredential = typeof GenerateTemporaryTableCredentialSchema.infer

export const AwsCredentialsSchema = type({
  'access_key_id?': type('string').describe(
    'The access key ID that identifies the temporary credentials.',
  ),
  'secret_access_key?': type('string').describe(
    'The secret access key that can be used to sign AWS API requests.',
  ),
  'session_token?': type('string').describe(
    'The token that users must pass to AWS API to use the temporary credentials.',
  ),
  's3_endpoint?': type('string').describe(
    'EXPERIMENTAL. The S3 API endpoint to send requests for the path to, set when the path is on S3-compatible storage. It is the `s3_endpoint` of the storage credential of the external location covering the path. Requests to it always use path-style addressing. Absent for AWS S3. When that credential does not vend keys, this and `s3_region` are the only fields set. A client that does not support this field must not use the credentials, and must not send their requests to AWS S3.',
  ),
  's3_region?': type('string').describe(
    "EXPERIMENTAL. The region to sign S3 requests with, set together with `s3_endpoint`. Unity Catalog asks the storage for the bucket's region, and uses `us-east-1` if it does not say.",
  ),
})

export type AwsCredentials = typeof AwsCredentialsSchema.infer

export const AzureUserDelegationSASSchema = type({
  'sas_token?': type('string').describe('Azure SAS Token'),
})

export type AzureUserDelegationSAS = typeof AzureUserDelegationSASSchema.infer

export const GcpOauthTokenSchema = type({ 'oauth_token?': type('string').describe('Gcp Token') })

export type GcpOauthToken = typeof GcpOauthTokenSchema.infer

export const VolumeOperationSchema = type(
  "'UNKNOWN_VOLUME_OPERATION' | 'READ_VOLUME' | 'WRITE_VOLUME'",
)

export type VolumeOperation = typeof VolumeOperationSchema.infer

export const GenerateTemporaryVolumeCredentialSchema = type({
  volume_id: type('string').describe(
    'Volume id for which temporary credentials are generated. \nCan be obtained from volumes/{full_name} (get volume info) API.\n',
  ),
  operation: VolumeOperationSchema,
})

export type GenerateTemporaryVolumeCredential = typeof GenerateTemporaryVolumeCredentialSchema.infer

export const RegisteredModelInfoSchema = type({
  'browse_only?': type('boolean').describe(
    'True when the response contains only discovery metadata authorized by BROWSE.',
  ),
  'name?': type('string').describe('The name of the registered model'),
  'catalog_name?': type('string').describe(
    'The name of the catalog where the schema and the registered model reside',
  ),
  'schema_name?': type('string').describe(
    'The name of the schema where the registered model resides',
  ),
  'storage_location?': type('string').describe(
    'The storage location on the cloud under which model version data files are stored',
  ),
  'full_name?': type('string').describe(
    'The three-level (fully qualified) name of the registered model',
  ),
  'comment?': type('string').describe('The comment attached to the registered model'),
  'owner?': type('string').describe('The identifier of the user who owns the registered model'),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Creation timestamp of the registered model in milliseconds since the Unix epoch'),
  'created_by?': type('string').describe(
    'The identifier of the user who created the registered model',
  ),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Last-update timestamp of the registered model in milliseconds since the Unix epoch'),
  'updated_by?': type('string').describe(
    'The identifier of the user who updated the registered model last time',
  ),
  'id?': type('string').describe('Unique identifier for the registered model.'),
})

export type RegisteredModelInfo = typeof RegisteredModelInfoSchema.infer

export const ModelVersionStatusSchema = type(
  "'MODEL_VERSION_STATUS_UNKNOWN' | 'PENDING_REGISTRATION' | 'FAILED_REGISTRATION' | 'READY'",
).describe('All possible model version statuses.')

export type ModelVersionStatus = typeof ModelVersionStatusSchema.infer

export const ModelVersionInfoSchema = type({
  'model_name?': type('string').describe(
    'The name of the parent registered model of the model version, relative to parent schema',
  ),
  'catalog_name?': type('string').describe('The name of the catalog containing the model version'),
  'schema_name?': type('string').describe(
    'The name of the schema containing the model version, relative to parent catalog',
  ),
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Integer model version number, used to reference the model version in API requests.'),
  'source?': type('string').describe(
    'URI indicating the location of the source artifacts (files) for the model version',
  ),
  'run_id?': type('string').describe('The run id used by the ML package that generated the model.'),
  'status?': ModelVersionStatusSchema,
  'storage_location?': type('string').describe(
    'The storage location on the cloud under which model version data files are stored',
  ),
  'comment?': type('string').describe('The comment attached to the model version'),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this model version was created, in epoch milliseconds.'),
  'created_by?': type('string').describe(
    'The identifier of the user who created the model version',
  ),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this model version was last modified, in epoch milliseconds.'),
  'updated_by?': type('string').describe(
    'The identifier of the user who updated the model version last time',
  ),
  'id?': type('string').describe('Unique identifier for the model version.'),
})

export type ModelVersionInfo = typeof ModelVersionInfoSchema.infer

export const CreateRegisteredModelSchema = type({
  name: type('string').describe('Name of model, relative to parent schema.'),
  catalog_name: type('string').describe('Name of parent catalog.'),
  schema_name: type('string').describe('Name of parent schema relative to its parent catalog.'),
  'comment?': type('string').describe('User-provided free-form text description.'),
})

export type CreateRegisteredModel = typeof CreateRegisteredModelSchema.infer

export const UpdateRegisteredModelSchema = type({
  'owner?': type('string').describe(
    'Username of the new owner. Only a metastore admin can transfer a model to another user.',
  ),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'new_name?': type('string').describe('New name for the model.'),
})

export type UpdateRegisteredModel = typeof UpdateRegisteredModelSchema.infer

export const ListRegisteredModelsResponseSchema = type({
  'registered_models?': type(RegisteredModelInfoSchema)
    .array()
    .describe('An array of model information objects.'),
  'next_page_token?': type('string').describe(
    'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
  ),
})

export type ListRegisteredModelsResponse = typeof ListRegisteredModelsResponseSchema.infer

export const CreateModelVersionSchema = type({
  model_name: type('string').describe('Name of registered model, relative to parent schema.'),
  catalog_name: type('string').describe('Name of parent catalog.'),
  schema_name: type('string').describe('Name of parent schema relative to its parent catalog.'),
  source: type('string').describe('URI indicating the location of the source model artifacts.'),
  'run_id?': type('string').describe('The run id used by the ML package that generated the model.'),
  'comment?': type('string').describe('User-provided free-form text description.'),
})

export type CreateModelVersion = typeof CreateModelVersionSchema.infer

export const UpdateModelVersionSchema = type({
  'comment?': type('string').describe('User-provided free-form text description.'),
})

export type UpdateModelVersion = typeof UpdateModelVersionSchema.infer

export const ListModelVersionsResponseSchema = type({
  'model_versions?': type(ModelVersionInfoSchema)
    .array()
    .describe('An array of model version information objects.'),
  'next_page_token?': type('string').describe(
    'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
  ),
})

export type ListModelVersionsResponse = typeof ListModelVersionsResponseSchema.infer

export const FinalizeModelVersionSchema = type({
  full_name: type('string').describe('The full name of the registered model to finalize.'),
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Version number of the version to finalize.'),
})

export type FinalizeModelVersion = typeof FinalizeModelVersionSchema.infer

export const PathOperationSchema = type(
  "'UNKNOWN_PATH_OPERATION' | 'PATH_READ' | 'PATH_READ_WRITE' | 'PATH_CREATE_TABLE'",
)

export type PathOperation = typeof PathOperationSchema.infer

export const GenerateTemporaryPathCredentialSchema = type({
  url: type('string').describe(
    'The URL of the storage path for which temporary credentials need to be generated.',
  ),
  operation: PathOperationSchema,
})

export type GenerateTemporaryPathCredential = typeof GenerateTemporaryPathCredentialSchema.infer

export const TemporaryCredentialsSchema = type({
  'aws_temp_credentials?': AwsCredentialsSchema,
  'azure_user_delegation_sas?': AzureUserDelegationSASSchema,
  'gcp_oauth_token?': GcpOauthTokenSchema,
  'expiration_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Server time when the credential will expire, in epoch milliseconds.\nThe API client is advised to cache the credential given this expiration time.\nEXPERIMENTAL: for S3-compatible storage without `assume_role`, it is a refetch time an\nhour ahead, not when the keys expire: a vended key pair stays valid until the storage\nrotates or revokes it, and a vend without keys has none to expire. A running client\nneed not fetch again then; the UC Hadoop connector picks up a changed endpoint on its\nfirst table load after this time.\n',
    ),
  'url?': type('string').describe(
    'The normalized URL of the storage path the temporary credential was generated for.',
  ),
})

export type TemporaryCredentials = typeof TemporaryCredentialsSchema.infer

export const PrincipalTypeSchema = type("'USER' | 'GROUP'").describe('The type of the principal.')

export type PrincipalType = typeof PrincipalTypeSchema.infer

export const SecurableTypeSchema = type(
  "'metastore' | 'catalog' | 'schema' | 'table' | 'function' | 'volume' | 'registered_model' | 'external_location' | 'credential'",
).describe('The type of the resource.')

export type SecurableType = typeof SecurableTypeSchema.infer

export const PrivilegeSchema = type
  .enumerated(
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
  )
  .describe('The privilege to grant.')

export type Privilege = typeof PrivilegeSchema.infer

export const PermissionsChangeSchema = type({
  principal: type('string').describe('The principal whose privileges we are changing.'),
  add: type(PrivilegeSchema).array().describe('The set of privileges to add.'),
  remove: type(PrivilegeSchema).array().describe('The set of privileges to remove.'),
})

export type PermissionsChange = typeof PermissionsChangeSchema.infer

export const UpdatePermissionsSchema = type({
  changes: type(PermissionsChangeSchema).array().describe('Array of permissions change objects.'),
})

export type UpdatePermissions = typeof UpdatePermissionsSchema.infer

export const PrivilegeAssignmentSchema = type({
  principal: type('string').describe('The principal (user email address or group name).'),
  privileges: type(PrivilegeSchema).array().describe('The privileges assigned to the principal.'),
})

export type PrivilegeAssignment = typeof PrivilegeAssignmentSchema.infer

export const PermissionsListSchema = type({
  privilege_assignments: type(PrivilegeAssignmentSchema)
    .array()
    .describe('The privileges assigned to each principal.'),
})

export type PermissionsList = typeof PermissionsListSchema.infer

export const GetMetastoreSummaryResponseSchema = type({
  'metastore_id?': type('string').describe('Unique identifier of the metastore.'),
})

export type GetMetastoreSummaryResponse = typeof GetMetastoreSummaryResponseSchema.infer

export const AwsIamRoleArnSchema = type('string').describe(
  'The Amazon Resource Name (ARN) of the AWS IAM role used to vend temporary credentials.',
)

export type AwsIamRoleArn = typeof AwsIamRoleArnSchema.infer

export const AwsIamRoleResponseSchema = type({
  role_arn: AwsIamRoleArnSchema,
  'unity_catalog_iam_arn?': type('string').describe(
    'The Amazon Resource Name (ARN) of the AWS IAM used by the Unity Catalog Server. This is the identity that is going to assume the AWS IAM role.',
  ),
  'external_id?': type('string').describe(
    'The external ID used in role assumption to prevent confused deputy problem.',
  ),
})

export type AwsIamRoleResponse = typeof AwsIamRoleResponseSchema.infer

export const S3CompatibleS3EndpointSchema = type('string').describe(
  'EXPERIMENTAL. S3 API endpoint of the S3-compatible storage, for example\n`https://minio.example.com:9000`: an http or https URL with a host, and without user info, a\nquery or a fragment; other values fail with `INVALID_ARGUMENT`. Credential vending returns\nit with the region engines need to reach the storage; requests to it use path-style\naddressing.\n',
)

export type S3CompatibleS3Endpoint = typeof S3CompatibleS3EndpointSchema.infer

export const S3AssumeRoleSchema = type({
  'sts_endpoint?': type('string').describe(
    "EXPERIMENTAL. STS endpoint of the storage to call AssumeRole on, for example\n`https://minio.example.com:9000`: an http or https URL with a host, and without user\ninfo, a query or a fragment; other values fail with `INVALID_ARGUMENT`. Absent when not\nset: AssumeRole then goes to the credential's `s3_endpoint`, so a change of\n`s3_endpoint` moves it too.\n",
  ),
  role_arn: type('string').describe('EXPERIMENTAL. The role to assume.'),
  'sts_region?': type('string').describe(
    "EXPERIMENTAL. The region to sign the AssumeRole request with, of letters, digits, '.',\n'_' and '-'. If not set, the region of the S3-compatible storage holding the requested\npath is used.\n",
  ),
}).describe(
  "EXPERIMENTAL. AssumeRole on the STS of S3-compatible storage, signed with the credential's\nkey pair; see `S3CompatibleRequest`.\n",
)

export type S3AssumeRole = typeof S3AssumeRoleSchema.infer

export const S3CompatibleResponseSchema = type({
  s3_endpoint: S3CompatibleS3EndpointSchema,
  access_key_id: type('string').describe('EXPERIMENTAL. The access key ID.'),
  'assume_role?': S3AssumeRoleSchema,
}).describe(
  'EXPERIMENTAL. An `s3_compatible` storage credential as returned, without its write-only\n`secret_access_key`; see `S3CompatibleRequest`.\n',
)

export type S3CompatibleResponse = typeof S3CompatibleResponseSchema.infer

export const CredentialPurposeSchema = type("'STORAGE'")

export type CredentialPurpose = typeof CredentialPurposeSchema.infer

export const CredentialInfoSchema = type({
  'name?': type('string').describe(
    'The credential name. The name must be unique within the metastore.',
  ),
  'aws_iam_role?': AwsIamRoleResponseSchema,
  's3_compatible?': S3CompatibleResponseSchema,
  'comment?': type('string').describe('Comment associated with the credential.'),
  'owner?': type('string').describe('Username of current owner of credential.'),
  'full_name?': type('string').describe('The full name of the credential.'),
  'id?': type('string').describe('The unique identifier of the credential.'),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this Credential was created, in epoch milliseconds.'),
  'created_by?': type('string').describe('Username of credential creator.'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this credential was last modified, in epoch milliseconds.'),
  'updated_by?': type('string').describe('Username of user who last modified the credential.'),
  'purpose?': CredentialPurposeSchema,
})

export type CredentialInfo = typeof CredentialInfoSchema.infer

export const AwsIamRoleRequestSchema = type({ role_arn: AwsIamRoleArnSchema })

export type AwsIamRoleRequest = typeof AwsIamRoleRequestSchema.infer

export const S3CompatibleRequestSchema = type({
  s3_endpoint: S3CompatibleS3EndpointSchema,
  access_key_id: type('string').describe('EXPERIMENTAL. The access key ID.'),
  secret_access_key: type('string').describe(
    'EXPERIMENTAL. The secret access key. Write-only; never returned.',
  ),
  'assume_role?': S3AssumeRoleSchema,
}).describe(
  "EXPERIMENTAL. Available only when the server property `server.s3-compatible-storage.enabled`\nis `true`; otherwise a create or update request that sets one, and vending for paths under\none, fail with `INVALID_ARGUMENT`. Access key pair of S3-compatible storage, and the\nstorage's S3 endpoint. With `assume_role`, the key pair signs AssumeRole on the storage's\nSTS, and Unity Catalog vends the resulting short-lived credentials scoped to the requested\npath and privilege. Without `assume_role`, the key pair is the only identity, and the\nserver property `server.s3-compatible-storage.static-key-vending` decides what clients\nreceive:\n * `endpoint-only` (default): the S3 endpoint and region, but no keys. The server uses the\n   key pair for its own storage access; engines bring their own keys. Its\n   `expiration_time`, an hour ahead, tells engines when they may fetch again, to pick up a\n   changed endpoint; one that does not, such as the UC Hadoop connector, picks it up on\n   its first table load after that time.\n * `static-key`: the key pair itself. Its `expiration_time`, an hour ahead, only\n   tells engines when to fetch credentials again, so that they pick up an updated key pair:\n   the key pair stays valid until the storage rotates or revokes it, and changing Unity\n   Catalog permissions does not revoke a key pair already vended. The storage applies the\n   key pair's own permissions rather than the requested path and privilege. The Iceberg REST\n   table config carries no expiration, so Iceberg clients keep the key pair until they\n   load the table again.\nPaths stay `s3://<bucket>/<path>` everywhere: a path reaches the storage of the credential\nof the external location covering it. External locations cannot overlap, so each path has\none storage, and one bucket name can be on several storage systems under different\nlocations. An update replaces the whole object (see `updateCredential`); changing the\nendpoint moves every path under the credential's locations, for example to the storage's new\nhost name.\n",
)

export type S3CompatibleRequest = typeof S3CompatibleRequestSchema.infer

export const CreateCredentialRequestSchema = type({
  name: type('string').describe(
    'The credential name. The name must be unique within the metastore.',
  ),
  'comment?': type('string').describe('Comment associated with the credential.'),
  'aws_iam_role?': AwsIamRoleRequestSchema,
  's3_compatible?': S3CompatibleRequestSchema,
  purpose: CredentialPurposeSchema,
})

export type CreateCredentialRequest = typeof CreateCredentialRequestSchema.infer

export const UpdateCredentialRequestSchema = type({
  'comment?': type('string').describe('Comment associated with the credential.'),
  'owner?': type('string').describe('Username of the new owner. The user must already exist.'),
  'aws_iam_role?': AwsIamRoleRequestSchema,
  's3_compatible?': S3CompatibleRequestSchema,
  'new_name?': type('string').describe('New name for the credential.'),
})

export type UpdateCredentialRequest = typeof UpdateCredentialRequestSchema.infer

export const ListCredentialsResponseSchema = type({
  'credentials?': type(CredentialInfoSchema)
    .array()
    .describe('An array of credential information objects.'),
  'next_page_token?': type('string').describe(
    'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
  ),
})

export type ListCredentialsResponse = typeof ListCredentialsResponseSchema.infer

export const ExternalLocationInfoSchema = type({
  'browse_only?': type('boolean').describe(
    'True when the response contains only discovery metadata authorized by BROWSE.',
  ),
  'name?': type('string').describe('Name of the external location.'),
  'id?': type('string').describe('Unique identifier for the external location.'),
  'url?': type('string').describe('Path URL of the external location.'),
  'credential_name?': type('string').describe(
    'Name of the storage credential used with this location. Omitted when the credential no longer exists, for example after it was force-deleted. Updating the external location with a new credential_name repairs it.',
  ),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'owner?': type('string').describe('The owner of the external location.'),
  'credential_id?': type('string').describe("Unique ID of the location's storage credential."),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which this external location was created, in epoch milliseconds.'),
  'created_by?': type('string').describe('Username of external location creator.'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time at which external location this was last modified, in epoch milliseconds.'),
  'updated_by?': type('string').describe(
    'Username of user who last modified the external location.',
  ),
})

export type ExternalLocationInfo = typeof ExternalLocationInfoSchema.infer

export const CreateExternalLocationSchema = type({
  name: type('string').describe('Name of the external location.'),
  url: type('string').describe('Path URL of the external location.'),
  credential_name: type('string').describe(
    'Name of the storage credential used with this location.',
  ),
  'comment?': type('string').describe('User-provided free-form text description.'),
})

export type CreateExternalLocation = typeof CreateExternalLocationSchema.infer

export const UpdateExternalLocationSchema = type({
  'url?': type('string').describe('Path URL of the external location.'),
  'credential_name?': type('string').describe(
    'Name of the storage credential used with this location. Setting it on an external location whose credential was force-deleted repairs the location.',
  ),
  'comment?': type('string').describe('User-provided free-form text description.'),
  'owner?': type('string').describe('Username of the new owner. The user must already exist.'),
  'new_name?': type('string').describe('New name for the external location.'),
  'force?': type('boolean').describe(
    'Force the url change even if the external location is in use.',
  ),
})

export type UpdateExternalLocation = typeof UpdateExternalLocationSchema.infer

export const ListExternalLocationsResponseSchema = type({
  'external_locations?': type(ExternalLocationInfoSchema)
    .array()
    .describe('An array of external locations.'),
  'next_page_token?': type('string').describe(
    'Opaque token to retrieve the next page of results. Absent if there are no more pages. __page_token__ should be set to this value for the next request (for the next page of results).',
  ),
})

export type ListExternalLocationsResponse = typeof ListExternalLocationsResponseSchema.infer

export const DeltaCommitInfoSchema = type({
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The version of this commit.'),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The timestamp for when the commit was made. This is the in-commit timestamp as produced by the Delta client writing to the table.',
    ),
  file_name: type('string').describe('The filename of the UUID-based commit file.'),
  file_size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the commit file in bytes.'),
  file_modification_timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The modification time of the commit file. This is the mod time of the file as written to the file system.',
    ),
}).describe('Represents a Delta commit version.')

export type DeltaCommitInfo = typeof DeltaCommitInfoSchema.infer

export const ColumnInfosSchema = type({
  'columns?': type(type(ColumnInfoSchema).array())
    .and(type('unknown[] <= 32768'))
    .describe('The array of column descriptions.'),
}).describe('The schema of the table.')

export type ColumnInfos = typeof ColumnInfosSchema.infer

export const DeltaCommitMetadataPropertiesSchema = type({
  'properties?': SecurablePropertiesMapSchema,
}).describe('The properties of the Delta table. Updated by UC if set.')

export type DeltaCommitMetadataProperties = typeof DeltaCommitMetadataPropertiesSchema.infer

export const DeltaMetadataSchema = type({
  'description?': type('string').describe('The table comment.'),
  'schema?': ColumnInfosSchema,
  'properties?': DeltaCommitMetadataPropertiesSchema,
}).describe(
  'Represents a Delta metadata action (see https://github.com/delta-io/delta/blob/master/PROTOCOL.md#change-metadata for more information).',
)

export type DeltaMetadata = typeof DeltaMetadataSchema.infer

export const DeltaUniformIcebergSchema = type({
  metadata_location: type('string.url').describe(
    'The latest Iceberg metadata location.\nExample: s3://abc/def/metadata/v1.json\n',
  ),
  converted_delta_version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The Delta version that was converted to Iceberg to produce the Iceberg metadata location.\nIt should match the Delta version in the commit info.\nExample: 1044\n',
    ),
  converted_delta_timestamp: type('string').describe(
    'The timestamp that Delta finished conversion to produce the Iceberg metadata location.\nThe string must represent a valid instant in UTC with ISO 8601 format.\nExample: 2025-01-04T03:13:11.423Z\n',
  ),
  'base_converted_delta_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Optional Delta version used to incrementally convert Delta changes to Iceberg changes to\nproduce the latest Iceberg metadata at the metadata_location.\nExample: 1042\n',
    ),
}).describe(
  'Iceberg conversion metadata tracking the Delta-to-Iceberg conversion state.\nIt contains the metadata location pointer, converted Delta version, timestamp, and \noptional base converted Delta version of the corresponding conversion.\n',
)

export type DeltaUniformIceberg = typeof DeltaUniformIcebergSchema.infer

export const DeltaUniformSchema = type({
  iceberg: DeltaUniformIcebergSchema.describe('Metadata for Delta UniForm Iceberg conversion.'),
}).describe(
  "Uniform metadata that can be atomically committed alongside a Delta commit.\nUniform enables Delta tables to be read by other table formats (e.g. Iceberg)\nwithout data conversion. When this message is provided in a Commit request,\nUC will atomically update the table's format-specific metadata during the commit.\n",
)

export type DeltaUniform = typeof DeltaUniformSchema.infer

export const DeltaCommitSchema = type({
  table_id: type('string').describe(
    'The ID of the table to commit to. This ID uniquely identifies a table.',
  ),
  table_uri: type('string').describe(
    'The URI of the storage location of the table. If the table_id exists but the table_uri is \ndifferent from the one previously registered (e.g., if the client moved the table), the request will fail.\nExample: s3://bucket-name/tables/some-table-id\n',
  ),
  'commit_info?': DeltaCommitInfoSchema,
  'latest_backfilled_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The highest version of the commits that have been backfilled for this table; meaning UC no longer \nneeds to keep track of commits of versions <= this version.\n',
    ),
  'metadata?': DeltaMetadataSchema,
  'uniform?': DeltaUniformSchema.describe(
    "Optional UniForm metadata to be committed alongside this Delta commit. Whether this field is\nstrictly required by a UC API compatible implementation is left up to the implementation.\nIt is set by UniForm conversion processes after converting a Delta commit. When set, \nUC will atomically update the table's format-specific metadata (e.g. DeltaUniformIceberg),\nkeeping the conversion state synchronized with the Delta version.\nUniform enables Delta tables to be read by other table formats (e.g., Iceberg) without data conversion.\nIndependent of the `metadata` field, both can be provided together or separately.\n`commit_info` must be set for this to be set. A request that only sets `latest_backfilled_version`\nadds no commit to convert.\n",
  ),
}).describe(
  'Request body for committing changes to a specified Delta table. At least one of commit_info and latest_backfilled_version must be present.',
)

export type DeltaCommit = typeof DeltaCommitSchema.infer

export const DeltaCommitResponseSchema = type({}).describe(
  'The response for the Delta commit action',
)

export type DeltaCommitResponse = typeof DeltaCommitResponseSchema.infer

export const DeltaGetCommitsSchema = type({
  table_id: type('string').describe(
    'The ID of the table to get the commits for. This ID uniquely identifies a table.',
  ),
  table_uri: type('string').describe(
    'The URI of the storage location of the table. If the table_id exists but the table_uri is \ndifferent from the one previously registered (e.g., if the client moved the table), the request will fail.\nExample: s3://bucket-name/tables/some-table-id\n',
  ),
  start_version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The start version from which to retrieve commits (inclusive). This along with the\noptional end_version specifies the range of commit versions that this request wants.\n',
    ),
  'end_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The end version upto which to retrieve commits (inclusive).\nIf not set, the latest version will be used as the end version. This does not affect the\nlatest_table_version in the response.\nIf num of commits that meet this criteria is larger than a limit set by server config,\nthe response will be limited to the first X commits. Call can send request again with a\nlarger start_version according to the response to get the remaining commits.\n',
    ),
})

export type DeltaGetCommits = typeof DeltaGetCommitsSchema.infer

export const DeltaGetCommitsResponseSchema = type({
  commits: type(DeltaCommitInfoSchema)
    .array()
    .describe('The list of unbackfilled Delta table commits. Can be in arbitrary order.'),
  latest_table_version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Represents the latest version of the table tracked by UC. For a newly created managed table\nwith no commits, this returns 0. Use this field to manage pagination —\nif the returned commits don't cover the range up to latest_table_version or end_version (whichever is smaller),\nit indicates that more unbackfilled commits may be available.\n",
    ),
})

export type DeltaGetCommitsResponse = typeof DeltaGetCommitsResponseSchema.infer

export const IncludeBrowseParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))

export const getCatalogsHandler = defineHandler({
  query: {
    '~standard': type({
      'page_token?': 'string',
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
        ),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListCatalogsResponseSchema['~standard'] },
})

export const postCatalogsHandler = defineHandler({
  json: { '~standard': CreateCatalogSchema['~standard'] },
  response: { '~standard': CatalogInfoSchema['~standard'] },
})

export const getCatalogsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CatalogInfoSchema['~standard'] },
})

export const deleteCatalogsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const patchCatalogsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': UpdateCatalogSchema['~standard'] },
  response: { '~standard': CatalogInfoSchema['~standard'] },
})

export const getSchemasHandler = defineHandler({
  query: {
    '~standard': type({
      catalog_name: 'string',
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
        ),
      'page_token?': 'string',
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListSchemasResponseSchema['~standard'] },
})

export const postSchemasHandler = defineHandler({
  json: { '~standard': CreateSchemaSchema['~standard'] },
  response: { '~standard': SchemaInfoSchema['~standard'] },
})

export const getSchemasFullNameHandler = defineHandler({
  param: { '~standard': type({ full_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SchemaInfoSchema['~standard'] },
})

export const deleteSchemasFullNameHandler = defineHandler({
  param: { '~standard': type({ full_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const patchSchemasFullNameHandler = defineHandler({
  param: { '~standard': type({ full_name: 'string' })['~standard'] },
  json: { '~standard': UpdateSchemaSchema['~standard'] },
  response: { '~standard': SchemaInfoSchema['~standard'] },
})

export const postStagingTablesHandler = defineHandler({
  json: { '~standard': CreateStagingTableSchema['~standard'] },
  response: { '~standard': StagingTableInfoSchema['~standard'] },
})

export const getTablesHandler = defineHandler({
  query: {
    '~standard': type({
      catalog_name: 'string',
      schema_name: 'string',
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50'),
      'page_token?': 'string',
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListTablesResponseSchema['~standard'] },
})

export const postTablesHandler = defineHandler({
  json: { '~standard': CreateTableSchema['~standard'] },
  response: { '~standard': TableInfoSchema['~standard'] },
})

export const getTablesFullNameHandler = defineHandler({
  param: { '~standard': type({ full_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'read_streaming_table_as_managed?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'read_materialized_view_as_managed?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': TableInfoSchema['~standard'] },
})

export const deleteTablesFullNameHandler = defineHandler({
  param: { '~standard': type({ full_name: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const patchTablesFullNameHandler = defineHandler({
  param: { '~standard': type({ full_name: 'string' })['~standard'] },
  json: { '~standard': UpdateTableSchema['~standard'] },
  response: { '~standard': TableInfoSchema['~standard'] },
})

export const getVolumesHandler = defineHandler({
  query: {
    '~standard': type({
      catalog_name: 'string',
      schema_name: 'string',
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 10000',
        ),
      'page_token?': 'string',
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListVolumesResponseContentSchema['~standard'] },
})

export const postVolumesHandler = defineHandler({
  json: { '~standard': CreateVolumeRequestContentSchema['~standard'] },
  response: { '~standard': VolumeInfoSchema['~standard'] },
})

export const getVolumesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': VolumeInfoSchema['~standard'] },
})

export const deleteVolumesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const patchVolumesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': UpdateVolumeRequestContentSchema['~standard'] },
  response: { '~standard': VolumeInfoSchema['~standard'] },
})

export const postTemporaryModelVersionCredentialsHandler = defineHandler({
  json: { '~standard': GenerateTemporaryModelVersionCredentialSchema['~standard'] },
  response: { '~standard': TemporaryCredentialsSchema['~standard'] },
})

export const postTemporaryTableCredentialsHandler = defineHandler({
  json: { '~standard': GenerateTemporaryTableCredentialSchema['~standard'] },
  response: { '~standard': TemporaryCredentialsSchema['~standard'] },
})

export const postTemporaryVolumeCredentialsHandler = defineHandler({
  json: { '~standard': GenerateTemporaryVolumeCredentialSchema['~standard'] },
  response: { '~standard': TemporaryCredentialsSchema['~standard'] },
})

export const getFunctionsHandler = defineHandler({
  query: {
    '~standard': type({
      catalog_name: 'string',
      schema_name: 'string',
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
        ),
      'page_token?': 'string',
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListFunctionsResponseSchema['~standard'] },
})

export const postFunctionsHandler = defineHandler({
  json: { '~standard': CreateFunctionRequestSchema['~standard'] },
  response: { '~standard': FunctionInfoSchema['~standard'] },
})

export const getFunctionsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': FunctionInfoSchema['~standard'] },
})

export const deleteFunctionsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const patchFunctionsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': UpdateFunctionSchema['~standard'] },
  response: { '~standard': FunctionInfoSchema['~standard'] },
})

export const getModelsHandler = defineHandler({
  query: {
    '~standard': type({
      'catalog_name?': 'string',
      'schema_name?': 'string',
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50'),
      'page_token?': 'string',
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListRegisteredModelsResponseSchema['~standard'] },
})

export const postModelsHandler = defineHandler({
  json: { '~standard': CreateRegisteredModelSchema['~standard'] },
  response: { '~standard': RegisteredModelInfoSchema['~standard'] },
})

export const getModelsFullNameHandler = defineHandler({
  param: { '~standard': type({ full_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': RegisteredModelInfoSchema['~standard'] },
})

export const deleteModelsFullNameHandler = defineHandler({
  param: { '~standard': type({ full_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const patchModelsFullNameHandler = defineHandler({
  param: { '~standard': type({ full_name: 'string' })['~standard'] },
  json: { '~standard': UpdateRegisteredModelSchema['~standard'] },
  response: { '~standard': RegisteredModelInfoSchema['~standard'] },
})

export const postModelsVersionsHandler = defineHandler({
  json: { '~standard': CreateModelVersionSchema['~standard'] },
  response: { '~standard': ModelVersionInfoSchema['~standard'] },
})

export const getModelsFullNameVersionsHandler = defineHandler({
  param: { '~standard': type({ full_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListModelVersionsResponseSchema['~standard'] },
})

export const getModelsFullNameVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({
      full_name: 'string',
      version: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ModelVersionInfoSchema['~standard'] },
})

export const deleteModelsFullNameVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({
      full_name: 'string',
      version: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const patchModelsFullNameVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({
      full_name: 'string',
      version: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': UpdateModelVersionSchema['~standard'] },
  response: { '~standard': ModelVersionInfoSchema['~standard'] },
})

export const patchModelsFullNameVersionsVersionFinalizeHandler = defineHandler({
  param: {
    '~standard': type({
      full_name: 'string',
      version: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': FinalizeModelVersionSchema['~standard'] },
  response: { '~standard': ModelVersionInfoSchema['~standard'] },
})

export const postTemporaryPathCredentialsHandler = defineHandler({
  json: { '~standard': GenerateTemporaryPathCredentialSchema['~standard'] },
  response: { '~standard': TemporaryCredentialsSchema['~standard'] },
})

export const getPermissionsSecurableTypeFullNameHandler = defineHandler({
  param: {
    '~standard': type({ securable_type: SecurableTypeSchema, full_name: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'principal?': 'string' })['~standard'] },
  response: { '~standard': PermissionsListSchema['~standard'] },
})

export const patchPermissionsSecurableTypeFullNameHandler = defineHandler({
  param: {
    '~standard': type({ securable_type: SecurableTypeSchema, full_name: 'string' })['~standard'],
  },
  json: { '~standard': UpdatePermissionsSchema['~standard'] },
  response: { '~standard': PermissionsListSchema['~standard'] },
})

export const getMetastoreSummaryHandler = defineHandler({
  response: { '~standard': GetMetastoreSummaryResponseSchema['~standard'] },
})

export const getCredentialsHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
        ),
      'page_token?': 'string',
      'purpose?': CredentialPurposeSchema,
    })['~standard'],
  },
  response: { '~standard': ListCredentialsResponseSchema['~standard'] },
})

export const postCredentialsHandler = defineHandler({
  json: { '~standard': CreateCredentialRequestSchema['~standard'] },
  response: { '~standard': CredentialInfoSchema['~standard'] },
})

export const getCredentialsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': CredentialInfoSchema['~standard'] },
})

export const deleteCredentialsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const patchCredentialsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': UpdateCredentialRequestSchema['~standard'] },
  response: { '~standard': CredentialInfoSchema['~standard'] },
})

export const getExternalLocationsHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
        ),
      'page_token?': 'string',
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListExternalLocationsResponseSchema['~standard'] },
})

export const postExternalLocationsHandler = defineHandler({
  json: { '~standard': CreateExternalLocationSchema['~standard'] },
  response: { '~standard': ExternalLocationInfoSchema['~standard'] },
})

export const getExternalLocationsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ExternalLocationInfoSchema['~standard'] },
})

export const deleteExternalLocationsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const patchExternalLocationsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': UpdateExternalLocationSchema['~standard'] },
  response: { '~standard': ExternalLocationInfoSchema['~standard'] },
})

export const getDeltaPreviewCommitsHandler = defineHandler({
  json: { '~standard': DeltaGetCommitsSchema['~standard'] },
  response: { '~standard': DeltaGetCommitsResponseSchema['~standard'] },
})

export const postDeltaPreviewCommitsHandler = defineHandler({
  json: { '~standard': DeltaCommitSchema['~standard'] },
  response: { '~standard': DeltaCommitResponseSchema['~standard'] },
})

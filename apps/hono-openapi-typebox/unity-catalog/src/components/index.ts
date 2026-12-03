import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const SecurablePropertiesMapSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'SecurablePropertiesMap',
  description: 'A map of key-value properties attached to the securable.',
})

export type SecurablePropertiesMap = Static<typeof SecurablePropertiesMapSchema>

export const VolumeTypeSchema = Type.Union([Type.Literal('MANAGED'), Type.Literal('EXTERNAL')], {
  ref: 'VolumeType',
  description: 'The type of the volume',
})

export type VolumeType = Static<typeof VolumeTypeSchema>

export const CreateVolumeRequestContentSchema = Type.Object(
  {
    catalog_name: Type.String({
      description: 'The name of the catalog where the schema and the volume are',
    }),
    schema_name: Type.String({ description: 'The name of the schema where the volume is' }),
    name: Type.String({ description: 'The name of the volume' }),
    volume_type: VolumeTypeSchema,
    comment: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 65536,
        description: 'The comment attached to the volume',
      }),
    ),
    storage_location: Type.Optional(
      Type.String({ description: 'The storage location of the volume' }),
    ),
  },
  { ref: 'CreateVolumeRequestContent' },
)

export type CreateVolumeRequestContent = Static<typeof CreateVolumeRequestContentSchema>

export const VolumeInfoSchema = Type.Object(
  {
    browse_only: Type.Optional(
      Type.Boolean({
        description:
          'True when the response contains only discovery metadata authorized by BROWSE.',
      }),
    ),
    catalog_name: Type.Optional(
      Type.String({ description: 'The name of the catalog where the schema and the volume are' }),
    ),
    schema_name: Type.Optional(
      Type.String({ description: 'The name of the schema where the volume is' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the volume' })),
    comment: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 65536,
        description: 'The comment attached to the volume',
      }),
    ),
    owner: Type.Optional(
      Type.String({ description: 'The identifier of the user who owns the volume' }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this volume was created, in epoch milliseconds.',
      }),
    ),
    created_by: Type.Optional(
      Type.String({ description: 'TThe identifier of the user who created the volume' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this volume was last modified, in epoch milliseconds.',
      }),
    ),
    updated_by: Type.Optional(
      Type.String({ description: 'The identifier of the user who updated the volume last time' }),
    ),
    volume_id: Type.Optional(Type.String({ description: 'Unique identifier of the volume' })),
    volume_type: Type.Optional(VolumeTypeSchema),
    storage_location: Type.Optional(
      Type.String({ description: 'The storage location of the volume' }),
    ),
    full_name: Type.Optional(
      Type.String({
        description:
          'Full name of volume, in form of __catalog_name__.__schema_name__.__volume_name__.',
      }),
    ),
  },
  { ref: 'VolumeInfo' },
)

export type VolumeInfo = Static<typeof VolumeInfoSchema>

export const ListVolumesResponseContentSchema = Type.Object(
  {
    volumes: Type.Optional(Type.Array(VolumeInfoSchema)),
    next_page_token: Type.Optional(
      Type.String({
        description:
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request to retrieve the next page of results.\n',
      }),
    ),
  },
  { ref: 'ListVolumesResponseContent' },
)

export type ListVolumesResponseContent = Static<typeof ListVolumesResponseContentSchema>

export const UpdateVolumeRequestContentSchema = Type.Object(
  {
    owner: Type.Optional(
      Type.String({ description: 'Username of the new owner. The user must already exist.' }),
    ),
    comment: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 65536,
        description: 'The comment attached to the volume',
      }),
    ),
    new_name: Type.Optional(Type.String({ description: 'New name for the volume.' })),
  },
  { ref: 'UpdateVolumeRequestContent' },
)

export type UpdateVolumeRequestContent = Static<typeof UpdateVolumeRequestContentSchema>

export const ColumnTypeNameSchema = Type.Union(
  [
    Type.Literal('BOOLEAN'),
    Type.Literal('BYTE'),
    Type.Literal('SHORT'),
    Type.Literal('INT'),
    Type.Literal('LONG'),
    Type.Literal('FLOAT'),
    Type.Literal('DOUBLE'),
    Type.Literal('DATE'),
    Type.Literal('TIMESTAMP'),
    Type.Literal('TIMESTAMP_NTZ'),
    Type.Literal('STRING'),
    Type.Literal('BINARY'),
    Type.Literal('DECIMAL'),
    Type.Literal('INTERVAL'),
    Type.Literal('ARRAY'),
    Type.Literal('STRUCT'),
    Type.Literal('MAP'),
    Type.Literal('VARIANT'),
    Type.Literal('CHAR'),
    Type.Literal('NULL'),
    Type.Literal('USER_DEFINED_TYPE'),
    Type.Literal('TABLE_TYPE'),
  ],
  { ref: 'ColumnTypeName', description: 'Name of type (INT, STRUCT, MAP, etc.).' },
)

export type ColumnTypeName = Static<typeof ColumnTypeNameSchema>

export const ColumnInfoSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of Column.' })),
    type_text: Type.Optional(
      Type.String({ description: 'Full data type specification as SQL/catalogString text.' }),
    ),
    type_json: Type.Optional(
      Type.String({ description: 'Full data type specification, JSON-serialized.' }),
    ),
    type_name: Type.Optional(ColumnTypeNameSchema),
    type_precision: Type.Optional(
      Type.Integer({ description: 'Digits of precision; required for DecimalTypes.' }),
    ),
    type_scale: Type.Optional(
      Type.Integer({ description: 'Digits to right of decimal; Required for DecimalTypes.' }),
    ),
    type_interval_type: Type.Optional(Type.String({ description: 'Format of IntervalType.' })),
    position: Type.Optional(
      Type.Integer({ description: 'Ordinal position of column (starting at position 0).' }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    nullable: Type.Optional(
      Type.Boolean({ description: 'Whether field may be Null.', default: true }),
    ),
    partition_index: Type.Optional(Type.Integer({ description: 'Partition index for column.' })),
  },
  { ref: 'ColumnInfo' },
)

export type ColumnInfo = Static<typeof ColumnInfoSchema>

export const TableTypeSchema = Type.Union(
  [
    Type.Literal('MANAGED'),
    Type.Literal('EXTERNAL'),
    Type.Literal('STREAMING_TABLE'),
    Type.Literal('MATERIALIZED_VIEW'),
    Type.Literal('METRIC_VIEW'),
    Type.Literal('VIEW'),
  ],
  { ref: 'TableType' },
)

export type TableType = Static<typeof TableTypeSchema>

export const DataSourceFormatSchema = Type.Union(
  [
    Type.Literal('DELTA'),
    Type.Literal('ICEBERG'),
    Type.Literal('CSV'),
    Type.Literal('JSON'),
    Type.Literal('AVRO'),
    Type.Literal('PARQUET'),
    Type.Literal('ORC'),
    Type.Literal('TEXT'),
  ],
  { ref: 'DataSourceFormat', description: 'Data source format' },
)

export type DataSourceFormat = Static<typeof DataSourceFormatSchema>

export const TableDependencySchema = Type.Object(
  {
    table_full_name: Type.String({
      description:
        'Full name of the dependent table, in the form of __catalog_name__.__schema_name__.__table_name__.',
    }),
  },
  { ref: 'TableDependency', description: 'A table that is dependent on a SQL object.' },
)

export type TableDependency = Static<typeof TableDependencySchema>

export const FunctionDependencySchema = Type.Object(
  {
    function_full_name: Type.String({
      description:
        'Full name of the dependent function, in the form of __catalog_name__.__schema_name__.__function_name__.',
    }),
  },
  { ref: 'FunctionDependency', description: 'A function that is dependent on a SQL object.' },
)

export type FunctionDependency = Static<typeof FunctionDependencySchema>

export const DependencySchema = Type.Object(
  {
    table: Type.Optional(TableDependencySchema),
    function: Type.Optional(FunctionDependencySchema),
  },
  {
    ref: 'Dependency',
    description:
      'A dependency of a SQL object. Either the __table__ field or the __function__ field must be defined.',
  },
)

export type Dependency = Static<typeof DependencySchema>

export const DependencyListSchema = Type.Object(
  {
    dependencies: Type.Optional(
      Type.Array(DependencySchema, { description: 'Array of dependencies.' }),
    ),
  },
  { ref: 'DependencyList', description: 'A list of dependencies.' },
)

export type DependencyList = Static<typeof DependencyListSchema>

export const TableInfoSchema = Type.Object(
  {
    browse_only: Type.Optional(
      Type.Boolean({
        description:
          'True when the response contains only discovery metadata authorized by BROWSE.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of table, relative to parent schema.' })),
    catalog_name: Type.Optional(Type.String({ description: 'Name of parent catalog.' })),
    schema_name: Type.Optional(
      Type.String({ description: 'Name of parent schema relative to its parent catalog.' }),
    ),
    table_type: Type.Optional(TableTypeSchema),
    data_source_format: Type.Optional(DataSourceFormatSchema),
    columns: Type.Optional(
      Type.Array(ColumnInfoSchema, {
        description: "The array of __ColumnInfo__ definitions of the table's columns.",
      }),
    ),
    storage_location: Type.Optional(
      Type.String({
        description: 'Storage root URL for table (for **MANAGED**, **EXTERNAL** tables)',
      }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    properties: Type.Optional(SecurablePropertiesMapSchema),
    owner: Type.Optional(Type.String({ description: 'Username of current owner of table.' })),
    created_at: Type.Optional(
      Type.Integer({ description: 'Time at which this table was created, in epoch milliseconds.' }),
    ),
    created_by: Type.Optional(Type.String({ description: 'Username of table creator.' })),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this table was last modified, in epoch milliseconds.',
      }),
    ),
    updated_by: Type.Optional(
      Type.String({ description: 'Username of user who last modified the table.' }),
    ),
    table_id: Type.Optional(Type.String({ description: 'Unique identifier for the table.' })),
    view_definition: Type.Optional(
      Type.String({
        description:
          'Definition text for view-like table types such as VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, and METRIC_VIEW. The format depends on the table type (SQL for views, YAML for metric views).',
      }),
    ),
    view_dependencies: Type.Optional(DependencyListSchema),
  },
  { ref: 'TableInfo' },
)

export type TableInfo = Static<typeof TableInfoSchema>

export const CreateTableSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of table, relative to parent schema.' }),
    catalog_name: Type.String({ description: 'Name of parent catalog.' }),
    schema_name: Type.String({
      description: 'Name of parent schema relative to its parent catalog.',
    }),
    table_type: TableTypeSchema,
    data_source_format: Type.Optional(DataSourceFormatSchema),
    columns: Type.Array(ColumnInfoSchema, {
      description: "The array of __ColumnInfo__ definitions of the table's columns.",
    }),
    storage_location: Type.Optional(
      Type.String({ description: 'Storage root URL for external table' }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    properties: Type.Optional(SecurablePropertiesMapSchema),
    view_definition: Type.Optional(
      Type.String({
        description:
          'Definition text for view-like table types such as VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, and METRIC_VIEW. The format depends on the table type (SQL for views, YAML for metric views).',
      }),
    ),
    view_dependencies: Type.Optional(DependencyListSchema),
  },
  { ref: 'CreateTable' },
)

export type CreateTable = Static<typeof CreateTableSchema>

export const StagingTableInfoSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of table, relative to parent schema.' })),
    catalog_name: Type.Optional(Type.String({ description: 'Name of parent catalog.' })),
    schema_name: Type.Optional(
      Type.String({ description: 'Name of parent schema relative to its parent catalog.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique identifier for the table.' })),
    staging_location: Type.Optional(
      Type.String({ description: 'URI generated for the staging table' }),
    ),
  },
  { ref: 'StagingTableInfo' },
)

export type StagingTableInfo = Static<typeof StagingTableInfoSchema>

export const CreateStagingTableSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of table, relative to parent schema.' }),
    catalog_name: Type.String({ description: 'Name of parent catalog.' }),
    schema_name: Type.String({
      description: 'Name of parent schema relative to its parent catalog.',
    }),
  },
  { ref: 'CreateStagingTable' },
)

export type CreateStagingTable = Static<typeof CreateStagingTableSchema>

export const ListTablesResponseSchema = Type.Object(
  {
    tables: Type.Optional(
      Type.Array(TableInfoSchema, { description: 'An array of table information objects.' }),
    ),
    next_page_token: Type.Optional(
      Type.String({
        description:
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
      }),
    ),
  },
  { ref: 'ListTablesResponse' },
)

export type ListTablesResponse = Static<typeof ListTablesResponseSchema>

export const SchemaInfoSchema = Type.Object(
  {
    browse_only: Type.Optional(
      Type.Boolean({
        description:
          'True when the response contains only discovery metadata authorized by BROWSE.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of schema, relative to parent catalog.' }),
    ),
    catalog_name: Type.Optional(Type.String({ description: 'Name of parent catalog.' })),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    properties: Type.Optional(SecurablePropertiesMapSchema),
    full_name: Type.Optional(
      Type.String({
        description: 'Full name of schema, in form of __catalog_name__.__schema_name__.',
      }),
    ),
    owner: Type.Optional(Type.String({ description: 'Username of current owner of schema.' })),
    created_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this schema was created, in epoch milliseconds.',
      }),
    ),
    created_by: Type.Optional(Type.String({ description: 'Username of schema creator.' })),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this schema was last modified, in epoch milliseconds.',
      }),
    ),
    updated_by: Type.Optional(
      Type.String({ description: 'Username of user who last modified schema.' }),
    ),
    schema_id: Type.Optional(Type.String({ description: 'Unique identifier for the schema.' })),
    storage_root: Type.Optional(
      Type.String({
        description:
          'Storage root URL for managed storage location of schema. This can be set when creating a\nschema. Example: s3://bucket/ucroot\n',
      }),
    ),
    storage_location: Type.Optional(
      Type.String({
        description:
          'Storage Location URL (full path) for managed storage location of schema. This is an\nautomatically generated unique path under storage_root. If it is absent, managed\nsecurables under this schema will try to use storage_location of the parent catalog\ninstead. Example: s3://bucket/ucroot/__unitystorage/schemas/{schema_id}\n',
      }),
    ),
  },
  { ref: 'SchemaInfo' },
)

export type SchemaInfo = Static<typeof SchemaInfoSchema>

export const CreateSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of schema, relative to parent catalog.' }),
    catalog_name: Type.String({ description: 'Name of parent catalog.' }),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    properties: Type.Optional(SecurablePropertiesMapSchema),
    storage_root: Type.Optional(
      Type.String({
        description:
          'Storage root URL for managed storage location of schema. If not set, managed securables\nunder this schema will try to use the storage_location of the parent catalog instead.\nExample: s3://bucket/ucroot\n',
      }),
    ),
  },
  { ref: 'CreateSchema' },
)

export type CreateSchema = Static<typeof CreateSchemaSchema>

export const UpdateSchemaSchema = Type.Object(
  {
    owner: Type.Optional(
      Type.String({ description: 'Username of the new owner. The user must already exist.' }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    properties: Type.Optional(SecurablePropertiesMapSchema),
    new_name: Type.Optional(Type.String({ description: 'New name for the schema.' })),
  },
  { ref: 'UpdateSchema' },
)

export type UpdateSchema = Static<typeof UpdateSchemaSchema>

export const ListSchemasResponseSchema = Type.Object(
  {
    schemas: Type.Optional(
      Type.Array(SchemaInfoSchema, { description: 'An array of schema information objects.' }),
    ),
    next_page_token: Type.Optional(
      Type.String({
        description:
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
      }),
    ),
  },
  { ref: 'ListSchemasResponse' },
)

export type ListSchemasResponse = Static<typeof ListSchemasResponseSchema>

export const CatalogInfoSchema = Type.Object(
  {
    browse_only: Type.Optional(
      Type.Boolean({
        description:
          'True when the response contains only discovery metadata authorized by BROWSE.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of catalog.' })),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    properties: Type.Optional(SecurablePropertiesMapSchema),
    owner: Type.Optional(Type.String({ description: 'Username of current owner of catalog.' })),
    created_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this catalog was created, in epoch milliseconds.',
      }),
    ),
    created_by: Type.Optional(Type.String({ description: 'Username of catalog creator.' })),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this catalog was last modified, in epoch milliseconds.',
      }),
    ),
    updated_by: Type.Optional(
      Type.String({ description: 'Username of user who last modified catalog.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique identifier for the catalog.' })),
    storage_root: Type.Optional(
      Type.String({
        description:
          'Storage root URL for managed storage location of catalog. This can be set when creating\na catalog. Example: s3://bucket/ucroot\n',
      }),
    ),
    storage_location: Type.Optional(
      Type.String({
        description:
          'Storage Location URL (full path) for managed storage location of catalog. This is an\nautomatically generated unique path under storage_root.\nExample: s3://bucket/ucroot/__unitystorage/catalogs/{catalog_id}\n',
      }),
    ),
  },
  { ref: 'CatalogInfo' },
)

export type CatalogInfo = Static<typeof CatalogInfoSchema>

export const CreateCatalogSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of catalog.' }),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    properties: Type.Optional(SecurablePropertiesMapSchema),
    storage_root: Type.Optional(
      Type.String({
        description:
          'Storage root URL for managed storage location of catalog. Example: s3://bucket/ucroot\n',
      }),
    ),
  },
  { ref: 'CreateCatalog' },
)

export type CreateCatalog = Static<typeof CreateCatalogSchema>

export const UpdateCatalogSchema = Type.Object(
  {
    owner: Type.Optional(
      Type.String({ description: 'Username of the new owner. The user must already exist.' }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    properties: Type.Optional(SecurablePropertiesMapSchema),
    new_name: Type.Optional(Type.String({ description: 'New name for the catalog.' })),
  },
  { ref: 'UpdateCatalog' },
)

export type UpdateCatalog = Static<typeof UpdateCatalogSchema>

export const ListCatalogsResponseSchema = Type.Object(
  {
    catalogs: Type.Optional(
      Type.Array(CatalogInfoSchema, { description: 'An array of catalog information objects.' }),
    ),
    next_page_token: Type.Optional(
      Type.String({
        description:
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
      }),
    ),
  },
  { ref: 'ListCatalogsResponse' },
)

export type ListCatalogsResponse = Static<typeof ListCatalogsResponseSchema>

export const FunctionParameterTypeSchema = Type.Union(
  [Type.Literal('PARAM'), Type.Literal('COLUMN')],
  { ref: 'FunctionParameterType', description: 'The type of function parameter.' },
)

export type FunctionParameterType = Static<typeof FunctionParameterTypeSchema>

export const FunctionParameterModeSchema = Type.Literal('IN', {
  ref: 'FunctionParameterMode',
  description: 'The mode of the function parameter.',
})

export type FunctionParameterMode = Static<typeof FunctionParameterModeSchema>

export const FunctionParameterInfoSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of parameter.' }),
    type_text: Type.String({ description: 'Full data type spec, SQL/catalogString text.' }),
    type_json: Type.String({ description: 'Full data type spec, JSON-serialized.' }),
    type_name: ColumnTypeNameSchema,
    type_precision: Type.Optional(
      Type.Integer({ description: 'Digits of precision; required on Create for DecimalTypes.' }),
    ),
    type_scale: Type.Optional(
      Type.Integer({
        description: 'Digits to right of decimal; Required on Create for DecimalTypes.',
      }),
    ),
    type_interval_type: Type.Optional(Type.String({ description: 'Format of IntervalType.' })),
    position: Type.Integer({ description: 'Ordinal position of column (starting at position 0).' }),
    parameter_mode: Type.Optional(FunctionParameterModeSchema),
    parameter_type: Type.Optional(FunctionParameterTypeSchema),
    parameter_default: Type.Optional(
      Type.String({ description: 'Default value of the parameter.' }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
  },
  { ref: 'FunctionParameterInfo' },
)

export type FunctionParameterInfo = Static<typeof FunctionParameterInfoSchema>

export const FunctionParameterInfosSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Array(FunctionParameterInfoSchema, {
        description:
          "The array of __FunctionParameterInfo__ definitions of the function's parameters.",
      }),
    ),
  },
  { ref: 'FunctionParameterInfos' },
)

export type FunctionParameterInfos = Static<typeof FunctionParameterInfosSchema>

export const CreateFunctionSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of function, relative to parent schema.' }),
    catalog_name: Type.String({ description: 'Name of parent catalog.' }),
    schema_name: Type.String({
      description: 'Name of parent schema relative to its parent catalog.',
    }),
    input_params: FunctionParameterInfosSchema,
    data_type: ColumnTypeNameSchema,
    full_data_type: Type.String({ description: 'Pretty printed function data type.' }),
    return_params: Type.Optional(FunctionParameterInfosSchema),
    routine_body: Type.Union([Type.Literal('SQL'), Type.Literal('EXTERNAL')], {
      description:
        'Function language. When **EXTERNAL** is used, the language of the routine function should be specified in the __external_language__ field, \nand the __return_params__ of the function cannot be used (as **TABLE** return type is not supported),\nand the __sql_data_access__ field must be **NO_SQL**.\n',
    }),
    routine_definition: Type.String({ description: 'Function body.' }),
    routine_dependencies: Type.Optional(DependencyListSchema),
    parameter_style: Type.Literal('S', {
      description: 'Function parameter style. **S** is the value for SQL.',
    }),
    is_deterministic: Type.Boolean({ description: 'Whether the function is deterministic.' }),
    sql_data_access: Type.Union(
      [Type.Literal('CONTAINS_SQL'), Type.Literal('READS_SQL_DATA'), Type.Literal('NO_SQL')],
      { description: 'Function SQL data access.' },
    ),
    is_null_call: Type.Boolean({ description: 'Function null call.' }),
    security_type: Type.Literal('DEFINER', { description: 'Function security type.' }),
    specific_name: Type.String({
      description: 'Specific name of the function; Reserved for future use.',
    }),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    properties: Type.Optional(
      Type.String({
        description: 'JSON-serialized key-value pair map, encoded (escaped) as a string.',
      }),
    ),
    external_language: Type.Optional(
      Type.String({ description: 'External language of the function.' }),
    ),
  },
  { ref: 'CreateFunction' },
)

export type CreateFunction = Static<typeof CreateFunctionSchema>

export const CreateFunctionRequestSchema = Type.Object(
  { function_info: CreateFunctionSchema },
  { ref: 'CreateFunctionRequest' },
)

export type CreateFunctionRequest = Static<typeof CreateFunctionRequestSchema>

export const UpdateFunctionSchema = Type.Object(
  {
    owner: Type.String({
      description:
        'Username of the new owner. Only a metastore admin can transfer a function to another user.',
    }),
  },
  { ref: 'UpdateFunction' },
)

export type UpdateFunction = Static<typeof UpdateFunctionSchema>

export const UpdateTableSchema = Type.Object(
  {
    owner: Type.String({
      description:
        'Username of the new owner. Only a metastore admin can transfer a view to another user.',
    }),
  },
  { ref: 'UpdateTable' },
)

export type UpdateTable = Static<typeof UpdateTableSchema>

export const FunctionInfoSchema = Type.Object(
  {
    browse_only: Type.Optional(
      Type.Boolean({
        description:
          'True when the response contains only discovery metadata authorized by BROWSE.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of function, relative to parent schema.' }),
    ),
    catalog_name: Type.Optional(Type.String({ description: 'Name of parent catalog.' })),
    schema_name: Type.Optional(
      Type.String({ description: 'Name of parent schema relative to its parent catalog.' }),
    ),
    input_params: Type.Optional(FunctionParameterInfosSchema),
    data_type: Type.Optional(ColumnTypeNameSchema),
    full_data_type: Type.Optional(
      Type.String({ description: 'Pretty printed function data type.' }),
    ),
    return_params: Type.Optional(FunctionParameterInfosSchema),
    routine_body: Type.Optional(
      Type.Union([Type.Literal('SQL'), Type.Literal('EXTERNAL')], {
        description:
          'Function language. When **EXTERNAL** is used, the language of the routine function should be specified in the __external_language__ field, \nand the __return_params__ of the function cannot be used (as **TABLE** return type is not supported),\nand the __sql_data_access__ field must be **NO_SQL**.\n',
      }),
    ),
    routine_definition: Type.Optional(Type.String({ description: 'Function body.' })),
    routine_dependencies: Type.Optional(DependencyListSchema),
    parameter_style: Type.Optional(
      Type.Literal('S', { description: 'Function parameter style. **S** is the value for SQL.' }),
    ),
    is_deterministic: Type.Optional(
      Type.Boolean({ description: 'Whether the function is deterministic.' }),
    ),
    sql_data_access: Type.Optional(
      Type.Union(
        [Type.Literal('CONTAINS_SQL'), Type.Literal('READS_SQL_DATA'), Type.Literal('NO_SQL')],
        { description: 'Function SQL data access.' },
      ),
    ),
    is_null_call: Type.Optional(Type.Boolean({ description: 'Function null call.' })),
    security_type: Type.Optional(
      Type.Literal('DEFINER', { description: 'Function security type.' }),
    ),
    specific_name: Type.Optional(
      Type.String({ description: 'Specific name of the function; Reserved for future use.' }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    properties: Type.Optional(
      Type.String({
        description: 'JSON-serialized key-value pair map, encoded (escaped) as a string.',
      }),
    ),
    full_name: Type.Optional(
      Type.String({
        description:
          'Full name of function, in form of __catalog_name__.__schema_name__.__function__name__',
      }),
    ),
    owner: Type.Optional(Type.String({ description: 'Username of current owner of function.' })),
    created_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this function was created, in epoch milliseconds.',
      }),
    ),
    created_by: Type.Optional(Type.String({ description: 'Username of function creator.' })),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this function was last updated, in epoch milliseconds.',
      }),
    ),
    updated_by: Type.Optional(
      Type.String({ description: 'Username of user who last modified function.' }),
    ),
    function_id: Type.Optional(
      Type.String({ description: 'Id of Function, relative to parent schema.' }),
    ),
    external_language: Type.Optional(
      Type.String({ description: 'External language of the function.' }),
    ),
  },
  { ref: 'FunctionInfo' },
)

export type FunctionInfo = Static<typeof FunctionInfoSchema>

export const ListFunctionsResponseSchema = Type.Object(
  {
    functions: Type.Optional(
      Type.Array(FunctionInfoSchema, { description: 'An array of function information objects.' }),
    ),
    next_page_token: Type.Optional(
      Type.String({
        description:
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
      }),
    ),
  },
  { ref: 'ListFunctionsResponse' },
)

export type ListFunctionsResponse = Static<typeof ListFunctionsResponseSchema>

export const ModelVersionOperationSchema = Type.Union(
  [
    Type.Literal('UNKNOWN_MODEL_VERSION_OPERATION'),
    Type.Literal('READ_MODEL_VERSION'),
    Type.Literal('READ_WRITE_MODEL_VERSION'),
  ],
  { ref: 'ModelVersionOperation' },
)

export type ModelVersionOperation = Static<typeof ModelVersionOperationSchema>

export const GenerateTemporaryModelVersionCredentialSchema = Type.Object(
  {
    catalog_name: Type.String({
      description:
        'Catalog name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
    }),
    schema_name: Type.String({
      description:
        'Schema name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
    }),
    model_name: Type.String({
      description:
        'Model name for which temporary credentials are generated. \nCan be obtained from models/{full_name} (get model info) API.\n',
    }),
    version: Type.Integer({
      description: 'Model version for which temporary credentials are generated.\n',
    }),
    operation: ModelVersionOperationSchema,
  },
  {
    ref: 'GenerateTemporaryModelVersionCredential',
    examples: [
      {
        catalog_name: 'catalog_name',
        schema_name: 'schema_name',
        model_name: 'model_name',
        version: 'version',
        operation: null,
      },
    ],
  },
)

export type GenerateTemporaryModelVersionCredential = Static<
  typeof GenerateTemporaryModelVersionCredentialSchema
>

export const TableOperationSchema = Type.Union(
  [Type.Literal('UNKNOWN_TABLE_OPERATION'), Type.Literal('READ'), Type.Literal('READ_WRITE')],
  { ref: 'TableOperation' },
)

export type TableOperation = Static<typeof TableOperationSchema>

export const GenerateTemporaryTableCredentialSchema = Type.Object(
  {
    table_id: Type.String({
      description:
        'Table id for which temporary credentials are generated. \nCan be obtained from tables/{full_name} (get table info) API.\n',
    }),
    operation: TableOperationSchema,
  },
  {
    ref: 'GenerateTemporaryTableCredential',
    examples: [{ table_id: 'table_id', operation: null }],
  },
)

export type GenerateTemporaryTableCredential = Static<typeof GenerateTemporaryTableCredentialSchema>

export const AwsCredentialsSchema = Type.Object(
  {
    access_key_id: Type.Optional(
      Type.String({ description: 'The access key ID that identifies the temporary credentials.' }),
    ),
    secret_access_key: Type.Optional(
      Type.String({
        description: 'The secret access key that can be used to sign AWS API requests.',
      }),
    ),
    session_token: Type.Optional(
      Type.String({
        description: 'The token that users must pass to AWS API to use the temporary credentials.',
      }),
    ),
    s3_endpoint: Type.Optional(
      Type.String({
        description:
          'EXPERIMENTAL. The S3 API endpoint to send requests for the path to, set when the path is on S3-compatible storage. It is the `s3_endpoint` of the storage credential of the external location covering the path. Requests to it always use path-style addressing. Absent for AWS S3. When that credential does not vend keys, this and `s3_region` are the only fields set. A client that does not support this field must not use the credentials, and must not send their requests to AWS S3.',
      }),
    ),
    s3_region: Type.Optional(
      Type.String({
        description:
          "EXPERIMENTAL. The region to sign S3 requests with, set together with `s3_endpoint`. Unity Catalog asks the storage for the bucket's region, and uses `us-east-1` if it does not say.",
      }),
    ),
  },
  { ref: 'AwsCredentials' },
)

export type AwsCredentials = Static<typeof AwsCredentialsSchema>

export const AzureUserDelegationSASSchema = Type.Object(
  { sas_token: Type.Optional(Type.String({ description: 'Azure SAS Token' })) },
  { ref: 'AzureUserDelegationSAS' },
)

export type AzureUserDelegationSAS = Static<typeof AzureUserDelegationSASSchema>

export const GcpOauthTokenSchema = Type.Object(
  { oauth_token: Type.Optional(Type.String({ description: 'Gcp Token' })) },
  { ref: 'GcpOauthToken' },
)

export type GcpOauthToken = Static<typeof GcpOauthTokenSchema>

export const VolumeOperationSchema = Type.Union(
  [
    Type.Literal('UNKNOWN_VOLUME_OPERATION'),
    Type.Literal('READ_VOLUME'),
    Type.Literal('WRITE_VOLUME'),
  ],
  { ref: 'VolumeOperation' },
)

export type VolumeOperation = Static<typeof VolumeOperationSchema>

export const GenerateTemporaryVolumeCredentialSchema = Type.Object(
  {
    volume_id: Type.String({
      description:
        'Volume id for which temporary credentials are generated. \nCan be obtained from volumes/{full_name} (get volume info) API.\n',
    }),
    operation: VolumeOperationSchema,
  },
  { ref: 'GenerateTemporaryVolumeCredential' },
)

export type GenerateTemporaryVolumeCredential = Static<
  typeof GenerateTemporaryVolumeCredentialSchema
>

export const RegisteredModelInfoSchema = Type.Object(
  {
    browse_only: Type.Optional(
      Type.Boolean({
        description:
          'True when the response contains only discovery metadata authorized by BROWSE.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the registered model' })),
    catalog_name: Type.Optional(
      Type.String({
        description: 'The name of the catalog where the schema and the registered model reside',
      }),
    ),
    schema_name: Type.Optional(
      Type.String({ description: 'The name of the schema where the registered model resides' }),
    ),
    storage_location: Type.Optional(
      Type.String({
        description:
          'The storage location on the cloud under which model version data files are stored',
      }),
    ),
    full_name: Type.Optional(
      Type.String({
        description: 'The three-level (fully qualified) name of the registered model',
      }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'The comment attached to the registered model' }),
    ),
    owner: Type.Optional(
      Type.String({ description: 'The identifier of the user who owns the registered model' }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description:
          'Creation timestamp of the registered model in milliseconds since the Unix epoch',
      }),
    ),
    created_by: Type.Optional(
      Type.String({ description: 'The identifier of the user who created the registered model' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description:
          'Last-update timestamp of the registered model in milliseconds since the Unix epoch',
      }),
    ),
    updated_by: Type.Optional(
      Type.String({
        description: 'The identifier of the user who updated the registered model last time',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique identifier for the registered model.' })),
  },
  { ref: 'RegisteredModelInfo' },
)

export type RegisteredModelInfo = Static<typeof RegisteredModelInfoSchema>

export const ModelVersionStatusSchema = Type.Union(
  [
    Type.Literal('MODEL_VERSION_STATUS_UNKNOWN'),
    Type.Literal('PENDING_REGISTRATION'),
    Type.Literal('FAILED_REGISTRATION'),
    Type.Literal('READY'),
  ],
  { ref: 'ModelVersionStatus', description: 'All possible model version statuses.' },
)

export type ModelVersionStatus = Static<typeof ModelVersionStatusSchema>

export const ModelVersionInfoSchema = Type.Object(
  {
    model_name: Type.Optional(
      Type.String({
        description:
          'The name of the parent registered model of the model version, relative to parent schema',
      }),
    ),
    catalog_name: Type.Optional(
      Type.String({ description: 'The name of the catalog containing the model version' }),
    ),
    schema_name: Type.Optional(
      Type.String({
        description:
          'The name of the schema containing the model version, relative to parent catalog',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Integer model version number, used to reference the model version in API requests.',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'URI indicating the location of the source artifacts (files) for the model version',
      }),
    ),
    run_id: Type.Optional(
      Type.String({ description: 'The run id used by the ML package that generated the model.' }),
    ),
    status: Type.Optional(ModelVersionStatusSchema),
    storage_location: Type.Optional(
      Type.String({
        description:
          'The storage location on the cloud under which model version data files are stored',
      }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'The comment attached to the model version' }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this model version was created, in epoch milliseconds.',
      }),
    ),
    created_by: Type.Optional(
      Type.String({ description: 'The identifier of the user who created the model version' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this model version was last modified, in epoch milliseconds.',
      }),
    ),
    updated_by: Type.Optional(
      Type.String({
        description: 'The identifier of the user who updated the model version last time',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique identifier for the model version.' })),
  },
  { ref: 'ModelVersionInfo' },
)

export type ModelVersionInfo = Static<typeof ModelVersionInfoSchema>

export const CreateRegisteredModelSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of model, relative to parent schema.' }),
    catalog_name: Type.String({ description: 'Name of parent catalog.' }),
    schema_name: Type.String({
      description: 'Name of parent schema relative to its parent catalog.',
    }),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
  },
  { ref: 'CreateRegisteredModel' },
)

export type CreateRegisteredModel = Static<typeof CreateRegisteredModelSchema>

export const UpdateRegisteredModelSchema = Type.Object(
  {
    owner: Type.Optional(
      Type.String({
        description:
          'Username of the new owner. Only a metastore admin can transfer a model to another user.',
      }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    new_name: Type.Optional(Type.String({ description: 'New name for the model.' })),
  },
  { ref: 'UpdateRegisteredModel' },
)

export type UpdateRegisteredModel = Static<typeof UpdateRegisteredModelSchema>

export const ListRegisteredModelsResponseSchema = Type.Object(
  {
    registered_models: Type.Optional(
      Type.Array(RegisteredModelInfoSchema, {
        description: 'An array of model information objects.',
      }),
    ),
    next_page_token: Type.Optional(
      Type.String({
        description:
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
      }),
    ),
  },
  { ref: 'ListRegisteredModelsResponse' },
)

export type ListRegisteredModelsResponse = Static<typeof ListRegisteredModelsResponseSchema>

export const CreateModelVersionSchema = Type.Object(
  {
    model_name: Type.String({
      description: 'Name of registered model, relative to parent schema.',
    }),
    catalog_name: Type.String({ description: 'Name of parent catalog.' }),
    schema_name: Type.String({
      description: 'Name of parent schema relative to its parent catalog.',
    }),
    source: Type.String({
      description: 'URI indicating the location of the source model artifacts.',
    }),
    run_id: Type.Optional(
      Type.String({ description: 'The run id used by the ML package that generated the model.' }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
  },
  { ref: 'CreateModelVersion' },
)

export type CreateModelVersion = Static<typeof CreateModelVersionSchema>

export const UpdateModelVersionSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
  },
  { ref: 'UpdateModelVersion' },
)

export type UpdateModelVersion = Static<typeof UpdateModelVersionSchema>

export const ListModelVersionsResponseSchema = Type.Object(
  {
    model_versions: Type.Optional(
      Type.Array(ModelVersionInfoSchema, {
        description: 'An array of model version information objects.',
      }),
    ),
    next_page_token: Type.Optional(
      Type.String({
        description:
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
      }),
    ),
  },
  { ref: 'ListModelVersionsResponse' },
)

export type ListModelVersionsResponse = Static<typeof ListModelVersionsResponseSchema>

export const FinalizeModelVersionSchema = Type.Object(
  {
    full_name: Type.String({ description: 'The full name of the registered model to finalize.' }),
    version: Type.Integer({ description: 'Version number of the version to finalize.' }),
  },
  { ref: 'FinalizeModelVersion' },
)

export type FinalizeModelVersion = Static<typeof FinalizeModelVersionSchema>

export const PathOperationSchema = Type.Union(
  [
    Type.Literal('UNKNOWN_PATH_OPERATION'),
    Type.Literal('PATH_READ'),
    Type.Literal('PATH_READ_WRITE'),
    Type.Literal('PATH_CREATE_TABLE'),
  ],
  { ref: 'PathOperation' },
)

export type PathOperation = Static<typeof PathOperationSchema>

export const GenerateTemporaryPathCredentialSchema = Type.Object(
  {
    url: Type.String({
      description:
        'The URL of the storage path for which temporary credentials need to be generated.',
    }),
    operation: PathOperationSchema,
  },
  { ref: 'GenerateTemporaryPathCredential' },
)

export type GenerateTemporaryPathCredential = Static<typeof GenerateTemporaryPathCredentialSchema>

export const TemporaryCredentialsSchema = Type.Object(
  {
    aws_temp_credentials: Type.Optional(AwsCredentialsSchema),
    azure_user_delegation_sas: Type.Optional(AzureUserDelegationSASSchema),
    gcp_oauth_token: Type.Optional(GcpOauthTokenSchema),
    expiration_time: Type.Optional(
      Type.Integer({
        description:
          'Server time when the credential will expire, in epoch milliseconds.\nThe API client is advised to cache the credential given this expiration time.\nEXPERIMENTAL: for S3-compatible storage without `assume_role`, it is a refetch time an\nhour ahead, not when the keys expire: a vended key pair stays valid until the storage\nrotates or revokes it, and a vend without keys has none to expire. A running client\nneed not fetch again then; the UC Hadoop connector picks up a changed endpoint on its\nfirst table load after this time.\n',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The normalized URL of the storage path the temporary credential was generated for.',
      }),
    ),
  },
  { ref: 'TemporaryCredentials' },
)

export type TemporaryCredentials = Static<typeof TemporaryCredentialsSchema>

export const PrincipalTypeSchema = Type.Union([Type.Literal('USER'), Type.Literal('GROUP')], {
  ref: 'PrincipalType',
  description: 'The type of the principal.',
})

export type PrincipalType = Static<typeof PrincipalTypeSchema>

export const SecurableTypeSchema = Type.Union(
  [
    Type.Literal('metastore'),
    Type.Literal('catalog'),
    Type.Literal('schema'),
    Type.Literal('table'),
    Type.Literal('function'),
    Type.Literal('volume'),
    Type.Literal('registered_model'),
    Type.Literal('external_location'),
    Type.Literal('credential'),
  ],
  { ref: 'SecurableType', description: 'The type of the resource.' },
)

export type SecurableType = Static<typeof SecurableTypeSchema>

export const PrivilegeSchema = Type.Union(
  [
    Type.Literal('CREATE CATALOG'),
    Type.Literal('USE CATALOG'),
    Type.Literal('CREATE SCHEMA'),
    Type.Literal('USE SCHEMA'),
    Type.Literal('CREATE TABLE'),
    Type.Literal('SELECT'),
    Type.Literal('MODIFY'),
    Type.Literal('CREATE FUNCTION'),
    Type.Literal('EXECUTE'),
    Type.Literal('CREATE VOLUME'),
    Type.Literal('READ VOLUME'),
    Type.Literal('CREATE MODEL'),
    Type.Literal('CREATE EXTERNAL LOCATION'),
    Type.Literal('READ FILES'),
    Type.Literal('WRITE FILES'),
    Type.Literal('CREATE EXTERNAL TABLE'),
    Type.Literal('CREATE EXTERNAL VOLUME'),
    Type.Literal('CREATE MANAGED STORAGE'),
    Type.Literal('CREATE STORAGE CREDENTIAL'),
    Type.Literal('BROWSE'),
    Type.Literal('MANAGE'),
    Type.Literal('WRITE VOLUME'),
    Type.Literal('CREATE MODEL VERSION'),
    Type.Literal('READ METADATA'),
  ],
  { ref: 'Privilege', description: 'The privilege to grant.' },
)

export type Privilege = Static<typeof PrivilegeSchema>

export const PermissionsChangeSchema = Type.Object(
  {
    principal: Type.String({ description: 'The principal whose privileges we are changing.' }),
    add: Type.Array(PrivilegeSchema, { description: 'The set of privileges to add.' }),
    remove: Type.Array(PrivilegeSchema, { description: 'The set of privileges to remove.' }),
  },
  { ref: 'PermissionsChange' },
)

export type PermissionsChange = Static<typeof PermissionsChangeSchema>

export const UpdatePermissionsSchema = Type.Object(
  {
    changes: Type.Array(PermissionsChangeSchema, {
      description: 'Array of permissions change objects.',
    }),
  },
  { ref: 'UpdatePermissions' },
)

export type UpdatePermissions = Static<typeof UpdatePermissionsSchema>

export const PrivilegeAssignmentSchema = Type.Object(
  {
    principal: Type.String({ description: 'The principal (user email address or group name).' }),
    privileges: Type.Array(PrivilegeSchema, {
      description: 'The privileges assigned to the principal.',
    }),
  },
  { ref: 'PrivilegeAssignment' },
)

export type PrivilegeAssignment = Static<typeof PrivilegeAssignmentSchema>

export const PermissionsListSchema = Type.Object(
  {
    privilege_assignments: Type.Array(PrivilegeAssignmentSchema, {
      description: 'The privileges assigned to each principal.',
    }),
  },
  { ref: 'PermissionsList' },
)

export type PermissionsList = Static<typeof PermissionsListSchema>

export const GetMetastoreSummaryResponseSchema = Type.Object(
  {
    metastore_id: Type.Optional(
      Type.String({ description: 'Unique identifier of the metastore.' }),
    ),
  },
  { ref: 'GetMetastoreSummaryResponse' },
)

export type GetMetastoreSummaryResponse = Static<typeof GetMetastoreSummaryResponseSchema>

export const AwsIamRoleArnSchema = Type.String({
  ref: 'AwsIamRoleArn',
  description:
    'The Amazon Resource Name (ARN) of the AWS IAM role used to vend temporary credentials.',
})

export type AwsIamRoleArn = Static<typeof AwsIamRoleArnSchema>

export const AwsIamRoleResponseSchema = Type.Object(
  {
    role_arn: AwsIamRoleArnSchema,
    unity_catalog_iam_arn: Type.Optional(
      Type.String({
        description:
          'The Amazon Resource Name (ARN) of the AWS IAM used by the Unity Catalog Server. This is the identity that is going to assume the AWS IAM role.',
      }),
    ),
    external_id: Type.Optional(
      Type.String({
        description: 'The external ID used in role assumption to prevent confused deputy problem.',
      }),
    ),
  },
  { ref: 'AwsIamRoleResponse' },
)

export type AwsIamRoleResponse = Static<typeof AwsIamRoleResponseSchema>

export const S3CompatibleS3EndpointSchema = Type.String({
  ref: 'S3CompatibleS3Endpoint',
  description:
    'EXPERIMENTAL. S3 API endpoint of the S3-compatible storage, for example\n`https://minio.example.com:9000`: an http or https URL with a host, and without user info, a\nquery or a fragment; other values fail with `INVALID_ARGUMENT`. Credential vending returns\nit with the region engines need to reach the storage; requests to it use path-style\naddressing.\n',
})

export type S3CompatibleS3Endpoint = Static<typeof S3CompatibleS3EndpointSchema>

export const S3AssumeRoleSchema = Type.Object(
  {
    sts_endpoint: Type.Optional(
      Type.String({
        description:
          "EXPERIMENTAL. STS endpoint of the storage to call AssumeRole on, for example\n`https://minio.example.com:9000`: an http or https URL with a host, and without user\ninfo, a query or a fragment; other values fail with `INVALID_ARGUMENT`. Absent when not\nset: AssumeRole then goes to the credential's `s3_endpoint`, so a change of\n`s3_endpoint` moves it too.\n",
      }),
    ),
    role_arn: Type.String({ description: 'EXPERIMENTAL. The role to assume.' }),
    sts_region: Type.Optional(
      Type.String({
        description:
          "EXPERIMENTAL. The region to sign the AssumeRole request with, of letters, digits, '.',\n'_' and '-'. If not set, the region of the S3-compatible storage holding the requested\npath is used.\n",
      }),
    ),
  },
  {
    ref: 'S3AssumeRole',
    description:
      "EXPERIMENTAL. AssumeRole on the STS of S3-compatible storage, signed with the credential's\nkey pair; see `S3CompatibleRequest`.\n",
  },
)

export type S3AssumeRole = Static<typeof S3AssumeRoleSchema>

export const S3CompatibleResponseSchema = Type.Object(
  {
    s3_endpoint: S3CompatibleS3EndpointSchema,
    access_key_id: Type.String({ description: 'EXPERIMENTAL. The access key ID.' }),
    assume_role: Type.Optional(S3AssumeRoleSchema),
  },
  {
    ref: 'S3CompatibleResponse',
    description:
      'EXPERIMENTAL. An `s3_compatible` storage credential as returned, without its write-only\n`secret_access_key`; see `S3CompatibleRequest`.\n',
  },
)

export type S3CompatibleResponse = Static<typeof S3CompatibleResponseSchema>

export const CredentialPurposeSchema = Type.Literal('STORAGE', { ref: 'CredentialPurpose' })

export type CredentialPurpose = Static<typeof CredentialPurposeSchema>

export const CredentialInfoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The credential name. The name must be unique within the metastore.',
      }),
    ),
    aws_iam_role: Type.Optional(AwsIamRoleResponseSchema),
    s3_compatible: Type.Optional(S3CompatibleResponseSchema),
    comment: Type.Optional(Type.String({ description: 'Comment associated with the credential.' })),
    owner: Type.Optional(Type.String({ description: 'Username of current owner of credential.' })),
    full_name: Type.Optional(Type.String({ description: 'The full name of the credential.' })),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the credential.' })),
    created_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this Credential was created, in epoch milliseconds.',
      }),
    ),
    created_by: Type.Optional(Type.String({ description: 'Username of credential creator.' })),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this credential was last modified, in epoch milliseconds.',
      }),
    ),
    updated_by: Type.Optional(
      Type.String({ description: 'Username of user who last modified the credential.' }),
    ),
    purpose: Type.Optional(CredentialPurposeSchema),
  },
  { ref: 'CredentialInfo' },
)

export type CredentialInfo = Static<typeof CredentialInfoSchema>

export const AwsIamRoleRequestSchema = Type.Object(
  { role_arn: AwsIamRoleArnSchema },
  { ref: 'AwsIamRoleRequest' },
)

export type AwsIamRoleRequest = Static<typeof AwsIamRoleRequestSchema>

export const S3CompatibleRequestSchema = Type.Object(
  {
    s3_endpoint: S3CompatibleS3EndpointSchema,
    access_key_id: Type.String({ description: 'EXPERIMENTAL. The access key ID.' }),
    secret_access_key: Type.String({
      description: 'EXPERIMENTAL. The secret access key. Write-only; never returned.',
    }),
    assume_role: Type.Optional(S3AssumeRoleSchema),
  },
  {
    ref: 'S3CompatibleRequest',
    description:
      "EXPERIMENTAL. Available only when the server property `server.s3-compatible-storage.enabled`\nis `true`; otherwise a create or update request that sets one, and vending for paths under\none, fail with `INVALID_ARGUMENT`. Access key pair of S3-compatible storage, and the\nstorage's S3 endpoint. With `assume_role`, the key pair signs AssumeRole on the storage's\nSTS, and Unity Catalog vends the resulting short-lived credentials scoped to the requested\npath and privilege. Without `assume_role`, the key pair is the only identity, and the\nserver property `server.s3-compatible-storage.static-key-vending` decides what clients\nreceive:\n * `endpoint-only` (default): the S3 endpoint and region, but no keys. The server uses the\n   key pair for its own storage access; engines bring their own keys. Its\n   `expiration_time`, an hour ahead, tells engines when they may fetch again, to pick up a\n   changed endpoint; one that does not, such as the UC Hadoop connector, picks it up on\n   its first table load after that time.\n * `static-key`: the key pair itself. Its `expiration_time`, an hour ahead, only\n   tells engines when to fetch credentials again, so that they pick up an updated key pair:\n   the key pair stays valid until the storage rotates or revokes it, and changing Unity\n   Catalog permissions does not revoke a key pair already vended. The storage applies the\n   key pair's own permissions rather than the requested path and privilege. The Iceberg REST\n   table config carries no expiration, so Iceberg clients keep the key pair until they\n   load the table again.\nPaths stay `s3://<bucket>/<path>` everywhere: a path reaches the storage of the credential\nof the external location covering it. External locations cannot overlap, so each path has\none storage, and one bucket name can be on several storage systems under different\nlocations. An update replaces the whole object (see `updateCredential`); changing the\nendpoint moves every path under the credential's locations, for example to the storage's new\nhost name.\n",
  },
)

export type S3CompatibleRequest = Static<typeof S3CompatibleRequestSchema>

export const CreateCredentialRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'The credential name. The name must be unique within the metastore.',
    }),
    comment: Type.Optional(Type.String({ description: 'Comment associated with the credential.' })),
    aws_iam_role: Type.Optional(AwsIamRoleRequestSchema),
    s3_compatible: Type.Optional(S3CompatibleRequestSchema),
    purpose: CredentialPurposeSchema,
  },
  { ref: 'CreateCredentialRequest' },
)

export type CreateCredentialRequest = Static<typeof CreateCredentialRequestSchema>

export const UpdateCredentialRequestSchema = Type.Object(
  {
    comment: Type.Optional(Type.String({ description: 'Comment associated with the credential.' })),
    owner: Type.Optional(
      Type.String({ description: 'Username of the new owner. The user must already exist.' }),
    ),
    aws_iam_role: Type.Optional(AwsIamRoleRequestSchema),
    s3_compatible: Type.Optional(S3CompatibleRequestSchema),
    new_name: Type.Optional(Type.String({ description: 'New name for the credential.' })),
  },
  { ref: 'UpdateCredentialRequest' },
)

export type UpdateCredentialRequest = Static<typeof UpdateCredentialRequestSchema>

export const ListCredentialsResponseSchema = Type.Object(
  {
    credentials: Type.Optional(
      Type.Array(CredentialInfoSchema, {
        description: 'An array of credential information objects.',
      }),
    ),
    next_page_token: Type.Optional(
      Type.String({
        description:
          'Opaque token to retrieve the next page of results. Absent if there are no more pages.\n__page_token__ should be set to this value for the next request (for the next page of results).\n',
      }),
    ),
  },
  { ref: 'ListCredentialsResponse' },
)

export type ListCredentialsResponse = Static<typeof ListCredentialsResponseSchema>

export const ExternalLocationInfoSchema = Type.Object(
  {
    browse_only: Type.Optional(
      Type.Boolean({
        description:
          'True when the response contains only discovery metadata authorized by BROWSE.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the external location.' })),
    id: Type.Optional(Type.String({ description: 'Unique identifier for the external location.' })),
    url: Type.Optional(Type.String({ description: 'Path URL of the external location.' })),
    credential_name: Type.Optional(
      Type.String({
        description:
          'Name of the storage credential used with this location. Omitted when the credential no longer exists, for example after it was force-deleted. Updating the external location with a new credential_name repairs it.',
      }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    owner: Type.Optional(Type.String({ description: 'The owner of the external location.' })),
    credential_id: Type.Optional(
      Type.String({ description: "Unique ID of the location's storage credential." }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'Time at which this external location was created, in epoch milliseconds.',
      }),
    ),
    created_by: Type.Optional(
      Type.String({ description: 'Username of external location creator.' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description:
          'Time at which external location this was last modified, in epoch milliseconds.',
      }),
    ),
    updated_by: Type.Optional(
      Type.String({ description: 'Username of user who last modified the external location.' }),
    ),
  },
  { ref: 'ExternalLocationInfo' },
)

export type ExternalLocationInfo = Static<typeof ExternalLocationInfoSchema>

export const CreateExternalLocationSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the external location.' }),
    url: Type.String({ description: 'Path URL of the external location.' }),
    credential_name: Type.String({
      description: 'Name of the storage credential used with this location.',
    }),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
  },
  { ref: 'CreateExternalLocation' },
)

export type CreateExternalLocation = Static<typeof CreateExternalLocationSchema>

export const UpdateExternalLocationSchema = Type.Object(
  {
    url: Type.Optional(Type.String({ description: 'Path URL of the external location.' })),
    credential_name: Type.Optional(
      Type.String({
        description:
          'Name of the storage credential used with this location. Setting it on an external location whose credential was force-deleted repairs the location.',
      }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'User-provided free-form text description.' }),
    ),
    owner: Type.Optional(
      Type.String({ description: 'Username of the new owner. The user must already exist.' }),
    ),
    new_name: Type.Optional(Type.String({ description: 'New name for the external location.' })),
    force: Type.Optional(
      Type.Boolean({
        description: 'Force the url change even if the external location is in use.',
      }),
    ),
  },
  { ref: 'UpdateExternalLocation' },
)

export type UpdateExternalLocation = Static<typeof UpdateExternalLocationSchema>

export const ListExternalLocationsResponseSchema = Type.Object(
  {
    external_locations: Type.Optional(
      Type.Array(ExternalLocationInfoSchema, { description: 'An array of external locations.' }),
    ),
    next_page_token: Type.Optional(
      Type.String({
        description:
          'Opaque token to retrieve the next page of results. Absent if there are no more pages. __page_token__ should be set to this value for the next request (for the next page of results).',
      }),
    ),
  },
  { ref: 'ListExternalLocationsResponse' },
)

export type ListExternalLocationsResponse = Static<typeof ListExternalLocationsResponseSchema>

export const DeltaCommitInfoSchema = Type.Object(
  {
    version: Type.Integer({ description: 'The version of this commit.' }),
    timestamp: Type.Integer({
      description:
        'The timestamp for when the commit was made. This is the in-commit timestamp as produced by the Delta client writing to the table.',
    }),
    file_name: Type.String({ description: 'The filename of the UUID-based commit file.' }),
    file_size: Type.Integer({ description: 'The size of the commit file in bytes.' }),
    file_modification_timestamp: Type.Integer({
      description:
        'The modification time of the commit file. This is the mod time of the file as written to the file system.',
    }),
  },
  { ref: 'DeltaCommitInfo', description: 'Represents a Delta commit version.' },
)

export type DeltaCommitInfo = Static<typeof DeltaCommitInfoSchema>

export const ColumnInfosSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(ColumnInfoSchema, {
        maxItems: 32768,
        description: 'The array of column descriptions.',
      }),
    ),
  },
  { ref: 'ColumnInfos', description: 'The schema of the table.' },
)

export type ColumnInfos = Static<typeof ColumnInfosSchema>

export const DeltaCommitMetadataPropertiesSchema = Type.Object(
  { properties: Type.Optional(SecurablePropertiesMapSchema) },
  {
    ref: 'DeltaCommitMetadataProperties',
    description: 'The properties of the Delta table. Updated by UC if set.',
  },
)

export type DeltaCommitMetadataProperties = Static<typeof DeltaCommitMetadataPropertiesSchema>

export const DeltaMetadataSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The table comment.' })),
    schema: Type.Optional(ColumnInfosSchema),
    properties: Type.Optional(DeltaCommitMetadataPropertiesSchema),
  },
  {
    ref: 'DeltaMetadata',
    description:
      'Represents a Delta metadata action (see https://github.com/delta-io/delta/blob/master/PROTOCOL.md#change-metadata for more information).',
  },
)

export type DeltaMetadata = Static<typeof DeltaMetadataSchema>

export const DeltaUniformIcebergSchema = Type.Object(
  {
    metadata_location: Type.String({
      format: 'uri',
      description:
        'The latest Iceberg metadata location.\nExample: s3://abc/def/metadata/v1.json\n',
    }),
    converted_delta_version: Type.Integer({
      description:
        'The Delta version that was converted to Iceberg to produce the Iceberg metadata location.\nIt should match the Delta version in the commit info.\nExample: 1044\n',
    }),
    converted_delta_timestamp: Type.String({
      description:
        'The timestamp that Delta finished conversion to produce the Iceberg metadata location.\nThe string must represent a valid instant in UTC with ISO 8601 format.\nExample: 2025-01-04T03:13:11.423Z\n',
    }),
    base_converted_delta_version: Type.Optional(
      Type.Integer({
        description:
          'Optional Delta version used to incrementally convert Delta changes to Iceberg changes to\nproduce the latest Iceberg metadata at the metadata_location.\nExample: 1042\n',
      }),
    ),
  },
  {
    ref: 'DeltaUniformIceberg',
    description:
      'Iceberg conversion metadata tracking the Delta-to-Iceberg conversion state.\nIt contains the metadata location pointer, converted Delta version, timestamp, and \noptional base converted Delta version of the corresponding conversion.\n',
  },
)

export type DeltaUniformIceberg = Static<typeof DeltaUniformIcebergSchema>

export const DeltaUniformSchema = Type.Object(
  { iceberg: DeltaUniformIcebergSchema },
  {
    ref: 'DeltaUniform',
    description:
      "Uniform metadata that can be atomically committed alongside a Delta commit.\nUniform enables Delta tables to be read by other table formats (e.g. Iceberg)\nwithout data conversion. When this message is provided in a Commit request,\nUC will atomically update the table's format-specific metadata during the commit.\n",
  },
)

export type DeltaUniform = Static<typeof DeltaUniformSchema>

export const DeltaCommitSchema = Type.Object(
  {
    table_id: Type.String({
      description: 'The ID of the table to commit to. This ID uniquely identifies a table.',
    }),
    table_uri: Type.String({
      description:
        'The URI of the storage location of the table. If the table_id exists but the table_uri is \ndifferent from the one previously registered (e.g., if the client moved the table), the request will fail.\nExample: s3://bucket-name/tables/some-table-id\n',
    }),
    commit_info: Type.Optional(DeltaCommitInfoSchema),
    latest_backfilled_version: Type.Optional(
      Type.Integer({
        description:
          'The highest version of the commits that have been backfilled for this table; meaning UC no longer \nneeds to keep track of commits of versions <= this version.\n',
      }),
    ),
    metadata: Type.Optional(DeltaMetadataSchema),
    uniform: Type.Optional(DeltaUniformSchema),
  },
  {
    ref: 'DeltaCommit',
    description:
      'Request body for committing changes to a specified Delta table. At least one of commit_info and latest_backfilled_version must be present.',
  },
)

export type DeltaCommit = Static<typeof DeltaCommitSchema>

export const DeltaCommitResponseSchema = Type.Object(
  {},
  { ref: 'DeltaCommitResponse', description: 'The response for the Delta commit action' },
)

export type DeltaCommitResponse = Static<typeof DeltaCommitResponseSchema>

export const DeltaGetCommitsSchema = Type.Object(
  {
    table_id: Type.String({
      description:
        'The ID of the table to get the commits for. This ID uniquely identifies a table.',
    }),
    table_uri: Type.String({
      description:
        'The URI of the storage location of the table. If the table_id exists but the table_uri is \ndifferent from the one previously registered (e.g., if the client moved the table), the request will fail.\nExample: s3://bucket-name/tables/some-table-id\n',
    }),
    start_version: Type.Integer({
      description:
        'The start version from which to retrieve commits (inclusive). This along with the\noptional end_version specifies the range of commit versions that this request wants.\n',
    }),
    end_version: Type.Optional(
      Type.Integer({
        description:
          'The end version upto which to retrieve commits (inclusive).\nIf not set, the latest version will be used as the end version. This does not affect the\nlatest_table_version in the response.\nIf num of commits that meet this criteria is larger than a limit set by server config,\nthe response will be limited to the first X commits. Call can send request again with a\nlarger start_version according to the response to get the remaining commits.\n',
      }),
    ),
  },
  { ref: 'DeltaGetCommits' },
)

export type DeltaGetCommits = Static<typeof DeltaGetCommitsSchema>

export const DeltaGetCommitsResponseSchema = Type.Object(
  {
    commits: Type.Array(DeltaCommitInfoSchema, {
      description: 'The list of unbackfilled Delta table commits. Can be in arbitrary order.',
    }),
    latest_table_version: Type.Integer({
      description:
        "Represents the latest version of the table tracked by UC. For a newly created managed table\nwith no commits, this returns 0. Use this field to manage pagination —\nif the returned commits don't cover the range up to latest_table_version or end_version (whichever is smaller),\nit indicates that more unbackfilled commits may be available.\n",
    }),
  },
  { ref: 'DeltaGetCommitsResponse' },
)

export type DeltaGetCommitsResponse = Static<typeof DeltaGetCommitsResponseSchema>

export const IncludeBrowseParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)

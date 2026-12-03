import { t } from 'elysia'

export const LocationSchema = t.String()

export const TimestampSchema = t.Date()

export const StringSchema = t.String()

export const StatementIdSchema = t.String({
  pattern: '^[a-z0-9]{8}(-[a-z0-9]{4}){3}-[a-z0-9]{12}(:\\d+)?$',
})

export const SecretArnSchema = t.String()

export const WorkgroupNameStringSchema = t.String({
  pattern:
    '^(([a-z0-9-]+)|(arn:(aws(-[a-z]+)*):redshift-serverless:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:workgroup/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}))$',
  minLength: 3,
  maxLength: 128,
})

export const BatchExecuteStatementOutputSchema = t.Object({
  ClusterIdentifier: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Database: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DbUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StatementIdSchema, t.Unknown()])),
  SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
  WorkgroupName: t.Optional(t.Intersect([WorkgroupNameStringSchema, t.Unknown()])),
})

export const ClientTokenSchema = t.String({ minLength: 1, maxLength: 64 })

export const StatementStringSchema = t.String()

export const SqlListSchema = t.Array(StatementStringSchema, { minItems: 1, maxItems: 40 })

export const StatementNameStringSchema = t.String({ minLength: 0, maxLength: 500 })

export const BooleanSchema = t.Boolean()

export const BatchExecuteStatementInputSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    ClusterIdentifier: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    Database: t.Intersect([StringSchema, t.Unknown()]),
    DbUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
    Sqls: t.Intersect([SqlListSchema, t.Unknown()]),
    StatementName: t.Optional(t.Intersect([StatementNameStringSchema, t.Unknown()])),
    WithEvent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    WorkgroupName: t.Optional(t.Intersect([WorkgroupNameStringSchema, t.Unknown()])),
  },
  { title: 'BatchExecuteStatementInput' },
)

export const ValidationExceptionSchema = t.Unknown()

export const ActiveStatementsExceededExceptionSchema = t.Unknown()

export const BatchExecuteStatementExceptionSchema = t.Unknown()

export const CancelStatementResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const CancelStatementRequestSchema = t.Object(
  { Id: t.Intersect([StatementIdSchema, t.Unknown()]) },
  { title: 'CancelStatementRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const DatabaseConnectionExceptionSchema = t.Unknown()

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const ParameterNameSchema = t.String({ pattern: '^[0-9a-zA-Z_]+$' })

export const ParameterValueSchema = t.String({ minLength: 1 })

export const SqlParameterSchema = t.Object(
  {
    name: t.Intersect([ParameterNameSchema, t.Unknown()]),
    value: t.Intersect([ParameterValueSchema, t.Unknown()]),
  },
  { description: 'A parameter used in a SQL statement.' },
)

export const SqlParametersListSchema = t.Array(SqlParameterSchema, { minItems: 1 })

export const StatusStringSchema = t.UnionEnum(
  ['SUBMITTED', 'PICKED', 'STARTED', 'FINISHED', 'ABORTED', 'FAILED', 'ALL'],
  { default: undefined },
)

export const StatementStatusStringSchema = t.UnionEnum(
  ['SUBMITTED', 'PICKED', 'STARTED', 'FINISHED', 'ABORTED', 'FAILED'],
  { default: undefined },
)

export const SubStatementDataSchema = t.Object(
  {
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HasResultSet: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Intersect([StatementIdSchema, t.Unknown()]),
    QueryString: t.Optional(t.Intersect([StatementStringSchema, t.Unknown()])),
    RedshiftQueryId: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ResultRows: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ResultSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatementStatusStringSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about an SQL statement.' },
)

export const SubStatementListSchema = t.Array(SubStatementDataSchema)

export const DescribeStatementResponseSchema = t.Object({
  ClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Database: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DbUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Duration: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  HasResultSet: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Id: t.Intersect([StatementIdSchema, t.Unknown()]),
  QueryParameters: t.Optional(t.Intersect([SqlParametersListSchema, t.Unknown()])),
  QueryString: t.Optional(t.Intersect([StatementStringSchema, t.Unknown()])),
  RedshiftPid: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  RedshiftQueryId: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  ResultRows: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  ResultSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusStringSchema, t.Unknown()])),
  SubStatements: t.Optional(t.Intersect([SubStatementListSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  WorkgroupName: t.Optional(t.Intersect([WorkgroupNameStringSchema, t.Unknown()])),
})

export const DescribeStatementRequestSchema = t.Object(
  { Id: t.Intersect([StatementIdSchema, t.Unknown()]) },
  { title: 'DescribeStatementRequest' },
)

export const BoolSchema = t.Boolean()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ColumnMetadataSchema = t.Object(
  {
    columnDefault: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isCaseSensitive: t.Optional(t.Intersect([BoolSchema, t.Unknown()])),
    isCurrency: t.Optional(t.Intersect([BoolSchema, t.Unknown()])),
    isSigned: t.Optional(t.Intersect([BoolSchema, t.Unknown()])),
    label: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    length: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    nullable: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    precision: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    scale: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    schemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tableName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    typeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The properties (metadata) of a column. ' },
)

export const ColumnListSchema = t.Array(ColumnMetadataSchema)

export const DescribeTableResponseSchema = t.Object({
  ColumnList: t.Optional(t.Intersect([ColumnListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  TableName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PageSizeSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const DescribeTableRequestSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    ConnectedDatabase: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Database: t.Intersect([StringSchema, t.Unknown()]),
    DbUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Schema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
    Table: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WorkgroupName: t.Optional(t.Intersect([WorkgroupNameStringSchema, t.Unknown()])),
  },
  { title: 'DescribeTableRequest' },
)

export const ExecuteStatementOutputSchema = t.Object({
  ClusterIdentifier: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Database: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DbUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StatementIdSchema, t.Unknown()])),
  SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
  WorkgroupName: t.Optional(t.Intersect([WorkgroupNameStringSchema, t.Unknown()])),
})

export const ExecuteStatementInputSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    ClusterIdentifier: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    Database: t.Intersect([StringSchema, t.Unknown()]),
    DbUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([SqlParametersListSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
    Sql: t.Intersect([StatementStringSchema, t.Unknown()]),
    StatementName: t.Optional(t.Intersect([StatementNameStringSchema, t.Unknown()])),
    WithEvent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    WorkgroupName: t.Optional(t.Intersect([WorkgroupNameStringSchema, t.Unknown()])),
  },
  { title: 'ExecuteStatementInput' },
)

export const ExecuteStatementExceptionSchema = t.Unknown()

export const ColumnMetadataListSchema = t.Array(ColumnMetadataSchema)

export const BlobSchema = t.String()

export const BoxedBooleanSchema = t.Boolean()

export const BoxedDoubleSchema = t.Number({ format: 'double' })

export const BoxedLongSchema = t.Integer({ maximum: 9007199254740991 })

export const FieldSchema = t.Object(
  {
    blobValue: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
    booleanValue: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    doubleValue: t.Optional(t.Intersect([BoxedDoubleSchema, t.Unknown()])),
    isNull: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    longValue: t.Optional(t.Intersect([BoxedLongSchema, t.Unknown()])),
    stringValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A data value in a column. ' },
)

export const FieldListSchema = t.Array(FieldSchema)

export const SqlRecordsSchema = t.Array(FieldListSchema)

export const GetStatementResultResponseSchema = t.Object({
  ColumnMetadata: t.Optional(t.Intersect([ColumnMetadataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Records: t.Intersect([SqlRecordsSchema, t.Unknown()]),
  TotalNumRows: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
})

export const GetStatementResultRequestSchema = t.Object(
  {
    Id: t.Intersect([StatementIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetStatementResultRequest' },
)

export const DatabaseListSchema = t.Array(StringSchema)

export const ListDatabasesResponseSchema = t.Object({
  Databases: t.Optional(t.Intersect([DatabaseListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListDatabasesRequestSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    Database: t.Intersect([StringSchema, t.Unknown()]),
    DbUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
    WorkgroupName: t.Optional(t.Intersect([WorkgroupNameStringSchema, t.Unknown()])),
  },
  { title: 'ListDatabasesRequest' },
)

export const SchemaListSchema = t.Array(StringSchema)

export const ListSchemasResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Schemas: t.Optional(t.Intersect([SchemaListSchema, t.Unknown()])),
})

export const ListSchemasRequestSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    ConnectedDatabase: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Database: t.Intersect([StringSchema, t.Unknown()]),
    DbUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SchemaPattern: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
    WorkgroupName: t.Optional(t.Intersect([WorkgroupNameStringSchema, t.Unknown()])),
  },
  { title: 'ListSchemasRequest' },
)

export const StatementStringListSchema = t.Array(StatementStringSchema)

export const StatementDataSchema = t.Object(
  {
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Id: t.Intersect([StatementIdSchema, t.Unknown()]),
    IsBatchStatement: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    QueryParameters: t.Optional(t.Intersect([SqlParametersListSchema, t.Unknown()])),
    QueryString: t.Optional(t.Intersect([StatementStringSchema, t.Unknown()])),
    QueryStrings: t.Optional(t.Intersect([StatementStringListSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
    StatementName: t.Optional(t.Intersect([StatementNameStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusStringSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The SQL statement to run.' },
)

export const StatementListSchema = t.Array(StatementDataSchema)

export const ListStatementsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Statements: t.Intersect([StatementListSchema, t.Unknown()]),
})

export const ListStatementsLimitSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ListStatementsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListStatementsLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RoleLevel: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StatementName: t.Optional(t.Intersect([StatementNameStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusStringSchema, t.Unknown()])),
  },
  { title: 'ListStatementsRequest' },
)

export const TableMemberSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    schema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The properties of a table. ' },
)

export const TableListSchema = t.Array(TableMemberSchema)

export const ListTablesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tables: t.Optional(t.Intersect([TableListSchema, t.Unknown()])),
})

export const ListTablesRequestSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    ConnectedDatabase: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Database: t.Intersect([StringSchema, t.Unknown()]),
    DbUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SchemaPattern: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
    TablePattern: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WorkgroupName: t.Optional(t.Intersect([WorkgroupNameStringSchema, t.Unknown()])),
  },
  { title: 'ListTablesRequest' },
)

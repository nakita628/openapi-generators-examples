import { t } from 'elysia'

export const BoxedBooleanSchema = t.Boolean()

export const BoxedLongSchema = t.Integer({ maximum: 9007199254740991 })

export const BoxedDoubleSchema = t.Number({ format: 'double' })

export const StringSchema = t.String()

export const BlobSchema = t.String()

export const BooleanArraySchema = t.Array(BoxedBooleanSchema, {
  description:
    '<p>An array of Boolean values.</p> <note> <p>Some array entries can be null.</p> </note>',
})

export const LongArraySchema = t.Array(BoxedLongSchema, {
  description: '<p>An array of integers.</p> <note> <p>Some array entries can be null.</p> </note>',
})

export const DoubleArraySchema = t.Array(BoxedDoubleSchema, {
  description:
    '<p>An array of floating-point numbers.</p> <note> <p>Some array entries can be null.</p> </note>',
})

export const StringArraySchema = t.Array(StringSchema, {
  description: '<p>An array of strings.</p> <note> <p>Some array entries can be null.</p> </note>',
})

export const ArrayOfArraySchema = t.Recursive((Self) =>
  t.Array(
    t.Object(
      {
        booleanValues: t.Optional(t.Intersect([BooleanArraySchema, t.Unknown()])),
        longValues: t.Optional(t.Intersect([LongArraySchema, t.Unknown()])),
        doubleValues: t.Optional(t.Intersect([DoubleArraySchema, t.Unknown()])),
        stringValues: t.Optional(t.Intersect([StringArraySchema, t.Unknown()])),
        arrayValues: t.Optional(t.Intersect([Self, t.Unknown()])),
      },
      { description: 'Contains an array.' },
    ),
    {
      description:
        '<p>An array of arrays.</p> <note> <p>Some array entries can be null.</p> </note>',
    },
  ),
)

export const ArrayValueSchema = t.Object(
  {
    booleanValues: t.Optional(t.Intersect([BooleanArraySchema, t.Unknown()])),
    longValues: t.Optional(t.Intersect([LongArraySchema, t.Unknown()])),
    doubleValues: t.Optional(t.Intersect([DoubleArraySchema, t.Unknown()])),
    stringValues: t.Optional(t.Intersect([StringArraySchema, t.Unknown()])),
    arrayValues: t.Optional(t.Intersect([ArrayOfArraySchema, t.Unknown()])),
  },
  { description: 'Contains an array.' },
)

export const FieldSchema = t.Object(
  {
    isNull: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    booleanValue: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    longValue: t.Optional(t.Intersect([BoxedLongSchema, t.Unknown()])),
    doubleValue: t.Optional(t.Intersect([BoxedDoubleSchema, t.Unknown()])),
    stringValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    blobValue: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
    arrayValue: t.Optional(t.Intersect([ArrayValueSchema, t.Unknown()])),
  },
  { description: 'Contains a value.' },
)

export const FieldListSchema = t.Array(FieldSchema)

export const UpdateResultSchema = t.Object(
  { generatedFields: t.Optional(t.Intersect([FieldListSchema, t.Unknown()])) },
  { description: 'The response elements represent the results of an update.' },
)

export const UpdateResultsSchema = t.Array(UpdateResultSchema)

export const BatchExecuteStatementResponseSchema = t.Object(
  { updateResults: t.Optional(t.Intersect([UpdateResultsSchema, t.Unknown()])) },
  {
    description:
      'The response elements represent the output of a SQL statement over an array of data.',
  },
)

export const ParameterNameSchema = t.String()

export const TypeHintSchema = t.UnionEnum(
  ['JSON', 'UUID', 'TIMESTAMP', 'DATE', 'TIME', 'DECIMAL'],
  { default: undefined },
)

export const SqlParameterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([FieldSchema, t.Unknown()])),
    typeHint: t.Optional(t.Intersect([TypeHintSchema, t.Unknown()])),
  },
  { description: 'A parameter used in a SQL statement.' },
)

export const SqlParametersListSchema = t.Array(SqlParameterSchema)

export const AccessDeniedExceptionSchema = t.Unknown()

export const BadRequestExceptionSchema = t.Unknown()

export const StatementTimeoutExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const ServiceUnavailableErrorSchema = t.Unknown()

export const IdSchema = t.String({ minLength: 0, maxLength: 192 })

export const BeginTransactionResponseSchema = t.Object(
  { transactionId: t.Optional(t.Intersect([IdSchema, t.Unknown()])) },
  {
    description:
      'The response elements represent the output of a request to start a SQL transaction.',
  },
)

export const TransactionStatusSchema = t.String({ minLength: 0, maxLength: 128 })

export const CommitTransactionResponseSchema = t.Object(
  { transactionStatus: t.Optional(t.Intersect([TransactionStatusSchema, t.Unknown()])) },
  { description: 'The response elements represent the output of a commit transaction request.' },
)

export const NotFoundExceptionSchema = t.Unknown()

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const BooleanSchema = t.Boolean()

export const ColumnMetadataSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    typeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    label: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    schemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tableName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isAutoIncrement: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isSigned: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isCurrency: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isCaseSensitive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    nullable: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    precision: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    scale: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    arrayBaseColumnType: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Contains the metadata for a column.' },
)

export const MetadataSchema = t.Array(ColumnMetadataSchema)

export const ResultSetMetadataSchema = t.Object(
  {
    columnCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    columnMetadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
  },
  { description: 'The metadata of the result set returned by a SQL statement.' },
)

export const BoxedIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const BoxedFloatSchema = t.Number({ format: 'float' })

const StructValueModule = t.Module({
  StructValue: t.Object(
    { attributes: t.Optional(t.Intersect([t.Ref('ArrayValueList'), t.Unknown()])) },
    {
      description:
        '<p>A structure value returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
    },
  ),
  ArrayValueList: t.Array(t.Ref('Value')),
  Value: t.Object(
    {
      isNull: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
      bitValue: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
      bigIntValue: t.Optional(t.Intersect([BoxedLongSchema, t.Unknown()])),
      intValue: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
      doubleValue: t.Optional(t.Intersect([BoxedDoubleSchema, t.Unknown()])),
      realValue: t.Optional(t.Intersect([BoxedFloatSchema, t.Unknown()])),
      stringValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      blobValue: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
      arrayValues: t.Optional(t.Intersect([t.Ref('ArrayValueList'), t.Unknown()])),
      structValue: t.Optional(t.Intersect([t.Ref('StructValue'), t.Unknown()])),
    },
    {
      description:
        '<p>Contains the value of a column.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
    },
  ),
})

export const StructValueSchema = StructValueModule.Import('StructValue')

export const ArrayValueListSchema = StructValueModule.Import('ArrayValueList')

export const ValueSchema = StructValueModule.Import('Value')

export const RowSchema = t.Array(ValueSchema)

export const RecordSchema = t.Object(
  { values: t.Optional(t.Intersect([RowSchema, t.Unknown()])) },
  {
    description:
      '<p>A record returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
  },
)

export const RecordsSchema = t.Array(RecordSchema)

export const ResultFrameSchema = t.Object(
  {
    resultSetMetadata: t.Optional(t.Intersect([ResultSetMetadataSchema, t.Unknown()])),
    records: t.Optional(t.Intersect([RecordsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The result set returned by a SQL statement.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
  },
)

export const RecordsUpdatedSchema = t.Integer({ maximum: 9007199254740991 })

export const SqlStatementResultSchema = t.Object(
  {
    resultFrame: t.Optional(t.Intersect([ResultFrameSchema, t.Unknown()])),
    numberOfRecordsUpdated: t.Optional(t.Intersect([RecordsUpdatedSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The result of a SQL statement.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
  },
)

export const SqlStatementResultsSchema = t.Array(SqlStatementResultSchema)

export const ExecuteSqlResponseSchema = t.Object(
  { sqlStatementResults: t.Optional(t.Intersect([SqlStatementResultsSchema, t.Unknown()])) },
  {
    description:
      'The response elements represent the output of a request to run one or more SQL statements.',
  },
)

export const SqlRecordsSchema = t.Array(FieldListSchema)

export const FormattedSqlRecordsSchema = t.String()

export const ExecuteStatementResponseSchema = t.Object(
  {
    records: t.Optional(t.Intersect([SqlRecordsSchema, t.Unknown()])),
    columnMetadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    numberOfRecordsUpdated: t.Optional(t.Intersect([RecordsUpdatedSchema, t.Unknown()])),
    generatedFields: t.Optional(t.Intersect([FieldListSchema, t.Unknown()])),
    formattedRecords: t.Optional(t.Intersect([FormattedSqlRecordsSchema, t.Unknown()])),
  },
  {
    description:
      'The response elements represent the output of a request to run a SQL statement against a database.',
  },
)

export const DecimalReturnTypeSchema = t.UnionEnum(['STRING', 'DOUBLE_OR_LONG'], {
  default: undefined,
})

export const LongReturnTypeSchema = t.UnionEnum(['STRING', 'LONG'], { default: undefined })

export const RollbackTransactionResponseSchema = t.Object(
  { transactionStatus: t.Optional(t.Intersect([TransactionStatusSchema, t.Unknown()])) },
  {
    description:
      'The response elements represent the output of a request to perform a rollback of a transaction.',
  },
)

export const ArnSchema = t.String({ minLength: 11, maxLength: 100 })

export const SqlStatementSchema = t.String({ minLength: 0, maxLength: 65536 })

export const DbNameSchema = t.String({ minLength: 0, maxLength: 64 })

export const SqlParameterSetsSchema = t.Array(SqlParametersListSchema)

export const BatchExecuteStatementRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    secretArn: t.Intersect([ArnSchema, t.Unknown()]),
    sql: t.Intersect([SqlStatementSchema, t.Unknown()]),
    database: t.Optional(t.Intersect([DbNameSchema, t.Unknown()])),
    schema: t.Optional(t.Intersect([DbNameSchema, t.Unknown()])),
    parameterSets: t.Optional(t.Intersect([SqlParameterSetsSchema, t.Unknown()])),
    transactionId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  {
    title: 'BatchExecuteStatementRequest',
    description:
      'The request parameters represent the input of a SQL statement over an array of data.',
  },
)

export const BeginTransactionRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    secretArn: t.Intersect([ArnSchema, t.Unknown()]),
    database: t.Optional(t.Intersect([DbNameSchema, t.Unknown()])),
    schema: t.Optional(t.Intersect([DbNameSchema, t.Unknown()])),
  },
  {
    title: 'BeginTransactionRequest',
    description:
      'The request parameters represent the input of a request to start a SQL transaction.',
  },
)

export const CommitTransactionRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    secretArn: t.Intersect([ArnSchema, t.Unknown()]),
    transactionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  {
    title: 'CommitTransactionRequest',
    description: 'The request parameters represent the input of a commit transaction request.',
  },
)

export const ExecuteSqlRequestSchema = t.Object(
  {
    dbClusterOrInstanceArn: t.Intersect([ArnSchema, t.Unknown()]),
    awsSecretStoreArn: t.Intersect([ArnSchema, t.Unknown()]),
    sqlStatements: t.Intersect([SqlStatementSchema, t.Unknown()]),
    database: t.Optional(t.Intersect([DbNameSchema, t.Unknown()])),
    schema: t.Optional(t.Intersect([DbNameSchema, t.Unknown()])),
  },
  {
    title: 'ExecuteSqlRequest',
    description:
      'The request parameters represent the input of a request to run one or more SQL statements.',
  },
)

export const ResultSetOptionsSchema = t.Object(
  {
    decimalReturnType: t.Optional(t.Intersect([DecimalReturnTypeSchema, t.Unknown()])),
    longReturnType: t.Optional(t.Intersect([LongReturnTypeSchema, t.Unknown()])),
  },
  { description: 'Options that control how the result set is returned.' },
)

export const RecordsFormatTypeSchema = t.UnionEnum(['NONE', 'JSON'], { default: undefined })

export const ExecuteStatementRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    secretArn: t.Intersect([ArnSchema, t.Unknown()]),
    sql: t.Intersect([SqlStatementSchema, t.Unknown()]),
    database: t.Optional(t.Intersect([DbNameSchema, t.Unknown()])),
    schema: t.Optional(t.Intersect([DbNameSchema, t.Unknown()])),
    parameters: t.Optional(t.Intersect([SqlParametersListSchema, t.Unknown()])),
    transactionId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    includeResultMetadata: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    continueAfterTimeout: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    resultSetOptions: t.Optional(t.Intersect([ResultSetOptionsSchema, t.Unknown()])),
    formatRecordsAs: t.Optional(t.Intersect([RecordsFormatTypeSchema, t.Unknown()])),
  },
  {
    title: 'ExecuteStatementRequest',
    description:
      'The request parameters represent the input of a request to run a SQL statement against a database.',
  },
)

export const RollbackTransactionRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    secretArn: t.Intersect([ArnSchema, t.Unknown()]),
    transactionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  {
    title: 'RollbackTransactionRequest',
    description:
      'The request parameters represent the input of a request to perform a rollback of a transaction.',
  },
)

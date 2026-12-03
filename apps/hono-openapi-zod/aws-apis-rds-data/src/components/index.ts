import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const BoxedBooleanSchema = z.boolean().meta({ ref: 'BoxedBoolean' })

export type BoxedBoolean = z.infer<typeof BoxedBooleanSchema>

export const BoxedLongSchema = z.int().meta({ ref: 'BoxedLong' })

export type BoxedLong = z.infer<typeof BoxedLongSchema>

export const BoxedDoubleSchema = z.number().meta({ ref: 'BoxedDouble' })

export type BoxedDouble = z.infer<typeof BoxedDoubleSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const BlobSchema = z.string().meta({ ref: 'Blob' })

export type Blob = z.infer<typeof BlobSchema>

export const BooleanArraySchema = z
  .array(BoxedBooleanSchema)
  .meta({
    description:
      '<p>An array of Boolean values.</p> <note> <p>Some array entries can be null.</p> </note>',
  })
  .meta({ ref: 'BooleanArray' })

export type BooleanArray = z.infer<typeof BooleanArraySchema>

export const LongArraySchema = z
  .array(BoxedLongSchema)
  .meta({
    description:
      '<p>An array of integers.</p> <note> <p>Some array entries can be null.</p> </note>',
  })
  .meta({ ref: 'LongArray' })

export type LongArray = z.infer<typeof LongArraySchema>

export const DoubleArraySchema = z
  .array(BoxedDoubleSchema)
  .meta({
    description:
      '<p>An array of floating-point numbers.</p> <note> <p>Some array entries can be null.</p> </note>',
  })
  .meta({ ref: 'DoubleArray' })

export type DoubleArray = z.infer<typeof DoubleArraySchema>

export const StringArraySchema = z
  .array(StringSchema)
  .meta({
    description:
      '<p>An array of strings.</p> <note> <p>Some array entries can be null.</p> </note>',
  })
  .meta({ ref: 'StringArray' })

export type StringArray = z.infer<typeof StringArraySchema>

type ArrayValueType = {
  booleanValues?: z.infer<typeof BooleanArraySchema> & { [key: string]: unknown }
  longValues?: z.infer<typeof LongArraySchema> & { [key: string]: unknown }
  doubleValues?: z.infer<typeof DoubleArraySchema> & { [key: string]: unknown }
  stringValues?: z.infer<typeof StringArraySchema> & { [key: string]: unknown }
  arrayValues?: z.infer<typeof ArrayOfArraySchema> & { [key: string]: unknown }
}

export const ArrayValueSchema: z.ZodType<ArrayValueType> = z
  .object({
    booleanValues: z
      .intersection(
        BooleanArraySchema,
        z.any().meta({ description: 'An array of Boolean values.' }),
      )
      .exactOptional(),
    longValues: z
      .intersection(LongArraySchema, z.any().meta({ description: 'An array of integers.' }))
      .exactOptional(),
    doubleValues: z
      .intersection(
        DoubleArraySchema,
        z.any().meta({ description: 'An array of floating-point numbers.' }),
      )
      .exactOptional(),
    stringValues: z
      .intersection(StringArraySchema, z.any().meta({ description: 'An array of strings.' }))
      .exactOptional(),
    arrayValues: z
      .intersection(
        z.lazy(() => ArrayOfArraySchema),
        z.any().meta({ description: 'An array of arrays.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains an array.' })
  .meta({ ref: 'ArrayValue' })

export type ArrayValue = z.infer<typeof ArrayValueSchema>

type ArrayOfArrayType = z.infer<typeof ArrayValueSchema>[]

export const ArrayOfArraySchema: z.ZodType<ArrayOfArrayType> = z
  .array(z.lazy(() => ArrayValueSchema))
  .meta({
    description: '<p>An array of arrays.</p> <note> <p>Some array entries can be null.</p> </note>',
  })
  .meta({ ref: 'ArrayOfArray' })

export type ArrayOfArray = z.infer<typeof ArrayOfArraySchema>

export const FieldSchema = z
  .object({
    isNull: z
      .intersection(BoxedBooleanSchema, z.any().meta({ description: 'A NULL value.' }))
      .exactOptional(),
    booleanValue: z
      .intersection(
        BoxedBooleanSchema,
        z.any().meta({ description: 'A value of Boolean data type.' }),
      )
      .exactOptional(),
    longValue: z
      .intersection(BoxedLongSchema, z.any().meta({ description: 'A value of long data type.' }))
      .exactOptional(),
    doubleValue: z
      .intersection(
        BoxedDoubleSchema,
        z.any().meta({ description: 'A value of double data type.' }),
      )
      .exactOptional(),
    stringValue: z
      .intersection(StringSchema, z.any().meta({ description: 'A value of string data type.' }))
      .exactOptional(),
    blobValue: z
      .intersection(BlobSchema, z.any().meta({ description: 'A value of BLOB data type.' }))
      .exactOptional(),
    arrayValue: z
      .intersection(ArrayValueSchema, z.any().meta({ description: 'An array of values.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains a value.' })
  .meta({ ref: 'Field' })

export type Field = z.infer<typeof FieldSchema>

export const FieldListSchema = z.array(FieldSchema).meta({ ref: 'FieldList' })

export type FieldList = z.infer<typeof FieldListSchema>

export const UpdateResultSchema = z
  .object({
    generatedFields: z
      .intersection(
        FieldListSchema,
        z.any().meta({ description: 'Values for fields generated during the request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response elements represent the results of an update.' })
  .meta({ ref: 'UpdateResult' })

export type UpdateResult = z.infer<typeof UpdateResultSchema>

export const UpdateResultsSchema = z.array(UpdateResultSchema).meta({ ref: 'UpdateResults' })

export type UpdateResults = z.infer<typeof UpdateResultsSchema>

export const BatchExecuteStatementResponseSchema = z
  .object({
    updateResults: z
      .intersection(
        UpdateResultsSchema,
        z.any().meta({ description: 'The execution results of each batch entry.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The response elements represent the output of a SQL statement over an array of data.',
  })
  .meta({ ref: 'BatchExecuteStatementResponse' })

export type BatchExecuteStatementResponse = z.infer<typeof BatchExecuteStatementResponseSchema>

export const ParameterNameSchema = z.string().meta({ ref: 'ParameterName' })

export type ParameterName = z.infer<typeof ParameterNameSchema>

export const TypeHintSchema = z
  .enum(['JSON', 'UUID', 'TIMESTAMP', 'DATE', 'TIME', 'DECIMAL'])
  .meta({ ref: 'TypeHint' })

export type TypeHint = z.infer<typeof TypeHintSchema>

export const SqlParameterSchema = z
  .object({
    name: z
      .intersection(
        ParameterNameSchema,
        z.any().meta({ description: 'The name of the parameter.' }),
      )
      .exactOptional(),
    value: z
      .intersection(FieldSchema, z.any().meta({ description: 'The value of the parameter.' }))
      .exactOptional(),
    typeHint: z
      .intersection(
        TypeHintSchema,
        z
          .any()
          .meta({
            description:
              '<p>A hint that specifies the correct object type for data type mapping. Possible values are as follows:</p> <ul> <li> <p> <code>DATE</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>DATE</code> type to the database. The accepted format is <code>YYYY-MM-DD</code>.</p> </li> <li> <p> <code>DECIMAL</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>DECIMAL</code> type to the database.</p> </li> <li> <p> <code>JSON</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>JSON</code> type to the database.</p> </li> <li> <p> <code>TIME</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>TIME</code> type to the database. The accepted format is <code>HH:MM:SS[.FFF]</code>.</p> </li> <li> <p> <code>TIMESTAMP</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>TIMESTAMP</code> type to the database. The accepted format is <code>YYYY-MM-DD HH:MM:SS[.FFF]</code>.</p> </li> <li> <p> <code>UUID</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>UUID</code> type to the database. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A parameter used in a SQL statement.' })
  .meta({ ref: 'SqlParameter' })

export type SqlParameter = z.infer<typeof SqlParameterSchema>

export const SqlParametersListSchema = z
  .array(SqlParameterSchema)
  .meta({ ref: 'SqlParametersList' })

export type SqlParametersList = z.infer<typeof SqlParametersListSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const BadRequestExceptionSchema = z.any().meta({ ref: 'BadRequestException' })

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const StatementTimeoutExceptionSchema = z.any().meta({ ref: 'StatementTimeoutException' })

export type StatementTimeoutException = z.infer<typeof StatementTimeoutExceptionSchema>

export const InternalServerErrorExceptionSchema = z
  .any()
  .meta({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = z.any().meta({ ref: 'ForbiddenException' })

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const ServiceUnavailableErrorSchema = z.any().meta({ ref: 'ServiceUnavailableError' })

export type ServiceUnavailableError = z.infer<typeof ServiceUnavailableErrorSchema>

export const IdSchema = z.string().min(0).max(192).meta({ ref: 'Id' })

export type Id = z.infer<typeof IdSchema>

export const BeginTransactionResponseSchema = z
  .object({
    transactionId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The transaction ID of the transaction started by the call.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The response elements represent the output of a request to start a SQL transaction.',
  })
  .meta({ ref: 'BeginTransactionResponse' })

export type BeginTransactionResponse = z.infer<typeof BeginTransactionResponseSchema>

export const TransactionStatusSchema = z.string().min(0).max(128).meta({ ref: 'TransactionStatus' })

export type TransactionStatus = z.infer<typeof TransactionStatusSchema>

export const CommitTransactionResponseSchema = z
  .object({
    transactionStatus: z
      .intersection(
        TransactionStatusSchema,
        z.any().meta({ description: 'The status of the commit operation.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response elements represent the output of a commit transaction request.',
  })
  .meta({ ref: 'CommitTransactionResponse' })

export type CommitTransactionResponse = z.infer<typeof CommitTransactionResponseSchema>

export const NotFoundExceptionSchema = z.any().meta({ ref: 'NotFoundException' })

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const LongSchema = z.int().meta({ ref: 'Long' })

export type Long = z.infer<typeof LongSchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const ColumnMetadataSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the column.' }))
      .exactOptional(),
    type: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The type of the column.' }))
      .exactOptional(),
    typeName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The database-specific data type of the column.' }),
      )
      .exactOptional(),
    label: z
      .intersection(StringSchema, z.any().meta({ description: 'The label for the column.' }))
      .exactOptional(),
    schemaName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the schema that owns the table that includes the column.',
          }),
      )
      .exactOptional(),
    tableName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the table that includes the column.' }),
      )
      .exactOptional(),
    isAutoIncrement: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A value that indicates whether the column increments automatically.',
          }),
      )
      .exactOptional(),
    isSigned: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'A value that indicates whether an integer column is signed.' }),
      )
      .exactOptional(),
    isCurrency: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A value that indicates whether the column contains currency values.',
          }),
      )
      .exactOptional(),
    isCaseSensitive: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'A value that indicates whether the column is case-sensitive.' }),
      )
      .exactOptional(),
    nullable: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'A value that indicates whether the column is nullable.' }),
      )
      .exactOptional(),
    precision: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The precision value of a decimal number column.' }),
      )
      .exactOptional(),
    scale: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The scale value of a decimal number column.' }),
      )
      .exactOptional(),
    arrayBaseColumnType: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The type of the column.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the metadata for a column.' })
  .meta({ ref: 'ColumnMetadata' })

export type ColumnMetadata = z.infer<typeof ColumnMetadataSchema>

export const MetadataSchema = z.array(ColumnMetadataSchema).meta({ ref: 'Metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const ResultSetMetadataSchema = z
  .object({
    columnCount: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of columns in the result set.' }),
      )
      .exactOptional(),
    columnMetadata: z
      .intersection(
        MetadataSchema,
        z.any().meta({ description: 'The metadata of the columns in the result set.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The metadata of the result set returned by a SQL statement.' })
  .meta({ ref: 'ResultSetMetadata' })

export type ResultSetMetadata = z.infer<typeof ResultSetMetadataSchema>

export const BoxedIntegerSchema = z.int().meta({ ref: 'BoxedInteger' })

export type BoxedInteger = z.infer<typeof BoxedIntegerSchema>

export const BoxedFloatSchema = z.float32().meta({ ref: 'BoxedFloat' })

export type BoxedFloat = z.infer<typeof BoxedFloatSchema>

type ValueType = {
  isNull?: z.infer<typeof BoxedBooleanSchema> & { [key: string]: unknown }
  bitValue?: z.infer<typeof BoxedBooleanSchema> & { [key: string]: unknown }
  bigIntValue?: z.infer<typeof BoxedLongSchema> & { [key: string]: unknown }
  intValue?: z.infer<typeof BoxedIntegerSchema> & { [key: string]: unknown }
  doubleValue?: z.infer<typeof BoxedDoubleSchema> & { [key: string]: unknown }
  realValue?: z.infer<typeof BoxedFloatSchema> & { [key: string]: unknown }
  stringValue?: z.infer<typeof StringSchema> & { [key: string]: unknown }
  blobValue?: z.infer<typeof BlobSchema> & { [key: string]: unknown }
  arrayValues?: z.infer<typeof ArrayValueListSchema> & { [key: string]: unknown }
  structValue?: z.infer<typeof StructValueSchema> & { [key: string]: unknown }
}

export const ValueSchema: z.ZodType<ValueType> = z
  .object({
    isNull: z
      .intersection(BoxedBooleanSchema, z.any().meta({ description: 'A NULL value.' }))
      .exactOptional(),
    bitValue: z
      .intersection(
        BoxedBooleanSchema,
        z.any().meta({ description: 'A value for a column of BIT data type.' }),
      )
      .exactOptional(),
    bigIntValue: z
      .intersection(
        BoxedLongSchema,
        z.any().meta({ description: 'A value for a column of big integer data type.' }),
      )
      .exactOptional(),
    intValue: z
      .intersection(
        BoxedIntegerSchema,
        z.any().meta({ description: 'A value for a column of integer data type.' }),
      )
      .exactOptional(),
    doubleValue: z
      .intersection(
        BoxedDoubleSchema,
        z.any().meta({ description: 'A value for a column of double data type.' }),
      )
      .exactOptional(),
    realValue: z
      .intersection(
        BoxedFloatSchema,
        z.any().meta({ description: 'A value for a column of real data type.' }),
      )
      .exactOptional(),
    stringValue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A value for a column of string data type.' }),
      )
      .exactOptional(),
    blobValue: z
      .intersection(
        BlobSchema,
        z.any().meta({ description: 'A value for a column of BLOB data type.' }),
      )
      .exactOptional(),
    arrayValues: z
      .intersection(
        z.lazy(() => ArrayValueListSchema),
        z.any().meta({ description: 'An array of column values.' }),
      )
      .exactOptional(),
    structValue: z
      .intersection(
        z.lazy(() => StructValueSchema),
        z.any().meta({ description: 'A value for a column of STRUCT data type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the value of a column.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
  })
  .meta({ ref: 'Value' })

export type Value = z.infer<typeof ValueSchema>

type ArrayValueListType = z.infer<typeof ValueSchema>[]

export const ArrayValueListSchema: z.ZodType<ArrayValueListType> = z
  .array(z.lazy(() => ValueSchema))
  .meta({ ref: 'ArrayValueList' })

export type ArrayValueList = z.infer<typeof ArrayValueListSchema>

type StructValueType = {
  attributes?: z.infer<typeof ArrayValueListSchema> & { [key: string]: unknown }
}

export const StructValueSchema: z.ZodType<StructValueType> = z
  .object({
    attributes: z
      .intersection(
        z.lazy(() => ArrayValueListSchema),
        z.any().meta({ description: 'The attributes returned in the record.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A structure value returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
  })
  .meta({ ref: 'StructValue' })

export type StructValue = z.infer<typeof StructValueSchema>

export const RowSchema = z.array(ValueSchema).meta({ ref: 'Row' })

export type Row = z.infer<typeof RowSchema>

export const RecordSchema = z
  .object({
    values: z
      .intersection(RowSchema, z.any().meta({ description: 'The values returned in the record.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A record returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
  })
  .meta({ ref: 'Record' })

export type Record = z.infer<typeof RecordSchema>

export const RecordsSchema = z.array(RecordSchema).meta({ ref: 'Records' })

export type Records = z.infer<typeof RecordsSchema>

export const ResultFrameSchema = z
  .object({
    resultSetMetadata: z
      .intersection(
        ResultSetMetadataSchema,
        z.any().meta({ description: 'The result-set metadata in the result set.' }),
      )
      .exactOptional(),
    records: z
      .intersection(RecordsSchema, z.any().meta({ description: 'The records in the result set.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The result set returned by a SQL statement.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
  })
  .meta({ ref: 'ResultFrame' })

export type ResultFrame = z.infer<typeof ResultFrameSchema>

export const RecordsUpdatedSchema = z.int().meta({ ref: 'RecordsUpdated' })

export type RecordsUpdated = z.infer<typeof RecordsUpdatedSchema>

export const SqlStatementResultSchema = z
  .object({
    resultFrame: z
      .intersection(
        ResultFrameSchema,
        z.any().meta({ description: 'The result set of the SQL statement.' }),
      )
      .exactOptional(),
    numberOfRecordsUpdated: z
      .intersection(
        RecordsUpdatedSchema,
        z.any().meta({ description: 'The number of records updated by a SQL statement.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The result of a SQL statement.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
  })
  .meta({ ref: 'SqlStatementResult' })

export type SqlStatementResult = z.infer<typeof SqlStatementResultSchema>

export const SqlStatementResultsSchema = z
  .array(SqlStatementResultSchema)
  .meta({ ref: 'SqlStatementResults' })

export type SqlStatementResults = z.infer<typeof SqlStatementResultsSchema>

export const ExecuteSqlResponseSchema = z
  .object({
    sqlStatementResults: z
      .intersection(
        SqlStatementResultsSchema,
        z.any().meta({ description: 'The results of the SQL statement or statements.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The response elements represent the output of a request to run one or more SQL statements.',
  })
  .meta({ ref: 'ExecuteSqlResponse' })

export type ExecuteSqlResponse = z.infer<typeof ExecuteSqlResponseSchema>

export const SqlRecordsSchema = z.array(FieldListSchema).meta({ ref: 'SqlRecords' })

export type SqlRecords = z.infer<typeof SqlRecordsSchema>

export const FormattedSqlRecordsSchema = z.string().meta({ ref: 'FormattedSqlRecords' })

export type FormattedSqlRecords = z.infer<typeof FormattedSqlRecordsSchema>

export const ExecuteStatementResponseSchema = z
  .object({
    records: z
      .intersection(
        SqlRecordsSchema,
        z
          .any()
          .meta({
            description:
              'The records returned by the SQL statement. This field is blank if the <code>formatRecordsAs</code> parameter is set to <code>JSON</code>.',
          }),
      )
      .exactOptional(),
    columnMetadata: z
      .intersection(
        MetadataSchema,
        z
          .any()
          .meta({
            description:
              'Metadata for the columns included in the results. This field is blank if the <code>formatRecordsAs</code> parameter is set to <code>JSON</code>.',
          }),
      )
      .exactOptional(),
    numberOfRecordsUpdated: z
      .intersection(
        RecordsUpdatedSchema,
        z.any().meta({ description: 'The number of records updated by the request.' }),
      )
      .exactOptional(),
    generatedFields: z
      .intersection(
        FieldListSchema,
        z
          .any()
          .meta({
            description:
              "<p>Values for fields generated during a DML request.</p> <pre><code> &lt;note&gt; &lt;p&gt;The &lt;code&gt;generatedFields&lt;/code&gt; data isn't supported by Aurora PostgreSQL. To get the values of generated fields, use the &lt;code&gt;RETURNING&lt;/code&gt; clause. For more information, see &lt;a href=&quot;https://www.postgresql.org/docs/10/dml-returning.html&quot;&gt;Returning Data From Modified Rows&lt;/a&gt; in the PostgreSQL documentation.&lt;/p&gt; &lt;/note&gt; </code></pre>",
          }),
      )
      .exactOptional(),
    formattedRecords: z
      .intersection(
        FormattedSqlRecordsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string value that represents the result set of a <code>SELECT</code> statement in JSON format. This value is only present when the <code>formatRecordsAs</code> parameter is set to <code>JSON</code>.</p> <p>The size limit for this field is currently 10 MB. If the JSON-formatted string representing the result set requires more than 10 MB, the call returns an error.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The response elements represent the output of a request to run a SQL statement against a database.',
  })
  .meta({ ref: 'ExecuteStatementResponse' })

export type ExecuteStatementResponse = z.infer<typeof ExecuteStatementResponseSchema>

export const DecimalReturnTypeSchema = z
  .enum(['STRING', 'DOUBLE_OR_LONG'])
  .meta({ ref: 'DecimalReturnType' })

export type DecimalReturnType = z.infer<typeof DecimalReturnTypeSchema>

export const LongReturnTypeSchema = z.enum(['STRING', 'LONG']).meta({ ref: 'LongReturnType' })

export type LongReturnType = z.infer<typeof LongReturnTypeSchema>

export const RollbackTransactionResponseSchema = z
  .object({
    transactionStatus: z
      .intersection(
        TransactionStatusSchema,
        z.any().meta({ description: 'The status of the rollback operation.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The response elements represent the output of a request to perform a rollback of a transaction.',
  })
  .meta({ ref: 'RollbackTransactionResponse' })

export type RollbackTransactionResponse = z.infer<typeof RollbackTransactionResponseSchema>

export const ArnSchema = z.string().min(11).max(100).meta({ ref: 'Arn' })

export type Arn = z.infer<typeof ArnSchema>

export const SqlStatementSchema = z.string().min(0).max(65536).meta({ ref: 'SqlStatement' })

export type SqlStatement = z.infer<typeof SqlStatementSchema>

export const DbNameSchema = z.string().min(0).max(64).meta({ ref: 'DbName' })

export type DbName = z.infer<typeof DbNameSchema>

export const SqlParameterSetsSchema = z
  .array(SqlParametersListSchema)
  .meta({ ref: 'SqlParameterSets' })

export type SqlParameterSets = z.infer<typeof SqlParameterSetsSchema>

export const BatchExecuteStatementRequestSchema = z
  .object({
    resourceArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
        }),
    ),
    secretArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
        }),
    ),
    sql: z.intersection(
      SqlStatementSchema,
      z
        .any()
        .meta({
          description:
            "The SQL statement to run. Don't include a semicolon (;) at the end of the SQL statement.",
        }),
    ),
    database: z
      .intersection(DbNameSchema, z.any().meta({ description: 'The name of the database.' }))
      .exactOptional(),
    schema: z
      .intersection(
        DbNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
          }),
      )
      .exactOptional(),
    parameterSets: z
      .intersection(
        SqlParameterSetsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The parameter set for the batch operation.</p> <p>The SQL statement is executed as many times as the number of parameter sets provided. To execute a SQL statement with no parameters, use one of the following options:</p> <ul> <li> <p>Specify one or more empty parameter sets.</p> </li> <li> <p>Use the <code>ExecuteStatement</code> operation instead of the <code>BatchExecuteStatement</code> operation.</p> </li> </ul> <note> <p>Array parameters are not supported.</p> </note>',
          }),
      )
      .exactOptional(),
    transactionId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The request parameters represent the input of a SQL statement over an array of data.',
  })
  .meta({ ref: 'BatchExecuteStatementRequest' })

export type BatchExecuteStatementRequest = z.infer<typeof BatchExecuteStatementRequestSchema>

export const BeginTransactionRequestSchema = z
  .object({
    resourceArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
        }),
    ),
    secretArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The name or ARN of the secret that enables access to the DB cluster.',
        }),
    ),
    database: z
      .intersection(DbNameSchema, z.any().meta({ description: 'The name of the database.' }))
      .exactOptional(),
    schema: z
      .intersection(DbNameSchema, z.any().meta({ description: 'The name of the database schema.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'The request parameters represent the input of a request to start a SQL transaction.',
  })
  .meta({ ref: 'BeginTransactionRequest' })

export type BeginTransactionRequest = z.infer<typeof BeginTransactionRequestSchema>

export const CommitTransactionRequestSchema = z
  .object({
    resourceArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
        }),
    ),
    secretArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The name or ARN of the secret that enables access to the DB cluster.',
        }),
    ),
    transactionId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the transaction to end and commit.' }),
    ),
  })
  .meta({
    description: 'The request parameters represent the input of a commit transaction request.',
  })
  .meta({ ref: 'CommitTransactionRequest' })

export type CommitTransactionRequest = z.infer<typeof CommitTransactionRequestSchema>

export const ExecuteSqlRequestSchema = z
  .object({
    dbClusterOrInstanceArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the Aurora Serverless DB cluster.' }),
    ),
    awsSecretStoreArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
        }),
    ),
    sqlStatements: z.intersection(
      SqlStatementSchema,
      z
        .any()
        .meta({
          description:
            '<p>One or more SQL statements to run on the DB cluster.</p> <p>You can separate SQL statements from each other with a semicolon (;). Any valid SQL statement is permitted, including data definition, data manipulation, and commit statements. </p>',
        }),
    ),
    database: z
      .intersection(DbNameSchema, z.any().meta({ description: 'The name of the database.' }))
      .exactOptional(),
    schema: z
      .intersection(DbNameSchema, z.any().meta({ description: 'The name of the database schema.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'The request parameters represent the input of a request to run one or more SQL statements.',
  })
  .meta({ ref: 'ExecuteSqlRequest' })

export type ExecuteSqlRequest = z.infer<typeof ExecuteSqlRequestSchema>

export const ResultSetOptionsSchema = z
  .object({
    decimalReturnType: z
      .intersection(
        DecimalReturnTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that indicates how a field of <code>DECIMAL</code> type is represented in the response. The value of <code>STRING</code>, the default, specifies that it is converted to a String value. The value of <code>DOUBLE_OR_LONG</code> specifies that it is converted to a Long value if its scale is 0, or to a Double value otherwise.</p> <note> <p>Conversion to Double or Long can result in roundoff errors due to precision loss. We recommend converting to String, especially when working with currency values.</p> </note>',
          }),
      )
      .exactOptional(),
    longReturnType: z
      .intersection(
        LongReturnTypeSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates how a field of <code>LONG</code> type is represented. Allowed values are <code>LONG</code> and <code>STRING</code>. The default is <code>LONG</code>. Specify <code>STRING</code> if the length or precision of numeric values might cause truncation or rounding errors. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Options that control how the result set is returned.' })
  .meta({ ref: 'ResultSetOptions' })

export type ResultSetOptions = z.infer<typeof ResultSetOptionsSchema>

export const RecordsFormatTypeSchema = z.enum(['NONE', 'JSON']).meta({ ref: 'RecordsFormatType' })

export type RecordsFormatType = z.infer<typeof RecordsFormatTypeSchema>

export const ExecuteStatementRequestSchema = z
  .object({
    resourceArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
        }),
    ),
    secretArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
        }),
    ),
    sql: z.intersection(
      SqlStatementSchema,
      z.any().meta({ description: 'The SQL statement to run.' }),
    ),
    database: z
      .intersection(DbNameSchema, z.any().meta({ description: 'The name of the database.' }))
      .exactOptional(),
    schema: z
      .intersection(
        DbNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
          }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        SqlParametersListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The parameters for the SQL statement.</p> <note> <p>Array parameters are not supported.</p> </note>',
          }),
      )
      .exactOptional(),
    transactionId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
          }),
      )
      .exactOptional(),
    includeResultMetadata: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A value that indicates whether to include metadata in the results.',
          }),
      )
      .exactOptional(),
    continueAfterTimeout: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that indicates whether to continue running the statement after the call times out. By default, the statement stops running when the call times out.</p> <note> <p>For DDL statements, we recommend continuing to run the statement after the call times out. When a DDL statement terminates before it is finished running, it can result in errors and possibly corrupted data structures.</p> </note>',
          }),
      )
      .exactOptional(),
    resultSetOptions: z
      .intersection(
        ResultSetOptionsSchema,
        z.any().meta({ description: 'Options that control how the result set is returned.' }),
      )
      .exactOptional(),
    formatRecordsAs: z
      .intersection(
        RecordsFormatTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that indicates whether to format the result set as a single JSON string. This parameter only applies to <code>SELECT</code> statements and is ignored for other types of statements. Allowed values are <code>NONE</code> and <code>JSON</code>. The default value is <code>NONE</code>. The result is returned in the <code>formattedRecords</code> field.</p> <p>For usage information about the JSON format for result sets, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The request parameters represent the input of a request to run a SQL statement against a database.',
  })
  .meta({ ref: 'ExecuteStatementRequest' })

export type ExecuteStatementRequest = z.infer<typeof ExecuteStatementRequestSchema>

export const RollbackTransactionRequestSchema = z
  .object({
    resourceArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
        }),
    ),
    secretArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The name or ARN of the secret that enables access to the DB cluster.',
        }),
    ),
    transactionId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the transaction to roll back.' }),
    ),
  })
  .meta({
    description:
      'The request parameters represent the input of a request to perform a rollback of a transaction.',
  })
  .meta({ ref: 'RollbackTransactionRequest' })

export type RollbackTransactionRequest = z.infer<typeof RollbackTransactionRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

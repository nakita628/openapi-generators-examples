import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BoxedBooleanSchema = v.boolean()

export type BoxedBoolean = v.InferOutput<typeof BoxedBooleanSchema>

export const BoxedLongSchema = v.pipe(v.number(), v.integer())

export type BoxedLong = v.InferOutput<typeof BoxedLongSchema>

export const BoxedDoubleSchema = v.number()

export type BoxedDouble = v.InferOutput<typeof BoxedDoubleSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const BlobSchema = v.string()

export type Blob = v.InferOutput<typeof BlobSchema>

export const BooleanArraySchema = v.pipe(
  v.array(BoxedBooleanSchema),
  v.description(
    '<p>An array of Boolean values.</p> <note> <p>Some array entries can be null.</p> </note>',
  ),
)

export type BooleanArray = v.InferOutput<typeof BooleanArraySchema>

export const LongArraySchema = v.pipe(
  v.array(BoxedLongSchema),
  v.description(
    '<p>An array of integers.</p> <note> <p>Some array entries can be null.</p> </note>',
  ),
)

export type LongArray = v.InferOutput<typeof LongArraySchema>

export const DoubleArraySchema = v.pipe(
  v.array(BoxedDoubleSchema),
  v.description(
    '<p>An array of floating-point numbers.</p> <note> <p>Some array entries can be null.</p> </note>',
  ),
)

export type DoubleArray = v.InferOutput<typeof DoubleArraySchema>

export const StringArraySchema = v.pipe(
  v.array(StringSchema),
  v.description(
    '<p>An array of strings.</p> <note> <p>Some array entries can be null.</p> </note>',
  ),
)

export type StringArray = v.InferOutput<typeof StringArraySchema>

type ArrayValueType = {
  booleanValues?:
    | (v.InferOutput<typeof BooleanArraySchema> & { [key: string]: unknown })
    | undefined
  longValues?: (v.InferOutput<typeof LongArraySchema> & { [key: string]: unknown }) | undefined
  doubleValues?: (v.InferOutput<typeof DoubleArraySchema> & { [key: string]: unknown }) | undefined
  stringValues?: (v.InferOutput<typeof StringArraySchema> & { [key: string]: unknown }) | undefined
  arrayValues?: (v.InferOutput<typeof ArrayOfArraySchema> & { [key: string]: unknown }) | undefined
}

export const ArrayValueSchema: v.GenericSchema<ArrayValueType> = v.pipe(
  v.partial(
    v.object({
      booleanValues: v.intersect([
        BooleanArraySchema,
        v.pipe(v.any(), v.description('An array of Boolean values.')),
      ]),
      longValues: v.intersect([
        LongArraySchema,
        v.pipe(v.any(), v.description('An array of integers.')),
      ]),
      doubleValues: v.intersect([
        DoubleArraySchema,
        v.pipe(v.any(), v.description('An array of floating-point numbers.')),
      ]),
      stringValues: v.intersect([
        StringArraySchema,
        v.pipe(v.any(), v.description('An array of strings.')),
      ]),
      arrayValues: v.intersect([
        v.lazy(() => ArrayOfArraySchema),
        v.pipe(v.any(), v.description('An array of arrays.')),
      ]),
    }),
  ),
  v.description('Contains an array.'),
)

export type ArrayValue = v.InferOutput<typeof ArrayValueSchema>

type ArrayOfArrayType = v.InferOutput<typeof ArrayValueSchema>[]

export const ArrayOfArraySchema: v.GenericSchema<ArrayOfArrayType> = v.pipe(
  v.array(v.lazy(() => ArrayValueSchema)),
  v.description('<p>An array of arrays.</p> <note> <p>Some array entries can be null.</p> </note>'),
)

export type ArrayOfArray = v.InferOutput<typeof ArrayOfArraySchema>

export const FieldSchema = v.pipe(
  v.partial(
    v.object({
      isNull: v.intersect([BoxedBooleanSchema, v.pipe(v.any(), v.description('A NULL value.'))]),
      booleanValue: v.intersect([
        BoxedBooleanSchema,
        v.pipe(v.any(), v.description('A value of Boolean data type.')),
      ]),
      longValue: v.intersect([
        BoxedLongSchema,
        v.pipe(v.any(), v.description('A value of long data type.')),
      ]),
      doubleValue: v.intersect([
        BoxedDoubleSchema,
        v.pipe(v.any(), v.description('A value of double data type.')),
      ]),
      stringValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A value of string data type.')),
      ]),
      blobValue: v.intersect([
        BlobSchema,
        v.pipe(v.any(), v.description('A value of BLOB data type.')),
      ]),
      arrayValue: v.intersect([
        ArrayValueSchema,
        v.pipe(v.any(), v.description('An array of values.')),
      ]),
    }),
  ),
  v.description('Contains a value.'),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const FieldListSchema = v.array(FieldSchema)

export type FieldList = v.InferOutput<typeof FieldListSchema>

export const UpdateResultSchema = v.pipe(
  v.partial(
    v.object({
      generatedFields: v.intersect([
        FieldListSchema,
        v.pipe(v.any(), v.description('Values for fields generated during the request.')),
      ]),
    }),
  ),
  v.description('The response elements represent the results of an update.'),
)

export type UpdateResult = v.InferOutput<typeof UpdateResultSchema>

export const UpdateResultsSchema = v.array(UpdateResultSchema)

export type UpdateResults = v.InferOutput<typeof UpdateResultsSchema>

export const BatchExecuteStatementResponseSchema = v.pipe(
  v.partial(
    v.object({
      updateResults: v.intersect([
        UpdateResultsSchema,
        v.pipe(v.any(), v.description('The execution results of each batch entry.')),
      ]),
    }),
  ),
  v.description(
    'The response elements represent the output of a SQL statement over an array of data.',
  ),
)

export type BatchExecuteStatementResponse = v.InferOutput<
  typeof BatchExecuteStatementResponseSchema
>

export const ParameterNameSchema = v.string()

export type ParameterName = v.InferOutput<typeof ParameterNameSchema>

export const TypeHintSchema = v.picklist(['JSON', 'UUID', 'TIMESTAMP', 'DATE', 'TIME', 'DECIMAL'])

export type TypeHint = v.InferOutput<typeof TypeHintSchema>

export const SqlParameterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ParameterNameSchema,
        v.pipe(v.any(), v.description('The name of the parameter.')),
      ]),
      value: v.intersect([
        FieldSchema,
        v.pipe(v.any(), v.description('The value of the parameter.')),
      ]),
      typeHint: v.intersect([
        TypeHintSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A hint that specifies the correct object type for data type mapping. Possible values are as follows:</p> <ul> <li> <p> <code>DATE</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>DATE</code> type to the database. The accepted format is <code>YYYY-MM-DD</code>.</p> </li> <li> <p> <code>DECIMAL</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>DECIMAL</code> type to the database.</p> </li> <li> <p> <code>JSON</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>JSON</code> type to the database.</p> </li> <li> <p> <code>TIME</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>TIME</code> type to the database. The accepted format is <code>HH:MM:SS[.FFF]</code>.</p> </li> <li> <p> <code>TIMESTAMP</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>TIMESTAMP</code> type to the database. The accepted format is <code>YYYY-MM-DD HH:MM:SS[.FFF]</code>.</p> </li> <li> <p> <code>UUID</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>UUID</code> type to the database. </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A parameter used in a SQL statement.'),
)

export type SqlParameter = v.InferOutput<typeof SqlParameterSchema>

export const SqlParametersListSchema = v.array(SqlParameterSchema)

export type SqlParametersList = v.InferOutput<typeof SqlParametersListSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const StatementTimeoutExceptionSchema = v.any()

export type StatementTimeoutException = v.InferOutput<typeof StatementTimeoutExceptionSchema>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const ServiceUnavailableErrorSchema = v.any()

export type ServiceUnavailableError = v.InferOutput<typeof ServiceUnavailableErrorSchema>

export const IdSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(192))

export type Id = v.InferOutput<typeof IdSchema>

export const BeginTransactionResponseSchema = v.pipe(
  v.partial(
    v.object({
      transactionId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The transaction ID of the transaction started by the call.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The response elements represent the output of a request to start a SQL transaction.',
  ),
)

export type BeginTransactionResponse = v.InferOutput<typeof BeginTransactionResponseSchema>

export const TransactionStatusSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))

export type TransactionStatus = v.InferOutput<typeof TransactionStatusSchema>

export const CommitTransactionResponseSchema = v.pipe(
  v.partial(
    v.object({
      transactionStatus: v.intersect([
        TransactionStatusSchema,
        v.pipe(v.any(), v.description('The status of the commit operation.')),
      ]),
    }),
  ),
  v.description('The response elements represent the output of a commit transaction request.'),
)

export type CommitTransactionResponse = v.InferOutput<typeof CommitTransactionResponseSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ColumnMetadataSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the column.'))]),
      type: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The type of the column.'))]),
      typeName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The database-specific data type of the column.')),
      ]),
      label: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The label for the column.')),
      ]),
      schemaName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the schema that owns the table that includes the column.'),
        ),
      ]),
      tableName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the table that includes the column.')),
      ]),
      isAutoIncrement: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A value that indicates whether the column increments automatically.'),
        ),
      ]),
      isSigned: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A value that indicates whether an integer column is signed.'),
        ),
      ]),
      isCurrency: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A value that indicates whether the column contains currency values.'),
        ),
      ]),
      isCaseSensitive: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A value that indicates whether the column is case-sensitive.'),
        ),
      ]),
      nullable: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('A value that indicates whether the column is nullable.')),
      ]),
      precision: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The precision value of a decimal number column.')),
      ]),
      scale: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The scale value of a decimal number column.')),
      ]),
      arrayBaseColumnType: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The type of the column.')),
      ]),
    }),
  ),
  v.description('Contains the metadata for a column.'),
)

export type ColumnMetadata = v.InferOutput<typeof ColumnMetadataSchema>

export const MetadataSchema = v.array(ColumnMetadataSchema)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const ResultSetMetadataSchema = v.pipe(
  v.partial(
    v.object({
      columnCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of columns in the result set.')),
      ]),
      columnMetadata: v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('The metadata of the columns in the result set.')),
      ]),
    }),
  ),
  v.description('The metadata of the result set returned by a SQL statement.'),
)

export type ResultSetMetadata = v.InferOutput<typeof ResultSetMetadataSchema>

export const BoxedIntegerSchema = v.pipe(v.number(), v.integer())

export type BoxedInteger = v.InferOutput<typeof BoxedIntegerSchema>

export const BoxedFloatSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type BoxedFloat = v.InferOutput<typeof BoxedFloatSchema>

type ValueType = {
  isNull?: (v.InferOutput<typeof BoxedBooleanSchema> & { [key: string]: unknown }) | undefined
  bitValue?: (v.InferOutput<typeof BoxedBooleanSchema> & { [key: string]: unknown }) | undefined
  bigIntValue?: (v.InferOutput<typeof BoxedLongSchema> & { [key: string]: unknown }) | undefined
  intValue?: (v.InferOutput<typeof BoxedIntegerSchema> & { [key: string]: unknown }) | undefined
  doubleValue?: (v.InferOutput<typeof BoxedDoubleSchema> & { [key: string]: unknown }) | undefined
  realValue?: (v.InferOutput<typeof BoxedFloatSchema> & { [key: string]: unknown }) | undefined
  stringValue?: (v.InferOutput<typeof StringSchema> & { [key: string]: unknown }) | undefined
  blobValue?: (v.InferOutput<typeof BlobSchema> & { [key: string]: unknown }) | undefined
  arrayValues?:
    | (v.InferOutput<typeof ArrayValueListSchema> & { [key: string]: unknown })
    | undefined
  structValue?: (v.InferOutput<typeof StructValueSchema> & { [key: string]: unknown }) | undefined
}

export const ValueSchema: v.GenericSchema<ValueType> = v.pipe(
  v.partial(
    v.object({
      isNull: v.intersect([BoxedBooleanSchema, v.pipe(v.any(), v.description('A NULL value.'))]),
      bitValue: v.intersect([
        BoxedBooleanSchema,
        v.pipe(v.any(), v.description('A value for a column of BIT data type.')),
      ]),
      bigIntValue: v.intersect([
        BoxedLongSchema,
        v.pipe(v.any(), v.description('A value for a column of big integer data type.')),
      ]),
      intValue: v.intersect([
        BoxedIntegerSchema,
        v.pipe(v.any(), v.description('A value for a column of integer data type.')),
      ]),
      doubleValue: v.intersect([
        BoxedDoubleSchema,
        v.pipe(v.any(), v.description('A value for a column of double data type.')),
      ]),
      realValue: v.intersect([
        BoxedFloatSchema,
        v.pipe(v.any(), v.description('A value for a column of real data type.')),
      ]),
      stringValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A value for a column of string data type.')),
      ]),
      blobValue: v.intersect([
        BlobSchema,
        v.pipe(v.any(), v.description('A value for a column of BLOB data type.')),
      ]),
      arrayValues: v.intersect([
        v.lazy(() => ArrayValueListSchema),
        v.pipe(v.any(), v.description('An array of column values.')),
      ]),
      structValue: v.intersect([
        v.lazy(() => StructValueSchema),
        v.pipe(v.any(), v.description('A value for a column of STRUCT data type.')),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the value of a column.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
  ),
)

export type Value = v.InferOutput<typeof ValueSchema>

type ArrayValueListType = v.InferOutput<typeof ValueSchema>[]

export const ArrayValueListSchema: v.GenericSchema<ArrayValueListType> = v.array(
  v.lazy(() => ValueSchema),
)

export type ArrayValueList = v.InferOutput<typeof ArrayValueListSchema>

type StructValueType = {
  attributes?: (v.InferOutput<typeof ArrayValueListSchema> & { [key: string]: unknown }) | undefined
}

export const StructValueSchema: v.GenericSchema<StructValueType> = v.pipe(
  v.partial(
    v.object({
      attributes: v.intersect([
        v.lazy(() => ArrayValueListSchema),
        v.pipe(v.any(), v.description('The attributes returned in the record.')),
      ]),
    }),
  ),
  v.description(
    '<p>A structure value returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
  ),
)

export type StructValue = v.InferOutput<typeof StructValueSchema>

export const RowSchema = v.array(ValueSchema)

export type Row = v.InferOutput<typeof RowSchema>

export const RecordSchema = v.pipe(
  v.partial(
    v.object({
      values: v.intersect([
        RowSchema,
        v.pipe(v.any(), v.description('The values returned in the record.')),
      ]),
    }),
  ),
  v.description(
    '<p>A record returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
  ),
)

export type Record = v.InferOutput<typeof RecordSchema>

export const RecordsSchema = v.array(RecordSchema)

export type Records = v.InferOutput<typeof RecordsSchema>

export const ResultFrameSchema = v.pipe(
  v.partial(
    v.object({
      resultSetMetadata: v.intersect([
        ResultSetMetadataSchema,
        v.pipe(v.any(), v.description('The result-set metadata in the result set.')),
      ]),
      records: v.intersect([
        RecordsSchema,
        v.pipe(v.any(), v.description('The records in the result set.')),
      ]),
    }),
  ),
  v.description(
    '<p>The result set returned by a SQL statement.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
  ),
)

export type ResultFrame = v.InferOutput<typeof ResultFrameSchema>

export const RecordsUpdatedSchema = v.pipe(v.number(), v.integer())

export type RecordsUpdated = v.InferOutput<typeof RecordsUpdatedSchema>

export const SqlStatementResultSchema = v.pipe(
  v.partial(
    v.object({
      resultFrame: v.intersect([
        ResultFrameSchema,
        v.pipe(v.any(), v.description('The result set of the SQL statement.')),
      ]),
      numberOfRecordsUpdated: v.intersect([
        RecordsUpdatedSchema,
        v.pipe(v.any(), v.description('The number of records updated by a SQL statement.')),
      ]),
    }),
  ),
  v.description(
    '<p>The result of a SQL statement.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
  ),
)

export type SqlStatementResult = v.InferOutput<typeof SqlStatementResultSchema>

export const SqlStatementResultsSchema = v.array(SqlStatementResultSchema)

export type SqlStatementResults = v.InferOutput<typeof SqlStatementResultsSchema>

export const ExecuteSqlResponseSchema = v.pipe(
  v.partial(
    v.object({
      sqlStatementResults: v.intersect([
        SqlStatementResultsSchema,
        v.pipe(v.any(), v.description('The results of the SQL statement or statements.')),
      ]),
    }),
  ),
  v.description(
    'The response elements represent the output of a request to run one or more SQL statements.',
  ),
)

export type ExecuteSqlResponse = v.InferOutput<typeof ExecuteSqlResponseSchema>

export const SqlRecordsSchema = v.array(FieldListSchema)

export type SqlRecords = v.InferOutput<typeof SqlRecordsSchema>

export const FormattedSqlRecordsSchema = v.string()

export type FormattedSqlRecords = v.InferOutput<typeof FormattedSqlRecordsSchema>

export const ExecuteStatementResponseSchema = v.pipe(
  v.partial(
    v.object({
      records: v.intersect([
        SqlRecordsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The records returned by the SQL statement. This field is blank if the <code>formatRecordsAs</code> parameter is set to <code>JSON</code>.',
          ),
        ),
      ]),
      columnMetadata: v.intersect([
        MetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Metadata for the columns included in the results. This field is blank if the <code>formatRecordsAs</code> parameter is set to <code>JSON</code>.',
          ),
        ),
      ]),
      numberOfRecordsUpdated: v.intersect([
        RecordsUpdatedSchema,
        v.pipe(v.any(), v.description('The number of records updated by the request.')),
      ]),
      generatedFields: v.intersect([
        FieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Values for fields generated during a DML request.</p> <pre><code> &lt;note&gt; &lt;p&gt;The &lt;code&gt;generatedFields&lt;/code&gt; data isn't supported by Aurora PostgreSQL. To get the values of generated fields, use the &lt;code&gt;RETURNING&lt;/code&gt; clause. For more information, see &lt;a href=&quot;https://www.postgresql.org/docs/10/dml-returning.html&quot;&gt;Returning Data From Modified Rows&lt;/a&gt; in the PostgreSQL documentation.&lt;/p&gt; &lt;/note&gt; </code></pre>",
          ),
        ),
      ]),
      formattedRecords: v.intersect([
        FormattedSqlRecordsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A string value that represents the result set of a <code>SELECT</code> statement in JSON format. This value is only present when the <code>formatRecordsAs</code> parameter is set to <code>JSON</code>.</p> <p>The size limit for this field is currently 10 MB. If the JSON-formatted string representing the result set requires more than 10 MB, the call returns an error.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The response elements represent the output of a request to run a SQL statement against a database.',
  ),
)

export type ExecuteStatementResponse = v.InferOutput<typeof ExecuteStatementResponseSchema>

export const DecimalReturnTypeSchema = v.picklist(['STRING', 'DOUBLE_OR_LONG'])

export type DecimalReturnType = v.InferOutput<typeof DecimalReturnTypeSchema>

export const LongReturnTypeSchema = v.picklist(['STRING', 'LONG'])

export type LongReturnType = v.InferOutput<typeof LongReturnTypeSchema>

export const RollbackTransactionResponseSchema = v.pipe(
  v.partial(
    v.object({
      transactionStatus: v.intersect([
        TransactionStatusSchema,
        v.pipe(v.any(), v.description('The status of the rollback operation.')),
      ]),
    }),
  ),
  v.description(
    'The response elements represent the output of a request to perform a rollback of a transaction.',
  ),
)

export type RollbackTransactionResponse = v.InferOutput<typeof RollbackTransactionResponseSchema>

export const ArnSchema = v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100))

export type Arn = v.InferOutput<typeof ArnSchema>

export const SqlStatementSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65536))

export type SqlStatement = v.InferOutput<typeof SqlStatementSchema>

export const DbNameSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64))

export type DbName = v.InferOutput<typeof DbNameSchema>

export const SqlParameterSetsSchema = v.array(SqlParametersListSchema)

export type SqlParameterSets = v.InferOutput<typeof SqlParameterSetsSchema>

export const BatchExecuteStatementRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
      ),
    ]),
    secretArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
        ),
      ),
    ]),
    sql: v.intersect([
      SqlStatementSchema,
      v.pipe(
        v.any(),
        v.description(
          "The SQL statement to run. Don't include a semicolon (;) at the end of the SQL statement.",
        ),
      ),
    ]),
    database: v.optional(
      v.intersect([DbNameSchema, v.pipe(v.any(), v.description('The name of the database.'))]),
    ),
    schema: v.optional(
      v.intersect([
        DbNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
          ),
        ),
      ]),
    ),
    parameterSets: v.optional(
      v.intersect([
        SqlParameterSetsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The parameter set for the batch operation.</p> <p>The SQL statement is executed as many times as the number of parameter sets provided. To execute a SQL statement with no parameters, use one of the following options:</p> <ul> <li> <p>Specify one or more empty parameter sets.</p> </li> <li> <p>Use the <code>ExecuteStatement</code> operation instead of the <code>BatchExecuteStatement</code> operation.</p> </li> </ul> <note> <p>Array parameters are not supported.</p> </note>',
          ),
        ),
      ]),
    ),
    transactionId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The request parameters represent the input of a SQL statement over an array of data.',
  ),
)

export type BatchExecuteStatementRequest = v.InferOutput<typeof BatchExecuteStatementRequestSchema>

export const BeginTransactionRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
      ),
    ]),
    secretArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The name or ARN of the secret that enables access to the DB cluster.'),
      ),
    ]),
    database: v.optional(
      v.intersect([DbNameSchema, v.pipe(v.any(), v.description('The name of the database.'))]),
    ),
    schema: v.optional(
      v.intersect([
        DbNameSchema,
        v.pipe(v.any(), v.description('The name of the database schema.')),
      ]),
    ),
  }),
  v.description(
    'The request parameters represent the input of a request to start a SQL transaction.',
  ),
)

export type BeginTransactionRequest = v.InferOutput<typeof BeginTransactionRequestSchema>

export const CommitTransactionRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
      ),
    ]),
    secretArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The name or ARN of the secret that enables access to the DB cluster.'),
      ),
    ]),
    transactionId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier of the transaction to end and commit.')),
    ]),
  }),
  v.description('The request parameters represent the input of a commit transaction request.'),
)

export type CommitTransactionRequest = v.InferOutput<typeof CommitTransactionRequestSchema>

export const ExecuteSqlRequestSchema = v.pipe(
  v.object({
    dbClusterOrInstanceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the Aurora Serverless DB cluster.')),
    ]),
    awsSecretStoreArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
        ),
      ),
    ]),
    sqlStatements: v.intersect([
      SqlStatementSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One or more SQL statements to run on the DB cluster.</p> <p>You can separate SQL statements from each other with a semicolon (;). Any valid SQL statement is permitted, including data definition, data manipulation, and commit statements. </p>',
        ),
      ),
    ]),
    database: v.optional(
      v.intersect([DbNameSchema, v.pipe(v.any(), v.description('The name of the database.'))]),
    ),
    schema: v.optional(
      v.intersect([
        DbNameSchema,
        v.pipe(v.any(), v.description('The name of the database schema.')),
      ]),
    ),
  }),
  v.description(
    'The request parameters represent the input of a request to run one or more SQL statements.',
  ),
)

export type ExecuteSqlRequest = v.InferOutput<typeof ExecuteSqlRequestSchema>

export const ResultSetOptionsSchema = v.pipe(
  v.partial(
    v.object({
      decimalReturnType: v.intersect([
        DecimalReturnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates how a field of <code>DECIMAL</code> type is represented in the response. The value of <code>STRING</code>, the default, specifies that it is converted to a String value. The value of <code>DOUBLE_OR_LONG</code> specifies that it is converted to a Long value if its scale is 0, or to a Double value otherwise.</p> <note> <p>Conversion to Double or Long can result in roundoff errors due to precision loss. We recommend converting to String, especially when working with currency values.</p> </note>',
          ),
        ),
      ]),
      longReturnType: v.intersect([
        LongReturnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates how a field of <code>LONG</code> type is represented. Allowed values are <code>LONG</code> and <code>STRING</code>. The default is <code>LONG</code>. Specify <code>STRING</code> if the length or precision of numeric values might cause truncation or rounding errors. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Options that control how the result set is returned.'),
)

export type ResultSetOptions = v.InferOutput<typeof ResultSetOptionsSchema>

export const RecordsFormatTypeSchema = v.picklist(['NONE', 'JSON'])

export type RecordsFormatType = v.InferOutput<typeof RecordsFormatTypeSchema>

export const ExecuteStatementRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
      ),
    ]),
    secretArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
        ),
      ),
    ]),
    sql: v.intersect([
      SqlStatementSchema,
      v.pipe(v.any(), v.description('The SQL statement to run.')),
    ]),
    database: v.optional(
      v.intersect([DbNameSchema, v.pipe(v.any(), v.description('The name of the database.'))]),
    ),
    schema: v.optional(
      v.intersect([
        DbNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
          ),
        ),
      ]),
    ),
    parameters: v.optional(
      v.intersect([
        SqlParametersListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The parameters for the SQL statement.</p> <note> <p>Array parameters are not supported.</p> </note>',
          ),
        ),
      ]),
    ),
    transactionId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
          ),
        ),
      ]),
    ),
    includeResultMetadata: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A value that indicates whether to include metadata in the results.'),
        ),
      ]),
    ),
    continueAfterTimeout: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to continue running the statement after the call times out. By default, the statement stops running when the call times out.</p> <note> <p>For DDL statements, we recommend continuing to run the statement after the call times out. When a DDL statement terminates before it is finished running, it can result in errors and possibly corrupted data structures.</p> </note>',
          ),
        ),
      ]),
    ),
    resultSetOptions: v.optional(
      v.intersect([
        ResultSetOptionsSchema,
        v.pipe(v.any(), v.description('Options that control how the result set is returned.')),
      ]),
    ),
    formatRecordsAs: v.optional(
      v.intersect([
        RecordsFormatTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to format the result set as a single JSON string. This parameter only applies to <code>SELECT</code> statements and is ignored for other types of statements. Allowed values are <code>NONE</code> and <code>JSON</code>. The default value is <code>NONE</code>. The result is returned in the <code>formattedRecords</code> field.</p> <p>For usage information about the JSON format for result sets, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The request parameters represent the input of a request to run a SQL statement against a database.',
  ),
)

export type ExecuteStatementRequest = v.InferOutput<typeof ExecuteStatementRequestSchema>

export const RollbackTransactionRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
      ),
    ]),
    secretArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The name or ARN of the secret that enables access to the DB cluster.'),
      ),
    ]),
    transactionId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier of the transaction to roll back.')),
    ]),
  }),
  v.description(
    'The request parameters represent the input of a request to perform a rollback of a transaction.',
  ),
)

export type RollbackTransactionRequest = v.InferOutput<typeof RollbackTransactionRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postBatchExecuteHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
      v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
    ),
    secretArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
      v.description(
        '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
      ),
    ),
    sql: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65536)),
      v.description(
        "The SQL statement to run. Don't include a semicolon (;) at the end of the SQL statement.",
      ),
    ),
    database: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('The name of the database.'),
      ),
    ),
    schema: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description(
          "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
        ),
      ),
    ),
    parameterSets: v.optional(
      v.pipe(
        v.array(SqlParametersListSchema),
        v.description(
          '<p>The parameter set for the batch operation.</p> <p>The SQL statement is executed as many times as the number of parameter sets provided. To execute a SQL statement with no parameters, use one of the following options:</p> <ul> <li> <p>Specify one or more empty parameter sets.</p> </li> <li> <p>Use the <code>ExecuteStatement</code> operation instead of the <code>BatchExecuteStatement</code> operation.</p> </li> </ul> <note> <p>Array parameters are not supported.</p> </note>',
        ),
      ),
    ),
    transactionId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(192)),
        v.description(
          "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
        ),
      ),
    ),
  }),
  response: BatchExecuteStatementResponseSchema,
})

export const postBeginTransactionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
      v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
    ),
    secretArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
      v.description('The name or ARN of the secret that enables access to the DB cluster.'),
    ),
    database: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('The name of the database.'),
      ),
    ),
    schema: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('The name of the database schema.'),
      ),
    ),
  }),
  response: BeginTransactionResponseSchema,
})

export const postCommitTransactionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
      v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
    ),
    secretArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
      v.description('The name or ARN of the secret that enables access to the DB cluster.'),
    ),
    transactionId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(192)),
      v.description('The identifier of the transaction to end and commit.'),
    ),
  }),
  response: CommitTransactionResponseSchema,
})

export const postExecuteSqlHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    dbClusterOrInstanceArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
      v.description('The ARN of the Aurora Serverless DB cluster.'),
    ),
    awsSecretStoreArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
      ),
    ),
    sqlStatements: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65536)),
      v.description(
        '<p>One or more SQL statements to run on the DB cluster.</p> <p>You can separate SQL statements from each other with a semicolon (;). Any valid SQL statement is permitted, including data definition, data manipulation, and commit statements. </p>',
      ),
    ),
    database: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('The name of the database.'),
      ),
    ),
    schema: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('The name of the database schema.'),
      ),
    ),
  }),
  response: ExecuteSqlResponseSchema,
})

export const postExecuteHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
      v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
    ),
    secretArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
      v.description(
        '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
      ),
    ),
    sql: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65536)),
      v.description('The SQL statement to run.'),
    ),
    database: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('The name of the database.'),
      ),
    ),
    schema: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description(
          "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
        ),
      ),
    ),
    parameters: v.optional(
      v.pipe(
        v.array(SqlParameterSchema),
        v.description(
          '<p>The parameters for the SQL statement.</p> <note> <p>Array parameters are not supported.</p> </note>',
        ),
      ),
    ),
    transactionId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(192)),
        v.description(
          "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
        ),
      ),
    ),
    includeResultMetadata: v.optional(
      v.pipe(
        v.boolean(),
        v.description('A value that indicates whether to include metadata in the results.'),
      ),
    ),
    continueAfterTimeout: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '<p>A value that indicates whether to continue running the statement after the call times out. By default, the statement stops running when the call times out.</p> <note> <p>For DDL statements, we recommend continuing to run the statement after the call times out. When a DDL statement terminates before it is finished running, it can result in errors and possibly corrupted data structures.</p> </note>',
        ),
      ),
    ),
    resultSetOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            decimalReturnType: v.intersect([
              DecimalReturnTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A value that indicates how a field of <code>DECIMAL</code> type is represented in the response. The value of <code>STRING</code>, the default, specifies that it is converted to a String value. The value of <code>DOUBLE_OR_LONG</code> specifies that it is converted to a Long value if its scale is 0, or to a Double value otherwise.</p> <note> <p>Conversion to Double or Long can result in roundoff errors due to precision loss. We recommend converting to String, especially when working with currency values.</p> </note>',
                ),
              ),
            ]),
            longReturnType: v.intersect([
              LongReturnTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A value that indicates how a field of <code>LONG</code> type is represented. Allowed values are <code>LONG</code> and <code>STRING</code>. The default is <code>LONG</code>. Specify <code>STRING</code> if the length or precision of numeric values might cause truncation or rounding errors. ',
                ),
              ),
            ]),
          }),
        ),
        v.description('Options that control how the result set is returned.'),
      ),
    ),
    formatRecordsAs: v.optional(
      v.pipe(
        v.picklist(['NONE', 'JSON']),
        v.description(
          '<p>A value that indicates whether to format the result set as a single JSON string. This parameter only applies to <code>SELECT</code> statements and is ignored for other types of statements. Allowed values are <code>NONE</code> and <code>JSON</code>. The default value is <code>NONE</code>. The result is returned in the <code>formattedRecords</code> field.</p> <p>For usage information about the JSON format for result sets, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        ),
      ),
    ),
  }),
  response: ExecuteStatementResponseSchema,
})

export const postRollbackTransactionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
      v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
    ),
    secretArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
      v.description('The name or ARN of the secret that enables access to the DB cluster.'),
    ),
    transactionId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(192)),
      v.description('The identifier of the transaction to roll back.'),
    ),
  }),
  response: RollbackTransactionResponseSchema,
})

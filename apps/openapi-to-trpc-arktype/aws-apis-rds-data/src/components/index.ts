import { type, scope } from 'arktype'

export const BoxedBooleanSchema = type('boolean')

export type BoxedBooleanSchema = typeof BoxedBooleanSchema.infer

export const BoxedLongSchema = type('number.integer')

export type BoxedLongSchema = typeof BoxedLongSchema.infer

export const BoxedDoubleSchema = type('number')

export type BoxedDoubleSchema = typeof BoxedDoubleSchema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const BlobSchema = type('string')

export type BlobSchema = typeof BlobSchema.infer

export const BooleanArraySchema = type(BoxedBooleanSchema)
  .array()
  .describe(
    '<p>An array of Boolean values.</p> <note> <p>Some array entries can be null.</p> </note>',
  )

export type BooleanArraySchema = typeof BooleanArraySchema.infer

export const LongArraySchema = type(BoxedLongSchema)
  .array()
  .describe('<p>An array of integers.</p> <note> <p>Some array entries can be null.</p> </note>')

export type LongArraySchema = typeof LongArraySchema.infer

export const DoubleArraySchema = type(BoxedDoubleSchema)
  .array()
  .describe(
    '<p>An array of floating-point numbers.</p> <note> <p>Some array entries can be null.</p> </note>',
  )

export type DoubleArraySchema = typeof DoubleArraySchema.infer

export const StringArraySchema = type(StringSchema)
  .array()
  .describe('<p>An array of strings.</p> <note> <p>Some array entries can be null.</p> </note>')

export type StringArraySchema = typeof StringArraySchema.infer

export const ArrayValueSchema = scope({
  BooleanArraySchema: BooleanArraySchema,
  LongArraySchema: LongArraySchema,
  DoubleArraySchema: DoubleArraySchema,
  StringArraySchema: StringArraySchema,
  ArrayValueSchema: [
    {
      'booleanValues?': [
        'BooleanArraySchema',
        '&',
        ['unknown', '@', 'An array of Boolean values.'],
      ],
      'longValues?': ['LongArraySchema', '&', ['unknown', '@', 'An array of integers.']],
      'doubleValues?': [
        'DoubleArraySchema',
        '&',
        ['unknown', '@', 'An array of floating-point numbers.'],
      ],
      'stringValues?': ['StringArraySchema', '&', ['unknown', '@', 'An array of strings.']],
      'arrayValues?': ['ArrayOfArraySchema', '&', ['unknown', '@', 'An array of arrays.']],
    },
    '@',
    'Contains an array.',
  ],
  ArrayOfArraySchema: [
    'ArrayValueSchema[]',
    '@',
    '<p>An array of arrays.</p> <note> <p>Some array entries can be null.</p> </note>',
  ],
}).export().ArrayValueSchema

export type ArrayValueSchema = typeof ArrayValueSchema.infer

export const ArrayOfArraySchema = scope({
  BooleanArraySchema: BooleanArraySchema,
  LongArraySchema: LongArraySchema,
  DoubleArraySchema: DoubleArraySchema,
  StringArraySchema: StringArraySchema,
  ArrayValueSchema: [
    {
      'booleanValues?': [
        'BooleanArraySchema',
        '&',
        ['unknown', '@', 'An array of Boolean values.'],
      ],
      'longValues?': ['LongArraySchema', '&', ['unknown', '@', 'An array of integers.']],
      'doubleValues?': [
        'DoubleArraySchema',
        '&',
        ['unknown', '@', 'An array of floating-point numbers.'],
      ],
      'stringValues?': ['StringArraySchema', '&', ['unknown', '@', 'An array of strings.']],
      'arrayValues?': ['ArrayOfArraySchema', '&', ['unknown', '@', 'An array of arrays.']],
    },
    '@',
    'Contains an array.',
  ],
  ArrayOfArraySchema: [
    'ArrayValueSchema[]',
    '@',
    '<p>An array of arrays.</p> <note> <p>Some array entries can be null.</p> </note>',
  ],
}).export().ArrayOfArraySchema

export type ArrayOfArraySchema = typeof ArrayOfArraySchema.infer

export const FieldSchema = type({
  'isNull?': type(BoxedBooleanSchema).and(type('unknown').describe('A NULL value.')),
  'booleanValue?': type(BoxedBooleanSchema).and(
    type('unknown').describe('A value of Boolean data type.'),
  ),
  'longValue?': type(BoxedLongSchema).and(type('unknown').describe('A value of long data type.')),
  'doubleValue?': type(BoxedDoubleSchema).and(
    type('unknown').describe('A value of double data type.'),
  ),
  'stringValue?': type(StringSchema).and(type('unknown').describe('A value of string data type.')),
  'blobValue?': type(BlobSchema).and(type('unknown').describe('A value of BLOB data type.')),
  'arrayValue?': type(ArrayValueSchema).and(type('unknown').describe('An array of values.')),
}).describe('Contains a value.')

export type FieldSchema = typeof FieldSchema.infer

export const FieldListSchema = type(FieldSchema).array()

export type FieldListSchema = typeof FieldListSchema.infer

export const UpdateResultSchema = type({
  'generatedFields?': type(FieldListSchema).and(
    type('unknown').describe('Values for fields generated during the request.'),
  ),
}).describe('The response elements represent the results of an update.')

export type UpdateResultSchema = typeof UpdateResultSchema.infer

export const UpdateResultsSchema = type(UpdateResultSchema).array()

export type UpdateResultsSchema = typeof UpdateResultsSchema.infer

export const BatchExecuteStatementResponseSchema = type({
  'updateResults?': type(UpdateResultsSchema).and(
    type('unknown').describe('The execution results of each batch entry.'),
  ),
}).describe('The response elements represent the output of a SQL statement over an array of data.')

export type BatchExecuteStatementResponseSchema = typeof BatchExecuteStatementResponseSchema.infer

export const ParameterNameSchema = type('string')

export type ParameterNameSchema = typeof ParameterNameSchema.infer

export const TypeHintSchema = type("'JSON' | 'UUID' | 'TIMESTAMP' | 'DATE' | 'TIME' | 'DECIMAL'")

export type TypeHintSchema = typeof TypeHintSchema.infer

export const SqlParameterSchema = type({
  'name?': type(ParameterNameSchema).and(type('unknown').describe('The name of the parameter.')),
  'value?': type(FieldSchema).and(type('unknown').describe('The value of the parameter.')),
  'typeHint?': type(TypeHintSchema).and(
    type('unknown').describe(
      '<p>A hint that specifies the correct object type for data type mapping. Possible values are as follows:</p> <ul> <li> <p> <code>DATE</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>DATE</code> type to the database. The accepted format is <code>YYYY-MM-DD</code>.</p> </li> <li> <p> <code>DECIMAL</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>DECIMAL</code> type to the database.</p> </li> <li> <p> <code>JSON</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>JSON</code> type to the database.</p> </li> <li> <p> <code>TIME</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>TIME</code> type to the database. The accepted format is <code>HH:MM:SS[.FFF]</code>.</p> </li> <li> <p> <code>TIMESTAMP</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>TIMESTAMP</code> type to the database. The accepted format is <code>YYYY-MM-DD HH:MM:SS[.FFF]</code>.</p> </li> <li> <p> <code>UUID</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>UUID</code> type to the database. </p> </li> </ul>',
    ),
  ),
}).describe('A parameter used in a SQL statement.')

export type SqlParameterSchema = typeof SqlParameterSchema.infer

export const SqlParametersListSchema = type(SqlParameterSchema).array()

export type SqlParametersListSchema = typeof SqlParametersListSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestExceptionSchema = typeof BadRequestExceptionSchema.infer

export const StatementTimeoutExceptionSchema = type('unknown')

export type StatementTimeoutExceptionSchema = typeof StatementTimeoutExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorExceptionSchema = typeof InternalServerErrorExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenExceptionSchema = typeof ForbiddenExceptionSchema.infer

export const ServiceUnavailableErrorSchema = type('unknown')

export type ServiceUnavailableErrorSchema = typeof ServiceUnavailableErrorSchema.infer

export const IdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))

export type IdSchema = typeof IdSchema.infer

export const BeginTransactionResponseSchema = type({
  'transactionId?': type(IdSchema).and(
    type('unknown').describe('The transaction ID of the transaction started by the call.'),
  ),
}).describe('The response elements represent the output of a request to start a SQL transaction.')

export type BeginTransactionResponseSchema = typeof BeginTransactionResponseSchema.infer

export const TransactionStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TransactionStatusSchema = typeof TransactionStatusSchema.infer

export const CommitTransactionResponseSchema = type({
  'transactionStatus?': type(TransactionStatusSchema).and(
    type('unknown').describe('The status of the commit operation.'),
  ),
}).describe('The response elements represent the output of a commit transaction request.')

export type CommitTransactionResponseSchema = typeof CommitTransactionResponseSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundExceptionSchema = typeof NotFoundExceptionSchema.infer

export const LongSchema = type('number.integer')

export type LongSchema = typeof LongSchema.infer

export const IntegerSchema = type('number.integer')

export type IntegerSchema = typeof IntegerSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const ColumnMetadataSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The name of the column.')),
  'type?': type(IntegerSchema).and(type('unknown').describe('The type of the column.')),
  'typeName?': type(StringSchema).and(
    type('unknown').describe('The database-specific data type of the column.'),
  ),
  'label?': type(StringSchema).and(type('unknown').describe('The label for the column.')),
  'schemaName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the schema that owns the table that includes the column.',
    ),
  ),
  'tableName?': type(StringSchema).and(
    type('unknown').describe('The name of the table that includes the column.'),
  ),
  'isAutoIncrement?': type(BooleanSchema).and(
    type('unknown').describe('A value that indicates whether the column increments automatically.'),
  ),
  'isSigned?': type(BooleanSchema).and(
    type('unknown').describe('A value that indicates whether an integer column is signed.'),
  ),
  'isCurrency?': type(BooleanSchema).and(
    type('unknown').describe('A value that indicates whether the column contains currency values.'),
  ),
  'isCaseSensitive?': type(BooleanSchema).and(
    type('unknown').describe('A value that indicates whether the column is case-sensitive.'),
  ),
  'nullable?': type(IntegerSchema).and(
    type('unknown').describe('A value that indicates whether the column is nullable.'),
  ),
  'precision?': type(IntegerSchema).and(
    type('unknown').describe('The precision value of a decimal number column.'),
  ),
  'scale?': type(IntegerSchema).and(
    type('unknown').describe('The scale value of a decimal number column.'),
  ),
  'arrayBaseColumnType?': type(IntegerSchema).and(
    type('unknown').describe('The type of the column.'),
  ),
}).describe('Contains the metadata for a column.')

export type ColumnMetadataSchema = typeof ColumnMetadataSchema.infer

export const MetadataSchema = type(ColumnMetadataSchema).array()

export type MetadataSchema = typeof MetadataSchema.infer

export const ResultSetMetadataSchema = type({
  'columnCount?': type(LongSchema).and(
    type('unknown').describe('The number of columns in the result set.'),
  ),
  'columnMetadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata of the columns in the result set.'),
  ),
}).describe('The metadata of the result set returned by a SQL statement.')

export type ResultSetMetadataSchema = typeof ResultSetMetadataSchema.infer

export const BoxedIntegerSchema = type('number.integer')

export type BoxedIntegerSchema = typeof BoxedIntegerSchema.infer

export const BoxedFloatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type BoxedFloatSchema = typeof BoxedFloatSchema.infer

export const ValueSchema = scope({
  BoxedBooleanSchema: BoxedBooleanSchema,
  BoxedLongSchema: BoxedLongSchema,
  BoxedIntegerSchema: BoxedIntegerSchema,
  BoxedDoubleSchema: BoxedDoubleSchema,
  BoxedFloatSchema: BoxedFloatSchema,
  StringSchema: StringSchema,
  BlobSchema: BlobSchema,
  StructValueSchema: [
    {
      'attributes?': [
        'ArrayValueListSchema',
        '&',
        ['unknown', '@', 'The attributes returned in the record.'],
      ],
    },
    '@',
    '<p>A structure value returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
  ],
  ValueSchema: [
    {
      'isNull?': ['BoxedBooleanSchema', '&', ['unknown', '@', 'A NULL value.']],
      'bitValue?': [
        'BoxedBooleanSchema',
        '&',
        ['unknown', '@', 'A value for a column of BIT data type.'],
      ],
      'bigIntValue?': [
        'BoxedLongSchema',
        '&',
        ['unknown', '@', 'A value for a column of big integer data type.'],
      ],
      'intValue?': [
        'BoxedIntegerSchema',
        '&',
        ['unknown', '@', 'A value for a column of integer data type.'],
      ],
      'doubleValue?': [
        'BoxedDoubleSchema',
        '&',
        ['unknown', '@', 'A value for a column of double data type.'],
      ],
      'realValue?': [
        'BoxedFloatSchema',
        '&',
        ['unknown', '@', 'A value for a column of real data type.'],
      ],
      'stringValue?': [
        'StringSchema',
        '&',
        ['unknown', '@', 'A value for a column of string data type.'],
      ],
      'blobValue?': [
        'BlobSchema',
        '&',
        ['unknown', '@', 'A value for a column of BLOB data type.'],
      ],
      'arrayValues?': ['ArrayValueListSchema', '&', ['unknown', '@', 'An array of column values.']],
      'structValue?': [
        'StructValueSchema',
        '&',
        ['unknown', '@', 'A value for a column of STRUCT data type.'],
      ],
    },
    '@',
    '<p>Contains the value of a column.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
  ],
  ArrayValueListSchema: 'ValueSchema[]',
}).export().ValueSchema

export type ValueSchema = typeof ValueSchema.infer

export const ArrayValueListSchema = scope({
  BoxedBooleanSchema: BoxedBooleanSchema,
  BoxedLongSchema: BoxedLongSchema,
  BoxedIntegerSchema: BoxedIntegerSchema,
  BoxedDoubleSchema: BoxedDoubleSchema,
  BoxedFloatSchema: BoxedFloatSchema,
  StringSchema: StringSchema,
  BlobSchema: BlobSchema,
  StructValueSchema: [
    {
      'attributes?': [
        'ArrayValueListSchema',
        '&',
        ['unknown', '@', 'The attributes returned in the record.'],
      ],
    },
    '@',
    '<p>A structure value returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
  ],
  ValueSchema: [
    {
      'isNull?': ['BoxedBooleanSchema', '&', ['unknown', '@', 'A NULL value.']],
      'bitValue?': [
        'BoxedBooleanSchema',
        '&',
        ['unknown', '@', 'A value for a column of BIT data type.'],
      ],
      'bigIntValue?': [
        'BoxedLongSchema',
        '&',
        ['unknown', '@', 'A value for a column of big integer data type.'],
      ],
      'intValue?': [
        'BoxedIntegerSchema',
        '&',
        ['unknown', '@', 'A value for a column of integer data type.'],
      ],
      'doubleValue?': [
        'BoxedDoubleSchema',
        '&',
        ['unknown', '@', 'A value for a column of double data type.'],
      ],
      'realValue?': [
        'BoxedFloatSchema',
        '&',
        ['unknown', '@', 'A value for a column of real data type.'],
      ],
      'stringValue?': [
        'StringSchema',
        '&',
        ['unknown', '@', 'A value for a column of string data type.'],
      ],
      'blobValue?': [
        'BlobSchema',
        '&',
        ['unknown', '@', 'A value for a column of BLOB data type.'],
      ],
      'arrayValues?': ['ArrayValueListSchema', '&', ['unknown', '@', 'An array of column values.']],
      'structValue?': [
        'StructValueSchema',
        '&',
        ['unknown', '@', 'A value for a column of STRUCT data type.'],
      ],
    },
    '@',
    '<p>Contains the value of a column.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
  ],
  ArrayValueListSchema: 'ValueSchema[]',
}).export().ArrayValueListSchema

export type ArrayValueListSchema = typeof ArrayValueListSchema.infer

export const StructValueSchema = scope({
  BoxedBooleanSchema: BoxedBooleanSchema,
  BoxedLongSchema: BoxedLongSchema,
  BoxedIntegerSchema: BoxedIntegerSchema,
  BoxedDoubleSchema: BoxedDoubleSchema,
  BoxedFloatSchema: BoxedFloatSchema,
  StringSchema: StringSchema,
  BlobSchema: BlobSchema,
  StructValueSchema: [
    {
      'attributes?': [
        'ArrayValueListSchema',
        '&',
        ['unknown', '@', 'The attributes returned in the record.'],
      ],
    },
    '@',
    '<p>A structure value returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
  ],
  ValueSchema: [
    {
      'isNull?': ['BoxedBooleanSchema', '&', ['unknown', '@', 'A NULL value.']],
      'bitValue?': [
        'BoxedBooleanSchema',
        '&',
        ['unknown', '@', 'A value for a column of BIT data type.'],
      ],
      'bigIntValue?': [
        'BoxedLongSchema',
        '&',
        ['unknown', '@', 'A value for a column of big integer data type.'],
      ],
      'intValue?': [
        'BoxedIntegerSchema',
        '&',
        ['unknown', '@', 'A value for a column of integer data type.'],
      ],
      'doubleValue?': [
        'BoxedDoubleSchema',
        '&',
        ['unknown', '@', 'A value for a column of double data type.'],
      ],
      'realValue?': [
        'BoxedFloatSchema',
        '&',
        ['unknown', '@', 'A value for a column of real data type.'],
      ],
      'stringValue?': [
        'StringSchema',
        '&',
        ['unknown', '@', 'A value for a column of string data type.'],
      ],
      'blobValue?': [
        'BlobSchema',
        '&',
        ['unknown', '@', 'A value for a column of BLOB data type.'],
      ],
      'arrayValues?': ['ArrayValueListSchema', '&', ['unknown', '@', 'An array of column values.']],
      'structValue?': [
        'StructValueSchema',
        '&',
        ['unknown', '@', 'A value for a column of STRUCT data type.'],
      ],
    },
    '@',
    '<p>Contains the value of a column.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
  ],
  ArrayValueListSchema: 'ValueSchema[]',
}).export().StructValueSchema

export type StructValueSchema = typeof StructValueSchema.infer

export const RowSchema = type(ValueSchema).array()

export type RowSchema = typeof RowSchema.infer

export const RecordSchema = type({
  'values?': type(RowSchema).and(type('unknown').describe('The values returned in the record.')),
}).describe(
  '<p>A record returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
)

export type RecordSchema = typeof RecordSchema.infer

export const RecordsSchema = type(RecordSchema).array()

export type RecordsSchema = typeof RecordsSchema.infer

export const ResultFrameSchema = type({
  'resultSetMetadata?': type(ResultSetMetadataSchema).and(
    type('unknown').describe('The result-set metadata in the result set.'),
  ),
  'records?': type(RecordsSchema).and(type('unknown').describe('The records in the result set.')),
}).describe(
  '<p>The result set returned by a SQL statement.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
)

export type ResultFrameSchema = typeof ResultFrameSchema.infer

export const RecordsUpdatedSchema = type('number.integer')

export type RecordsUpdatedSchema = typeof RecordsUpdatedSchema.infer

export const SqlStatementResultSchema = type({
  'resultFrame?': type(ResultFrameSchema).and(
    type('unknown').describe('The result set of the SQL statement.'),
  ),
  'numberOfRecordsUpdated?': type(RecordsUpdatedSchema).and(
    type('unknown').describe('The number of records updated by a SQL statement.'),
  ),
}).describe(
  '<p>The result of a SQL statement.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
)

export type SqlStatementResultSchema = typeof SqlStatementResultSchema.infer

export const SqlStatementResultsSchema = type(SqlStatementResultSchema).array()

export type SqlStatementResultsSchema = typeof SqlStatementResultsSchema.infer

export const ExecuteSqlResponseSchema = type({
  'sqlStatementResults?': type(SqlStatementResultsSchema).and(
    type('unknown').describe('The results of the SQL statement or statements.'),
  ),
}).describe(
  'The response elements represent the output of a request to run one or more SQL statements.',
)

export type ExecuteSqlResponseSchema = typeof ExecuteSqlResponseSchema.infer

export const SqlRecordsSchema = type(FieldListSchema).array()

export type SqlRecordsSchema = typeof SqlRecordsSchema.infer

export const FormattedSqlRecordsSchema = type('string')

export type FormattedSqlRecordsSchema = typeof FormattedSqlRecordsSchema.infer

export const ExecuteStatementResponseSchema = type({
  'records?': type(SqlRecordsSchema).and(
    type('unknown').describe(
      'The records returned by the SQL statement. This field is blank if the <code>formatRecordsAs</code> parameter is set to <code>JSON</code>.',
    ),
  ),
  'columnMetadata?': type(MetadataSchema).and(
    type('unknown').describe(
      'Metadata for the columns included in the results. This field is blank if the <code>formatRecordsAs</code> parameter is set to <code>JSON</code>.',
    ),
  ),
  'numberOfRecordsUpdated?': type(RecordsUpdatedSchema).and(
    type('unknown').describe('The number of records updated by the request.'),
  ),
  'generatedFields?': type(FieldListSchema).and(
    type('unknown').describe(
      "<p>Values for fields generated during a DML request.</p> <pre><code> &lt;note&gt; &lt;p&gt;The &lt;code&gt;generatedFields&lt;/code&gt; data isn't supported by Aurora PostgreSQL. To get the values of generated fields, use the &lt;code&gt;RETURNING&lt;/code&gt; clause. For more information, see &lt;a href=&quot;https://www.postgresql.org/docs/10/dml-returning.html&quot;&gt;Returning Data From Modified Rows&lt;/a&gt; in the PostgreSQL documentation.&lt;/p&gt; &lt;/note&gt; </code></pre>",
    ),
  ),
  'formattedRecords?': type(FormattedSqlRecordsSchema).and(
    type('unknown').describe(
      '<p>A string value that represents the result set of a <code>SELECT</code> statement in JSON format. This value is only present when the <code>formatRecordsAs</code> parameter is set to <code>JSON</code>.</p> <p>The size limit for this field is currently 10 MB. If the JSON-formatted string representing the result set requires more than 10 MB, the call returns an error.</p>',
    ),
  ),
}).describe(
  'The response elements represent the output of a request to run a SQL statement against a database.',
)

export type ExecuteStatementResponseSchema = typeof ExecuteStatementResponseSchema.infer

export const DecimalReturnTypeSchema = type("'STRING' | 'DOUBLE_OR_LONG'")

export type DecimalReturnTypeSchema = typeof DecimalReturnTypeSchema.infer

export const LongReturnTypeSchema = type("'STRING' | 'LONG'")

export type LongReturnTypeSchema = typeof LongReturnTypeSchema.infer

export const RollbackTransactionResponseSchema = type({
  'transactionStatus?': type(TransactionStatusSchema).and(
    type('unknown').describe('The status of the rollback operation.'),
  ),
}).describe(
  'The response elements represent the output of a request to perform a rollback of a transaction.',
)

export type RollbackTransactionResponseSchema = typeof RollbackTransactionResponseSchema.infer

export const ArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ArnSchema = typeof ArnSchema.infer

export const SqlStatementSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))

export type SqlStatementSchema = typeof SqlStatementSchema.infer

export const DbNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DbNameSchema = typeof DbNameSchema.infer

export const SqlParameterSetsSchema = type(SqlParametersListSchema).array()

export type SqlParameterSetsSchema = typeof SqlParameterSetsSchema.infer

export const BatchExecuteStatementRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
  ),
  secretArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
    ),
  ),
  sql: type(SqlStatementSchema).and(
    type('unknown').describe(
      "The SQL statement to run. Don't include a semicolon (;) at the end of the SQL statement.",
    ),
  ),
  'database?': type(DbNameSchema).and(type('unknown').describe('The name of the database.')),
  'schema?': type(DbNameSchema).and(
    type('unknown').describe(
      "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
    ),
  ),
  'parameterSets?': type(SqlParameterSetsSchema).and(
    type('unknown').describe(
      '<p>The parameter set for the batch operation.</p> <p>The SQL statement is executed as many times as the number of parameter sets provided. To execute a SQL statement with no parameters, use one of the following options:</p> <ul> <li> <p>Specify one or more empty parameter sets.</p> </li> <li> <p>Use the <code>ExecuteStatement</code> operation instead of the <code>BatchExecuteStatement</code> operation.</p> </li> </ul> <note> <p>Array parameters are not supported.</p> </note>',
    ),
  ),
  'transactionId?': type(IdSchema).and(
    type('unknown').describe(
      "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
    ),
  ),
}).describe('The request parameters represent the input of a SQL statement over an array of data.')

export type BatchExecuteStatementRequestSchema = typeof BatchExecuteStatementRequestSchema.infer

export const BeginTransactionRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
  ),
  secretArn: type(ArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the secret that enables access to the DB cluster.',
    ),
  ),
  'database?': type(DbNameSchema).and(type('unknown').describe('The name of the database.')),
  'schema?': type(DbNameSchema).and(type('unknown').describe('The name of the database schema.')),
}).describe('The request parameters represent the input of a request to start a SQL transaction.')

export type BeginTransactionRequestSchema = typeof BeginTransactionRequestSchema.infer

export const CommitTransactionRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
  ),
  secretArn: type(ArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the secret that enables access to the DB cluster.',
    ),
  ),
  transactionId: type(IdSchema).and(
    type('unknown').describe('The identifier of the transaction to end and commit.'),
  ),
}).describe('The request parameters represent the input of a commit transaction request.')

export type CommitTransactionRequestSchema = typeof CommitTransactionRequestSchema.infer

export const ExecuteSqlRequestSchema = type({
  dbClusterOrInstanceArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the Aurora Serverless DB cluster.'),
  ),
  awsSecretStoreArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
    ),
  ),
  sqlStatements: type(SqlStatementSchema).and(
    type('unknown').describe(
      '<p>One or more SQL statements to run on the DB cluster.</p> <p>You can separate SQL statements from each other with a semicolon (;). Any valid SQL statement is permitted, including data definition, data manipulation, and commit statements. </p>',
    ),
  ),
  'database?': type(DbNameSchema).and(type('unknown').describe('The name of the database.')),
  'schema?': type(DbNameSchema).and(type('unknown').describe('The name of the database schema.')),
}).describe(
  'The request parameters represent the input of a request to run one or more SQL statements.',
)

export type ExecuteSqlRequestSchema = typeof ExecuteSqlRequestSchema.infer

export const ResultSetOptionsSchema = type({
  'decimalReturnType?': type(DecimalReturnTypeSchema).and(
    type('unknown').describe(
      '<p>A value that indicates how a field of <code>DECIMAL</code> type is represented in the response. The value of <code>STRING</code>, the default, specifies that it is converted to a String value. The value of <code>DOUBLE_OR_LONG</code> specifies that it is converted to a Long value if its scale is 0, or to a Double value otherwise.</p> <note> <p>Conversion to Double or Long can result in roundoff errors due to precision loss. We recommend converting to String, especially when working with currency values.</p> </note>',
    ),
  ),
  'longReturnType?': type(LongReturnTypeSchema).and(
    type('unknown').describe(
      'A value that indicates how a field of <code>LONG</code> type is represented. Allowed values are <code>LONG</code> and <code>STRING</code>. The default is <code>LONG</code>. Specify <code>STRING</code> if the length or precision of numeric values might cause truncation or rounding errors. ',
    ),
  ),
}).describe('Options that control how the result set is returned.')

export type ResultSetOptionsSchema = typeof ResultSetOptionsSchema.infer

export const RecordsFormatTypeSchema = type("'NONE' | 'JSON'")

export type RecordsFormatTypeSchema = typeof RecordsFormatTypeSchema.infer

export const ExecuteStatementRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
  ),
  secretArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
    ),
  ),
  sql: type(SqlStatementSchema).and(type('unknown').describe('The SQL statement to run.')),
  'database?': type(DbNameSchema).and(type('unknown').describe('The name of the database.')),
  'schema?': type(DbNameSchema).and(
    type('unknown').describe(
      "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
    ),
  ),
  'parameters?': type(SqlParametersListSchema).and(
    type('unknown').describe(
      '<p>The parameters for the SQL statement.</p> <note> <p>Array parameters are not supported.</p> </note>',
    ),
  ),
  'transactionId?': type(IdSchema).and(
    type('unknown').describe(
      "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
    ),
  ),
  'includeResultMetadata?': type(BooleanSchema).and(
    type('unknown').describe('A value that indicates whether to include metadata in the results.'),
  ),
  'continueAfterTimeout?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A value that indicates whether to continue running the statement after the call times out. By default, the statement stops running when the call times out.</p> <note> <p>For DDL statements, we recommend continuing to run the statement after the call times out. When a DDL statement terminates before it is finished running, it can result in errors and possibly corrupted data structures.</p> </note>',
    ),
  ),
  'resultSetOptions?': type(ResultSetOptionsSchema).and(
    type('unknown').describe('Options that control how the result set is returned.'),
  ),
  'formatRecordsAs?': type(RecordsFormatTypeSchema).and(
    type('unknown').describe(
      '<p>A value that indicates whether to format the result set as a single JSON string. This parameter only applies to <code>SELECT</code> statements and is ignored for other types of statements. Allowed values are <code>NONE</code> and <code>JSON</code>. The default value is <code>NONE</code>. The result is returned in the <code>formattedRecords</code> field.</p> <p>For usage information about the JSON format for result sets, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API</a> in the <i>Amazon Aurora User Guide</i>.</p>',
    ),
  ),
}).describe(
  'The request parameters represent the input of a request to run a SQL statement against a database.',
)

export type ExecuteStatementRequestSchema = typeof ExecuteStatementRequestSchema.infer

export const RollbackTransactionRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
  ),
  secretArn: type(ArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the secret that enables access to the DB cluster.',
    ),
  ),
  transactionId: type(IdSchema).and(
    type('unknown').describe('The identifier of the transaction to roll back.'),
  ),
}).describe(
  'The request parameters represent the input of a request to perform a rollback of a transaction.',
)

export type RollbackTransactionRequestSchema = typeof RollbackTransactionRequestSchema.infer

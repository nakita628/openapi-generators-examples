import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const BoxedBooleanSchema = Type.Boolean({ ref: 'BoxedBoolean' })

export type BoxedBoolean = Static<typeof BoxedBooleanSchema>

export const BoxedLongSchema = Type.Integer({ ref: 'BoxedLong' })

export type BoxedLong = Static<typeof BoxedLongSchema>

export const BoxedDoubleSchema = Type.Number({ ref: 'BoxedDouble' })

export type BoxedDouble = Static<typeof BoxedDoubleSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const BlobSchema = Type.String({ ref: 'Blob' })

export type Blob = Static<typeof BlobSchema>

export const BooleanArraySchema = Type.Array(BoxedBooleanSchema, {
  ref: 'BooleanArray',
  description:
    '<p>An array of Boolean values.</p> <note> <p>Some array entries can be null.</p> </note>',
})

export type BooleanArray = Static<typeof BooleanArraySchema>

export const LongArraySchema = Type.Array(BoxedLongSchema, {
  ref: 'LongArray',
  description: '<p>An array of integers.</p> <note> <p>Some array entries can be null.</p> </note>',
})

export type LongArray = Static<typeof LongArraySchema>

export const DoubleArraySchema = Type.Array(BoxedDoubleSchema, {
  ref: 'DoubleArray',
  description:
    '<p>An array of floating-point numbers.</p> <note> <p>Some array entries can be null.</p> </note>',
})

export type DoubleArray = Static<typeof DoubleArraySchema>

export const StringArraySchema = Type.Array(StringSchema, {
  ref: 'StringArray',
  description: '<p>An array of strings.</p> <note> <p>Some array entries can be null.</p> </note>',
})

export type StringArray = Static<typeof StringArraySchema>

export const ArrayValueSchema = Type.Cyclic(
  {
    ArrayOfArraySchema: Type.Array(Type.Ref('ArrayValueSchema'), {
      description:
        '<p>An array of arrays.</p> <note> <p>Some array entries can be null.</p> </note>',
    }),
    ArrayValueSchema: Type.Object(
      {
        booleanValues: Type.Optional(
          Type.Intersect([
            BooleanArraySchema,
            Type.Any({ description: 'An array of Boolean values.' }),
          ]),
        ),
        longValues: Type.Optional(
          Type.Intersect([LongArraySchema, Type.Any({ description: 'An array of integers.' })]),
        ),
        doubleValues: Type.Optional(
          Type.Intersect([
            DoubleArraySchema,
            Type.Any({ description: 'An array of floating-point numbers.' }),
          ]),
        ),
        stringValues: Type.Optional(
          Type.Intersect([StringArraySchema, Type.Any({ description: 'An array of strings.' })]),
        ),
        arrayValues: Type.Optional(
          Type.Intersect([
            Type.Ref('ArrayOfArraySchema'),
            Type.Any({ description: 'An array of arrays.' }),
          ]),
        ),
      },
      { description: 'Contains an array.' },
    ),
  },
  'ArrayValueSchema',
  { ref: 'ArrayValue' },
)

export type ArrayValue = Static<typeof ArrayValueSchema>

export const ArrayOfArraySchema = Type.Cyclic(
  {
    ArrayValueSchema: Type.Object(
      {
        booleanValues: Type.Optional(
          Type.Intersect([
            BooleanArraySchema,
            Type.Any({ description: 'An array of Boolean values.' }),
          ]),
        ),
        longValues: Type.Optional(
          Type.Intersect([LongArraySchema, Type.Any({ description: 'An array of integers.' })]),
        ),
        doubleValues: Type.Optional(
          Type.Intersect([
            DoubleArraySchema,
            Type.Any({ description: 'An array of floating-point numbers.' }),
          ]),
        ),
        stringValues: Type.Optional(
          Type.Intersect([StringArraySchema, Type.Any({ description: 'An array of strings.' })]),
        ),
        arrayValues: Type.Optional(
          Type.Intersect([
            Type.Ref('ArrayOfArraySchema'),
            Type.Any({ description: 'An array of arrays.' }),
          ]),
        ),
      },
      { description: 'Contains an array.' },
    ),
    ArrayOfArraySchema: Type.Array(Type.Ref('ArrayValueSchema'), {
      description:
        '<p>An array of arrays.</p> <note> <p>Some array entries can be null.</p> </note>',
    }),
  },
  'ArrayOfArraySchema',
  { ref: 'ArrayOfArray' },
)

export type ArrayOfArray = Static<typeof ArrayOfArraySchema>

export const FieldSchema = Type.Object(
  {
    isNull: Type.Optional(
      Type.Intersect([BoxedBooleanSchema, Type.Any({ description: 'A NULL value.' })]),
    ),
    booleanValue: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({ description: 'A value of Boolean data type.' }),
      ]),
    ),
    longValue: Type.Optional(
      Type.Intersect([BoxedLongSchema, Type.Any({ description: 'A value of long data type.' })]),
    ),
    doubleValue: Type.Optional(
      Type.Intersect([
        BoxedDoubleSchema,
        Type.Any({ description: 'A value of double data type.' }),
      ]),
    ),
    stringValue: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A value of string data type.' })]),
    ),
    blobValue: Type.Optional(
      Type.Intersect([BlobSchema, Type.Any({ description: 'A value of BLOB data type.' })]),
    ),
    arrayValue: Type.Optional(
      Type.Intersect([ArrayValueSchema, Type.Any({ description: 'An array of values.' })]),
    ),
  },
  { ref: 'Field', description: 'Contains a value.' },
)

export type Field = Static<typeof FieldSchema>

export const FieldListSchema = Type.Array(FieldSchema, { ref: 'FieldList' })

export type FieldList = Static<typeof FieldListSchema>

export const UpdateResultSchema = Type.Object(
  {
    generatedFields: Type.Optional(
      Type.Intersect([
        FieldListSchema,
        Type.Any({ description: 'Values for fields generated during the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateResult', description: 'The response elements represent the results of an update.' },
)

export type UpdateResult = Static<typeof UpdateResultSchema>

export const UpdateResultsSchema = Type.Array(UpdateResultSchema, { ref: 'UpdateResults' })

export type UpdateResults = Static<typeof UpdateResultsSchema>

export const BatchExecuteStatementResponseSchema = Type.Object(
  {
    updateResults: Type.Optional(
      Type.Intersect([
        UpdateResultsSchema,
        Type.Any({ description: 'The execution results of each batch entry.' }),
      ]),
    ),
  },
  {
    ref: 'BatchExecuteStatementResponse',
    description:
      'The response elements represent the output of a SQL statement over an array of data.',
  },
)

export type BatchExecuteStatementResponse = Static<typeof BatchExecuteStatementResponseSchema>

export const ParameterNameSchema = Type.String({ ref: 'ParameterName' })

export type ParameterName = Static<typeof ParameterNameSchema>

export const TypeHintSchema = Type.Union(
  [
    Type.Literal('JSON'),
    Type.Literal('UUID'),
    Type.Literal('TIMESTAMP'),
    Type.Literal('DATE'),
    Type.Literal('TIME'),
    Type.Literal('DECIMAL'),
  ],
  { ref: 'TypeHint' },
)

export type TypeHint = Static<typeof TypeHintSchema>

export const SqlParameterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({ description: 'The name of the parameter.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([FieldSchema, Type.Any({ description: 'The value of the parameter.' })]),
    ),
    typeHint: Type.Optional(
      Type.Intersect([
        TypeHintSchema,
        Type.Any({
          description:
            '<p>A hint that specifies the correct object type for data type mapping. Possible values are as follows:</p> <ul> <li> <p> <code>DATE</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>DATE</code> type to the database. The accepted format is <code>YYYY-MM-DD</code>.</p> </li> <li> <p> <code>DECIMAL</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>DECIMAL</code> type to the database.</p> </li> <li> <p> <code>JSON</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>JSON</code> type to the database.</p> </li> <li> <p> <code>TIME</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>TIME</code> type to the database. The accepted format is <code>HH:MM:SS[.FFF]</code>.</p> </li> <li> <p> <code>TIMESTAMP</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>TIMESTAMP</code> type to the database. The accepted format is <code>YYYY-MM-DD HH:MM:SS[.FFF]</code>.</p> </li> <li> <p> <code>UUID</code> - The corresponding <code>String</code> parameter value is sent as an object of <code>UUID</code> type to the database. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'SqlParameter', description: 'A parameter used in a SQL statement.' },
)

export type SqlParameter = Static<typeof SqlParameterSchema>

export const SqlParametersListSchema = Type.Array(SqlParameterSchema, { ref: 'SqlParametersList' })

export type SqlParametersList = Static<typeof SqlParametersListSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const StatementTimeoutExceptionSchema = Type.Any({ ref: 'StatementTimeoutException' })

export type StatementTimeoutException = Static<typeof StatementTimeoutExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const ServiceUnavailableErrorSchema = Type.Any({ ref: 'ServiceUnavailableError' })

export type ServiceUnavailableError = Static<typeof ServiceUnavailableErrorSchema>

export const IdSchema = Type.String({ ref: 'Id', minLength: 0, maxLength: 192 })

export type Id = Static<typeof IdSchema>

export const BeginTransactionResponseSchema = Type.Object(
  {
    transactionId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The transaction ID of the transaction started by the call.' }),
      ]),
    ),
  },
  {
    ref: 'BeginTransactionResponse',
    description:
      'The response elements represent the output of a request to start a SQL transaction.',
  },
)

export type BeginTransactionResponse = Static<typeof BeginTransactionResponseSchema>

export const TransactionStatusSchema = Type.String({
  ref: 'TransactionStatus',
  minLength: 0,
  maxLength: 128,
})

export type TransactionStatus = Static<typeof TransactionStatusSchema>

export const CommitTransactionResponseSchema = Type.Object(
  {
    transactionStatus: Type.Optional(
      Type.Intersect([
        TransactionStatusSchema,
        Type.Any({ description: 'The status of the commit operation.' }),
      ]),
    ),
  },
  {
    ref: 'CommitTransactionResponse',
    description: 'The response elements represent the output of a commit transaction request.',
  },
)

export type CommitTransactionResponse = Static<typeof CommitTransactionResponseSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ColumnMetadataSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the column.' })]),
    ),
    type: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The type of the column.' })]),
    ),
    typeName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The database-specific data type of the column.' }),
      ]),
    ),
    label: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The label for the column.' })]),
    ),
    schemaName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the schema that owns the table that includes the column.',
        }),
      ]),
    ),
    tableName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the table that includes the column.' }),
      ]),
    ),
    isAutoIncrement: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A value that indicates whether the column increments automatically.',
        }),
      ]),
    ),
    isSigned: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'A value that indicates whether an integer column is signed.' }),
      ]),
    ),
    isCurrency: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A value that indicates whether the column contains currency values.',
        }),
      ]),
    ),
    isCaseSensitive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'A value that indicates whether the column is case-sensitive.' }),
      ]),
    ),
    nullable: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'A value that indicates whether the column is nullable.' }),
      ]),
    ),
    precision: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The precision value of a decimal number column.' }),
      ]),
    ),
    scale: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The scale value of a decimal number column.' }),
      ]),
    ),
    arrayBaseColumnType: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The type of the column.' })]),
    ),
  },
  { ref: 'ColumnMetadata', description: 'Contains the metadata for a column.' },
)

export type ColumnMetadata = Static<typeof ColumnMetadataSchema>

export const MetadataSchema = Type.Array(ColumnMetadataSchema, { ref: 'Metadata' })

export type Metadata = Static<typeof MetadataSchema>

export const ResultSetMetadataSchema = Type.Object(
  {
    columnCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of columns in the result set.' }),
      ]),
    ),
    columnMetadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'The metadata of the columns in the result set.' }),
      ]),
    ),
  },
  {
    ref: 'ResultSetMetadata',
    description: 'The metadata of the result set returned by a SQL statement.',
  },
)

export type ResultSetMetadata = Static<typeof ResultSetMetadataSchema>

export const BoxedIntegerSchema = Type.Integer({ ref: 'BoxedInteger' })

export type BoxedInteger = Static<typeof BoxedIntegerSchema>

export const BoxedFloatSchema = Type.Number({ ref: 'BoxedFloat' })

export type BoxedFloat = Static<typeof BoxedFloatSchema>

export const ValueSchema = Type.Cyclic(
  {
    StructValueSchema: Type.Object(
      {
        attributes: Type.Optional(
          Type.Intersect([
            Type.Ref('ArrayValueListSchema'),
            Type.Any({ description: 'The attributes returned in the record.' }),
          ]),
        ),
      },
      {
        description:
          '<p>A structure value returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
      },
    ),
    ArrayValueListSchema: Type.Array(Type.Ref('ValueSchema')),
    ValueSchema: Type.Object(
      {
        isNull: Type.Optional(
          Type.Intersect([BoxedBooleanSchema, Type.Any({ description: 'A NULL value.' })]),
        ),
        bitValue: Type.Optional(
          Type.Intersect([
            BoxedBooleanSchema,
            Type.Any({ description: 'A value for a column of BIT data type.' }),
          ]),
        ),
        bigIntValue: Type.Optional(
          Type.Intersect([
            BoxedLongSchema,
            Type.Any({ description: 'A value for a column of big integer data type.' }),
          ]),
        ),
        intValue: Type.Optional(
          Type.Intersect([
            BoxedIntegerSchema,
            Type.Any({ description: 'A value for a column of integer data type.' }),
          ]),
        ),
        doubleValue: Type.Optional(
          Type.Intersect([
            BoxedDoubleSchema,
            Type.Any({ description: 'A value for a column of double data type.' }),
          ]),
        ),
        realValue: Type.Optional(
          Type.Intersect([
            BoxedFloatSchema,
            Type.Any({ description: 'A value for a column of real data type.' }),
          ]),
        ),
        stringValue: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({ description: 'A value for a column of string data type.' }),
          ]),
        ),
        blobValue: Type.Optional(
          Type.Intersect([
            BlobSchema,
            Type.Any({ description: 'A value for a column of BLOB data type.' }),
          ]),
        ),
        arrayValues: Type.Optional(
          Type.Intersect([
            Type.Ref('ArrayValueListSchema'),
            Type.Any({ description: 'An array of column values.' }),
          ]),
        ),
        structValue: Type.Optional(
          Type.Intersect([
            Type.Ref('StructValueSchema'),
            Type.Any({ description: 'A value for a column of STRUCT data type.' }),
          ]),
        ),
      },
      {
        description:
          '<p>Contains the value of a column.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
      },
    ),
  },
  'ValueSchema',
  { ref: 'Value' },
)

export type Value = Static<typeof ValueSchema>

export const ArrayValueListSchema = Type.Cyclic(
  {
    StructValueSchema: Type.Object(
      {
        attributes: Type.Optional(
          Type.Intersect([
            Type.Ref('ArrayValueListSchema'),
            Type.Any({ description: 'The attributes returned in the record.' }),
          ]),
        ),
      },
      {
        description:
          '<p>A structure value returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
      },
    ),
    ValueSchema: Type.Object(
      {
        isNull: Type.Optional(
          Type.Intersect([BoxedBooleanSchema, Type.Any({ description: 'A NULL value.' })]),
        ),
        bitValue: Type.Optional(
          Type.Intersect([
            BoxedBooleanSchema,
            Type.Any({ description: 'A value for a column of BIT data type.' }),
          ]),
        ),
        bigIntValue: Type.Optional(
          Type.Intersect([
            BoxedLongSchema,
            Type.Any({ description: 'A value for a column of big integer data type.' }),
          ]),
        ),
        intValue: Type.Optional(
          Type.Intersect([
            BoxedIntegerSchema,
            Type.Any({ description: 'A value for a column of integer data type.' }),
          ]),
        ),
        doubleValue: Type.Optional(
          Type.Intersect([
            BoxedDoubleSchema,
            Type.Any({ description: 'A value for a column of double data type.' }),
          ]),
        ),
        realValue: Type.Optional(
          Type.Intersect([
            BoxedFloatSchema,
            Type.Any({ description: 'A value for a column of real data type.' }),
          ]),
        ),
        stringValue: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({ description: 'A value for a column of string data type.' }),
          ]),
        ),
        blobValue: Type.Optional(
          Type.Intersect([
            BlobSchema,
            Type.Any({ description: 'A value for a column of BLOB data type.' }),
          ]),
        ),
        arrayValues: Type.Optional(
          Type.Intersect([
            Type.Ref('ArrayValueListSchema'),
            Type.Any({ description: 'An array of column values.' }),
          ]),
        ),
        structValue: Type.Optional(
          Type.Intersect([
            Type.Ref('StructValueSchema'),
            Type.Any({ description: 'A value for a column of STRUCT data type.' }),
          ]),
        ),
      },
      {
        description:
          '<p>Contains the value of a column.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
      },
    ),
    ArrayValueListSchema: Type.Array(Type.Ref('ValueSchema')),
  },
  'ArrayValueListSchema',
  { ref: 'ArrayValueList' },
)

export type ArrayValueList = Static<typeof ArrayValueListSchema>

export const StructValueSchema = Type.Cyclic(
  {
    ValueSchema: Type.Object(
      {
        isNull: Type.Optional(
          Type.Intersect([BoxedBooleanSchema, Type.Any({ description: 'A NULL value.' })]),
        ),
        bitValue: Type.Optional(
          Type.Intersect([
            BoxedBooleanSchema,
            Type.Any({ description: 'A value for a column of BIT data type.' }),
          ]),
        ),
        bigIntValue: Type.Optional(
          Type.Intersect([
            BoxedLongSchema,
            Type.Any({ description: 'A value for a column of big integer data type.' }),
          ]),
        ),
        intValue: Type.Optional(
          Type.Intersect([
            BoxedIntegerSchema,
            Type.Any({ description: 'A value for a column of integer data type.' }),
          ]),
        ),
        doubleValue: Type.Optional(
          Type.Intersect([
            BoxedDoubleSchema,
            Type.Any({ description: 'A value for a column of double data type.' }),
          ]),
        ),
        realValue: Type.Optional(
          Type.Intersect([
            BoxedFloatSchema,
            Type.Any({ description: 'A value for a column of real data type.' }),
          ]),
        ),
        stringValue: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({ description: 'A value for a column of string data type.' }),
          ]),
        ),
        blobValue: Type.Optional(
          Type.Intersect([
            BlobSchema,
            Type.Any({ description: 'A value for a column of BLOB data type.' }),
          ]),
        ),
        arrayValues: Type.Optional(
          Type.Intersect([
            Type.Ref('ArrayValueListSchema'),
            Type.Any({ description: 'An array of column values.' }),
          ]),
        ),
        structValue: Type.Optional(
          Type.Intersect([
            Type.Ref('StructValueSchema'),
            Type.Any({ description: 'A value for a column of STRUCT data type.' }),
          ]),
        ),
      },
      {
        description:
          '<p>Contains the value of a column.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
      },
    ),
    ArrayValueListSchema: Type.Array(Type.Ref('ValueSchema')),
    StructValueSchema: Type.Object(
      {
        attributes: Type.Optional(
          Type.Intersect([
            Type.Ref('ArrayValueListSchema'),
            Type.Any({ description: 'The attributes returned in the record.' }),
          ]),
        ),
      },
      {
        description:
          '<p>A structure value returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
      },
    ),
  },
  'StructValueSchema',
  { ref: 'StructValue' },
)

export type StructValue = Static<typeof StructValueSchema>

export const RowSchema = Type.Array(ValueSchema, { ref: 'Row' })

export type Row = Static<typeof RowSchema>

export const RecordSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Intersect([RowSchema, Type.Any({ description: 'The values returned in the record.' })]),
    ),
  },
  {
    ref: 'Record',
    description:
      '<p>A record returned by a call.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
  },
)

export type Record = Static<typeof RecordSchema>

export const RecordsSchema = Type.Array(RecordSchema, { ref: 'Records' })

export type Records = Static<typeof RecordsSchema>

export const ResultFrameSchema = Type.Object(
  {
    resultSetMetadata: Type.Optional(
      Type.Intersect([
        ResultSetMetadataSchema,
        Type.Any({ description: 'The result-set metadata in the result set.' }),
      ]),
    ),
    records: Type.Optional(
      Type.Intersect([RecordsSchema, Type.Any({ description: 'The records in the result set.' })]),
    ),
  },
  {
    ref: 'ResultFrame',
    description:
      '<p>The result set returned by a SQL statement.</p> <note> <p>This data structure is only used with the deprecated <code>ExecuteSql</code> operation. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation instead.</p> </note>',
  },
)

export type ResultFrame = Static<typeof ResultFrameSchema>

export const RecordsUpdatedSchema = Type.Integer({ ref: 'RecordsUpdated' })

export type RecordsUpdated = Static<typeof RecordsUpdatedSchema>

export const SqlStatementResultSchema = Type.Object(
  {
    resultFrame: Type.Optional(
      Type.Intersect([
        ResultFrameSchema,
        Type.Any({ description: 'The result set of the SQL statement.' }),
      ]),
    ),
    numberOfRecordsUpdated: Type.Optional(
      Type.Intersect([
        RecordsUpdatedSchema,
        Type.Any({ description: 'The number of records updated by a SQL statement.' }),
      ]),
    ),
  },
  {
    ref: 'SqlStatementResult',
    description:
      '<p>The result of a SQL statement.</p> <pre><code> &lt;note&gt; &lt;p&gt;This data structure is only used with the deprecated &lt;code&gt;ExecuteSql&lt;/code&gt; operation. Use the &lt;code&gt;BatchExecuteStatement&lt;/code&gt; or &lt;code&gt;ExecuteStatement&lt;/code&gt; operation instead.&lt;/p&gt; &lt;/note&gt; </code></pre>',
  },
)

export type SqlStatementResult = Static<typeof SqlStatementResultSchema>

export const SqlStatementResultsSchema = Type.Array(SqlStatementResultSchema, {
  ref: 'SqlStatementResults',
})

export type SqlStatementResults = Static<typeof SqlStatementResultsSchema>

export const ExecuteSqlResponseSchema = Type.Object(
  {
    sqlStatementResults: Type.Optional(
      Type.Intersect([
        SqlStatementResultsSchema,
        Type.Any({ description: 'The results of the SQL statement or statements.' }),
      ]),
    ),
  },
  {
    ref: 'ExecuteSqlResponse',
    description:
      'The response elements represent the output of a request to run one or more SQL statements.',
  },
)

export type ExecuteSqlResponse = Static<typeof ExecuteSqlResponseSchema>

export const SqlRecordsSchema = Type.Array(FieldListSchema, { ref: 'SqlRecords' })

export type SqlRecords = Static<typeof SqlRecordsSchema>

export const FormattedSqlRecordsSchema = Type.String({ ref: 'FormattedSqlRecords' })

export type FormattedSqlRecords = Static<typeof FormattedSqlRecordsSchema>

export const ExecuteStatementResponseSchema = Type.Object(
  {
    records: Type.Optional(
      Type.Intersect([
        SqlRecordsSchema,
        Type.Any({
          description:
            'The records returned by the SQL statement. This field is blank if the <code>formatRecordsAs</code> parameter is set to <code>JSON</code>.',
        }),
      ]),
    ),
    columnMetadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({
          description:
            'Metadata for the columns included in the results. This field is blank if the <code>formatRecordsAs</code> parameter is set to <code>JSON</code>.',
        }),
      ]),
    ),
    numberOfRecordsUpdated: Type.Optional(
      Type.Intersect([
        RecordsUpdatedSchema,
        Type.Any({ description: 'The number of records updated by the request.' }),
      ]),
    ),
    generatedFields: Type.Optional(
      Type.Intersect([
        FieldListSchema,
        Type.Any({
          description:
            "<p>Values for fields generated during a DML request.</p> <pre><code> &lt;note&gt; &lt;p&gt;The &lt;code&gt;generatedFields&lt;/code&gt; data isn't supported by Aurora PostgreSQL. To get the values of generated fields, use the &lt;code&gt;RETURNING&lt;/code&gt; clause. For more information, see &lt;a href=&quot;https://www.postgresql.org/docs/10/dml-returning.html&quot;&gt;Returning Data From Modified Rows&lt;/a&gt; in the PostgreSQL documentation.&lt;/p&gt; &lt;/note&gt; </code></pre>",
        }),
      ]),
    ),
    formattedRecords: Type.Optional(
      Type.Intersect([
        FormattedSqlRecordsSchema,
        Type.Any({
          description:
            '<p>A string value that represents the result set of a <code>SELECT</code> statement in JSON format. This value is only present when the <code>formatRecordsAs</code> parameter is set to <code>JSON</code>.</p> <p>The size limit for this field is currently 10 MB. If the JSON-formatted string representing the result set requires more than 10 MB, the call returns an error.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecuteStatementResponse',
    description:
      'The response elements represent the output of a request to run a SQL statement against a database.',
  },
)

export type ExecuteStatementResponse = Static<typeof ExecuteStatementResponseSchema>

export const DecimalReturnTypeSchema = Type.Union(
  [Type.Literal('STRING'), Type.Literal('DOUBLE_OR_LONG')],
  { ref: 'DecimalReturnType' },
)

export type DecimalReturnType = Static<typeof DecimalReturnTypeSchema>

export const LongReturnTypeSchema = Type.Union([Type.Literal('STRING'), Type.Literal('LONG')], {
  ref: 'LongReturnType',
})

export type LongReturnType = Static<typeof LongReturnTypeSchema>

export const RollbackTransactionResponseSchema = Type.Object(
  {
    transactionStatus: Type.Optional(
      Type.Intersect([
        TransactionStatusSchema,
        Type.Any({ description: 'The status of the rollback operation.' }),
      ]),
    ),
  },
  {
    ref: 'RollbackTransactionResponse',
    description:
      'The response elements represent the output of a request to perform a rollback of a transaction.',
  },
)

export type RollbackTransactionResponse = Static<typeof RollbackTransactionResponseSchema>

export const ArnSchema = Type.String({ ref: 'Arn', minLength: 11, maxLength: 100 })

export type Arn = Static<typeof ArnSchema>

export const SqlStatementSchema = Type.String({
  ref: 'SqlStatement',
  minLength: 0,
  maxLength: 65536,
})

export type SqlStatement = Static<typeof SqlStatementSchema>

export const DbNameSchema = Type.String({ ref: 'DbName', minLength: 0, maxLength: 64 })

export type DbName = Static<typeof DbNameSchema>

export const SqlParameterSetsSchema = Type.Array(SqlParametersListSchema, {
  ref: 'SqlParameterSets',
})

export type SqlParameterSets = Static<typeof SqlParameterSetsSchema>

export const BatchExecuteStatementRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
      }),
    ]),
    secretArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
      }),
    ]),
    sql: Type.Intersect([
      SqlStatementSchema,
      Type.Any({
        description:
          "The SQL statement to run. Don't include a semicolon (;) at the end of the SQL statement.",
      }),
    ]),
    database: Type.Optional(
      Type.Intersect([DbNameSchema, Type.Any({ description: 'The name of the database.' })]),
    ),
    schema: Type.Optional(
      Type.Intersect([
        DbNameSchema,
        Type.Any({
          description:
            "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
        }),
      ]),
    ),
    parameterSets: Type.Optional(
      Type.Intersect([
        SqlParameterSetsSchema,
        Type.Any({
          description:
            '<p>The parameter set for the batch operation.</p> <p>The SQL statement is executed as many times as the number of parameter sets provided. To execute a SQL statement with no parameters, use one of the following options:</p> <ul> <li> <p>Specify one or more empty parameter sets.</p> </li> <li> <p>Use the <code>ExecuteStatement</code> operation instead of the <code>BatchExecuteStatement</code> operation.</p> </li> </ul> <note> <p>Array parameters are not supported.</p> </note>',
        }),
      ]),
    ),
    transactionId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'BatchExecuteStatementRequest',
    description:
      'The request parameters represent the input of a SQL statement over an array of data.',
  },
)

export type BatchExecuteStatementRequest = Static<typeof BatchExecuteStatementRequestSchema>

export const BeginTransactionRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
      }),
    ]),
    secretArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The name or ARN of the secret that enables access to the DB cluster.',
      }),
    ]),
    database: Type.Optional(
      Type.Intersect([DbNameSchema, Type.Any({ description: 'The name of the database.' })]),
    ),
    schema: Type.Optional(
      Type.Intersect([DbNameSchema, Type.Any({ description: 'The name of the database schema.' })]),
    ),
  },
  {
    ref: 'BeginTransactionRequest',
    description:
      'The request parameters represent the input of a request to start a SQL transaction.',
  },
)

export type BeginTransactionRequest = Static<typeof BeginTransactionRequestSchema>

export const CommitTransactionRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
      }),
    ]),
    secretArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The name or ARN of the secret that enables access to the DB cluster.',
      }),
    ]),
    transactionId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the transaction to end and commit.' }),
    ]),
  },
  {
    ref: 'CommitTransactionRequest',
    description: 'The request parameters represent the input of a commit transaction request.',
  },
)

export type CommitTransactionRequest = Static<typeof CommitTransactionRequestSchema>

export const ExecuteSqlRequestSchema = Type.Object(
  {
    dbClusterOrInstanceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the Aurora Serverless DB cluster.' }),
    ]),
    awsSecretStoreArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
      }),
    ]),
    sqlStatements: Type.Intersect([
      SqlStatementSchema,
      Type.Any({
        description:
          '<p>One or more SQL statements to run on the DB cluster.</p> <p>You can separate SQL statements from each other with a semicolon (;). Any valid SQL statement is permitted, including data definition, data manipulation, and commit statements. </p>',
      }),
    ]),
    database: Type.Optional(
      Type.Intersect([DbNameSchema, Type.Any({ description: 'The name of the database.' })]),
    ),
    schema: Type.Optional(
      Type.Intersect([DbNameSchema, Type.Any({ description: 'The name of the database schema.' })]),
    ),
  },
  {
    ref: 'ExecuteSqlRequest',
    description:
      'The request parameters represent the input of a request to run one or more SQL statements.',
  },
)

export type ExecuteSqlRequest = Static<typeof ExecuteSqlRequestSchema>

export const ResultSetOptionsSchema = Type.Object(
  {
    decimalReturnType: Type.Optional(
      Type.Intersect([
        DecimalReturnTypeSchema,
        Type.Any({
          description:
            '<p>A value that indicates how a field of <code>DECIMAL</code> type is represented in the response. The value of <code>STRING</code>, the default, specifies that it is converted to a String value. The value of <code>DOUBLE_OR_LONG</code> specifies that it is converted to a Long value if its scale is 0, or to a Double value otherwise.</p> <note> <p>Conversion to Double or Long can result in roundoff errors due to precision loss. We recommend converting to String, especially when working with currency values.</p> </note>',
        }),
      ]),
    ),
    longReturnType: Type.Optional(
      Type.Intersect([
        LongReturnTypeSchema,
        Type.Any({
          description:
            'A value that indicates how a field of <code>LONG</code> type is represented. Allowed values are <code>LONG</code> and <code>STRING</code>. The default is <code>LONG</code>. Specify <code>STRING</code> if the length or precision of numeric values might cause truncation or rounding errors. ',
        }),
      ]),
    ),
  },
  { ref: 'ResultSetOptions', description: 'Options that control how the result set is returned.' },
)

export type ResultSetOptions = Static<typeof ResultSetOptionsSchema>

export const RecordsFormatTypeSchema = Type.Union([Type.Literal('NONE'), Type.Literal('JSON')], {
  ref: 'RecordsFormatType',
})

export type RecordsFormatType = Static<typeof RecordsFormatTypeSchema>

export const ExecuteStatementRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
      }),
    ]),
    secretArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
      }),
    ]),
    sql: Type.Intersect([
      SqlStatementSchema,
      Type.Any({ description: 'The SQL statement to run.' }),
    ]),
    database: Type.Optional(
      Type.Intersect([DbNameSchema, Type.Any({ description: 'The name of the database.' })]),
    ),
    schema: Type.Optional(
      Type.Intersect([
        DbNameSchema,
        Type.Any({
          description:
            "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
        }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        SqlParametersListSchema,
        Type.Any({
          description:
            '<p>The parameters for the SQL statement.</p> <note> <p>Array parameters are not supported.</p> </note>',
        }),
      ]),
    ),
    transactionId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
        }),
      ]),
    ),
    includeResultMetadata: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A value that indicates whether to include metadata in the results.',
        }),
      ]),
    ),
    continueAfterTimeout: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A value that indicates whether to continue running the statement after the call times out. By default, the statement stops running when the call times out.</p> <note> <p>For DDL statements, we recommend continuing to run the statement after the call times out. When a DDL statement terminates before it is finished running, it can result in errors and possibly corrupted data structures.</p> </note>',
        }),
      ]),
    ),
    resultSetOptions: Type.Optional(
      Type.Intersect([
        ResultSetOptionsSchema,
        Type.Any({ description: 'Options that control how the result set is returned.' }),
      ]),
    ),
    formatRecordsAs: Type.Optional(
      Type.Intersect([
        RecordsFormatTypeSchema,
        Type.Any({
          description:
            '<p>A value that indicates whether to format the result set as a single JSON string. This parameter only applies to <code>SELECT</code> statements and is ignored for other types of statements. Allowed values are <code>NONE</code> and <code>JSON</code>. The default value is <code>NONE</code>. The result is returned in the <code>formattedRecords</code> field.</p> <p>For usage information about the JSON format for result sets, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecuteStatementRequest',
    description:
      'The request parameters represent the input of a request to run a SQL statement against a database.',
  },
)

export type ExecuteStatementRequest = Static<typeof ExecuteStatementRequestSchema>

export const RollbackTransactionRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
      }),
    ]),
    secretArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The name or ARN of the secret that enables access to the DB cluster.',
      }),
    ]),
    transactionId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the transaction to roll back.' }),
    ]),
  },
  {
    ref: 'RollbackTransactionRequest',
    description:
      'The request parameters represent the input of a request to perform a rollback of a transaction.',
  },
)

export type RollbackTransactionRequest = Static<typeof RollbackTransactionRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

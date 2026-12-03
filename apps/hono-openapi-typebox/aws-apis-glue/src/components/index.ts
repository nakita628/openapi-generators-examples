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

export const ValueStringSchema = Type.String({ ref: 'ValueString', maxLength: 1024 })

export type ValueString = Static<typeof ValueStringSchema>

export const ValueStringListSchema = Type.Array(ValueStringSchema, { ref: 'ValueStringList' })

export type ValueStringList = Static<typeof ValueStringListSchema>

export const NameStringSchema = Type.String({ ref: 'NameString', minLength: 1, maxLength: 255 })

export type NameString = Static<typeof NameStringSchema>

export const DescriptionStringSchema = Type.String({
  ref: 'DescriptionString',
  minLength: 0,
  maxLength: 2048,
})

export type DescriptionString = Static<typeof DescriptionStringSchema>

export const ErrorDetailSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The code associated with this error.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A message describing the error.' }),
      ]),
    ),
  },
  { ref: 'ErrorDetail', description: 'Contains details about an error.' },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const PartitionErrorSchema = Type.Object(
  {
    PartitionValues: Type.Optional(
      Type.Intersect([
        ValueStringListSchema,
        Type.Any({ description: 'The values that define the partition.' }),
      ]),
    ),
    ErrorDetail: Type.Optional(
      Type.Intersect([
        ErrorDetailSchema,
        Type.Any({ description: 'The details about the partition error.' }),
      ]),
    ),
  },
  { ref: 'PartitionError', description: 'Contains information about a partition error.' },
)

export type PartitionError = Static<typeof PartitionErrorSchema>

export const PartitionErrorsSchema = Type.Array(PartitionErrorSchema, { ref: 'PartitionErrors' })

export type PartitionErrors = Static<typeof PartitionErrorsSchema>

export const BatchCreatePartitionResponseSchema = Type.Object(
  {
    Errors: Type.Optional(
      Type.Intersect([
        PartitionErrorsSchema,
        Type.Any({
          description: 'The errors encountered when trying to create the requested partitions.',
        }),
      ]),
    ),
  },
  { ref: 'BatchCreatePartitionResponse' },
)

export type BatchCreatePartitionResponse = Static<typeof BatchCreatePartitionResponseSchema>

export const CatalogIdStringSchema = Type.String({
  ref: 'CatalogIdString',
  minLength: 1,
  maxLength: 255,
})

export type CatalogIdString = Static<typeof CatalogIdStringSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ColumnTypeStringSchema = Type.String({
  ref: 'ColumnTypeString',
  minLength: 0,
  maxLength: 131072,
})

export type ColumnTypeString = Static<typeof ColumnTypeStringSchema>

export const CommentStringSchema = Type.String({
  ref: 'CommentString',
  minLength: 0,
  maxLength: 255,
})

export type CommentString = Static<typeof CommentStringSchema>

export const ParametersMapValueSchema = Type.String({
  ref: 'ParametersMapValue',
  maxLength: 512000,
})

export type ParametersMapValue = Static<typeof ParametersMapValueSchema>

export const ParametersMapSchema = Type.Record(Type.String(), ParametersMapValueSchema, {
  ref: 'ParametersMap',
})

export type ParametersMap = Static<typeof ParametersMapSchema>

export const ColumnSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the <code>Column</code>.' }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        ColumnTypeStringSchema,
        Type.Any({ description: 'The data type of the <code>Column</code>.' }),
      ]),
    ),
    Comment: Type.Optional(
      Type.Intersect([CommentStringSchema, Type.Any({ description: 'A free-form text comment.' })]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description: 'These key-value pairs define properties associated with the column.',
        }),
      ]),
    ),
  },
  { ref: 'Column', description: 'A column in a <code>Table</code>.' },
)

export type Column = Static<typeof ColumnSchema>

export const ColumnListSchema = Type.Array(ColumnSchema, { ref: 'ColumnList' })

export type ColumnList = Static<typeof ColumnListSchema>

export const LocationStringSchema = Type.String({ ref: 'LocationString', maxLength: 2056 })

export type LocationString = Static<typeof LocationStringSchema>

export const LocationStringListSchema = Type.Array(LocationStringSchema, {
  ref: 'LocationStringList',
})

export type LocationStringList = Static<typeof LocationStringListSchema>

export const FormatStringSchema = Type.String({ ref: 'FormatString', maxLength: 128 })

export type FormatString = Static<typeof FormatStringSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const SerDeInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'Name of the SerDe.' })]),
    ),
    SerializationLibrary: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'Usually the class that implements the SerDe. An example is <code>org.apache.hadoop.hive.serde2.columnar.ColumnarSerDe</code>.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description: 'These key-value pairs define initialization parameters for the SerDe.',
        }),
      ]),
    ),
  },
  {
    ref: 'SerDeInfo',
    description:
      'Information about a serialization/deserialization program (SerDe) that serves as an extractor and loader.',
  },
)

export type SerDeInfo = Static<typeof SerDeInfoSchema>

export const NameStringListSchema = Type.Array(NameStringSchema, { ref: 'NameStringList' })

export type NameStringList = Static<typeof NameStringListSchema>

export const IntegerFlagSchema = Type.Integer({ ref: 'IntegerFlag', minimum: 0, maximum: 1 })

export type IntegerFlag = Static<typeof IntegerFlagSchema>

export const OrderSchema = Type.Object(
  {
    Column: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the column.' }),
    ]),
    SortOrder: Type.Intersect([
      IntegerFlagSchema,
      Type.Any({
        description:
          'Indicates that the column is sorted in ascending order (<code>== 1</code>), or in descending order (<code>==0</code>).',
      }),
    ]),
  },
  { ref: 'Order', description: 'Specifies the sort order of a sorted column.' },
)

export type Order = Static<typeof OrderSchema>

export const OrderListSchema = Type.Array(OrderSchema, { ref: 'OrderList' })

export type OrderList = Static<typeof OrderListSchema>

export const ColumnValuesStringSchema = Type.String({ ref: 'ColumnValuesString' })

export type ColumnValuesString = Static<typeof ColumnValuesStringSchema>

export const ColumnValueStringListSchema = Type.Array(ColumnValuesStringSchema, {
  ref: 'ColumnValueStringList',
})

export type ColumnValueStringList = Static<typeof ColumnValueStringListSchema>

export const LocationMapSchema = Type.Record(Type.String(), ColumnValuesStringSchema, {
  ref: 'LocationMap',
})

export type LocationMap = Static<typeof LocationMapSchema>

export const SkewedInfoSchema = Type.Object(
  {
    SkewedColumnNames: Type.Optional(
      Type.Intersect([
        NameStringListSchema,
        Type.Any({ description: 'A list of names of columns that contain skewed values.' }),
      ]),
    ),
    SkewedColumnValues: Type.Optional(
      Type.Intersect([
        ColumnValueStringListSchema,
        Type.Any({
          description: 'A list of values that appear so frequently as to be considered skewed.',
        }),
      ]),
    ),
    SkewedColumnValueLocationMaps: Type.Optional(
      Type.Intersect([
        LocationMapSchema,
        Type.Any({ description: 'A mapping of skewed values to the columns that contain them.' }),
      ]),
    ),
  },
  {
    ref: 'SkewedInfo',
    description:
      'Specifies skewed values in a table. Skewed values are those that occur with very high frequency.',
  },
)

export type SkewedInfo = Static<typeof SkewedInfoSchema>

export const GlueResourceArnSchema = Type.String({
  ref: 'GlueResourceArn',
  pattern: 'arn:(aws|aws-us-gov|aws-cn):glue:.*',
  minLength: 1,
  maxLength: 10240,
})

export type GlueResourceArn = Static<typeof GlueResourceArnSchema>

export const SchemaRegistryNameStringSchema = Type.String({
  ref: 'SchemaRegistryNameString',
  pattern: '[a-zA-Z0-9-_$#.]+',
  minLength: 1,
  maxLength: 255,
})

export type SchemaRegistryNameString = Static<typeof SchemaRegistryNameStringSchema>

export const SchemaIdSchema = Type.Object(
  {
    SchemaArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.',
        }),
      ]),
    ),
    SchemaName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({
          description:
            'The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.',
        }),
      ]),
    ),
    RegistryName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the schema registry that contains the schema.' }),
      ]),
    ),
  },
  { ref: 'SchemaId', description: 'The unique ID of the schema in the Glue schema registry.' },
)

export type SchemaId = Static<typeof SchemaIdSchema>

export const SchemaVersionIdStringSchema = Type.String({
  ref: 'SchemaVersionIdString',
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
  minLength: 36,
  maxLength: 36,
})

export type SchemaVersionIdString = Static<typeof SchemaVersionIdStringSchema>

export const VersionLongNumberSchema = Type.Integer({
  ref: 'VersionLongNumber',
  minimum: 1,
  maximum: 100000,
})

export type VersionLongNumber = Static<typeof VersionLongNumberSchema>

export const SchemaReferenceSchema = Type.Object(
  {
    SchemaId: Type.Optional(
      Type.Intersect([
        SchemaIdSchema,
        Type.Any({
          description:
            'A structure that contains schema identity fields. Either this or the <code>SchemaVersionId</code> has to be provided.',
        }),
      ]),
    ),
    SchemaVersionId: Type.Optional(
      Type.Intersect([
        SchemaVersionIdStringSchema,
        Type.Any({
          description:
            'The unique ID assigned to a version of the schema. Either this or the <code>SchemaId</code> has to be provided.',
        }),
      ]),
    ),
    SchemaVersionNumber: Type.Optional(
      Type.Intersect([
        VersionLongNumberSchema,
        Type.Any({ description: 'The version number of the schema.' }),
      ]),
    ),
  },
  {
    ref: 'SchemaReference',
    description: 'An object that references a schema stored in the Glue Schema Registry.',
  },
)

export type SchemaReference = Static<typeof SchemaReferenceSchema>

export const StorageDescriptorSchema = Type.Object(
  {
    Columns: Type.Optional(
      Type.Intersect([
        ColumnListSchema,
        Type.Any({ description: 'A list of the <code>Columns</code> in the table.' }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringSchema,
        Type.Any({
          description:
            'The physical location of the table. By default, this takes the form of the warehouse location, followed by the database location in the warehouse, followed by the table name.',
        }),
      ]),
    ),
    AdditionalLocations: Type.Optional(
      Type.Intersect([
        LocationStringListSchema,
        Type.Any({
          description: 'A list of locations that point to the path where a Delta table is located.',
        }),
      ]),
    ),
    InputFormat: Type.Optional(
      Type.Intersect([
        FormatStringSchema,
        Type.Any({
          description:
            'The input format: <code>SequenceFileInputFormat</code> (binary), or <code>TextInputFormat</code>, or a custom format.',
        }),
      ]),
    ),
    OutputFormat: Type.Optional(
      Type.Intersect([
        FormatStringSchema,
        Type.Any({
          description:
            'The output format: <code>SequenceFileOutputFormat</code> (binary), or <code>IgnoreKeyTextOutputFormat</code>, or a custom format.',
        }),
      ]),
    ),
    Compressed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>True</code> if the data in the table is compressed, or <code>False</code> if not.',
        }),
      ]),
    ),
    NumberOfBuckets: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Must be specified if the table contains any dimension columns.' }),
      ]),
    ),
    SerdeInfo: Type.Optional(
      Type.Intersect([
        SerDeInfoSchema,
        Type.Any({ description: 'The serialization/deserialization (SerDe) information.' }),
      ]),
    ),
    BucketColumns: Type.Optional(
      Type.Intersect([
        NameStringListSchema,
        Type.Any({
          description:
            'A list of reducer grouping columns, clustering columns, and bucketing columns in the table.',
        }),
      ]),
    ),
    SortColumns: Type.Optional(
      Type.Intersect([
        OrderListSchema,
        Type.Any({ description: 'A list specifying the sort order of each bucket in the table.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({ description: 'The user-supplied properties in key-value form.' }),
      ]),
    ),
    SkewedInfo: Type.Optional(
      Type.Intersect([
        SkewedInfoSchema,
        Type.Any({
          description:
            'The information about values that appear frequently in a column (skewed values).',
        }),
      ]),
    ),
    StoredAsSubDirectories: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>True</code> if the table data is stored in subdirectories, or <code>False</code> if not.',
        }),
      ]),
    ),
    SchemaReference: Type.Optional(
      Type.Intersect([
        SchemaReferenceSchema,
        Type.Any({
          description:
            '<p>An object that references a schema stored in the Glue Schema Registry.</p> <p>When creating a table, you can pass an empty list of columns for the schema, and instead use a schema reference.</p>',
        }),
      ]),
    ),
  },
  { ref: 'StorageDescriptor', description: 'Describes the physical storage of table data.' },
)

export type StorageDescriptor = Static<typeof StorageDescriptorSchema>

export const PartitionInputSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        ValueStringListSchema,
        Type.Any({
          description:
            '<p>The values of the partition. Although this parameter is not required by the SDK, you must specify this parameter for a valid input.</p> <p>The values for the keys for the new partition must be passed as an array of String objects that must be ordered in the same order as the partition keys appearing in the Amazon S3 prefix. Otherwise Glue will add the values to the wrong keys.</p>',
        }),
      ]),
    ),
    LastAccessTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time at which the partition was accessed.' }),
      ]),
    ),
    StorageDescriptor: Type.Optional(
      Type.Intersect([
        StorageDescriptorSchema,
        Type.Any({
          description:
            'Provides information about the physical location where the partition is stored.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({ description: 'These key-value pairs define partition parameters.' }),
      ]),
    ),
    LastAnalyzedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The last time at which column statistics were computed for this partition.',
        }),
      ]),
    ),
  },
  { ref: 'PartitionInput', description: 'The structure used to create and update a partition.' },
)

export type PartitionInput = Static<typeof PartitionInputSchema>

export const PartitionInputListSchema = Type.Array(PartitionInputSchema, {
  ref: 'PartitionInputList',
  minItems: 0,
  maxItems: 100,
})

export type PartitionInputList = Static<typeof PartitionInputListSchema>

export const BatchCreatePartitionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the catalog in which the partition is to be created. Currently, this should be the Amazon Web Services account ID.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the metadata database in which the partition is to be created.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the metadata table in which the partition is to be created.',
      }),
    ]),
    PartitionInputList: Type.Intersect([
      PartitionInputListSchema,
      Type.Any({
        description:
          'A list of <code>PartitionInput</code> structures that define the partitions to be created.',
      }),
    ]),
  },
  { ref: 'BatchCreatePartitionRequest' },
)

export type BatchCreatePartitionRequest = Static<typeof BatchCreatePartitionRequestSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const AlreadyExistsExceptionSchema = Type.Any({ ref: 'AlreadyExistsException' })

export type AlreadyExistsException = Static<typeof AlreadyExistsExceptionSchema>

export const ResourceNumberLimitExceededExceptionSchema = Type.Any({
  ref: 'ResourceNumberLimitExceededException',
})

export type ResourceNumberLimitExceededException = Static<
  typeof ResourceNumberLimitExceededExceptionSchema
>

export const InternalServiceExceptionSchema = Type.Any({ ref: 'InternalServiceException' })

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const EntityNotFoundExceptionSchema = Type.Any({ ref: 'EntityNotFoundException' })

export type EntityNotFoundException = Static<typeof EntityNotFoundExceptionSchema>

export const OperationTimeoutExceptionSchema = Type.Any({ ref: 'OperationTimeoutException' })

export type OperationTimeoutException = Static<typeof OperationTimeoutExceptionSchema>

export const GlueEncryptionExceptionSchema = Type.Any({ ref: 'GlueEncryptionException' })

export type GlueEncryptionException = Static<typeof GlueEncryptionExceptionSchema>

export const ErrorByNameSchema = Type.Record(Type.String(), ErrorDetailSchema, {
  ref: 'ErrorByName',
})

export type ErrorByName = Static<typeof ErrorByNameSchema>

export const BatchDeleteConnectionResponseSchema = Type.Object(
  {
    Succeeded: Type.Optional(
      Type.Intersect([
        NameStringListSchema,
        Type.Any({
          description:
            'A list of names of the connection definitions that were successfully deleted.',
        }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        ErrorByNameSchema,
        Type.Any({
          description:
            'A map of the names of connections that were not successfully deleted to error details.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteConnectionResponse' },
)

export type BatchDeleteConnectionResponse = Static<typeof BatchDeleteConnectionResponseSchema>

export const DeleteConnectionNameListSchema = Type.Array(NameStringSchema, {
  ref: 'DeleteConnectionNameList',
  minItems: 0,
  maxItems: 25,
})

export type DeleteConnectionNameList = Static<typeof DeleteConnectionNameListSchema>

export const BatchDeleteConnectionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    ConnectionNameList: Type.Intersect([
      DeleteConnectionNameListSchema,
      Type.Any({ description: 'A list of names of the connections to delete.' }),
    ]),
  },
  { ref: 'BatchDeleteConnectionRequest' },
)

export type BatchDeleteConnectionRequest = Static<typeof BatchDeleteConnectionRequestSchema>

export const BatchDeletePartitionResponseSchema = Type.Object(
  {
    Errors: Type.Optional(
      Type.Intersect([
        PartitionErrorsSchema,
        Type.Any({
          description: 'The errors encountered when trying to delete the requested partitions.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeletePartitionResponse' },
)

export type BatchDeletePartitionResponse = Static<typeof BatchDeletePartitionResponseSchema>

export const PartitionValueListSchema = Type.Object(
  {
    Values: Type.Intersect([
      ValueStringListSchema,
      Type.Any({ description: 'The list of values.' }),
    ]),
  },
  { ref: 'PartitionValueList', description: 'Contains a list of values defining partitions.' },
)

export type PartitionValueList = Static<typeof PartitionValueListSchema>

export const BatchDeletePartitionValueListSchema = Type.Array(PartitionValueListSchema, {
  ref: 'BatchDeletePartitionValueList',
  minItems: 0,
  maxItems: 25,
})

export type BatchDeletePartitionValueList = Static<typeof BatchDeletePartitionValueListSchema>

export const BatchDeletePartitionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the partition to be deleted resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the catalog database in which the table in question resides.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the table that contains the partitions to be deleted.',
      }),
    ]),
    PartitionsToDelete: Type.Intersect([
      BatchDeletePartitionValueListSchema,
      Type.Any({
        description:
          'A list of <code>PartitionInput</code> structures that define the partitions to be deleted.',
      }),
    ]),
  },
  { ref: 'BatchDeletePartitionRequest' },
)

export type BatchDeletePartitionRequest = Static<typeof BatchDeletePartitionRequestSchema>

export const TableErrorSchema = Type.Object(
  {
    TableName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the table. For Hive compatibility, this must be entirely lowercase.',
        }),
      ]),
    ),
    ErrorDetail: Type.Optional(
      Type.Intersect([
        ErrorDetailSchema,
        Type.Any({ description: 'The details about the error.' }),
      ]),
    ),
  },
  { ref: 'TableError', description: 'An error record for table operations.' },
)

export type TableError = Static<typeof TableErrorSchema>

export const TableErrorsSchema = Type.Array(TableErrorSchema, { ref: 'TableErrors' })

export type TableErrors = Static<typeof TableErrorsSchema>

export const BatchDeleteTableResponseSchema = Type.Object(
  {
    Errors: Type.Optional(
      Type.Intersect([
        TableErrorsSchema,
        Type.Any({
          description: 'A list of errors encountered in attempting to delete the specified tables.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteTableResponse' },
)

export type BatchDeleteTableResponse = Static<typeof BatchDeleteTableResponseSchema>

export const BatchDeleteTableNameListSchema = Type.Array(NameStringSchema, {
  ref: 'BatchDeleteTableNameList',
  minItems: 0,
  maxItems: 100,
})

export type BatchDeleteTableNameList = Static<typeof BatchDeleteTableNameListSchema>

export const TransactionIdStringSchema = Type.String({
  ref: 'TransactionIdString',
  pattern: '[\\p{L}\\p{N}\\p{P}]*',
  minLength: 1,
  maxLength: 255,
})

export type TransactionIdString = Static<typeof TransactionIdStringSchema>

export const BatchDeleteTableRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the catalog database in which the tables to delete reside. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    TablesToDelete: Type.Intersect([
      BatchDeleteTableNameListSchema,
      Type.Any({ description: 'A list of the table to delete.' }),
    ]),
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdStringSchema,
        Type.Any({ description: 'The transaction ID at which to delete the table contents.' }),
      ]),
    ),
  },
  { ref: 'BatchDeleteTableRequest' },
)

export type BatchDeleteTableRequest = Static<typeof BatchDeleteTableRequestSchema>

export const ResourceNotReadyExceptionSchema = Type.Any({ ref: 'ResourceNotReadyException' })

export type ResourceNotReadyException = Static<typeof ResourceNotReadyExceptionSchema>

export const VersionStringSchema = Type.String({
  ref: 'VersionString',
  minLength: 1,
  maxLength: 255,
})

export type VersionString = Static<typeof VersionStringSchema>

export const TableVersionErrorSchema = Type.Object(
  {
    TableName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the table in question.' }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        VersionStringSchema,
        Type.Any({
          description:
            'The ID value of the version in question. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1.',
        }),
      ]),
    ),
    ErrorDetail: Type.Optional(
      Type.Intersect([
        ErrorDetailSchema,
        Type.Any({ description: 'The details about the error.' }),
      ]),
    ),
  },
  { ref: 'TableVersionError', description: 'An error record for table-version operations.' },
)

export type TableVersionError = Static<typeof TableVersionErrorSchema>

export const TableVersionErrorsSchema = Type.Array(TableVersionErrorSchema, {
  ref: 'TableVersionErrors',
})

export type TableVersionErrors = Static<typeof TableVersionErrorsSchema>

export const BatchDeleteTableVersionResponseSchema = Type.Object(
  {
    Errors: Type.Optional(
      Type.Intersect([
        TableVersionErrorsSchema,
        Type.Any({
          description:
            'A list of errors encountered while trying to delete the specified table versions.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteTableVersionResponse' },
)

export type BatchDeleteTableVersionResponse = Static<typeof BatchDeleteTableVersionResponseSchema>

export const BatchDeleteTableVersionListSchema = Type.Array(VersionStringSchema, {
  ref: 'BatchDeleteTableVersionList',
  minItems: 0,
  maxItems: 100,
})

export type BatchDeleteTableVersionList = Static<typeof BatchDeleteTableVersionListSchema>

export const BatchDeleteTableVersionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the table. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    VersionIds: Type.Intersect([
      BatchDeleteTableVersionListSchema,
      Type.Any({
        description:
          'A list of the IDs of versions to be deleted. A <code>VersionId</code> is a string representation of an integer. Each version is incremented by 1.',
      }),
    ]),
  },
  { ref: 'BatchDeleteTableVersionRequest' },
)

export type BatchDeleteTableVersionRequest = Static<typeof BatchDeleteTableVersionRequestSchema>

export const OrchestrationNameStringSchema = Type.String({
  ref: 'OrchestrationNameString',
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 128,
})

export type OrchestrationNameString = Static<typeof OrchestrationNameStringSchema>

export const Generic512CharStringSchema = Type.String({
  ref: 'Generic512CharString',
  minLength: 1,
  maxLength: 512,
})

export type Generic512CharString = Static<typeof Generic512CharStringSchema>

export const TimestampValueSchema = Type.String({ ref: 'TimestampValue', format: 'date-time' })

export type TimestampValue = Static<typeof TimestampValueSchema>

export const BlueprintParameterSpecSchema = Type.String({
  ref: 'BlueprintParameterSpec',
  minLength: 1,
  maxLength: 131072,
})

export type BlueprintParameterSpec = Static<typeof BlueprintParameterSpecSchema>

export const GenericStringSchema = Type.String({ ref: 'GenericString' })

export type GenericString = Static<typeof GenericStringSchema>

export const BlueprintStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'BlueprintStatus' },
)

export type BlueprintStatus = Static<typeof BlueprintStatusSchema>

export const ErrorStringSchema = Type.String({ ref: 'ErrorString' })

export type ErrorString = Static<typeof ErrorStringSchema>

export const LastActiveDefinitionSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        Generic512CharStringSchema,
        Type.Any({ description: 'The description of the blueprint.' }),
      ]),
    ),
    LastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The date and time the blueprint was last modified.' }),
      ]),
    ),
    ParameterSpec: Type.Optional(
      Type.Intersect([
        BlueprintParameterSpecSchema,
        Type.Any({ description: 'A JSON string specifying the parameters for the blueprint.' }),
      ]),
    ),
    BlueprintLocation: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'Specifies a path in Amazon S3 where the blueprint is published by the Glue developer.',
        }),
      ]),
    ),
    BlueprintServiceLocation: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'Specifies a path in Amazon S3 where the blueprint is copied when you create or update the blueprint.',
        }),
      ]),
    ),
  },
  {
    ref: 'LastActiveDefinition',
    description:
      'When there are multiple versions of a blueprint and the latest version has some errors, this attribute indicates the last successful blueprint definition that is available with the service.',
  },
)

export type LastActiveDefinition = Static<typeof LastActiveDefinitionSchema>

export const BlueprintSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        OrchestrationNameStringSchema,
        Type.Any({ description: 'The name of the blueprint.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        Generic512CharStringSchema,
        Type.Any({ description: 'The description of the blueprint.' }),
      ]),
    ),
    CreatedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The date and time the blueprint was registered.' }),
      ]),
    ),
    LastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The date and time the blueprint was last modified.' }),
      ]),
    ),
    ParameterSpec: Type.Optional(
      Type.Intersect([
        BlueprintParameterSpecSchema,
        Type.Any({
          description:
            'A JSON string that indicates the list of parameter specifications for the blueprint.',
        }),
      ]),
    ),
    BlueprintLocation: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'Specifies the path in Amazon S3 where the blueprint is published.',
        }),
      ]),
    ),
    BlueprintServiceLocation: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'Specifies a path in Amazon S3 where the blueprint is copied when you call <code>CreateBlueprint/UpdateBlueprint</code> to register the blueprint in Glue.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        BlueprintStatusSchema,
        Type.Any({
          description:
            '<p>The status of the blueprint registration.</p> <ul> <li> <p>Creating — The blueprint registration is in progress.</p> </li> <li> <p>Active — The blueprint has been successfully registered.</p> </li> <li> <p>Updating — An update to the blueprint registration is in progress.</p> </li> <li> <p>Failed — The blueprint registration failed.</p> </li> </ul>',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([ErrorStringSchema, Type.Any({ description: 'An error message.' })]),
    ),
    LastActiveDefinition: Type.Optional(
      Type.Intersect([
        LastActiveDefinitionSchema,
        Type.Any({
          description:
            'When there are multiple versions of a blueprint and the latest version has some errors, this attribute indicates the last successful blueprint definition that is available with the service.',
        }),
      ]),
    ),
  },
  { ref: 'Blueprint', description: 'The details of a blueprint.' },
)

export type Blueprint = Static<typeof BlueprintSchema>

export const BlueprintsSchema = Type.Array(BlueprintSchema, { ref: 'Blueprints' })

export type Blueprints = Static<typeof BlueprintsSchema>

export const BlueprintNamesSchema = Type.Array(OrchestrationNameStringSchema, {
  ref: 'BlueprintNames',
})

export type BlueprintNames = Static<typeof BlueprintNamesSchema>

export const BatchGetBlueprintsResponseSchema = Type.Object(
  {
    Blueprints: Type.Optional(
      Type.Intersect([
        BlueprintsSchema,
        Type.Any({
          description: 'Returns a list of blueprint as a <code>Blueprints</code> object.',
        }),
      ]),
    ),
    MissingBlueprints: Type.Optional(
      Type.Intersect([
        BlueprintNamesSchema,
        Type.Any({
          description: 'Returns a list of <code>BlueprintNames</code> that were not found.',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetBlueprintsResponse' },
)

export type BatchGetBlueprintsResponse = Static<typeof BatchGetBlueprintsResponseSchema>

export const BatchGetBlueprintNamesSchema = Type.Array(OrchestrationNameStringSchema, {
  ref: 'BatchGetBlueprintNames',
  minItems: 1,
  maxItems: 25,
})

export type BatchGetBlueprintNames = Static<typeof BatchGetBlueprintNamesSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const BatchGetBlueprintsRequestSchema = Type.Object(
  {
    Names: Type.Intersect([
      BatchGetBlueprintNamesSchema,
      Type.Any({ description: 'A list of blueprint names.' }),
    ]),
    IncludeBlueprint: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Specifies whether or not to include the blueprint in the response.',
        }),
      ]),
    ),
    IncludeParameterSpec: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Specifies whether or not to include the parameters, as a JSON string, for the blueprint in the response.',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetBlueprintsRequest' },
)

export type BatchGetBlueprintsRequest = Static<typeof BatchGetBlueprintsRequestSchema>

export const RoleSchema = Type.String({ ref: 'Role' })

export type Role = Static<typeof RoleSchema>

export const PathSchema = Type.String({ ref: 'Path' })

export type Path = Static<typeof PathSchema>

export const PathListSchema = Type.Array(PathSchema, { ref: 'PathList' })

export type PathList = Static<typeof PathListSchema>

export const ConnectionNameSchema = Type.String({ ref: 'ConnectionName' })

export type ConnectionName = Static<typeof ConnectionNameSchema>

export const NullableIntegerSchema = Type.Integer({ ref: 'NullableInteger' })

export type NullableInteger = Static<typeof NullableIntegerSchema>

export const EventQueueArnSchema = Type.String({ ref: 'EventQueueArn' })

export type EventQueueArn = Static<typeof EventQueueArnSchema>

export const S3TargetSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([PathSchema, Type.Any({ description: 'The path to the Amazon S3 target.' })]),
    ),
    Exclusions: Type.Optional(
      Type.Intersect([
        PathListSchema,
        Type.Any({
          description:
            'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
        }),
      ]),
    ),
    ConnectionName: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({
          description:
            'The name of a connection which allows a job or crawler to access data in Amazon S3 within an Amazon Virtual Private Cloud environment (Amazon VPC).',
        }),
      ]),
    ),
    SampleSize: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'Sets the number of files in each leaf folder to be crawled when crawling sample files in a dataset. If not set, all the files are crawled. A valid value is an integer between 1 and 249.',
        }),
      ]),
    ),
    EventQueueArn: Type.Optional(
      Type.Intersect([
        EventQueueArnSchema,
        Type.Any({
          description:
            'A valid Amazon SQS ARN. For example, <code>arn:aws:sqs:region:account:sqs</code>.',
        }),
      ]),
    ),
    DlqEventQueueArn: Type.Optional(
      Type.Intersect([
        EventQueueArnSchema,
        Type.Any({
          description:
            'A valid Amazon dead-letter SQS ARN. For example, <code>arn:aws:sqs:region:account:deadLetterQueue</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Target',
    description: 'Specifies a data store in Amazon Simple Storage Service (Amazon S3).',
  },
)

export type S3Target = Static<typeof S3TargetSchema>

export const S3TargetListSchema = Type.Array(S3TargetSchema, { ref: 'S3TargetList' })

export type S3TargetList = Static<typeof S3TargetListSchema>

export const JdbcMetadataEntrySchema = Type.Union(
  [Type.Literal('COMMENTS'), Type.Literal('RAWTYPES')],
  { ref: 'JdbcMetadataEntry' },
)

export type JdbcMetadataEntry = Static<typeof JdbcMetadataEntrySchema>

export const EnableAdditionalMetadataSchema = Type.Array(JdbcMetadataEntrySchema, {
  ref: 'EnableAdditionalMetadata',
})

export type EnableAdditionalMetadata = Static<typeof EnableAdditionalMetadataSchema>

export const JdbcTargetSchema = Type.Object(
  {
    ConnectionName: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({
          description: 'The name of the connection to use to connect to the JDBC target.',
        }),
      ]),
    ),
    Path: Type.Optional(
      Type.Intersect([PathSchema, Type.Any({ description: 'The path of the JDBC target.' })]),
    ),
    Exclusions: Type.Optional(
      Type.Intersect([
        PathListSchema,
        Type.Any({
          description:
            'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
        }),
      ]),
    ),
    EnableAdditionalMetadata: Type.Optional(
      Type.Intersect([
        EnableAdditionalMetadataSchema,
        Type.Any({
          description:
            '<p>Specify a value of <code>RAWTYPES</code> or <code>COMMENTS</code> to enable additional metadata in table responses. <code>RAWTYPES</code> provides the native-level datatype. <code>COMMENTS</code> provides comments associated with a column or table in the database.</p> <p>If you do not need additional metadata, keep the field empty.</p>',
        }),
      ]),
    ),
  },
  { ref: 'JdbcTarget', description: 'Specifies a JDBC data store to crawl.' },
)

export type JdbcTarget = Static<typeof JdbcTargetSchema>

export const JdbcTargetListSchema = Type.Array(JdbcTargetSchema, { ref: 'JdbcTargetList' })

export type JdbcTargetList = Static<typeof JdbcTargetListSchema>

export const MongoDBTargetSchema = Type.Object(
  {
    ConnectionName: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({
          description:
            'The name of the connection to use to connect to the Amazon DocumentDB or MongoDB target.',
        }),
      ]),
    ),
    Path: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description: 'The path of the Amazon DocumentDB or MongoDB target (database/collection).',
        }),
      ]),
    ),
    ScanAll: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether to scan all the records, or to sample rows from the table. Scanning all the records can take a long time when the table is not a high throughput table.</p> <p>A value of <code>true</code> means to scan all records, while a value of <code>false</code> means to sample the records. If no value is specified, the value defaults to <code>true</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'MongoDBTarget',
    description: 'Specifies an Amazon DocumentDB or MongoDB data store to crawl.',
  },
)

export type MongoDBTarget = Static<typeof MongoDBTargetSchema>

export const MongoDBTargetListSchema = Type.Array(MongoDBTargetSchema, { ref: 'MongoDBTargetList' })

export type MongoDBTargetList = Static<typeof MongoDBTargetListSchema>

export const NullableDoubleSchema = Type.Number({ ref: 'NullableDouble' })

export type NullableDouble = Static<typeof NullableDoubleSchema>

export const DynamoDBTargetSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({ description: 'The name of the DynamoDB table to crawl.' }),
      ]),
    ),
    scanAll: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether to scan all the records, or to sample rows from the table. Scanning all the records can take a long time when the table is not a high throughput table.</p> <p>A value of <code>true</code> means to scan all records, while a value of <code>false</code> means to sample the records. If no value is specified, the value defaults to <code>true</code>.</p>',
        }),
      ]),
    ),
    scanRate: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>The percentage of the configured read capacity units to use by the Glue crawler. Read capacity units is a term defined by DynamoDB, and is a numeric value that acts as rate limiter for the number of reads that can be performed on that table per second.</p> <p>The valid values are null or a value between 0.1 to 1.5. A null value is used when user does not provide a value, and defaults to 0.5 of the configured Read Capacity Unit (for provisioned tables), or 0.25 of the max configured Read Capacity Unit (for tables using on-demand mode).</p>',
        }),
      ]),
    ),
  },
  { ref: 'DynamoDBTarget', description: 'Specifies an Amazon DynamoDB table to crawl.' },
)

export type DynamoDBTarget = Static<typeof DynamoDBTargetSchema>

export const DynamoDBTargetListSchema = Type.Array(DynamoDBTargetSchema, {
  ref: 'DynamoDBTargetList',
})

export type DynamoDBTargetList = Static<typeof DynamoDBTargetListSchema>

export const CatalogTablesListSchema = Type.Array(NameStringSchema, {
  ref: 'CatalogTablesList',
  minItems: 1,
})

export type CatalogTablesList = Static<typeof CatalogTablesListSchema>

export const CatalogTargetSchema = Type.Object(
  {
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the database to be synchronized.' }),
    ]),
    Tables: Type.Intersect([
      CatalogTablesListSchema,
      Type.Any({ description: 'A list of the tables to be synchronized.' }),
    ]),
    ConnectionName: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({
          description:
            'The name of the connection for an Amazon S3-backed Data Catalog table to be a target of the crawl when using a <code>Catalog</code> connection type paired with a <code>NETWORK</code> Connection type.',
        }),
      ]),
    ),
    EventQueueArn: Type.Optional(
      Type.Intersect([
        EventQueueArnSchema,
        Type.Any({
          description:
            'A valid Amazon SQS ARN. For example, <code>arn:aws:sqs:region:account:sqs</code>.',
        }),
      ]),
    ),
    DlqEventQueueArn: Type.Optional(
      Type.Intersect([
        EventQueueArnSchema,
        Type.Any({
          description:
            'A valid Amazon dead-letter SQS ARN. For example, <code>arn:aws:sqs:region:account:deadLetterQueue</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CatalogTarget', description: 'Specifies an Glue Data Catalog target.' },
)

export type CatalogTarget = Static<typeof CatalogTargetSchema>

export const CatalogTargetListSchema = Type.Array(CatalogTargetSchema, { ref: 'CatalogTargetList' })

export type CatalogTargetList = Static<typeof CatalogTargetListSchema>

export const DeltaTargetSchema = Type.Object(
  {
    DeltaTables: Type.Optional(
      Type.Intersect([
        PathListSchema,
        Type.Any({ description: 'A list of the Amazon S3 paths to the Delta tables.' }),
      ]),
    ),
    ConnectionName: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({
          description: 'The name of the connection to use to connect to the Delta table target.',
        }),
      ]),
    ),
    WriteManifest: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Specifies whether to write the manifest files to the Delta table path.',
        }),
      ]),
    ),
    CreateNativeDeltaTable: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Specifies whether the crawler will create native tables, to allow integration with query engines that support querying of the Delta transaction log directly.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeltaTarget',
    description: 'Specifies a Delta data store to crawl one or more Delta tables.',
  },
)

export type DeltaTarget = Static<typeof DeltaTargetSchema>

export const DeltaTargetListSchema = Type.Array(DeltaTargetSchema, { ref: 'DeltaTargetList' })

export type DeltaTargetList = Static<typeof DeltaTargetListSchema>

export const IcebergTargetSchema = Type.Object(
  {
    Paths: Type.Optional(
      Type.Intersect([
        PathListSchema,
        Type.Any({
          description:
            'One or more Amazon S3 paths that contains Iceberg metadata folders as <code>s3://bucket/prefix</code>.',
        }),
      ]),
    ),
    ConnectionName: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({
          description: 'The name of the connection to use to connect to the Iceberg target.',
        }),
      ]),
    ),
    Exclusions: Type.Optional(
      Type.Intersect([
        PathListSchema,
        Type.Any({
          description:
            'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
        }),
      ]),
    ),
    MaximumTraversalDepth: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The maximum depth of Amazon S3 paths that the crawler can traverse to discover the Iceberg metadata folder in your Amazon S3 path. Used to limit the crawler run time.',
        }),
      ]),
    ),
  },
  {
    ref: 'IcebergTarget',
    description:
      'Specifies an Apache Iceberg data source where Iceberg tables are stored in Amazon S3.',
  },
)

export type IcebergTarget = Static<typeof IcebergTargetSchema>

export const IcebergTargetListSchema = Type.Array(IcebergTargetSchema, { ref: 'IcebergTargetList' })

export type IcebergTargetList = Static<typeof IcebergTargetListSchema>

export const HudiTargetSchema = Type.Object(
  {
    Paths: Type.Optional(
      Type.Intersect([
        PathListSchema,
        Type.Any({
          description:
            '<p>An array of Amazon S3 location strings for Hudi, each indicating the root folder with which the metadata files for a Hudi table resides. The Hudi folder may be located in a child folder of the root folder.</p> <p>The crawler will scan all folders underneath a path for a Hudi folder.</p>',
        }),
      ]),
    ),
    ConnectionName: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({
          description:
            'The name of the connection to use to connect to the Hudi target. If your Hudi files are stored in buckets that require VPC authorization, you can set their connection properties here.',
        }),
      ]),
    ),
    Exclusions: Type.Optional(
      Type.Intersect([
        PathListSchema,
        Type.Any({
          description:
            'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
        }),
      ]),
    ),
    MaximumTraversalDepth: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The maximum depth of Amazon S3 paths that the crawler can traverse to discover the Hudi metadata folder in your Amazon S3 path. Used to limit the crawler run time.',
        }),
      ]),
    ),
  },
  { ref: 'HudiTarget', description: 'Specifies an Apache Hudi data source.' },
)

export type HudiTarget = Static<typeof HudiTargetSchema>

export const HudiTargetListSchema = Type.Array(HudiTargetSchema, { ref: 'HudiTargetList' })

export type HudiTargetList = Static<typeof HudiTargetListSchema>

export const CrawlerTargetsSchema = Type.Object(
  {
    S3Targets: Type.Optional(
      Type.Intersect([
        S3TargetListSchema,
        Type.Any({ description: 'Specifies Amazon Simple Storage Service (Amazon S3) targets.' }),
      ]),
    ),
    JdbcTargets: Type.Optional(
      Type.Intersect([JdbcTargetListSchema, Type.Any({ description: 'Specifies JDBC targets.' })]),
    ),
    MongoDBTargets: Type.Optional(
      Type.Intersect([
        MongoDBTargetListSchema,
        Type.Any({ description: 'Specifies Amazon DocumentDB or MongoDB targets.' }),
      ]),
    ),
    DynamoDBTargets: Type.Optional(
      Type.Intersect([
        DynamoDBTargetListSchema,
        Type.Any({ description: 'Specifies Amazon DynamoDB targets.' }),
      ]),
    ),
    CatalogTargets: Type.Optional(
      Type.Intersect([
        CatalogTargetListSchema,
        Type.Any({ description: 'Specifies Glue Data Catalog targets.' }),
      ]),
    ),
    DeltaTargets: Type.Optional(
      Type.Intersect([
        DeltaTargetListSchema,
        Type.Any({ description: 'Specifies Delta data store targets.' }),
      ]),
    ),
    IcebergTargets: Type.Optional(
      Type.Intersect([
        IcebergTargetListSchema,
        Type.Any({ description: 'Specifies Apache Iceberg data store targets.' }),
      ]),
    ),
    HudiTargets: Type.Optional(
      Type.Intersect([
        HudiTargetListSchema,
        Type.Any({ description: 'Specifies Apache Hudi data store targets.' }),
      ]),
    ),
  },
  { ref: 'CrawlerTargets', description: 'Specifies data stores to crawl.' },
)

export type CrawlerTargets = Static<typeof CrawlerTargetsSchema>

export const DatabaseNameSchema = Type.String({ ref: 'DatabaseName' })

export type DatabaseName = Static<typeof DatabaseNameSchema>

export const ClassifierNameListSchema = Type.Array(NameStringSchema, { ref: 'ClassifierNameList' })

export type ClassifierNameList = Static<typeof ClassifierNameListSchema>

export const RecrawlBehaviorSchema = Type.Union(
  [
    Type.Literal('CRAWL_EVERYTHING'),
    Type.Literal('CRAWL_NEW_FOLDERS_ONLY'),
    Type.Literal('CRAWL_EVENT_MODE'),
  ],
  { ref: 'RecrawlBehavior' },
)

export type RecrawlBehavior = Static<typeof RecrawlBehaviorSchema>

export const RecrawlPolicySchema = Type.Object(
  {
    RecrawlBehavior: Type.Optional(
      Type.Intersect([
        RecrawlBehaviorSchema,
        Type.Any({
          description:
            '<p>Specifies whether to crawl the entire dataset again or to crawl only folders that were added since the last crawler run.</p> <p>A value of <code>CRAWL_EVERYTHING</code> specifies crawling the entire dataset again.</p> <p>A value of <code>CRAWL_NEW_FOLDERS_ONLY</code> specifies crawling only folders that were added since the last crawler run.</p> <p>A value of <code>CRAWL_EVENT_MODE</code> specifies crawling only the changes identified by Amazon S3 events.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'RecrawlPolicy',
    description:
      'When crawling an Amazon S3 data source after the first crawl is complete, specifies whether to crawl the entire dataset again or to crawl only folders that were added since the last crawler run. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/incremental-crawls.html">Incremental Crawls in Glue</a> in the developer guide.',
  },
)

export type RecrawlPolicy = Static<typeof RecrawlPolicySchema>

export const UpdateBehaviorSchema = Type.Union(
  [Type.Literal('LOG'), Type.Literal('UPDATE_IN_DATABASE')],
  { ref: 'UpdateBehavior' },
)

export type UpdateBehavior = Static<typeof UpdateBehaviorSchema>

export const DeleteBehaviorSchema = Type.Union(
  [
    Type.Literal('LOG'),
    Type.Literal('DELETE_FROM_DATABASE'),
    Type.Literal('DEPRECATE_IN_DATABASE'),
  ],
  { ref: 'DeleteBehavior' },
)

export type DeleteBehavior = Static<typeof DeleteBehaviorSchema>

export const SchemaChangePolicySchema = Type.Object(
  {
    UpdateBehavior: Type.Optional(
      Type.Intersect([
        UpdateBehaviorSchema,
        Type.Any({ description: 'The update behavior when the crawler finds a changed schema.' }),
      ]),
    ),
    DeleteBehavior: Type.Optional(
      Type.Intersect([
        DeleteBehaviorSchema,
        Type.Any({ description: 'The deletion behavior when the crawler finds a deleted object.' }),
      ]),
    ),
  },
  {
    ref: 'SchemaChangePolicy',
    description: 'A policy that specifies update and deletion behaviors for the crawler.',
  },
)

export type SchemaChangePolicy = Static<typeof SchemaChangePolicySchema>

export const CrawlerLineageSettingsSchema = Type.Union(
  [Type.Literal('ENABLE'), Type.Literal('DISABLE')],
  { ref: 'CrawlerLineageSettings' },
)

export type CrawlerLineageSettings = Static<typeof CrawlerLineageSettingsSchema>

export const LineageConfigurationSchema = Type.Object(
  {
    CrawlerLineageSettings: Type.Optional(
      Type.Intersect([
        CrawlerLineageSettingsSchema,
        Type.Any({
          description:
            '<p>Specifies whether data lineage is enabled for the crawler. Valid values are:</p> <ul> <li> <p>ENABLE: enables data lineage for the crawler</p> </li> <li> <p>DISABLE: disables data lineage for the crawler</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'LineageConfiguration',
    description: 'Specifies data lineage configuration settings for the crawler.',
  },
)

export type LineageConfiguration = Static<typeof LineageConfigurationSchema>

export const CrawlerStateSchema = Type.Union(
  [Type.Literal('READY'), Type.Literal('RUNNING'), Type.Literal('STOPPING')],
  { ref: 'CrawlerState' },
)

export type CrawlerState = Static<typeof CrawlerStateSchema>

export const TablePrefixSchema = Type.String({ ref: 'TablePrefix', minLength: 0, maxLength: 128 })

export type TablePrefix = Static<typeof TablePrefixSchema>

export const CronExpressionSchema = Type.String({ ref: 'CronExpression' })

export type CronExpression = Static<typeof CronExpressionSchema>

export const ScheduleStateSchema = Type.Union(
  [Type.Literal('SCHEDULED'), Type.Literal('NOT_SCHEDULED'), Type.Literal('TRANSITIONING')],
  { ref: 'ScheduleState' },
)

export type ScheduleState = Static<typeof ScheduleStateSchema>

export const ScheduleSchema = Type.Object(
  {
    ScheduleExpression: Type.Optional(
      Type.Intersect([
        CronExpressionSchema,
        Type.Any({
          description:
            'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ScheduleStateSchema,
        Type.Any({ description: 'The state of the schedule.' }),
      ]),
    ),
  },
  {
    ref: 'Schedule',
    description: 'A scheduling object using a <code>cron</code> statement to schedule an event.',
  },
)

export type Schedule = Static<typeof ScheduleSchema>

export const MillisecondsCountSchema = Type.Integer({ ref: 'MillisecondsCount' })

export type MillisecondsCount = Static<typeof MillisecondsCountSchema>

export const LastCrawlStatusSchema = Type.Union(
  [Type.Literal('SUCCEEDED'), Type.Literal('CANCELLED'), Type.Literal('FAILED')],
  { ref: 'LastCrawlStatus' },
)

export type LastCrawlStatus = Static<typeof LastCrawlStatusSchema>

export const LogGroupSchema = Type.String({
  ref: 'LogGroup',
  pattern: '[\\.\\-_/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export type LogGroup = Static<typeof LogGroupSchema>

export const LogStreamSchema = Type.String({
  ref: 'LogStream',
  pattern: '[^:*]*',
  minLength: 1,
  maxLength: 512,
})

export type LogStream = Static<typeof LogStreamSchema>

export const MessagePrefixSchema = Type.String({
  ref: 'MessagePrefix',
  minLength: 1,
  maxLength: 255,
})

export type MessagePrefix = Static<typeof MessagePrefixSchema>

export const LastCrawlInfoSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        LastCrawlStatusSchema,
        Type.Any({ description: 'Status of the last crawl.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({
          description: 'If an error occurred, the error information about the last crawl.',
        }),
      ]),
    ),
    LogGroup: Type.Optional(
      Type.Intersect([
        LogGroupSchema,
        Type.Any({ description: 'The log group for the last crawl.' }),
      ]),
    ),
    LogStream: Type.Optional(
      Type.Intersect([
        LogStreamSchema,
        Type.Any({ description: 'The log stream for the last crawl.' }),
      ]),
    ),
    MessagePrefix: Type.Optional(
      Type.Intersect([
        MessagePrefixSchema,
        Type.Any({ description: 'The prefix for a message about this crawl.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the crawl started.' }),
      ]),
    ),
  },
  {
    ref: 'LastCrawlInfo',
    description: 'Status and error information about the most recent crawl.',
  },
)

export type LastCrawlInfo = Static<typeof LastCrawlInfoSchema>

export const VersionIdSchema = Type.Integer({ ref: 'VersionId' })

export type VersionId = Static<typeof VersionIdSchema>

export const CrawlerConfigurationSchema = Type.String({ ref: 'CrawlerConfiguration' })

export type CrawlerConfiguration = Static<typeof CrawlerConfigurationSchema>

export const CrawlerSecurityConfigurationSchema = Type.String({
  ref: 'CrawlerSecurityConfiguration',
  minLength: 0,
  maxLength: 128,
})

export type CrawlerSecurityConfiguration = Static<typeof CrawlerSecurityConfigurationSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId', minLength: 0, maxLength: 12 })

export type AccountId = Static<typeof AccountIdSchema>

export const LakeFormationConfigurationSchema = Type.Object(
  {
    UseLakeFormationCredentials: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Specifies whether to use Lake Formation credentials for the crawler instead of the IAM role credentials.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'Required for cross account crawls. For same account crawls as the target data, this can be left as null.',
        }),
      ]),
    ),
  },
  {
    ref: 'LakeFormationConfiguration',
    description: 'Specifies Lake Formation configuration settings for the crawler.',
  },
)

export type LakeFormationConfiguration = Static<typeof LakeFormationConfigurationSchema>

export const CrawlerSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the crawler.' })]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of an IAM role that's used to access customer resources, such as Amazon Simple Storage Service (Amazon S3) data.",
        }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        CrawlerTargetsSchema,
        Type.Any({ description: 'A collection of targets to crawl.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        DatabaseNameSchema,
        Type.Any({
          description: "The name of the database in which the crawler's output is stored.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the crawler.' }),
      ]),
    ),
    Classifiers: Type.Optional(
      Type.Intersect([
        ClassifierNameListSchema,
        Type.Any({
          description:
            'A list of UTF-8 strings that specify the custom classifiers that are associated with the crawler.',
        }),
      ]),
    ),
    RecrawlPolicy: Type.Optional(
      Type.Intersect([
        RecrawlPolicySchema,
        Type.Any({
          description:
            'A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.',
        }),
      ]),
    ),
    SchemaChangePolicy: Type.Optional(
      Type.Intersect([
        SchemaChangePolicySchema,
        Type.Any({
          description: 'The policy that specifies update and delete behaviors for the crawler.',
        }),
      ]),
    ),
    LineageConfiguration: Type.Optional(
      Type.Intersect([
        LineageConfigurationSchema,
        Type.Any({
          description:
            'A configuration that specifies whether data lineage is enabled for the crawler.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        CrawlerStateSchema,
        Type.Any({
          description: 'Indicates whether the crawler is running, or whether a run is pending.',
        }),
      ]),
    ),
    TablePrefix: Type.Optional(
      Type.Intersect([
        TablePrefixSchema,
        Type.Any({ description: 'The prefix added to the names of tables that are created.' }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        ScheduleSchema,
        Type.Any({ description: 'For scheduled crawlers, the schedule when the crawler runs.' }),
      ]),
    ),
    CrawlElapsedTime: Type.Optional(
      Type.Intersect([
        MillisecondsCountSchema,
        Type.Any({
          description:
            'If the crawler is running, contains the total time elapsed since the last crawl began.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the crawler was created.' }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the crawler was last updated.' }),
      ]),
    ),
    LastCrawl: Type.Optional(
      Type.Intersect([
        LastCrawlInfoSchema,
        Type.Any({
          description:
            'The status of the last crawl, and potentially error information if an error occurred.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([VersionIdSchema, Type.Any({ description: 'The version of the crawler.' })]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        CrawlerConfigurationSchema,
        Type.Any({
          description:
            'Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler\'s behavior. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html">Setting crawler configuration options</a>.',
        }),
      ]),
    ),
    CrawlerSecurityConfiguration: Type.Optional(
      Type.Intersect([
        CrawlerSecurityConfigurationSchema,
        Type.Any({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.',
        }),
      ]),
    ),
    LakeFormationConfiguration: Type.Optional(
      Type.Intersect([
        LakeFormationConfigurationSchema,
        Type.Any({
          description:
            'Specifies whether the crawler should use Lake Formation credentials for the crawler instead of the IAM role credentials.',
        }),
      ]),
    ),
  },
  {
    ref: 'Crawler',
    description:
      'Specifies a crawler program that examines a data source and uses classifiers to try to determine its schema. If successful, the crawler records metadata concerning the data source in the Glue Data Catalog.',
  },
)

export type Crawler = Static<typeof CrawlerSchema>

export const CrawlerListSchema = Type.Array(CrawlerSchema, { ref: 'CrawlerList' })

export type CrawlerList = Static<typeof CrawlerListSchema>

export const CrawlerNameListSchema = Type.Array(NameStringSchema, {
  ref: 'CrawlerNameList',
  minItems: 0,
  maxItems: 100,
})

export type CrawlerNameList = Static<typeof CrawlerNameListSchema>

export const BatchGetCrawlersResponseSchema = Type.Object(
  {
    Crawlers: Type.Optional(
      Type.Intersect([
        CrawlerListSchema,
        Type.Any({ description: 'A list of crawler definitions.' }),
      ]),
    ),
    CrawlersNotFound: Type.Optional(
      Type.Intersect([
        CrawlerNameListSchema,
        Type.Any({ description: 'A list of names of crawlers that were not found.' }),
      ]),
    ),
  },
  { ref: 'BatchGetCrawlersResponse' },
)

export type BatchGetCrawlersResponse = Static<typeof BatchGetCrawlersResponseSchema>

export const BatchGetCrawlersRequestSchema = Type.Object(
  {
    CrawlerNames: Type.Intersect([
      CrawlerNameListSchema,
      Type.Any({
        description:
          'A list of crawler names, which might be the names returned from the <code>ListCrawlers</code> operation.',
      }),
    ]),
  },
  { ref: 'BatchGetCrawlersRequest' },
)

export type BatchGetCrawlersRequest = Static<typeof BatchGetCrawlersRequestSchema>

export const ContextWordsSchema = Type.Array(NameStringSchema, {
  ref: 'ContextWords',
  minItems: 1,
  maxItems: 20,
})

export type ContextWords = Static<typeof ContextWordsSchema>

export const CustomEntityTypeSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'A name for the custom pattern that allows it to be retrieved or deleted later. This name must be unique per Amazon Web Services account.',
      }),
    ]),
    RegexString: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'A regular expression string that is used for detecting sensitive data in a custom pattern.',
      }),
    ]),
    ContextWords: Type.Optional(
      Type.Intersect([
        ContextWordsSchema,
        Type.Any({
          description:
            '<p>A list of context words. If none of these context words are found within the vicinity of the regular expression the data will not be detected as sensitive data.</p> <p>If no context words are passed only a regular expression is checked.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomEntityType',
    description:
      'An object representing a custom pattern for detecting sensitive data across the columns and rows of your structured data.',
  },
)

export type CustomEntityType = Static<typeof CustomEntityTypeSchema>

export const CustomEntityTypesSchema = Type.Array(CustomEntityTypeSchema, {
  ref: 'CustomEntityTypes',
})

export type CustomEntityTypes = Static<typeof CustomEntityTypesSchema>

export const CustomEntityTypeNamesSchema = Type.Array(NameStringSchema, {
  ref: 'CustomEntityTypeNames',
  minItems: 1,
  maxItems: 50,
})

export type CustomEntityTypeNames = Static<typeof CustomEntityTypeNamesSchema>

export const BatchGetCustomEntityTypesResponseSchema = Type.Object(
  {
    CustomEntityTypes: Type.Optional(
      Type.Intersect([
        CustomEntityTypesSchema,
        Type.Any({
          description:
            'A list of <code>CustomEntityType</code> objects representing the custom patterns that have been created.',
        }),
      ]),
    ),
    CustomEntityTypesNotFound: Type.Optional(
      Type.Intersect([
        CustomEntityTypeNamesSchema,
        Type.Any({ description: 'A list of the names of custom patterns that were not found.' }),
      ]),
    ),
  },
  { ref: 'BatchGetCustomEntityTypesResponse' },
)

export type BatchGetCustomEntityTypesResponse = Static<
  typeof BatchGetCustomEntityTypesResponseSchema
>

export const BatchGetCustomEntityTypesRequestSchema = Type.Object(
  {
    Names: Type.Intersect([
      CustomEntityTypeNamesSchema,
      Type.Any({
        description: 'A list of names of the custom patterns that you want to retrieve.',
      }),
    ]),
  },
  { ref: 'BatchGetCustomEntityTypesRequest' },
)

export type BatchGetCustomEntityTypesRequest = Static<typeof BatchGetCustomEntityTypesRequestSchema>

export const HashStringSchema = Type.String({ ref: 'HashString', minLength: 1, maxLength: 255 })

export type HashString = Static<typeof HashStringSchema>

export const GenericBoundedDoubleSchema = Type.Number({
  ref: 'GenericBoundedDouble',
  minimum: 0,
  maximum: 1,
})

export type GenericBoundedDouble = Static<typeof GenericBoundedDoubleSchema>

export const GlueTableAdditionalOptionsSchema = Type.Record(
  Type.String(),
  DescriptionStringSchema,
  { ref: 'GlueTableAdditionalOptions', minProperties: 1, maxProperties: 10 },
)

export type GlueTableAdditionalOptions = Static<typeof GlueTableAdditionalOptionsSchema>

export const GlueTableSchema = Type.Object(
  {
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'A database name in the Glue Data Catalog.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'A table name in the Glue Data Catalog.' }),
    ]),
    CatalogId: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'A unique identifier for the Glue Data Catalog.' }),
      ]),
    ),
    ConnectionName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the connection to the Glue Data Catalog.' }),
      ]),
    ),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        GlueTableAdditionalOptionsSchema,
        Type.Any({
          description:
            '<p>Additional options for the table. Currently there are two keys supported:</p> <ul> <li> <p> <code>pushDownPredicate</code>: to filter on partitions without having to list and read all the files in your dataset.</p> </li> <li> <p> <code>catalogPartitionPredicate</code>: to use server-side partition pruning using partition indexes in the Glue Data Catalog.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'GlueTable',
    description:
      'The database and table in the Glue Data Catalog that is used for input or output data.',
  },
)

export type GlueTable = Static<typeof GlueTableSchema>

export const DataSourceSchema = Type.Object(
  { GlueTable: Type.Intersect([GlueTableSchema, Type.Any({ description: 'An Glue table.' })]) },
  {
    ref: 'DataSource',
    description: 'A data source (an Glue table) for which you want data quality results.',
  },
)

export type DataSource = Static<typeof DataSourceSchema>

export const DataQualityRuleResultStatusSchema = Type.Union(
  [Type.Literal('PASS'), Type.Literal('FAIL'), Type.Literal('ERROR')],
  { ref: 'DataQualityRuleResultStatus' },
)

export type DataQualityRuleResultStatus = Static<typeof DataQualityRuleResultStatusSchema>

export const EvaluatedMetricsMapSchema = Type.Record(Type.String(), NullableDoubleSchema, {
  ref: 'EvaluatedMetricsMap',
})

export type EvaluatedMetricsMap = Static<typeof EvaluatedMetricsMapSchema>

export const DataQualityRuleResultSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the data quality rule.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the data quality rule.' }),
      ]),
    ),
    EvaluationMessage: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'An evaluation message.' }),
      ]),
    ),
    Result: Type.Optional(
      Type.Intersect([
        DataQualityRuleResultStatusSchema,
        Type.Any({ description: 'A pass or fail status for the rule.' }),
      ]),
    ),
    EvaluatedMetrics: Type.Optional(
      Type.Intersect([
        EvaluatedMetricsMapSchema,
        Type.Any({ description: 'A map of metrics associated with the evaluation of the rule.' }),
      ]),
    ),
  },
  {
    ref: 'DataQualityRuleResult',
    description: 'Describes the result of the evaluation of a data quality rule.',
  },
)

export type DataQualityRuleResult = Static<typeof DataQualityRuleResultSchema>

export const DataQualityRuleResultsSchema = Type.Array(DataQualityRuleResultSchema, {
  ref: 'DataQualityRuleResults',
  minItems: 1,
  maxItems: 2000,
})

export type DataQualityRuleResults = Static<typeof DataQualityRuleResultsSchema>

export const DataQualityResultSchema = Type.Object(
  {
    ResultId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'A unique result ID for the data quality result.' }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        GenericBoundedDoubleSchema,
        Type.Any({
          description:
            'An aggregate data quality score. Represents the ratio of rules that passed to the total number of rules.',
        }),
      ]),
    ),
    DataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({ description: 'The table associated with the data quality result, if any.' }),
      ]),
    ),
    RulesetName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The name of the ruleset associated with the data quality result.',
        }),
      ]),
    ),
    EvaluationContext: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'In the context of a job in Glue Studio, each node in the canvas is typically assigned some sort of name and data quality nodes will have names. In the case of multiple nodes, the <code>evaluationContext</code> can differentiate the nodes.',
        }),
      ]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when this data quality run started.' }),
      ]),
    ),
    CompletedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when this data quality run completed.' }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The job name associated with the data quality result, if any.' }),
      ]),
    ),
    JobRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({
          description: 'The job run ID associated with the data quality result, if any.',
        }),
      ]),
    ),
    RulesetEvaluationRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({
          description: 'The unique run ID for the ruleset evaluation for this data quality result.',
        }),
      ]),
    ),
    RuleResults: Type.Optional(
      Type.Intersect([
        DataQualityRuleResultsSchema,
        Type.Any({
          description:
            'A list of <code>DataQualityRuleResult</code> objects representing the results for each rule. ',
        }),
      ]),
    ),
  },
  { ref: 'DataQualityResult', description: 'Describes a data quality result.' },
)

export type DataQualityResult = Static<typeof DataQualityResultSchema>

export const DataQualityResultsListSchema = Type.Array(DataQualityResultSchema, {
  ref: 'DataQualityResultsList',
})

export type DataQualityResultsList = Static<typeof DataQualityResultsListSchema>

export const DataQualityResultIdsSchema = Type.Array(HashStringSchema, {
  ref: 'DataQualityResultIds',
  minItems: 1,
  maxItems: 100,
})

export type DataQualityResultIds = Static<typeof DataQualityResultIdsSchema>

export const BatchGetDataQualityResultResponseSchema = Type.Object(
  {
    Results: Type.Intersect([
      DataQualityResultsListSchema,
      Type.Any({
        description:
          'A list of <code>DataQualityResult</code> objects representing the data quality results.',
      }),
    ]),
    ResultsNotFound: Type.Optional(
      Type.Intersect([
        DataQualityResultIdsSchema,
        Type.Any({ description: 'A list of result IDs for which results were not found.' }),
      ]),
    ),
  },
  { ref: 'BatchGetDataQualityResultResponse' },
)

export type BatchGetDataQualityResultResponse = Static<
  typeof BatchGetDataQualityResultResponseSchema
>

export const BatchGetDataQualityResultRequestSchema = Type.Object(
  {
    ResultIds: Type.Intersect([
      DataQualityResultIdsSchema,
      Type.Any({ description: 'A list of unique result IDs for the data quality results.' }),
    ]),
  },
  { ref: 'BatchGetDataQualityResultRequest' },
)

export type BatchGetDataQualityResultRequest = Static<typeof BatchGetDataQualityResultRequestSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: 'arn:aws:iam::\\d{12}:role/.*',
})

export type RoleArn = Static<typeof RoleArnSchema>

export const StringListSchema = Type.Array(GenericStringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const IntegerValueSchema = Type.Integer({ ref: 'IntegerValue' })

export type IntegerValue = Static<typeof IntegerValueSchema>

export const WorkerTypeSchema = Type.Union(
  [
    Type.Literal('Standard'),
    Type.Literal('G.1X'),
    Type.Literal('G.2X'),
    Type.Literal('G.025X'),
    Type.Literal('G.4X'),
    Type.Literal('G.8X'),
    Type.Literal('Z.2X'),
  ],
  { ref: 'WorkerType' },
)

export type WorkerType = Static<typeof WorkerTypeSchema>

export const GlueVersionStringSchema = Type.String({
  ref: 'GlueVersionString',
  pattern: '^\\w+\\.\\w+$',
  minLength: 1,
  maxLength: 255,
})

export type GlueVersionString = Static<typeof GlueVersionStringSchema>

export const PublicKeysListSchema = Type.Array(GenericStringSchema, {
  ref: 'PublicKeysList',
  maxItems: 5,
})

export type PublicKeysList = Static<typeof PublicKeysListSchema>

export const MapValueSchema = Type.Record(Type.String(), GenericStringSchema, {
  ref: 'MapValue',
  minProperties: 0,
  maxProperties: 100,
})

export type MapValue = Static<typeof MapValueSchema>

export const DevEndpointSchema = Type.Object(
  {
    EndpointName: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The name of the <code>DevEndpoint</code>.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role used in this <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'A list of security group identifiers used in this <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The subnet ID for this <code>DevEndpoint</code>.' }),
      ]),
    ),
    YarnEndpointAddress: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The YARN endpoint address used by this <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    PrivateAddress: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A private IP address to access the <code>DevEndpoint</code> within a VPC if the <code>DevEndpoint</code> is created within one. The <code>PrivateAddress</code> field is present only when you create the <code>DevEndpoint</code> within your VPC.',
        }),
      ]),
    ),
    ZeppelinRemoteSparkInterpreterPort: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({
          description: 'The Apache Zeppelin port for the remote Apache Spark interpreter.',
        }),
      ]),
    ),
    PublicAddress: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The public IP address used by this <code>DevEndpoint</code>. The <code>PublicAddress</code> field is present only when you create a non-virtual private cloud (VPC) <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The current status of this <code>DevEndpoint</code>.' }),
      ]),
    ),
    WorkerType: Type.Optional(
      Type.Intersect([
        WorkerTypeSchema,
        Type.Any({
          description:
            '<p>The type of predefined worker that is allocated to the development endpoint. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPU, 16 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPU, 32 GB of memory, 128 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> </ul> <p>Known issue: when a development endpoint is created with the <code>G.2X</code> <code>WorkerType</code> configuration, the Spark drivers for the development endpoint will run on 4 vCPU, 16 GB of memory, and a 64 GB disk. </p>',
        }),
      ]),
    ),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            '<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for running your ETL scripts on development endpoints. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Development endpoints that are created without specifying a Glue version default to Glue 0.9.</p> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
        }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            '<p>The number of workers of a defined <code>workerType</code> that are allocated to the development endpoint.</p> <p>The maximum number of workers you can define are 299 for <code>G.1X</code>, and 149 for <code>G.2X</code>. </p>',
        }),
      ]),
    ),
    NumberOfNodes: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({
          description:
            'The number of Glue Data Processing Units (DPUs) allocated to this <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The Amazon Web Services Availability Zone where this <code>DevEndpoint</code> is located.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The ID of the virtual private cloud (VPC) used by this <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    ExtraPythonLibsS3Path: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>The paths to one or more Python libraries in an Amazon S3 bucket that should be loaded in your <code>DevEndpoint</code>. Multiple values must be complete paths separated by a comma.</p> <note> <p>You can only use pure Python libraries with a <code>DevEndpoint</code>. Libraries that rely on C extensions, such as the <a href="http://pandas.pydata.org/">pandas</a> Python data analysis library, are not currently supported.</p> </note>',
        }),
      ]),
    ),
    ExtraJarsS3Path: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>The path to one or more Java <code>.jar</code> files in an S3 bucket that should be loaded in your <code>DevEndpoint</code>.</p> <note> <p>You can only use pure Java/Scala libraries with a <code>DevEndpoint</code>.</p> </note>',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The reason for a current failure in this <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    LastUpdateStatus: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The status of the last update.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The point in time at which this DevEndpoint was created.' }),
      ]),
    ),
    LastModifiedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({
          description:
            'The point in time at which this <code>DevEndpoint</code> was last modified.',
        }),
      ]),
    ),
    PublicKey: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The public key to be used by this <code>DevEndpoint</code> for authentication. This attribute is provided for backward compatibility because the recommended attribute to use is public keys.',
        }),
      ]),
    ),
    PublicKeys: Type.Optional(
      Type.Intersect([
        PublicKeysListSchema,
        Type.Any({
          description:
            '<p>A list of public keys to be used by the <code>DevEndpoints</code> for authentication. Using this attribute is preferred over a single public key because the public keys allow you to have a different private key per client.</p> <note> <p>If you previously created an endpoint with a public key, you must remove that key to be able to set a list of public keys. Call the <code>UpdateDevEndpoint</code> API operation with the public key content in the <code>deletePublicKeys</code> attribute, and the list of new keys in the <code>addPublicKeys</code> attribute.</p> </note>',
        }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used with this <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    Arguments: Type.Optional(
      Type.Intersect([
        MapValueSchema,
        Type.Any({
          description:
            '<p>A map of arguments used to configure the <code>DevEndpoint</code>.</p> <p>Valid arguments are:</p> <ul> <li> <p> <code>"--enable-glue-datacatalog": ""</code> </p> </li> </ul> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DevEndpoint',
    description:
      'A development endpoint where a developer can remotely debug extract, transform, and load (ETL) scripts.',
  },
)

export type DevEndpoint = Static<typeof DevEndpointSchema>

export const DevEndpointListSchema = Type.Array(DevEndpointSchema, { ref: 'DevEndpointList' })

export type DevEndpointList = Static<typeof DevEndpointListSchema>

export const DevEndpointNamesSchema = Type.Array(GenericStringSchema, {
  ref: 'DevEndpointNames',
  minItems: 1,
  maxItems: 25,
})

export type DevEndpointNames = Static<typeof DevEndpointNamesSchema>

export const BatchGetDevEndpointsResponseSchema = Type.Object(
  {
    DevEndpoints: Type.Optional(
      Type.Intersect([
        DevEndpointListSchema,
        Type.Any({ description: 'A list of <code>DevEndpoint</code> definitions.' }),
      ]),
    ),
    DevEndpointsNotFound: Type.Optional(
      Type.Intersect([
        DevEndpointNamesSchema,
        Type.Any({ description: 'A list of <code>DevEndpoints</code> not found.' }),
      ]),
    ),
  },
  { ref: 'BatchGetDevEndpointsResponse' },
)

export type BatchGetDevEndpointsResponse = Static<typeof BatchGetDevEndpointsResponseSchema>

export const BatchGetDevEndpointsRequestSchema = Type.Object(
  {
    DevEndpointNames: Type.Intersect([
      DevEndpointNamesSchema,
      Type.Any({
        description:
          'The list of <code>DevEndpoint</code> names, which might be the names returned from the <code>ListDevEndpoint</code> operation.',
      }),
    ]),
  },
  { ref: 'BatchGetDevEndpointsRequest' },
)

export type BatchGetDevEndpointsRequest = Static<typeof BatchGetDevEndpointsRequestSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const UriStringSchema = Type.String({ ref: 'UriString' })

export type UriString = Static<typeof UriStringSchema>

export const RoleStringSchema = Type.String({ ref: 'RoleString' })

export type RoleString = Static<typeof RoleStringSchema>

export const MaxConcurrentRunsSchema = Type.Integer({ ref: 'MaxConcurrentRuns' })

export type MaxConcurrentRuns = Static<typeof MaxConcurrentRunsSchema>

export const ExecutionPropertySchema = Type.Object(
  {
    MaxConcurrentRuns: Type.Optional(
      Type.Intersect([
        MaxConcurrentRunsSchema,
        Type.Any({
          description:
            'The maximum number of concurrent runs allowed for the job. The default is 1. An error is returned when this threshold is reached. The maximum value you can specify is controlled by a service limit.',
        }),
      ]),
    ),
  },
  { ref: 'ExecutionProperty', description: 'An execution property of a job.' },
)

export type ExecutionProperty = Static<typeof ExecutionPropertySchema>

export const ScriptLocationStringSchema = Type.String({
  ref: 'ScriptLocationString',
  maxLength: 400000,
})

export type ScriptLocationString = Static<typeof ScriptLocationStringSchema>

export const PythonVersionStringSchema = Type.String({
  ref: 'PythonVersionString',
  pattern: '^([2-3]|3[.]9)$',
})

export type PythonVersionString = Static<typeof PythonVersionStringSchema>

export const RuntimeNameStringSchema = Type.String({
  ref: 'RuntimeNameString',
  pattern: '.*',
  maxLength: 64,
})

export type RuntimeNameString = Static<typeof RuntimeNameStringSchema>

export const JobCommandSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The name of the job command. For an Apache Spark ETL job, this must be <code>glueetl</code>. For a Python shell job, it must be <code>pythonshell</code>. For an Apache Spark streaming ETL job, this must be <code>gluestreaming</code>. For a Ray job, this must be <code>glueray</code>.',
        }),
      ]),
    ),
    ScriptLocation: Type.Optional(
      Type.Intersect([
        ScriptLocationStringSchema,
        Type.Any({
          description:
            'Specifies the Amazon Simple Storage Service (Amazon S3) path to a script that runs a job.',
        }),
      ]),
    ),
    PythonVersion: Type.Optional(
      Type.Intersect([
        PythonVersionStringSchema,
        Type.Any({
          description:
            'The Python version being used to run a Python shell job. Allowed values are 2 or 3.',
        }),
      ]),
    ),
    Runtime: Type.Optional(
      Type.Intersect([
        RuntimeNameStringSchema,
        Type.Any({
          description:
            'In Ray jobs, Runtime is used to specify the versions of Ray, Python and additional libraries available in your environment. This field is not used in other job types. For supported runtime environment values, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-runtimes.html">Working with Ray jobs</a> in the Glue Developer Guide.',
        }),
      ]),
    ),
  },
  { ref: 'JobCommand', description: 'Specifies code that runs when a job is run.' },
)

export type JobCommand = Static<typeof JobCommandSchema>

export const GenericMapSchema = Type.Record(Type.String(), GenericStringSchema, {
  ref: 'GenericMap',
})

export type GenericMap = Static<typeof GenericMapSchema>

export const OrchestrationStringListSchema = Type.Array(GenericStringSchema, {
  ref: 'OrchestrationStringList',
})

export type OrchestrationStringList = Static<typeof OrchestrationStringListSchema>

export const ConnectionsListSchema = Type.Object(
  {
    Connections: Type.Optional(
      Type.Intersect([
        OrchestrationStringListSchema,
        Type.Any({ description: 'A list of connections used by the job.' }),
      ]),
    ),
  },
  { ref: 'ConnectionsList', description: 'Specifies the connections used by a job.' },
)

export type ConnectionsList = Static<typeof ConnectionsListSchema>

export const MaxRetriesSchema = Type.Integer({ ref: 'MaxRetries' })

export type MaxRetries = Static<typeof MaxRetriesSchema>

export const TimeoutSchema = Type.Integer({ ref: 'Timeout', minimum: 1 })

export type Timeout = Static<typeof TimeoutSchema>

export const NotifyDelayAfterSchema = Type.Integer({ ref: 'NotifyDelayAfter', minimum: 1 })

export type NotifyDelayAfter = Static<typeof NotifyDelayAfterSchema>

export const NotificationPropertySchema = Type.Object(
  {
    NotifyDelayAfter: Type.Optional(
      Type.Intersect([
        NotifyDelayAfterSchema,
        Type.Any({
          description:
            'After a job run starts, the number of minutes to wait before sending a job run delay notification.',
        }),
      ]),
    ),
  },
  {
    ref: 'NotificationProperty',
    description: 'Specifies configuration properties of a notification.',
  },
)

export type NotificationProperty = Static<typeof NotificationPropertySchema>

export const NodeNameSchema = Type.String({ ref: 'NodeName' })

export type NodeName = Static<typeof NodeNameSchema>

export const EnclosedInStringPropertySchema = Type.String({ ref: 'EnclosedInStringProperty' })

export type EnclosedInStringProperty = Static<typeof EnclosedInStringPropertySchema>

export const EnclosedInStringPropertyWithQuoteSchema = Type.String({
  ref: 'EnclosedInStringPropertyWithQuote',
})

export type EnclosedInStringPropertyWithQuote = Static<
  typeof EnclosedInStringPropertyWithQuoteSchema
>

export const GlueStudioColumnNameStringSchema = Type.String({
  ref: 'GlueStudioColumnNameString',
  minLength: 0,
  maxLength: 1024,
})

export type GlueStudioColumnNameString = Static<typeof GlueStudioColumnNameStringSchema>

export const GlueStudioSchemaColumnSchema = Type.Object(
  {
    Name: Type.Intersect([
      GlueStudioColumnNameStringSchema,
      Type.Any({ description: 'The name of the column in the Glue Studio schema.' }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        ColumnTypeStringSchema,
        Type.Any({ description: 'The hive type for this column in the Glue Studio schema.' }),
      ]),
    ),
  },
  {
    ref: 'GlueStudioSchemaColumn',
    description: 'Specifies a single column in a Glue schema definition.',
  },
)

export type GlueStudioSchemaColumn = Static<typeof GlueStudioSchemaColumnSchema>

export const GlueStudioSchemaColumnListSchema = Type.Array(GlueStudioSchemaColumnSchema, {
  ref: 'GlueStudioSchemaColumnList',
})

export type GlueStudioSchemaColumnList = Static<typeof GlueStudioSchemaColumnListSchema>

export const GlueSchemaSchema = Type.Object(
  {
    Columns: Type.Optional(
      Type.Intersect([
        GlueStudioSchemaColumnListSchema,
        Type.Any({ description: 'Specifies the column definitions that make up a Glue schema.' }),
      ]),
    ),
  },
  {
    ref: 'GlueSchema',
    description: 'Specifies a user-defined schema when a schema cannot be determined by Glue.',
  },
)

export type GlueSchema = Static<typeof GlueSchemaSchema>

export const GlueSchemasSchema = Type.Array(GlueSchemaSchema, { ref: 'GlueSchemas' })

export type GlueSchemas = Static<typeof GlueSchemasSchema>

export const AthenaConnectorSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data source.' }),
    ]),
    ConnectionName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description: 'The name of the connection that is associated with the connector.',
      }),
    ]),
    ConnectorName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'The name of a connector that assists with accessing the data store in Glue Studio.',
      }),
    ]),
    ConnectionType: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'The type of connection, such as marketplace.athena or custom.athena, designating a connection to an Amazon Athena data store.',
      }),
    ]),
    ConnectionTable: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertyWithQuoteSchema,
        Type.Any({ description: 'The name of the table in the data source.' }),
      ]),
    ),
    SchemaName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'The name of the Cloudwatch log group to read from. For example, <code>/aws-glue/jobs/output</code>.',
      }),
    ]),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the custom Athena source.' }),
      ]),
    ),
  },
  {
    ref: 'AthenaConnectorSource',
    description: 'Specifies a connector to an Amazon Athena data source.',
  },
)

export type AthenaConnectorSource = Static<typeof AthenaConnectorSourceSchema>

export const BoxedNonNegativeLongSchema = Type.Integer({ ref: 'BoxedNonNegativeLong', minimum: 0 })

export type BoxedNonNegativeLong = Static<typeof BoxedNonNegativeLongSchema>

export const EnclosedInStringPropertiesSchema = Type.Array(EnclosedInStringPropertySchema, {
  ref: 'EnclosedInStringProperties',
})

export type EnclosedInStringProperties = Static<typeof EnclosedInStringPropertiesSchema>

export const GlueRecordTypeSchema = Type.Union(
  [
    Type.Literal('DATE'),
    Type.Literal('STRING'),
    Type.Literal('TIMESTAMP'),
    Type.Literal('INT'),
    Type.Literal('FLOAT'),
    Type.Literal('LONG'),
    Type.Literal('BIGDECIMAL'),
    Type.Literal('BYTE'),
    Type.Literal('SHORT'),
    Type.Literal('DOUBLE'),
  ],
  { ref: 'GlueRecordType' },
)

export type GlueRecordType = Static<typeof GlueRecordTypeSchema>

export const JDBCDataTypeMappingSchema = Type.Record(Type.String(), GlueRecordTypeSchema, {
  ref: 'JDBCDataTypeMapping',
})

export type JDBCDataTypeMapping = Static<typeof JDBCDataTypeMappingSchema>

export const JDBCConnectorOptionsSchema = Type.Object(
  {
    FilterPredicate: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            "<p>Extra condition clause to filter data from source. For example:</p> <p> <code>BillingCity='Mountain View'</code> </p> <p>When using a query instead of a table name, you should validate that the query works with the specified <code>filterPredicate</code>.</p>",
        }),
      ]),
    ),
    PartitionColumn: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            "The name of an integer column that is used for partitioning. This option works only when it's included with <code>lowerBound</code>, <code>upperBound</code>, and <code>numPartitions</code>. This option works the same way as in the Spark SQL JDBC reader.",
        }),
      ]),
    ),
    LowerBound: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeLongSchema,
        Type.Any({
          description:
            'The minimum value of <code>partitionColumn</code> that is used to decide partition stride.',
        }),
      ]),
    ),
    UpperBound: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeLongSchema,
        Type.Any({
          description:
            'The maximum value of <code>partitionColumn</code> that is used to decide partition stride.',
        }),
      ]),
    ),
    NumPartitions: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeLongSchema,
        Type.Any({
          description:
            'The number of partitions. This value, along with <code>lowerBound</code> (inclusive) and <code>upperBound</code> (exclusive), form partition strides for generated <code>WHERE</code> clause expressions that are used to split the <code>partitionColumn</code>.',
        }),
      ]),
    ),
    JobBookmarkKeys: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertiesSchema,
        Type.Any({ description: 'The name of the job bookmark keys on which to sort.' }),
      ]),
    ),
    JobBookmarkKeysSortOrder: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'Specifies an ascending or descending sort order.' }),
      ]),
    ),
    DataTypeMapping: Type.Optional(
      Type.Intersect([
        JDBCDataTypeMappingSchema,
        Type.Any({
          description:
            'Custom data type mapping that builds a mapping from a JDBC data type to an Glue data type. For example, the option <code>"dataTypeMapping":{"FLOAT":"STRING"}</code> maps data fields of JDBC type <code>FLOAT</code> into the Java <code>String</code> type by calling the <code>ResultSet.getString()</code> method of the driver, and uses it to build the Glue record. The <code>ResultSet</code> object is implemented by each driver, so the behavior is specific to the driver you use. Refer to the documentation for your JDBC driver to understand how the driver performs the conversions.',
        }),
      ]),
    ),
  },
  { ref: 'JDBCConnectorOptions', description: 'Additional connection options for the connector.' },
)

export type JDBCConnectorOptions = Static<typeof JDBCConnectorOptionsSchema>

export const SqlQuerySchema = Type.String({ ref: 'SqlQuery' })

export type SqlQuery = Static<typeof SqlQuerySchema>

export const JDBCConnectorSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data source.' }),
    ]),
    ConnectionName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description: 'The name of the connection that is associated with the connector.',
      }),
    ]),
    ConnectorName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'The name of a connector that assists with accessing the data store in Glue Studio.',
      }),
    ]),
    ConnectionType: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'The type of connection, such as marketplace.jdbc or custom.jdbc, designating a connection to a JDBC data store.',
      }),
    ]),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        JDBCConnectorOptionsSchema,
        Type.Any({ description: 'Additional connection options for the connector.' }),
      ]),
    ),
    ConnectionTable: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertyWithQuoteSchema,
        Type.Any({ description: 'The name of the table in the data source.' }),
      ]),
    ),
    Query: Type.Optional(
      Type.Intersect([
        SqlQuerySchema,
        Type.Any({
          description:
            'The table or SQL query to get the data from. You can specify either <code>ConnectionTable</code> or <code>query</code>, but not both.',
        }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the custom JDBC source.' }),
      ]),
    ),
  },
  { ref: 'JDBCConnectorSource', description: 'Specifies a connector to a JDBC data source.' },
)

export type JDBCConnectorSource = Static<typeof JDBCConnectorSourceSchema>

export const AdditionalOptionsSchema = Type.Record(Type.String(), EnclosedInStringPropertySchema, {
  ref: 'AdditionalOptions',
})

export type AdditionalOptions = Static<typeof AdditionalOptionsSchema>

export const SparkConnectorSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data source.' }),
    ]),
    ConnectionName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description: 'The name of the connection that is associated with the connector.',
      }),
    ]),
    ConnectorName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'The name of a connector that assists with accessing the data store in Glue Studio.',
      }),
    ]),
    ConnectionType: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'The type of connection, such as marketplace.spark or custom.spark, designating a connection to an Apache Spark data store.',
      }),
    ]),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        AdditionalOptionsSchema,
        Type.Any({ description: 'Additional connection options for the connector.' }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies data schema for the custom spark source.' }),
      ]),
    ),
  },
  {
    ref: 'SparkConnectorSource',
    description: 'Specifies a connector to an Apache Spark data source.',
  },
)

export type SparkConnectorSource = Static<typeof SparkConnectorSourceSchema>

export const CatalogSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data store.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to read from.' }),
    ]),
  },
  { ref: 'CatalogSource', description: 'Specifies a data store in the Glue Data Catalog.' },
)

export type CatalogSource = Static<typeof CatalogSourceSchema>

export const RedshiftSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the Amazon Redshift data store.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The database table to read from.' }),
    ]),
    RedshiftTmpDir: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'The Amazon S3 path where temporary data can be staged when copying out of the database.',
        }),
      ]),
    ),
    TmpDirIAMRole: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'The IAM role with permissions.' }),
      ]),
    ),
  },
  { ref: 'RedshiftSource', description: 'Specifies an Amazon Redshift data store.' },
)

export type RedshiftSource = Static<typeof RedshiftSourceSchema>

export const BoxedLongSchema = Type.Integer({ ref: 'BoxedLong' })

export type BoxedLong = Static<typeof BoxedLongSchema>

export const S3SourceAdditionalOptionsSchema = Type.Object(
  {
    BoundedSize: Type.Optional(
      Type.Intersect([
        BoxedLongSchema,
        Type.Any({
          description:
            'Sets the upper limit for the target size of the dataset in bytes that will be processed.',
        }),
      ]),
    ),
    BoundedFiles: Type.Optional(
      Type.Intersect([
        BoxedLongSchema,
        Type.Any({
          description:
            'Sets the upper limit for the target number of files that will be processed.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3SourceAdditionalOptions',
    description: 'Specifies additional connection options for the Amazon S3 data store.',
  },
)

export type S3SourceAdditionalOptions = Static<typeof S3SourceAdditionalOptionsSchema>

export const S3CatalogSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data store.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The database table to read from.' }),
    ]),
    PartitionPredicate: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'Partitions satisfying this predicate are deleted. Files within the retention period in these partitions are not deleted. Set to <code>""</code> – empty by default.',
        }),
      ]),
    ),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        S3SourceAdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional connection options.' }),
      ]),
    ),
  },
  {
    ref: 'S3CatalogSource',
    description: 'Specifies an Amazon S3 data store in the Glue Data Catalog.',
  },
)

export type S3CatalogSource = Static<typeof S3CatalogSourceSchema>

export const CompressionTypeSchema = Type.Union([Type.Literal('gzip'), Type.Literal('bzip2')], {
  ref: 'CompressionType',
})

export type CompressionType = Static<typeof CompressionTypeSchema>

export const BoxedBooleanSchema = Type.Boolean({ ref: 'BoxedBoolean' })

export type BoxedBoolean = Static<typeof BoxedBooleanSchema>

export const BoxedNonNegativeIntSchema = Type.Integer({ ref: 'BoxedNonNegativeInt', minimum: 0 })

export type BoxedNonNegativeInt = Static<typeof BoxedNonNegativeIntSchema>

export const S3DirectSourceAdditionalOptionsSchema = Type.Object(
  {
    BoundedSize: Type.Optional(
      Type.Intersect([
        BoxedLongSchema,
        Type.Any({
          description:
            'Sets the upper limit for the target size of the dataset in bytes that will be processed.',
        }),
      ]),
    ),
    BoundedFiles: Type.Optional(
      Type.Intersect([
        BoxedLongSchema,
        Type.Any({
          description:
            'Sets the upper limit for the target number of files that will be processed.',
        }),
      ]),
    ),
    EnableSamplePath: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({ description: 'Sets option to enable a sample path.' }),
      ]),
    ),
    SamplePath: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'If enabled, specifies the sample path.' }),
      ]),
    ),
  },
  {
    ref: 'S3DirectSourceAdditionalOptions',
    description: 'Specifies additional connection options for the Amazon S3 data store.',
  },
)

export type S3DirectSourceAdditionalOptions = Static<typeof S3DirectSourceAdditionalOptionsSchema>

export const SeparatorSchema = Type.Union(
  [
    Type.Literal('comma'),
    Type.Literal('ctrla'),
    Type.Literal('pipe'),
    Type.Literal('semicolon'),
    Type.Literal('tab'),
  ],
  { ref: 'Separator' },
)

export type Separator = Static<typeof SeparatorSchema>

export const QuoteCharSchema = Type.Union(
  [
    Type.Literal('quote'),
    Type.Literal('quillemet'),
    Type.Literal('single_quote'),
    Type.Literal('disabled'),
  ],
  { ref: 'QuoteChar' },
)

export type QuoteChar = Static<typeof QuoteCharSchema>

export const BooleanValueSchema = Type.Boolean({ ref: 'BooleanValue' })

export type BooleanValue = Static<typeof BooleanValueSchema>

export const S3CsvSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data store.' }),
    ]),
    Paths: Type.Intersect([
      EnclosedInStringPropertiesSchema,
      Type.Any({ description: 'A list of the Amazon S3 paths to read from.' }),
    ]),
    CompressionType: Type.Optional(
      Type.Intersect([
        CompressionTypeSchema,
        Type.Any({
          description:
            'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
        }),
      ]),
    ),
    Exclusions: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertiesSchema,
        Type.Any({
          description:
            'A string containing a JSON list of Unix-style glob patterns to exclude. For example, "[\\"**.pdf\\"]" excludes all PDF files. ',
        }),
      ]),
    ),
    GroupSize: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'The target group size in bytes. The default is computed based on the input data size and the size of your cluster. When there are fewer than 50,000 input files, <code>"groupFiles"</code> must be set to <code>"inPartition"</code> for this to take effect.',
        }),
      ]),
    ),
    GroupFiles: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'Grouping files is turned on by default when the input contains more than 50,000 files. To turn on grouping with fewer than 50,000 files, set this parameter to "inPartition". To disable grouping when there are more than 50,000 files, set this parameter to <code>"none"</code>.',
        }),
      ]),
    ),
    Recurse: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'If set to true, recursively reads files in all subdirectories under the specified paths.',
        }),
      ]),
    ),
    MaxBand: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeIntSchema,
        Type.Any({
          description:
            "This option controls the duration in milliseconds after which the s3 listing is likely to be consistent. Files with modification timestamps falling within the last maxBand milliseconds are tracked specially when using JobBookmarks to account for Amazon S3 eventual consistency. Most users don't need to set this option. The default is 900000 milliseconds, or 15 minutes.",
        }),
      ]),
    ),
    MaxFilesInBand: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeIntSchema,
        Type.Any({
          description:
            'This option specifies the maximum number of files to save from the last maxBand seconds. If this number is exceeded, extra files are skipped and only processed in the next job run.',
        }),
      ]),
    ),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        S3DirectSourceAdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional connection options.' }),
      ]),
    ),
    Separator: Type.Intersect([
      SeparatorSchema,
      Type.Any({
        description:
          'Specifies the delimiter character. The default is a comma: ",", but any other character can be specified.',
      }),
    ]),
    Escaper: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertyWithQuoteSchema,
        Type.Any({
          description:
            'Specifies a character to use for escaping. This option is used only when reading CSV files. The default value is <code>none</code>. If enabled, the character which immediately follows is used as-is, except for a small set of well-known escapes (<code>\\n</code>, <code>\\r</code>, <code>\\t</code>, and <code>\\0</code>).',
        }),
      ]),
    ),
    QuoteChar: Type.Intersect([
      QuoteCharSchema,
      Type.Any({
        description:
          "Specifies the character to use for quoting. The default is a double quote: <code>'\"'</code>. Set this to <code>-1</code> to turn off quoting entirely.",
      }),
    ]),
    Multiline: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'A Boolean value that specifies whether a single record can span multiple lines. This can occur when a field contains a quoted new-line character. You must set this option to True if any record spans multiple lines. The default value is <code>False</code>, which allows for more aggressive file-splitting during parsing.',
        }),
      ]),
    ),
    WithHeader: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'A Boolean value that specifies whether to treat the first line as a header. The default value is <code>False</code>.',
        }),
      ]),
    ),
    WriteHeader: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'A Boolean value that specifies whether to write the header to output. The default value is <code>True</code>. ',
        }),
      ]),
    ),
    SkipFirst: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'A Boolean value that specifies whether to skip the first data line. The default value is <code>False</code>.',
        }),
      ]),
    ),
    OptimizePerformance: Type.Optional(
      Type.Intersect([
        BooleanValueSchema,
        Type.Any({
          description:
            'A Boolean value that specifies whether to use the advanced SIMD CSV reader along with Apache Arrow based columnar memory formats. Only available in Glue version 3.0.',
        }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the S3 CSV source.' }),
      ]),
    ),
  },
  {
    ref: 'S3CsvSource',
    description: 'Specifies a command-separated value (CSV) data store stored in Amazon S3.',
  },
)

export type S3CsvSource = Static<typeof S3CsvSourceSchema>

export const S3JsonSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data store.' }),
    ]),
    Paths: Type.Intersect([
      EnclosedInStringPropertiesSchema,
      Type.Any({ description: 'A list of the Amazon S3 paths to read from.' }),
    ]),
    CompressionType: Type.Optional(
      Type.Intersect([
        CompressionTypeSchema,
        Type.Any({
          description:
            'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
        }),
      ]),
    ),
    Exclusions: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertiesSchema,
        Type.Any({
          description:
            'A string containing a JSON list of Unix-style glob patterns to exclude. For example, "[\\"**.pdf\\"]" excludes all PDF files. ',
        }),
      ]),
    ),
    GroupSize: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'The target group size in bytes. The default is computed based on the input data size and the size of your cluster. When there are fewer than 50,000 input files, <code>"groupFiles"</code> must be set to <code>"inPartition"</code> for this to take effect.',
        }),
      ]),
    ),
    GroupFiles: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'Grouping files is turned on by default when the input contains more than 50,000 files. To turn on grouping with fewer than 50,000 files, set this parameter to "inPartition". To disable grouping when there are more than 50,000 files, set this parameter to <code>"none"</code>.',
        }),
      ]),
    ),
    Recurse: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'If set to true, recursively reads files in all subdirectories under the specified paths.',
        }),
      ]),
    ),
    MaxBand: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeIntSchema,
        Type.Any({
          description:
            "This option controls the duration in milliseconds after which the s3 listing is likely to be consistent. Files with modification timestamps falling within the last maxBand milliseconds are tracked specially when using JobBookmarks to account for Amazon S3 eventual consistency. Most users don't need to set this option. The default is 900000 milliseconds, or 15 minutes.",
        }),
      ]),
    ),
    MaxFilesInBand: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeIntSchema,
        Type.Any({
          description:
            'This option specifies the maximum number of files to save from the last maxBand seconds. If this number is exceeded, extra files are skipped and only processed in the next job run.',
        }),
      ]),
    ),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        S3DirectSourceAdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional connection options.' }),
      ]),
    ),
    JsonPath: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'A JsonPath string defining the JSON data.' }),
      ]),
    ),
    Multiline: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'A Boolean value that specifies whether a single record can span multiple lines. This can occur when a field contains a quoted new-line character. You must set this option to True if any record spans multiple lines. The default value is <code>False</code>, which allows for more aggressive file-splitting during parsing.',
        }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the S3 JSON source.' }),
      ]),
    ),
  },
  { ref: 'S3JsonSource', description: 'Specifies a JSON data store stored in Amazon S3.' },
)

export type S3JsonSource = Static<typeof S3JsonSourceSchema>

export const ParquetCompressionTypeSchema = Type.Union(
  [
    Type.Literal('snappy'),
    Type.Literal('lzo'),
    Type.Literal('gzip'),
    Type.Literal('uncompressed'),
    Type.Literal('none'),
  ],
  { ref: 'ParquetCompressionType' },
)

export type ParquetCompressionType = Static<typeof ParquetCompressionTypeSchema>

export const S3ParquetSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data store.' }),
    ]),
    Paths: Type.Intersect([
      EnclosedInStringPropertiesSchema,
      Type.Any({ description: 'A list of the Amazon S3 paths to read from.' }),
    ]),
    CompressionType: Type.Optional(
      Type.Intersect([
        ParquetCompressionTypeSchema,
        Type.Any({
          description:
            'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
        }),
      ]),
    ),
    Exclusions: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertiesSchema,
        Type.Any({
          description:
            'A string containing a JSON list of Unix-style glob patterns to exclude. For example, "[\\"**.pdf\\"]" excludes all PDF files. ',
        }),
      ]),
    ),
    GroupSize: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'The target group size in bytes. The default is computed based on the input data size and the size of your cluster. When there are fewer than 50,000 input files, <code>"groupFiles"</code> must be set to <code>"inPartition"</code> for this to take effect.',
        }),
      ]),
    ),
    GroupFiles: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'Grouping files is turned on by default when the input contains more than 50,000 files. To turn on grouping with fewer than 50,000 files, set this parameter to "inPartition". To disable grouping when there are more than 50,000 files, set this parameter to <code>"none"</code>.',
        }),
      ]),
    ),
    Recurse: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'If set to true, recursively reads files in all subdirectories under the specified paths.',
        }),
      ]),
    ),
    MaxBand: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeIntSchema,
        Type.Any({
          description:
            "This option controls the duration in milliseconds after which the s3 listing is likely to be consistent. Files with modification timestamps falling within the last maxBand milliseconds are tracked specially when using JobBookmarks to account for Amazon S3 eventual consistency. Most users don't need to set this option. The default is 900000 milliseconds, or 15 minutes.",
        }),
      ]),
    ),
    MaxFilesInBand: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeIntSchema,
        Type.Any({
          description:
            'This option specifies the maximum number of files to save from the last maxBand seconds. If this number is exceeded, extra files are skipped and only processed in the next job run.',
        }),
      ]),
    ),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        S3DirectSourceAdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional connection options.' }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the S3 Parquet source.' }),
      ]),
    ),
  },
  {
    ref: 'S3ParquetSource',
    description: 'Specifies an Apache Parquet data store stored in Amazon S3.',
  },
)

export type S3ParquetSource = Static<typeof S3ParquetSourceSchema>

export const RelationalCatalogSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data source.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to read from.' }),
    ]),
  },
  {
    ref: 'RelationalCatalogSource',
    description: 'Specifies a Relational database data source in the Glue Data Catalog.',
  },
)

export type RelationalCatalogSource = Static<typeof RelationalCatalogSourceSchema>

export const DynamoDBCatalogSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data source.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to read from.' }),
    ]),
  },
  {
    ref: 'DynamoDBCatalogSource',
    description: 'Specifies a DynamoDB data source in the Glue Data Catalog.',
  },
)

export type DynamoDBCatalogSource = Static<typeof DynamoDBCatalogSourceSchema>

export const NodeIdSchema = Type.String({ ref: 'NodeId', pattern: '[A-Za-z0-9_-]*' })

export type NodeId = Static<typeof NodeIdSchema>

export const OneInputSchema = Type.Array(NodeIdSchema, {
  ref: 'OneInput',
  minItems: 1,
  maxItems: 1,
})

export type OneInput = Static<typeof OneInputSchema>

export const JDBCConnectorTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    ConnectionName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description: 'The name of the connection that is associated with the connector.',
      }),
    ]),
    ConnectionTable: Type.Intersect([
      EnclosedInStringPropertyWithQuoteSchema,
      Type.Any({ description: 'The name of the table in the data target.' }),
    ]),
    ConnectorName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of a connector that will be used.' }),
    ]),
    ConnectionType: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'The type of connection, such as marketplace.jdbc or custom.jdbc, designating a connection to a JDBC data target.',
      }),
    ]),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        AdditionalOptionsSchema,
        Type.Any({ description: 'Additional connection options for the connector.' }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the JDBC target.' }),
      ]),
    ),
  },
  {
    ref: 'JDBCConnectorTarget',
    description:
      'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
  },
)

export type JDBCConnectorTarget = Static<typeof JDBCConnectorTargetSchema>

export const SparkConnectorTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    ConnectionName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of a connection for an Apache Spark connector.' }),
    ]),
    ConnectorName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of an Apache Spark connector.' }),
    ]),
    ConnectionType: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'The type of connection, such as marketplace.spark or custom.spark, designating a connection to an Apache Spark data store.',
      }),
    ]),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        AdditionalOptionsSchema,
        Type.Any({ description: 'Additional connection options for the connector.' }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the custom spark target.' }),
      ]),
    ),
  },
  {
    ref: 'SparkConnectorTarget',
    description: 'Specifies a target that uses an Apache Spark connector.',
  },
)

export type SparkConnectorTarget = Static<typeof SparkConnectorTargetSchema>

export const BasicCatalogTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of your data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'The database that contains the table you want to use as the target. This database must already exist in the Data Catalog.',
      }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'The table that defines the schema of your output data. This table must already exist in the Data Catalog.',
      }),
    ]),
  },
  {
    ref: 'BasicCatalogTarget',
    description: 'Specifies a target that uses a Glue Data Catalog table.',
  },
)

export type BasicCatalogTarget = Static<typeof BasicCatalogTargetSchema>

export const EnclosedInStringPropertiesMinOneSchema = Type.Array(EnclosedInStringPropertySchema, {
  ref: 'EnclosedInStringPropertiesMinOne',
})

export type EnclosedInStringPropertiesMinOne = Static<typeof EnclosedInStringPropertiesMinOneSchema>

export const UpsertRedshiftTargetOptionsSchema = Type.Object(
  {
    TableLocation: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'The physical location of the Redshift table.' }),
      ]),
    ),
    ConnectionName: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'The name of the connection to use to write to Redshift.' }),
      ]),
    ),
    UpsertKeys: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertiesMinOneSchema,
        Type.Any({
          description: 'The keys used to determine whether to perform an update or insert.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpsertRedshiftTargetOptions',
    description: 'The options to configure an upsert operation when writing to a Redshift target .',
  },
)

export type UpsertRedshiftTargetOptions = Static<typeof UpsertRedshiftTargetOptionsSchema>

export const RedshiftTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to write to.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to write to.' }),
    ]),
    RedshiftTmpDir: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'The Amazon S3 path where temporary data can be staged when copying out of the database.',
        }),
      ]),
    ),
    TmpDirIAMRole: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'The IAM role with permissions.' }),
      ]),
    ),
    UpsertRedshiftOptions: Type.Optional(
      Type.Intersect([
        UpsertRedshiftTargetOptionsSchema,
        Type.Any({
          description:
            'The set of options to configure an upsert operation when writing to a Redshift target.',
        }),
      ]),
    ),
  },
  { ref: 'RedshiftTarget', description: 'Specifies a target that uses Amazon Redshift.' },
)

export type RedshiftTarget = Static<typeof RedshiftTargetSchema>

export const GlueStudioPathListSchema = Type.Array(EnclosedInStringPropertiesSchema, {
  ref: 'GlueStudioPathList',
})

export type GlueStudioPathList = Static<typeof GlueStudioPathListSchema>

export const UpdateCatalogBehaviorSchema = Type.Union(
  [Type.Literal('UPDATE_IN_DATABASE'), Type.Literal('LOG')],
  { ref: 'UpdateCatalogBehavior' },
)

export type UpdateCatalogBehavior = Static<typeof UpdateCatalogBehaviorSchema>

export const CatalogSchemaChangePolicySchema = Type.Object(
  {
    EnableUpdateCatalog: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Whether to use the specified update behavior when the crawler finds a changed schema.',
        }),
      ]),
    ),
    UpdateBehavior: Type.Optional(
      Type.Intersect([
        UpdateCatalogBehaviorSchema,
        Type.Any({ description: 'The update behavior when the crawler finds a changed schema.' }),
      ]),
    ),
  },
  {
    ref: 'CatalogSchemaChangePolicy',
    description: 'A policy that specifies update behavior for the crawler.',
  },
)

export type CatalogSchemaChangePolicy = Static<typeof CatalogSchemaChangePolicySchema>

export const S3CatalogTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    PartitionKeys: Type.Optional(
      Type.Intersect([
        GlueStudioPathListSchema,
        Type.Any({ description: 'Specifies native partitioning using a sequence of keys.' }),
      ]),
    ),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to write to.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to write to.' }),
    ]),
    SchemaChangePolicy: Type.Optional(
      Type.Intersect([
        CatalogSchemaChangePolicySchema,
        Type.Any({ description: 'A policy that specifies update behavior for the crawler.' }),
      ]),
    ),
  },
  {
    ref: 'S3CatalogTarget',
    description: 'Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.',
  },
)

export type S3CatalogTarget = Static<typeof S3CatalogTargetSchema>

export const DirectSchemaChangePolicySchema = Type.Object(
  {
    EnableUpdateCatalog: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Whether to use the specified update behavior when the crawler finds a changed schema.',
        }),
      ]),
    ),
    UpdateBehavior: Type.Optional(
      Type.Intersect([
        UpdateCatalogBehaviorSchema,
        Type.Any({ description: 'The update behavior when the crawler finds a changed schema.' }),
      ]),
    ),
    Table: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'Specifies the table in the database that the schema change policy applies to.',
        }),
      ]),
    ),
    Database: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description: 'Specifies the database that the schema change policy applies to.',
        }),
      ]),
    ),
  },
  {
    ref: 'DirectSchemaChangePolicy',
    description: 'A policy that specifies update behavior for the crawler.',
  },
)

export type DirectSchemaChangePolicy = Static<typeof DirectSchemaChangePolicySchema>

export const S3GlueParquetTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    PartitionKeys: Type.Optional(
      Type.Intersect([
        GlueStudioPathListSchema,
        Type.Any({ description: 'Specifies native partitioning using a sequence of keys.' }),
      ]),
    ),
    Path: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'A single Amazon S3 path to write to.' }),
    ]),
    Compression: Type.Optional(
      Type.Intersect([
        ParquetCompressionTypeSchema,
        Type.Any({
          description:
            'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
        }),
      ]),
    ),
    SchemaChangePolicy: Type.Optional(
      Type.Intersect([
        DirectSchemaChangePolicySchema,
        Type.Any({ description: 'A policy that specifies update behavior for the crawler.' }),
      ]),
    ),
  },
  {
    ref: 'S3GlueParquetTarget',
    description:
      'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
  },
)

export type S3GlueParquetTarget = Static<typeof S3GlueParquetTargetSchema>

export const TargetFormatSchema = Type.Union(
  [
    Type.Literal('json'),
    Type.Literal('csv'),
    Type.Literal('avro'),
    Type.Literal('orc'),
    Type.Literal('parquet'),
    Type.Literal('hudi'),
    Type.Literal('delta'),
  ],
  { ref: 'TargetFormat' },
)

export type TargetFormat = Static<typeof TargetFormatSchema>

export const S3DirectTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    PartitionKeys: Type.Optional(
      Type.Intersect([
        GlueStudioPathListSchema,
        Type.Any({ description: 'Specifies native partitioning using a sequence of keys.' }),
      ]),
    ),
    Path: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'A single Amazon S3 path to write to.' }),
    ]),
    Compression: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
        }),
      ]),
    ),
    Format: Type.Intersect([
      TargetFormatSchema,
      Type.Any({ description: 'Specifies the data output format for the target.' }),
    ]),
    SchemaChangePolicy: Type.Optional(
      Type.Intersect([
        DirectSchemaChangePolicySchema,
        Type.Any({ description: 'A policy that specifies update behavior for the crawler.' }),
      ]),
    ),
  },
  { ref: 'S3DirectTarget', description: 'Specifies a data target that writes to Amazon S3.' },
)

export type S3DirectTarget = Static<typeof S3DirectTargetSchema>

export const MappingsSchema = Type.Cyclic(
  {
    MappingSchema: Type.Object(
      {
        ToKey: Type.Optional(
          Type.Intersect([
            EnclosedInStringPropertySchema,
            Type.Any({
              description:
                'After the apply mapping, what the name of the column should be. Can be the same as <code>FromPath</code>.',
            }),
          ]),
        ),
        FromPath: Type.Optional(
          Type.Intersect([
            EnclosedInStringPropertiesSchema,
            Type.Any({ description: 'The table or column to be modified.' }),
          ]),
        ),
        FromType: Type.Optional(
          Type.Intersect([
            EnclosedInStringPropertySchema,
            Type.Any({ description: 'The type of the data to be modified.' }),
          ]),
        ),
        ToType: Type.Optional(
          Type.Intersect([
            EnclosedInStringPropertySchema,
            Type.Any({ description: 'The data type that the data is to be modified to.' }),
          ]),
        ),
        Dropped: Type.Optional(
          Type.Intersect([
            BoxedBooleanSchema,
            Type.Any({ description: 'If true, then the column is removed.' }),
          ]),
        ),
        Children: Type.Optional(
          Type.Intersect([
            Type.Ref('MappingsSchema'),
            Type.Any({
              description:
                '<p>Only applicable to nested data structures. If you want to change the parent structure, but also one of its children, you can fill out this data strucutre. It is also <code>Mapping</code>, but its <code>FromPath</code> will be the parent\'s <code>FromPath</code> plus the <code>FromPath</code> from this structure.</p> <p>For the children part, suppose you have the structure:</p> <p> <code>{ "FromPath": "OuterStructure", "ToKey": "OuterStructure", "ToType": "Struct", "Dropped": false, "Chidlren": [{ "FromPath": "inner", "ToKey": "inner", "ToType": "Double", "Dropped": false, }] }</code> </p> <p>You can specify a <code>Mapping</code> that looks like:</p> <p> <code>{ "FromPath": "OuterStructure", "ToKey": "OuterStructure", "ToType": "Struct", "Dropped": false, "Chidlren": [{ "FromPath": "inner", "ToKey": "inner", "ToType": "Double", "Dropped": false, }] }</code> </p>',
            }),
          ]),
        ),
      },
      { description: 'Specifies the mapping of data property keys.' },
    ),
    MappingsSchema: Type.Array(Type.Ref('MappingSchema')),
  },
  'MappingsSchema',
  { ref: 'Mappings' },
)

export type Mappings = Static<typeof MappingsSchema>

export const MappingSchema = Type.Cyclic(
  {
    MappingsSchema: Type.Array(Type.Ref('MappingSchema')),
    MappingSchema: Type.Object(
      {
        ToKey: Type.Optional(
          Type.Intersect([
            EnclosedInStringPropertySchema,
            Type.Any({
              description:
                'After the apply mapping, what the name of the column should be. Can be the same as <code>FromPath</code>.',
            }),
          ]),
        ),
        FromPath: Type.Optional(
          Type.Intersect([
            EnclosedInStringPropertiesSchema,
            Type.Any({ description: 'The table or column to be modified.' }),
          ]),
        ),
        FromType: Type.Optional(
          Type.Intersect([
            EnclosedInStringPropertySchema,
            Type.Any({ description: 'The type of the data to be modified.' }),
          ]),
        ),
        ToType: Type.Optional(
          Type.Intersect([
            EnclosedInStringPropertySchema,
            Type.Any({ description: 'The data type that the data is to be modified to.' }),
          ]),
        ),
        Dropped: Type.Optional(
          Type.Intersect([
            BoxedBooleanSchema,
            Type.Any({ description: 'If true, then the column is removed.' }),
          ]),
        ),
        Children: Type.Optional(
          Type.Intersect([
            Type.Ref('MappingsSchema'),
            Type.Any({
              description:
                '<p>Only applicable to nested data structures. If you want to change the parent structure, but also one of its children, you can fill out this data strucutre. It is also <code>Mapping</code>, but its <code>FromPath</code> will be the parent\'s <code>FromPath</code> plus the <code>FromPath</code> from this structure.</p> <p>For the children part, suppose you have the structure:</p> <p> <code>{ "FromPath": "OuterStructure", "ToKey": "OuterStructure", "ToType": "Struct", "Dropped": false, "Chidlren": [{ "FromPath": "inner", "ToKey": "inner", "ToType": "Double", "Dropped": false, }] }</code> </p> <p>You can specify a <code>Mapping</code> that looks like:</p> <p> <code>{ "FromPath": "OuterStructure", "ToKey": "OuterStructure", "ToType": "Struct", "Dropped": false, "Chidlren": [{ "FromPath": "inner", "ToKey": "inner", "ToType": "Double", "Dropped": false, }] }</code> </p>',
            }),
          ]),
        ),
      },
      { description: 'Specifies the mapping of data property keys.' },
    ),
  },
  'MappingSchema',
  { ref: 'Mapping' },
)

export type Mapping = Static<typeof MappingSchema>

export const ApplyMappingSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    Mapping: Type.Intersect([
      MappingsSchema,
      Type.Any({
        description:
          'Specifies the mapping of data property keys in the data source to data property keys in the data target.',
      }),
    ]),
  },
  {
    ref: 'ApplyMapping',
    description:
      'Specifies a transform that maps data property keys in the data source to data property keys in the data target. You can rename keys, modify the data types for keys, and choose which keys to drop from the dataset.',
  },
)

export type ApplyMapping = Static<typeof ApplyMappingSchema>

export const SelectFieldsSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    Paths: Type.Intersect([
      GlueStudioPathListSchema,
      Type.Any({ description: 'A JSON path to a variable in the data structure.' }),
    ]),
  },
  {
    ref: 'SelectFields',
    description: 'Specifies a transform that chooses the data property keys that you want to keep.',
  },
)

export type SelectFields = Static<typeof SelectFieldsSchema>

export const DropFieldsSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    Paths: Type.Intersect([
      GlueStudioPathListSchema,
      Type.Any({ description: 'A JSON path to a variable in the data structure.' }),
    ]),
  },
  {
    ref: 'DropFields',
    description: 'Specifies a transform that chooses the data property keys that you want to drop.',
  },
)

export type DropFields = Static<typeof DropFieldsSchema>

export const RenameFieldSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    SourcePath: Type.Intersect([
      EnclosedInStringPropertiesSchema,
      Type.Any({
        description: 'A JSON path to a variable in the data structure for the source data.',
      }),
    ]),
    TargetPath: Type.Intersect([
      EnclosedInStringPropertiesSchema,
      Type.Any({
        description: 'A JSON path to a variable in the data structure for the target data.',
      }),
    ]),
  },
  {
    ref: 'RenameField',
    description: 'Specifies a transform that renames a single data property key.',
  },
)

export type RenameField = Static<typeof RenameFieldSchema>

export const TopkSchema = Type.Integer({ ref: 'Topk', minimum: 0, maximum: 100 })

export type Topk = Static<typeof TopkSchema>

export const ProbSchema = Type.Number({ ref: 'Prob', minimum: 0, maximum: 1 })

export type Prob = Static<typeof ProbSchema>

export const SpigotSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    Path: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'A path in Amazon S3 where the transform will write a subset of records from the dataset to a JSON file in an Amazon S3 bucket.',
      }),
    ]),
    Topk: Type.Optional(
      Type.Intersect([
        TopkSchema,
        Type.Any({
          description:
            'Specifies a number of records to write starting from the beginning of the dataset.',
        }),
      ]),
    ),
    Prob: Type.Optional(
      Type.Intersect([
        ProbSchema,
        Type.Any({
          description:
            'The probability (a decimal value with a maximum value of 1) of picking any given record. A value of 1 indicates that each row read from the dataset should be included in the sample output.',
        }),
      ]),
    ),
  },
  {
    ref: 'Spigot',
    description: 'Specifies a transform that writes samples of the data to an Amazon S3 bucket.',
  },
)

export type Spigot = Static<typeof SpigotSchema>

export const TwoInputsSchema = Type.Array(NodeIdSchema, {
  ref: 'TwoInputs',
  minItems: 2,
  maxItems: 2,
})

export type TwoInputs = Static<typeof TwoInputsSchema>

export const JoinTypeSchema = Type.Union(
  [
    Type.Literal('equijoin'),
    Type.Literal('left'),
    Type.Literal('right'),
    Type.Literal('outer'),
    Type.Literal('leftsemi'),
    Type.Literal('leftanti'),
  ],
  { ref: 'JoinType' },
)

export type JoinType = Static<typeof JoinTypeSchema>

export const JoinColumnSchema = Type.Object(
  {
    From: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The column to be joined.' }),
    ]),
    Keys: Type.Intersect([
      GlueStudioPathListSchema,
      Type.Any({ description: 'The key of the column to be joined.' }),
    ]),
  },
  { ref: 'JoinColumn', description: 'Specifies a column to be joined.' },
)

export type JoinColumn = Static<typeof JoinColumnSchema>

export const JoinColumnsSchema = Type.Array(JoinColumnSchema, {
  ref: 'JoinColumns',
  minItems: 2,
  maxItems: 2,
})

export type JoinColumns = Static<typeof JoinColumnsSchema>

export const JoinSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      TwoInputsSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    JoinType: Type.Intersect([
      JoinTypeSchema,
      Type.Any({ description: 'Specifies the type of join to be performed on the datasets.' }),
    ]),
    Columns: Type.Intersect([
      JoinColumnsSchema,
      Type.Any({ description: 'A list of the two columns to be joined.' }),
    ]),
  },
  {
    ref: 'Join',
    description:
      'Specifies a transform that joins two datasets into one dataset using a comparison phrase on the specified data property keys. You can use inner, outer, left, right, left semi, and left anti joins.',
  },
)

export type Join = Static<typeof JoinSchema>

export const SplitFieldsSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    Paths: Type.Intersect([
      GlueStudioPathListSchema,
      Type.Any({ description: 'A JSON path to a variable in the data structure.' }),
    ]),
  },
  {
    ref: 'SplitFields',
    description:
      'Specifies a transform that splits data property keys into two <code>DynamicFrames</code>. The output is a collection of <code>DynamicFrames</code>: one with selected data property keys, and one with the remaining data property keys.',
  },
)

export type SplitFields = Static<typeof SplitFieldsSchema>

export const NonNegativeIntSchema = Type.Integer({ ref: 'NonNegativeInt', minimum: 0 })

export type NonNegativeInt = Static<typeof NonNegativeIntSchema>

export const SelectFromCollectionSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    Index: Type.Intersect([
      NonNegativeIntSchema,
      Type.Any({ description: 'The index for the DynamicFrame to be selected.' }),
    ]),
  },
  {
    ref: 'SelectFromCollection',
    description:
      'Specifies a transform that chooses one <code>DynamicFrame</code> from a collection of <code>DynamicFrames</code>. The output is the selected <code>DynamicFrame</code> ',
  },
)

export type SelectFromCollection = Static<typeof SelectFromCollectionSchema>

export const FillMissingValuesSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    ImputedPath: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'A JSON path to a variable in the data structure for the dataset that is imputed.',
      }),
    ]),
    FilledPath: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'A JSON path to a variable in the data structure for the dataset that is filled.',
        }),
      ]),
    ),
  },
  {
    ref: 'FillMissingValues',
    description:
      'Specifies a transform that locates records in the dataset that have missing values and adds a new field with a value determined by imputation. The input data set is used to train the machine learning model that determines what the missing value should be.',
  },
)

export type FillMissingValues = Static<typeof FillMissingValuesSchema>

export const FilterLogicalOperatorSchema = Type.Union([Type.Literal('AND'), Type.Literal('OR')], {
  ref: 'FilterLogicalOperator',
})

export type FilterLogicalOperator = Static<typeof FilterLogicalOperatorSchema>

export const FilterOperationSchema = Type.Union(
  [
    Type.Literal('EQ'),
    Type.Literal('LT'),
    Type.Literal('GT'),
    Type.Literal('LTE'),
    Type.Literal('GTE'),
    Type.Literal('REGEX'),
    Type.Literal('ISNULL'),
  ],
  { ref: 'FilterOperation' },
)

export type FilterOperation = Static<typeof FilterOperationSchema>

export const FilterValueTypeSchema = Type.Union(
  [Type.Literal('COLUMNEXTRACTED'), Type.Literal('CONSTANT')],
  { ref: 'FilterValueType' },
)

export type FilterValueType = Static<typeof FilterValueTypeSchema>

export const FilterValueSchema = Type.Object(
  {
    Type: Type.Intersect([
      FilterValueTypeSchema,
      Type.Any({ description: 'The type of filter value.' }),
    ]),
    Value: Type.Intersect([
      EnclosedInStringPropertiesSchema,
      Type.Any({ description: 'The value to be associated.' }),
    ]),
  },
  {
    ref: 'FilterValue',
    description:
      'Represents a single entry in the list of values for a <code>FilterExpression</code>. ',
  },
)

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValuesSchema = Type.Array(FilterValueSchema, { ref: 'FilterValues' })

export type FilterValues = Static<typeof FilterValuesSchema>

export const FilterExpressionSchema = Type.Object(
  {
    Operation: Type.Intersect([
      FilterOperationSchema,
      Type.Any({ description: 'The type of operation to perform in the expression.' }),
    ]),
    Negated: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({ description: 'Whether the expression is to be negated.' }),
      ]),
    ),
    Values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({ description: 'A list of filter values.' }),
    ]),
  },
  { ref: 'FilterExpression', description: 'Specifies a filter expression.' },
)

export type FilterExpression = Static<typeof FilterExpressionSchema>

export const FilterExpressionsSchema = Type.Array(FilterExpressionSchema, {
  ref: 'FilterExpressions',
})

export type FilterExpressions = Static<typeof FilterExpressionsSchema>

export const FilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    LogicalOperator: Type.Intersect([
      FilterLogicalOperatorSchema,
      Type.Any({
        description:
          'The operator used to filter rows by comparing the key value to a specified value.',
      }),
    ]),
    Filters: Type.Intersect([
      FilterExpressionsSchema,
      Type.Any({ description: 'Specifies a filter expression.' }),
    ]),
  },
  {
    ref: 'Filter',
    description:
      'Specifies a transform that splits a dataset into two, based on a filter condition.',
  },
)

export type Filter = Static<typeof FilterSchema>

export const ManyInputsSchema = Type.Array(NodeIdSchema, { ref: 'ManyInputs', minItems: 1 })

export type ManyInputs = Static<typeof ManyInputsSchema>

export const ExtendedStringSchema = Type.String({ ref: 'ExtendedString', pattern: '[\\s\\S]*' })

export type ExtendedString = Static<typeof ExtendedStringSchema>

export const CustomCodeSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      ManyInputsSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    Code: Type.Intersect([
      ExtendedStringSchema,
      Type.Any({ description: 'The custom code that is used to perform the data transformation.' }),
    ]),
    ClassName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name defined for the custom code node class.' }),
    ]),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the custom code transform.' }),
      ]),
    ),
  },
  {
    ref: 'CustomCode',
    description:
      'Specifies a transform that uses custom code you provide to perform the data transformation. The output is a collection of DynamicFrames.',
  },
)

export type CustomCode = Static<typeof CustomCodeSchema>

export const SqlAliasSchema = Type.Object(
  {
    From: Type.Intersect([
      NodeIdSchema,
      Type.Any({ description: 'A table, or a column in a table.' }),
    ]),
    Alias: Type.Intersect([
      EnclosedInStringPropertyWithQuoteSchema,
      Type.Any({ description: 'A temporary name given to a table, or a column in a table.' }),
    ]),
  },
  {
    ref: 'SqlAlias',
    description: 'Represents a single entry in the list of values for <code>SqlAliases</code>. ',
  },
)

export type SqlAlias = Static<typeof SqlAliasSchema>

export const SqlAliasesSchema = Type.Array(SqlAliasSchema, { ref: 'SqlAliases' })

export type SqlAliases = Static<typeof SqlAliasesSchema>

export const SparkSQLSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      ManyInputsSchema,
      Type.Any({
        description:
          'The data inputs identified by their node names. You can associate a table name with each input node to use in the SQL query. The name you choose must meet the Spark SQL naming restrictions.',
      }),
    ]),
    SqlQuery: Type.Intersect([
      SqlQuerySchema,
      Type.Any({
        description: 'A SQL query that must use Spark SQL syntax and return a single data set.',
      }),
    ]),
    SqlAliases: Type.Intersect([
      SqlAliasesSchema,
      Type.Any({
        description:
          '<p>A list of aliases. An alias allows you to specify what name to use in the SQL for a given input. For example, you have a datasource named "MyDataSource". If you specify <code>From</code> as MyDataSource, and <code>Alias</code> as SqlName, then in your SQL you can do:</p> <p> <code>select * from SqlName</code> </p> <p>and that gets data from MyDataSource.</p>',
      }),
    ]),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the SparkSQL transform.' }),
      ]),
    ),
  },
  {
    ref: 'SparkSQL',
    description:
      'Specifies a transform where you enter a SQL query using Spark SQL syntax to transform the data. The output is a single <code>DynamicFrame</code>.',
  },
)

export type SparkSQL = Static<typeof SparkSQLSchema>

export const BoxedPositiveIntSchema = Type.Integer({ ref: 'BoxedPositiveInt', minimum: 0 })

export type BoxedPositiveInt = Static<typeof BoxedPositiveIntSchema>

export const StartingPositionSchema = Type.Union(
  [
    Type.Literal('latest'),
    Type.Literal('trim_horizon'),
    Type.Literal('earliest'),
    Type.Literal('timestamp'),
  ],
  { ref: 'StartingPosition' },
)

export type StartingPosition = Static<typeof StartingPositionSchema>

export const Iso8601DateTimeSchema = Type.String({ ref: 'Iso8601DateTime', format: 'date-time' })

export type Iso8601DateTime = Static<typeof Iso8601DateTimeSchema>

export const KinesisStreamingSourceOptionsSchema = Type.Object(
  {
    EndpointUrl: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'The URL of the Kinesis endpoint.' }),
      ]),
    ),
    StreamName: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'The name of the Kinesis data stream.' }),
      ]),
    ),
    Classification: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'An optional classification.' }),
      ]),
    ),
    Delimiter: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'Specifies the delimiter character.' }),
      ]),
    ),
    StartingPosition: Type.Optional(
      Type.Intersect([
        StartingPositionSchema,
        Type.Any({
          description:
            '<p>The starting position in the Kinesis data stream to read data from. The possible values are <code>"latest"</code>, <code>"trim_horizon"</code>, <code>"earliest"</code>, or a timestamp string in UTC format in the pattern <code>yyyy-mm-ddTHH:MM:SSZ</code> (where <code>Z</code> represents a UTC timezone offset with a +/-. For example: "2023-04-04T08:00:00-04:00"). The default value is <code>"latest"</code>.</p> <p>Note: Using a value that is a timestamp string in UTC format for "startingPosition" is supported only for Glue version 4.0 or later.</p>',
        }),
      ]),
    ),
    MaxFetchTimeInMs: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeLongSchema,
        Type.Any({
          description:
            'The maximum time spent in the job executor to fetch a record from the Kinesis data stream per shard, specified in milliseconds (ms). The default value is <code>1000</code>.',
        }),
      ]),
    ),
    MaxFetchRecordsPerShard: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeLongSchema,
        Type.Any({
          description:
            'The maximum number of records to fetch per shard in the Kinesis data stream. The default value is <code>100000</code>.',
        }),
      ]),
    ),
    MaxRecordPerRead: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeLongSchema,
        Type.Any({
          description:
            'The maximum number of records to fetch from the Kinesis data stream in each getRecords operation. The default value is <code>10000</code>.',
        }),
      ]),
    ),
    AddIdleTimeBetweenReads: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Adds a time delay between two consecutive getRecords operations. The default value is <code>"False"</code>. This option is only configurable for Glue version 2.0 and above.',
        }),
      ]),
    ),
    IdleTimeBetweenReadsInMs: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeLongSchema,
        Type.Any({
          description:
            'The minimum time delay between two consecutive getRecords operations, specified in ms. The default value is <code>1000</code>. This option is only configurable for Glue version 2.0 and above.',
        }),
      ]),
    ),
    DescribeShardInterval: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeLongSchema,
        Type.Any({
          description:
            'The minimum time interval between two ListShards API calls for your script to consider resharding. The default value is <code>1s</code>.',
        }),
      ]),
    ),
    NumRetries: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeIntSchema,
        Type.Any({
          description:
            'The maximum number of retries for Kinesis Data Streams API requests. The default value is <code>3</code>.',
        }),
      ]),
    ),
    RetryIntervalMs: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeLongSchema,
        Type.Any({
          description:
            'The cool-off time period (specified in ms) before retrying the Kinesis Data Streams API call. The default value is <code>1000</code>.',
        }),
      ]),
    ),
    MaxRetryIntervalMs: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeLongSchema,
        Type.Any({
          description:
            'The maximum cool-off time period (specified in ms) between two retries of a Kinesis Data Streams API call. The default value is <code>10000</code>.',
        }),
      ]),
    ),
    AvoidEmptyBatches: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Avoids creating an empty microbatch job by checking for unread data in the Kinesis data stream before the batch is started. The default value is <code>"False"</code>.',
        }),
      ]),
    ),
    StreamArn: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Kinesis data stream.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role to assume using AWS Security Token Service (AWS STS). This role must have permissions for describe or read record operations for the Kinesis data stream. You must use this parameter when accessing a data stream in a different account. Used in conjunction with <code>"awsSTSSessionName"</code>.',
        }),
      ]),
    ),
    RoleSessionName: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'An identifier for the session assuming the role using AWS STS. You must use this parameter when accessing a data stream in a different account. Used in conjunction with <code>"awsSTSRoleARN"</code>.',
        }),
      ]),
    ),
    AddRecordTimestamp: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            "When this option is set to 'true', the data output will contain an additional column named \"__src_timestamp\" that indicates the time when the corresponding record received by the stream. The default value is 'false'. This option is supported in Glue version 4.0 or later.",
        }),
      ]),
    ),
    EmitConsumerLagMetrics: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            "When this option is set to 'true', for each batch, it will emit the metrics for the duration between the oldest record received by the stream and the time it arrives in Glue to CloudWatch. The metric's name is \"glue.driver.streaming.maxConsumerLagInMs\". The default value is 'false'. This option is supported in Glue version 4.0 or later.",
        }),
      ]),
    ),
    StartingTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601DateTimeSchema,
        Type.Any({
          description:
            'The timestamp of the record in the Kinesis data stream to start reading data from. The possible values are a timestamp string in UTC format of the pattern <code>yyyy-mm-ddTHH:MM:SSZ</code> (where Z represents a UTC timezone offset with a +/-. For example: "2023-04-04T08:00:00+08:00"). ',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisStreamingSourceOptions',
    description: 'Additional options for the Amazon Kinesis streaming data source.',
  },
)

export type KinesisStreamingSourceOptions = Static<typeof KinesisStreamingSourceOptionsSchema>

export const PollingTimeSchema = Type.Integer({ ref: 'PollingTime', minimum: 10 })

export type PollingTime = Static<typeof PollingTimeSchema>

export const PositiveLongSchema = Type.Integer({ ref: 'PositiveLong', minimum: 1 })

export type PositiveLong = Static<typeof PositiveLongSchema>

export const StreamingDataPreviewOptionsSchema = Type.Object(
  {
    PollingTime: Type.Optional(
      Type.Intersect([
        PollingTimeSchema,
        Type.Any({ description: 'The polling time in milliseconds.' }),
      ]),
    ),
    RecordPollingLimit: Type.Optional(
      Type.Intersect([
        PositiveLongSchema,
        Type.Any({ description: 'The limit to the number of records polled.' }),
      ]),
    ),
  },
  {
    ref: 'StreamingDataPreviewOptions',
    description: 'Specifies options related to data preview for viewing a sample of your data.',
  },
)

export type StreamingDataPreviewOptions = Static<typeof StreamingDataPreviewOptionsSchema>

export const DirectKinesisSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data source.' }),
    ]),
    WindowSize: Type.Optional(
      Type.Intersect([
        BoxedPositiveIntSchema,
        Type.Any({ description: 'The amount of time to spend processing each micro batch.' }),
      ]),
    ),
    DetectSchema: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description: 'Whether to automatically determine the schema from the incoming data.',
        }),
      ]),
    ),
    StreamingOptions: Type.Optional(
      Type.Intersect([
        KinesisStreamingSourceOptionsSchema,
        Type.Any({ description: 'Additional options for the Kinesis streaming data source.' }),
      ]),
    ),
    DataPreviewOptions: Type.Optional(
      Type.Intersect([
        StreamingDataPreviewOptionsSchema,
        Type.Any({ description: 'Additional options for data preview.' }),
      ]),
    ),
  },
  { ref: 'DirectKinesisSource', description: 'Specifies a direct Amazon Kinesis data source.' },
)

export type DirectKinesisSource = Static<typeof DirectKinesisSourceSchema>

export const KafkaStreamingSourceOptionsSchema = Type.Object(
  {
    BootstrapServers: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'A list of bootstrap server URLs, for example, as <code>b-1.vpc-test-2.o4q88o.c6.kafka.us-east-1.amazonaws.com:9094</code>. This option must be specified in the API call or defined in the table metadata in the Data Catalog.',
        }),
      ]),
    ),
    SecurityProtocol: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'The protocol used to communicate with brokers. The possible values are <code>"SSL"</code> or <code>"PLAINTEXT"</code>.',
        }),
      ]),
    ),
    ConnectionName: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'The name of the connection.' }),
      ]),
    ),
    TopicName: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'The topic name as specified in Apache Kafka. You must specify at least one of <code>"topicName"</code>, <code>"assign"</code> or <code>"subscribePattern"</code>.',
        }),
      ]),
    ),
    Assign: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'The specific <code>TopicPartitions</code> to consume. You must specify at least one of <code>"topicName"</code>, <code>"assign"</code> or <code>"subscribePattern"</code>.',
        }),
      ]),
    ),
    SubscribePattern: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'A Java regex string that identifies the topic list to subscribe to. You must specify at least one of <code>"topicName"</code>, <code>"assign"</code> or <code>"subscribePattern"</code>.',
        }),
      ]),
    ),
    Classification: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'An optional classification.' }),
      ]),
    ),
    Delimiter: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'Specifies the delimiter character.' }),
      ]),
    ),
    StartingOffsets: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'The starting position in the Kafka topic to read data from. The possible values are <code>"earliest"</code> or <code>"latest"</code>. The default value is <code>"latest"</code>.',
        }),
      ]),
    ),
    EndingOffsets: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'The end point when a batch query is ended. Possible values are either <code>"latest"</code> or a JSON string that specifies an ending offset for each <code>TopicPartition</code>.',
        }),
      ]),
    ),
    PollTimeoutMs: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeLongSchema,
        Type.Any({
          description:
            'The timeout in milliseconds to poll data from Kafka in Spark job executors. The default value is <code>512</code>.',
        }),
      ]),
    ),
    NumRetries: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeIntSchema,
        Type.Any({
          description:
            'The number of times to retry before failing to fetch Kafka offsets. The default value is <code>3</code>.',
        }),
      ]),
    ),
    RetryIntervalMs: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeLongSchema,
        Type.Any({
          description:
            'The time in milliseconds to wait before retrying to fetch Kafka offsets. The default value is <code>10</code>.',
        }),
      ]),
    ),
    MaxOffsetsPerTrigger: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeLongSchema,
        Type.Any({
          description:
            'The rate limit on the maximum number of offsets that are processed per trigger interval. The specified total number of offsets is proportionally split across <code>topicPartitions</code> of different volumes. The default value is null, which means that the consumer reads all offsets until the known latest offset.',
        }),
      ]),
    ),
    MinPartitions: Type.Optional(
      Type.Intersect([
        BoxedNonNegativeIntSchema,
        Type.Any({
          description:
            'The desired minimum number of partitions to read from Kafka. The default value is null, which means that the number of spark partitions is equal to the number of Kafka partitions.',
        }),
      ]),
    ),
    IncludeHeaders: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Whether to include the Kafka headers. When the option is set to "true", the data output will contain an additional column named "glue_streaming_kafka_headers" with type <code>Array[Struct(key: String, value: String)]</code>. The default value is "false". This option is available in Glue version 3.0 or later only.',
        }),
      ]),
    ),
    AddRecordTimestamp: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            "When this option is set to 'true', the data output will contain an additional column named \"__src_timestamp\" that indicates the time when the corresponding record received by the topic. The default value is 'false'. This option is supported in Glue version 4.0 or later.",
        }),
      ]),
    ),
    EmitConsumerLagMetrics: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            "When this option is set to 'true', for each batch, it will emit the metrics for the duration between the oldest record received by the topic and the time it arrives in Glue to CloudWatch. The metric's name is \"glue.driver.streaming.maxConsumerLagInMs\". The default value is 'false'. This option is supported in Glue version 4.0 or later.",
        }),
      ]),
    ),
    StartingTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601DateTimeSchema,
        Type.Any({
          description:
            '<p>The timestamp of the record in the Kafka topic to start reading data from. The possible values are a timestamp string in UTC format of the pattern <code>yyyy-mm-ddTHH:MM:SSZ</code> (where Z represents a UTC timezone offset with a +/-. For example: "2023-04-04T08:00:00+08:00"). </p> <p>Only one of <code>StartingTimestamp</code> or <code>StartingOffsets</code> must be set.</p>',
        }),
      ]),
    ),
  },
  { ref: 'KafkaStreamingSourceOptions', description: 'Additional options for streaming.' },
)

export type KafkaStreamingSourceOptions = Static<typeof KafkaStreamingSourceOptionsSchema>

export const DirectKafkaSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data store.' }),
    ]),
    StreamingOptions: Type.Optional(
      Type.Intersect([
        KafkaStreamingSourceOptionsSchema,
        Type.Any({ description: 'Specifies the streaming options.' }),
      ]),
    ),
    WindowSize: Type.Optional(
      Type.Intersect([
        BoxedPositiveIntSchema,
        Type.Any({ description: 'The amount of time to spend processing each micro batch.' }),
      ]),
    ),
    DetectSchema: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description: 'Whether to automatically determine the schema from the incoming data.',
        }),
      ]),
    ),
    DataPreviewOptions: Type.Optional(
      Type.Intersect([
        StreamingDataPreviewOptionsSchema,
        Type.Any({
          description:
            'Specifies options related to data preview for viewing a sample of your data.',
        }),
      ]),
    ),
  },
  { ref: 'DirectKafkaSource', description: 'Specifies an Apache Kafka data store.' },
)

export type DirectKafkaSource = Static<typeof DirectKafkaSourceSchema>

export const CatalogKinesisSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data source.' }),
    ]),
    WindowSize: Type.Optional(
      Type.Intersect([
        BoxedPositiveIntSchema,
        Type.Any({ description: 'The amount of time to spend processing each micro batch.' }),
      ]),
    ),
    DetectSchema: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description: 'Whether to automatically determine the schema from the incoming data.',
        }),
      ]),
    ),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to read from.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to read from.' }),
    ]),
    StreamingOptions: Type.Optional(
      Type.Intersect([
        KinesisStreamingSourceOptionsSchema,
        Type.Any({ description: 'Additional options for the Kinesis streaming data source.' }),
      ]),
    ),
    DataPreviewOptions: Type.Optional(
      Type.Intersect([
        StreamingDataPreviewOptionsSchema,
        Type.Any({ description: 'Additional options for data preview.' }),
      ]),
    ),
  },
  {
    ref: 'CatalogKinesisSource',
    description: 'Specifies a Kinesis data source in the Glue Data Catalog.',
  },
)

export type CatalogKinesisSource = Static<typeof CatalogKinesisSourceSchema>

export const CatalogKafkaSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data store.' }),
    ]),
    WindowSize: Type.Optional(
      Type.Intersect([
        BoxedPositiveIntSchema,
        Type.Any({ description: 'The amount of time to spend processing each micro batch.' }),
      ]),
    ),
    DetectSchema: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description: 'Whether to automatically determine the schema from the incoming data.',
        }),
      ]),
    ),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to read from.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to read from.' }),
    ]),
    StreamingOptions: Type.Optional(
      Type.Intersect([
        KafkaStreamingSourceOptionsSchema,
        Type.Any({ description: 'Specifies the streaming options.' }),
      ]),
    ),
    DataPreviewOptions: Type.Optional(
      Type.Intersect([
        StreamingDataPreviewOptionsSchema,
        Type.Any({
          description:
            'Specifies options related to data preview for viewing a sample of your data.',
        }),
      ]),
    ),
  },
  {
    ref: 'CatalogKafkaSource',
    description: 'Specifies an Apache Kafka data store in the Data Catalog.',
  },
)

export type CatalogKafkaSource = Static<typeof CatalogKafkaSourceSchema>

export const NullCheckBoxListSchema = Type.Object(
  {
    IsEmpty: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({ description: 'Specifies that an empty string is considered as a null value.' }),
      ]),
    ),
    IsNullString: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            "Specifies that a value spelling out the word 'null' is considered as a null value.",
        }),
      ]),
    ),
    IsNegOne: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description: 'Specifies that an integer value of -1 is considered as a null value.',
        }),
      ]),
    ),
  },
  {
    ref: 'NullCheckBoxList',
    description: 'Represents whether certain values are recognized as null values for removal.',
  },
)

export type NullCheckBoxList = Static<typeof NullCheckBoxListSchema>

export const GenericLimitedStringSchema = Type.String({
  ref: 'GenericLimitedString',
  pattern: '[A-Za-z0-9_-]*',
})

export type GenericLimitedString = Static<typeof GenericLimitedStringSchema>

export const DatatypeSchema = Type.Object(
  {
    Id: Type.Intersect([
      GenericLimitedStringSchema,
      Type.Any({ description: 'The datatype of the value.' }),
    ]),
    Label: Type.Intersect([
      GenericLimitedStringSchema,
      Type.Any({ description: 'A label assigned to the datatype.' }),
    ]),
  },
  { ref: 'Datatype', description: 'A structure representing the datatype of the value.' },
)

export type Datatype = Static<typeof DatatypeSchema>

export const NullValueFieldSchema = Type.Object(
  {
    Value: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The value of the null placeholder.' }),
    ]),
    Datatype: Type.Intersect([
      DatatypeSchema,
      Type.Any({ description: 'The datatype of the value.' }),
    ]),
  },
  {
    ref: 'NullValueField',
    description:
      'Represents a custom null value such as a zeros or other value being used as a null placeholder unique to the dataset.',
  },
)

export type NullValueField = Static<typeof NullValueFieldSchema>

export const NullValueFieldsSchema = Type.Array(NullValueFieldSchema, {
  ref: 'NullValueFields',
  minItems: 0,
  maxItems: 50,
})

export type NullValueFields = Static<typeof NullValueFieldsSchema>

export const DropNullFieldsSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    NullCheckBoxList: Type.Optional(
      Type.Intersect([
        NullCheckBoxListSchema,
        Type.Any({
          description:
            'A structure that represents whether certain values are recognized as null values for removal.',
        }),
      ]),
    ),
    NullTextList: Type.Optional(
      Type.Intersect([
        NullValueFieldsSchema,
        Type.Any({
          description:
            '<p>A structure that specifies a list of NullValueField structures that represent a custom null value such as zero or other value being used as a null placeholder unique to the dataset.</p> <p>The <code>DropNullFields</code> transform removes custom null values only if both the value of the null placeholder and the datatype match the data.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DropNullFields',
    description:
      'Specifies a transform that removes columns from the dataset if all values in the column are \'null\'. By default, Glue Studio will recognize null objects, but some values such as empty strings, strings that are "null", -1 integers or other placeholders such as zeros, are not automatically recognized as nulls.',
  },
)

export type DropNullFields = Static<typeof DropNullFieldsSchema>

export const MergeSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      TwoInputsSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    Source: Type.Intersect([
      NodeIdSchema,
      Type.Any({
        description:
          'The source <code>DynamicFrame</code> that will be merged with a staging <code>DynamicFrame</code>.',
      }),
    ]),
    PrimaryKeys: Type.Intersect([
      GlueStudioPathListSchema,
      Type.Any({
        description:
          'The list of primary key fields to match records from the source and staging dynamic frames.',
      }),
    ]),
  },
  {
    ref: 'Merge',
    description:
      'Specifies a transform that merges a <code>DynamicFrame</code> with a staging <code>DynamicFrame</code> based on the specified primary keys to identify records. Duplicate records (records with the same primary keys) are not de-duplicated. ',
  },
)

export type Merge = Static<typeof MergeSchema>

export const UnionTypeSchema = Type.Union([Type.Literal('ALL'), Type.Literal('DISTINCT')], {
  ref: 'UnionType',
})

export type UnionType = Static<typeof UnionTypeSchema>

export const UnionSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      TwoInputsSchema,
      Type.Any({ description: 'The node ID inputs to the transform.' }),
    ]),
    UnionType: Type.Intersect([
      UnionTypeSchema,
      Type.Any({
        description:
          '<p>Indicates the type of Union transform. </p> <p>Specify <code>ALL</code> to join all rows from data sources to the resulting DynamicFrame. The resulting union does not remove duplicate rows.</p> <p>Specify <code>DISTINCT</code> to remove duplicate rows in the resulting DynamicFrame.</p>',
      }),
    ]),
  },
  {
    ref: 'Union',
    description:
      'Specifies a transform that combines the rows from two or more datasets into a single result.',
  },
)

export type Union = Static<typeof UnionSchema>

export const PiiTypeSchema = Type.Union(
  [
    Type.Literal('RowAudit'),
    Type.Literal('RowMasking'),
    Type.Literal('ColumnAudit'),
    Type.Literal('ColumnMasking'),
  ],
  { ref: 'PiiType' },
)

export type PiiType = Static<typeof PiiTypeSchema>

export const BoxedDoubleFractionSchema = Type.Number({
  ref: 'BoxedDoubleFraction',
  minimum: 0,
  maximum: 1,
})

export type BoxedDoubleFraction = Static<typeof BoxedDoubleFractionSchema>

export const MaskValueSchema = Type.String({
  ref: 'MaskValue',
  pattern: '[*A-Za-z0-9_-]*',
  minLength: 0,
  maxLength: 256,
})

export type MaskValue = Static<typeof MaskValueSchema>

export const PIIDetectionSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The node ID inputs to the transform.' }),
    ]),
    PiiType: Type.Intersect([
      PiiTypeSchema,
      Type.Any({ description: 'Indicates the type of PIIDetection transform. ' }),
    ]),
    EntityTypesToDetect: Type.Intersect([
      EnclosedInStringPropertiesSchema,
      Type.Any({
        description:
          '<p>Indicates the types of entities the PIIDetection transform will identify as PII data. </p> <p> PII type entities include: PERSON_NAME, DATE, USA_SNN, EMAIL, USA_ITIN, USA_PASSPORT_NUMBER, PHONE_NUMBER, BANK_ACCOUNT, IP_ADDRESS, MAC_ADDRESS, USA_CPT_CODE, USA_HCPCS_CODE, USA_NATIONAL_DRUG_CODE, USA_MEDICARE_BENEFICIARY_IDENTIFIER, USA_HEALTH_INSURANCE_CLAIM_NUMBER,CREDIT_CARD,USA_NATIONAL_PROVIDER_IDENTIFIER,USA_DEA_NUMBER,USA_DRIVING_LICENSE </p>',
      }),
    ]),
    OutputColumnName: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'Indicates the output column name that will contain any entity type detected in that row. ',
        }),
      ]),
    ),
    SampleFraction: Type.Optional(
      Type.Intersect([
        BoxedDoubleFractionSchema,
        Type.Any({
          description:
            'Indicates the fraction of the data to sample when scanning for PII entities. ',
        }),
      ]),
    ),
    ThresholdFraction: Type.Optional(
      Type.Intersect([
        BoxedDoubleFractionSchema,
        Type.Any({
          description:
            'Indicates the fraction of the data that must be met in order for a column to be identified as PII data. ',
        }),
      ]),
    ),
    MaskValue: Type.Optional(
      Type.Intersect([
        MaskValueSchema,
        Type.Any({ description: 'Indicates the value that will replace the detected entity. ' }),
      ]),
    ),
  },
  {
    ref: 'PIIDetection',
    description: 'Specifies a transform that identifies, removes or masks PII data.',
  },
)

export type PIIDetection = Static<typeof PIIDetectionSchema>

export const AggFunctionSchema = Type.Union(
  [
    Type.Literal('avg'),
    Type.Literal('countDistinct'),
    Type.Literal('count'),
    Type.Literal('first'),
    Type.Literal('last'),
    Type.Literal('kurtosis'),
    Type.Literal('max'),
    Type.Literal('min'),
    Type.Literal('skewness'),
    Type.Literal('stddev_samp'),
    Type.Literal('stddev_pop'),
    Type.Literal('sum'),
    Type.Literal('sumDistinct'),
    Type.Literal('var_samp'),
    Type.Literal('var_pop'),
  ],
  { ref: 'AggFunction' },
)

export type AggFunction = Static<typeof AggFunctionSchema>

export const AggregateOperationSchema = Type.Object(
  {
    Column: Type.Intersect([
      EnclosedInStringPropertiesSchema,
      Type.Any({
        description:
          'Specifies the column on the data set on which the aggregation function will be applied.',
      }),
    ]),
    AggFunc: Type.Intersect([
      AggFunctionSchema,
      Type.Any({
        description:
          '<p>Specifies the aggregation function to apply.</p> <p>Possible aggregation functions include: avg countDistinct, count, first, last, kurtosis, max, min, skewness, stddev_samp, stddev_pop, sum, sumDistinct, var_samp, var_pop</p>',
      }),
    ]),
  },
  {
    ref: 'AggregateOperation',
    description:
      'Specifies the set of parameters needed to perform aggregation in the aggregate transform.',
  },
)

export type AggregateOperation = Static<typeof AggregateOperationSchema>

export const AggregateOperationsSchema = Type.Array(AggregateOperationSchema, {
  ref: 'AggregateOperations',
  minItems: 1,
  maxItems: 30,
})

export type AggregateOperations = Static<typeof AggregateOperationsSchema>

export const AggregateSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({
        description: 'Specifies the fields and rows to use as inputs for the aggregate transform.',
      }),
    ]),
    Groups: Type.Intersect([
      GlueStudioPathListSchema,
      Type.Any({ description: 'Specifies the fields to group by.' }),
    ]),
    Aggs: Type.Intersect([
      AggregateOperationsSchema,
      Type.Any({
        description: 'Specifies the aggregate functions to be performed on specified fields. ',
      }),
    ]),
  },
  {
    ref: 'Aggregate',
    description:
      'Specifies a transform that groups rows by chosen fields and computes the aggregated value by specified function.',
  },
)

export type Aggregate = Static<typeof AggregateSchema>

export const LimitedStringListSchema = Type.Array(GenericLimitedStringSchema, {
  ref: 'LimitedStringList',
})

export type LimitedStringList = Static<typeof LimitedStringListSchema>

export const LimitedPathListSchema = Type.Array(LimitedStringListSchema, { ref: 'LimitedPathList' })

export type LimitedPathList = Static<typeof LimitedPathListSchema>

export const DropDuplicatesSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the transform node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The data inputs identified by their node names.' }),
    ]),
    Columns: Type.Optional(
      Type.Intersect([
        LimitedPathListSchema,
        Type.Any({ description: 'The name of the columns to be merged or removed if repeating.' }),
      ]),
    ),
  },
  {
    ref: 'DropDuplicates',
    description: 'Specifies a transform that removes rows of repeating data from a data set. ',
  },
)

export type DropDuplicates = Static<typeof DropDuplicatesSchema>

export const GovernedCatalogTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    PartitionKeys: Type.Optional(
      Type.Intersect([
        GlueStudioPathListSchema,
        Type.Any({ description: 'Specifies native partitioning using a sequence of keys.' }),
      ]),
    ),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to write to.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to write to.' }),
    ]),
    SchemaChangePolicy: Type.Optional(
      Type.Intersect([
        CatalogSchemaChangePolicySchema,
        Type.Any({
          description: 'A policy that specifies update behavior for the governed catalog.',
        }),
      ]),
    ),
  },
  {
    ref: 'GovernedCatalogTarget',
    description: 'Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.',
  },
)

export type GovernedCatalogTarget = Static<typeof GovernedCatalogTargetSchema>

export const GovernedCatalogSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data store.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The database table to read from.' }),
    ]),
    PartitionPredicate: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'Partitions satisfying this predicate are deleted. Files within the retention period in these partitions are not deleted. Set to <code>""</code> – empty by default.',
        }),
      ]),
    ),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        S3SourceAdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional connection options.' }),
      ]),
    ),
  },
  {
    ref: 'GovernedCatalogSource',
    description: 'Specifies the data store in the governed Glue Data Catalog.',
  },
)

export type GovernedCatalogSource = Static<typeof GovernedCatalogSourceSchema>

export const MicrosoftSQLServerCatalogSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data source.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to read from.' }),
    ]),
  },
  {
    ref: 'MicrosoftSQLServerCatalogSource',
    description: 'Specifies a Microsoft SQL server data source in the Glue Data Catalog.',
  },
)

export type MicrosoftSQLServerCatalogSource = Static<typeof MicrosoftSQLServerCatalogSourceSchema>

export const MySQLCatalogSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data source.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to read from.' }),
    ]),
  },
  {
    ref: 'MySQLCatalogSource',
    description: 'Specifies a MySQL data source in the Glue Data Catalog.',
  },
)

export type MySQLCatalogSource = Static<typeof MySQLCatalogSourceSchema>

export const OracleSQLCatalogSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data source.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to read from.' }),
    ]),
  },
  {
    ref: 'OracleSQLCatalogSource',
    description: 'Specifies an Oracle data source in the Glue Data Catalog.',
  },
)

export type OracleSQLCatalogSource = Static<typeof OracleSQLCatalogSourceSchema>

export const PostgreSQLCatalogSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data source.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to read from.' }),
    ]),
  },
  {
    ref: 'PostgreSQLCatalogSource',
    description: 'Specifies a PostgresSQL data source in the Glue Data Catalog.',
  },
)

export type PostgreSQLCatalogSource = Static<typeof PostgreSQLCatalogSourceSchema>

export const MicrosoftSQLServerCatalogTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to write to.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to write to.' }),
    ]),
  },
  {
    ref: 'MicrosoftSQLServerCatalogTarget',
    description: 'Specifies a target that uses Microsoft SQL.',
  },
)

export type MicrosoftSQLServerCatalogTarget = Static<typeof MicrosoftSQLServerCatalogTargetSchema>

export const MySQLCatalogTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to write to.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to write to.' }),
    ]),
  },
  { ref: 'MySQLCatalogTarget', description: 'Specifies a target that uses MySQL.' },
)

export type MySQLCatalogTarget = Static<typeof MySQLCatalogTargetSchema>

export const OracleSQLCatalogTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to write to.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to write to.' }),
    ]),
  },
  { ref: 'OracleSQLCatalogTarget', description: 'Specifies a target that uses Oracle SQL.' },
)

export type OracleSQLCatalogTarget = Static<typeof OracleSQLCatalogTargetSchema>

export const PostgreSQLCatalogTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to write to.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to write to.' }),
    ]),
  },
  { ref: 'PostgreSQLCatalogTarget', description: 'Specifies a target that uses Postgres SQL.' },
)

export type PostgreSQLCatalogTarget = Static<typeof PostgreSQLCatalogTargetSchema>

export const ParamTypeSchema = Type.Union(
  [
    Type.Literal('str'),
    Type.Literal('int'),
    Type.Literal('float'),
    Type.Literal('complex'),
    Type.Literal('bool'),
    Type.Literal('list'),
    Type.Literal('null'),
  ],
  { ref: 'ParamType' },
)

export type ParamType = Static<typeof ParamTypeSchema>

export const TransformConfigParameterSchema = Type.Object(
  {
    Name: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'Specifies the name of the parameter in the config file of the dynamic transform.',
      }),
    ]),
    Type: Type.Intersect([
      ParamTypeSchema,
      Type.Any({
        description: 'Specifies the parameter type in the config file of the dynamic transform.',
      }),
    ]),
    ValidationRule: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description: 'Specifies the validation rule in the config file of the dynamic transform.',
        }),
      ]),
    ),
    ValidationMessage: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'Specifies the validation message in the config file of the dynamic transform.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertiesSchema,
        Type.Any({
          description:
            'Specifies the value of the parameter in the config file of the dynamic transform.',
        }),
      ]),
    ),
    ListType: Type.Optional(
      Type.Intersect([
        ParamTypeSchema,
        Type.Any({
          description:
            'Specifies the list type of the parameter in the config file of the dynamic transform.',
        }),
      ]),
    ),
    IsOptional: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Specifies whether the parameter is optional or not in the config file of the dynamic transform.',
        }),
      ]),
    ),
  },
  {
    ref: 'TransformConfigParameter',
    description: 'Specifies the parameters in the config file of the dynamic transform.',
  },
)

export type TransformConfigParameter = Static<typeof TransformConfigParameterSchema>

export const TransformConfigParameterListSchema = Type.Array(TransformConfigParameterSchema, {
  ref: 'TransformConfigParameterList',
})

export type TransformConfigParameterList = Static<typeof TransformConfigParameterListSchema>

export const DynamicTransformSchema = Type.Object(
  {
    Name: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'Specifies the name of the dynamic transform.' }),
    ]),
    TransformName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description:
          'Specifies the name of the dynamic transform as it appears in the Glue Studio visual editor.',
      }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({
        description: 'Specifies the inputs for the dynamic transform that are required.',
      }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        TransformConfigParameterListSchema,
        Type.Any({ description: 'Specifies the parameters of the dynamic transform.' }),
      ]),
    ),
    FunctionName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'Specifies the name of the function of the dynamic transform.' }),
    ]),
    Path: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({
        description: 'Specifies the path of the dynamic transform source and config files.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description: 'This field is not used and will be deprecated in future release.',
        }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the dynamic transform.' }),
      ]),
    ),
  },
  {
    ref: 'DynamicTransform',
    description: 'Specifies the set of parameters needed to perform the dynamic transform.',
  },
)

export type DynamicTransform = Static<typeof DynamicTransformSchema>

export const DQDLStringSchema = Type.String({
  ref: 'DQDLString',
  pattern: '([\\u0020-\\u007E\\r\\s\\n])*',
  minLength: 1,
  maxLength: 65536,
})

export type DQDLString = Static<typeof DQDLStringSchema>

export const DQTransformOutputSchema = Type.Union(
  [Type.Literal('PrimaryInput'), Type.Literal('EvaluationResults')],
  { ref: 'DQTransformOutput' },
)

export type DQTransformOutput = Static<typeof DQTransformOutputSchema>

export const DQResultsPublishingOptionsSchema = Type.Object(
  {
    EvaluationContext: Type.Optional(
      Type.Intersect([
        GenericLimitedStringSchema,
        Type.Any({ description: 'The context of the evaluation.' }),
      ]),
    ),
    ResultsS3Prefix: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'The Amazon S3 prefix prepended to the results.' }),
      ]),
    ),
    CloudWatchMetricsEnabled: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({ description: 'Enable metrics for your data quality results.' }),
      ]),
    ),
    ResultsPublishingEnabled: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({ description: 'Enable publishing for your data quality results.' }),
      ]),
    ),
  },
  {
    ref: 'DQResultsPublishingOptions',
    description: 'Options to configure how your data quality evaluation results are published.',
  },
)

export type DQResultsPublishingOptions = Static<typeof DQResultsPublishingOptionsSchema>

export const DQStopJobOnFailureTimingSchema = Type.Union(
  [Type.Literal('Immediate'), Type.Literal('AfterDataLoad')],
  { ref: 'DQStopJobOnFailureTiming' },
)

export type DQStopJobOnFailureTiming = Static<typeof DQStopJobOnFailureTimingSchema>

export const DQStopJobOnFailureOptionsSchema = Type.Object(
  {
    StopJobOnFailureTiming: Type.Optional(
      Type.Intersect([
        DQStopJobOnFailureTimingSchema,
        Type.Any({
          description:
            'When to stop job if your data quality evaluation fails. Options are Immediate or AfterDataLoad.',
        }),
      ]),
    ),
  },
  {
    ref: 'DQStopJobOnFailureOptions',
    description:
      'Options to configure how your job will stop if your data quality evaluation fails.',
  },
)

export type DQStopJobOnFailureOptions = Static<typeof DQStopJobOnFailureOptionsSchema>

export const EvaluateDataQualitySchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data quality evaluation.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The inputs of your data quality evaluation.' }),
    ]),
    Ruleset: Type.Intersect([
      DQDLStringSchema,
      Type.Any({ description: 'The ruleset for your data quality evaluation.' }),
    ]),
    Output: Type.Optional(
      Type.Intersect([
        DQTransformOutputSchema,
        Type.Any({ description: 'The output of your data quality evaluation.' }),
      ]),
    ),
    PublishingOptions: Type.Optional(
      Type.Intersect([
        DQResultsPublishingOptionsSchema,
        Type.Any({ description: 'Options to configure how your results are published.' }),
      ]),
    ),
    StopJobOnFailureOptions: Type.Optional(
      Type.Intersect([
        DQStopJobOnFailureOptionsSchema,
        Type.Any({
          description:
            'Options to configure how your job will stop if your data quality evaluation fails.',
        }),
      ]),
    ),
  },
  { ref: 'EvaluateDataQuality', description: 'Specifies your data quality evaluation criteria.' },
)

export type EvaluateDataQuality = Static<typeof EvaluateDataQualitySchema>

export const S3CatalogHudiSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the Hudi data source.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to read from.' }),
    ]),
    AdditionalHudiOptions: Type.Optional(
      Type.Intersect([
        AdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional connection options.' }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the Hudi source.' }),
      ]),
    ),
  },
  {
    ref: 'S3CatalogHudiSource',
    description:
      'Specifies a Hudi data source that is registered in the Glue Data Catalog. The Hudi data source must be stored in Amazon S3.',
  },
)

export type S3CatalogHudiSource = Static<typeof S3CatalogHudiSourceSchema>

export const CatalogHudiSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the Hudi data source.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to read from.' }),
    ]),
    AdditionalHudiOptions: Type.Optional(
      Type.Intersect([
        AdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional connection options.' }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the Hudi source.' }),
      ]),
    ),
  },
  {
    ref: 'CatalogHudiSource',
    description: 'Specifies a Hudi data source that is registered in the Glue Data Catalog.',
  },
)

export type CatalogHudiSource = Static<typeof CatalogHudiSourceSchema>

export const S3HudiSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the Hudi source.' }),
    ]),
    Paths: Type.Intersect([
      EnclosedInStringPropertiesSchema,
      Type.Any({ description: 'A list of the Amazon S3 paths to read from.' }),
    ]),
    AdditionalHudiOptions: Type.Optional(
      Type.Intersect([
        AdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional connection options.' }),
      ]),
    ),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        S3DirectSourceAdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional options for the connector.' }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the Hudi source.' }),
      ]),
    ),
  },
  { ref: 'S3HudiSource', description: 'Specifies a Hudi data source stored in Amazon S3.' },
)

export type S3HudiSource = Static<typeof S3HudiSourceSchema>

export const S3HudiCatalogTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    PartitionKeys: Type.Optional(
      Type.Intersect([
        GlueStudioPathListSchema,
        Type.Any({ description: 'Specifies native partitioning using a sequence of keys.' }),
      ]),
    ),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to write to.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to write to.' }),
    ]),
    AdditionalOptions: Type.Intersect([
      AdditionalOptionsSchema,
      Type.Any({ description: 'Specifies additional connection options for the connector.' }),
    ]),
    SchemaChangePolicy: Type.Optional(
      Type.Intersect([
        CatalogSchemaChangePolicySchema,
        Type.Any({ description: 'A policy that specifies update behavior for the crawler.' }),
      ]),
    ),
  },
  {
    ref: 'S3HudiCatalogTarget',
    description: 'Specifies a target that writes to a Hudi data source in the Glue Data Catalog.',
  },
)

export type S3HudiCatalogTarget = Static<typeof S3HudiCatalogTargetSchema>

export const HudiTargetCompressionTypeSchema = Type.Union(
  [Type.Literal('gzip'), Type.Literal('lzo'), Type.Literal('uncompressed'), Type.Literal('snappy')],
  { ref: 'HudiTargetCompressionType' },
)

export type HudiTargetCompressionType = Static<typeof HudiTargetCompressionTypeSchema>

export const S3HudiDirectTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    Path: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The Amazon S3 path of your Hudi data source to write to.' }),
    ]),
    Compression: Type.Intersect([
      HudiTargetCompressionTypeSchema,
      Type.Any({
        description:
          'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
      }),
    ]),
    PartitionKeys: Type.Optional(
      Type.Intersect([
        GlueStudioPathListSchema,
        Type.Any({ description: 'Specifies native partitioning using a sequence of keys.' }),
      ]),
    ),
    Format: Type.Intersect([
      TargetFormatSchema,
      Type.Any({ description: 'Specifies the data output format for the target.' }),
    ]),
    AdditionalOptions: Type.Intersect([
      AdditionalOptionsSchema,
      Type.Any({ description: 'Specifies additional connection options for the connector.' }),
    ]),
    SchemaChangePolicy: Type.Optional(
      Type.Intersect([
        DirectSchemaChangePolicySchema,
        Type.Any({ description: 'A policy that specifies update behavior for the crawler.' }),
      ]),
    ),
  },
  {
    ref: 'S3HudiDirectTarget',
    description: 'Specifies a target that writes to a Hudi data source in Amazon S3.',
  },
)

export type S3HudiDirectTarget = Static<typeof S3HudiDirectTargetSchema>

export const JDBCConnectionTypeSchema = Type.Union(
  [
    Type.Literal('sqlserver'),
    Type.Literal('mysql'),
    Type.Literal('oracle'),
    Type.Literal('postgresql'),
    Type.Literal('redshift'),
  ],
  { ref: 'JDBCConnectionType' },
)

export type JDBCConnectionType = Static<typeof JDBCConnectionTypeSchema>

export const DirectJDBCSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the JDBC source connection.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The database of the JDBC source connection.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The table of the JDBC source connection.' }),
    ]),
    ConnectionName: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The connection name of the JDBC source.' }),
    ]),
    ConnectionType: Type.Intersect([
      JDBCConnectionTypeSchema,
      Type.Any({ description: 'The connection type of the JDBC source.' }),
    ]),
    RedshiftTmpDir: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'The temp directory of the JDBC Redshift source.' }),
      ]),
    ),
  },
  { ref: 'DirectJDBCSource', description: 'Specifies the direct JDBC source connection.' },
)

export type DirectJDBCSource = Static<typeof DirectJDBCSourceSchema>

export const S3CatalogDeltaSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the Delta Lake data source.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to read from.' }),
    ]),
    AdditionalDeltaOptions: Type.Optional(
      Type.Intersect([
        AdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional connection options.' }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the Delta Lake source.' }),
      ]),
    ),
  },
  {
    ref: 'S3CatalogDeltaSource',
    description:
      'Specifies a Delta Lake data source that is registered in the Glue Data Catalog. The data source must be stored in Amazon S3.',
  },
)

export type S3CatalogDeltaSource = Static<typeof S3CatalogDeltaSourceSchema>

export const CatalogDeltaSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the Delta Lake data source.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to read from.' }),
    ]),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to read from.' }),
    ]),
    AdditionalDeltaOptions: Type.Optional(
      Type.Intersect([
        AdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional connection options.' }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the Delta Lake source.' }),
      ]),
    ),
  },
  {
    ref: 'CatalogDeltaSource',
    description: 'Specifies a Delta Lake data source that is registered in the Glue Data Catalog.',
  },
)

export type CatalogDeltaSource = Static<typeof CatalogDeltaSourceSchema>

export const S3DeltaSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the Delta Lake source.' }),
    ]),
    Paths: Type.Intersect([
      EnclosedInStringPropertiesSchema,
      Type.Any({ description: 'A list of the Amazon S3 paths to read from.' }),
    ]),
    AdditionalDeltaOptions: Type.Optional(
      Type.Intersect([
        AdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional connection options.' }),
      ]),
    ),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        S3DirectSourceAdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional options for the connector.' }),
      ]),
    ),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies the data schema for the Delta Lake source.' }),
      ]),
    ),
  },
  { ref: 'S3DeltaSource', description: 'Specifies a Delta Lake data source stored in Amazon S3.' },
)

export type S3DeltaSource = Static<typeof S3DeltaSourceSchema>

export const S3DeltaCatalogTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    PartitionKeys: Type.Optional(
      Type.Intersect([
        GlueStudioPathListSchema,
        Type.Any({ description: 'Specifies native partitioning using a sequence of keys.' }),
      ]),
    ),
    Table: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the table in the database to write to.' }),
    ]),
    Database: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The name of the database to write to.' }),
    ]),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        AdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional connection options for the connector.' }),
      ]),
    ),
    SchemaChangePolicy: Type.Optional(
      Type.Intersect([
        CatalogSchemaChangePolicySchema,
        Type.Any({ description: 'A policy that specifies update behavior for the crawler.' }),
      ]),
    ),
  },
  {
    ref: 'S3DeltaCatalogTarget',
    description:
      'Specifies a target that writes to a Delta Lake data source in the Glue Data Catalog.',
  },
)

export type S3DeltaCatalogTarget = Static<typeof S3DeltaCatalogTargetSchema>

export const DeltaTargetCompressionTypeSchema = Type.Union(
  [Type.Literal('uncompressed'), Type.Literal('snappy')],
  { ref: 'DeltaTargetCompressionType' },
)

export type DeltaTargetCompressionType = Static<typeof DeltaTargetCompressionTypeSchema>

export const S3DeltaDirectTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data target.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the data target.' }),
    ]),
    PartitionKeys: Type.Optional(
      Type.Intersect([
        GlueStudioPathListSchema,
        Type.Any({ description: 'Specifies native partitioning using a sequence of keys.' }),
      ]),
    ),
    Path: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The Amazon S3 path of your Delta Lake data source to write to.' }),
    ]),
    Compression: Type.Intersect([
      DeltaTargetCompressionTypeSchema,
      Type.Any({
        description:
          'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
      }),
    ]),
    Format: Type.Intersect([
      TargetFormatSchema,
      Type.Any({ description: 'Specifies the data output format for the target.' }),
    ]),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        AdditionalOptionsSchema,
        Type.Any({ description: 'Specifies additional connection options for the connector.' }),
      ]),
    ),
    SchemaChangePolicy: Type.Optional(
      Type.Intersect([
        DirectSchemaChangePolicySchema,
        Type.Any({ description: 'A policy that specifies update behavior for the crawler.' }),
      ]),
    ),
  },
  {
    ref: 'S3DeltaDirectTarget',
    description: 'Specifies a target that writes to a Delta Lake data source in Amazon S3.',
  },
)

export type S3DeltaDirectTarget = Static<typeof S3DeltaDirectTargetSchema>

export const OptionSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'Specifies the value of the option.' }),
      ]),
    ),
    Label: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'Specifies the label of the option.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'Specifies the description of the option.' }),
      ]),
    ),
  },
  { ref: 'Option', description: 'Specifies an option value.' },
)

export type Option = Static<typeof OptionSchema>

export const AmazonRedshiftAdvancedOptionSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The key for the additional connection option.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The value for the additional connection option.' }),
      ]),
    ),
  },
  {
    ref: 'AmazonRedshiftAdvancedOption',
    description: 'Specifies an optional value when connecting to the Redshift cluster.',
  },
)

export type AmazonRedshiftAdvancedOption = Static<typeof AmazonRedshiftAdvancedOptionSchema>

export const AmazonRedshiftAdvancedOptionsSchema = Type.Array(AmazonRedshiftAdvancedOptionSchema, {
  ref: 'AmazonRedshiftAdvancedOptions',
})

export type AmazonRedshiftAdvancedOptions = Static<typeof AmazonRedshiftAdvancedOptionsSchema>

export const OptionListSchema = Type.Array(OptionSchema, { ref: 'OptionList' })

export type OptionList = Static<typeof OptionListSchema>

export const AmazonRedshiftNodeDataSchema = Type.Object(
  {
    AccessType: Type.Optional(
      Type.Intersect([
        GenericLimitedStringSchema,
        Type.Any({
          description:
            'The access type for the Redshift connection. Can be a direct connection or catalog connections.',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        GenericLimitedStringSchema,
        Type.Any({
          description:
            'The source type to specify whether a specific table is the source or a custom query.',
        }),
      ]),
    ),
    Connection: Type.Optional(
      Type.Intersect([
        OptionSchema,
        Type.Any({ description: 'The Glue connection to the Redshift cluster.' }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        OptionSchema,
        Type.Any({
          description: 'The Redshift schema name when working with a direct connection.',
        }),
      ]),
    ),
    Table: Type.Optional(
      Type.Intersect([
        OptionSchema,
        Type.Any({ description: 'The Redshift table name when working with a direct connection.' }),
      ]),
    ),
    CatalogDatabase: Type.Optional(
      Type.Intersect([
        OptionSchema,
        Type.Any({
          description:
            'The name of the Glue Data Catalog database when working with a data catalog.',
        }),
      ]),
    ),
    CatalogTable: Type.Optional(
      Type.Intersect([
        OptionSchema,
        Type.Any({
          description: 'The Glue Data Catalog table name when working with a data catalog.',
        }),
      ]),
    ),
    CatalogRedshiftSchema: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Redshift schema name when working with a data catalog.' }),
      ]),
    ),
    CatalogRedshiftTable: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The database table to read from.' }),
      ]),
    ),
    TempDir: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({
          description:
            'The Amazon S3 path where temporary data can be staged when copying out of the database.',
        }),
      ]),
    ),
    IamRole: Type.Optional(
      Type.Intersect([
        OptionSchema,
        Type.Any({
          description:
            'Optional. The role name use when connection to S3. The IAM role ill default to the role on the job when left blank.',
        }),
      ]),
    ),
    AdvancedOptions: Type.Optional(
      Type.Intersect([
        AmazonRedshiftAdvancedOptionsSchema,
        Type.Any({ description: 'Optional values when connecting to the Redshift cluster.' }),
      ]),
    ),
    SampleQuery: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The SQL used to fetch the data from a Redshift sources when the SourceType is 'query'.",
        }),
      ]),
    ),
    PreAction: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The SQL used before a MERGE or APPEND with upsert is run.' }),
      ]),
    ),
    PostAction: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The SQL used before a MERGE or APPEND with upsert is run.' }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'Specifies how writing to a Redshift cluser will occur.' }),
      ]),
    ),
    TablePrefix: Type.Optional(
      Type.Intersect([
        GenericLimitedStringSchema,
        Type.Any({ description: 'Specifies the prefix to a table.' }),
      ]),
    ),
    Upsert: Type.Optional(
      Type.Intersect([
        BooleanValueSchema,
        Type.Any({ description: 'The action used on Redshift sinks when doing an APPEND.' }),
      ]),
    ),
    MergeAction: Type.Optional(
      Type.Intersect([
        GenericLimitedStringSchema,
        Type.Any({
          description:
            'The action used when to detemine how a MERGE in a Redshift sink will be handled.',
        }),
      ]),
    ),
    MergeWhenMatched: Type.Optional(
      Type.Intersect([
        GenericLimitedStringSchema,
        Type.Any({
          description:
            'The action used when to detemine how a MERGE in a Redshift sink will be handled when an existing record matches a new record.',
        }),
      ]),
    ),
    MergeWhenNotMatched: Type.Optional(
      Type.Intersect([
        GenericLimitedStringSchema,
        Type.Any({
          description:
            "The action used when to detemine how a MERGE in a Redshift sink will be handled when an existing record doesn't match a new record.",
        }),
      ]),
    ),
    MergeClause: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The SQL used in a custom merge to deal with matching records.' }),
      ]),
    ),
    CrawlerConnection: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'Specifies the name of the connection that is associated with the catalog table used.',
        }),
      ]),
    ),
    TableSchema: Type.Optional(
      Type.Intersect([
        OptionListSchema,
        Type.Any({ description: 'The array of schema output for a given node.' }),
      ]),
    ),
    StagingTable: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The name of the temporary staging table that is used when doing a MERGE or APPEND with upsert.',
        }),
      ]),
    ),
    SelectedColumns: Type.Optional(
      Type.Intersect([
        OptionListSchema,
        Type.Any({
          description:
            'The list of column names used to determine a matching record when doing a MERGE or APPEND with upsert.',
        }),
      ]),
    ),
  },
  { ref: 'AmazonRedshiftNodeData', description: 'Specifies an Amazon Redshift node.' },
)

export type AmazonRedshiftNodeData = Static<typeof AmazonRedshiftNodeDataSchema>

export const AmazonRedshiftSourceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NodeNameSchema,
        Type.Any({ description: 'The name of the Amazon Redshift source.' }),
      ]),
    ),
    Data: Type.Optional(
      Type.Intersect([
        AmazonRedshiftNodeDataSchema,
        Type.Any({ description: 'Specifies the data of the Amazon Reshift source node.' }),
      ]),
    ),
  },
  { ref: 'AmazonRedshiftSource', description: 'Specifies an Amazon Redshift source.' },
)

export type AmazonRedshiftSource = Static<typeof AmazonRedshiftSourceSchema>

export const AmazonRedshiftTargetSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NodeNameSchema,
        Type.Any({ description: 'The name of the Amazon Redshift target.' }),
      ]),
    ),
    Data: Type.Optional(
      Type.Intersect([
        AmazonRedshiftNodeDataSchema,
        Type.Any({ description: 'Specifies the data of the Amazon Redshift target node.' }),
      ]),
    ),
    Inputs: Type.Optional(
      Type.Intersect([
        OneInputSchema,
        Type.Any({ description: 'The nodes that are inputs to the data target.' }),
      ]),
    ),
  },
  { ref: 'AmazonRedshiftTarget', description: 'Specifies an Amazon Redshift target.' },
)

export type AmazonRedshiftTarget = Static<typeof AmazonRedshiftTargetSchema>

export const DQDLAliasesSchema = Type.Record(Type.String(), EnclosedInStringPropertySchema, {
  ref: 'DQDLAliases',
})

export type DQDLAliases = Static<typeof DQDLAliasesSchema>

export const DQAdditionalOptionsSchema = Type.Record(Type.String(), GenericStringSchema, {
  ref: 'DQAdditionalOptions',
})

export type DQAdditionalOptions = Static<typeof DQAdditionalOptionsSchema>

export const EvaluateDataQualityMultiFrameSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the data quality evaluation.' }),
    ]),
    Inputs: Type.Intersect([
      ManyInputsSchema,
      Type.Any({
        description:
          'The inputs of your data quality evaluation. The first input in this list is the primary data source.',
      }),
    ]),
    AdditionalDataSources: Type.Optional(
      Type.Intersect([
        DQDLAliasesSchema,
        Type.Any({ description: 'The aliases of all data sources except primary.' }),
      ]),
    ),
    Ruleset: Type.Intersect([
      DQDLStringSchema,
      Type.Any({ description: 'The ruleset for your data quality evaluation.' }),
    ]),
    PublishingOptions: Type.Optional(
      Type.Intersect([
        DQResultsPublishingOptionsSchema,
        Type.Any({ description: 'Options to configure how your results are published.' }),
      ]),
    ),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        DQAdditionalOptionsSchema,
        Type.Any({ description: 'Options to configure runtime behavior of the transform.' }),
      ]),
    ),
    StopJobOnFailureOptions: Type.Optional(
      Type.Intersect([
        DQStopJobOnFailureOptionsSchema,
        Type.Any({
          description:
            'Options to configure how your job will stop if your data quality evaluation fails.',
        }),
      ]),
    ),
  },
  {
    ref: 'EvaluateDataQualityMultiFrame',
    description: 'Specifies your data quality evaluation criteria.',
  },
)

export type EvaluateDataQualityMultiFrame = Static<typeof EvaluateDataQualityMultiFrameSchema>

export const RecipeVersionSchema = Type.String({
  ref: 'RecipeVersion',
  minLength: 1,
  maxLength: 16,
})

export type RecipeVersion = Static<typeof RecipeVersionSchema>

export const RecipeReferenceSchema = Type.Object(
  {
    RecipeArn: Type.Intersect([
      EnclosedInStringPropertySchema,
      Type.Any({ description: 'The ARN of the DataBrew recipe.' }),
    ]),
    RecipeVersion: Type.Intersect([
      RecipeVersionSchema,
      Type.Any({ description: 'The RecipeVersion of the DataBrew recipe.' }),
    ]),
  },
  { ref: 'RecipeReference', description: 'A reference to a Glue DataBrew recipe.' },
)

export type RecipeReference = Static<typeof RecipeReferenceSchema>

export const RecipeSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the Glue Studio node.' }),
    ]),
    Inputs: Type.Intersect([
      OneInputSchema,
      Type.Any({ description: 'The nodes that are inputs to the recipe node, identified by id.' }),
    ]),
    RecipeReference: Type.Intersect([
      RecipeReferenceSchema,
      Type.Any({ description: 'A reference to the DataBrew recipe used by the node.' }),
    ]),
  },
  {
    ref: 'Recipe',
    description: 'A Glue Studio node that uses a Glue DataBrew recipe in Glue jobs.',
  },
)

export type Recipe = Static<typeof RecipeSchema>

export const SnowflakeNodeDataSchema = Type.Object(
  {
    SourceType: Type.Optional(
      Type.Intersect([
        GenericLimitedStringSchema,
        Type.Any({
          description:
            'Specifies how retrieved data is specified. Valid values: <code>"table"</code>, <code> "query"</code>.',
        }),
      ]),
    ),
    Connection: Type.Optional(
      Type.Intersect([
        OptionSchema,
        Type.Any({
          description: 'Specifies a Glue Data Catalog Connection to a Snowflake endpoint.',
        }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'Specifies a Snowflake database schema for your node to use.' }),
      ]),
    ),
    Table: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'Specifies a Snowflake table for your node to use.' }),
      ]),
    ),
    Database: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'Specifies a Snowflake database for your node to use.' }),
      ]),
    ),
    TempDir: Type.Optional(
      Type.Intersect([
        EnclosedInStringPropertySchema,
        Type.Any({ description: 'Not currently used.' }),
      ]),
    ),
    IamRole: Type.Optional(
      Type.Intersect([OptionSchema, Type.Any({ description: 'Not currently used.' })]),
    ),
    AdditionalOptions: Type.Optional(
      Type.Intersect([
        AdditionalOptionsSchema,
        Type.Any({
          description:
            'Specifies additional options passed to the Snowflake connector. If options are specified elsewhere in this node, this will take precedence.',
        }),
      ]),
    ),
    SampleQuery: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'A SQL string used to retrieve data with the <code>query</code> sourcetype.',
        }),
      ]),
    ),
    PreAction: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A SQL string run before the Snowflake connector performs its standard actions.',
        }),
      ]),
    ),
    PostAction: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A SQL string run after the Snowflake connector performs its standard actions.',
        }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'Specifies what action to take when writing to a table with preexisting data. Valid values: <code> append</code>, <code>merge</code>, <code>truncate</code>, <code>drop</code>.',
        }),
      ]),
    ),
    Upsert: Type.Optional(
      Type.Intersect([
        BooleanValueSchema,
        Type.Any({
          description:
            'Used when Action is <code>append</code>. Specifies the resolution behavior when a row already exists. If true, preexisting rows will be updated. If false, those rows will be inserted.',
        }),
      ]),
    ),
    MergeAction: Type.Optional(
      Type.Intersect([
        GenericLimitedStringSchema,
        Type.Any({
          description:
            'Specifies a merge action. Valid values: <code>simple</code>, <code>custom</code>. If simple, merge behavior is defined by <code>MergeWhenMatched</code> and <code> MergeWhenNotMatched</code>. If custom, defined by <code>MergeClause</code>.',
        }),
      ]),
    ),
    MergeWhenMatched: Type.Optional(
      Type.Intersect([
        GenericLimitedStringSchema,
        Type.Any({
          description:
            'Specifies how to resolve records that match preexisting data when merging. Valid values: <code> update</code>, <code>delete</code>.',
        }),
      ]),
    ),
    MergeWhenNotMatched: Type.Optional(
      Type.Intersect([
        GenericLimitedStringSchema,
        Type.Any({
          description:
            'Specifies how to process records that do not match preexisting data when merging. Valid values: <code>insert</code>, <code>none</code>.',
        }),
      ]),
    ),
    MergeClause: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A SQL statement that specifies a custom merge behavior.' }),
      ]),
    ),
    StagingTable: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The name of a staging table used when performing <code>merge</code> or upsert <code>append</code> actions. Data is written to this table, then moved to <code>table</code> by a generated postaction.',
        }),
      ]),
    ),
    SelectedColumns: Type.Optional(
      Type.Intersect([
        OptionListSchema,
        Type.Any({
          description:
            'Specifies the columns combined to identify a record when detecting matches for merges and upserts. A list of structures with <code>value</code>, <code>label</code> and <code> description</code> keys. Each structure describes a column.',
        }),
      ]),
    ),
    AutoPushdown: Type.Optional(
      Type.Intersect([
        BooleanValueSchema,
        Type.Any({
          description:
            'Specifies whether automatic query pushdown is enabled. If pushdown is enabled, then when a query is run on Spark, if part of the query can be "pushed down" to the Snowflake server, it is pushed down. This improves performance of some queries.',
        }),
      ]),
    ),
    TableSchema: Type.Optional(
      Type.Intersect([
        OptionListSchema,
        Type.Any({
          description:
            'Manually defines the target schema for the node. A list of structures with <code>value</code> , <code>label</code> and <code>description</code> keys. Each structure defines a column.',
        }),
      ]),
    ),
  },
  {
    ref: 'SnowflakeNodeData',
    description: 'Specifies configuration for Snowflake nodes in Glue Studio.',
  },
)

export type SnowflakeNodeData = Static<typeof SnowflakeNodeDataSchema>

export const SnowflakeSourceSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the Snowflake data source.' }),
    ]),
    Data: Type.Intersect([
      SnowflakeNodeDataSchema,
      Type.Any({ description: 'Configuration for the Snowflake data source.' }),
    ]),
    OutputSchemas: Type.Optional(
      Type.Intersect([
        GlueSchemasSchema,
        Type.Any({ description: 'Specifies user-defined schemas for your output data.' }),
      ]),
    ),
  },
  { ref: 'SnowflakeSource', description: 'Specifies a Snowflake data source.' },
)

export type SnowflakeSource = Static<typeof SnowflakeSourceSchema>

export const SnowflakeTargetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the Snowflake target.' }),
    ]),
    Data: Type.Intersect([
      SnowflakeNodeDataSchema,
      Type.Any({ description: 'Specifies the data of the Snowflake target node.' }),
    ]),
    Inputs: Type.Optional(
      Type.Intersect([
        OneInputSchema,
        Type.Any({ description: 'The nodes that are inputs to the data target.' }),
      ]),
    ),
  },
  { ref: 'SnowflakeTarget', description: 'Specifies a Snowflake target.' },
)

export type SnowflakeTarget = Static<typeof SnowflakeTargetSchema>

export const CodeGenConfigurationNodeSchema = Type.Object(
  {
    AthenaConnectorSource: Type.Optional(
      Type.Intersect([
        AthenaConnectorSourceSchema,
        Type.Any({ description: 'Specifies a connector to an Amazon Athena data source.' }),
      ]),
    ),
    JDBCConnectorSource: Type.Optional(
      Type.Intersect([
        JDBCConnectorSourceSchema,
        Type.Any({ description: 'Specifies a connector to a JDBC data source.' }),
      ]),
    ),
    SparkConnectorSource: Type.Optional(
      Type.Intersect([
        SparkConnectorSourceSchema,
        Type.Any({ description: 'Specifies a connector to an Apache Spark data source.' }),
      ]),
    ),
    CatalogSource: Type.Optional(
      Type.Intersect([
        CatalogSourceSchema,
        Type.Any({ description: 'Specifies a data store in the Glue Data Catalog.' }),
      ]),
    ),
    RedshiftSource: Type.Optional(
      Type.Intersect([
        RedshiftSourceSchema,
        Type.Any({ description: 'Specifies an Amazon Redshift data store.' }),
      ]),
    ),
    S3CatalogSource: Type.Optional(
      Type.Intersect([
        S3CatalogSourceSchema,
        Type.Any({ description: 'Specifies an Amazon S3 data store in the Glue Data Catalog.' }),
      ]),
    ),
    S3CsvSource: Type.Optional(
      Type.Intersect([
        S3CsvSourceSchema,
        Type.Any({
          description: 'Specifies a command-separated value (CSV) data store stored in Amazon S3.',
        }),
      ]),
    ),
    S3JsonSource: Type.Optional(
      Type.Intersect([
        S3JsonSourceSchema,
        Type.Any({ description: 'Specifies a JSON data store stored in Amazon S3.' }),
      ]),
    ),
    S3ParquetSource: Type.Optional(
      Type.Intersect([
        S3ParquetSourceSchema,
        Type.Any({ description: 'Specifies an Apache Parquet data store stored in Amazon S3.' }),
      ]),
    ),
    RelationalCatalogSource: Type.Optional(
      Type.Intersect([
        RelationalCatalogSourceSchema,
        Type.Any({
          description: 'Specifies a relational catalog data store in the Glue Data Catalog.',
        }),
      ]),
    ),
    DynamoDBCatalogSource: Type.Optional(
      Type.Intersect([
        DynamoDBCatalogSourceSchema,
        Type.Any({
          description: 'Specifies a DynamoDBC Catalog data store in the Glue Data Catalog.',
        }),
      ]),
    ),
    JDBCConnectorTarget: Type.Optional(
      Type.Intersect([
        JDBCConnectorTargetSchema,
        Type.Any({
          description:
            'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
        }),
      ]),
    ),
    SparkConnectorTarget: Type.Optional(
      Type.Intersect([
        SparkConnectorTargetSchema,
        Type.Any({ description: 'Specifies a target that uses an Apache Spark connector.' }),
      ]),
    ),
    CatalogTarget: Type.Optional(
      Type.Intersect([
        BasicCatalogTargetSchema,
        Type.Any({ description: 'Specifies a target that uses a Glue Data Catalog table.' }),
      ]),
    ),
    RedshiftTarget: Type.Optional(
      Type.Intersect([
        RedshiftTargetSchema,
        Type.Any({ description: 'Specifies a target that uses Amazon Redshift.' }),
      ]),
    ),
    S3CatalogTarget: Type.Optional(
      Type.Intersect([
        S3CatalogTargetSchema,
        Type.Any({
          description:
            'Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.',
        }),
      ]),
    ),
    S3GlueParquetTarget: Type.Optional(
      Type.Intersect([
        S3GlueParquetTargetSchema,
        Type.Any({
          description:
            'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
        }),
      ]),
    ),
    S3DirectTarget: Type.Optional(
      Type.Intersect([
        S3DirectTargetSchema,
        Type.Any({ description: 'Specifies a data target that writes to Amazon S3.' }),
      ]),
    ),
    ApplyMapping: Type.Optional(
      Type.Intersect([
        ApplyMappingSchema,
        Type.Any({
          description:
            'Specifies a transform that maps data property keys in the data source to data property keys in the data target. You can rename keys, modify the data types for keys, and choose which keys to drop from the dataset.',
        }),
      ]),
    ),
    SelectFields: Type.Optional(
      Type.Intersect([
        SelectFieldsSchema,
        Type.Any({
          description:
            'Specifies a transform that chooses the data property keys that you want to keep.',
        }),
      ]),
    ),
    DropFields: Type.Optional(
      Type.Intersect([
        DropFieldsSchema,
        Type.Any({
          description:
            'Specifies a transform that chooses the data property keys that you want to drop.',
        }),
      ]),
    ),
    RenameField: Type.Optional(
      Type.Intersect([
        RenameFieldSchema,
        Type.Any({ description: 'Specifies a transform that renames a single data property key.' }),
      ]),
    ),
    Spigot: Type.Optional(
      Type.Intersect([
        SpigotSchema,
        Type.Any({
          description:
            'Specifies a transform that writes samples of the data to an Amazon S3 bucket.',
        }),
      ]),
    ),
    Join: Type.Optional(
      Type.Intersect([
        JoinSchema,
        Type.Any({
          description:
            'Specifies a transform that joins two datasets into one dataset using a comparison phrase on the specified data property keys. You can use inner, outer, left, right, left semi, and left anti joins.',
        }),
      ]),
    ),
    SplitFields: Type.Optional(
      Type.Intersect([
        SplitFieldsSchema,
        Type.Any({
          description:
            'Specifies a transform that splits data property keys into two <code>DynamicFrames</code>. The output is a collection of <code>DynamicFrames</code>: one with selected data property keys, and one with the remaining data property keys.',
        }),
      ]),
    ),
    SelectFromCollection: Type.Optional(
      Type.Intersect([
        SelectFromCollectionSchema,
        Type.Any({
          description:
            'Specifies a transform that chooses one <code>DynamicFrame</code> from a collection of <code>DynamicFrames</code>. The output is the selected <code>DynamicFrame</code> ',
        }),
      ]),
    ),
    FillMissingValues: Type.Optional(
      Type.Intersect([
        FillMissingValuesSchema,
        Type.Any({
          description:
            'Specifies a transform that locates records in the dataset that have missing values and adds a new field with a value determined by imputation. The input data set is used to train the machine learning model that determines what the missing value should be.',
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        FilterSchema,
        Type.Any({
          description:
            'Specifies a transform that splits a dataset into two, based on a filter condition.',
        }),
      ]),
    ),
    CustomCode: Type.Optional(
      Type.Intersect([
        CustomCodeSchema,
        Type.Any({
          description:
            'Specifies a transform that uses custom code you provide to perform the data transformation. The output is a collection of DynamicFrames.',
        }),
      ]),
    ),
    SparkSQL: Type.Optional(
      Type.Intersect([
        SparkSQLSchema,
        Type.Any({
          description:
            'Specifies a transform where you enter a SQL query using Spark SQL syntax to transform the data. The output is a single <code>DynamicFrame</code>.',
        }),
      ]),
    ),
    DirectKinesisSource: Type.Optional(
      Type.Intersect([
        DirectKinesisSourceSchema,
        Type.Any({ description: 'Specifies a direct Amazon Kinesis data source.' }),
      ]),
    ),
    DirectKafkaSource: Type.Optional(
      Type.Intersect([
        DirectKafkaSourceSchema,
        Type.Any({ description: 'Specifies an Apache Kafka data store.' }),
      ]),
    ),
    CatalogKinesisSource: Type.Optional(
      Type.Intersect([
        CatalogKinesisSourceSchema,
        Type.Any({ description: 'Specifies a Kinesis data source in the Glue Data Catalog.' }),
      ]),
    ),
    CatalogKafkaSource: Type.Optional(
      Type.Intersect([
        CatalogKafkaSourceSchema,
        Type.Any({ description: 'Specifies an Apache Kafka data store in the Data Catalog.' }),
      ]),
    ),
    DropNullFields: Type.Optional(
      Type.Intersect([
        DropNullFieldsSchema,
        Type.Any({
          description:
            'Specifies a transform that removes columns from the dataset if all values in the column are \'null\'. By default, Glue Studio will recognize null objects, but some values such as empty strings, strings that are "null", -1 integers or other placeholders such as zeros, are not automatically recognized as nulls.',
        }),
      ]),
    ),
    Merge: Type.Optional(
      Type.Intersect([
        MergeSchema,
        Type.Any({
          description:
            'Specifies a transform that merges a <code>DynamicFrame</code> with a staging <code>DynamicFrame</code> based on the specified primary keys to identify records. Duplicate records (records with the same primary keys) are not de-duplicated. ',
        }),
      ]),
    ),
    Union: Type.Optional(
      Type.Intersect([
        UnionSchema,
        Type.Any({
          description:
            'Specifies a transform that combines the rows from two or more datasets into a single result.',
        }),
      ]),
    ),
    PIIDetection: Type.Optional(
      Type.Intersect([
        PIIDetectionSchema,
        Type.Any({
          description: 'Specifies a transform that identifies, removes or masks PII data.',
        }),
      ]),
    ),
    Aggregate: Type.Optional(
      Type.Intersect([
        AggregateSchema,
        Type.Any({
          description:
            'Specifies a transform that groups rows by chosen fields and computes the aggregated value by specified function.',
        }),
      ]),
    ),
    DropDuplicates: Type.Optional(
      Type.Intersect([
        DropDuplicatesSchema,
        Type.Any({
          description: 'Specifies a transform that removes rows of repeating data from a data set.',
        }),
      ]),
    ),
    GovernedCatalogTarget: Type.Optional(
      Type.Intersect([
        GovernedCatalogTargetSchema,
        Type.Any({ description: 'Specifies a data target that writes to a goverened catalog.' }),
      ]),
    ),
    GovernedCatalogSource: Type.Optional(
      Type.Intersect([
        GovernedCatalogSourceSchema,
        Type.Any({ description: 'Specifies a data source in a goverened Data Catalog.' }),
      ]),
    ),
    MicrosoftSQLServerCatalogSource: Type.Optional(
      Type.Intersect([
        MicrosoftSQLServerCatalogSourceSchema,
        Type.Any({
          description: 'Specifies a Microsoft SQL server data source in the Glue Data Catalog.',
        }),
      ]),
    ),
    MySQLCatalogSource: Type.Optional(
      Type.Intersect([
        MySQLCatalogSourceSchema,
        Type.Any({ description: 'Specifies a MySQL data source in the Glue Data Catalog.' }),
      ]),
    ),
    OracleSQLCatalogSource: Type.Optional(
      Type.Intersect([
        OracleSQLCatalogSourceSchema,
        Type.Any({ description: 'Specifies an Oracle data source in the Glue Data Catalog.' }),
      ]),
    ),
    PostgreSQLCatalogSource: Type.Optional(
      Type.Intersect([
        PostgreSQLCatalogSourceSchema,
        Type.Any({ description: 'Specifies a PostgresSQL data source in the Glue Data Catalog.' }),
      ]),
    ),
    MicrosoftSQLServerCatalogTarget: Type.Optional(
      Type.Intersect([
        MicrosoftSQLServerCatalogTargetSchema,
        Type.Any({ description: 'Specifies a target that uses Microsoft SQL.' }),
      ]),
    ),
    MySQLCatalogTarget: Type.Optional(
      Type.Intersect([
        MySQLCatalogTargetSchema,
        Type.Any({ description: 'Specifies a target that uses MySQL.' }),
      ]),
    ),
    OracleSQLCatalogTarget: Type.Optional(
      Type.Intersect([
        OracleSQLCatalogTargetSchema,
        Type.Any({ description: 'Specifies a target that uses Oracle SQL.' }),
      ]),
    ),
    PostgreSQLCatalogTarget: Type.Optional(
      Type.Intersect([
        PostgreSQLCatalogTargetSchema,
        Type.Any({ description: 'Specifies a target that uses Postgres SQL.' }),
      ]),
    ),
    DynamicTransform: Type.Optional(
      Type.Intersect([
        DynamicTransformSchema,
        Type.Any({ description: 'Specifies a custom visual transform created by a user.' }),
      ]),
    ),
    EvaluateDataQuality: Type.Optional(
      Type.Intersect([
        EvaluateDataQualitySchema,
        Type.Any({ description: 'Specifies your data quality evaluation criteria.' }),
      ]),
    ),
    S3CatalogHudiSource: Type.Optional(
      Type.Intersect([
        S3CatalogHudiSourceSchema,
        Type.Any({
          description:
            'Specifies a Hudi data source that is registered in the Glue Data Catalog. The data source must be stored in Amazon S3.',
        }),
      ]),
    ),
    CatalogHudiSource: Type.Optional(
      Type.Intersect([
        CatalogHudiSourceSchema,
        Type.Any({
          description: 'Specifies a Hudi data source that is registered in the Glue Data Catalog.',
        }),
      ]),
    ),
    S3HudiSource: Type.Optional(
      Type.Intersect([
        S3HudiSourceSchema,
        Type.Any({ description: 'Specifies a Hudi data source stored in Amazon S3.' }),
      ]),
    ),
    S3HudiCatalogTarget: Type.Optional(
      Type.Intersect([
        S3HudiCatalogTargetSchema,
        Type.Any({
          description:
            'Specifies a target that writes to a Hudi data source in the Glue Data Catalog.',
        }),
      ]),
    ),
    S3HudiDirectTarget: Type.Optional(
      Type.Intersect([
        S3HudiDirectTargetSchema,
        Type.Any({
          description: 'Specifies a target that writes to a Hudi data source in Amazon S3.',
        }),
      ]),
    ),
    DirectJDBCSource: Type.Optional(DirectJDBCSourceSchema),
    S3CatalogDeltaSource: Type.Optional(
      Type.Intersect([
        S3CatalogDeltaSourceSchema,
        Type.Any({
          description:
            'Specifies a Delta Lake data source that is registered in the Glue Data Catalog. The data source must be stored in Amazon S3.',
        }),
      ]),
    ),
    CatalogDeltaSource: Type.Optional(
      Type.Intersect([
        CatalogDeltaSourceSchema,
        Type.Any({
          description:
            'Specifies a Delta Lake data source that is registered in the Glue Data Catalog.',
        }),
      ]),
    ),
    S3DeltaSource: Type.Optional(
      Type.Intersect([
        S3DeltaSourceSchema,
        Type.Any({ description: 'Specifies a Delta Lake data source stored in Amazon S3.' }),
      ]),
    ),
    S3DeltaCatalogTarget: Type.Optional(
      Type.Intersect([
        S3DeltaCatalogTargetSchema,
        Type.Any({
          description:
            'Specifies a target that writes to a Delta Lake data source in the Glue Data Catalog.',
        }),
      ]),
    ),
    S3DeltaDirectTarget: Type.Optional(
      Type.Intersect([
        S3DeltaDirectTargetSchema,
        Type.Any({
          description: 'Specifies a target that writes to a Delta Lake data source in Amazon S3.',
        }),
      ]),
    ),
    AmazonRedshiftSource: Type.Optional(
      Type.Intersect([
        AmazonRedshiftSourceSchema,
        Type.Any({
          description: 'Specifies a target that writes to a data source in Amazon Redshift.',
        }),
      ]),
    ),
    AmazonRedshiftTarget: Type.Optional(
      Type.Intersect([
        AmazonRedshiftTargetSchema,
        Type.Any({
          description: 'Specifies a target that writes to a data target in Amazon Redshift.',
        }),
      ]),
    ),
    EvaluateDataQualityMultiFrame: Type.Optional(
      Type.Intersect([
        EvaluateDataQualityMultiFrameSchema,
        Type.Any({
          description:
            'Specifies your data quality evaluation criteria. Allows multiple input data and returns a collection of Dynamic Frames.',
        }),
      ]),
    ),
    Recipe: Type.Optional(
      Type.Intersect([
        RecipeSchema,
        Type.Any({ description: 'Specifies a Glue DataBrew recipe node.' }),
      ]),
    ),
    SnowflakeSource: Type.Optional(
      Type.Intersect([
        SnowflakeSourceSchema,
        Type.Any({ description: 'Specifies a Snowflake data source.' }),
      ]),
    ),
    SnowflakeTarget: Type.Optional(
      Type.Intersect([
        SnowflakeTargetSchema,
        Type.Any({ description: 'Specifies a target that writes to a Snowflake data source.' }),
      ]),
    ),
  },
  {
    ref: 'CodeGenConfigurationNode',
    description:
      ' <code>CodeGenConfigurationNode</code> enumerates all valid Node types. One and only one of its member variables can be populated.',
  },
)

export type CodeGenConfigurationNode = Static<typeof CodeGenConfigurationNodeSchema>

export const CodeGenConfigurationNodesSchema = Type.Record(
  Type.String(),
  CodeGenConfigurationNodeSchema,
  { ref: 'CodeGenConfigurationNodes' },
)

export type CodeGenConfigurationNodes = Static<typeof CodeGenConfigurationNodesSchema>

export const ExecutionClassSchema = Type.Union([Type.Literal('FLEX'), Type.Literal('STANDARD')], {
  ref: 'ExecutionClass',
})

export type ExecutionClass = Static<typeof ExecutionClassSchema>

export const SourceControlProviderSchema = Type.Union(
  [Type.Literal('GITHUB'), Type.Literal('AWS_CODE_COMMIT')],
  { ref: 'SourceControlProvider' },
)

export type SourceControlProvider = Static<typeof SourceControlProviderSchema>

export const SourceControlAuthStrategySchema = Type.Union(
  [Type.Literal('PERSONAL_ACCESS_TOKEN'), Type.Literal('AWS_SECRETS_MANAGER')],
  { ref: 'SourceControlAuthStrategy' },
)

export type SourceControlAuthStrategy = Static<typeof SourceControlAuthStrategySchema>

export const SourceControlDetailsSchema = Type.Object(
  {
    Provider: Type.Optional(
      Type.Intersect([
        SourceControlProviderSchema,
        Type.Any({ description: 'The provider for the remote repository.' }),
      ]),
    ),
    Repository: Type.Optional(
      Type.Intersect([
        Generic512CharStringSchema,
        Type.Any({
          description: 'The name of the remote repository that contains the job artifacts.',
        }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        Generic512CharStringSchema,
        Type.Any({
          description: 'The owner of the remote repository that contains the job artifacts.',
        }),
      ]),
    ),
    Branch: Type.Optional(
      Type.Intersect([
        Generic512CharStringSchema,
        Type.Any({ description: 'An optional branch in the remote repository.' }),
      ]),
    ),
    Folder: Type.Optional(
      Type.Intersect([
        Generic512CharStringSchema,
        Type.Any({ description: 'An optional folder in the remote repository.' }),
      ]),
    ),
    LastCommitId: Type.Optional(
      Type.Intersect([
        Generic512CharStringSchema,
        Type.Any({ description: 'The last commit ID for a commit in the remote repository.' }),
      ]),
    ),
    AuthStrategy: Type.Optional(
      Type.Intersect([
        SourceControlAuthStrategySchema,
        Type.Any({
          description:
            'The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.',
        }),
      ]),
    ),
    AuthToken: Type.Optional(
      Type.Intersect([
        Generic512CharStringSchema,
        Type.Any({ description: 'The value of an authorization token.' }),
      ]),
    ),
  },
  {
    ref: 'SourceControlDetails',
    description:
      'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
  },
)

export type SourceControlDetails = Static<typeof SourceControlDetailsSchema>

export const JobSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name you assign to this job definition.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the job.' }),
      ]),
    ),
    LogUri: Type.Optional(
      Type.Intersect([
        UriStringSchema,
        Type.Any({ description: 'This field is reserved for future use.' }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleStringSchema,
        Type.Any({
          description:
            'The name or Amazon Resource Name (ARN) of the IAM role associated with this job.',
        }),
      ]),
    ),
    CreatedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The time and date that this job definition was created.' }),
      ]),
    ),
    LastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The last point in time when this job definition was modified.' }),
      ]),
    ),
    ExecutionProperty: Type.Optional(
      Type.Intersect([
        ExecutionPropertySchema,
        Type.Any({
          description:
            'An <code>ExecutionProperty</code> specifying the maximum number of concurrent runs allowed for this job.',
        }),
      ]),
    ),
    Command: Type.Optional(
      Type.Intersect([
        JobCommandSchema,
        Type.Any({ description: 'The <code>JobCommand</code> that runs this job.' }),
      ]),
    ),
    DefaultArguments: Type.Optional(
      Type.Intersect([
        GenericMapSchema,
        Type.Any({
          description:
            '<p>The default arguments for every run of this job, specified as name-value pairs.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
        }),
      ]),
    ),
    NonOverridableArguments: Type.Optional(
      Type.Intersect([
        GenericMapSchema,
        Type.Any({
          description:
            'Arguments for this job that are not overridden when providing job arguments in a job run, specified as name-value pairs.',
        }),
      ]),
    ),
    Connections: Type.Optional(
      Type.Intersect([
        ConnectionsListSchema,
        Type.Any({ description: 'The connections used for this job.' }),
      ]),
    ),
    MaxRetries: Type.Optional(
      Type.Intersect([
        MaxRetriesSchema,
        Type.Any({
          description: 'The maximum number of times to retry this job after a JobRun fails.',
        }),
      ]),
    ),
    AllocatedCapacity: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) allocated to runs of this job. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p> <p/>This property is deprecated, use MaxCapacity instead.',
          deprecated: true,
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The job timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0 or later jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
        }),
      ]),
    ),
    WorkerType: Type.Optional(
      Type.Intersect([
        WorkerTypeSchema,
        Type.Any({
          description:
            '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
        }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
        }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used with this job.',
        }),
      ]),
    ),
    NotificationProperty: Type.Optional(
      Type.Intersect([
        NotificationPropertySchema,
        Type.Any({ description: 'Specifies configuration properties of a job notification.' }),
      ]),
    ),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
        }),
      ]),
    ),
    CodeGenConfigurationNodes: Type.Optional(
      Type.Intersect([
        CodeGenConfigurationNodesSchema,
        Type.Any({
          description:
            'The representation of a directed acyclic graph on which both the Glue Studio visual component and Glue Studio code generation is based.',
        }),
      ]),
    ),
    ExecutionClass: Type.Optional(
      Type.Intersect([
        ExecutionClassSchema,
        Type.Any({
          description:
            '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
        }),
      ]),
    ),
    SourceControlDetails: Type.Optional(
      Type.Intersect([
        SourceControlDetailsSchema,
        Type.Any({
          description:
            'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
        }),
      ]),
    ),
  },
  { ref: 'Job', description: 'Specifies a job definition.' },
)

export type Job = Static<typeof JobSchema>

export const JobListSchema = Type.Array(JobSchema, { ref: 'JobList' })

export type JobList = Static<typeof JobListSchema>

export const JobNameListSchema = Type.Array(NameStringSchema, { ref: 'JobNameList' })

export type JobNameList = Static<typeof JobNameListSchema>

export const BatchGetJobsResponseSchema = Type.Object(
  {
    Jobs: Type.Optional(
      Type.Intersect([JobListSchema, Type.Any({ description: 'A list of job definitions.' })]),
    ),
    JobsNotFound: Type.Optional(
      Type.Intersect([
        JobNameListSchema,
        Type.Any({ description: 'A list of names of jobs not found.' }),
      ]),
    ),
  },
  { ref: 'BatchGetJobsResponse' },
)

export type BatchGetJobsResponse = Static<typeof BatchGetJobsResponseSchema>

export const BatchGetJobsRequestSchema = Type.Object(
  {
    JobNames: Type.Intersect([
      JobNameListSchema,
      Type.Any({
        description:
          'A list of job names, which might be the names returned from the <code>ListJobs</code> operation.',
      }),
    ]),
  },
  { ref: 'BatchGetJobsRequest' },
)

export type BatchGetJobsRequest = Static<typeof BatchGetJobsRequestSchema>

export const PartitionSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        ValueStringListSchema,
        Type.Any({ description: 'The values of the partition.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The name of the catalog database in which to create the partition.',
        }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The name of the database table in which to create the partition.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the partition was created.' }),
      ]),
    ),
    LastAccessTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time at which the partition was accessed.' }),
      ]),
    ),
    StorageDescriptor: Type.Optional(
      Type.Intersect([
        StorageDescriptorSchema,
        Type.Any({
          description:
            'Provides information about the physical location where the partition is stored.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({ description: 'These key-value pairs define partition parameters.' }),
      ]),
    ),
    LastAnalyzedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The last time at which column statistics were computed for this partition.',
        }),
      ]),
    ),
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({ description: 'The ID of the Data Catalog in which the partition resides.' }),
      ]),
    ),
  },
  { ref: 'Partition', description: 'Represents a slice of table data.' },
)

export type Partition = Static<typeof PartitionSchema>

export const PartitionListSchema = Type.Array(PartitionSchema, { ref: 'PartitionList' })

export type PartitionList = Static<typeof PartitionListSchema>

export const BatchGetPartitionValueListSchema = Type.Array(PartitionValueListSchema, {
  ref: 'BatchGetPartitionValueList',
  minItems: 0,
  maxItems: 1000,
})

export type BatchGetPartitionValueList = Static<typeof BatchGetPartitionValueListSchema>

export const BatchGetPartitionResponseSchema = Type.Object(
  {
    Partitions: Type.Optional(
      Type.Intersect([
        PartitionListSchema,
        Type.Any({ description: 'A list of the requested partitions.' }),
      ]),
    ),
    UnprocessedKeys: Type.Optional(
      Type.Intersect([
        BatchGetPartitionValueListSchema,
        Type.Any({
          description:
            'A list of the partition values in the request for which partitions were not returned.',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetPartitionResponse' },
)

export type BatchGetPartitionResponse = Static<typeof BatchGetPartitionResponseSchema>

export const BatchGetPartitionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the catalog database where the partitions reside.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: "The name of the partitions' table." }),
    ]),
    PartitionsToGet: Type.Intersect([
      BatchGetPartitionValueListSchema,
      Type.Any({
        description: 'A list of partition values identifying the partitions to retrieve.',
      }),
    ]),
  },
  { ref: 'BatchGetPartitionRequest' },
)

export type BatchGetPartitionRequest = Static<typeof BatchGetPartitionRequestSchema>

export const InvalidStateExceptionSchema = Type.Any({ ref: 'InvalidStateException' })

export type InvalidStateException = Static<typeof InvalidStateExceptionSchema>

export const FederationSourceExceptionSchema = Type.Any({ ref: 'FederationSourceException' })

export type FederationSourceException = Static<typeof FederationSourceExceptionSchema>

export const FederationSourceRetryableExceptionSchema = Type.Any({
  ref: 'FederationSourceRetryableException',
})

export type FederationSourceRetryableException = Static<
  typeof FederationSourceRetryableExceptionSchema
>

export const IdStringSchema = Type.String({ ref: 'IdString', minLength: 1, maxLength: 255 })

export type IdString = Static<typeof IdStringSchema>

export const TriggerTypeSchema = Type.Union(
  [
    Type.Literal('SCHEDULED'),
    Type.Literal('CONDITIONAL'),
    Type.Literal('ON_DEMAND'),
    Type.Literal('EVENT'),
  ],
  { ref: 'TriggerType' },
)

export type TriggerType = Static<typeof TriggerTypeSchema>

export const TriggerStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATED'),
    Type.Literal('ACTIVATING'),
    Type.Literal('ACTIVATED'),
    Type.Literal('DEACTIVATING'),
    Type.Literal('DEACTIVATED'),
    Type.Literal('DELETING'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'TriggerState' },
)

export type TriggerState = Static<typeof TriggerStateSchema>

export const ActionSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of a job to be run.' })]),
    ),
    Arguments: Type.Optional(
      Type.Intersect([
        GenericMapSchema,
        Type.Any({
          description:
            '<p>The job arguments used when this trigger fires. For this job run, they replace the default arguments set in the job definition itself.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the key-value pairs that Glue consumes to set up your job, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p>',
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The <code>JobRun</code> timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours). This overrides the timeout value set in the parent job.',
        }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used with this action.',
        }),
      ]),
    ),
    NotificationProperty: Type.Optional(
      Type.Intersect([
        NotificationPropertySchema,
        Type.Any({ description: 'Specifies configuration properties of a job run notification.' }),
      ]),
    ),
    CrawlerName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the crawler to be used with this action.' }),
      ]),
    ),
  },
  { ref: 'Action', description: 'Defines an action to be initiated by a trigger.' },
)

export type Action = Static<typeof ActionSchema>

export const ActionListSchema = Type.Array(ActionSchema, { ref: 'ActionList' })

export type ActionList = Static<typeof ActionListSchema>

export const LogicalSchema = Type.Union([Type.Literal('AND'), Type.Literal('ANY')], {
  ref: 'Logical',
})

export type Logical = Static<typeof LogicalSchema>

export const LogicalOperatorSchema = Type.Literal('EQUALS', { ref: 'LogicalOperator' })

export type LogicalOperator = Static<typeof LogicalOperatorSchema>

export const JobRunStateSchema = Type.Union(
  [
    Type.Literal('STARTING'),
    Type.Literal('RUNNING'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('TIMEOUT'),
    Type.Literal('ERROR'),
    Type.Literal('WAITING'),
  ],
  { ref: 'JobRunState' },
)

export type JobRunState = Static<typeof JobRunStateSchema>

export const CrawlStateSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('CANCELLING'),
    Type.Literal('CANCELLED'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('ERROR'),
  ],
  { ref: 'CrawlState' },
)

export type CrawlState = Static<typeof CrawlStateSchema>

export const ConditionSchema = Type.Object(
  {
    LogicalOperator: Type.Optional(
      Type.Intersect([LogicalOperatorSchema, Type.Any({ description: 'A logical operator.' })]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the job whose <code>JobRuns</code> this condition applies to, and on which this trigger waits.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        JobRunStateSchema,
        Type.Any({
          description:
            'The condition state. Currently, the only job states that a trigger can listen for are <code>SUCCEEDED</code>, <code>STOPPED</code>, <code>FAILED</code>, and <code>TIMEOUT</code>. The only crawler states that a trigger can listen for are <code>SUCCEEDED</code>, <code>FAILED</code>, and <code>CANCELLED</code>.',
        }),
      ]),
    ),
    CrawlerName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the crawler to which this condition applies.' }),
      ]),
    ),
    CrawlState: Type.Optional(
      Type.Intersect([
        CrawlStateSchema,
        Type.Any({ description: 'The state of the crawler to which this condition applies.' }),
      ]),
    ),
  },
  { ref: 'Condition', description: 'Defines a condition under which a trigger fires.' },
)

export type Condition = Static<typeof ConditionSchema>

export const ConditionListSchema = Type.Array(ConditionSchema, { ref: 'ConditionList' })

export type ConditionList = Static<typeof ConditionListSchema>

export const PredicateSchema = Type.Object(
  {
    Logical: Type.Optional(
      Type.Intersect([
        LogicalSchema,
        Type.Any({
          description:
            'An optional field if only one condition is listed. If multiple conditions are listed, then this field is required.',
        }),
      ]),
    ),
    Conditions: Type.Optional(
      Type.Intersect([
        ConditionListSchema,
        Type.Any({
          description: 'A list of the conditions that determine when the trigger will fire.',
        }),
      ]),
    ),
  },
  {
    ref: 'Predicate',
    description: 'Defines the predicate of the trigger, which determines when it fires.',
  },
)

export type Predicate = Static<typeof PredicateSchema>

export const BatchSizeSchema = Type.Integer({ ref: 'BatchSize', minimum: 1, maximum: 100 })

export type BatchSize = Static<typeof BatchSizeSchema>

export const BatchWindowSchema = Type.Integer({ ref: 'BatchWindow', minimum: 1, maximum: 900 })

export type BatchWindow = Static<typeof BatchWindowSchema>

export const EventBatchingConditionSchema = Type.Object(
  {
    BatchSize: Type.Intersect([
      BatchSizeSchema,
      Type.Any({
        description:
          'Number of events that must be received from Amazon EventBridge before EventBridge event trigger fires.',
      }),
    ]),
    BatchWindow: Type.Optional(
      Type.Intersect([
        BatchWindowSchema,
        Type.Any({
          description:
            'Window of time in seconds after which EventBridge event trigger fires. Window starts when first event is received.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventBatchingCondition',
    description:
      'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
  },
)

export type EventBatchingCondition = Static<typeof EventBatchingConditionSchema>

export const TriggerSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the trigger.' })]),
    ),
    WorkflowName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the workflow associated with the trigger.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([IdStringSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        TriggerTypeSchema,
        Type.Any({ description: 'The type of trigger that this is.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        TriggerStateSchema,
        Type.Any({ description: 'The current state of the trigger.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of this trigger.' }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
        }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        ActionListSchema,
        Type.Any({ description: 'The actions initiated by this trigger.' }),
      ]),
    ),
    Predicate: Type.Optional(
      Type.Intersect([
        PredicateSchema,
        Type.Any({
          description: 'The predicate of this trigger, which defines when it will fire.',
        }),
      ]),
    ),
    EventBatchingCondition: Type.Optional(
      Type.Intersect([
        EventBatchingConditionSchema,
        Type.Any({
          description:
            'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
        }),
      ]),
    ),
  },
  { ref: 'Trigger', description: 'Information about a specific trigger.' },
)

export type Trigger = Static<typeof TriggerSchema>

export const TriggerListSchema = Type.Array(TriggerSchema, { ref: 'TriggerList' })

export type TriggerList = Static<typeof TriggerListSchema>

export const TriggerNameListSchema = Type.Array(NameStringSchema, { ref: 'TriggerNameList' })

export type TriggerNameList = Static<typeof TriggerNameListSchema>

export const BatchGetTriggersResponseSchema = Type.Object(
  {
    Triggers: Type.Optional(
      Type.Intersect([
        TriggerListSchema,
        Type.Any({ description: 'A list of trigger definitions.' }),
      ]),
    ),
    TriggersNotFound: Type.Optional(
      Type.Intersect([
        TriggerNameListSchema,
        Type.Any({ description: 'A list of names of triggers not found.' }),
      ]),
    ),
  },
  { ref: 'BatchGetTriggersResponse' },
)

export type BatchGetTriggersResponse = Static<typeof BatchGetTriggersResponseSchema>

export const BatchGetTriggersRequestSchema = Type.Object(
  {
    TriggerNames: Type.Intersect([
      TriggerNameListSchema,
      Type.Any({
        description:
          'A list of trigger names, which may be the names returned from the <code>ListTriggers</code> operation.',
      }),
    ]),
  },
  { ref: 'BatchGetTriggersRequest' },
)

export type BatchGetTriggersRequest = Static<typeof BatchGetTriggersRequestSchema>

export const WorkflowRunPropertiesSchema = Type.Record(Type.String(), GenericStringSchema, {
  ref: 'WorkflowRunProperties',
})

export type WorkflowRunProperties = Static<typeof WorkflowRunPropertiesSchema>

export const WorkflowRunStatusSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
    Type.Literal('ERROR'),
  ],
  { ref: 'WorkflowRunStatus' },
)

export type WorkflowRunStatus = Static<typeof WorkflowRunStatusSchema>

export const WorkflowRunStatisticsSchema = Type.Object(
  {
    TotalActions: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({ description: 'Total number of Actions in the workflow run.' }),
      ]),
    ),
    TimeoutActions: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({ description: 'Total number of Actions that timed out.' }),
      ]),
    ),
    FailedActions: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({ description: 'Total number of Actions that have failed.' }),
      ]),
    ),
    StoppedActions: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({ description: 'Total number of Actions that have stopped.' }),
      ]),
    ),
    SucceededActions: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({ description: 'Total number of Actions that have succeeded.' }),
      ]),
    ),
    RunningActions: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({ description: 'Total number Actions in running state.' }),
      ]),
    ),
    ErroredActions: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({
          description: 'Indicates the count of job runs in the ERROR state in the workflow run.',
        }),
      ]),
    ),
    WaitingActions: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({
          description: 'Indicates the count of job runs in WAITING state in the workflow run.',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkflowRunStatistics',
    description: 'Workflow run statistics provides statistics about the workflow run.',
  },
)

export type WorkflowRunStatistics = Static<typeof WorkflowRunStatisticsSchema>

export const NodeTypeSchema = Type.Union(
  [Type.Literal('CRAWLER'), Type.Literal('JOB'), Type.Literal('TRIGGER')],
  { ref: 'NodeType' },
)

export type NodeType = Static<typeof NodeTypeSchema>

export const TriggerNodeDetailsSchema = Type.Object(
  {
    Trigger: Type.Optional(
      Type.Intersect([
        TriggerSchema,
        Type.Any({
          description: 'The information of the trigger represented by the trigger node.',
        }),
      ]),
    ),
  },
  {
    ref: 'TriggerNodeDetails',
    description: 'The details of a Trigger node present in the workflow.',
  },
)

export type TriggerNodeDetails = Static<typeof TriggerNodeDetailsSchema>

export const AttemptCountSchema = Type.Integer({ ref: 'AttemptCount' })

export type AttemptCount = Static<typeof AttemptCountSchema>

export const PredecessorSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The name of the job definition used by the predecessor job run.',
        }),
      ]),
    ),
    RunId: Type.Optional(
      Type.Intersect([
        IdStringSchema,
        Type.Any({ description: 'The job-run ID of the predecessor job run.' }),
      ]),
    ),
  },
  {
    ref: 'Predecessor',
    description:
      'A job run that was used in the predicate of a conditional trigger that triggered this job run.',
  },
)

export type Predecessor = Static<typeof PredecessorSchema>

export const PredecessorListSchema = Type.Array(PredecessorSchema, { ref: 'PredecessorList' })

export type PredecessorList = Static<typeof PredecessorListSchema>

export const ExecutionTimeSchema = Type.Integer({ ref: 'ExecutionTime' })

export type ExecutionTime = Static<typeof ExecutionTimeSchema>

export const JobRunSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([IdStringSchema, Type.Any({ description: 'The ID of this job run.' })]),
    ),
    Attempt: Type.Optional(
      Type.Intersect([
        AttemptCountSchema,
        Type.Any({ description: 'The number of the attempt to run this job.' }),
      ]),
    ),
    PreviousRunId: Type.Optional(
      Type.Intersect([
        IdStringSchema,
        Type.Any({
          description:
            'The ID of the previous run of this job. For example, the <code>JobRunId</code> specified in the <code>StartJobRun</code> action.',
        }),
      ]),
    ),
    TriggerName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the trigger that started this job run.' }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the job definition being used in this run.' }),
      ]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The date and time at which this job run was started.' }),
      ]),
    ),
    LastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The last time that this job run was modified.' }),
      ]),
    ),
    CompletedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The date and time that this job run completed.' }),
      ]),
    ),
    JobRunState: Type.Optional(
      Type.Intersect([
        JobRunStateSchema,
        Type.Any({
          description:
            'The current state of the job run. For more information about the statuses of jobs that have terminated abnormally, see <a href="https://docs.aws.amazon.com/glue/latest/dg/job-run-statuses.html">Glue Job Run Statuses</a>.',
        }),
      ]),
    ),
    Arguments: Type.Optional(
      Type.Intersect([
        GenericMapSchema,
        Type.Any({
          description:
            '<p>The job arguments associated with this run. For this job run, they replace the default arguments set in the job definition itself.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorStringSchema,
        Type.Any({ description: 'An error message associated with this job run.' }),
      ]),
    ),
    PredecessorRuns: Type.Optional(
      Type.Intersect([
        PredecessorListSchema,
        Type.Any({ description: 'A list of predecessors to this job run.' }),
      ]),
    ),
    AllocatedCapacity: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) allocated to this JobRun. From 2 to 100 DPUs can be allocated; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
          deprecated: true,
        }),
      ]),
    ),
    ExecutionTime: Type.Optional(
      Type.Intersect([
        ExecutionTimeSchema,
        Type.Any({
          description: 'The amount of time (in seconds) that the job run consumed resources.',
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            '<p>The <code>JobRun</code> timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. This value overrides the timeout value set in the parent job.</p> <p>Streaming jobs do not have a timeout. The default for non-streaming jobs is 2,880 minutes (48 hours).</p>',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
        }),
      ]),
    ),
    WorkerType: Type.Optional(
      Type.Intersect([
        WorkerTypeSchema,
        Type.Any({
          description:
            '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
        }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
        }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used with this job run.',
        }),
      ]),
    ),
    LogGroupName: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The name of the log group for secure logging that can be server-side encrypted in Amazon CloudWatch using KMS. This name can be <code>/aws-glue/jobs/</code>, in which case the default encryption is <code>NONE</code>. If you add a role name and <code>SecurityConfiguration</code> name (in other words, <code>/aws-glue/jobs-yourRoleName-yourSecurityConfigurationName/</code>), then that security configuration is used to encrypt the log group.',
        }),
      ]),
    ),
    NotificationProperty: Type.Optional(
      Type.Intersect([
        NotificationPropertySchema,
        Type.Any({ description: 'Specifies configuration properties of a job run notification.' }),
      ]),
    ),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
        }),
      ]),
    ),
    DPUSeconds: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'This field populates only for Auto Scaling job runs, and represents the total time each executor ran during the lifecycle of a job run in seconds, multiplied by a DPU factor (1 for <code>G.1X</code>, 2 for <code>G.2X</code>, or 0.25 for <code>G.025X</code> workers). This value may be different than the <code>executionEngineRuntime</code> * <code>MaxCapacity</code> as in the case of Auto Scaling jobs, as the number of executors running at a given time may be less than the <code>MaxCapacity</code>. Therefore, it is possible that the value of <code>DPUSeconds</code> is less than <code>executionEngineRuntime</code> * <code>MaxCapacity</code>.',
        }),
      ]),
    ),
    ExecutionClass: Type.Optional(
      Type.Intersect([
        ExecutionClassSchema,
        Type.Any({
          description:
            '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
        }),
      ]),
    ),
  },
  { ref: 'JobRun', description: 'Contains information about a job run.' },
)

export type JobRun = Static<typeof JobRunSchema>

export const JobRunListSchema = Type.Array(JobRunSchema, { ref: 'JobRunList' })

export type JobRunList = Static<typeof JobRunListSchema>

export const JobNodeDetailsSchema = Type.Object(
  {
    JobRuns: Type.Optional(
      Type.Intersect([
        JobRunListSchema,
        Type.Any({ description: 'The information for the job runs represented by the job node.' }),
      ]),
    ),
  },
  { ref: 'JobNodeDetails', description: 'The details of a Job node present in the workflow.' },
)

export type JobNodeDetails = Static<typeof JobNodeDetailsSchema>

export const CrawlSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([CrawlStateSchema, Type.Any({ description: 'The state of the crawler.' })]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The date and time on which the crawl started.' }),
      ]),
    ),
    CompletedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The date and time on which the crawl completed.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The error message associated with the crawl.' }),
      ]),
    ),
    LogGroup: Type.Optional(
      Type.Intersect([
        LogGroupSchema,
        Type.Any({ description: 'The log group associated with the crawl.' }),
      ]),
    ),
    LogStream: Type.Optional(
      Type.Intersect([
        LogStreamSchema,
        Type.Any({ description: 'The log stream associated with the crawl.' }),
      ]),
    ),
  },
  { ref: 'Crawl', description: 'The details of a crawl in the workflow.' },
)

export type Crawl = Static<typeof CrawlSchema>

export const CrawlListSchema = Type.Array(CrawlSchema, { ref: 'CrawlList' })

export type CrawlList = Static<typeof CrawlListSchema>

export const CrawlerNodeDetailsSchema = Type.Object(
  {
    Crawls: Type.Optional(
      Type.Intersect([
        CrawlListSchema,
        Type.Any({ description: 'A list of crawls represented by the crawl node.' }),
      ]),
    ),
  },
  {
    ref: 'CrawlerNodeDetails',
    description: 'The details of a Crawler node present in the workflow.',
  },
)

export type CrawlerNodeDetails = Static<typeof CrawlerNodeDetailsSchema>

export const NodeSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        NodeTypeSchema,
        Type.Any({ description: 'The type of Glue component represented by the node.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the Glue component represented by the node.' }),
      ]),
    ),
    UniqueId: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The unique Id assigned to the node within the workflow.' }),
      ]),
    ),
    TriggerDetails: Type.Optional(
      Type.Intersect([
        TriggerNodeDetailsSchema,
        Type.Any({ description: 'Details of the Trigger when the node represents a Trigger.' }),
      ]),
    ),
    JobDetails: Type.Optional(
      Type.Intersect([
        JobNodeDetailsSchema,
        Type.Any({ description: 'Details of the Job when the node represents a Job.' }),
      ]),
    ),
    CrawlerDetails: Type.Optional(
      Type.Intersect([
        CrawlerNodeDetailsSchema,
        Type.Any({ description: 'Details of the crawler when the node represents a crawler.' }),
      ]),
    ),
  },
  {
    ref: 'Node',
    description:
      'A node represents an Glue component (trigger, crawler, or job) on a workflow graph.',
  },
)

export type Node = Static<typeof NodeSchema>

export const NodeListSchema = Type.Array(NodeSchema, { ref: 'NodeList' })

export type NodeList = Static<typeof NodeListSchema>

export const EdgeSchema = Type.Object(
  {
    SourceId: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The unique of the node within the workflow where the edge starts.',
        }),
      ]),
    ),
    DestinationId: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The unique of the node within the workflow where the edge ends.',
        }),
      ]),
    ),
  },
  {
    ref: 'Edge',
    description:
      'An edge represents a directed connection between two Glue components that are part of the workflow the edge belongs to.',
  },
)

export type Edge = Static<typeof EdgeSchema>

export const EdgeListSchema = Type.Array(EdgeSchema, { ref: 'EdgeList' })

export type EdgeList = Static<typeof EdgeListSchema>

export const WorkflowGraphSchema = Type.Object(
  {
    Nodes: Type.Optional(
      Type.Intersect([
        NodeListSchema,
        Type.Any({
          description:
            'A list of the the Glue components belong to the workflow represented as nodes.',
        }),
      ]),
    ),
    Edges: Type.Optional(
      Type.Intersect([
        EdgeListSchema,
        Type.Any({
          description:
            'A list of all the directed connections between the nodes belonging to the workflow.',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkflowGraph',
    description:
      'A workflow graph represents the complete workflow containing all the Glue components present in the workflow and all the directed connections between them.',
  },
)

export type WorkflowGraph = Static<typeof WorkflowGraphSchema>

export const StartingEventBatchConditionSchema = Type.Object(
  {
    BatchSize: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'Number of events in the batch.' }),
      ]),
    ),
    BatchWindow: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'Duration of the batch window in seconds.' }),
      ]),
    ),
  },
  {
    ref: 'StartingEventBatchCondition',
    description:
      'The batch condition that started the workflow run. Either the number of events in the batch size arrived, in which case the BatchSize member is non-zero, or the batch window expired, in which case the BatchWindow member is non-zero.',
  },
)

export type StartingEventBatchCondition = Static<typeof StartingEventBatchConditionSchema>

export const WorkflowRunSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'Name of the workflow that was run.' }),
      ]),
    ),
    WorkflowRunId: Type.Optional(
      Type.Intersect([IdStringSchema, Type.Any({ description: 'The ID of this workflow run.' })]),
    ),
    PreviousRunId: Type.Optional(
      Type.Intersect([
        IdStringSchema,
        Type.Any({ description: 'The ID of the previous workflow run.' }),
      ]),
    ),
    WorkflowRunProperties: Type.Optional(
      Type.Intersect([
        WorkflowRunPropertiesSchema,
        Type.Any({ description: 'The workflow run properties which were set during the run.' }),
      ]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The date and time when the workflow run was started.' }),
      ]),
    ),
    CompletedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The date and time when the workflow run completed.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        WorkflowRunStatusSchema,
        Type.Any({ description: 'The status of the workflow run.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorStringSchema,
        Type.Any({
          description:
            'This error message describes any error that may have occurred in starting the workflow run. Currently the only error message is "Concurrent runs exceeded for workflow: <code>foo</code>."',
        }),
      ]),
    ),
    Statistics: Type.Optional(
      Type.Intersect([
        WorkflowRunStatisticsSchema,
        Type.Any({ description: 'The statistics of the run.' }),
      ]),
    ),
    Graph: Type.Optional(
      Type.Intersect([
        WorkflowGraphSchema,
        Type.Any({
          description:
            'The graph representing all the Glue components that belong to the workflow as nodes and directed connections between them as edges.',
        }),
      ]),
    ),
    StartingEventBatchCondition: Type.Optional(
      Type.Intersect([
        StartingEventBatchConditionSchema,
        Type.Any({ description: 'The batch condition that started the workflow run.' }),
      ]),
    ),
  },
  {
    ref: 'WorkflowRun',
    description:
      'A workflow run is an execution of a workflow providing all the runtime information.',
  },
)

export type WorkflowRun = Static<typeof WorkflowRunSchema>

export const BlueprintDetailsSchema = Type.Object(
  {
    BlueprintName: Type.Optional(
      Type.Intersect([
        OrchestrationNameStringSchema,
        Type.Any({ description: 'The name of the blueprint.' }),
      ]),
    ),
    RunId: Type.Optional(
      Type.Intersect([IdStringSchema, Type.Any({ description: 'The run ID for this blueprint.' })]),
    ),
  },
  { ref: 'BlueprintDetails', description: 'The details of a blueprint.' },
)

export type BlueprintDetails = Static<typeof BlueprintDetailsSchema>

export const WorkflowSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the workflow.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A description of the workflow.' }),
      ]),
    ),
    DefaultRunProperties: Type.Optional(
      Type.Intersect([
        WorkflowRunPropertiesSchema,
        Type.Any({
          description:
            'A collection of properties to be used as part of each execution of the workflow. The run properties are made available to each job in the workflow. A job can modify the properties for the next jobs in the flow.',
        }),
      ]),
    ),
    CreatedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The date and time when the workflow was created.' }),
      ]),
    ),
    LastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The date and time when the workflow was last modified.' }),
      ]),
    ),
    LastRun: Type.Optional(
      Type.Intersect([
        WorkflowRunSchema,
        Type.Any({ description: 'The information about the last execution of the workflow.' }),
      ]),
    ),
    Graph: Type.Optional(
      Type.Intersect([
        WorkflowGraphSchema,
        Type.Any({
          description:
            'The graph representing all the Glue components that belong to the workflow as nodes and directed connections between them as edges.',
        }),
      ]),
    ),
    MaxConcurrentRuns: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.',
        }),
      ]),
    ),
    BlueprintDetails: Type.Optional(
      Type.Intersect([
        BlueprintDetailsSchema,
        Type.Any({
          description:
            'This structure indicates the details of the blueprint that this particular workflow is created from.',
        }),
      ]),
    ),
  },
  {
    ref: 'Workflow',
    description:
      'A workflow is a collection of multiple dependent Glue jobs and crawlers that are run to complete a complex ETL task. A workflow manages the execution and monitoring of all its jobs and crawlers.',
  },
)

export type Workflow = Static<typeof WorkflowSchema>

export const WorkflowsSchema = Type.Array(WorkflowSchema, {
  ref: 'Workflows',
  minItems: 1,
  maxItems: 25,
})

export type Workflows = Static<typeof WorkflowsSchema>

export const WorkflowNamesSchema = Type.Array(NameStringSchema, {
  ref: 'WorkflowNames',
  minItems: 1,
  maxItems: 25,
})

export type WorkflowNames = Static<typeof WorkflowNamesSchema>

export const BatchGetWorkflowsResponseSchema = Type.Object(
  {
    Workflows: Type.Optional(
      Type.Intersect([
        WorkflowsSchema,
        Type.Any({ description: 'A list of workflow resource metadata.' }),
      ]),
    ),
    MissingWorkflows: Type.Optional(
      Type.Intersect([
        WorkflowNamesSchema,
        Type.Any({ description: 'A list of names of workflows not found.' }),
      ]),
    ),
  },
  { ref: 'BatchGetWorkflowsResponse' },
)

export type BatchGetWorkflowsResponse = Static<typeof BatchGetWorkflowsResponseSchema>

export const BatchGetWorkflowsRequestSchema = Type.Object(
  {
    Names: Type.Intersect([
      WorkflowNamesSchema,
      Type.Any({
        description:
          'A list of workflow names, which may be the names returned from the <code>ListWorkflows</code> operation.',
      }),
    ]),
    IncludeGraph: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Specifies whether to include a graph when returning the workflow resource metadata.',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetWorkflowsRequest' },
)

export type BatchGetWorkflowsRequest = Static<typeof BatchGetWorkflowsRequestSchema>

export const BatchStopJobRunSuccessfulSubmissionSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The name of the job definition used in the job run that was stopped.',
        }),
      ]),
    ),
    JobRunId: Type.Optional(
      Type.Intersect([
        IdStringSchema,
        Type.Any({ description: 'The <code>JobRunId</code> of the job run that was stopped.' }),
      ]),
    ),
  },
  {
    ref: 'BatchStopJobRunSuccessfulSubmission',
    description: 'Records a successful request to stop a specified <code>JobRun</code>.',
  },
)

export type BatchStopJobRunSuccessfulSubmission = Static<
  typeof BatchStopJobRunSuccessfulSubmissionSchema
>

export const BatchStopJobRunSuccessfulSubmissionListSchema = Type.Array(
  BatchStopJobRunSuccessfulSubmissionSchema,
  { ref: 'BatchStopJobRunSuccessfulSubmissionList' },
)

export type BatchStopJobRunSuccessfulSubmissionList = Static<
  typeof BatchStopJobRunSuccessfulSubmissionListSchema
>

export const BatchStopJobRunErrorSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The name of the job definition that is used in the job run in question.',
        }),
      ]),
    ),
    JobRunId: Type.Optional(
      Type.Intersect([
        IdStringSchema,
        Type.Any({ description: 'The <code>JobRunId</code> of the job run in question.' }),
      ]),
    ),
    ErrorDetail: Type.Optional(
      Type.Intersect([
        ErrorDetailSchema,
        Type.Any({ description: 'Specifies details about the error that was encountered.' }),
      ]),
    ),
  },
  {
    ref: 'BatchStopJobRunError',
    description: 'Records an error that occurred when attempting to stop a specified job run.',
  },
)

export type BatchStopJobRunError = Static<typeof BatchStopJobRunErrorSchema>

export const BatchStopJobRunErrorListSchema = Type.Array(BatchStopJobRunErrorSchema, {
  ref: 'BatchStopJobRunErrorList',
})

export type BatchStopJobRunErrorList = Static<typeof BatchStopJobRunErrorListSchema>

export const BatchStopJobRunResponseSchema = Type.Object(
  {
    SuccessfulSubmissions: Type.Optional(
      Type.Intersect([
        BatchStopJobRunSuccessfulSubmissionListSchema,
        Type.Any({
          description: 'A list of the JobRuns that were successfully submitted for stopping.',
        }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        BatchStopJobRunErrorListSchema,
        Type.Any({
          description:
            'A list of the errors that were encountered in trying to stop <code>JobRuns</code>, including the <code>JobRunId</code> for which each error was encountered and details about the error.',
        }),
      ]),
    ),
  },
  { ref: 'BatchStopJobRunResponse' },
)

export type BatchStopJobRunResponse = Static<typeof BatchStopJobRunResponseSchema>

export const BatchStopJobRunJobRunIdListSchema = Type.Array(IdStringSchema, {
  ref: 'BatchStopJobRunJobRunIdList',
  minItems: 1,
  maxItems: 25,
})

export type BatchStopJobRunJobRunIdList = Static<typeof BatchStopJobRunJobRunIdListSchema>

export const BatchStopJobRunRequestSchema = Type.Object(
  {
    JobName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the job definition for which to stop job runs.' }),
    ]),
    JobRunIds: Type.Intersect([
      BatchStopJobRunJobRunIdListSchema,
      Type.Any({
        description:
          'A list of the <code>JobRunIds</code> that should be stopped for that job definition.',
      }),
    ]),
  },
  { ref: 'BatchStopJobRunRequest' },
)

export type BatchStopJobRunRequest = Static<typeof BatchStopJobRunRequestSchema>

export const BoundedPartitionValueListSchema = Type.Array(ValueStringSchema, {
  ref: 'BoundedPartitionValueList',
  minItems: 0,
  maxItems: 100,
})

export type BoundedPartitionValueList = Static<typeof BoundedPartitionValueListSchema>

export const BatchUpdatePartitionFailureEntrySchema = Type.Object(
  {
    PartitionValueList: Type.Optional(
      Type.Intersect([
        BoundedPartitionValueListSchema,
        Type.Any({ description: 'A list of values defining the partitions.' }),
      ]),
    ),
    ErrorDetail: Type.Optional(
      Type.Intersect([
        ErrorDetailSchema,
        Type.Any({ description: 'The details about the batch update partition error.' }),
      ]),
    ),
  },
  {
    ref: 'BatchUpdatePartitionFailureEntry',
    description: 'Contains information about a batch update partition error.',
  },
)

export type BatchUpdatePartitionFailureEntry = Static<typeof BatchUpdatePartitionFailureEntrySchema>

export const BatchUpdatePartitionFailureListSchema = Type.Array(
  BatchUpdatePartitionFailureEntrySchema,
  { ref: 'BatchUpdatePartitionFailureList' },
)

export type BatchUpdatePartitionFailureList = Static<typeof BatchUpdatePartitionFailureListSchema>

export const BatchUpdatePartitionResponseSchema = Type.Object(
  {
    Errors: Type.Optional(
      Type.Intersect([
        BatchUpdatePartitionFailureListSchema,
        Type.Any({
          description:
            'The errors encountered when trying to update the requested partitions. A list of <code>BatchUpdatePartitionFailureEntry</code> objects.',
        }),
      ]),
    ),
  },
  { ref: 'BatchUpdatePartitionResponse' },
)

export type BatchUpdatePartitionResponse = Static<typeof BatchUpdatePartitionResponseSchema>

export const BatchUpdatePartitionRequestEntrySchema = Type.Object(
  {
    PartitionValueList: Type.Intersect([
      BoundedPartitionValueListSchema,
      Type.Any({ description: 'A list of values defining the partitions.' }),
    ]),
    PartitionInput: Type.Intersect([
      PartitionInputSchema,
      Type.Any({ description: 'The structure used to update a partition.' }),
    ]),
  },
  {
    ref: 'BatchUpdatePartitionRequestEntry',
    description: 'A structure that contains the values and structure used to update a partition.',
  },
)

export type BatchUpdatePartitionRequestEntry = Static<typeof BatchUpdatePartitionRequestEntrySchema>

export const BatchUpdatePartitionRequestEntryListSchema = Type.Array(
  BatchUpdatePartitionRequestEntrySchema,
  { ref: 'BatchUpdatePartitionRequestEntryList', minItems: 1, maxItems: 100 },
)

export type BatchUpdatePartitionRequestEntryList = Static<
  typeof BatchUpdatePartitionRequestEntryListSchema
>

export const BatchUpdatePartitionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the catalog in which the partition is to be updated. Currently, this should be the Amazon Web Services account ID.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the metadata database in which the partition is to be updated.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the metadata table in which the partition is to be updated.',
      }),
    ]),
    Entries: Type.Intersect([
      BatchUpdatePartitionRequestEntryListSchema,
      Type.Any({
        description:
          'A list of up to 100 <code>BatchUpdatePartitionRequestEntry</code> objects to update.',
      }),
    ]),
  },
  { ref: 'BatchUpdatePartitionRequest' },
)

export type BatchUpdatePartitionRequest = Static<typeof BatchUpdatePartitionRequestSchema>

export const CancelDataQualityRuleRecommendationRunResponseSchema = Type.Object(
  {},
  { ref: 'CancelDataQualityRuleRecommendationRunResponse' },
)

export type CancelDataQualityRuleRecommendationRunResponse = Static<
  typeof CancelDataQualityRuleRecommendationRunResponseSchema
>

export const CancelDataQualityRuleRecommendationRunRequestSchema = Type.Object(
  {
    RunId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'The unique run identifier associated with this run.' }),
    ]),
  },
  { ref: 'CancelDataQualityRuleRecommendationRunRequest' },
)

export type CancelDataQualityRuleRecommendationRunRequest = Static<
  typeof CancelDataQualityRuleRecommendationRunRequestSchema
>

export const CancelDataQualityRulesetEvaluationRunResponseSchema = Type.Object(
  {},
  { ref: 'CancelDataQualityRulesetEvaluationRunResponse' },
)

export type CancelDataQualityRulesetEvaluationRunResponse = Static<
  typeof CancelDataQualityRulesetEvaluationRunResponseSchema
>

export const CancelDataQualityRulesetEvaluationRunRequestSchema = Type.Object(
  {
    RunId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'The unique run identifier associated with this run.' }),
    ]),
  },
  { ref: 'CancelDataQualityRulesetEvaluationRunRequest' },
)

export type CancelDataQualityRulesetEvaluationRunRequest = Static<
  typeof CancelDataQualityRulesetEvaluationRunRequestSchema
>

export const TaskStatusTypeSchema = Type.Union(
  [
    Type.Literal('STARTING'),
    Type.Literal('RUNNING'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('TIMEOUT'),
  ],
  { ref: 'TaskStatusType' },
)

export type TaskStatusType = Static<typeof TaskStatusTypeSchema>

export const CancelMLTaskRunResponseSchema = Type.Object(
  {
    TransformId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique identifier of the machine learning transform.' }),
      ]),
    ),
    TaskRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique identifier for the task run.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([TaskStatusTypeSchema, Type.Any({ description: 'The status for this run.' })]),
    ),
  },
  { ref: 'CancelMLTaskRunResponse' },
)

export type CancelMLTaskRunResponse = Static<typeof CancelMLTaskRunResponseSchema>

export const CancelMLTaskRunRequestSchema = Type.Object(
  {
    TransformId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'The unique identifier of the machine learning transform.' }),
    ]),
    TaskRunId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'A unique identifier for the task run.' }),
    ]),
  },
  { ref: 'CancelMLTaskRunRequest' },
)

export type CancelMLTaskRunRequest = Static<typeof CancelMLTaskRunRequestSchema>

export const CancelStatementResponseSchema = Type.Object({}, { ref: 'CancelStatementResponse' })

export type CancelStatementResponse = Static<typeof CancelStatementResponseSchema>

export const CancelStatementRequestSchema = Type.Object(
  {
    SessionId: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The Session ID of the statement to be cancelled.' }),
    ]),
    Id: Type.Intersect([
      IntegerValueSchema,
      Type.Any({ description: 'The ID of the statement to be cancelled.' }),
    ]),
    RequestOrigin: Type.Optional(
      Type.Intersect([
        OrchestrationNameStringSchema,
        Type.Any({ description: 'The origin of the request to cancel the statement.' }),
      ]),
    ),
  },
  { ref: 'CancelStatementRequest' },
)

export type CancelStatementRequest = Static<typeof CancelStatementRequestSchema>

export const IllegalSessionStateExceptionSchema = Type.Any({ ref: 'IllegalSessionStateException' })

export type IllegalSessionStateException = Static<typeof IllegalSessionStateExceptionSchema>

export const IsVersionValidSchema = Type.Boolean({ ref: 'IsVersionValid' })

export type IsVersionValid = Static<typeof IsVersionValidSchema>

export const SchemaValidationErrorSchema = Type.String({
  ref: 'SchemaValidationError',
  minLength: 1,
  maxLength: 5000,
})

export type SchemaValidationError = Static<typeof SchemaValidationErrorSchema>

export const CheckSchemaVersionValidityResponseSchema = Type.Object(
  {
    Valid: Type.Optional(
      Type.Intersect([
        IsVersionValidSchema,
        Type.Any({ description: 'Return true, if the schema is valid and false otherwise.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        SchemaValidationErrorSchema,
        Type.Any({ description: 'A validation failure error message.' }),
      ]),
    ),
  },
  { ref: 'CheckSchemaVersionValidityResponse' },
)

export type CheckSchemaVersionValidityResponse = Static<
  typeof CheckSchemaVersionValidityResponseSchema
>

export const DataFormatSchema = Type.Union(
  [Type.Literal('AVRO'), Type.Literal('JSON'), Type.Literal('PROTOBUF')],
  { ref: 'DataFormat' },
)

export type DataFormat = Static<typeof DataFormatSchema>

export const SchemaDefinitionStringSchema = Type.String({
  ref: 'SchemaDefinitionString',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 170000,
})

export type SchemaDefinitionString = Static<typeof SchemaDefinitionStringSchema>

export const CheckSchemaVersionValidityInputSchema = Type.Object(
  {
    DataFormat: Type.Intersect([
      DataFormatSchema,
      Type.Any({
        description:
          'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
      }),
    ]),
    SchemaDefinition: Type.Intersect([
      SchemaDefinitionStringSchema,
      Type.Any({ description: 'The definition of the schema that has to be validated.' }),
    ]),
  },
  { ref: 'CheckSchemaVersionValidityInput' },
)

export type CheckSchemaVersionValidityInput = Static<typeof CheckSchemaVersionValidityInputSchema>

export const CreateBlueprintResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'Returns the name of the blueprint that was registered.' }),
      ]),
    ),
  },
  { ref: 'CreateBlueprintResponse' },
)

export type CreateBlueprintResponse = Static<typeof CreateBlueprintResponseSchema>

export const OrchestrationS3LocationSchema = Type.String({
  ref: 'OrchestrationS3Location',
  pattern: '^s3://([^/]+)/([^/]+/)*([^/]+)$',
  minLength: 1,
  maxLength: 8192,
})

export type OrchestrationS3Location = Static<typeof OrchestrationS3LocationSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagsMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagsMap',
  minProperties: 0,
  maxProperties: 50,
})

export type TagsMap = Static<typeof TagsMapSchema>

export const CreateBlueprintRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      OrchestrationNameStringSchema,
      Type.Any({ description: 'The name of the blueprint.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        Generic512CharStringSchema,
        Type.Any({ description: 'A description of the blueprint.' }),
      ]),
    ),
    BlueprintLocation: Type.Intersect([
      OrchestrationS3LocationSchema,
      Type.Any({ description: 'Specifies a path in Amazon S3 where the blueprint is published.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'The tags to be applied to this blueprint.' }),
      ]),
    ),
  },
  { ref: 'CreateBlueprintRequest' },
)

export type CreateBlueprintRequest = Static<typeof CreateBlueprintRequestSchema>

export const CreateClassifierResponseSchema = Type.Object({}, { ref: 'CreateClassifierResponse' })

export type CreateClassifierResponse = Static<typeof CreateClassifierResponseSchema>

export const ClassificationSchema = Type.String({ ref: 'Classification' })

export type Classification = Static<typeof ClassificationSchema>

export const GrokPatternSchema = Type.String({ ref: 'GrokPattern', minLength: 1, maxLength: 2048 })

export type GrokPattern = Static<typeof GrokPatternSchema>

export const CustomPatternsSchema = Type.String({
  ref: 'CustomPatterns',
  minLength: 0,
  maxLength: 16000,
})

export type CustomPatterns = Static<typeof CustomPatternsSchema>

export const CreateGrokClassifierRequestSchema = Type.Object(
  {
    Classification: Type.Intersect([
      ClassificationSchema,
      Type.Any({
        description:
          'An identifier of the data format that the classifier matches, such as Twitter, JSON, Omniture logs, Amazon CloudWatch Logs, and so on.',
      }),
    ]),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the new classifier.' }),
    ]),
    GrokPattern: Type.Intersect([
      GrokPatternSchema,
      Type.Any({ description: 'The grok pattern used by this classifier.' }),
    ]),
    CustomPatterns: Type.Optional(
      Type.Intersect([
        CustomPatternsSchema,
        Type.Any({ description: 'Optional custom grok patterns used by this classifier.' }),
      ]),
    ),
  },
  {
    ref: 'CreateGrokClassifierRequest',
    description:
      'Specifies a <code>grok</code> classifier for <code>CreateClassifier</code> to create.',
  },
)

export type CreateGrokClassifierRequest = Static<typeof CreateGrokClassifierRequestSchema>

export const RowTagSchema = Type.String({ ref: 'RowTag' })

export type RowTag = Static<typeof RowTagSchema>

export const CreateXMLClassifierRequestSchema = Type.Object(
  {
    Classification: Type.Intersect([
      ClassificationSchema,
      Type.Any({ description: 'An identifier of the data format that the classifier matches.' }),
    ]),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the classifier.' }),
    ]),
    RowTag: Type.Optional(
      Type.Intersect([
        RowTagSchema,
        Type.Any({
          description:
            'The XML tag designating the element that contains each record in an XML document being parsed. This can\'t identify a self-closing element (closed by <code>/&gt;</code>). An empty row element that contains only attributes can be parsed as long as it ends with a closing tag (for example, <code>&lt;row item_a="A" item_b="B"&gt;&lt;/row&gt;</code> is okay, but <code>&lt;row item_a="A" item_b="B" /&gt;</code> is not).',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateXMLClassifierRequest',
    description: 'Specifies an XML classifier for <code>CreateClassifier</code> to create.',
  },
)

export type CreateXMLClassifierRequest = Static<typeof CreateXMLClassifierRequestSchema>

export const JsonPathSchema = Type.String({ ref: 'JsonPath' })

export type JsonPath = Static<typeof JsonPathSchema>

export const CreateJsonClassifierRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the classifier.' }),
    ]),
    JsonPath: Type.Intersect([
      JsonPathSchema,
      Type.Any({
        description:
          'A <code>JsonPath</code> string defining the JSON data for the classifier to classify. Glue supports a subset of JsonPath, as described in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html#custom-classifier-json">Writing JsonPath Custom Classifiers</a>.',
      }),
    ]),
  },
  {
    ref: 'CreateJsonClassifierRequest',
    description: 'Specifies a JSON classifier for <code>CreateClassifier</code> to create.',
  },
)

export type CreateJsonClassifierRequest = Static<typeof CreateJsonClassifierRequestSchema>

export const CsvColumnDelimiterSchema = Type.String({
  ref: 'CsvColumnDelimiter',
  pattern: '[^\\r\\n]',
  minLength: 1,
  maxLength: 1,
})

export type CsvColumnDelimiter = Static<typeof CsvColumnDelimiterSchema>

export const CsvQuoteSymbolSchema = Type.String({
  ref: 'CsvQuoteSymbol',
  pattern: '[^\\r\\n]',
  minLength: 1,
  maxLength: 1,
})

export type CsvQuoteSymbol = Static<typeof CsvQuoteSymbolSchema>

export const CsvHeaderOptionSchema = Type.Union(
  [Type.Literal('UNKNOWN'), Type.Literal('PRESENT'), Type.Literal('ABSENT')],
  { ref: 'CsvHeaderOption' },
)

export type CsvHeaderOption = Static<typeof CsvHeaderOptionSchema>

export const CsvHeaderSchema = Type.Array(NameStringSchema, { ref: 'CsvHeader' })

export type CsvHeader = Static<typeof CsvHeaderSchema>

export const CustomDatatypesSchema = Type.Array(NameStringSchema, { ref: 'CustomDatatypes' })

export type CustomDatatypes = Static<typeof CustomDatatypesSchema>

export const CreateCsvClassifierRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the classifier.' }),
    ]),
    Delimiter: Type.Optional(
      Type.Intersect([
        CsvColumnDelimiterSchema,
        Type.Any({
          description: 'A custom symbol to denote what separates each column entry in the row.',
        }),
      ]),
    ),
    QuoteSymbol: Type.Optional(
      Type.Intersect([
        CsvQuoteSymbolSchema,
        Type.Any({
          description:
            'A custom symbol to denote what combines content into a single column value. Must be different from the column delimiter.',
        }),
      ]),
    ),
    ContainsHeader: Type.Optional(
      Type.Intersect([
        CsvHeaderOptionSchema,
        Type.Any({ description: 'Indicates whether the CSV file contains a header.' }),
      ]),
    ),
    Header: Type.Optional(
      Type.Intersect([
        CsvHeaderSchema,
        Type.Any({ description: 'A list of strings representing column names.' }),
      ]),
    ),
    DisableValueTrimming: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Specifies not to trim values before identifying the type of column values. The default value is true.',
        }),
      ]),
    ),
    AllowSingleColumn: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Enables the processing of files that contain only one column.' }),
      ]),
    ),
    CustomDatatypeConfigured: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Enables the configuration of custom datatypes.' }),
      ]),
    ),
    CustomDatatypes: Type.Optional(
      Type.Intersect([
        CustomDatatypesSchema,
        Type.Any({ description: 'Creates a list of supported custom datatypes.' }),
      ]),
    ),
  },
  {
    ref: 'CreateCsvClassifierRequest',
    description: 'Specifies a custom CSV classifier for <code>CreateClassifier</code> to create.',
  },
)

export type CreateCsvClassifierRequest = Static<typeof CreateCsvClassifierRequestSchema>

export const CreateClassifierRequestSchema = Type.Object(
  {
    GrokClassifier: Type.Optional(
      Type.Intersect([
        CreateGrokClassifierRequestSchema,
        Type.Any({
          description: 'A <code>GrokClassifier</code> object specifying the classifier to create.',
        }),
      ]),
    ),
    XMLClassifier: Type.Optional(
      Type.Intersect([
        CreateXMLClassifierRequestSchema,
        Type.Any({
          description: 'An <code>XMLClassifier</code> object specifying the classifier to create.',
        }),
      ]),
    ),
    JsonClassifier: Type.Optional(
      Type.Intersect([
        CreateJsonClassifierRequestSchema,
        Type.Any({
          description: 'A <code>JsonClassifier</code> object specifying the classifier to create.',
        }),
      ]),
    ),
    CsvClassifier: Type.Optional(
      Type.Intersect([
        CreateCsvClassifierRequestSchema,
        Type.Any({
          description: 'A <code>CsvClassifier</code> object specifying the classifier to create.',
        }),
      ]),
    ),
  },
  { ref: 'CreateClassifierRequest' },
)

export type CreateClassifierRequest = Static<typeof CreateClassifierRequestSchema>

export const CreateConnectionResponseSchema = Type.Object({}, { ref: 'CreateConnectionResponse' })

export type CreateConnectionResponse = Static<typeof CreateConnectionResponseSchema>

export const ConnectionTypeSchema = Type.Union(
  [
    Type.Literal('JDBC'),
    Type.Literal('SFTP'),
    Type.Literal('MONGODB'),
    Type.Literal('KAFKA'),
    Type.Literal('NETWORK'),
    Type.Literal('MARKETPLACE'),
    Type.Literal('CUSTOM'),
  ],
  { ref: 'ConnectionType' },
)

export type ConnectionType = Static<typeof ConnectionTypeSchema>

export const MatchCriteriaSchema = Type.Array(NameStringSchema, {
  ref: 'MatchCriteria',
  minItems: 0,
  maxItems: 10,
})

export type MatchCriteria = Static<typeof MatchCriteriaSchema>

export const ConnectionPropertiesSchema = Type.Record(Type.String(), ValueStringSchema, {
  ref: 'ConnectionProperties',
  minProperties: 0,
  maxProperties: 100,
})

export type ConnectionProperties = Static<typeof ConnectionPropertiesSchema>

export const SecurityGroupIdListSchema = Type.Array(NameStringSchema, {
  ref: 'SecurityGroupIdList',
  minItems: 0,
  maxItems: 50,
})

export type SecurityGroupIdList = Static<typeof SecurityGroupIdListSchema>

export const PhysicalConnectionRequirementsSchema = Type.Object(
  {
    SubnetId: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The subnet ID used by the connection.' }),
      ]),
    ),
    SecurityGroupIdList: Type.Optional(
      Type.Intersect([
        SecurityGroupIdListSchema,
        Type.Any({ description: 'The security group ID list used by the connection.' }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            "The connection's Availability Zone. This field is redundant because the specified subnet implies the Availability Zone to be used. Currently the field must be populated, but it will be deprecated in the future.",
        }),
      ]),
    ),
  },
  {
    ref: 'PhysicalConnectionRequirements',
    description: 'Specifies the physical requirements for a connection.',
  },
)

export type PhysicalConnectionRequirements = Static<typeof PhysicalConnectionRequirementsSchema>

export const ConnectionInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the connection. Connection will not function as expected without a name.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The description of the connection.' }),
      ]),
    ),
    ConnectionType: Type.Intersect([
      ConnectionTypeSchema,
      Type.Any({
        description:
          '<p>The type of the connection. Currently, these types are supported:</p> <ul> <li> <p> <code>JDBC</code> - Designates a connection to a database through Java Database Connectivity (JDBC).</p> <p> <code>JDBC</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: All of (<code>HOST</code>, <code>PORT</code>, <code>JDBC_ENGINE</code>) or <code>JDBC_CONNECTION_URL</code>.</p> </li> <li> <p>Required: All of (<code>USERNAME</code>, <code>PASSWORD</code>) or <code>SECRET_ID</code>.</p> </li> <li> <p>Optional: <code>JDBC_ENFORCE_SSL</code>, <code>CUSTOM_JDBC_CERT</code>, <code>CUSTOM_JDBC_CERT_STRING</code>, <code>SKIP_CUSTOM_JDBC_CERT_VALIDATION</code>. These parameters are used to configure SSL with JDBC.</p> </li> </ul> </li> <li> <p> <code>KAFKA</code> - Designates a connection to an Apache Kafka streaming platform.</p> <p> <code>KAFKA</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: <code>KAFKA_BOOTSTRAP_SERVERS</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SSL_ENABLED</code>, <code>KAFKA_CUSTOM_CERT</code>, <code>KAFKA_SKIP_CUSTOM_CERT_VALIDATION</code>. These parameters are used to configure SSL with <code>KAFKA</code>.</p> </li> <li> <p>Optional: <code>KAFKA_CLIENT_KEYSTORE</code>, <code>KAFKA_CLIENT_KEYSTORE_PASSWORD</code>, <code>KAFKA_CLIENT_KEY_PASSWORD</code>, <code>ENCRYPTED_KAFKA_CLIENT_KEYSTORE_PASSWORD</code>, <code>ENCRYPTED_KAFKA_CLIENT_KEY_PASSWORD</code>. These parameters are used to configure TLS client configuration with SSL in <code>KAFKA</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SASL_MECHANISM</code>. Can be specified as <code>SCRAM-SHA-512</code>, <code>GSSAPI</code>, or <code>AWS_MSK_IAM</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SASL_SCRAM_USERNAME</code>, <code>KAFKA_SASL_SCRAM_PASSWORD</code>, <code>ENCRYPTED_KAFKA_SASL_SCRAM_PASSWORD</code>. These parameters are used to configure SASL/SCRAM-SHA-512 authentication with <code>KAFKA</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SASL_GSSAPI_KEYTAB</code>, <code>KAFKA_SASL_GSSAPI_KRB5_CONF</code>, <code>KAFKA_SASL_GSSAPI_SERVICE</code>, <code>KAFKA_SASL_GSSAPI_PRINCIPAL</code>. These parameters are used to configure SASL/GSSAPI authentication with <code>KAFKA</code>.</p> </li> </ul> </li> <li> <p> <code>MONGODB</code> - Designates a connection to a MongoDB document database.</p> <p> <code>MONGODB</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: <code>CONNECTION_URL</code>.</p> </li> <li> <p>Required: All of (<code>USERNAME</code>, <code>PASSWORD</code>) or <code>SECRET_ID</code>.</p> </li> </ul> </li> <li> <p> <code>NETWORK</code> - Designates a network connection to a data source within an Amazon Virtual Private Cloud environment (Amazon VPC).</p> <p> <code>NETWORK</code> Connections do not require ConnectionParameters. Instead, provide a PhysicalConnectionRequirements.</p> </li> <li> <p> <code>MARKETPLACE</code> - Uses configuration settings contained in a connector purchased from Amazon Web Services Marketplace to read from and write to data stores that are not natively supported by Glue.</p> <p> <code>MARKETPLACE</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: <code>CONNECTOR_TYPE</code>, <code>CONNECTOR_URL</code>, <code>CONNECTOR_CLASS_NAME</code>, <code>CONNECTION_URL</code>.</p> </li> <li> <p>Required for <code>JDBC</code> <code>CONNECTOR_TYPE</code> connections: All of (<code>USERNAME</code>, <code>PASSWORD</code>) or <code>SECRET_ID</code>.</p> </li> </ul> </li> <li> <p> <code>CUSTOM</code> - Uses configuration settings contained in a custom connector to read from and write to data stores that are not natively supported by Glue.</p> </li> </ul> <p> <code>SFTP</code> is not supported.</p> <p>For more information about how optional ConnectionProperties are used to configure features in Glue, consult <a href="https://docs.aws.amazon.com/glue/latest/dg/connection-defining.html">Glue connection properties</a>.</p> <p>For more information about how optional ConnectionProperties are used to configure features in Glue Studio, consult <a href="https://docs.aws.amazon.com/glue/latest/ug/connectors-chapter.html">Using connectors and connections</a>.</p>',
      }),
    ]),
    MatchCriteria: Type.Optional(
      Type.Intersect([
        MatchCriteriaSchema,
        Type.Any({
          description: 'A list of criteria that can be used in selecting this connection.',
        }),
      ]),
    ),
    ConnectionProperties: Type.Intersect([
      ConnectionPropertiesSchema,
      Type.Any({ description: 'These key-value pairs define parameters for the connection.' }),
    ]),
    PhysicalConnectionRequirements: Type.Optional(
      Type.Intersect([
        PhysicalConnectionRequirementsSchema,
        Type.Any({
          description:
            'A map of physical connection requirements, such as virtual private cloud (VPC) and <code>SecurityGroup</code>, that are needed to successfully make this connection.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectionInput',
    description: 'A structure that is used to specify a connection to create or update.',
  },
)

export type ConnectionInput = Static<typeof ConnectionInputSchema>

export const CreateConnectionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog in which to create the connection. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    ConnectionInput: Type.Intersect([
      ConnectionInputSchema,
      Type.Any({
        description: 'A <code>ConnectionInput</code> object defining the connection to create.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'The tags you assign to the connection.' }),
      ]),
    ),
  },
  { ref: 'CreateConnectionRequest' },
)

export type CreateConnectionRequest = Static<typeof CreateConnectionRequestSchema>

export const CreateCrawlerResponseSchema = Type.Object({}, { ref: 'CreateCrawlerResponse' })

export type CreateCrawlerResponse = Static<typeof CreateCrawlerResponseSchema>

export const CreateCrawlerRequestSchema = Type.Object(
  {
    Name: Type.Intersect([NameStringSchema, Type.Any({ description: 'Name of the new crawler.' })]),
    Role: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          'The IAM role or Amazon Resource Name (ARN) of an IAM role used by the new crawler to access customer resources.',
      }),
    ]),
    DatabaseName: Type.Optional(
      Type.Intersect([
        DatabaseNameSchema,
        Type.Any({
          description:
            'The Glue database where results are written, such as: <code>arn:aws:daylight:us-east-1::database/sometable/*</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the new crawler.' }),
      ]),
    ),
    Targets: Type.Intersect([
      CrawlerTargetsSchema,
      Type.Any({ description: 'A list of collection of targets to crawl.' }),
    ]),
    Schedule: Type.Optional(
      Type.Intersect([
        CronExpressionSchema,
        Type.Any({
          description:
            'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
        }),
      ]),
    ),
    Classifiers: Type.Optional(
      Type.Intersect([
        ClassifierNameListSchema,
        Type.Any({
          description:
            'A list of custom classifiers that the user has registered. By default, all built-in classifiers are included in a crawl, but these custom classifiers always override the default classifiers for a given classification.',
        }),
      ]),
    ),
    TablePrefix: Type.Optional(
      Type.Intersect([
        TablePrefixSchema,
        Type.Any({ description: 'The table prefix used for catalog tables that are created.' }),
      ]),
    ),
    SchemaChangePolicy: Type.Optional(
      Type.Intersect([
        SchemaChangePolicySchema,
        Type.Any({ description: "The policy for the crawler's update and deletion behavior." }),
      ]),
    ),
    RecrawlPolicy: Type.Optional(
      Type.Intersect([
        RecrawlPolicySchema,
        Type.Any({
          description:
            'A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.',
        }),
      ]),
    ),
    LineageConfiguration: Type.Optional(
      Type.Intersect([
        LineageConfigurationSchema,
        Type.Any({ description: 'Specifies data lineage configuration settings for the crawler.' }),
      ]),
    ),
    LakeFormationConfiguration: Type.Optional(
      Type.Intersect([
        LakeFormationConfigurationSchema,
        Type.Any({
          description: 'Specifies Lake Formation configuration settings for the crawler.',
        }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        CrawlerConfigurationSchema,
        Type.Any({
          description:
            'Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler\'s behavior. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html">Setting crawler configuration options</a>.',
        }),
      ]),
    ),
    CrawlerSecurityConfiguration: Type.Optional(
      Type.Intersect([
        CrawlerSecurityConfigurationSchema,
        Type.Any({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            'The tags to use with this crawler request. You may use tags to limit access to the crawler. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
        }),
      ]),
    ),
  },
  { ref: 'CreateCrawlerRequest' },
)

export type CreateCrawlerRequest = Static<typeof CreateCrawlerRequestSchema>

export const CreateCustomEntityTypeResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the custom pattern you created.' }),
      ]),
    ),
  },
  { ref: 'CreateCustomEntityTypeResponse' },
)

export type CreateCustomEntityTypeResponse = Static<typeof CreateCustomEntityTypeResponseSchema>

export const CreateCustomEntityTypeRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'A name for the custom pattern that allows it to be retrieved or deleted later. This name must be unique per Amazon Web Services account.',
      }),
    ]),
    RegexString: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'A regular expression string that is used for detecting sensitive data in a custom pattern.',
      }),
    ]),
    ContextWords: Type.Optional(
      Type.Intersect([
        ContextWordsSchema,
        Type.Any({
          description:
            '<p>A list of context words. If none of these context words are found within the vicinity of the regular expression the data will not be detected as sensitive data.</p> <p>If no context words are passed only a regular expression is checked.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'A list of tags applied to the custom entity type.' }),
      ]),
    ),
  },
  { ref: 'CreateCustomEntityTypeRequest' },
)

export type CreateCustomEntityTypeRequest = Static<typeof CreateCustomEntityTypeRequestSchema>

export const IdempotentParameterMismatchExceptionSchema = Type.Any({
  ref: 'IdempotentParameterMismatchException',
})

export type IdempotentParameterMismatchException = Static<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const CreateDataQualityRulesetResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'A unique name for the data quality ruleset.' }),
      ]),
    ),
  },
  { ref: 'CreateDataQualityRulesetResponse' },
)

export type CreateDataQualityRulesetResponse = Static<typeof CreateDataQualityRulesetResponseSchema>

export const DataQualityRulesetStringSchema = Type.String({
  ref: 'DataQualityRulesetString',
  minLength: 1,
  maxLength: 65536,
})

export type DataQualityRulesetString = Static<typeof DataQualityRulesetStringSchema>

export const DataQualityTargetTableSchema = Type.Object(
  {
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the Glue table.' }),
    ]),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the database where the Glue table exists.' }),
    ]),
    CatalogId: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The catalog id where the Glue table exists.' }),
      ]),
    ),
  },
  { ref: 'DataQualityTargetTable', description: 'An object representing an Glue table.' },
)

export type DataQualityTargetTable = Static<typeof DataQualityTargetTableSchema>

export const CreateDataQualityRulesetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'A unique name for the data quality ruleset.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the data quality ruleset.' }),
      ]),
    ),
    Ruleset: Type.Intersect([
      DataQualityRulesetStringSchema,
      Type.Any({
        description:
          'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'A list of tags applied to the data quality ruleset.' }),
      ]),
    ),
    TargetTable: Type.Optional(
      Type.Intersect([
        DataQualityTargetTableSchema,
        Type.Any({ description: 'A target table associated with the data quality ruleset.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({
          description:
            'Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataQualityRulesetRequest' },
)

export type CreateDataQualityRulesetRequest = Static<typeof CreateDataQualityRulesetRequestSchema>

export const CreateDatabaseResponseSchema = Type.Object({}, { ref: 'CreateDatabaseResponse' })

export type CreateDatabaseResponse = Static<typeof CreateDatabaseResponseSchema>

export const URISchema = Type.String({ ref: 'URI', minLength: 1, maxLength: 1024 })

export type URI = Static<typeof URISchema>

export const DataLakePrincipalStringSchema = Type.String({
  ref: 'DataLakePrincipalString',
  minLength: 1,
  maxLength: 255,
})

export type DataLakePrincipalString = Static<typeof DataLakePrincipalStringSchema>

export const DataLakePrincipalSchema = Type.Object(
  {
    DataLakePrincipalIdentifier: Type.Optional(
      Type.Intersect([
        DataLakePrincipalStringSchema,
        Type.Any({ description: 'An identifier for the Lake Formation principal.' }),
      ]),
    ),
  },
  { ref: 'DataLakePrincipal', description: 'The Lake Formation principal.' },
)

export type DataLakePrincipal = Static<typeof DataLakePrincipalSchema>

export const PermissionSchema = Type.Union(
  [
    Type.Literal('ALL'),
    Type.Literal('SELECT'),
    Type.Literal('ALTER'),
    Type.Literal('DROP'),
    Type.Literal('DELETE'),
    Type.Literal('INSERT'),
    Type.Literal('CREATE_DATABASE'),
    Type.Literal('CREATE_TABLE'),
    Type.Literal('DATA_LOCATION_ACCESS'),
  ],
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const PermissionListSchema = Type.Array(PermissionSchema, { ref: 'PermissionList' })

export type PermissionList = Static<typeof PermissionListSchema>

export const PrincipalPermissionsSchema = Type.Object(
  {
    Principal: Type.Optional(
      Type.Intersect([
        DataLakePrincipalSchema,
        Type.Any({ description: 'The principal who is granted permissions.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        PermissionListSchema,
        Type.Any({ description: 'The permissions that are granted to the principal.' }),
      ]),
    ),
  },
  { ref: 'PrincipalPermissions', description: 'Permissions granted to a principal.' },
)

export type PrincipalPermissions = Static<typeof PrincipalPermissionsSchema>

export const PrincipalPermissionsListSchema = Type.Array(PrincipalPermissionsSchema, {
  ref: 'PrincipalPermissionsList',
})

export type PrincipalPermissionsList = Static<typeof PrincipalPermissionsListSchema>

export const DatabaseIdentifierSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({ description: 'The ID of the Data Catalog in which the database resides.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the catalog database.' }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'Region of the target database.' }),
      ]),
    ),
  },
  {
    ref: 'DatabaseIdentifier',
    description: 'A structure that describes a target database for resource linking.',
  },
)

export type DatabaseIdentifier = Static<typeof DatabaseIdentifierSchema>

export const FederationIdentifierSchema = Type.String({
  ref: 'FederationIdentifier',
  minLength: 1,
  maxLength: 512,
})

export type FederationIdentifier = Static<typeof FederationIdentifierSchema>

export const FederatedDatabaseSchema = Type.Object(
  {
    Identifier: Type.Optional(
      Type.Intersect([
        FederationIdentifierSchema,
        Type.Any({ description: 'A unique identifier for the federated database.' }),
      ]),
    ),
    ConnectionName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the connection to the external metastore.' }),
      ]),
    ),
  },
  {
    ref: 'FederatedDatabase',
    description: 'A database that points to an entity outside the Glue Data Catalog.',
  },
)

export type FederatedDatabase = Static<typeof FederatedDatabaseSchema>

export const DatabaseInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the database. For Hive compatibility, this is folded to lowercase when it is stored.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the database.' }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        URISchema,
        Type.Any({ description: 'The location of the database (for example, an HDFS path). ' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description:
            '<p>These key-value pairs define parameters and properties of the database.</p> <p>These key-value pairs define parameters and properties of the database.</p>',
        }),
      ]),
    ),
    CreateTableDefaultPermissions: Type.Optional(
      Type.Intersect([
        PrincipalPermissionsListSchema,
        Type.Any({
          description:
            'Creates a set of default permissions on the table for principals. Used by Lake Formation. Not used in the normal course of Glue operations.',
        }),
      ]),
    ),
    TargetDatabase: Type.Optional(
      Type.Intersect([
        DatabaseIdentifierSchema,
        Type.Any({
          description:
            'A <code>DatabaseIdentifier</code> structure that describes a target database for resource linking.',
        }),
      ]),
    ),
    FederatedDatabase: Type.Optional(
      Type.Intersect([
        FederatedDatabaseSchema,
        Type.Any({
          description:
            'A <code>FederatedDatabase</code> structure that references an entity outside the Glue Data Catalog.',
        }),
      ]),
    ),
  },
  { ref: 'DatabaseInput', description: 'The structure used to create or update a database.' },
)

export type DatabaseInput = Static<typeof DatabaseInputSchema>

export const CreateDatabaseRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog in which to create the database. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseInput: Type.Intersect([
      DatabaseInputSchema,
      Type.Any({ description: 'The metadata for the database.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'The tags you assign to the database.' }),
      ]),
    ),
  },
  { ref: 'CreateDatabaseRequest' },
)

export type CreateDatabaseRequest = Static<typeof CreateDatabaseRequestSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const FederatedResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'FederatedResourceAlreadyExistsException',
})

export type FederatedResourceAlreadyExistsException = Static<
  typeof FederatedResourceAlreadyExistsExceptionSchema
>

export const CreateDevEndpointResponseSchema = Type.Object(
  {
    EndpointName: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The name assigned to the new <code>DevEndpoint</code>.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The current status of the new <code>DevEndpoint</code>.' }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'The security groups assigned to the new <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The subnet ID assigned to the new <code>DevEndpoint</code>.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role assigned to the new <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    YarnEndpointAddress: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The address of the YARN endpoint used by this <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    ZeppelinRemoteSparkInterpreterPort: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({
          description: 'The Apache Zeppelin port for the remote Apache Spark interpreter.',
        }),
      ]),
    ),
    NumberOfNodes: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({
          description:
            'The number of Glue Data Processing Units (DPUs) allocated to this DevEndpoint.',
        }),
      ]),
    ),
    WorkerType: Type.Optional(
      Type.Intersect([
        WorkerTypeSchema,
        Type.Any({
          description:
            'The type of predefined worker that is allocated to the development endpoint. May be a value of Standard, G.1X, or G.2X.',
        }),
      ]),
    ),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            '<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for running your ETL scripts on development endpoints. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p>',
        }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of workers of a defined <code>workerType</code> that are allocated to the development endpoint.',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The Amazon Web Services Availability Zone where this <code>DevEndpoint</code> is located.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The ID of the virtual private cloud (VPC) used by this <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    ExtraPythonLibsS3Path: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The paths to one or more Python libraries in an S3 bucket that will be loaded in your <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    ExtraJarsS3Path: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'Path to one or more Java <code>.jar</code> files in an S3 bucket that will be loaded in your <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The reason for a current failure in this <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the <code>SecurityConfiguration</code> structure being used with this <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({
          description: 'The point in time at which this <code>DevEndpoint</code> was created.',
        }),
      ]),
    ),
    Arguments: Type.Optional(
      Type.Intersect([
        MapValueSchema,
        Type.Any({
          description:
            '<p>The map of arguments used to configure this <code>DevEndpoint</code>.</p> <p>Valid arguments are:</p> <ul> <li> <p> <code>"--enable-glue-datacatalog": ""</code> </p> </li> </ul> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateDevEndpointResponse' },
)

export type CreateDevEndpointResponse = Static<typeof CreateDevEndpointResponseSchema>

export const CreateDevEndpointRequestSchema = Type.Object(
  {
    EndpointName: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The name to be assigned to the new <code>DevEndpoint</code>.' }),
    ]),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({ description: 'The IAM role for the <code>DevEndpoint</code>.' }),
    ]),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'Security group IDs for the security groups to be used by the new <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The subnet ID for the new <code>DevEndpoint</code> to use.' }),
      ]),
    ),
    PublicKey: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The public key to be used by this <code>DevEndpoint</code> for authentication. This attribute is provided for backward compatibility because the recommended attribute to use is public keys.',
        }),
      ]),
    ),
    PublicKeys: Type.Optional(
      Type.Intersect([
        PublicKeysListSchema,
        Type.Any({
          description:
            '<p>A list of public keys to be used by the development endpoints for authentication. The use of this attribute is preferred over a single public key because the public keys allow you to have a different private key per client.</p> <note> <p>If you previously created an endpoint with a public key, you must remove that key to be able to set a list of public keys. Call the <code>UpdateDevEndpoint</code> API with the public key content in the <code>deletePublicKeys</code> attribute, and the list of new keys in the <code>addPublicKeys</code> attribute.</p> </note>',
        }),
      ]),
    ),
    NumberOfNodes: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({
          description:
            'The number of Glue Data Processing Units (DPUs) to allocate to this <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    WorkerType: Type.Optional(
      Type.Intersect([
        WorkerTypeSchema,
        Type.Any({
          description:
            '<p>The type of predefined worker that is allocated to the development endpoint. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPU, 16 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPU, 32 GB of memory, 128 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> </ul> <p>Known issue: when a development endpoint is created with the <code>G.2X</code> <code>WorkerType</code> configuration, the Spark drivers for the development endpoint will run on 4 vCPU, 16 GB of memory, and a 64 GB disk. </p>',
        }),
      ]),
    ),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            '<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for running your ETL scripts on development endpoints. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Development endpoints that are created without specifying a Glue version default to Glue 0.9.</p> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
        }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            '<p>The number of workers of a defined <code>workerType</code> that are allocated to the development endpoint.</p> <p>The maximum number of workers you can define are 299 for <code>G.1X</code>, and 149 for <code>G.2X</code>. </p>',
        }),
      ]),
    ),
    ExtraPythonLibsS3Path: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>The paths to one or more Python libraries in an Amazon S3 bucket that should be loaded in your <code>DevEndpoint</code>. Multiple values must be complete paths separated by a comma.</p> <note> <p>You can only use pure Python libraries with a <code>DevEndpoint</code>. Libraries that rely on C extensions, such as the <a href="http://pandas.pydata.org/">pandas</a> Python data analysis library, are not yet supported.</p> </note>',
        }),
      ]),
    ),
    ExtraJarsS3Path: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The path to one or more Java <code>.jar</code> files in an S3 bucket that should be loaded in your <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used with this <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            'The tags to use with this DevEndpoint. You may use tags to limit access to the DevEndpoint. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
        }),
      ]),
    ),
    Arguments: Type.Optional(
      Type.Intersect([
        MapValueSchema,
        Type.Any({
          description: 'A map of arguments used to configure the <code>DevEndpoint</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDevEndpointRequest' },
)

export type CreateDevEndpointRequest = Static<typeof CreateDevEndpointRequestSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const CreateJobResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The unique name that was provided for this job definition.' }),
      ]),
    ),
  },
  { ref: 'CreateJobResponse' },
)

export type CreateJobResponse = Static<typeof CreateJobResponseSchema>

export const CreateJobRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name you assign to this job definition. It must be unique in your account.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'Description of the job being defined.' }),
      ]),
    ),
    LogUri: Type.Optional(
      Type.Intersect([
        UriStringSchema,
        Type.Any({ description: 'This field is reserved for future use.' }),
      ]),
    ),
    Role: Type.Intersect([
      RoleStringSchema,
      Type.Any({
        description:
          'The name or Amazon Resource Name (ARN) of the IAM role associated with this job.',
      }),
    ]),
    ExecutionProperty: Type.Optional(
      Type.Intersect([
        ExecutionPropertySchema,
        Type.Any({
          description:
            'An <code>ExecutionProperty</code> specifying the maximum number of concurrent runs allowed for this job.',
        }),
      ]),
    ),
    Command: Type.Intersect([
      JobCommandSchema,
      Type.Any({ description: 'The <code>JobCommand</code> that runs this job.' }),
    ]),
    DefaultArguments: Type.Optional(
      Type.Intersect([
        GenericMapSchema,
        Type.Any({
          description:
            '<p>The default arguments for every run of this job, specified as name-value pairs.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
        }),
      ]),
    ),
    NonOverridableArguments: Type.Optional(
      Type.Intersect([
        GenericMapSchema,
        Type.Any({
          description:
            'Arguments for this job that are not overridden when providing job arguments in a job run, specified as name-value pairs.',
        }),
      ]),
    ),
    Connections: Type.Optional(
      Type.Intersect([
        ConnectionsListSchema,
        Type.Any({ description: 'The connections used for this job.' }),
      ]),
    ),
    MaxRetries: Type.Optional(
      Type.Intersect([
        MaxRetriesSchema,
        Type.Any({ description: 'The maximum number of times to retry this job if it fails.' }),
      ]),
    ),
    AllocatedCapacity: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({
          description:
            '<p>This parameter is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this Job. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
          deprecated: true,
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The job timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
        }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used with this job.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            'The tags to use with this job. You may use tags to limit access to the job. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
        }),
      ]),
    ),
    NotificationProperty: Type.Optional(
      Type.Intersect([
        NotificationPropertySchema,
        Type.Any({ description: 'Specifies configuration properties of a job notification.' }),
      ]),
    ),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
        }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
        }),
      ]),
    ),
    WorkerType: Type.Optional(
      Type.Intersect([
        WorkerTypeSchema,
        Type.Any({
          description:
            '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
        }),
      ]),
    ),
    CodeGenConfigurationNodes: Type.Optional(
      Type.Intersect([
        CodeGenConfigurationNodesSchema,
        Type.Any({
          description:
            'The representation of a directed acyclic graph on which both the Glue Studio visual component and Glue Studio code generation is based.',
        }),
      ]),
    ),
    ExecutionClass: Type.Optional(
      Type.Intersect([
        ExecutionClassSchema,
        Type.Any({
          description:
            '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
        }),
      ]),
    ),
    SourceControlDetails: Type.Optional(
      Type.Intersect([
        SourceControlDetailsSchema,
        Type.Any({
          description:
            'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobRequest' },
)

export type CreateJobRequest = Static<typeof CreateJobRequestSchema>

export const CreateMLTransformResponseSchema = Type.Object(
  {
    TransformId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'A unique identifier that is generated for the transform.' }),
      ]),
    ),
  },
  { ref: 'CreateMLTransformResponse' },
)

export type CreateMLTransformResponse = Static<typeof CreateMLTransformResponseSchema>

export const GlueTablesSchema = Type.Array(GlueTableSchema, {
  ref: 'GlueTables',
  minItems: 0,
  maxItems: 10,
})

export type GlueTables = Static<typeof GlueTablesSchema>

export const TransformTypeSchema = Type.Literal('FIND_MATCHES', { ref: 'TransformType' })

export type TransformType = Static<typeof TransformTypeSchema>

export const ColumnNameStringSchema = Type.String({
  ref: 'ColumnNameString',
  minLength: 1,
  maxLength: 1024,
})

export type ColumnNameString = Static<typeof ColumnNameStringSchema>

export const FindMatchesParametersSchema = Type.Object(
  {
    PrimaryKeyColumnName: Type.Optional(
      Type.Intersect([
        ColumnNameStringSchema,
        Type.Any({
          description:
            'The name of a column that uniquely identifies rows in the source table. Used to help identify matching records.',
        }),
      ]),
    ),
    PrecisionRecallTradeoff: Type.Optional(
      Type.Intersect([
        GenericBoundedDoubleSchema,
        Type.Any({
          description:
            '<p>The value selected when tuning your transform for a balance between precision and recall. A value of 0.5 means no preference; a value of 1.0 means a bias purely for precision, and a value of 0.0 means a bias for recall. Because this is a tradeoff, choosing values close to 1.0 means very low recall, and choosing values close to 0.0 results in very low precision.</p> <p>The precision metric indicates how often your model is correct when it predicts a match. </p> <p>The recall metric indicates that for an actual match, how often your model predicts the match.</p>',
        }),
      ]),
    ),
    AccuracyCostTradeoff: Type.Optional(
      Type.Intersect([
        GenericBoundedDoubleSchema,
        Type.Any({
          description:
            '<p>The value that is selected when tuning your transform for a balance between accuracy and cost. A value of 0.5 means that the system balances accuracy and cost concerns. A value of 1.0 means a bias purely for accuracy, which typically results in a higher cost, sometimes substantially higher. A value of 0.0 means a bias purely for cost, which results in a less accurate <code>FindMatches</code> transform, sometimes with unacceptable accuracy.</p> <p>Accuracy measures how well the transform finds true positives and true negatives. Increasing accuracy requires more machine resources and cost. But it also results in increased recall. </p> <p>Cost measures how many compute resources, and thus money, are consumed to run the transform.</p>',
        }),
      ]),
    ),
    EnforceProvidedLabels: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>The value to switch on or off to force the output to match the provided labels from users. If the value is <code>True</code>, the <code>find matches</code> transform forces the output to match the provided labels. The results override the normal conflation results. If the value is <code>False</code>, the <code>find matches</code> transform does not ensure all the labels provided are respected, and the results rely on the trained model.</p> <p>Note that setting this value to true may increase the conflation execution time.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'FindMatchesParameters',
    description: 'The parameters to configure the find matches transform.',
  },
)

export type FindMatchesParameters = Static<typeof FindMatchesParametersSchema>

export const TransformParametersSchema = Type.Object(
  {
    TransformType: Type.Intersect([
      TransformTypeSchema,
      Type.Any({
        description:
          '<p>The type of machine learning transform.</p> <p>For information about the types of machine learning transforms, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job-machine-learning-transform.html">Creating Machine Learning Transforms</a>.</p>',
      }),
    ]),
    FindMatchesParameters: Type.Optional(
      Type.Intersect([
        FindMatchesParametersSchema,
        Type.Any({ description: 'The parameters for the find matches algorithm.' }),
      ]),
    ),
  },
  {
    ref: 'TransformParameters',
    description:
      'The algorithm-specific parameters that are associated with the machine learning transform.',
  },
)

export type TransformParameters = Static<typeof TransformParametersSchema>

export const MLUserDataEncryptionModeStringSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('SSE-KMS')],
  { ref: 'MLUserDataEncryptionModeString' },
)

export type MLUserDataEncryptionModeString = Static<typeof MLUserDataEncryptionModeStringSchema>

export const MLUserDataEncryptionSchema = Type.Object(
  {
    MlUserDataEncryptionMode: Type.Intersect([
      MLUserDataEncryptionModeStringSchema,
      Type.Any({
        description:
          '<p>The encryption mode applied to user data. Valid values are:</p> <ul> <li> <p>DISABLED: encryption is disabled</p> </li> <li> <p>SSEKMS: use of server-side encryption with Key Management Service (SSE-KMS) for user data stored in Amazon S3.</p> </li> </ul>',
      }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The ID for the customer-provided KMS key.' }),
      ]),
    ),
  },
  {
    ref: 'MLUserDataEncryption',
    description:
      'The encryption-at-rest settings of the transform that apply to accessing user data.',
  },
)

export type MLUserDataEncryption = Static<typeof MLUserDataEncryptionSchema>

export const TransformEncryptionSchema = Type.Object(
  {
    MlUserDataEncryption: Type.Optional(
      Type.Intersect([
        MLUserDataEncryptionSchema,
        Type.Any({
          description:
            'An <code>MLUserDataEncryption</code> object containing the encryption mode and customer-provided KMS key ID.',
        }),
      ]),
    ),
    TaskRunSecurityConfigurationName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the security configuration.' }),
      ]),
    ),
  },
  {
    ref: 'TransformEncryption',
    description:
      '<p>The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.</p> <p>Additionally, imported labels and trained transforms can now be encrypted using a customer provided KMS key.</p>',
  },
)

export type TransformEncryption = Static<typeof TransformEncryptionSchema>

export const CreateMLTransformRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The unique name that you give the transform when you create it.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({
          description:
            'A description of the machine learning transform that is being defined. The default is an empty string.',
        }),
      ]),
    ),
    InputRecordTables: Type.Intersect([
      GlueTablesSchema,
      Type.Any({ description: 'A list of Glue table definitions used by the transform.' }),
    ]),
    Parameters: Type.Intersect([
      TransformParametersSchema,
      Type.Any({
        description:
          'The algorithmic parameters that are specific to the transform type used. Conditionally dependent on the transform type.',
      }),
    ]),
    Role: Type.Intersect([
      RoleStringSchema,
      Type.Any({
        description:
          '<p>The name or Amazon Resource Name (ARN) of the IAM role with the required permissions. The required permissions include both Glue service role permissions to Glue resources, and Amazon S3 permissions required by the transform. </p> <ul> <li> <p>This role needs Glue service role permissions to allow access to resources in Glue. See <a href="https://docs.aws.amazon.com/glue/latest/dg/attach-policy-iam-user.html">Attach a Policy to IAM Users That Access Glue</a>.</p> </li> <li> <p>This role needs permission to your Amazon Simple Storage Service (Amazon S3) sources, targets, temporary directory, scripts, and any libraries used by the task run for this transform.</p> </li> </ul>',
      }),
    ]),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
        }),
      ]),
    ),
    WorkerType: Type.Optional(
      Type.Intersect([
        WorkerTypeSchema,
        Type.Any({
          description:
            '<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul>',
        }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            '<p>The number of workers of a defined <code>workerType</code> that are allocated when this task runs.</p> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p>',
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The timeout of the task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
      ]),
    ),
    MaxRetries: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The maximum number of times to retry a task for this transform after a task run fails.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            'The tags to use with this machine learning transform. You may use tags to limit access to the machine learning transform. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
        }),
      ]),
    ),
    TransformEncryption: Type.Optional(
      Type.Intersect([
        TransformEncryptionSchema,
        Type.Any({
          description:
            'The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMLTransformRequest' },
)

export type CreateMLTransformRequest = Static<typeof CreateMLTransformRequestSchema>

export const CreatePartitionResponseSchema = Type.Object({}, { ref: 'CreatePartitionResponse' })

export type CreatePartitionResponse = Static<typeof CreatePartitionResponseSchema>

export const CreatePartitionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID of the catalog in which the partition is to be created.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the metadata database in which the partition is to be created.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the metadata table in which the partition is to be created.',
      }),
    ]),
    PartitionInput: Type.Intersect([
      PartitionInputSchema,
      Type.Any({
        description:
          'A <code>PartitionInput</code> structure defining the partition to be created.',
      }),
    ]),
  },
  { ref: 'CreatePartitionRequest' },
)

export type CreatePartitionRequest = Static<typeof CreatePartitionRequestSchema>

export const CreatePartitionIndexResponseSchema = Type.Object(
  {},
  { ref: 'CreatePartitionIndexResponse' },
)

export type CreatePartitionIndexResponse = Static<typeof CreatePartitionIndexResponseSchema>

export const KeyListSchema = Type.Array(NameStringSchema, { ref: 'KeyList', minItems: 1 })

export type KeyList = Static<typeof KeyListSchema>

export const PartitionIndexSchema = Type.Object(
  {
    Keys: Type.Intersect([
      KeyListSchema,
      Type.Any({ description: 'The keys for the partition index.' }),
    ]),
    IndexName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the partition index.' }),
    ]),
  },
  { ref: 'PartitionIndex', description: 'A structure for a partition index.' },
)

export type PartitionIndex = Static<typeof PartitionIndexSchema>

export const CreatePartitionIndexRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({ description: 'The catalog ID where the table resides.' }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'Specifies the name of a database in which you want to create a partition index.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'Specifies the name of a table in which you want to create a partition index.',
      }),
    ]),
    PartitionIndex: Type.Intersect([
      PartitionIndexSchema,
      Type.Any({
        description:
          'Specifies a <code>PartitionIndex</code> structure to create a partition index in an existing table.',
      }),
    ]),
  },
  { ref: 'CreatePartitionIndexRequest' },
)

export type CreatePartitionIndexRequest = Static<typeof CreatePartitionIndexRequestSchema>

export const CreateRegistryResponseSchema = Type.Object(
  {
    RegistryArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the newly created registry.' }),
      ]),
    ),
    RegistryName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the registry.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the registry.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'The tags for the registry.' })]),
    ),
  },
  { ref: 'CreateRegistryResponse' },
)

export type CreateRegistryResponse = Static<typeof CreateRegistryResponseSchema>

export const CreateRegistryInputSchema = Type.Object(
  {
    RegistryName: Type.Intersect([
      SchemaRegistryNameStringSchema,
      Type.Any({
        description:
          'Name of the registry to be created of max length of 255, and may only contain letters, numbers, hyphen, underscore, dollar sign, or hash mark. No whitespace.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({
          description:
            'A description of the registry. If description is not provided, there will not be any default value for this.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            'Amazon Web Services tags that contain a key value pair and may be searched by console, command line, or API.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRegistryInput' },
)

export type CreateRegistryInput = Static<typeof CreateRegistryInputSchema>

export const CompatibilitySchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('DISABLED'),
    Type.Literal('BACKWARD'),
    Type.Literal('BACKWARD_ALL'),
    Type.Literal('FORWARD'),
    Type.Literal('FORWARD_ALL'),
    Type.Literal('FULL'),
    Type.Literal('FULL_ALL'),
  ],
  { ref: 'Compatibility' },
)

export type Compatibility = Static<typeof CompatibilitySchema>

export const SchemaCheckpointNumberSchema = Type.Integer({
  ref: 'SchemaCheckpointNumber',
  minimum: 1,
  maximum: 100000,
})

export type SchemaCheckpointNumber = Static<typeof SchemaCheckpointNumberSchema>

export const SchemaStatusSchema = Type.Union(
  [Type.Literal('AVAILABLE'), Type.Literal('PENDING'), Type.Literal('DELETING')],
  { ref: 'SchemaStatus' },
)

export type SchemaStatus = Static<typeof SchemaStatusSchema>

export const SchemaVersionStatusSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('PENDING'),
    Type.Literal('FAILURE'),
    Type.Literal('DELETING'),
  ],
  { ref: 'SchemaVersionStatus' },
)

export type SchemaVersionStatus = Static<typeof SchemaVersionStatusSchema>

export const CreateSchemaResponseSchema = Type.Object(
  {
    RegistryName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the registry.' }),
      ]),
    ),
    RegistryArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the registry.' }),
      ]),
    ),
    SchemaName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the schema.' }),
      ]),
    ),
    SchemaArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the schema if specified when created.' }),
      ]),
    ),
    DataFormat: Type.Optional(
      Type.Intersect([
        DataFormatSchema,
        Type.Any({
          description:
            'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
        }),
      ]),
    ),
    Compatibility: Type.Optional(
      Type.Intersect([
        CompatibilitySchema,
        Type.Any({ description: 'The schema compatibility mode.' }),
      ]),
    ),
    SchemaCheckpoint: Type.Optional(
      Type.Intersect([
        SchemaCheckpointNumberSchema,
        Type.Any({
          description:
            'The version number of the checkpoint (the last time the compatibility mode was changed).',
        }),
      ]),
    ),
    LatestSchemaVersion: Type.Optional(
      Type.Intersect([
        VersionLongNumberSchema,
        Type.Any({
          description:
            'The latest version of the schema associated with the returned schema definition.',
        }),
      ]),
    ),
    NextSchemaVersion: Type.Optional(
      Type.Intersect([
        VersionLongNumberSchema,
        Type.Any({
          description:
            'The next version of the schema associated with the returned schema definition.',
        }),
      ]),
    ),
    SchemaStatus: Type.Optional(
      Type.Intersect([SchemaStatusSchema, Type.Any({ description: 'The status of the schema. ' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'The tags for the schema.' })]),
    ),
    SchemaVersionId: Type.Optional(
      Type.Intersect([
        SchemaVersionIdStringSchema,
        Type.Any({ description: 'The unique identifier of the first schema version.' }),
      ]),
    ),
    SchemaVersionStatus: Type.Optional(
      Type.Intersect([
        SchemaVersionStatusSchema,
        Type.Any({ description: 'The status of the first schema version created.' }),
      ]),
    ),
  },
  { ref: 'CreateSchemaResponse' },
)

export type CreateSchemaResponse = Static<typeof CreateSchemaResponseSchema>

export const RegistryIdSchema = Type.Object(
  {
    RegistryName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({
          description:
            'Name of the registry. Used only for lookup. One of <code>RegistryArn</code> or <code>RegistryName</code> has to be provided. ',
        }),
      ]),
    ),
    RegistryArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({
          description:
            'Arn of the registry to be updated. One of <code>RegistryArn</code> or <code>RegistryName</code> has to be provided.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegistryId',
    description:
      'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
  },
)

export type RegistryId = Static<typeof RegistryIdSchema>

export const CreateSchemaInputSchema = Type.Object(
  {
    RegistryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            ' This is a wrapper shape to contain the registry identity fields. If this is not provided, the default registry will be used. The ARN format for the same will be: <code>arn:aws:glue:us-east-2:&lt;customer id&gt;:registry/default-registry:random-5-letter-id</code>.',
        }),
      ]),
    ),
    SchemaName: Type.Intersect([
      SchemaRegistryNameStringSchema,
      Type.Any({
        description:
          'Name of the schema to be created of max length of 255, and may only contain letters, numbers, hyphen, underscore, dollar sign, or hash mark. No whitespace.',
      }),
    ]),
    DataFormat: Type.Intersect([
      DataFormatSchema,
      Type.Any({
        description:
          'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
      }),
    ]),
    Compatibility: Type.Optional(
      Type.Intersect([
        CompatibilitySchema,
        Type.Any({
          description:
            "<p>The compatibility mode of the schema. The possible values are:</p> <ul> <li> <p> <i>NONE</i>: No compatibility mode applies. You can use this choice in development scenarios or if you do not know the compatibility mode that you want to apply to schemas. Any new version added will be accepted without undergoing a compatibility check.</p> </li> <li> <p> <i>DISABLED</i>: This compatibility choice prevents versioning for a particular schema. You can use this choice to prevent future versioning of a schema.</p> </li> <li> <p> <i>BACKWARD</i>: This compatibility choice is recommended as it allows data receivers to read both the current and one previous schema version. This means that for instance, a new schema version cannot drop data fields or change the type of these fields, so they can't be read by readers using the previous version.</p> </li> <li> <p> <i>BACKWARD_ALL</i>: This compatibility choice allows data receivers to read both the current and all previous schema versions. You can use this choice when you need to delete fields or add optional fields, and check compatibility against all previous schema versions. </p> </li> <li> <p> <i>FORWARD</i>: This compatibility choice allows data receivers to read both the current and one next schema version, but not necessarily later versions. You can use this choice when you need to add fields or delete optional fields, but only check compatibility against the last schema version.</p> </li> <li> <p> <i>FORWARD_ALL</i>: This compatibility choice allows data receivers to read written by producers of any new registered schema. You can use this choice when you need to add fields or delete optional fields, and check compatibility against all previous schema versions.</p> </li> <li> <p> <i>FULL</i>: This compatibility choice allows data receivers to read data written by producers using the previous or next version of the schema, but not necessarily earlier or later versions. You can use this choice when you need to add or remove optional fields, but only check compatibility against the last schema version.</p> </li> <li> <p> <i>FULL_ALL</i>: This compatibility choice allows data receivers to read data written by producers using all previous schema versions. You can use this choice when you need to add or remove optional fields, and check compatibility against all previous schema versions.</p> </li> </ul>",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({
          description:
            'An optional description of the schema. If description is not provided, there will not be any automatic default value for this.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            'Amazon Web Services tags that contain a key value pair and may be searched by console, command line, or API. If specified, follows the Amazon Web Services tags-on-create pattern.',
        }),
      ]),
    ),
    SchemaDefinition: Type.Optional(
      Type.Intersect([
        SchemaDefinitionStringSchema,
        Type.Any({
          description:
            'The schema definition using the <code>DataFormat</code> setting for <code>SchemaName</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSchemaInput' },
)

export type CreateSchemaInput = Static<typeof CreateSchemaInputSchema>

export const PythonScriptSchema = Type.String({ ref: 'PythonScript' })

export type PythonScript = Static<typeof PythonScriptSchema>

export const ScalaCodeSchema = Type.String({ ref: 'ScalaCode' })

export type ScalaCode = Static<typeof ScalaCodeSchema>

export const CreateScriptResponseSchema = Type.Object(
  {
    PythonScript: Type.Optional(
      Type.Intersect([
        PythonScriptSchema,
        Type.Any({ description: 'The Python script generated from the DAG.' }),
      ]),
    ),
    ScalaCode: Type.Optional(
      Type.Intersect([
        ScalaCodeSchema,
        Type.Any({ description: 'The Scala code generated from the DAG.' }),
      ]),
    ),
  },
  { ref: 'CreateScriptResponse' },
)

export type CreateScriptResponse = Static<typeof CreateScriptResponseSchema>

export const CodeGenIdentifierSchema = Type.String({
  ref: 'CodeGenIdentifier',
  pattern: '[A-Za-z_][A-Za-z0-9_]*',
  minLength: 1,
  maxLength: 255,
})

export type CodeGenIdentifier = Static<typeof CodeGenIdentifierSchema>

export const CodeGenNodeTypeSchema = Type.String({ ref: 'CodeGenNodeType' })

export type CodeGenNodeType = Static<typeof CodeGenNodeTypeSchema>

export const CodeGenArgNameSchema = Type.String({ ref: 'CodeGenArgName' })

export type CodeGenArgName = Static<typeof CodeGenArgNameSchema>

export const CodeGenArgValueSchema = Type.String({ ref: 'CodeGenArgValue' })

export type CodeGenArgValue = Static<typeof CodeGenArgValueSchema>

export const CodeGenNodeArgSchema = Type.Object(
  {
    Name: Type.Intersect([
      CodeGenArgNameSchema,
      Type.Any({ description: 'The name of the argument or property.' }),
    ]),
    Value: Type.Intersect([
      CodeGenArgValueSchema,
      Type.Any({ description: 'The value of the argument or property.' }),
    ]),
    Param: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'True if the value is used as a parameter.' }),
      ]),
    ),
  },
  { ref: 'CodeGenNodeArg', description: 'An argument or property of a node.' },
)

export type CodeGenNodeArg = Static<typeof CodeGenNodeArgSchema>

export const CodeGenNodeArgsSchema = Type.Array(CodeGenNodeArgSchema, {
  ref: 'CodeGenNodeArgs',
  minItems: 0,
  maxItems: 50,
})

export type CodeGenNodeArgs = Static<typeof CodeGenNodeArgsSchema>

export const CodeGenNodeSchema = Type.Object(
  {
    Id: Type.Intersect([
      CodeGenIdentifierSchema,
      Type.Any({ description: "A node identifier that is unique within the node's graph." }),
    ]),
    NodeType: Type.Intersect([
      CodeGenNodeTypeSchema,
      Type.Any({ description: 'The type of node that this is.' }),
    ]),
    Args: Type.Intersect([
      CodeGenNodeArgsSchema,
      Type.Any({ description: 'Properties of the node, in the form of name-value pairs.' }),
    ]),
    LineNumber: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The line number of the node.' })]),
    ),
  },
  { ref: 'CodeGenNode', description: 'Represents a node in a directed acyclic graph (DAG)' },
)

export type CodeGenNode = Static<typeof CodeGenNodeSchema>

export const DagNodesSchema = Type.Array(CodeGenNodeSchema, { ref: 'DagNodes' })

export type DagNodes = Static<typeof DagNodesSchema>

export const CodeGenEdgeSchema = Type.Object(
  {
    Source: Type.Intersect([
      CodeGenIdentifierSchema,
      Type.Any({ description: 'The ID of the node at which the edge starts.' }),
    ]),
    Target: Type.Intersect([
      CodeGenIdentifierSchema,
      Type.Any({ description: 'The ID of the node at which the edge ends.' }),
    ]),
    TargetParameter: Type.Optional(
      Type.Intersect([CodeGenArgNameSchema, Type.Any({ description: 'The target of the edge.' })]),
    ),
  },
  {
    ref: 'CodeGenEdge',
    description: 'Represents a directional edge in a directed acyclic graph (DAG).',
  },
)

export type CodeGenEdge = Static<typeof CodeGenEdgeSchema>

export const DagEdgesSchema = Type.Array(CodeGenEdgeSchema, { ref: 'DagEdges' })

export type DagEdges = Static<typeof DagEdgesSchema>

export const LanguageSchema = Type.Union([Type.Literal('PYTHON'), Type.Literal('SCALA')], {
  ref: 'Language',
})

export type Language = Static<typeof LanguageSchema>

export const CreateScriptRequestSchema = Type.Object(
  {
    DagNodes: Type.Optional(
      Type.Intersect([
        DagNodesSchema,
        Type.Any({ description: 'A list of the nodes in the DAG.' }),
      ]),
    ),
    DagEdges: Type.Optional(
      Type.Intersect([
        DagEdgesSchema,
        Type.Any({ description: 'A list of the edges in the DAG.' }),
      ]),
    ),
    Language: Type.Optional(
      Type.Intersect([
        LanguageSchema,
        Type.Any({ description: 'The programming language of the resulting code from the DAG.' }),
      ]),
    ),
  },
  { ref: 'CreateScriptRequest' },
)

export type CreateScriptRequest = Static<typeof CreateScriptRequestSchema>

export const CreateSecurityConfigurationResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name assigned to the new security configuration.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The time at which the new security configuration was created.' }),
      ]),
    ),
  },
  { ref: 'CreateSecurityConfigurationResponse' },
)

export type CreateSecurityConfigurationResponse = Static<
  typeof CreateSecurityConfigurationResponseSchema
>

export const S3EncryptionModeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('SSE-KMS'), Type.Literal('SSE-S3')],
  { ref: 'S3EncryptionMode' },
)

export type S3EncryptionMode = Static<typeof S3EncryptionModeSchema>

export const KmsKeyArnSchema = Type.String({ ref: 'KmsKeyArn', pattern: 'arn:aws:kms:.*' })

export type KmsKeyArn = Static<typeof KmsKeyArnSchema>

export const S3EncryptionSchema = Type.Object(
  {
    S3EncryptionMode: Type.Optional(
      Type.Intersect([
        S3EncryptionModeSchema,
        Type.Any({ description: 'The encryption mode to use for Amazon S3 data.' }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the KMS key to be used to encrypt the data.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Encryption',
    description:
      'Specifies how Amazon Simple Storage Service (Amazon S3) data should be encrypted.',
  },
)

export type S3Encryption = Static<typeof S3EncryptionSchema>

export const S3EncryptionListSchema = Type.Array(S3EncryptionSchema, { ref: 'S3EncryptionList' })

export type S3EncryptionList = Static<typeof S3EncryptionListSchema>

export const CloudWatchEncryptionModeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('SSE-KMS')],
  { ref: 'CloudWatchEncryptionMode' },
)

export type CloudWatchEncryptionMode = Static<typeof CloudWatchEncryptionModeSchema>

export const CloudWatchEncryptionSchema = Type.Object(
  {
    CloudWatchEncryptionMode: Type.Optional(
      Type.Intersect([
        CloudWatchEncryptionModeSchema,
        Type.Any({ description: 'The encryption mode to use for CloudWatch data.' }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the KMS key to be used to encrypt the data.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchEncryption',
    description: 'Specifies how Amazon CloudWatch data should be encrypted.',
  },
)

export type CloudWatchEncryption = Static<typeof CloudWatchEncryptionSchema>

export const JobBookmarksEncryptionModeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('CSE-KMS')],
  { ref: 'JobBookmarksEncryptionMode' },
)

export type JobBookmarksEncryptionMode = Static<typeof JobBookmarksEncryptionModeSchema>

export const JobBookmarksEncryptionSchema = Type.Object(
  {
    JobBookmarksEncryptionMode: Type.Optional(
      Type.Intersect([
        JobBookmarksEncryptionModeSchema,
        Type.Any({ description: 'The encryption mode to use for job bookmarks data.' }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the KMS key to be used to encrypt the data.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobBookmarksEncryption',
    description: 'Specifies how job bookmark data should be encrypted.',
  },
)

export type JobBookmarksEncryption = Static<typeof JobBookmarksEncryptionSchema>

export const EncryptionConfigurationSchema = Type.Object(
  {
    S3Encryption: Type.Optional(
      Type.Intersect([
        S3EncryptionListSchema,
        Type.Any({
          description:
            'The encryption configuration for Amazon Simple Storage Service (Amazon S3) data.',
        }),
      ]),
    ),
    CloudWatchEncryption: Type.Optional(
      Type.Intersect([
        CloudWatchEncryptionSchema,
        Type.Any({ description: 'The encryption configuration for Amazon CloudWatch.' }),
      ]),
    ),
    JobBookmarksEncryption: Type.Optional(
      Type.Intersect([
        JobBookmarksEncryptionSchema,
        Type.Any({ description: 'The encryption configuration for job bookmarks.' }),
      ]),
    ),
  },
  { ref: 'EncryptionConfiguration', description: 'Specifies an encryption configuration.' },
)

export type EncryptionConfiguration = Static<typeof EncryptionConfigurationSchema>

export const CreateSecurityConfigurationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name for the new security configuration.' }),
    ]),
    EncryptionConfiguration: Type.Intersect([
      EncryptionConfigurationSchema,
      Type.Any({ description: 'The encryption configuration for the new security configuration.' }),
    ]),
  },
  { ref: 'CreateSecurityConfigurationRequest' },
)

export type CreateSecurityConfigurationRequest = Static<
  typeof CreateSecurityConfigurationRequestSchema
>

export const SessionStatusSchema = Type.Union(
  [
    Type.Literal('PROVISIONING'),
    Type.Literal('READY'),
    Type.Literal('FAILED'),
    Type.Literal('TIMEOUT'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'SessionStatus' },
)

export type SessionStatus = Static<typeof SessionStatusSchema>

export const OrchestrationRoleArnSchema = Type.String({
  ref: 'OrchestrationRoleArn',
  pattern: 'arn:aws[^:]*:iam::[0-9]*:role/.+',
  minLength: 20,
  maxLength: 2048,
})

export type OrchestrationRoleArn = Static<typeof OrchestrationRoleArnSchema>

export const SessionCommandSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            "Specifies the name of the SessionCommand. Can be 'glueetl' or 'gluestreaming'.",
        }),
      ]),
    ),
    PythonVersion: Type.Optional(
      Type.Intersect([
        PythonVersionStringSchema,
        Type.Any({
          description:
            'Specifies the Python version. The Python version indicates the version supported for jobs of type Spark.',
        }),
      ]),
    ),
  },
  { ref: 'SessionCommand', description: 'The <code>SessionCommand</code> that runs the job.' },
)

export type SessionCommand = Static<typeof SessionCommandSchema>

export const OrchestrationArgumentsValueSchema = Type.String({
  ref: 'OrchestrationArgumentsValue',
  minLength: 0,
  maxLength: 4096,
})

export type OrchestrationArgumentsValue = Static<typeof OrchestrationArgumentsValueSchema>

export const OrchestrationArgumentsMapSchema = Type.Record(
  Type.String(),
  OrchestrationArgumentsValueSchema,
  { ref: 'OrchestrationArgumentsMap', minProperties: 0, maxProperties: 75 },
)

export type OrchestrationArgumentsMap = Static<typeof OrchestrationArgumentsMapSchema>

export const DoubleValueSchema = Type.Number({ ref: 'DoubleValue' })

export type DoubleValue = Static<typeof DoubleValueSchema>

export const SessionSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The ID of the session.' })]),
    ),
    CreatedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The time and date when the session was created.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([SessionStatusSchema, Type.Any({ description: 'The session status. ' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The error message displayed during the session.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The description of the session.' }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        OrchestrationRoleArnSchema,
        Type.Any({
          description:
            'The name or Amazon Resource Name (ARN) of the IAM role associated with the Session.',
        }),
      ]),
    ),
    Command: Type.Optional(
      Type.Intersect([
        SessionCommandSchema,
        Type.Any({ description: 'The command object.See SessionCommand.' }),
      ]),
    ),
    DefaultArguments: Type.Optional(
      Type.Intersect([
        OrchestrationArgumentsMapSchema,
        Type.Any({ description: 'A map array of key-value pairs. Max is 75 pairs. ' }),
      ]),
    ),
    Connections: Type.Optional(
      Type.Intersect([
        ConnectionsListSchema,
        Type.Any({ description: 'The number of connections used for the session.' }),
      ]),
    ),
    Progress: Type.Optional(
      Type.Intersect([
        DoubleValueSchema,
        Type.Any({ description: 'The code execution progress of the session.' }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The number of Glue data processing units (DPUs) that can be allocated when the job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB memory. ',
        }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the SecurityConfiguration structure to be used with the session.',
        }),
      ]),
    ),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            'The Glue version determines the versions of Apache Spark and Python that Glue supports. The GlueVersion must be greater than 2.0.',
        }),
      ]),
    ),
  },
  {
    ref: 'Session',
    description: 'The period in which a remote Spark runtime environment is running.',
  },
)

export type Session = Static<typeof SessionSchema>

export const CreateSessionResponseSchema = Type.Object(
  {
    Session: Type.Optional(
      Type.Intersect([
        SessionSchema,
        Type.Any({ description: 'Returns the session object in the response.' }),
      ]),
    ),
  },
  { ref: 'CreateSessionResponse' },
)

export type CreateSessionResponse = Static<typeof CreateSessionResponseSchema>

export const CreateSessionRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The ID of the session request. ' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The description of the session. ' }),
      ]),
    ),
    Role: Type.Intersect([
      OrchestrationRoleArnSchema,
      Type.Any({ description: 'The IAM Role ARN ' }),
    ]),
    Command: Type.Intersect([
      SessionCommandSchema,
      Type.Any({ description: 'The <code>SessionCommand</code> that runs the job. ' }),
    ]),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            ' The number of minutes before session times out. Default for Spark ETL jobs is 48 hours (2880 minutes), the maximum session lifetime for this job type. Consult the documentation for other job types. ',
        }),
      ]),
    ),
    IdleTimeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            ' The number of minutes when idle before session times out. Default for Spark ETL jobs is value of Timeout. Consult the documentation for other job types. ',
        }),
      ]),
    ),
    DefaultArguments: Type.Optional(
      Type.Intersect([
        OrchestrationArgumentsMapSchema,
        Type.Any({ description: 'A map array of key-value pairs. Max is 75 pairs. ' }),
      ]),
    ),
    Connections: Type.Optional(
      Type.Intersect([
        ConnectionsListSchema,
        Type.Any({ description: 'The number of connections to use for the session. ' }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The number of Glue data processing units (DPUs) that can be allocated when the job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB memory. ',
        }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of workers of a defined <code>WorkerType</code> to use for the session. ',
        }),
      ]),
    ),
    WorkerType: Type.Optional(
      Type.Intersect([
        WorkerTypeSchema,
        Type.Any({
          description:
            '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, or G.8X for Spark jobs. Accepts the value Z.2X for Ray notebooks.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
        }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the SecurityConfiguration structure to be used with the session ',
        }),
      ]),
    ),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            'The Glue version determines the versions of Apache Spark and Python that Glue supports. The GlueVersion must be greater than 2.0. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'The map of key value pairs (tags) belonging to the session.' }),
      ]),
    ),
    RequestOrigin: Type.Optional(
      Type.Intersect([
        OrchestrationNameStringSchema,
        Type.Any({ description: 'The origin of the request. ' }),
      ]),
    ),
  },
  { ref: 'CreateSessionRequest', description: 'Request to create a new session.' },
)

export type CreateSessionRequest = Static<typeof CreateSessionRequestSchema>

export const CreateTableResponseSchema = Type.Object({}, { ref: 'CreateTableResponse' })

export type CreateTableResponse = Static<typeof CreateTableResponseSchema>

export const NonNegativeIntegerSchema = Type.Integer({ ref: 'NonNegativeInteger', minimum: 0 })

export type NonNegativeInteger = Static<typeof NonNegativeIntegerSchema>

export const ViewTextStringSchema = Type.String({ ref: 'ViewTextString', maxLength: 409600 })

export type ViewTextString = Static<typeof ViewTextStringSchema>

export const TableTypeStringSchema = Type.String({ ref: 'TableTypeString', maxLength: 255 })

export type TableTypeString = Static<typeof TableTypeStringSchema>

export const TableIdentifierSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({ description: 'The ID of the Data Catalog in which the table resides.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The name of the catalog database that contains the target table.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the target table.' }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'Region of the target table.' })]),
    ),
  },
  {
    ref: 'TableIdentifier',
    description: 'A structure that describes a target table for resource linking.',
  },
)

export type TableIdentifier = Static<typeof TableIdentifierSchema>

export const TableInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The table name. For Hive compatibility, this is folded to lowercase when it is stored.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the table.' }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The table owner. Included for Apache Hive compatibility. Not used in the normal course of Glue operations.',
        }),
      ]),
    ),
    LastAccessTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time that the table was accessed.' }),
      ]),
    ),
    LastAnalyzedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The last time that column statistics were computed for this table.',
        }),
      ]),
    ),
    Retention: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({ description: 'The retention time for this table.' }),
      ]),
    ),
    StorageDescriptor: Type.Optional(
      Type.Intersect([
        StorageDescriptorSchema,
        Type.Any({
          description:
            'A storage descriptor containing information about the physical storage of this table.',
        }),
      ]),
    ),
    PartitionKeys: Type.Optional(
      Type.Intersect([
        ColumnListSchema,
        Type.Any({
          description:
            '<p>A list of columns by which the table is partitioned. Only primitive types are supported as partition keys.</p> <p>When you create a table used by Amazon Athena, and you do not specify any <code>partitionKeys</code>, you must at least set the value of <code>partitionKeys</code> to an empty list. For example:</p> <p> <code>"PartitionKeys": []</code> </p>',
        }),
      ]),
    ),
    ViewOriginalText: Type.Optional(
      Type.Intersect([
        ViewTextStringSchema,
        Type.Any({
          description:
            'Included for Apache Hive compatibility. Not used in the normal course of Glue operations. If the table is a <code>VIRTUAL_VIEW</code>, certain Athena configuration encoded in base64.',
        }),
      ]),
    ),
    ViewExpandedText: Type.Optional(
      Type.Intersect([
        ViewTextStringSchema,
        Type.Any({
          description:
            'Included for Apache Hive compatibility. Not used in the normal course of Glue operations.',
        }),
      ]),
    ),
    TableType: Type.Optional(
      Type.Intersect([
        TableTypeStringSchema,
        Type.Any({
          description:
            '<p>The type of this table. Glue will create tables with the <code>EXTERNAL_TABLE</code> type. Other services, such as Athena, may create tables with additional table types. </p> <p>Glue related table types:</p> <dl> <dt>EXTERNAL_TABLE</dt> <dd> <p>Hive compatible attribute - indicates a non-Hive managed table.</p> </dd> <dt>GOVERNED</dt> <dd> <p>Used by Lake Formation. The Glue Data Catalog understands <code>GOVERNED</code>.</p> </dd> </dl>',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description: 'These key-value pairs define properties associated with the table.',
        }),
      ]),
    ),
    TargetTable: Type.Optional(
      Type.Intersect([
        TableIdentifierSchema,
        Type.Any({
          description:
            'A <code>TableIdentifier</code> structure that describes a target table for resource linking.',
        }),
      ]),
    ),
  },
  { ref: 'TableInput', description: 'A structure used to define a table.' },
)

export type TableInput = Static<typeof TableInputSchema>

export const PartitionIndexListSchema = Type.Array(PartitionIndexSchema, {
  ref: 'PartitionIndexList',
  maxItems: 3,
})

export type PartitionIndexList = Static<typeof PartitionIndexListSchema>

export const MetadataOperationSchema = Type.Literal('CREATE', { ref: 'MetadataOperation' })

export type MetadataOperation = Static<typeof MetadataOperationSchema>

export const IcebergInputSchema = Type.Object(
  {
    MetadataOperation: Type.Intersect([
      MetadataOperationSchema,
      Type.Any({
        description: 'A required metadata operation. Can only be set to <code>CREATE</code>.',
      }),
    ]),
    Version: Type.Optional(
      Type.Intersect([
        VersionStringSchema,
        Type.Any({ description: 'The table version for the Iceberg table. Defaults to 2.' }),
      ]),
    ),
  },
  {
    ref: 'IcebergInput',
    description:
      'A structure that defines an Apache Iceberg metadata table to create in the catalog.',
  },
)

export type IcebergInput = Static<typeof IcebergInputSchema>

export const OpenTableFormatInputSchema = Type.Object(
  {
    IcebergInput: Type.Optional(
      Type.Intersect([
        IcebergInputSchema,
        Type.Any({
          description:
            'Specifies an <code>IcebergInput</code> structure that defines an Apache Iceberg metadata table.',
        }),
      ]),
    ),
  },
  { ref: 'OpenTableFormatInput', description: 'A structure representing an open format table.' },
)

export type OpenTableFormatInput = Static<typeof OpenTableFormatInputSchema>

export const CreateTableRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog in which to create the <code>Table</code>. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The catalog database in which to create the new table. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    TableInput: Type.Intersect([
      TableInputSchema,
      Type.Any({
        description:
          'The <code>TableInput</code> object that defines the metadata table to create in the catalog.',
      }),
    ]),
    PartitionIndexes: Type.Optional(
      Type.Intersect([
        PartitionIndexListSchema,
        Type.Any({
          description:
            'A list of partition indexes, <code>PartitionIndex</code> structures, to create in the table.',
        }),
      ]),
    ),
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdStringSchema,
        Type.Any({ description: 'The ID of the transaction.' }),
      ]),
    ),
    OpenTableFormatInput: Type.Optional(
      Type.Intersect([
        OpenTableFormatInputSchema,
        Type.Any({
          description:
            'Specifies an <code>OpenTableFormatInput</code> structure when creating an open format table.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTableRequest' },
)

export type CreateTableRequest = Static<typeof CreateTableRequestSchema>

export const CreateTriggerResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the trigger.' })]),
    ),
  },
  { ref: 'CreateTriggerResponse' },
)

export type CreateTriggerResponse = Static<typeof CreateTriggerResponseSchema>

export const CreateTriggerRequestSchema = Type.Object(
  {
    Name: Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the trigger.' })]),
    WorkflowName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the workflow associated with the trigger.' }),
      ]),
    ),
    Type: Type.Intersect([
      TriggerTypeSchema,
      Type.Any({ description: 'The type of the new trigger.' }),
    ]),
    Schedule: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.</p> <p>This field is required when the trigger type is SCHEDULED.</p>',
        }),
      ]),
    ),
    Predicate: Type.Optional(
      Type.Intersect([
        PredicateSchema,
        Type.Any({
          description:
            '<p>A predicate to specify when the new trigger should fire.</p> <p>This field is required when the trigger type is <code>CONDITIONAL</code>.</p>',
        }),
      ]),
    ),
    Actions: Type.Intersect([
      ActionListSchema,
      Type.Any({ description: 'The actions initiated by this trigger when it fires.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the new trigger.' }),
      ]),
    ),
    StartOnCreation: Type.Optional(
      Type.Intersect([
        BooleanValueSchema,
        Type.Any({
          description:
            'Set to <code>true</code> to start <code>SCHEDULED</code> and <code>CONDITIONAL</code> triggers when created. True is not supported for <code>ON_DEMAND</code> triggers.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            'The tags to use with this trigger. You may use tags to limit access to the trigger. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide. ',
        }),
      ]),
    ),
    EventBatchingCondition: Type.Optional(
      Type.Intersect([
        EventBatchingConditionSchema,
        Type.Any({
          description:
            'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTriggerRequest' },
)

export type CreateTriggerRequest = Static<typeof CreateTriggerRequestSchema>

export const CreateUserDefinedFunctionResponseSchema = Type.Object(
  {},
  { ref: 'CreateUserDefinedFunctionResponse' },
)

export type CreateUserDefinedFunctionResponse = Static<
  typeof CreateUserDefinedFunctionResponseSchema
>

export const PrincipalTypeSchema = Type.Union(
  [Type.Literal('USER'), Type.Literal('ROLE'), Type.Literal('GROUP')],
  { ref: 'PrincipalType' },
)

export type PrincipalType = Static<typeof PrincipalTypeSchema>

export const ResourceTypeSchema = Type.Union(
  [Type.Literal('JAR'), Type.Literal('FILE'), Type.Literal('ARCHIVE')],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ResourceUriSchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([ResourceTypeSchema, Type.Any({ description: 'The type of the resource.' })]),
    ),
    Uri: Type.Optional(
      Type.Intersect([URISchema, Type.Any({ description: 'The URI for accessing the resource.' })]),
    ),
  },
  { ref: 'ResourceUri', description: 'The URIs for function resources.' },
)

export type ResourceUri = Static<typeof ResourceUriSchema>

export const ResourceUriListSchema = Type.Array(ResourceUriSchema, {
  ref: 'ResourceUriList',
  minItems: 0,
  maxItems: 1000,
})

export type ResourceUriList = Static<typeof ResourceUriListSchema>

export const UserDefinedFunctionInputSchema = Type.Object(
  {
    FunctionName: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the function.' })]),
    ),
    ClassName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The Java class that contains the function code.' }),
      ]),
    ),
    OwnerName: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The owner of the function.' })]),
    ),
    OwnerType: Type.Optional(
      Type.Intersect([PrincipalTypeSchema, Type.Any({ description: 'The owner type.' })]),
    ),
    ResourceUris: Type.Optional(
      Type.Intersect([
        ResourceUriListSchema,
        Type.Any({ description: 'The resource URIs for the function.' }),
      ]),
    ),
  },
  {
    ref: 'UserDefinedFunctionInput',
    description: 'A structure used to create or update a user-defined function.',
  },
)

export type UserDefinedFunctionInput = Static<typeof UserDefinedFunctionInputSchema>

export const CreateUserDefinedFunctionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog in which to create the function. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the catalog database in which to create the function.',
      }),
    ]),
    FunctionInput: Type.Intersect([
      UserDefinedFunctionInputSchema,
      Type.Any({
        description:
          'A <code>FunctionInput</code> object that defines the function to create in the Data Catalog.',
      }),
    ]),
  },
  { ref: 'CreateUserDefinedFunctionRequest' },
)

export type CreateUserDefinedFunctionRequest = Static<typeof CreateUserDefinedFunctionRequestSchema>

export const CreateWorkflowResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The name of the workflow which was provided as part of the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWorkflowResponse' },
)

export type CreateWorkflowResponse = Static<typeof CreateWorkflowResponseSchema>

export const CreateWorkflowRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name to be assigned to the workflow. It should be unique within your account.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A description of the workflow.' }),
      ]),
    ),
    DefaultRunProperties: Type.Optional(
      Type.Intersect([
        WorkflowRunPropertiesSchema,
        Type.Any({
          description:
            'A collection of properties to be used as part of each execution of the workflow.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'The tags to be used with this workflow.' }),
      ]),
    ),
    MaxConcurrentRuns: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWorkflowRequest' },
)

export type CreateWorkflowRequest = Static<typeof CreateWorkflowRequestSchema>

export const DeleteBlueprintResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'Returns the name of the blueprint that was deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteBlueprintResponse' },
)

export type DeleteBlueprintResponse = Static<typeof DeleteBlueprintResponseSchema>

export const DeleteBlueprintRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the blueprint to delete.' }),
    ]),
  },
  { ref: 'DeleteBlueprintRequest' },
)

export type DeleteBlueprintRequest = Static<typeof DeleteBlueprintRequestSchema>

export const DeleteClassifierResponseSchema = Type.Object({}, { ref: 'DeleteClassifierResponse' })

export type DeleteClassifierResponse = Static<typeof DeleteClassifierResponseSchema>

export const DeleteClassifierRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the classifier to remove.' }),
    ]),
  },
  { ref: 'DeleteClassifierRequest' },
)

export type DeleteClassifierRequest = Static<typeof DeleteClassifierRequestSchema>

export const DeleteColumnStatisticsForPartitionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteColumnStatisticsForPartitionResponse' },
)

export type DeleteColumnStatisticsForPartitionResponse = Static<
  typeof DeleteColumnStatisticsForPartitionResponseSchema
>

export const DeleteColumnStatisticsForPartitionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the catalog database where the partitions reside.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: "The name of the partitions' table." }),
    ]),
    PartitionValues: Type.Intersect([
      ValueStringListSchema,
      Type.Any({ description: 'A list of partition values identifying the partition.' }),
    ]),
    ColumnName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the column.' }),
    ]),
  },
  { ref: 'DeleteColumnStatisticsForPartitionRequest' },
)

export type DeleteColumnStatisticsForPartitionRequest = Static<
  typeof DeleteColumnStatisticsForPartitionRequestSchema
>

export const DeleteColumnStatisticsForTableResponseSchema = Type.Object(
  {},
  { ref: 'DeleteColumnStatisticsForTableResponse' },
)

export type DeleteColumnStatisticsForTableResponse = Static<
  typeof DeleteColumnStatisticsForTableResponseSchema
>

export const DeleteColumnStatisticsForTableRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the catalog database where the partitions reside.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: "The name of the partitions' table." }),
    ]),
    ColumnName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the column.' }),
    ]),
  },
  { ref: 'DeleteColumnStatisticsForTableRequest' },
)

export type DeleteColumnStatisticsForTableRequest = Static<
  typeof DeleteColumnStatisticsForTableRequestSchema
>

export const DeleteConnectionResponseSchema = Type.Object({}, { ref: 'DeleteConnectionResponse' })

export type DeleteConnectionResponse = Static<typeof DeleteConnectionResponseSchema>

export const DeleteConnectionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    ConnectionName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the connection to delete.' }),
    ]),
  },
  { ref: 'DeleteConnectionRequest' },
)

export type DeleteConnectionRequest = Static<typeof DeleteConnectionRequestSchema>

export const DeleteCrawlerResponseSchema = Type.Object({}, { ref: 'DeleteCrawlerResponse' })

export type DeleteCrawlerResponse = Static<typeof DeleteCrawlerResponseSchema>

export const DeleteCrawlerRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the crawler to remove.' }),
    ]),
  },
  { ref: 'DeleteCrawlerRequest' },
)

export type DeleteCrawlerRequest = Static<typeof DeleteCrawlerRequestSchema>

export const CrawlerRunningExceptionSchema = Type.Any({ ref: 'CrawlerRunningException' })

export type CrawlerRunningException = Static<typeof CrawlerRunningExceptionSchema>

export const SchedulerTransitioningExceptionSchema = Type.Any({
  ref: 'SchedulerTransitioningException',
})

export type SchedulerTransitioningException = Static<typeof SchedulerTransitioningExceptionSchema>

export const DeleteCustomEntityTypeResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the custom pattern you deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteCustomEntityTypeResponse' },
)

export type DeleteCustomEntityTypeResponse = Static<typeof DeleteCustomEntityTypeResponseSchema>

export const DeleteCustomEntityTypeRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the custom pattern that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteCustomEntityTypeRequest' },
)

export type DeleteCustomEntityTypeRequest = Static<typeof DeleteCustomEntityTypeRequestSchema>

export const DeleteDataQualityRulesetResponseSchema = Type.Object(
  {},
  { ref: 'DeleteDataQualityRulesetResponse' },
)

export type DeleteDataQualityRulesetResponse = Static<typeof DeleteDataQualityRulesetResponseSchema>

export const DeleteDataQualityRulesetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'A name for the data quality ruleset.' }),
    ]),
  },
  { ref: 'DeleteDataQualityRulesetRequest' },
)

export type DeleteDataQualityRulesetRequest = Static<typeof DeleteDataQualityRulesetRequestSchema>

export const DeleteDatabaseResponseSchema = Type.Object({}, { ref: 'DeleteDatabaseResponse' })

export type DeleteDatabaseResponse = Static<typeof DeleteDatabaseResponseSchema>

export const DeleteDatabaseRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog in which the database resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the database to delete. For Hive compatibility, this must be all lowercase.',
      }),
    ]),
  },
  { ref: 'DeleteDatabaseRequest' },
)

export type DeleteDatabaseRequest = Static<typeof DeleteDatabaseRequestSchema>

export const DeleteDevEndpointResponseSchema = Type.Object({}, { ref: 'DeleteDevEndpointResponse' })

export type DeleteDevEndpointResponse = Static<typeof DeleteDevEndpointResponseSchema>

export const DeleteDevEndpointRequestSchema = Type.Object(
  {
    EndpointName: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The name of the <code>DevEndpoint</code>.' }),
    ]),
  },
  { ref: 'DeleteDevEndpointRequest' },
)

export type DeleteDevEndpointRequest = Static<typeof DeleteDevEndpointRequestSchema>

export const DeleteJobResponseSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the job definition that was deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteJobResponse' },
)

export type DeleteJobResponse = Static<typeof DeleteJobResponseSchema>

export const DeleteJobRequestSchema = Type.Object(
  {
    JobName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the job definition to delete.' }),
    ]),
  },
  { ref: 'DeleteJobRequest' },
)

export type DeleteJobRequest = Static<typeof DeleteJobRequestSchema>

export const DeleteMLTransformResponseSchema = Type.Object(
  {
    TransformId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique identifier of the transform that was deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteMLTransformResponse' },
)

export type DeleteMLTransformResponse = Static<typeof DeleteMLTransformResponseSchema>

export const DeleteMLTransformRequestSchema = Type.Object(
  {
    TransformId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'The unique identifier of the transform to delete.' }),
    ]),
  },
  { ref: 'DeleteMLTransformRequest' },
)

export type DeleteMLTransformRequest = Static<typeof DeleteMLTransformRequestSchema>

export const DeletePartitionResponseSchema = Type.Object({}, { ref: 'DeletePartitionResponse' })

export type DeletePartitionResponse = Static<typeof DeletePartitionResponseSchema>

export const DeletePartitionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the partition to be deleted resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the catalog database in which the table in question resides.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the table that contains the partition to be deleted.' }),
    ]),
    PartitionValues: Type.Intersect([
      ValueStringListSchema,
      Type.Any({ description: 'The values that define the partition.' }),
    ]),
  },
  { ref: 'DeletePartitionRequest' },
)

export type DeletePartitionRequest = Static<typeof DeletePartitionRequestSchema>

export const DeletePartitionIndexResponseSchema = Type.Object(
  {},
  { ref: 'DeletePartitionIndexResponse' },
)

export type DeletePartitionIndexResponse = Static<typeof DeletePartitionIndexResponseSchema>

export const DeletePartitionIndexRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({ description: 'The catalog ID where the table resides.' }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'Specifies the name of a database from which you want to delete a partition index.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'Specifies the name of a table from which you want to delete a partition index.',
      }),
    ]),
    IndexName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the partition index to be deleted.' }),
    ]),
  },
  { ref: 'DeletePartitionIndexRequest' },
)

export type DeletePartitionIndexRequest = Static<typeof DeletePartitionIndexRequestSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const RegistryStatusSchema = Type.Union(
  [Type.Literal('AVAILABLE'), Type.Literal('DELETING')],
  { ref: 'RegistryStatus' },
)

export type RegistryStatus = Static<typeof RegistryStatusSchema>

export const DeleteRegistryResponseSchema = Type.Object(
  {
    RegistryName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the registry being deleted.' }),
      ]),
    ),
    RegistryArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the registry being deleted.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RegistryStatusSchema,
        Type.Any({
          description:
            'The status of the registry. A successful operation will return the <code>Deleting</code> status.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteRegistryResponse' },
)

export type DeleteRegistryResponse = Static<typeof DeleteRegistryResponseSchema>

export const DeleteRegistryInputSchema = Type.Object(
  {
    RegistryId: Type.Intersect([
      RegistryIdSchema,
      Type.Any({
        description:
          'This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
      }),
    ]),
  },
  { ref: 'DeleteRegistryInput' },
)

export type DeleteRegistryInput = Static<typeof DeleteRegistryInputSchema>

export const DeleteResourcePolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyResponse' },
)

export type DeleteResourcePolicyResponse = Static<typeof DeleteResourcePolicyResponseSchema>

export const DeleteResourcePolicyRequestSchema = Type.Object(
  {
    PolicyHashCondition: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The hash value returned when this policy was set.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({
          description: 'The ARN of the Glue resource for the resource policy to be deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteResourcePolicyRequest' },
)

export type DeleteResourcePolicyRequest = Static<typeof DeleteResourcePolicyRequestSchema>

export const ConditionCheckFailureExceptionSchema = Type.Any({
  ref: 'ConditionCheckFailureException',
})

export type ConditionCheckFailureException = Static<typeof ConditionCheckFailureExceptionSchema>

export const DeleteSchemaResponseSchema = Type.Object(
  {
    SchemaArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the schema being deleted.' }),
      ]),
    ),
    SchemaName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the schema being deleted.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([SchemaStatusSchema, Type.Any({ description: 'The status of the schema.' })]),
    ),
  },
  { ref: 'DeleteSchemaResponse' },
)

export type DeleteSchemaResponse = Static<typeof DeleteSchemaResponseSchema>

export const DeleteSchemaInputSchema = Type.Object(
  {
    SchemaId: Type.Intersect([
      SchemaIdSchema,
      Type.Any({
        description:
          'This is a wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
      }),
    ]),
  },
  { ref: 'DeleteSchemaInput' },
)

export type DeleteSchemaInput = Static<typeof DeleteSchemaInputSchema>

export const ErrorCodeStringSchema = Type.String({ ref: 'ErrorCodeString' })

export type ErrorCodeString = Static<typeof ErrorCodeStringSchema>

export const ErrorMessageStringSchema = Type.String({ ref: 'ErrorMessageString' })

export type ErrorMessageString = Static<typeof ErrorMessageStringSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeStringSchema,
        Type.Any({ description: 'The error code for an error.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageStringSchema,
        Type.Any({ description: 'The error message for an error.' }),
      ]),
    ),
  },
  { ref: 'ErrorDetails', description: 'An object containing error details.' },
)

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const SchemaVersionErrorItemSchema = Type.Object(
  {
    VersionNumber: Type.Optional(
      Type.Intersect([
        VersionLongNumberSchema,
        Type.Any({ description: 'The version number of the schema.' }),
      ]),
    ),
    ErrorDetails: Type.Optional(
      Type.Intersect([
        ErrorDetailsSchema,
        Type.Any({ description: 'The details of the error for the schema version.' }),
      ]),
    ),
  },
  {
    ref: 'SchemaVersionErrorItem',
    description: 'An object that contains the error details for an operation on a schema version.',
  },
)

export type SchemaVersionErrorItem = Static<typeof SchemaVersionErrorItemSchema>

export const SchemaVersionErrorListSchema = Type.Array(SchemaVersionErrorItemSchema, {
  ref: 'SchemaVersionErrorList',
})

export type SchemaVersionErrorList = Static<typeof SchemaVersionErrorListSchema>

export const DeleteSchemaVersionsResponseSchema = Type.Object(
  {
    SchemaVersionErrors: Type.Optional(
      Type.Intersect([
        SchemaVersionErrorListSchema,
        Type.Any({
          description:
            'A list of <code>SchemaVersionErrorItem</code> objects, each containing an error and schema version.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteSchemaVersionsResponse' },
)

export type DeleteSchemaVersionsResponse = Static<typeof DeleteSchemaVersionsResponseSchema>

export const VersionsStringSchema = Type.String({
  ref: 'VersionsString',
  pattern: '[1-9][0-9]*|[1-9][0-9]*-[1-9][0-9]*',
  minLength: 1,
  maxLength: 100000,
})

export type VersionsString = Static<typeof VersionsStringSchema>

export const DeleteSchemaVersionsInputSchema = Type.Object(
  {
    SchemaId: Type.Intersect([
      SchemaIdSchema,
      Type.Any({
        description:
          'This is a wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
      }),
    ]),
    Versions: Type.Intersect([
      VersionsStringSchema,
      Type.Any({
        description:
          '<p>A version range may be supplied which may be of the format:</p> <ul> <li> <p>a single version number, 5</p> </li> <li> <p>a range, 5-8 : deletes versions 5, 6, 7, 8</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'DeleteSchemaVersionsInput' },
)

export type DeleteSchemaVersionsInput = Static<typeof DeleteSchemaVersionsInputSchema>

export const DeleteSecurityConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteSecurityConfigurationResponse' },
)

export type DeleteSecurityConfigurationResponse = Static<
  typeof DeleteSecurityConfigurationResponseSchema
>

export const DeleteSecurityConfigurationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the security configuration to delete.' }),
    ]),
  },
  { ref: 'DeleteSecurityConfigurationRequest' },
)

export type DeleteSecurityConfigurationRequest = Static<
  typeof DeleteSecurityConfigurationRequestSchema
>

export const DeleteSessionResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'Returns the ID of the deleted session.' }),
      ]),
    ),
  },
  { ref: 'DeleteSessionResponse' },
)

export type DeleteSessionResponse = Static<typeof DeleteSessionResponseSchema>

export const DeleteSessionRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The ID of the session to be deleted.' }),
    ]),
    RequestOrigin: Type.Optional(
      Type.Intersect([
        OrchestrationNameStringSchema,
        Type.Any({ description: 'The name of the origin of the delete session request.' }),
      ]),
    ),
  },
  { ref: 'DeleteSessionRequest' },
)

export type DeleteSessionRequest = Static<typeof DeleteSessionRequestSchema>

export const DeleteTableResponseSchema = Type.Object({}, { ref: 'DeleteTableResponse' })

export type DeleteTableResponse = Static<typeof DeleteTableResponseSchema>

export const DeleteTableRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the catalog database in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the table to be deleted. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdStringSchema,
        Type.Any({ description: 'The transaction ID at which to delete the table contents.' }),
      ]),
    ),
  },
  { ref: 'DeleteTableRequest' },
)

export type DeleteTableRequest = Static<typeof DeleteTableRequestSchema>

export const DeleteTableVersionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteTableVersionResponse' },
)

export type DeleteTableVersionResponse = Static<typeof DeleteTableVersionResponseSchema>

export const DeleteTableVersionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the table. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    VersionId: Type.Intersect([
      VersionStringSchema,
      Type.Any({
        description:
          'The ID of the table version to be deleted. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1.',
      }),
    ]),
  },
  { ref: 'DeleteTableVersionRequest' },
)

export type DeleteTableVersionRequest = Static<typeof DeleteTableVersionRequestSchema>

export const DeleteTriggerResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the trigger that was deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteTriggerResponse' },
)

export type DeleteTriggerResponse = Static<typeof DeleteTriggerResponseSchema>

export const DeleteTriggerRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the trigger to delete.' }),
    ]),
  },
  { ref: 'DeleteTriggerRequest' },
)

export type DeleteTriggerRequest = Static<typeof DeleteTriggerRequestSchema>

export const DeleteUserDefinedFunctionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteUserDefinedFunctionResponse' },
)

export type DeleteUserDefinedFunctionResponse = Static<
  typeof DeleteUserDefinedFunctionResponseSchema
>

export const DeleteUserDefinedFunctionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the function to be deleted is located. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the catalog database where the function is located.' }),
    ]),
    FunctionName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the function definition to be deleted.' }),
    ]),
  },
  { ref: 'DeleteUserDefinedFunctionRequest' },
)

export type DeleteUserDefinedFunctionRequest = Static<typeof DeleteUserDefinedFunctionRequestSchema>

export const DeleteWorkflowResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'Name of the workflow specified in input.' }),
      ]),
    ),
  },
  { ref: 'DeleteWorkflowResponse' },
)

export type DeleteWorkflowResponse = Static<typeof DeleteWorkflowResponseSchema>

export const DeleteWorkflowRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the workflow to be deleted.' }),
    ]),
  },
  { ref: 'DeleteWorkflowRequest' },
)

export type DeleteWorkflowRequest = Static<typeof DeleteWorkflowRequestSchema>

export const GetBlueprintResponseSchema = Type.Object(
  {
    Blueprint: Type.Optional(
      Type.Intersect([
        BlueprintSchema,
        Type.Any({ description: 'Returns a <code>Blueprint</code> object.' }),
      ]),
    ),
  },
  { ref: 'GetBlueprintResponse' },
)

export type GetBlueprintResponse = Static<typeof GetBlueprintResponseSchema>

export const GetBlueprintRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the blueprint.' }),
    ]),
    IncludeBlueprint: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Specifies whether or not to include the blueprint in the response.',
        }),
      ]),
    ),
    IncludeParameterSpec: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Specifies whether or not to include the parameter specification.',
        }),
      ]),
    ),
  },
  { ref: 'GetBlueprintRequest' },
)

export type GetBlueprintRequest = Static<typeof GetBlueprintRequestSchema>

export const BlueprintRunStateSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('ROLLING_BACK'),
  ],
  { ref: 'BlueprintRunState' },
)

export type BlueprintRunState = Static<typeof BlueprintRunStateSchema>

export const MessageStringSchema = Type.String({ ref: 'MessageString' })

export type MessageString = Static<typeof MessageStringSchema>

export const BlueprintParametersSchema = Type.String({
  ref: 'BlueprintParameters',
  minLength: 1,
  maxLength: 131072,
})

export type BlueprintParameters = Static<typeof BlueprintParametersSchema>

export const OrchestrationIAMRoleArnSchema = Type.String({
  ref: 'OrchestrationIAMRoleArn',
  pattern: 'arn:aws[^:]*:iam::[0-9]*:role/.+',
  minLength: 1,
  maxLength: 1024,
})

export type OrchestrationIAMRoleArn = Static<typeof OrchestrationIAMRoleArnSchema>

export const BlueprintRunSchema = Type.Object(
  {
    BlueprintName: Type.Optional(
      Type.Intersect([
        OrchestrationNameStringSchema,
        Type.Any({ description: 'The name of the blueprint.' }),
      ]),
    ),
    RunId: Type.Optional(
      Type.Intersect([
        IdStringSchema,
        Type.Any({ description: 'The run ID for this blueprint run.' }),
      ]),
    ),
    WorkflowName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of a workflow that is created as a result of a successful blueprint run. If a blueprint run has an error, there will not be a workflow created.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        BlueprintRunStateSchema,
        Type.Any({
          description:
            '<p>The state of the blueprint run. Possible values are:</p> <ul> <li> <p>Running — The blueprint run is in progress.</p> </li> <li> <p>Succeeded — The blueprint run completed successfully.</p> </li> <li> <p>Failed — The blueprint run failed and rollback is complete.</p> </li> <li> <p>Rolling Back — The blueprint run failed and rollback is in progress.</p> </li> </ul>',
        }),
      ]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The date and time that the blueprint run started.' }),
      ]),
    ),
    CompletedOn: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The date and time that the blueprint run completed.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        MessageStringSchema,
        Type.Any({
          description: 'Indicates any errors that are seen while running the blueprint.',
        }),
      ]),
    ),
    RollbackErrorMessage: Type.Optional(
      Type.Intersect([
        MessageStringSchema,
        Type.Any({
          description:
            'If there are any errors while creating the entities of a workflow, we try to roll back the created entities until that point and delete them. This attribute indicates the errors seen while trying to delete the entities that are created.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        BlueprintParametersSchema,
        Type.Any({
          description:
            'The blueprint parameters as a string. You will have to provide a value for each key that is required from the parameter spec that is defined in the <code>Blueprint$ParameterSpec</code>.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        OrchestrationIAMRoleArnSchema,
        Type.Any({
          description:
            'The role ARN. This role will be assumed by the Glue service and will be used to create the workflow and other entities of a workflow.',
        }),
      ]),
    ),
  },
  { ref: 'BlueprintRun', description: 'The details of a blueprint run.' },
)

export type BlueprintRun = Static<typeof BlueprintRunSchema>

export const GetBlueprintRunResponseSchema = Type.Object(
  {
    BlueprintRun: Type.Optional(
      Type.Intersect([
        BlueprintRunSchema,
        Type.Any({ description: 'Returns a <code>BlueprintRun</code> object.' }),
      ]),
    ),
  },
  { ref: 'GetBlueprintRunResponse' },
)

export type GetBlueprintRunResponse = Static<typeof GetBlueprintRunResponseSchema>

export const GetBlueprintRunRequestSchema = Type.Object(
  {
    BlueprintName: Type.Intersect([
      OrchestrationNameStringSchema,
      Type.Any({ description: 'The name of the blueprint.' }),
    ]),
    RunId: Type.Intersect([
      IdStringSchema,
      Type.Any({ description: 'The run ID for the blueprint run you want to retrieve.' }),
    ]),
  },
  { ref: 'GetBlueprintRunRequest' },
)

export type GetBlueprintRunRequest = Static<typeof GetBlueprintRunRequestSchema>

export const BlueprintRunsSchema = Type.Array(BlueprintRunSchema, { ref: 'BlueprintRuns' })

export type BlueprintRuns = Static<typeof BlueprintRunsSchema>

export const GetBlueprintRunsResponseSchema = Type.Object(
  {
    BlueprintRuns: Type.Optional(
      Type.Intersect([
        BlueprintRunsSchema,
        Type.Any({ description: 'Returns a list of <code>BlueprintRun</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'A continuation token, if not all blueprint runs have been returned.',
        }),
      ]),
    ),
  },
  { ref: 'GetBlueprintRunsResponse' },
)

export type GetBlueprintRunsResponse = Static<typeof GetBlueprintRunsResponseSchema>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize', minimum: 1, maximum: 1000 })

export type PageSize = Static<typeof PageSizeSchema>

export const GetBlueprintRunsRequestSchema = Type.Object(
  {
    BlueprintName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the blueprint.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation request.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of a list to return.' }),
      ]),
    ),
  },
  { ref: 'GetBlueprintRunsRequest' },
)

export type GetBlueprintRunsRequest = Static<typeof GetBlueprintRunsRequestSchema>

export const CatalogImportStatusSchema = Type.Object(
  {
    ImportCompleted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>True</code> if the migration has completed, or <code>False</code> otherwise.',
        }),
      ]),
    ),
    ImportTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the migration was started.' }),
      ]),
    ),
    ImportedBy: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the person who initiated the migration.' }),
      ]),
    ),
  },
  {
    ref: 'CatalogImportStatus',
    description: 'A structure containing migration status information.',
  },
)

export type CatalogImportStatus = Static<typeof CatalogImportStatusSchema>

export const GetCatalogImportStatusResponseSchema = Type.Object(
  {
    ImportStatus: Type.Optional(
      Type.Intersect([
        CatalogImportStatusSchema,
        Type.Any({ description: 'The status of the specified catalog migration.' }),
      ]),
    ),
  },
  { ref: 'GetCatalogImportStatusResponse' },
)

export type GetCatalogImportStatusResponse = Static<typeof GetCatalogImportStatusResponseSchema>

export const GetCatalogImportStatusRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the catalog to migrate. Currently, this should be the Amazon Web Services account ID.',
        }),
      ]),
    ),
  },
  { ref: 'GetCatalogImportStatusRequest' },
)

export type GetCatalogImportStatusRequest = Static<typeof GetCatalogImportStatusRequestSchema>

export const GrokClassifierSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the classifier.' }),
    ]),
    Classification: Type.Intersect([
      ClassificationSchema,
      Type.Any({
        description:
          'An identifier of the data format that the classifier matches, such as Twitter, JSON, Omniture logs, and so on.',
      }),
    ]),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this classifier was registered.' }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this classifier was last updated.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        VersionIdSchema,
        Type.Any({ description: 'The version of this classifier.' }),
      ]),
    ),
    GrokPattern: Type.Intersect([
      GrokPatternSchema,
      Type.Any({
        description:
          'The grok pattern applied to a data store by this classifier. For more information, see built-in patterns in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html">Writing Custom Classifiers</a>.',
      }),
    ]),
    CustomPatterns: Type.Optional(
      Type.Intersect([
        CustomPatternsSchema,
        Type.Any({
          description:
            'Optional custom grok patterns defined by this classifier. For more information, see custom patterns in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html">Writing Custom Classifiers</a>.',
        }),
      ]),
    ),
  },
  { ref: 'GrokClassifier', description: 'A classifier that uses <code>grok</code> patterns.' },
)

export type GrokClassifier = Static<typeof GrokClassifierSchema>

export const XMLClassifierSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the classifier.' }),
    ]),
    Classification: Type.Intersect([
      ClassificationSchema,
      Type.Any({ description: 'An identifier of the data format that the classifier matches.' }),
    ]),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this classifier was registered.' }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this classifier was last updated.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        VersionIdSchema,
        Type.Any({ description: 'The version of this classifier.' }),
      ]),
    ),
    RowTag: Type.Optional(
      Type.Intersect([
        RowTagSchema,
        Type.Any({
          description:
            'The XML tag designating the element that contains each record in an XML document being parsed. This can\'t identify a self-closing element (closed by <code>/&gt;</code>). An empty row element that contains only attributes can be parsed as long as it ends with a closing tag (for example, <code>&lt;row item_a="A" item_b="B"&gt;&lt;/row&gt;</code> is okay, but <code>&lt;row item_a="A" item_b="B" /&gt;</code> is not).',
        }),
      ]),
    ),
  },
  { ref: 'XMLClassifier', description: 'A classifier for <code>XML</code> content.' },
)

export type XMLClassifier = Static<typeof XMLClassifierSchema>

export const JsonClassifierSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the classifier.' }),
    ]),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this classifier was registered.' }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this classifier was last updated.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        VersionIdSchema,
        Type.Any({ description: 'The version of this classifier.' }),
      ]),
    ),
    JsonPath: Type.Intersect([
      JsonPathSchema,
      Type.Any({
        description:
          'A <code>JsonPath</code> string defining the JSON data for the classifier to classify. Glue supports a subset of JsonPath, as described in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html#custom-classifier-json">Writing JsonPath Custom Classifiers</a>.',
      }),
    ]),
  },
  { ref: 'JsonClassifier', description: 'A classifier for <code>JSON</code> content.' },
)

export type JsonClassifier = Static<typeof JsonClassifierSchema>

export const CsvClassifierSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the classifier.' }),
    ]),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this classifier was registered.' }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this classifier was last updated.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        VersionIdSchema,
        Type.Any({ description: 'The version of this classifier.' }),
      ]),
    ),
    Delimiter: Type.Optional(
      Type.Intersect([
        CsvColumnDelimiterSchema,
        Type.Any({
          description: 'A custom symbol to denote what separates each column entry in the row.',
        }),
      ]),
    ),
    QuoteSymbol: Type.Optional(
      Type.Intersect([
        CsvQuoteSymbolSchema,
        Type.Any({
          description:
            'A custom symbol to denote what combines content into a single column value. It must be different from the column delimiter.',
        }),
      ]),
    ),
    ContainsHeader: Type.Optional(
      Type.Intersect([
        CsvHeaderOptionSchema,
        Type.Any({ description: 'Indicates whether the CSV file contains a header.' }),
      ]),
    ),
    Header: Type.Optional(
      Type.Intersect([
        CsvHeaderSchema,
        Type.Any({ description: 'A list of strings representing column names.' }),
      ]),
    ),
    DisableValueTrimming: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Specifies not to trim values before identifying the type of column values. The default value is <code>true</code>.',
        }),
      ]),
    ),
    AllowSingleColumn: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Enables the processing of files that contain only one column.' }),
      ]),
    ),
    CustomDatatypeConfigured: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Enables the custom datatype to be configured.' }),
      ]),
    ),
    CustomDatatypes: Type.Optional(
      Type.Intersect([
        CustomDatatypesSchema,
        Type.Any({
          description:
            'A list of custom datatypes including "BINARY", "BOOLEAN", "DATE", "DECIMAL", "DOUBLE", "FLOAT", "INT", "LONG", "SHORT", "STRING", "TIMESTAMP".',
        }),
      ]),
    ),
  },
  { ref: 'CsvClassifier', description: 'A classifier for custom <code>CSV</code> content.' },
)

export type CsvClassifier = Static<typeof CsvClassifierSchema>

export const ClassifierSchema = Type.Object(
  {
    GrokClassifier: Type.Optional(
      Type.Intersect([
        GrokClassifierSchema,
        Type.Any({ description: 'A classifier that uses <code>grok</code>.' }),
      ]),
    ),
    XMLClassifier: Type.Optional(
      Type.Intersect([
        XMLClassifierSchema,
        Type.Any({ description: 'A classifier for XML content.' }),
      ]),
    ),
    JsonClassifier: Type.Optional(
      Type.Intersect([
        JsonClassifierSchema,
        Type.Any({ description: 'A classifier for JSON content.' }),
      ]),
    ),
    CsvClassifier: Type.Optional(
      Type.Intersect([
        CsvClassifierSchema,
        Type.Any({ description: 'A classifier for comma-separated values (CSV).' }),
      ]),
    ),
  },
  {
    ref: 'Classifier',
    description:
      '<p>Classifiers are triggered during a crawl task. A classifier checks whether a given file is in a format it can handle. If it is, the classifier creates a schema in the form of a <code>StructType</code> object that matches that data format.</p> <p>You can use the standard classifiers that Glue provides, or you can write your own classifiers to best categorize your data sources and specify the appropriate schemas to use for them. A classifier can be a <code>grok</code> classifier, an <code>XML</code> classifier, a <code>JSON</code> classifier, or a custom <code>CSV</code> classifier, as specified in one of the fields in the <code>Classifier</code> object.</p>',
  },
)

export type Classifier = Static<typeof ClassifierSchema>

export const GetClassifierResponseSchema = Type.Object(
  {
    Classifier: Type.Optional(
      Type.Intersect([ClassifierSchema, Type.Any({ description: 'The requested classifier.' })]),
    ),
  },
  { ref: 'GetClassifierResponse' },
)

export type GetClassifierResponse = Static<typeof GetClassifierResponseSchema>

export const GetClassifierRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the classifier to retrieve.' }),
    ]),
  },
  { ref: 'GetClassifierRequest' },
)

export type GetClassifierRequest = Static<typeof GetClassifierRequestSchema>

export const ClassifierListSchema = Type.Array(ClassifierSchema, { ref: 'ClassifierList' })

export type ClassifierList = Static<typeof ClassifierListSchema>

export const TokenSchema = Type.String({ ref: 'Token' })

export type Token = Static<typeof TokenSchema>

export const GetClassifiersResponseSchema = Type.Object(
  {
    Classifiers: Type.Optional(
      Type.Intersect([
        ClassifierListSchema,
        Type.Any({ description: 'The requested list of classifier objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([TokenSchema, Type.Any({ description: 'A continuation token.' })]),
    ),
  },
  { ref: 'GetClassifiersResponse' },
)

export type GetClassifiersResponse = Static<typeof GetClassifiersResponseSchema>

export const GetClassifiersRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The size of the list to return (optional).' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([TokenSchema, Type.Any({ description: 'An optional continuation token.' })]),
    ),
  },
  { ref: 'GetClassifiersRequest' },
)

export type GetClassifiersRequest = Static<typeof GetClassifiersRequestSchema>

export const TypeStringSchema = Type.String({ ref: 'TypeString', minLength: 0, maxLength: 20000 })

export type TypeString = Static<typeof TypeStringSchema>

export const ColumnStatisticsTypeSchema = Type.Union(
  [
    Type.Literal('BOOLEAN'),
    Type.Literal('DATE'),
    Type.Literal('DECIMAL'),
    Type.Literal('DOUBLE'),
    Type.Literal('LONG'),
    Type.Literal('STRING'),
    Type.Literal('BINARY'),
  ],
  { ref: 'ColumnStatisticsType' },
)

export type ColumnStatisticsType = Static<typeof ColumnStatisticsTypeSchema>

export const NonNegativeLongSchema = Type.Integer({ ref: 'NonNegativeLong', minimum: 0 })

export type NonNegativeLong = Static<typeof NonNegativeLongSchema>

export const BooleanColumnStatisticsDataSchema = Type.Object(
  {
    NumberOfTrues: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of true values in the column.' }),
    ]),
    NumberOfFalses: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of false values in the column.' }),
    ]),
    NumberOfNulls: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of null values in the column.' }),
    ]),
  },
  {
    ref: 'BooleanColumnStatisticsData',
    description: 'Defines column statistics supported for Boolean data columns.',
  },
)

export type BooleanColumnStatisticsData = Static<typeof BooleanColumnStatisticsDataSchema>

export const DateColumnStatisticsDataSchema = Type.Object(
  {
    MinimumValue: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The lowest value in the column.' }),
      ]),
    ),
    MaximumValue: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The highest value in the column.' }),
      ]),
    ),
    NumberOfNulls: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of null values in the column.' }),
    ]),
    NumberOfDistinctValues: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of distinct values in a column.' }),
    ]),
  },
  {
    ref: 'DateColumnStatisticsData',
    description: 'Defines column statistics supported for timestamp data columns.',
  },
)

export type DateColumnStatisticsData = Static<typeof DateColumnStatisticsDataSchema>

export const BlobSchema = Type.String({ ref: 'Blob' })

export type Blob = Static<typeof BlobSchema>

export const DecimalNumberSchema = Type.Object(
  {
    UnscaledValue: Type.Intersect([
      BlobSchema,
      Type.Any({ description: 'The unscaled numeric value.' }),
    ]),
    Scale: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The scale that determines where the decimal point falls in the unscaled value.',
      }),
    ]),
  },
  { ref: 'DecimalNumber', description: 'Contains a numeric value in decimal format.' },
)

export type DecimalNumber = Static<typeof DecimalNumberSchema>

export const DecimalColumnStatisticsDataSchema = Type.Object(
  {
    MinimumValue: Type.Optional(
      Type.Intersect([
        DecimalNumberSchema,
        Type.Any({ description: 'The lowest value in the column.' }),
      ]),
    ),
    MaximumValue: Type.Optional(
      Type.Intersect([
        DecimalNumberSchema,
        Type.Any({ description: 'The highest value in the column.' }),
      ]),
    ),
    NumberOfNulls: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of null values in the column.' }),
    ]),
    NumberOfDistinctValues: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of distinct values in a column.' }),
    ]),
  },
  {
    ref: 'DecimalColumnStatisticsData',
    description: 'Defines column statistics supported for fixed-point number data columns.',
  },
)

export type DecimalColumnStatisticsData = Static<typeof DecimalColumnStatisticsDataSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const DoubleColumnStatisticsDataSchema = Type.Object(
  {
    MinimumValue: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The lowest value in the column.' })]),
    ),
    MaximumValue: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The highest value in the column.' })]),
    ),
    NumberOfNulls: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of null values in the column.' }),
    ]),
    NumberOfDistinctValues: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of distinct values in a column.' }),
    ]),
  },
  {
    ref: 'DoubleColumnStatisticsData',
    description: 'Defines column statistics supported for floating-point number data columns.',
  },
)

export type DoubleColumnStatisticsData = Static<typeof DoubleColumnStatisticsDataSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const LongColumnStatisticsDataSchema = Type.Object(
  {
    MinimumValue: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The lowest value in the column.' })]),
    ),
    MaximumValue: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The highest value in the column.' })]),
    ),
    NumberOfNulls: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of null values in the column.' }),
    ]),
    NumberOfDistinctValues: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of distinct values in a column.' }),
    ]),
  },
  {
    ref: 'LongColumnStatisticsData',
    description: 'Defines column statistics supported for integer data columns.',
  },
)

export type LongColumnStatisticsData = Static<typeof LongColumnStatisticsDataSchema>

export const NonNegativeDoubleSchema = Type.Number({ ref: 'NonNegativeDouble', minimum: 0 })

export type NonNegativeDouble = Static<typeof NonNegativeDoubleSchema>

export const StringColumnStatisticsDataSchema = Type.Object(
  {
    MaximumLength: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The size of the longest string in the column.' }),
    ]),
    AverageLength: Type.Intersect([
      NonNegativeDoubleSchema,
      Type.Any({ description: 'The average string length in the column.' }),
    ]),
    NumberOfNulls: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of null values in the column.' }),
    ]),
    NumberOfDistinctValues: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of distinct values in a column.' }),
    ]),
  },
  {
    ref: 'StringColumnStatisticsData',
    description: 'Defines column statistics supported for character sequence data values.',
  },
)

export type StringColumnStatisticsData = Static<typeof StringColumnStatisticsDataSchema>

export const BinaryColumnStatisticsDataSchema = Type.Object(
  {
    MaximumLength: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The size of the longest bit sequence in the column.' }),
    ]),
    AverageLength: Type.Intersect([
      NonNegativeDoubleSchema,
      Type.Any({ description: 'The average bit sequence length in the column.' }),
    ]),
    NumberOfNulls: Type.Intersect([
      NonNegativeLongSchema,
      Type.Any({ description: 'The number of null values in the column.' }),
    ]),
  },
  {
    ref: 'BinaryColumnStatisticsData',
    description: 'Defines column statistics supported for bit sequence data values.',
  },
)

export type BinaryColumnStatisticsData = Static<typeof BinaryColumnStatisticsDataSchema>

export const ColumnStatisticsDataSchema = Type.Object(
  {
    Type: Type.Intersect([
      ColumnStatisticsTypeSchema,
      Type.Any({ description: 'The type of column statistics data.' }),
    ]),
    BooleanColumnStatisticsData: Type.Optional(
      Type.Intersect([
        BooleanColumnStatisticsDataSchema,
        Type.Any({ description: 'Boolean column statistics data.' }),
      ]),
    ),
    DateColumnStatisticsData: Type.Optional(
      Type.Intersect([
        DateColumnStatisticsDataSchema,
        Type.Any({ description: 'Date column statistics data.' }),
      ]),
    ),
    DecimalColumnStatisticsData: Type.Optional(
      Type.Intersect([
        DecimalColumnStatisticsDataSchema,
        Type.Any({
          description:
            " Decimal column statistics data. UnscaledValues within are Base64-encoded binary objects storing big-endian, two's complement representations of the decimal's unscaled value. ",
        }),
      ]),
    ),
    DoubleColumnStatisticsData: Type.Optional(
      Type.Intersect([
        DoubleColumnStatisticsDataSchema,
        Type.Any({ description: 'Double column statistics data.' }),
      ]),
    ),
    LongColumnStatisticsData: Type.Optional(
      Type.Intersect([
        LongColumnStatisticsDataSchema,
        Type.Any({ description: 'Long column statistics data.' }),
      ]),
    ),
    StringColumnStatisticsData: Type.Optional(
      Type.Intersect([
        StringColumnStatisticsDataSchema,
        Type.Any({ description: 'String column statistics data.' }),
      ]),
    ),
    BinaryColumnStatisticsData: Type.Optional(
      Type.Intersect([
        BinaryColumnStatisticsDataSchema,
        Type.Any({ description: 'Binary column statistics data.' }),
      ]),
    ),
  },
  {
    ref: 'ColumnStatisticsData',
    description:
      'Contains the individual types of column statistics data. Only one data object should be set and indicated by the <code>Type</code> attribute.',
  },
)

export type ColumnStatisticsData = Static<typeof ColumnStatisticsDataSchema>

export const ColumnStatisticsSchema = Type.Object(
  {
    ColumnName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of column which statistics belong to.' }),
    ]),
    ColumnType: Type.Intersect([
      TypeStringSchema,
      Type.Any({ description: 'The data type of the column.' }),
    ]),
    AnalyzedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when column statistics were generated.' }),
    ]),
    StatisticsData: Type.Intersect([
      ColumnStatisticsDataSchema,
      Type.Any({
        description:
          'A <code>ColumnStatisticData</code> object that contains the statistics data values.',
      }),
    ]),
  },
  {
    ref: 'ColumnStatistics',
    description: 'Represents the generated column-level statistics for a table or partition.',
  },
)

export type ColumnStatistics = Static<typeof ColumnStatisticsSchema>

export const ColumnStatisticsListSchema = Type.Array(ColumnStatisticsSchema, {
  ref: 'ColumnStatisticsList',
})

export type ColumnStatisticsList = Static<typeof ColumnStatisticsListSchema>

export const ColumnErrorSchema = Type.Object(
  {
    ColumnName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the column that failed.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        ErrorDetailSchema,
        Type.Any({
          description: 'An error message with the reason for the failure of an operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'ColumnError',
    description: 'Encapsulates a column name that failed and the reason for failure.',
  },
)

export type ColumnError = Static<typeof ColumnErrorSchema>

export const ColumnErrorsSchema = Type.Array(ColumnErrorSchema, { ref: 'ColumnErrors' })

export type ColumnErrors = Static<typeof ColumnErrorsSchema>

export const GetColumnStatisticsForPartitionResponseSchema = Type.Object(
  {
    ColumnStatisticsList: Type.Optional(
      Type.Intersect([
        ColumnStatisticsListSchema,
        Type.Any({ description: 'List of ColumnStatistics that failed to be retrieved.' }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        ColumnErrorsSchema,
        Type.Any({ description: 'Error occurred during retrieving column statistics data.' }),
      ]),
    ),
  },
  { ref: 'GetColumnStatisticsForPartitionResponse' },
)

export type GetColumnStatisticsForPartitionResponse = Static<
  typeof GetColumnStatisticsForPartitionResponseSchema
>

export const GetColumnNamesListSchema = Type.Array(NameStringSchema, {
  ref: 'GetColumnNamesList',
  minItems: 0,
  maxItems: 100,
})

export type GetColumnNamesList = Static<typeof GetColumnNamesListSchema>

export const GetColumnStatisticsForPartitionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the catalog database where the partitions reside.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: "The name of the partitions' table." }),
    ]),
    PartitionValues: Type.Intersect([
      ValueStringListSchema,
      Type.Any({ description: 'A list of partition values identifying the partition.' }),
    ]),
    ColumnNames: Type.Intersect([
      GetColumnNamesListSchema,
      Type.Any({ description: 'A list of the column names.' }),
    ]),
  },
  { ref: 'GetColumnStatisticsForPartitionRequest' },
)

export type GetColumnStatisticsForPartitionRequest = Static<
  typeof GetColumnStatisticsForPartitionRequestSchema
>

export const GetColumnStatisticsForTableResponseSchema = Type.Object(
  {
    ColumnStatisticsList: Type.Optional(
      Type.Intersect([
        ColumnStatisticsListSchema,
        Type.Any({ description: 'List of ColumnStatistics.' }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        ColumnErrorsSchema,
        Type.Any({ description: 'List of ColumnStatistics that failed to be retrieved.' }),
      ]),
    ),
  },
  { ref: 'GetColumnStatisticsForTableResponse' },
)

export type GetColumnStatisticsForTableResponse = Static<
  typeof GetColumnStatisticsForTableResponseSchema
>

export const GetColumnStatisticsForTableRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the catalog database where the partitions reside.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: "The name of the partitions' table." }),
    ]),
    ColumnNames: Type.Intersect([
      GetColumnNamesListSchema,
      Type.Any({ description: 'A list of the column names.' }),
    ]),
  },
  { ref: 'GetColumnStatisticsForTableRequest' },
)

export type GetColumnStatisticsForTableRequest = Static<
  typeof GetColumnStatisticsForTableRequestSchema
>

export const ConnectionSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the connection definition.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The description of the connection.' }),
      ]),
    ),
    ConnectionType: Type.Optional(
      Type.Intersect([
        ConnectionTypeSchema,
        Type.Any({ description: 'The type of the connection. Currently, SFTP is not supported.' }),
      ]),
    ),
    MatchCriteria: Type.Optional(
      Type.Intersect([
        MatchCriteriaSchema,
        Type.Any({
          description: 'A list of criteria that can be used in selecting this connection.',
        }),
      ]),
    ),
    ConnectionProperties: Type.Optional(
      Type.Intersect([
        ConnectionPropertiesSchema,
        Type.Any({
          description:
            '<p>These key-value pairs define parameters for the connection:</p> <ul> <li> <p> <code>HOST</code> - The host URI: either the fully qualified domain name (FQDN) or the IPv4 address of the database host.</p> </li> <li> <p> <code>PORT</code> - The port number, between 1024 and 65535, of the port on which the database host is listening for database connections.</p> </li> <li> <p> <code>USER_NAME</code> - The name under which to log in to the database. The value string for <code>USER_NAME</code> is "<code>USERNAME</code>".</p> </li> <li> <p> <code>PASSWORD</code> - A password, if one is used, for the user name.</p> </li> <li> <p> <code>ENCRYPTED_PASSWORD</code> - When you enable connection password protection by setting <code>ConnectionPasswordEncryption</code> in the Data Catalog encryption settings, this field stores the encrypted password.</p> </li> <li> <p> <code>JDBC_DRIVER_JAR_URI</code> - The Amazon Simple Storage Service (Amazon S3) path of the JAR file that contains the JDBC driver to use.</p> </li> <li> <p> <code>JDBC_DRIVER_CLASS_NAME</code> - The class name of the JDBC driver to use.</p> </li> <li> <p> <code>JDBC_ENGINE</code> - The name of the JDBC engine to use.</p> </li> <li> <p> <code>JDBC_ENGINE_VERSION</code> - The version of the JDBC engine to use.</p> </li> <li> <p> <code>CONFIG_FILES</code> - (Reserved for future use.)</p> </li> <li> <p> <code>INSTANCE_ID</code> - The instance ID to use.</p> </li> <li> <p> <code>JDBC_CONNECTION_URL</code> - The URL for connecting to a JDBC data source.</p> </li> <li> <p> <code>JDBC_ENFORCE_SSL</code> - A Boolean string (true, false) specifying whether Secure Sockets Layer (SSL) with hostname matching is enforced for the JDBC connection on the client. The default is false.</p> </li> <li> <p> <code>CUSTOM_JDBC_CERT</code> - An Amazon S3 location specifying the customer\'s root certificate. Glue uses this root certificate to validate the customer’s certificate when connecting to the customer database. Glue only handles X.509 certificates. The certificate provided must be DER-encoded and supplied in Base64 encoding PEM format.</p> </li> <li> <p> <code>SKIP_CUSTOM_JDBC_CERT_VALIDATION</code> - By default, this is <code>false</code>. Glue validates the Signature algorithm and Subject Public Key Algorithm for the customer certificate. The only permitted algorithms for the Signature algorithm are SHA256withRSA, SHA384withRSA or SHA512withRSA. For the Subject Public Key Algorithm, the key length must be at least 2048. You can set the value of this property to <code>true</code> to skip Glue’s validation of the customer certificate.</p> </li> <li> <p> <code>CUSTOM_JDBC_CERT_STRING</code> - A custom JDBC certificate string which is used for domain match or distinguished name match to prevent a man-in-the-middle attack. In Oracle database, this is used as the <code>SSL_SERVER_CERT_DN</code>; in Microsoft SQL Server, this is used as the <code>hostNameInCertificate</code>.</p> </li> <li> <p> <code>CONNECTION_URL</code> - The URL for connecting to a general (non-JDBC) data source.</p> </li> <li> <p> <code>SECRET_ID</code> - The secret ID used for the secret manager of credentials.</p> </li> <li> <p> <code>CONNECTOR_URL</code> - The connector URL for a MARKETPLACE or CUSTOM connection.</p> </li> <li> <p> <code>CONNECTOR_TYPE</code> - The connector type for a MARKETPLACE or CUSTOM connection.</p> </li> <li> <p> <code>CONNECTOR_CLASS_NAME</code> - The connector class name for a MARKETPLACE or CUSTOM connection.</p> </li> <li> <p> <code>KAFKA_BOOTSTRAP_SERVERS</code> - A comma-separated list of host and port pairs that are the addresses of the Apache Kafka brokers in a Kafka cluster to which a Kafka client will connect to and bootstrap itself.</p> </li> <li> <p> <code>KAFKA_SSL_ENABLED</code> - Whether to enable or disable SSL on an Apache Kafka connection. Default value is "true".</p> </li> <li> <p> <code>KAFKA_CUSTOM_CERT</code> - The Amazon S3 URL for the private CA cert file (.pem format). The default is an empty string.</p> </li> <li> <p> <code>KAFKA_SKIP_CUSTOM_CERT_VALIDATION</code> - Whether to skip the validation of the CA cert file or not. Glue validates for three algorithms: SHA256withRSA, SHA384withRSA and SHA512withRSA. Default value is "false".</p> </li> <li> <p> <code>KAFKA_CLIENT_KEYSTORE</code> - The Amazon S3 location of the client keystore file for Kafka client side authentication (Optional).</p> </li> <li> <p> <code>KAFKA_CLIENT_KEYSTORE_PASSWORD</code> - The password to access the provided keystore (Optional).</p> </li> <li> <p> <code>KAFKA_CLIENT_KEY_PASSWORD</code> - A keystore can consist of multiple keys, so this is the password to access the client key to be used with the Kafka server side key (Optional).</p> </li> <li> <p> <code>ENCRYPTED_KAFKA_CLIENT_KEYSTORE_PASSWORD</code> - The encrypted version of the Kafka client keystore password (if the user has the Glue encrypt passwords setting selected).</p> </li> <li> <p> <code>ENCRYPTED_KAFKA_CLIENT_KEY_PASSWORD</code> - The encrypted version of the Kafka client key password (if the user has the Glue encrypt passwords setting selected).</p> </li> <li> <p> <code>KAFKA_SASL_MECHANISM</code> - <code>"SCRAM-SHA-512"</code>, <code>"GSSAPI"</code>, or <code>"AWS_MSK_IAM"</code>. These are the supported <a href="https://www.iana.org/assignments/sasl-mechanisms/sasl-mechanisms.xhtml">SASL Mechanisms</a>.</p> </li> <li> <p> <code>KAFKA_SASL_SCRAM_USERNAME</code> - A plaintext username used to authenticate with the "SCRAM-SHA-512" mechanism.</p> </li> <li> <p> <code>KAFKA_SASL_SCRAM_PASSWORD</code> - A plaintext password used to authenticate with the "SCRAM-SHA-512" mechanism.</p> </li> <li> <p> <code>ENCRYPTED_KAFKA_SASL_SCRAM_PASSWORD</code> - The encrypted version of the Kafka SASL SCRAM password (if the user has the Glue encrypt passwords setting selected).</p> </li> <li> <p> <code>KAFKA_SASL_SCRAM_SECRETS_ARN</code> - The Amazon Resource Name of a secret in Amazon Web Services Secrets Manager.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_KEYTAB</code> - The S3 location of a Kerberos <code>keytab</code> file. A keytab stores long-term keys for one or more principals. For more information, see <a href="https://web.mit.edu/kerberos/krb5-latest/doc/basic/keytab_def.html">MIT Kerberos Documentation: Keytab</a>.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_KRB5_CONF</code> - The S3 location of a Kerberos <code>krb5.conf</code> file. A krb5.conf stores Kerberos configuration information, such as the location of the KDC server. For more information, see <a href="https://web.mit.edu/kerberos/krb5-1.12/doc/admin/conf_files/krb5_conf.html">MIT Kerberos Documentation: krb5.conf</a>.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_SERVICE</code> - The Kerberos service name, as set with <code>sasl.kerberos.service.name</code> in your <a href="https://kafka.apache.org/documentation/#brokerconfigs_sasl.kerberos.service.name">Kafka Configuration</a>.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_PRINCIPAL</code> - The name of the Kerberos princial used by Glue. For more information, see <a href="https://kafka.apache.org/documentation/#security_sasl_kerberos_clientconfig">Kafka Documentation: Configuring Kafka Brokers</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    PhysicalConnectionRequirements: Type.Optional(
      Type.Intersect([
        PhysicalConnectionRequirementsSchema,
        Type.Any({
          description:
            'A map of physical connection requirements, such as virtual private cloud (VPC) and <code>SecurityGroup</code>, that are needed to make this connection successfully.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that this connection definition was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time that this connection definition was updated.' }),
      ]),
    ),
    LastUpdatedBy: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The user, group, or role that last updated this connection definition.',
        }),
      ]),
    ),
  },
  { ref: 'Connection', description: 'Defines a connection to a data source.' },
)

export type Connection = Static<typeof ConnectionSchema>

export const GetConnectionResponseSchema = Type.Object(
  {
    Connection: Type.Optional(
      Type.Intersect([
        ConnectionSchema,
        Type.Any({ description: 'The requested connection definition.' }),
      ]),
    ),
  },
  { ref: 'GetConnectionResponse' },
)

export type GetConnectionResponse = Static<typeof GetConnectionResponseSchema>

export const GetConnectionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the connection definition to retrieve.' }),
    ]),
    HidePassword: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.',
        }),
      ]),
    ),
  },
  { ref: 'GetConnectionRequest' },
)

export type GetConnectionRequest = Static<typeof GetConnectionRequestSchema>

export const ConnectionListSchema = Type.Array(ConnectionSchema, { ref: 'ConnectionList' })

export type ConnectionList = Static<typeof ConnectionListSchema>

export const GetConnectionsResponseSchema = Type.Object(
  {
    ConnectionList: Type.Optional(
      Type.Intersect([
        ConnectionListSchema,
        Type.Any({ description: 'A list of requested connection definitions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if the list of connections returned does not include the last of the filtered connections.',
        }),
      ]),
    ),
  },
  { ref: 'GetConnectionsResponse' },
)

export type GetConnectionsResponse = Static<typeof GetConnectionsResponseSchema>

export const GetConnectionsFilterSchema = Type.Object(
  {
    MatchCriteria: Type.Optional(
      Type.Intersect([
        MatchCriteriaSchema,
        Type.Any({
          description:
            'A criteria string that must match the criteria recorded in the connection definition for that connection definition to be returned.',
        }),
      ]),
    ),
    ConnectionType: Type.Optional(
      Type.Intersect([
        ConnectionTypeSchema,
        Type.Any({
          description: 'The type of connections to return. Currently, SFTP is not supported.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetConnectionsFilter',
    description:
      'Filters the connection definitions that are returned by the <code>GetConnections</code> API operation.',
  },
)

export type GetConnectionsFilter = Static<typeof GetConnectionsFilterSchema>

export const GetConnectionsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        GetConnectionsFilterSchema,
        Type.Any({ description: 'A filter that controls which connections are returned.' }),
      ]),
    ),
    HidePassword: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of connections to return in one response.' }),
      ]),
    ),
  },
  { ref: 'GetConnectionsRequest' },
)

export type GetConnectionsRequest = Static<typeof GetConnectionsRequestSchema>

export const GetCrawlerResponseSchema = Type.Object(
  {
    Crawler: Type.Optional(
      Type.Intersect([
        CrawlerSchema,
        Type.Any({ description: 'The metadata for the specified crawler.' }),
      ]),
    ),
  },
  { ref: 'GetCrawlerResponse' },
)

export type GetCrawlerResponse = Static<typeof GetCrawlerResponseSchema>

export const GetCrawlerRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the crawler to retrieve metadata for.' }),
    ]),
  },
  { ref: 'GetCrawlerRequest' },
)

export type GetCrawlerRequest = Static<typeof GetCrawlerRequestSchema>

export const CrawlerMetricsSchema = Type.Object(
  {
    CrawlerName: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the crawler.' })]),
    ),
    TimeLeftSeconds: Type.Optional(
      Type.Intersect([
        NonNegativeDoubleSchema,
        Type.Any({ description: 'The estimated time left to complete a running crawl.' }),
      ]),
    ),
    StillEstimating: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if the crawler is still estimating how long it will take to complete this run.',
        }),
      ]),
    ),
    LastRuntimeSeconds: Type.Optional(
      Type.Intersect([
        NonNegativeDoubleSchema,
        Type.Any({ description: "The duration of the crawler's most recent run, in seconds." }),
      ]),
    ),
    MedianRuntimeSeconds: Type.Optional(
      Type.Intersect([
        NonNegativeDoubleSchema,
        Type.Any({ description: "The median duration of this crawler's runs, in seconds." }),
      ]),
    ),
    TablesCreated: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({ description: 'The number of tables created by this crawler.' }),
      ]),
    ),
    TablesUpdated: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({ description: 'The number of tables updated by this crawler.' }),
      ]),
    ),
    TablesDeleted: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({ description: 'The number of tables deleted by this crawler.' }),
      ]),
    ),
  },
  { ref: 'CrawlerMetrics', description: 'Metrics for a specified crawler.' },
)

export type CrawlerMetrics = Static<typeof CrawlerMetricsSchema>

export const CrawlerMetricsListSchema = Type.Array(CrawlerMetricsSchema, {
  ref: 'CrawlerMetricsList',
})

export type CrawlerMetricsList = Static<typeof CrawlerMetricsListSchema>

export const GetCrawlerMetricsResponseSchema = Type.Object(
  {
    CrawlerMetricsList: Type.Optional(
      Type.Intersect([
        CrawlerMetricsListSchema,
        Type.Any({ description: 'A list of metrics for the specified crawler.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if the returned list does not contain the last metric available.',
        }),
      ]),
    ),
  },
  { ref: 'GetCrawlerMetricsResponse' },
)

export type GetCrawlerMetricsResponse = Static<typeof GetCrawlerMetricsResponseSchema>

export const GetCrawlerMetricsRequestSchema = Type.Object(
  {
    CrawlerNameList: Type.Optional(
      Type.Intersect([
        CrawlerNameListSchema,
        Type.Any({
          description: 'A list of the names of crawlers about which to retrieve metrics.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of a list to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
  },
  { ref: 'GetCrawlerMetricsRequest' },
)

export type GetCrawlerMetricsRequest = Static<typeof GetCrawlerMetricsRequestSchema>

export const GetCrawlersResponseSchema = Type.Object(
  {
    Crawlers: Type.Optional(
      Type.Intersect([CrawlerListSchema, Type.Any({ description: 'A list of crawler metadata.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if the returned list has not reached the end of those defined in this customer account.',
        }),
      ]),
    ),
  },
  { ref: 'GetCrawlersResponse' },
)

export type GetCrawlersResponse = Static<typeof GetCrawlersResponseSchema>

export const GetCrawlersRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The number of crawlers to return on each call.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation request.' }),
      ]),
    ),
  },
  { ref: 'GetCrawlersRequest' },
)

export type GetCrawlersRequest = Static<typeof GetCrawlersRequestSchema>

export const GetCustomEntityTypeResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the custom pattern that you retrieved.' }),
      ]),
    ),
    RegexString: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'A regular expression string that is used for detecting sensitive data in a custom pattern.',
        }),
      ]),
    ),
    ContextWords: Type.Optional(
      Type.Intersect([
        ContextWordsSchema,
        Type.Any({
          description:
            'A list of context words if specified when you created the custom pattern. If none of these context words are found within the vicinity of the regular expression the data will not be detected as sensitive data.',
        }),
      ]),
    ),
  },
  { ref: 'GetCustomEntityTypeResponse' },
)

export type GetCustomEntityTypeResponse = Static<typeof GetCustomEntityTypeResponseSchema>

export const GetCustomEntityTypeRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the custom pattern that you want to retrieve.' }),
    ]),
  },
  { ref: 'GetCustomEntityTypeRequest' },
)

export type GetCustomEntityTypeRequest = Static<typeof GetCustomEntityTypeRequestSchema>

export const CatalogEncryptionModeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('SSE-KMS')],
  { ref: 'CatalogEncryptionMode' },
)

export type CatalogEncryptionMode = Static<typeof CatalogEncryptionModeSchema>

export const EncryptionAtRestSchema = Type.Object(
  {
    CatalogEncryptionMode: Type.Intersect([
      CatalogEncryptionModeSchema,
      Type.Any({ description: 'The encryption-at-rest mode for encrypting Data Catalog data.' }),
    ]),
    SseAwsKmsKeyId: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The ID of the KMS key to use for encryption at rest.' }),
      ]),
    ),
  },
  {
    ref: 'EncryptionAtRest',
    description: 'Specifies the encryption-at-rest configuration for the Data Catalog.',
  },
)

export type EncryptionAtRest = Static<typeof EncryptionAtRestSchema>

export const ConnectionPasswordEncryptionSchema = Type.Object(
  {
    ReturnConnectionPasswordEncrypted: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'When the <code>ReturnConnectionPasswordEncrypted</code> flag is set to "true", passwords remain encrypted in the responses of <code>GetConnection</code> and <code>GetConnections</code>. This encryption takes effect independently from catalog encryption. ',
      }),
    ]),
    AwsKmsKeyId: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            '<p>An KMS key that is used to encrypt the connection password. </p> <p>If connection password protection is enabled, the caller of <code>CreateConnection</code> and <code>UpdateConnection</code> needs at least <code>kms:Encrypt</code> permission on the specified KMS key, to encrypt passwords before storing them in the Data Catalog. </p> <p>You can set the decrypt permission to enable or restrict access on the password key according to your security requirements.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectionPasswordEncryption',
    description:
      '<p>The data structure used by the Data Catalog to encrypt the password as part of <code>CreateConnection</code> or <code>UpdateConnection</code> and store it in the <code>ENCRYPTED_PASSWORD</code> field in the connection properties. You can enable catalog encryption or only password encryption.</p> <p>When a <code>CreationConnection</code> request arrives containing a password, the Data Catalog first encrypts the password using your KMS key. It then encrypts the whole connection object again if catalog encryption is also enabled.</p> <p>This encryption requires that you set KMS key permissions to enable or restrict access on the password key according to your security requirements. For example, you might want only administrators to have decrypt permission on the password key.</p>',
  },
)

export type ConnectionPasswordEncryption = Static<typeof ConnectionPasswordEncryptionSchema>

export const DataCatalogEncryptionSettingsSchema = Type.Object(
  {
    EncryptionAtRest: Type.Optional(
      Type.Intersect([
        EncryptionAtRestSchema,
        Type.Any({
          description: 'Specifies the encryption-at-rest configuration for the Data Catalog.',
        }),
      ]),
    ),
    ConnectionPasswordEncryption: Type.Optional(
      Type.Intersect([
        ConnectionPasswordEncryptionSchema,
        Type.Any({
          description:
            'When connection password protection is enabled, the Data Catalog uses a customer-provided key to encrypt the password as part of <code>CreateConnection</code> or <code>UpdateConnection</code> and store it in the <code>ENCRYPTED_PASSWORD</code> field in the connection properties. You can enable catalog encryption or only password encryption.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataCatalogEncryptionSettings',
    description: 'Contains configuration information for maintaining Data Catalog security.',
  },
)

export type DataCatalogEncryptionSettings = Static<typeof DataCatalogEncryptionSettingsSchema>

export const GetDataCatalogEncryptionSettingsResponseSchema = Type.Object(
  {
    DataCatalogEncryptionSettings: Type.Optional(
      Type.Intersect([
        DataCatalogEncryptionSettingsSchema,
        Type.Any({ description: 'The requested security configuration.' }),
      ]),
    ),
  },
  { ref: 'GetDataCatalogEncryptionSettingsResponse' },
)

export type GetDataCatalogEncryptionSettingsResponse = Static<
  typeof GetDataCatalogEncryptionSettingsResponseSchema
>

export const GetDataCatalogEncryptionSettingsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog to retrieve the security configuration for. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
  },
  { ref: 'GetDataCatalogEncryptionSettingsRequest' },
)

export type GetDataCatalogEncryptionSettingsRequest = Static<
  typeof GetDataCatalogEncryptionSettingsRequestSchema
>

export const GetDataQualityResultResponseSchema = Type.Object(
  {
    ResultId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'A unique result ID for the data quality result.' }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        GenericBoundedDoubleSchema,
        Type.Any({
          description:
            'An aggregate data quality score. Represents the ratio of rules that passed to the total number of rules.',
        }),
      ]),
    ),
    DataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({ description: 'The table associated with the data quality result, if any.' }),
      ]),
    ),
    RulesetName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The name of the ruleset associated with the data quality result.',
        }),
      ]),
    ),
    EvaluationContext: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'In the context of a job in Glue Studio, each node in the canvas is typically assigned some sort of name and data quality nodes will have names. In the case of multiple nodes, the <code>evaluationContext</code> can differentiate the nodes.',
        }),
      ]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time when the run for this data quality result started.',
        }),
      ]),
    ),
    CompletedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time when the run for this data quality result was completed.',
        }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The job name associated with the data quality result, if any.' }),
      ]),
    ),
    JobRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({
          description: 'The job run ID associated with the data quality result, if any.',
        }),
      ]),
    ),
    RulesetEvaluationRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique run ID associated with the ruleset evaluation.' }),
      ]),
    ),
    RuleResults: Type.Optional(
      Type.Intersect([
        DataQualityRuleResultsSchema,
        Type.Any({
          description:
            'A list of <code>DataQualityRuleResult</code> objects representing the results for each rule. ',
        }),
      ]),
    ),
  },
  { ref: 'GetDataQualityResultResponse' },
)

export type GetDataQualityResultResponse = Static<typeof GetDataQualityResultResponseSchema>

export const GetDataQualityResultRequestSchema = Type.Object(
  {
    ResultId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'A unique result ID for the data quality result.' }),
    ]),
  },
  { ref: 'GetDataQualityResultRequest' },
)

export type GetDataQualityResultRequest = Static<typeof GetDataQualityResultRequestSchema>

export const GetDataQualityRuleRecommendationRunResponseSchema = Type.Object(
  {
    RunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique run identifier associated with this run.' }),
      ]),
    ),
    DataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({ description: 'The data source (an Glue table) associated with this run.' }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleStringSchema,
        Type.Any({ description: 'An IAM role supplied to encrypt the results of the run.' }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([TaskStatusTypeSchema, Type.Any({ description: 'The status for this run.' })]),
    ),
    ErrorString: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The error strings that are associated with the run.' }),
      ]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when this run started.' }),
      ]),
    ),
    LastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A timestamp. The last point in time when this data quality rule recommendation run was modified.',
        }),
      ]),
    ),
    CompletedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when this run was completed.' }),
      ]),
    ),
    ExecutionTime: Type.Optional(
      Type.Intersect([
        ExecutionTimeSchema,
        Type.Any({
          description: 'The amount of time (in seconds) that the run consumed resources.',
        }),
      ]),
    ),
    RecommendedRuleset: Type.Optional(
      Type.Intersect([
        DataQualityRulesetStringSchema,
        Type.Any({
          description:
            'When a start rule recommendation run completes, it creates a recommended ruleset (a set of rules). This member has those rules in Data Quality Definition Language (DQDL) format.',
        }),
      ]),
    ),
    CreatedRulesetName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the ruleset that was created by the run.' }),
      ]),
    ),
  },
  { ref: 'GetDataQualityRuleRecommendationRunResponse' },
)

export type GetDataQualityRuleRecommendationRunResponse = Static<
  typeof GetDataQualityRuleRecommendationRunResponseSchema
>

export const GetDataQualityRuleRecommendationRunRequestSchema = Type.Object(
  {
    RunId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'The unique run identifier associated with this run.' }),
    ]),
  },
  { ref: 'GetDataQualityRuleRecommendationRunRequest' },
)

export type GetDataQualityRuleRecommendationRunRequest = Static<
  typeof GetDataQualityRuleRecommendationRunRequestSchema
>

export const GetDataQualityRulesetResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the ruleset.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the ruleset.' }),
      ]),
    ),
    Ruleset: Type.Optional(
      Type.Intersect([
        DataQualityRulesetStringSchema,
        Type.Any({
          description:
            'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
        }),
      ]),
    ),
    TargetTable: Type.Optional(
      Type.Intersect([
        DataQualityTargetTableSchema,
        Type.Any({ description: 'The name and database name of the target table.' }),
      ]),
    ),
    CreatedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp. The time and date that this data quality ruleset was created.',
        }),
      ]),
    ),
    LastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A timestamp. The last point in time when this data quality ruleset was modified.',
        }),
      ]),
    ),
    RecommendationRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({
          description:
            'When a ruleset was created from a recommendation run, this run ID is generated to link the two together.',
        }),
      ]),
    ),
  },
  { ref: 'GetDataQualityRulesetResponse' },
)

export type GetDataQualityRulesetResponse = Static<typeof GetDataQualityRulesetResponseSchema>

export const GetDataQualityRulesetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the ruleset.' })]),
  },
  { ref: 'GetDataQualityRulesetRequest' },
)

export type GetDataQualityRulesetRequest = Static<typeof GetDataQualityRulesetRequestSchema>

export const DataQualityEvaluationRunAdditionalRunOptionsSchema = Type.Object(
  {
    CloudWatchMetricsEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Whether or not to enable CloudWatch metrics.' }),
      ]),
    ),
    ResultsS3Prefix: Type.Optional(
      Type.Intersect([
        UriStringSchema,
        Type.Any({ description: 'Prefix for Amazon S3 to store results.' }),
      ]),
    ),
  },
  {
    ref: 'DataQualityEvaluationRunAdditionalRunOptions',
    description: 'Additional run options you can specify for an evaluation run.',
  },
)

export type DataQualityEvaluationRunAdditionalRunOptions = Static<
  typeof DataQualityEvaluationRunAdditionalRunOptionsSchema
>

export const RulesetNamesSchema = Type.Array(NameStringSchema, {
  ref: 'RulesetNames',
  minItems: 1,
  maxItems: 10,
})

export type RulesetNames = Static<typeof RulesetNamesSchema>

export const DataQualityResultIdListSchema = Type.Array(HashStringSchema, {
  ref: 'DataQualityResultIdList',
  minItems: 1,
  maxItems: 10,
})

export type DataQualityResultIdList = Static<typeof DataQualityResultIdListSchema>

export const DataSourceMapSchema = Type.Record(Type.String(), DataSourceSchema, {
  ref: 'DataSourceMap',
})

export type DataSourceMap = Static<typeof DataSourceMapSchema>

export const GetDataQualityRulesetEvaluationRunResponseSchema = Type.Object(
  {
    RunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique run identifier associated with this run.' }),
      ]),
    ),
    DataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({
          description: 'The data source (an Glue table) associated with this evaluation run.',
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleStringSchema,
        Type.Any({ description: 'An IAM role supplied to encrypt the results of the run.' }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
      ]),
    ),
    AdditionalRunOptions: Type.Optional(
      Type.Intersect([
        DataQualityEvaluationRunAdditionalRunOptionsSchema,
        Type.Any({ description: 'Additional run options you can specify for an evaluation run.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([TaskStatusTypeSchema, Type.Any({ description: 'The status for this run.' })]),
    ),
    ErrorString: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The error strings that are associated with the run.' }),
      ]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when this run started.' }),
      ]),
    ),
    LastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A timestamp. The last point in time when this data quality rule recommendation run was modified.',
        }),
      ]),
    ),
    CompletedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when this run was completed.' }),
      ]),
    ),
    ExecutionTime: Type.Optional(
      Type.Intersect([
        ExecutionTimeSchema,
        Type.Any({
          description: 'The amount of time (in seconds) that the run consumed resources.',
        }),
      ]),
    ),
    RulesetNames: Type.Optional(
      Type.Intersect([
        RulesetNamesSchema,
        Type.Any({ description: 'A list of ruleset names for the run.' }),
      ]),
    ),
    ResultIds: Type.Optional(
      Type.Intersect([
        DataQualityResultIdListSchema,
        Type.Any({ description: 'A list of result IDs for the data quality results for the run.' }),
      ]),
    ),
    AdditionalDataSources: Type.Optional(
      Type.Intersect([
        DataSourceMapSchema,
        Type.Any({
          description:
            'A map of reference strings to additional data sources you can specify for an evaluation run.',
        }),
      ]),
    ),
  },
  { ref: 'GetDataQualityRulesetEvaluationRunResponse' },
)

export type GetDataQualityRulesetEvaluationRunResponse = Static<
  typeof GetDataQualityRulesetEvaluationRunResponseSchema
>

export const GetDataQualityRulesetEvaluationRunRequestSchema = Type.Object(
  {
    RunId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'The unique run identifier associated with this run.' }),
    ]),
  },
  { ref: 'GetDataQualityRulesetEvaluationRunRequest' },
)

export type GetDataQualityRulesetEvaluationRunRequest = Static<
  typeof GetDataQualityRulesetEvaluationRunRequestSchema
>

export const DatabaseSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the database. For Hive compatibility, this is folded to lowercase when it is stored.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the database.' }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        URISchema,
        Type.Any({ description: 'The location of the database (for example, an HDFS path).' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description: 'These key-value pairs define parameters and properties of the database.',
        }),
      ]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time at which the metadata database was created in the catalog.',
        }),
      ]),
    ),
    CreateTableDefaultPermissions: Type.Optional(
      Type.Intersect([
        PrincipalPermissionsListSchema,
        Type.Any({
          description:
            'Creates a set of default permissions on the table for principals. Used by Lake Formation. Not used in the normal course of Glue operations.',
        }),
      ]),
    ),
    TargetDatabase: Type.Optional(
      Type.Intersect([
        DatabaseIdentifierSchema,
        Type.Any({
          description:
            'A <code>DatabaseIdentifier</code> structure that describes a target database for resource linking.',
        }),
      ]),
    ),
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({ description: 'The ID of the Data Catalog in which the database resides.' }),
      ]),
    ),
    FederatedDatabase: Type.Optional(
      Type.Intersect([
        FederatedDatabaseSchema,
        Type.Any({
          description:
            'A <code>FederatedDatabase</code> structure that references an entity outside the Glue Data Catalog.',
        }),
      ]),
    ),
  },
  {
    ref: 'Database',
    description:
      'The <code>Database</code> object represents a logical grouping of tables that might reside in a Hive metastore or an RDBMS.',
  },
)

export type Database = Static<typeof DatabaseSchema>

export const GetDatabaseResponseSchema = Type.Object(
  {
    Database: Type.Optional(
      Type.Intersect([
        DatabaseSchema,
        Type.Any({ description: 'The definition of the specified database in the Data Catalog.' }),
      ]),
    ),
  },
  { ref: 'GetDatabaseResponse' },
)

export type GetDatabaseResponse = Static<typeof GetDatabaseResponseSchema>

export const GetDatabaseRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog in which the database resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the database to retrieve. For Hive compatibility, this should be all lowercase.',
      }),
    ]),
  },
  { ref: 'GetDatabaseRequest' },
)

export type GetDatabaseRequest = Static<typeof GetDatabaseRequestSchema>

export const DatabaseListSchema = Type.Array(DatabaseSchema, { ref: 'DatabaseList' })

export type DatabaseList = Static<typeof DatabaseListSchema>

export const GetDatabasesResponseSchema = Type.Object(
  {
    DatabaseList: Type.Intersect([
      DatabaseListSchema,
      Type.Any({
        description: 'A list of <code>Database</code> objects from the specified catalog.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
      ]),
    ),
  },
  { ref: 'GetDatabasesResponse' },
)

export type GetDatabasesResponse = Static<typeof GetDatabasesResponseSchema>

export const CatalogGetterPageSizeSchema = Type.Integer({
  ref: 'CatalogGetterPageSize',
  minimum: 1,
  maximum: 100,
})

export type CatalogGetterPageSize = Static<typeof CatalogGetterPageSizeSchema>

export const ResourceShareTypeSchema = Type.Union(
  [Type.Literal('FOREIGN'), Type.Literal('ALL'), Type.Literal('FEDERATED')],
  { ref: 'ResourceShareType' },
)

export type ResourceShareType = Static<typeof ResourceShareTypeSchema>

export const GetDatabasesRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog from which to retrieve <code>Databases</code>. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        CatalogGetterPageSizeSchema,
        Type.Any({ description: 'The maximum number of databases to return in one response.' }),
      ]),
    ),
    ResourceShareType: Type.Optional(
      Type.Intersect([
        ResourceShareTypeSchema,
        Type.Any({
          description:
            '<p>Allows you to specify that you want to list the databases shared with your account. The allowable values are <code>FEDERATED</code>, <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FEDERATED</code>, will list the federated databases (referencing an external entity) shared with your account.</p> </li> <li> <p>If set to <code>FOREIGN</code>, will list the databases shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will list the databases shared with your account, as well as the databases in yor local account. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'GetDatabasesRequest' },
)

export type GetDatabasesRequest = Static<typeof GetDatabasesRequestSchema>

export const GetDataflowGraphResponseSchema = Type.Object(
  {
    DagNodes: Type.Optional(
      Type.Intersect([
        DagNodesSchema,
        Type.Any({ description: 'A list of the nodes in the resulting DAG.' }),
      ]),
    ),
    DagEdges: Type.Optional(
      Type.Intersect([
        DagEdgesSchema,
        Type.Any({ description: 'A list of the edges in the resulting DAG.' }),
      ]),
    ),
  },
  { ref: 'GetDataflowGraphResponse' },
)

export type GetDataflowGraphResponse = Static<typeof GetDataflowGraphResponseSchema>

export const GetDataflowGraphRequestSchema = Type.Object(
  {
    PythonScript: Type.Optional(
      Type.Intersect([
        PythonScriptSchema,
        Type.Any({ description: 'The Python script to transform.' }),
      ]),
    ),
  },
  { ref: 'GetDataflowGraphRequest' },
)

export type GetDataflowGraphRequest = Static<typeof GetDataflowGraphRequestSchema>

export const GetDevEndpointResponseSchema = Type.Object(
  {
    DevEndpoint: Type.Optional(
      Type.Intersect([
        DevEndpointSchema,
        Type.Any({ description: 'A <code>DevEndpoint</code> definition.' }),
      ]),
    ),
  },
  { ref: 'GetDevEndpointResponse' },
)

export type GetDevEndpointResponse = Static<typeof GetDevEndpointResponseSchema>

export const GetDevEndpointRequestSchema = Type.Object(
  {
    EndpointName: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description: 'Name of the <code>DevEndpoint</code> to retrieve information for.',
      }),
    ]),
  },
  { ref: 'GetDevEndpointRequest' },
)

export type GetDevEndpointRequest = Static<typeof GetDevEndpointRequestSchema>

export const GetDevEndpointsResponseSchema = Type.Object(
  {
    DevEndpoints: Type.Optional(
      Type.Intersect([
        DevEndpointListSchema,
        Type.Any({ description: 'A list of <code>DevEndpoint</code> definitions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A continuation token, if not all <code>DevEndpoint</code> definitions have yet been returned.',
        }),
      ]),
    ),
  },
  { ref: 'GetDevEndpointsResponse' },
)

export type GetDevEndpointsResponse = Static<typeof GetDevEndpointsResponseSchema>

export const GetDevEndpointsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of information to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
  },
  { ref: 'GetDevEndpointsRequest' },
)

export type GetDevEndpointsRequest = Static<typeof GetDevEndpointsRequestSchema>

export const GetJobResponseSchema = Type.Object(
  {
    Job: Type.Optional(
      Type.Intersect([JobSchema, Type.Any({ description: 'The requested job definition.' })]),
    ),
  },
  { ref: 'GetJobResponse' },
)

export type GetJobResponse = Static<typeof GetJobResponseSchema>

export const GetJobRequestSchema = Type.Object(
  {
    JobName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the job definition to retrieve.' }),
    ]),
  },
  { ref: 'GetJobRequest' },
)

export type GetJobRequest = Static<typeof GetJobRequestSchema>

export const JobNameSchema = Type.String({ ref: 'JobName' })

export type JobName = Static<typeof JobNameSchema>

export const RunIdSchema = Type.String({ ref: 'RunId' })

export type RunId = Static<typeof RunIdSchema>

export const JsonValueSchema = Type.String({ ref: 'JsonValue' })

export type JsonValue = Static<typeof JsonValueSchema>

export const JobBookmarkEntrySchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The name of the job in question.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([IntegerValueSchema, Type.Any({ description: 'The version of the job.' })]),
    ),
    Run: Type.Optional(
      Type.Intersect([IntegerValueSchema, Type.Any({ description: 'The run ID number.' })]),
    ),
    Attempt: Type.Optional(
      Type.Intersect([IntegerValueSchema, Type.Any({ description: 'The attempt ID number.' })]),
    ),
    PreviousRunId: Type.Optional(
      Type.Intersect([
        RunIdSchema,
        Type.Any({
          description: 'The unique run identifier associated with the previous job run.',
        }),
      ]),
    ),
    RunId: Type.Optional(
      Type.Intersect([RunIdSchema, Type.Any({ description: 'The run ID number.' })]),
    ),
    JobBookmark: Type.Optional(
      Type.Intersect([JsonValueSchema, Type.Any({ description: 'The bookmark itself.' })]),
    ),
  },
  { ref: 'JobBookmarkEntry', description: 'Defines a point that a job can resume processing.' },
)

export type JobBookmarkEntry = Static<typeof JobBookmarkEntrySchema>

export const GetJobBookmarkResponseSchema = Type.Object(
  {
    JobBookmarkEntry: Type.Optional(
      Type.Intersect([
        JobBookmarkEntrySchema,
        Type.Any({
          description: 'A structure that defines a point that a job can resume processing.',
        }),
      ]),
    ),
  },
  { ref: 'GetJobBookmarkResponse' },
)

export type GetJobBookmarkResponse = Static<typeof GetJobBookmarkResponseSchema>

export const GetJobBookmarkRequestSchema = Type.Object(
  {
    JobName: Type.Intersect([
      JobNameSchema,
      Type.Any({ description: 'The name of the job in question.' }),
    ]),
    RunId: Type.Optional(
      Type.Intersect([
        RunIdSchema,
        Type.Any({ description: 'The unique run identifier associated with this job run.' }),
      ]),
    ),
  },
  { ref: 'GetJobBookmarkRequest' },
)

export type GetJobBookmarkRequest = Static<typeof GetJobBookmarkRequestSchema>

export const GetJobRunResponseSchema = Type.Object(
  {
    JobRun: Type.Optional(
      Type.Intersect([JobRunSchema, Type.Any({ description: 'The requested job-run metadata.' })]),
    ),
  },
  { ref: 'GetJobRunResponse' },
)

export type GetJobRunResponse = Static<typeof GetJobRunResponseSchema>

export const GetJobRunRequestSchema = Type.Object(
  {
    JobName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the job definition being run.' }),
    ]),
    RunId: Type.Intersect([IdStringSchema, Type.Any({ description: 'The ID of the job run.' })]),
    PredecessorsIncluded: Type.Optional(
      Type.Intersect([
        BooleanValueSchema,
        Type.Any({ description: 'True if a list of predecessor runs should be returned.' }),
      ]),
    ),
  },
  { ref: 'GetJobRunRequest' },
)

export type GetJobRunRequest = Static<typeof GetJobRunRequestSchema>

export const GetJobRunsResponseSchema = Type.Object(
  {
    JobRuns: Type.Optional(
      Type.Intersect([
        JobRunListSchema,
        Type.Any({ description: 'A list of job-run metadata objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'A continuation token, if not all requested job runs have been returned.',
        }),
      ]),
    ),
  },
  { ref: 'GetJobRunsResponse' },
)

export type GetJobRunsResponse = Static<typeof GetJobRunsResponseSchema>

export const GetJobRunsRequestSchema = Type.Object(
  {
    JobName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the job definition for which to retrieve all job runs.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of the response.' }),
      ]),
    ),
  },
  { ref: 'GetJobRunsRequest' },
)

export type GetJobRunsRequest = Static<typeof GetJobRunsRequestSchema>

export const GetJobsResponseSchema = Type.Object(
  {
    Jobs: Type.Optional(
      Type.Intersect([JobListSchema, Type.Any({ description: 'A list of job definitions.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'A continuation token, if not all job definitions have yet been returned.',
        }),
      ]),
    ),
  },
  { ref: 'GetJobsResponse' },
)

export type GetJobsResponse = Static<typeof GetJobsResponseSchema>

export const GetJobsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of the response.' }),
      ]),
    ),
  },
  { ref: 'GetJobsRequest' },
)

export type GetJobsRequest = Static<typeof GetJobsRequestSchema>

export const TaskTypeSchema = Type.Union(
  [
    Type.Literal('EVALUATION'),
    Type.Literal('LABELING_SET_GENERATION'),
    Type.Literal('IMPORT_LABELS'),
    Type.Literal('EXPORT_LABELS'),
    Type.Literal('FIND_MATCHES'),
  ],
  { ref: 'TaskType' },
)

export type TaskType = Static<typeof TaskTypeSchema>

export const ReplaceBooleanSchema = Type.Boolean({ ref: 'ReplaceBoolean' })

export type ReplaceBoolean = Static<typeof ReplaceBooleanSchema>

export const ImportLabelsTaskRunPropertiesSchema = Type.Object(
  {
    InputS3Path: Type.Optional(
      Type.Intersect([
        UriStringSchema,
        Type.Any({
          description:
            'The Amazon Simple Storage Service (Amazon S3) path from where you will import the labels.',
        }),
      ]),
    ),
    Replace: Type.Optional(
      Type.Intersect([
        ReplaceBooleanSchema,
        Type.Any({ description: 'Indicates whether to overwrite your existing labels.' }),
      ]),
    ),
  },
  {
    ref: 'ImportLabelsTaskRunProperties',
    description: 'Specifies configuration properties for an importing labels task run.',
  },
)

export type ImportLabelsTaskRunProperties = Static<typeof ImportLabelsTaskRunPropertiesSchema>

export const ExportLabelsTaskRunPropertiesSchema = Type.Object(
  {
    OutputS3Path: Type.Optional(
      Type.Intersect([
        UriStringSchema,
        Type.Any({
          description:
            'The Amazon Simple Storage Service (Amazon S3) path where you will export the labels.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExportLabelsTaskRunProperties',
    description: 'Specifies configuration properties for an exporting labels task run.',
  },
)

export type ExportLabelsTaskRunProperties = Static<typeof ExportLabelsTaskRunPropertiesSchema>

export const LabelingSetGenerationTaskRunPropertiesSchema = Type.Object(
  {
    OutputS3Path: Type.Optional(
      Type.Intersect([
        UriStringSchema,
        Type.Any({
          description:
            'The Amazon Simple Storage Service (Amazon S3) path where you will generate the labeling set.',
        }),
      ]),
    ),
  },
  {
    ref: 'LabelingSetGenerationTaskRunProperties',
    description: 'Specifies configuration properties for a labeling set generation task run.',
  },
)

export type LabelingSetGenerationTaskRunProperties = Static<
  typeof LabelingSetGenerationTaskRunPropertiesSchema
>

export const FindMatchesTaskRunPropertiesSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The job ID for the Find Matches task run.' }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name assigned to the job for the Find Matches task run.' }),
      ]),
    ),
    JobRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The job run ID for the Find Matches task run.' }),
      ]),
    ),
  },
  {
    ref: 'FindMatchesTaskRunProperties',
    description: 'Specifies configuration properties for a Find Matches task run.',
  },
)

export type FindMatchesTaskRunProperties = Static<typeof FindMatchesTaskRunPropertiesSchema>

export const TaskRunPropertiesSchema = Type.Object(
  {
    TaskType: Type.Optional(
      Type.Intersect([TaskTypeSchema, Type.Any({ description: 'The type of task run.' })]),
    ),
    ImportLabelsTaskRunProperties: Type.Optional(
      Type.Intersect([
        ImportLabelsTaskRunPropertiesSchema,
        Type.Any({ description: 'The configuration properties for an importing labels task run.' }),
      ]),
    ),
    ExportLabelsTaskRunProperties: Type.Optional(
      Type.Intersect([
        ExportLabelsTaskRunPropertiesSchema,
        Type.Any({ description: 'The configuration properties for an exporting labels task run.' }),
      ]),
    ),
    LabelingSetGenerationTaskRunProperties: Type.Optional(
      Type.Intersect([
        LabelingSetGenerationTaskRunPropertiesSchema,
        Type.Any({
          description: 'The configuration properties for a labeling set generation task run.',
        }),
      ]),
    ),
    FindMatchesTaskRunProperties: Type.Optional(
      Type.Intersect([
        FindMatchesTaskRunPropertiesSchema,
        Type.Any({ description: 'The configuration properties for a find matches task run.' }),
      ]),
    ),
  },
  { ref: 'TaskRunProperties', description: 'The configuration properties for the task run.' },
)

export type TaskRunProperties = Static<typeof TaskRunPropertiesSchema>

export const GetMLTaskRunResponseSchema = Type.Object(
  {
    TransformId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique identifier of the task run.' }),
      ]),
    ),
    TaskRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique run identifier associated with this run.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TaskStatusTypeSchema,
        Type.Any({ description: 'The status for this task run.' }),
      ]),
    ),
    LogGroupName: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The names of the log groups that are associated with the task run.',
        }),
      ]),
    ),
    Properties: Type.Optional(
      Type.Intersect([
        TaskRunPropertiesSchema,
        Type.Any({ description: 'The list of properties that are associated with the task run.' }),
      ]),
    ),
    ErrorString: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The error strings that are associated with the task run.' }),
      ]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when this task run started.' }),
      ]),
    ),
    LastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when this task run was last modified.' }),
      ]),
    ),
    CompletedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when this task run was completed.' }),
      ]),
    ),
    ExecutionTime: Type.Optional(
      Type.Intersect([
        ExecutionTimeSchema,
        Type.Any({
          description: 'The amount of time (in seconds) that the task run consumed resources.',
        }),
      ]),
    ),
  },
  { ref: 'GetMLTaskRunResponse' },
)

export type GetMLTaskRunResponse = Static<typeof GetMLTaskRunResponseSchema>

export const GetMLTaskRunRequestSchema = Type.Object(
  {
    TransformId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'The unique identifier of the machine learning transform.' }),
    ]),
    TaskRunId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'The unique identifier of the task run.' }),
    ]),
  },
  { ref: 'GetMLTaskRunRequest' },
)

export type GetMLTaskRunRequest = Static<typeof GetMLTaskRunRequestSchema>

export const TaskRunSchema = Type.Object(
  {
    TransformId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique identifier for the transform.' }),
      ]),
    ),
    TaskRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique identifier for this task run.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TaskStatusTypeSchema,
        Type.Any({ description: 'The current status of the requested task run.' }),
      ]),
    ),
    LogGroupName: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The names of the log group for secure logging, associated with this task run.',
        }),
      ]),
    ),
    Properties: Type.Optional(
      Type.Intersect([
        TaskRunPropertiesSchema,
        Type.Any({
          description: 'Specifies configuration properties associated with this task run.',
        }),
      ]),
    ),
    ErrorString: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The list of error strings associated with this task run.' }),
      ]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that this task run started.' }),
      ]),
    ),
    LastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The last point in time that the requested task run was updated.',
        }),
      ]),
    ),
    CompletedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The last point in time that the requested task run was completed.',
        }),
      ]),
    ),
    ExecutionTime: Type.Optional(
      Type.Intersect([
        ExecutionTimeSchema,
        Type.Any({
          description: 'The amount of time (in seconds) that the task run consumed resources.',
        }),
      ]),
    ),
  },
  {
    ref: 'TaskRun',
    description: 'The sampling parameters that are associated with the machine learning transform.',
  },
)

export type TaskRun = Static<typeof TaskRunSchema>

export const TaskRunListSchema = Type.Array(TaskRunSchema, { ref: 'TaskRunList' })

export type TaskRunList = Static<typeof TaskRunListSchema>

export const PaginationTokenSchema = Type.String({ ref: 'PaginationToken' })

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const GetMLTaskRunsResponseSchema = Type.Object(
  {
    TaskRuns: Type.Optional(
      Type.Intersect([
        TaskRunListSchema,
        Type.Any({ description: 'A list of task runs that are associated with the transform.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A pagination token, if more results are available.' }),
      ]),
    ),
  },
  { ref: 'GetMLTaskRunsResponse' },
)

export type GetMLTaskRunsResponse = Static<typeof GetMLTaskRunsResponseSchema>

export const TaskRunFilterCriteriaSchema = Type.Object(
  {
    TaskRunType: Type.Optional(
      Type.Intersect([TaskTypeSchema, Type.Any({ description: 'The type of task run.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TaskStatusTypeSchema,
        Type.Any({ description: 'The current status of the task run.' }),
      ]),
    ),
    StartedBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter on task runs started before this date.' }),
      ]),
    ),
    StartedAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter on task runs started after this date.' }),
      ]),
    ),
  },
  {
    ref: 'TaskRunFilterCriteria',
    description:
      'The criteria that are used to filter the task runs for the machine learning transform.',
  },
)

export type TaskRunFilterCriteria = Static<typeof TaskRunFilterCriteriaSchema>

export const TaskRunSortColumnTypeSchema = Type.Union(
  [Type.Literal('TASK_RUN_TYPE'), Type.Literal('STATUS'), Type.Literal('STARTED')],
  { ref: 'TaskRunSortColumnType' },
)

export type TaskRunSortColumnType = Static<typeof TaskRunSortColumnTypeSchema>

export const SortDirectionTypeSchema = Type.Union(
  [Type.Literal('DESCENDING'), Type.Literal('ASCENDING')],
  { ref: 'SortDirectionType' },
)

export type SortDirectionType = Static<typeof SortDirectionTypeSchema>

export const TaskRunSortCriteriaSchema = Type.Object(
  {
    Column: Type.Intersect([
      TaskRunSortColumnTypeSchema,
      Type.Any({
        description:
          'The column to be used to sort the list of task runs for the machine learning transform.',
      }),
    ]),
    SortDirection: Type.Intersect([
      SortDirectionTypeSchema,
      Type.Any({
        description:
          'The sort direction to be used to sort the list of task runs for the machine learning transform.',
      }),
    ]),
  },
  {
    ref: 'TaskRunSortCriteria',
    description:
      'The sorting criteria that are used to sort the list of task runs for the machine learning transform.',
  },
)

export type TaskRunSortCriteria = Static<typeof TaskRunSortCriteriaSchema>

export const GetMLTaskRunsRequestSchema = Type.Object(
  {
    TransformId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'The unique identifier of the machine learning transform.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A token for pagination of the results. The default is empty.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return. ' }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        TaskRunFilterCriteriaSchema,
        Type.Any({
          description:
            'The filter criteria, in the <code>TaskRunFilterCriteria</code> structure, for the task run.',
        }),
      ]),
    ),
    Sort: Type.Optional(
      Type.Intersect([
        TaskRunSortCriteriaSchema,
        Type.Any({
          description:
            'The sorting criteria, in the <code>TaskRunSortCriteria</code> structure, for the task run.',
        }),
      ]),
    ),
  },
  { ref: 'GetMLTaskRunsRequest' },
)

export type GetMLTaskRunsRequest = Static<typeof GetMLTaskRunsRequestSchema>

export const TransformStatusTypeSchema = Type.Union(
  [Type.Literal('NOT_READY'), Type.Literal('READY'), Type.Literal('DELETING')],
  { ref: 'TransformStatusType' },
)

export type TransformStatusType = Static<typeof TransformStatusTypeSchema>

export const RecordsCountSchema = Type.Integer({ ref: 'RecordsCount' })

export type RecordsCount = Static<typeof RecordsCountSchema>

export const ConfusionMatrixSchema = Type.Object(
  {
    NumTruePositives: Type.Optional(
      Type.Intersect([
        RecordsCountSchema,
        Type.Any({
          description:
            'The number of matches in the data that the transform correctly found, in the confusion matrix for your transform.',
        }),
      ]),
    ),
    NumFalsePositives: Type.Optional(
      Type.Intersect([
        RecordsCountSchema,
        Type.Any({
          description:
            'The number of nonmatches in the data that the transform incorrectly classified as a match, in the confusion matrix for your transform.',
        }),
      ]),
    ),
    NumTrueNegatives: Type.Optional(
      Type.Intersect([
        RecordsCountSchema,
        Type.Any({
          description:
            'The number of nonmatches in the data that the transform correctly rejected, in the confusion matrix for your transform.',
        }),
      ]),
    ),
    NumFalseNegatives: Type.Optional(
      Type.Intersect([
        RecordsCountSchema,
        Type.Any({
          description:
            "The number of matches in the data that the transform didn't find, in the confusion matrix for your transform.",
        }),
      ]),
    ),
  },
  {
    ref: 'ConfusionMatrix',
    description:
      '<p>The confusion matrix shows you what your transform is predicting accurately and what types of errors it is making.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Confusion_matrix">Confusion matrix</a> in Wikipedia.</p>',
  },
)

export type ConfusionMatrix = Static<typeof ConfusionMatrixSchema>

export const ColumnImportanceSchema = Type.Object(
  {
    ColumnName: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of a column.' })]),
    ),
    Importance: Type.Optional(
      Type.Intersect([
        GenericBoundedDoubleSchema,
        Type.Any({ description: 'The column importance score for the column, as a decimal.' }),
      ]),
    ),
  },
  {
    ref: 'ColumnImportance',
    description:
      '<p>A structure containing the column name and column importance score for a column. </p> <p>Column importance helps you understand how columns contribute to your model, by identifying which columns in your records are more important than others.</p>',
  },
)

export type ColumnImportance = Static<typeof ColumnImportanceSchema>

export const ColumnImportanceListSchema = Type.Array(ColumnImportanceSchema, {
  ref: 'ColumnImportanceList',
  minItems: 0,
  maxItems: 100,
})

export type ColumnImportanceList = Static<typeof ColumnImportanceListSchema>

export const FindMatchesMetricsSchema = Type.Object(
  {
    AreaUnderPRCurve: Type.Optional(
      Type.Intersect([
        GenericBoundedDoubleSchema,
        Type.Any({
          description:
            '<p>The area under the precision/recall curve (AUPRC) is a single number measuring the overall quality of the transform, that is independent of the choice made for precision vs. recall. Higher values indicate that you have a more attractive precision vs. recall tradeoff.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Precision_and_recall">Precision and recall</a> in Wikipedia.</p>',
        }),
      ]),
    ),
    Precision: Type.Optional(
      Type.Intersect([
        GenericBoundedDoubleSchema,
        Type.Any({
          description:
            '<p>The precision metric indicates when often your transform is correct when it predicts a match. Specifically, it measures how well the transform finds true positives from the total true positives possible.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Precision_and_recall">Precision and recall</a> in Wikipedia.</p>',
        }),
      ]),
    ),
    Recall: Type.Optional(
      Type.Intersect([
        GenericBoundedDoubleSchema,
        Type.Any({
          description:
            '<p>The recall metric indicates that for an actual match, how often your transform predicts the match. Specifically, it measures how well the transform finds true positives from the total records in the source data.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Precision_and_recall">Precision and recall</a> in Wikipedia.</p>',
        }),
      ]),
    ),
    F1: Type.Optional(
      Type.Intersect([
        GenericBoundedDoubleSchema,
        Type.Any({
          description:
            '<p>The maximum F1 metric indicates the transform\'s accuracy between 0 and 1, where 1 is the best accuracy.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/F1_score">F1 score</a> in Wikipedia.</p>',
        }),
      ]),
    ),
    ConfusionMatrix: Type.Optional(
      Type.Intersect([
        ConfusionMatrixSchema,
        Type.Any({
          description:
            '<p>The confusion matrix shows you what your transform is predicting accurately and what types of errors it is making.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Confusion_matrix">Confusion matrix</a> in Wikipedia.</p>',
        }),
      ]),
    ),
    ColumnImportances: Type.Optional(
      Type.Intersect([
        ColumnImportanceListSchema,
        Type.Any({
          description:
            'A list of <code>ColumnImportance</code> structures containing column importance metrics, sorted in order of descending importance.',
        }),
      ]),
    ),
  },
  {
    ref: 'FindMatchesMetrics',
    description:
      'The evaluation metrics for the find matches algorithm. The quality of your machine learning transform is measured by getting your transform to predict some matches and comparing the results to known matches from the same dataset. The quality metrics are based on a subset of your data, so they are not precise.',
  },
)

export type FindMatchesMetrics = Static<typeof FindMatchesMetricsSchema>

export const EvaluationMetricsSchema = Type.Object(
  {
    TransformType: Type.Intersect([
      TransformTypeSchema,
      Type.Any({ description: 'The type of machine learning transform.' }),
    ]),
    FindMatchesMetrics: Type.Optional(
      Type.Intersect([
        FindMatchesMetricsSchema,
        Type.Any({ description: 'The evaluation metrics for the find matches algorithm.' }),
      ]),
    ),
  },
  {
    ref: 'EvaluationMetrics',
    description:
      'Evaluation metrics provide an estimate of the quality of your machine learning transform.',
  },
)

export type EvaluationMetrics = Static<typeof EvaluationMetricsSchema>

export const LabelCountSchema = Type.Integer({ ref: 'LabelCount' })

export type LabelCount = Static<typeof LabelCountSchema>

export const SchemaColumnSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ColumnNameStringSchema,
        Type.Any({ description: 'The name of the column.' }),
      ]),
    ),
    DataType: Type.Optional(
      Type.Intersect([
        ColumnTypeStringSchema,
        Type.Any({ description: 'The type of data in the column.' }),
      ]),
    ),
  },
  {
    ref: 'SchemaColumn',
    description:
      'A key-value pair representing a column and data type that this transform can run against. The <code>Schema</code> parameter of the <code>MLTransform</code> may contain up to 100 of these structures.',
  },
)

export type SchemaColumn = Static<typeof SchemaColumnSchema>

export const TransformSchemaSchema = Type.Array(SchemaColumnSchema, {
  ref: 'TransformSchema',
  maxItems: 100,
})

export type TransformSchema = Static<typeof TransformSchemaSchema>

export const GetMLTransformResponseSchema = Type.Object(
  {
    TransformId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({
          description:
            'The unique identifier of the transform, generated at the time that the transform was created.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The unique name given to the transform when it was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the transform.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TransformStatusTypeSchema,
        Type.Any({
          description:
            'The last known status of the transform (to indicate whether it can be used or not). One of "NOT_READY", "READY", or "DELETING".',
        }),
      ]),
    ),
    CreatedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the transform was created.' }),
      ]),
    ),
    LastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the transform was last modified.' }),
      ]),
    ),
    InputRecordTables: Type.Optional(
      Type.Intersect([
        GlueTablesSchema,
        Type.Any({ description: 'A list of Glue table definitions used by the transform.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        TransformParametersSchema,
        Type.Any({
          description: 'The configuration parameters that are specific to the algorithm used.',
        }),
      ]),
    ),
    EvaluationMetrics: Type.Optional(
      Type.Intersect([
        EvaluationMetricsSchema,
        Type.Any({ description: 'The latest evaluation metrics.' }),
      ]),
    ),
    LabelCount: Type.Optional(
      Type.Intersect([
        LabelCountSchema,
        Type.Any({ description: 'The number of labels available for this transform.' }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        TransformSchemaSchema,
        Type.Any({
          description:
            'The <code>Map&lt;Column, Type&gt;</code> object that represents the schema that this transform accepts. Has an upper bound of 100 columns.',
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleStringSchema,
        Type.Any({
          description:
            'The name or Amazon Resource Name (ARN) of the IAM role with the required permissions.',
        }),
      ]),
    ),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
        }),
      ]),
    ),
    WorkerType: Type.Optional(
      Type.Intersect([
        WorkerTypeSchema,
        Type.Any({
          description:
            '<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul>',
        }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of workers of a defined <code>workerType</code> that are allocated when this task runs.',
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The timeout for a task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
      ]),
    ),
    MaxRetries: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The maximum number of times to retry a task for this transform after a task run fails.',
        }),
      ]),
    ),
    TransformEncryption: Type.Optional(
      Type.Intersect([
        TransformEncryptionSchema,
        Type.Any({
          description:
            'The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.',
        }),
      ]),
    ),
  },
  { ref: 'GetMLTransformResponse' },
)

export type GetMLTransformResponse = Static<typeof GetMLTransformResponseSchema>

export const GetMLTransformRequestSchema = Type.Object(
  {
    TransformId: Type.Intersect([
      HashStringSchema,
      Type.Any({
        description:
          'The unique identifier of the transform, generated at the time that the transform was created.',
      }),
    ]),
  },
  { ref: 'GetMLTransformRequest' },
)

export type GetMLTransformRequest = Static<typeof GetMLTransformRequestSchema>

export const MLTransformSchema = Type.Object(
  {
    TransformId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({
          description:
            'The unique transform ID that is generated for the machine learning transform. The ID is guaranteed to be unique and does not change.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'A user-defined name for the machine learning transform. Names are not guaranteed unique and can be changed at any time.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({
          description:
            'A user-defined, long-form description text for the machine learning transform. Descriptions are not guaranteed to be unique and can be changed at any time.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TransformStatusTypeSchema,
        Type.Any({ description: 'The current status of the machine learning transform.' }),
      ]),
    ),
    CreatedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A timestamp. The time and date that this machine learning transform was created.',
        }),
      ]),
    ),
    LastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A timestamp. The last point in time when this machine learning transform was modified.',
        }),
      ]),
    ),
    InputRecordTables: Type.Optional(
      Type.Intersect([
        GlueTablesSchema,
        Type.Any({ description: 'A list of Glue table definitions used by the transform.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        TransformParametersSchema,
        Type.Any({
          description:
            'A <code>TransformParameters</code> object. You can use parameters to tune (customize) the behavior of the machine learning transform by specifying what data it learns from and your preference on various tradeoffs (such as precious vs. recall, or accuracy vs. cost).',
        }),
      ]),
    ),
    EvaluationMetrics: Type.Optional(
      Type.Intersect([
        EvaluationMetricsSchema,
        Type.Any({
          description:
            'An <code>EvaluationMetrics</code> object. Evaluation metrics provide an estimate of the quality of your machine learning transform.',
        }),
      ]),
    ),
    LabelCount: Type.Optional(
      Type.Intersect([
        LabelCountSchema,
        Type.Any({
          description:
            'A count identifier for the labeling files generated by Glue for this transform. As you create a better transform, you can iteratively download, label, and upload the labeling file.',
        }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        TransformSchemaSchema,
        Type.Any({
          description:
            'A map of key-value pairs representing the columns and data types that this transform can run against. Has an upper bound of 100 columns.',
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleStringSchema,
        Type.Any({
          description:
            '<p>The name or Amazon Resource Name (ARN) of the IAM role with the required permissions. The required permissions include both Glue service role permissions to Glue resources, and Amazon S3 permissions required by the transform. </p> <ul> <li> <p>This role needs Glue service role permissions to allow access to resources in Glue. See <a href="https://docs.aws.amazon.com/glue/latest/dg/attach-policy-iam-user.html">Attach a Policy to IAM Users That Access Glue</a>.</p> </li> <li> <p>This role needs permission to your Amazon Simple Storage Service (Amazon S3) sources, targets, temporary directory, scripts, and any libraries used by the task run for this transform.</p> </li> </ul>',
        }),
      ]),
    ),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="http://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
        }),
      ]),
    ),
    WorkerType: Type.Optional(
      Type.Intersect([
        WorkerTypeSchema,
        Type.Any({
          description:
            '<p>The type of predefined worker that is allocated when a task of this transform runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul>',
        }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            '<p>The number of workers of a defined <code>workerType</code> that are allocated when a task of the transform runs.</p> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p>',
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({ description: 'The timeout in minutes of the machine learning transform.' }),
      ]),
    ),
    MaxRetries: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The maximum number of times to retry after an <code>MLTaskRun</code> of the machine learning transform fails.',
        }),
      ]),
    ),
    TransformEncryption: Type.Optional(
      Type.Intersect([
        TransformEncryptionSchema,
        Type.Any({
          description:
            'The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.',
        }),
      ]),
    ),
  },
  { ref: 'MLTransform', description: 'A structure for a machine learning transform.' },
)

export type MLTransform = Static<typeof MLTransformSchema>

export const TransformListSchema = Type.Array(MLTransformSchema, { ref: 'TransformList' })

export type TransformList = Static<typeof TransformListSchema>

export const GetMLTransformsResponseSchema = Type.Object(
  {
    Transforms: Type.Intersect([
      TransformListSchema,
      Type.Any({ description: 'A list of machine learning transforms.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A pagination token, if more results are available.' }),
      ]),
    ),
  },
  { ref: 'GetMLTransformsResponse' },
)

export type GetMLTransformsResponse = Static<typeof GetMLTransformsResponseSchema>

export const TransformFilterCriteriaSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'A unique transform name that is used to filter the machine learning transforms.',
        }),
      ]),
    ),
    TransformType: Type.Optional(
      Type.Intersect([
        TransformTypeSchema,
        Type.Any({
          description:
            'The type of machine learning transform that is used to filter the machine learning transforms.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TransformStatusTypeSchema,
        Type.Any({
          description:
            'Filters the list of machine learning transforms by the last known status of the transforms (to indicate whether a transform can be used or not). One of "NOT_READY", "READY", or "DELETING".',
        }),
      ]),
    ),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
        }),
      ]),
    ),
    CreatedBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time and date before which the transforms were created.' }),
      ]),
    ),
    CreatedAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time and date after which the transforms were created.' }),
      ]),
    ),
    LastModifiedBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter on transforms last modified before this date.' }),
      ]),
    ),
    LastModifiedAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter on transforms last modified after this date.' }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        TransformSchemaSchema,
        Type.Any({
          description:
            'Filters on datasets with a specific schema. The <code>Map&lt;Column, Type&gt;</code> object is an array of key-value pairs representing the schema this transform accepts, where <code>Column</code> is the name of a column, and <code>Type</code> is the type of the data such as an integer or string. Has an upper bound of 100 columns.',
        }),
      ]),
    ),
  },
  {
    ref: 'TransformFilterCriteria',
    description: 'The criteria used to filter the machine learning transforms.',
  },
)

export type TransformFilterCriteria = Static<typeof TransformFilterCriteriaSchema>

export const TransformSortColumnTypeSchema = Type.Union(
  [
    Type.Literal('NAME'),
    Type.Literal('TRANSFORM_TYPE'),
    Type.Literal('STATUS'),
    Type.Literal('CREATED'),
    Type.Literal('LAST_MODIFIED'),
  ],
  { ref: 'TransformSortColumnType' },
)

export type TransformSortColumnType = Static<typeof TransformSortColumnTypeSchema>

export const TransformSortCriteriaSchema = Type.Object(
  {
    Column: Type.Intersect([
      TransformSortColumnTypeSchema,
      Type.Any({
        description:
          'The column to be used in the sorting criteria that are associated with the machine learning transform.',
      }),
    ]),
    SortDirection: Type.Intersect([
      SortDirectionTypeSchema,
      Type.Any({
        description:
          'The sort direction to be used in the sorting criteria that are associated with the machine learning transform.',
      }),
    ]),
  },
  {
    ref: 'TransformSortCriteria',
    description: 'The sorting criteria that are associated with the machine learning transform.',
  },
)

export type TransformSortCriteria = Static<typeof TransformSortCriteriaSchema>

export const GetMLTransformsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A paginated token to offset the results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        TransformFilterCriteriaSchema,
        Type.Any({ description: 'The filter transformation criteria.' }),
      ]),
    ),
    Sort: Type.Optional(
      Type.Intersect([
        TransformSortCriteriaSchema,
        Type.Any({ description: 'The sorting criteria.' }),
      ]),
    ),
  },
  { ref: 'GetMLTransformsRequest' },
)

export type GetMLTransformsRequest = Static<typeof GetMLTransformsRequestSchema>

export const TableNameSchema = Type.String({ ref: 'TableName' })

export type TableName = Static<typeof TableNameSchema>

export const SchemaPathStringSchema = Type.String({ ref: 'SchemaPathString' })

export type SchemaPathString = Static<typeof SchemaPathStringSchema>

export const FieldTypeSchema = Type.String({ ref: 'FieldType' })

export type FieldType = Static<typeof FieldTypeSchema>

export const MappingEntrySchema = Type.Object(
  {
    SourceTable: Type.Optional(
      Type.Intersect([TableNameSchema, Type.Any({ description: 'The name of the source table.' })]),
    ),
    SourcePath: Type.Optional(
      Type.Intersect([SchemaPathStringSchema, Type.Any({ description: 'The source path.' })]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([FieldTypeSchema, Type.Any({ description: 'The source type.' })]),
    ),
    TargetTable: Type.Optional(
      Type.Intersect([TableNameSchema, Type.Any({ description: 'The target table.' })]),
    ),
    TargetPath: Type.Optional(
      Type.Intersect([SchemaPathStringSchema, Type.Any({ description: 'The target path.' })]),
    ),
    TargetType: Type.Optional(
      Type.Intersect([FieldTypeSchema, Type.Any({ description: 'The target type.' })]),
    ),
  },
  { ref: 'MappingEntry', description: 'Defines a mapping.' },
)

export type MappingEntry = Static<typeof MappingEntrySchema>

export const MappingListSchema = Type.Array(MappingEntrySchema, { ref: 'MappingList' })

export type MappingList = Static<typeof MappingListSchema>

export const GetMappingResponseSchema = Type.Object(
  {
    Mapping: Type.Intersect([
      MappingListSchema,
      Type.Any({ description: 'A list of mappings to the specified targets.' }),
    ]),
  },
  { ref: 'GetMappingResponse' },
)

export type GetMappingResponse = Static<typeof GetMappingResponseSchema>

export const CatalogEntrySchema = Type.Object(
  {
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The database in which the table metadata resides.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the table in question.' }),
    ]),
  },
  { ref: 'CatalogEntry', description: 'Specifies a table definition in the Glue Data Catalog.' },
)

export type CatalogEntry = Static<typeof CatalogEntrySchema>

export const CatalogEntriesSchema = Type.Array(CatalogEntrySchema, { ref: 'CatalogEntries' })

export type CatalogEntries = Static<typeof CatalogEntriesSchema>

export const LocationSchema = Type.Object(
  {
    Jdbc: Type.Optional(
      Type.Intersect([CodeGenNodeArgsSchema, Type.Any({ description: 'A JDBC location.' })]),
    ),
    S3: Type.Optional(
      Type.Intersect([
        CodeGenNodeArgsSchema,
        Type.Any({ description: 'An Amazon Simple Storage Service (Amazon S3) location.' }),
      ]),
    ),
    DynamoDB: Type.Optional(
      Type.Intersect([
        CodeGenNodeArgsSchema,
        Type.Any({ description: 'An Amazon DynamoDB table location.' }),
      ]),
    ),
  },
  { ref: 'Location', description: 'The location of resources.' },
)

export type Location = Static<typeof LocationSchema>

export const GetMappingRequestSchema = Type.Object(
  {
    Source: Type.Intersect([
      CatalogEntrySchema,
      Type.Any({ description: 'Specifies the source table.' }),
    ]),
    Sinks: Type.Optional(
      Type.Intersect([CatalogEntriesSchema, Type.Any({ description: 'A list of target tables.' })]),
    ),
    Location: Type.Optional(
      Type.Intersect([LocationSchema, Type.Any({ description: 'Parameters for the mapping.' })]),
    ),
  },
  { ref: 'GetMappingRequest' },
)

export type GetMappingRequest = Static<typeof GetMappingRequestSchema>

export const GetPartitionResponseSchema = Type.Object(
  {
    Partition: Type.Optional(
      Type.Intersect([
        PartitionSchema,
        Type.Any({
          description: 'The requested information, in the form of a <code>Partition</code> object.',
        }),
      ]),
    ),
  },
  { ref: 'GetPartitionResponse' },
)

export type GetPartitionResponse = Static<typeof GetPartitionResponseSchema>

export const GetPartitionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the catalog database where the partition resides.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: "The name of the partition's table." }),
    ]),
    PartitionValues: Type.Intersect([
      ValueStringListSchema,
      Type.Any({ description: 'The values that define the partition.' }),
    ]),
  },
  { ref: 'GetPartitionRequest' },
)

export type GetPartitionRequest = Static<typeof GetPartitionRequestSchema>

export const KeySchemaElementSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of a partition key.' }),
    ]),
    Type: Type.Intersect([
      ColumnTypeStringSchema,
      Type.Any({ description: 'The type of a partition key.' }),
    ]),
  },
  { ref: 'KeySchemaElement', description: 'A partition key pair consisting of a name and a type.' },
)

export type KeySchemaElement = Static<typeof KeySchemaElementSchema>

export const KeySchemaElementListSchema = Type.Array(KeySchemaElementSchema, {
  ref: 'KeySchemaElementList',
  minItems: 1,
})

export type KeySchemaElementList = Static<typeof KeySchemaElementListSchema>

export const PartitionIndexStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'PartitionIndexStatus' },
)

export type PartitionIndexStatus = Static<typeof PartitionIndexStatusSchema>

export const BackfillErrorCodeSchema = Type.Union(
  [
    Type.Literal('ENCRYPTED_PARTITION_ERROR'),
    Type.Literal('INTERNAL_ERROR'),
    Type.Literal('INVALID_PARTITION_TYPE_DATA_ERROR'),
    Type.Literal('MISSING_PARTITION_VALUE_ERROR'),
    Type.Literal('UNSUPPORTED_PARTITION_CHARACTER_ERROR'),
  ],
  { ref: 'BackfillErrorCode' },
)

export type BackfillErrorCode = Static<typeof BackfillErrorCodeSchema>

export const BackfillErroredPartitionsListSchema = Type.Array(PartitionValueListSchema, {
  ref: 'BackfillErroredPartitionsList',
})

export type BackfillErroredPartitionsList = Static<typeof BackfillErroredPartitionsListSchema>

export const BackfillErrorSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        BackfillErrorCodeSchema,
        Type.Any({
          description:
            'The error code for an error that occurred when registering partition indexes for an existing table.',
        }),
      ]),
    ),
    Partitions: Type.Optional(
      Type.Intersect([
        BackfillErroredPartitionsListSchema,
        Type.Any({ description: 'A list of a limited number of partitions in the response.' }),
      ]),
    ),
  },
  {
    ref: 'BackfillError',
    description:
      "<p>A list of errors that can occur when registering partition indexes for an existing table.</p> <p>These errors give the details about why an index registration failed and provide a limited number of partitions in the response, so that you can fix the partitions at fault and try registering the index again. The most common set of errors that can occur are categorized as follows:</p> <ul> <li> <p>EncryptedPartitionError: The partitions are encrypted.</p> </li> <li> <p>InvalidPartitionTypeDataError: The partition value doesn't match the data type for that partition column.</p> </li> <li> <p>MissingPartitionValueError: The partitions are encrypted.</p> </li> <li> <p>UnsupportedPartitionCharacterError: Characters inside the partition value are not supported. For example: U+0000 , U+0001, U+0002.</p> </li> <li> <p>InternalError: Any error which does not belong to other error codes.</p> </li> </ul>",
  },
)

export type BackfillError = Static<typeof BackfillErrorSchema>

export const BackfillErrorsSchema = Type.Array(BackfillErrorSchema, { ref: 'BackfillErrors' })

export type BackfillErrors = Static<typeof BackfillErrorsSchema>

export const PartitionIndexDescriptorSchema = Type.Object(
  {
    IndexName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the partition index.' }),
    ]),
    Keys: Type.Intersect([
      KeySchemaElementListSchema,
      Type.Any({
        description:
          'A list of one or more keys, as <code>KeySchemaElement</code> structures, for the partition index.',
      }),
    ]),
    IndexStatus: Type.Intersect([
      PartitionIndexStatusSchema,
      Type.Any({
        description:
          '<p>The status of the partition index. </p> <p>The possible statuses are:</p> <ul> <li> <p>CREATING: The index is being created. When an index is in a CREATING state, the index or its table cannot be deleted.</p> </li> <li> <p>ACTIVE: The index creation succeeds.</p> </li> <li> <p>FAILED: The index creation fails. </p> </li> <li> <p>DELETING: The index is deleted from the list of indexes.</p> </li> </ul>',
      }),
    ]),
    BackfillErrors: Type.Optional(
      Type.Intersect([
        BackfillErrorsSchema,
        Type.Any({
          description:
            'A list of errors that can occur when registering partition indexes for an existing table.',
        }),
      ]),
    ),
  },
  {
    ref: 'PartitionIndexDescriptor',
    description: 'A descriptor for a partition index in a table.',
  },
)

export type PartitionIndexDescriptor = Static<typeof PartitionIndexDescriptorSchema>

export const PartitionIndexDescriptorListSchema = Type.Array(PartitionIndexDescriptorSchema, {
  ref: 'PartitionIndexDescriptorList',
})

export type PartitionIndexDescriptorList = Static<typeof PartitionIndexDescriptorListSchema>

export const GetPartitionIndexesResponseSchema = Type.Object(
  {
    PartitionIndexDescriptorList: Type.Optional(
      Type.Intersect([
        PartitionIndexDescriptorListSchema,
        Type.Any({ description: 'A list of index descriptors.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A continuation token, present if the current list segment is not the last.',
        }),
      ]),
    ),
  },
  { ref: 'GetPartitionIndexesResponse' },
)

export type GetPartitionIndexesResponse = Static<typeof GetPartitionIndexesResponseSchema>

export const GetPartitionIndexesRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({ description: 'The catalog ID where the table resides.' }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'Specifies the name of a database from which you want to retrieve partition indexes.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'Specifies the name of a table for which you want to retrieve the partition indexes.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, included if this is a continuation call.' }),
      ]),
    ),
  },
  { ref: 'GetPartitionIndexesRequest' },
)

export type GetPartitionIndexesRequest = Static<typeof GetPartitionIndexesRequestSchema>

export const GetPartitionsResponseSchema = Type.Object(
  {
    Partitions: Type.Optional(
      Type.Intersect([
        PartitionListSchema,
        Type.Any({ description: 'A list of requested partitions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if the returned list of partitions does not include the last one.',
        }),
      ]),
    ),
  },
  { ref: 'GetPartitionsResponse' },
)

export type GetPartitionsResponse = Static<typeof GetPartitionsResponseSchema>

export const PredicateStringSchema = Type.String({
  ref: 'PredicateString',
  minLength: 0,
  maxLength: 2048,
})

export type PredicateString = Static<typeof PredicateStringSchema>

export const TotalSegmentsIntegerSchema = Type.Integer({
  ref: 'TotalSegmentsInteger',
  minimum: 1,
  maximum: 10,
})

export type TotalSegmentsInteger = Static<typeof TotalSegmentsIntegerSchema>

export const SegmentSchema = Type.Object(
  {
    SegmentNumber: Type.Intersect([
      NonNegativeIntegerSchema,
      Type.Any({
        description:
          'The zero-based index number of the segment. For example, if the total number of segments is 4, <code>SegmentNumber</code> values range from 0 through 3.',
      }),
    ]),
    TotalSegments: Type.Intersect([
      TotalSegmentsIntegerSchema,
      Type.Any({ description: 'The total number of segments.' }),
    ]),
  },
  {
    ref: 'Segment',
    description:
      "Defines a non-overlapping region of a table's partitions, allowing multiple requests to be run in parallel.",
  },
)

export type Segment = Static<typeof SegmentSchema>

export const BooleanNullableSchema = Type.Boolean({ ref: 'BooleanNullable' })

export type BooleanNullable = Static<typeof BooleanNullableSchema>

export const GetPartitionsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the catalog database where the partitions reside.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: "The name of the partitions' table." }),
    ]),
    Expression: Type.Optional(
      Type.Intersect([
        PredicateStringSchema,
        Type.Any({
          description:
            "<p>An expression that filters the partitions to be returned.</p> <p>The expression uses SQL syntax similar to the SQL <code>WHERE</code> filter clause. The SQL statement parser <a href=\"http://jsqlparser.sourceforge.net/home.php\">JSQLParser</a> parses the expression. </p> <p> <i>Operators</i>: The following are the operators that you can use in the <code>Expression</code> API call:</p> <dl> <dt>=</dt> <dd> <p>Checks whether the values of the two operands are equal; if yes, then the condition becomes true.</p> <p>Example: Assume 'variable a' holds 10 and 'variable b' holds 20. </p> <p>(a = b) is not true.</p> </dd> <dt>&lt; &gt;</dt> <dd> <p>Checks whether the values of two operands are equal; if the values are not equal, then the condition becomes true.</p> <p>Example: (a &lt; &gt; b) is true.</p> </dd> <dt>&gt;</dt> <dd> <p>Checks whether the value of the left operand is greater than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt; b) is not true.</p> </dd> <dt>&lt;</dt> <dd> <p>Checks whether the value of the left operand is less than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt; b) is true.</p> </dd> <dt>&gt;=</dt> <dd> <p>Checks whether the value of the left operand is greater than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt;= b) is not true.</p> </dd> <dt>&lt;=</dt> <dd> <p>Checks whether the value of the left operand is less than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt;= b) is true.</p> </dd> <dt>AND, OR, IN, BETWEEN, LIKE, NOT, IS NULL</dt> <dd> <p>Logical operators.</p> </dd> </dl> <p> <i>Supported Partition Key Types</i>: The following are the supported partition keys.</p> <ul> <li> <p> <code>string</code> </p> </li> <li> <p> <code>date</code> </p> </li> <li> <p> <code>timestamp</code> </p> </li> <li> <p> <code>int</code> </p> </li> <li> <p> <code>bigint</code> </p> </li> <li> <p> <code>long</code> </p> </li> <li> <p> <code>tinyint</code> </p> </li> <li> <p> <code>smallint</code> </p> </li> <li> <p> <code>decimal</code> </p> </li> </ul> <p>If an type is encountered that is not valid, an exception is thrown. </p> <p>The following list shows the valid operators on each type. When you define a crawler, the <code>partitionKey</code> type is created as a <code>STRING</code>, to be compatible with the catalog partitions. </p> <p> <i>Sample API Call</i>: </p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if this is not the first call to retrieve these partitions.',
        }),
      ]),
    ),
    Segment: Type.Optional(
      Type.Intersect([
        SegmentSchema,
        Type.Any({ description: "The segment of the table's partitions to scan in this request." }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description: 'The maximum number of partitions to return in a single response.',
        }),
      ]),
    ),
    ExcludeColumnSchema: Type.Optional(
      Type.Intersect([
        BooleanNullableSchema,
        Type.Any({
          description:
            'When true, specifies not returning the partition column schema. Useful when you are interested only in other partition attributes such as partition values or location. This approach avoids the problem of a large response by not returning duplicate data.',
        }),
      ]),
    ),
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdStringSchema,
        Type.Any({ description: 'The transaction ID at which to read the partition contents.' }),
      ]),
    ),
    QueryAsOfTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time as of when to read the partition contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
        }),
      ]),
    ),
  },
  { ref: 'GetPartitionsRequest' },
)

export type GetPartitionsRequest = Static<typeof GetPartitionsRequestSchema>

export const GetPlanResponseSchema = Type.Object(
  {
    PythonScript: Type.Optional(
      Type.Intersect([
        PythonScriptSchema,
        Type.Any({ description: 'A Python script to perform the mapping.' }),
      ]),
    ),
    ScalaCode: Type.Optional(
      Type.Intersect([
        ScalaCodeSchema,
        Type.Any({ description: 'The Scala code to perform the mapping.' }),
      ]),
    ),
  },
  { ref: 'GetPlanResponse' },
)

export type GetPlanResponse = Static<typeof GetPlanResponseSchema>

export const AdditionalPlanOptionsMapSchema = Type.Record(Type.String(), GenericStringSchema, {
  ref: 'AdditionalPlanOptionsMap',
})

export type AdditionalPlanOptionsMap = Static<typeof AdditionalPlanOptionsMapSchema>

export const GetPlanRequestSchema = Type.Object(
  {
    Mapping: Type.Intersect([
      MappingListSchema,
      Type.Any({ description: 'The list of mappings from a source table to target tables.' }),
    ]),
    Source: Type.Intersect([CatalogEntrySchema, Type.Any({ description: 'The source table.' })]),
    Sinks: Type.Optional(
      Type.Intersect([CatalogEntriesSchema, Type.Any({ description: 'The target tables.' })]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationSchema,
        Type.Any({ description: 'The parameters for the mapping.' }),
      ]),
    ),
    Language: Type.Optional(
      Type.Intersect([
        LanguageSchema,
        Type.Any({ description: 'The programming language of the code to perform the mapping.' }),
      ]),
    ),
    AdditionalPlanOptionsMap: Type.Optional(
      Type.Intersect([
        AdditionalPlanOptionsMapSchema,
        Type.Any({
          description:
            '<p>A map to hold additional optional key-value parameters.</p> <p>Currently, these key-value pairs are supported:</p> <ul> <li> <p> <code>inferSchema</code>  —  Specifies whether to set <code>inferSchema</code> to true or false for the default script generated by an Glue job. For example, to set <code>inferSchema</code> to true, pass the following key value pair:</p> <p> <code>--additional-plan-options-map \'{"inferSchema":"true"}\'</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'GetPlanRequest' },
)

export type GetPlanRequest = Static<typeof GetPlanRequestSchema>

export const CreatedTimestampSchema = Type.String({ ref: 'CreatedTimestamp' })

export type CreatedTimestamp = Static<typeof CreatedTimestampSchema>

export const UpdatedTimestampSchema = Type.String({ ref: 'UpdatedTimestamp' })

export type UpdatedTimestamp = Static<typeof UpdatedTimestampSchema>

export const GetRegistryResponseSchema = Type.Object(
  {
    RegistryName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the registry.' }),
      ]),
    ),
    RegistryArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the registry.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the registry.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RegistryStatusSchema,
        Type.Any({ description: 'The status of the registry.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimestampSchema,
        Type.Any({ description: 'The date and time the registry was created.' }),
      ]),
    ),
    UpdatedTime: Type.Optional(
      Type.Intersect([
        UpdatedTimestampSchema,
        Type.Any({ description: 'The date and time the registry was updated.' }),
      ]),
    ),
  },
  { ref: 'GetRegistryResponse' },
)

export type GetRegistryResponse = Static<typeof GetRegistryResponseSchema>

export const GetRegistryInputSchema = Type.Object(
  {
    RegistryId: Type.Intersect([
      RegistryIdSchema,
      Type.Any({
        description:
          'This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
      }),
    ]),
  },
  { ref: 'GetRegistryInput' },
)

export type GetRegistryInput = Static<typeof GetRegistryInputSchema>

export const PolicyJsonStringSchema = Type.String({ ref: 'PolicyJsonString', minLength: 2 })

export type PolicyJsonString = Static<typeof PolicyJsonStringSchema>

export const GluePolicySchema = Type.Object(
  {
    PolicyInJson: Type.Optional(
      Type.Intersect([
        PolicyJsonStringSchema,
        Type.Any({ description: 'Contains the requested policy document, in JSON format.' }),
      ]),
    ),
    PolicyHash: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'Contains the hash value associated with this policy.' }),
      ]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time at which the policy was created.' }),
      ]),
    ),
    UpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time at which the policy was last updated.' }),
      ]),
    ),
  },
  { ref: 'GluePolicy', description: 'A structure for returning a resource policy.' },
)

export type GluePolicy = Static<typeof GluePolicySchema>

export const GetResourcePoliciesResponseListSchema = Type.Array(GluePolicySchema, {
  ref: 'GetResourcePoliciesResponseList',
})

export type GetResourcePoliciesResponseList = Static<typeof GetResourcePoliciesResponseListSchema>

export const GetResourcePoliciesResponseSchema = Type.Object(
  {
    GetResourcePoliciesResponseList: Type.Optional(
      Type.Intersect([
        GetResourcePoliciesResponseListSchema,
        Type.Any({
          description:
            'A list of the individual resource policies and the account-level resource policy.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if the returned list does not contain the last resource policy available.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourcePoliciesResponse' },
)

export type GetResourcePoliciesResponse = Static<typeof GetResourcePoliciesResponseSchema>

export const GetResourcePoliciesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation request.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of a list to return.' }),
      ]),
    ),
  },
  { ref: 'GetResourcePoliciesRequest' },
)

export type GetResourcePoliciesRequest = Static<typeof GetResourcePoliciesRequestSchema>

export const GetResourcePolicyResponseSchema = Type.Object(
  {
    PolicyInJson: Type.Optional(
      Type.Intersect([
        PolicyJsonStringSchema,
        Type.Any({ description: 'Contains the requested policy document, in JSON format.' }),
      ]),
    ),
    PolicyHash: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'Contains the hash value associated with this policy.' }),
      ]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time at which the policy was created.' }),
      ]),
    ),
    UpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time at which the policy was last updated.' }),
      ]),
    ),
  },
  { ref: 'GetResourcePolicyResponse' },
)

export type GetResourcePolicyResponse = Static<typeof GetResourcePolicyResponseSchema>

export const GetResourcePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({
          description:
            'The ARN of the Glue resource for which to retrieve the resource policy. If not supplied, the Data Catalog resource policy is returned. Use <code>GetResourcePolicies</code> to view all existing resource policies. For more information see <a href="https://docs.aws.amazon.com/glue/latest/dg/glue-specifying-resource-arns.html">Specifying Glue Resource ARNs</a>. ',
        }),
      ]),
    ),
  },
  { ref: 'GetResourcePolicyRequest' },
)

export type GetResourcePolicyRequest = Static<typeof GetResourcePolicyRequestSchema>

export const GetSchemaResponseSchema = Type.Object(
  {
    RegistryName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the registry.' }),
      ]),
    ),
    RegistryArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the registry.' }),
      ]),
    ),
    SchemaName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the schema.' }),
      ]),
    ),
    SchemaArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of schema if specified when created' }),
      ]),
    ),
    DataFormat: Type.Optional(
      Type.Intersect([
        DataFormatSchema,
        Type.Any({
          description:
            'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
        }),
      ]),
    ),
    Compatibility: Type.Optional(
      Type.Intersect([
        CompatibilitySchema,
        Type.Any({ description: 'The compatibility mode of the schema.' }),
      ]),
    ),
    SchemaCheckpoint: Type.Optional(
      Type.Intersect([
        SchemaCheckpointNumberSchema,
        Type.Any({
          description:
            'The version number of the checkpoint (the last time the compatibility mode was changed).',
        }),
      ]),
    ),
    LatestSchemaVersion: Type.Optional(
      Type.Intersect([
        VersionLongNumberSchema,
        Type.Any({
          description:
            'The latest version of the schema associated with the returned schema definition.',
        }),
      ]),
    ),
    NextSchemaVersion: Type.Optional(
      Type.Intersect([
        VersionLongNumberSchema,
        Type.Any({
          description:
            'The next version of the schema associated with the returned schema definition.',
        }),
      ]),
    ),
    SchemaStatus: Type.Optional(
      Type.Intersect([SchemaStatusSchema, Type.Any({ description: 'The status of the schema.' })]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimestampSchema,
        Type.Any({ description: 'The date and time the schema was created.' }),
      ]),
    ),
    UpdatedTime: Type.Optional(
      Type.Intersect([
        UpdatedTimestampSchema,
        Type.Any({ description: 'The date and time the schema was updated.' }),
      ]),
    ),
  },
  { ref: 'GetSchemaResponse' },
)

export type GetSchemaResponse = Static<typeof GetSchemaResponseSchema>

export const GetSchemaInputSchema = Type.Object(
  {
    SchemaId: Type.Intersect([
      SchemaIdSchema,
      Type.Any({
        description:
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'GetSchemaInput' },
)

export type GetSchemaInput = Static<typeof GetSchemaInputSchema>

export const GetSchemaByDefinitionResponseSchema = Type.Object(
  {
    SchemaVersionId: Type.Optional(
      Type.Intersect([
        SchemaVersionIdStringSchema,
        Type.Any({ description: 'The schema ID of the schema version.' }),
      ]),
    ),
    SchemaArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
      ]),
    ),
    DataFormat: Type.Optional(
      Type.Intersect([
        DataFormatSchema,
        Type.Any({
          description:
            'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        SchemaVersionStatusSchema,
        Type.Any({ description: 'The status of the schema version.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimestampSchema,
        Type.Any({ description: 'The date and time the schema was created.' }),
      ]),
    ),
  },
  { ref: 'GetSchemaByDefinitionResponse' },
)

export type GetSchemaByDefinitionResponse = Static<typeof GetSchemaByDefinitionResponseSchema>

export const GetSchemaByDefinitionInputSchema = Type.Object(
  {
    SchemaId: Type.Intersect([
      SchemaIdSchema,
      Type.Any({
        description:
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>',
      }),
    ]),
    SchemaDefinition: Type.Intersect([
      SchemaDefinitionStringSchema,
      Type.Any({
        description: 'The definition of the schema for which schema details are required.',
      }),
    ]),
  },
  { ref: 'GetSchemaByDefinitionInput' },
)

export type GetSchemaByDefinitionInput = Static<typeof GetSchemaByDefinitionInputSchema>

export const GetSchemaVersionResponseSchema = Type.Object(
  {
    SchemaVersionId: Type.Optional(
      Type.Intersect([
        SchemaVersionIdStringSchema,
        Type.Any({ description: 'The <code>SchemaVersionId</code> of the schema version.' }),
      ]),
    ),
    SchemaDefinition: Type.Optional(
      Type.Intersect([
        SchemaDefinitionStringSchema,
        Type.Any({ description: 'The schema definition for the schema ID.' }),
      ]),
    ),
    DataFormat: Type.Optional(
      Type.Intersect([
        DataFormatSchema,
        Type.Any({
          description:
            'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
        }),
      ]),
    ),
    SchemaArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
      ]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([
        VersionLongNumberSchema,
        Type.Any({ description: 'The version number of the schema.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        SchemaVersionStatusSchema,
        Type.Any({ description: 'The status of the schema version. ' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimestampSchema,
        Type.Any({ description: 'The date and time the schema version was created.' }),
      ]),
    ),
  },
  { ref: 'GetSchemaVersionResponse' },
)

export type GetSchemaVersionResponse = Static<typeof GetSchemaVersionResponseSchema>

export const LatestSchemaVersionBooleanSchema = Type.Boolean({ ref: 'LatestSchemaVersionBoolean' })

export type LatestSchemaVersionBoolean = Static<typeof LatestSchemaVersionBooleanSchema>

export const SchemaVersionNumberSchema = Type.Object(
  {
    LatestVersion: Type.Optional(
      Type.Intersect([
        LatestSchemaVersionBooleanSchema,
        Type.Any({ description: 'The latest version available for the schema.' }),
      ]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([
        VersionLongNumberSchema,
        Type.Any({ description: 'The version number of the schema.' }),
      ]),
    ),
  },
  {
    ref: 'SchemaVersionNumber',
    description: 'A structure containing the schema version information.',
  },
)

export type SchemaVersionNumber = Static<typeof SchemaVersionNumberSchema>

export const GetSchemaVersionInputSchema = Type.Object(
  {
    SchemaId: Type.Optional(
      Type.Intersect([
        SchemaIdSchema,
        Type.Any({
          description:
            '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
        }),
      ]),
    ),
    SchemaVersionId: Type.Optional(
      Type.Intersect([
        SchemaVersionIdStringSchema,
        Type.Any({
          description:
            'The <code>SchemaVersionId</code> of the schema version. This field is required for fetching by schema ID. Either this or the <code>SchemaId</code> wrapper has to be provided.',
        }),
      ]),
    ),
    SchemaVersionNumber: Type.Optional(
      Type.Intersect([
        SchemaVersionNumberSchema,
        Type.Any({ description: 'The version number of the schema.' }),
      ]),
    ),
  },
  { ref: 'GetSchemaVersionInput' },
)

export type GetSchemaVersionInput = Static<typeof GetSchemaVersionInputSchema>

export const SchemaDefinitionDiffSchema = Type.String({
  ref: 'SchemaDefinitionDiff',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 340000,
})

export type SchemaDefinitionDiff = Static<typeof SchemaDefinitionDiffSchema>

export const GetSchemaVersionsDiffResponseSchema = Type.Object(
  {
    Diff: Type.Optional(
      Type.Intersect([
        SchemaDefinitionDiffSchema,
        Type.Any({
          description: 'The difference between schemas as a string in JsonPatch format.',
        }),
      ]),
    ),
  },
  { ref: 'GetSchemaVersionsDiffResponse' },
)

export type GetSchemaVersionsDiffResponse = Static<typeof GetSchemaVersionsDiffResponseSchema>

export const SchemaDiffTypeSchema = Type.Literal('SYNTAX_DIFF', { ref: 'SchemaDiffType' })

export type SchemaDiffType = Static<typeof SchemaDiffTypeSchema>

export const GetSchemaVersionsDiffInputSchema = Type.Object(
  {
    SchemaId: Type.Intersect([
      SchemaIdSchema,
      Type.Any({
        description:
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>',
      }),
    ]),
    FirstSchemaVersionNumber: Type.Intersect([
      SchemaVersionNumberSchema,
      Type.Any({ description: 'The first of the two schema versions to be compared.' }),
    ]),
    SecondSchemaVersionNumber: Type.Intersect([
      SchemaVersionNumberSchema,
      Type.Any({ description: 'The second of the two schema versions to be compared.' }),
    ]),
    SchemaDiffType: Type.Intersect([
      SchemaDiffTypeSchema,
      Type.Any({
        description:
          'Refers to <code>SYNTAX_DIFF</code>, which is the currently supported diff type.',
      }),
    ]),
  },
  { ref: 'GetSchemaVersionsDiffInput' },
)

export type GetSchemaVersionsDiffInput = Static<typeof GetSchemaVersionsDiffInputSchema>

export const SecurityConfigurationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the security configuration.' }),
      ]),
    ),
    CreatedTimeStamp: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The time at which this security configuration was created.' }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description: 'The encryption configuration associated with this security configuration.',
        }),
      ]),
    ),
  },
  { ref: 'SecurityConfiguration', description: 'Specifies a security configuration.' },
)

export type SecurityConfiguration = Static<typeof SecurityConfigurationSchema>

export const GetSecurityConfigurationResponseSchema = Type.Object(
  {
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        SecurityConfigurationSchema,
        Type.Any({ description: 'The requested security configuration.' }),
      ]),
    ),
  },
  { ref: 'GetSecurityConfigurationResponse' },
)

export type GetSecurityConfigurationResponse = Static<typeof GetSecurityConfigurationResponseSchema>

export const GetSecurityConfigurationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the security configuration to retrieve.' }),
    ]),
  },
  { ref: 'GetSecurityConfigurationRequest' },
)

export type GetSecurityConfigurationRequest = Static<typeof GetSecurityConfigurationRequestSchema>

export const SecurityConfigurationListSchema = Type.Array(SecurityConfigurationSchema, {
  ref: 'SecurityConfigurationList',
})

export type SecurityConfigurationList = Static<typeof SecurityConfigurationListSchema>

export const GetSecurityConfigurationsResponseSchema = Type.Object(
  {
    SecurityConfigurations: Type.Optional(
      Type.Intersect([
        SecurityConfigurationListSchema,
        Type.Any({ description: 'A list of security configurations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'A continuation token, if there are more security configurations to return.',
        }),
      ]),
    ),
  },
  { ref: 'GetSecurityConfigurationsResponse' },
)

export type GetSecurityConfigurationsResponse = Static<
  typeof GetSecurityConfigurationsResponseSchema
>

export const GetSecurityConfigurationsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
  },
  { ref: 'GetSecurityConfigurationsRequest' },
)

export type GetSecurityConfigurationsRequest = Static<typeof GetSecurityConfigurationsRequestSchema>

export const GetSessionResponseSchema = Type.Object(
  {
    Session: Type.Optional(
      Type.Intersect([
        SessionSchema,
        Type.Any({ description: 'The session object is returned in the response.' }),
      ]),
    ),
  },
  { ref: 'GetSessionResponse' },
)

export type GetSessionResponse = Static<typeof GetSessionResponseSchema>

export const GetSessionRequestSchema = Type.Object(
  {
    Id: Type.Intersect([NameStringSchema, Type.Any({ description: 'The ID of the session. ' })]),
    RequestOrigin: Type.Optional(
      Type.Intersect([
        OrchestrationNameStringSchema,
        Type.Any({ description: 'The origin of the request. ' }),
      ]),
    ),
  },
  { ref: 'GetSessionRequest' },
)

export type GetSessionRequest = Static<typeof GetSessionRequestSchema>

export const StatementStateSchema = Type.Union(
  [
    Type.Literal('WAITING'),
    Type.Literal('RUNNING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('CANCELLING'),
    Type.Literal('CANCELLED'),
    Type.Literal('ERROR'),
  ],
  { ref: 'StatementState' },
)

export type StatementState = Static<typeof StatementStateSchema>

export const StatementOutputDataSchema = Type.Object(
  {
    TextPlain: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The code execution output in text format.' }),
      ]),
    ),
  },
  { ref: 'StatementOutputData', description: 'The code execution output in JSON format.' },
)

export type StatementOutputData = Static<typeof StatementOutputDataSchema>

export const StatementOutputSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Intersect([
        StatementOutputDataSchema,
        Type.Any({ description: 'The code execution output.' }),
      ]),
    ),
    ExecutionCount: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({ description: 'The execution count of the output.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatementStateSchema,
        Type.Any({ description: 'The status of the code execution output.' }),
      ]),
    ),
    ErrorName: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The name of the error in the output.' }),
      ]),
    ),
    ErrorValue: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The error value of the output.' }),
      ]),
    ),
    Traceback: Type.Optional(
      Type.Intersect([
        OrchestrationStringListSchema,
        Type.Any({ description: 'The traceback of the output.' }),
      ]),
    ),
  },
  { ref: 'StatementOutput', description: 'The code execution output in JSON format.' },
)

export type StatementOutput = Static<typeof StatementOutputSchema>

export const LongValueSchema = Type.Integer({ ref: 'LongValue' })

export type LongValue = Static<typeof LongValueSchema>

export const StatementSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([IntegerValueSchema, Type.Any({ description: 'The ID of the statement.' })]),
    ),
    Code: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The execution code of the statement.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StatementStateSchema,
        Type.Any({ description: 'The state while request is actioned.' }),
      ]),
    ),
    Output: Type.Optional(
      Type.Intersect([StatementOutputSchema, Type.Any({ description: 'The output in JSON.' })]),
    ),
    Progress: Type.Optional(
      Type.Intersect([
        DoubleValueSchema,
        Type.Any({ description: 'The code execution progress.' }),
      ]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        LongValueSchema,
        Type.Any({ description: 'The unix time and date that the job definition was started.' }),
      ]),
    ),
    CompletedOn: Type.Optional(
      Type.Intersect([
        LongValueSchema,
        Type.Any({ description: 'The unix time and date that the job definition was completed.' }),
      ]),
    ),
  },
  {
    ref: 'Statement',
    description: 'The statement or request for a particular action to occur in a session.',
  },
)

export type Statement = Static<typeof StatementSchema>

export const GetStatementResponseSchema = Type.Object(
  {
    Statement: Type.Optional(
      Type.Intersect([StatementSchema, Type.Any({ description: 'Returns the statement.' })]),
    ),
  },
  { ref: 'GetStatementResponse' },
)

export type GetStatementResponse = Static<typeof GetStatementResponseSchema>

export const GetStatementRequestSchema = Type.Object(
  {
    SessionId: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The Session ID of the statement.' }),
    ]),
    Id: Type.Intersect([IntegerValueSchema, Type.Any({ description: 'The Id of the statement.' })]),
    RequestOrigin: Type.Optional(
      Type.Intersect([
        OrchestrationNameStringSchema,
        Type.Any({ description: 'The origin of the request.' }),
      ]),
    ),
  },
  { ref: 'GetStatementRequest' },
)

export type GetStatementRequest = Static<typeof GetStatementRequestSchema>

export const FederatedTableSchema = Type.Object(
  {
    Identifier: Type.Optional(
      Type.Intersect([
        FederationIdentifierSchema,
        Type.Any({ description: 'A unique identifier for the federated table.' }),
      ]),
    ),
    DatabaseIdentifier: Type.Optional(
      Type.Intersect([
        FederationIdentifierSchema,
        Type.Any({ description: 'A unique identifier for the federated database.' }),
      ]),
    ),
    ConnectionName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the connection to the external metastore.' }),
      ]),
    ),
  },
  {
    ref: 'FederatedTable',
    description: 'A table that points to an entity outside the Glue Data Catalog.',
  },
)

export type FederatedTable = Static<typeof FederatedTableSchema>

export const TableSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The table name. For Hive compatibility, this must be entirely lowercase.',
      }),
    ]),
    DatabaseName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the database where the table metadata resides. For Hive compatibility, this must be all lowercase.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the table.' }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The owner of the table.' })]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time when the table definition was created in the Data Catalog.',
        }),
      ]),
    ),
    UpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time that the table was updated.' }),
      ]),
    ),
    LastAccessTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The last time that the table was accessed. This is usually taken from HDFS, and might not be reliable.',
        }),
      ]),
    ),
    LastAnalyzedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The last time that column statistics were computed for this table.',
        }),
      ]),
    ),
    Retention: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({ description: 'The retention time for this table.' }),
      ]),
    ),
    StorageDescriptor: Type.Optional(
      Type.Intersect([
        StorageDescriptorSchema,
        Type.Any({
          description:
            'A storage descriptor containing information about the physical storage of this table.',
        }),
      ]),
    ),
    PartitionKeys: Type.Optional(
      Type.Intersect([
        ColumnListSchema,
        Type.Any({
          description:
            '<p>A list of columns by which the table is partitioned. Only primitive types are supported as partition keys.</p> <p>When you create a table used by Amazon Athena, and you do not specify any <code>partitionKeys</code>, you must at least set the value of <code>partitionKeys</code> to an empty list. For example:</p> <p> <code>"PartitionKeys": []</code> </p>',
        }),
      ]),
    ),
    ViewOriginalText: Type.Optional(
      Type.Intersect([
        ViewTextStringSchema,
        Type.Any({
          description:
            'Included for Apache Hive compatibility. Not used in the normal course of Glue operations. If the table is a <code>VIRTUAL_VIEW</code>, certain Athena configuration encoded in base64.',
        }),
      ]),
    ),
    ViewExpandedText: Type.Optional(
      Type.Intersect([
        ViewTextStringSchema,
        Type.Any({
          description:
            'Included for Apache Hive compatibility. Not used in the normal course of Glue operations.',
        }),
      ]),
    ),
    TableType: Type.Optional(
      Type.Intersect([
        TableTypeStringSchema,
        Type.Any({
          description:
            '<p>The type of this table. Glue will create tables with the <code>EXTERNAL_TABLE</code> type. Other services, such as Athena, may create tables with additional table types. </p> <p>Glue related table types:</p> <dl> <dt>EXTERNAL_TABLE</dt> <dd> <p>Hive compatible attribute - indicates a non-Hive managed table.</p> </dd> <dt>GOVERNED</dt> <dd> <p>Used by Lake Formation. The Glue Data Catalog understands <code>GOVERNED</code>.</p> </dd> </dl>',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description: 'These key-value pairs define properties associated with the table.',
        }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The person or entity who created the table.' }),
      ]),
    ),
    IsRegisteredWithLakeFormation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether the table has been registered with Lake Formation.',
        }),
      ]),
    ),
    TargetTable: Type.Optional(
      Type.Intersect([
        TableIdentifierSchema,
        Type.Any({
          description:
            'A <code>TableIdentifier</code> structure that describes a target table for resource linking.',
        }),
      ]),
    ),
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({ description: 'The ID of the Data Catalog in which the table resides.' }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        VersionStringSchema,
        Type.Any({ description: 'The ID of the table version.' }),
      ]),
    ),
    FederatedTable: Type.Optional(
      Type.Intersect([
        FederatedTableSchema,
        Type.Any({
          description:
            'A <code>FederatedTable</code> structure that references an entity outside the Glue Data Catalog.',
        }),
      ]),
    ),
  },
  {
    ref: 'Table',
    description: 'Represents a collection of related data organized in columns and rows.',
  },
)

export type Table = Static<typeof TableSchema>

export const GetTableResponseSchema = Type.Object(
  {
    Table: Type.Optional(
      Type.Intersect([
        TableSchema,
        Type.Any({
          description: 'The <code>Table</code> object that defines the specified table.',
        }),
      ]),
    ),
  },
  { ref: 'GetTableResponse' },
)

export type GetTableResponse = Static<typeof GetTableResponseSchema>

export const GetTableRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the table for which to retrieve the definition. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdStringSchema,
        Type.Any({ description: 'The transaction ID at which to read the table contents. ' }),
      ]),
    ),
    QueryAsOfTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
        }),
      ]),
    ),
  },
  { ref: 'GetTableRequest' },
)

export type GetTableRequest = Static<typeof GetTableRequestSchema>

export const TableVersionSchema = Type.Object(
  {
    Table: Type.Optional(
      Type.Intersect([TableSchema, Type.Any({ description: 'The table in question.' })]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        VersionStringSchema,
        Type.Any({
          description:
            'The ID value that identifies this table version. A <code>VersionId</code> is a string representation of an integer. Each version is incremented by 1.',
        }),
      ]),
    ),
  },
  { ref: 'TableVersion', description: 'Specifies a version of a table.' },
)

export type TableVersion = Static<typeof TableVersionSchema>

export const GetTableVersionResponseSchema = Type.Object(
  {
    TableVersion: Type.Optional(
      Type.Intersect([
        TableVersionSchema,
        Type.Any({ description: 'The requested table version.' }),
      ]),
    ),
  },
  { ref: 'GetTableVersionResponse' },
)

export type GetTableVersionResponse = Static<typeof GetTableVersionResponseSchema>

export const GetTableVersionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the table. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    VersionId: Type.Optional(
      Type.Intersect([
        VersionStringSchema,
        Type.Any({
          description:
            'The ID value of the table version to be retrieved. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1. ',
        }),
      ]),
    ),
  },
  { ref: 'GetTableVersionRequest' },
)

export type GetTableVersionRequest = Static<typeof GetTableVersionRequestSchema>

export const GetTableVersionsListSchema = Type.Array(TableVersionSchema, {
  ref: 'GetTableVersionsList',
})

export type GetTableVersionsList = Static<typeof GetTableVersionsListSchema>

export const GetTableVersionsResponseSchema = Type.Object(
  {
    TableVersions: Type.Optional(
      Type.Intersect([
        GetTableVersionsListSchema,
        Type.Any({
          description: 'A list of strings identifying available versions of the specified table.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if the list of available versions does not include the last one.',
        }),
      ]),
    ),
  },
  { ref: 'GetTableVersionsResponse' },
)

export type GetTableVersionsResponse = Static<typeof GetTableVersionsResponseSchema>

export const GetTableVersionsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the table. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, if this is not the first call.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        CatalogGetterPageSizeSchema,
        Type.Any({
          description: 'The maximum number of table versions to return in one response.',
        }),
      ]),
    ),
  },
  { ref: 'GetTableVersionsRequest' },
)

export type GetTableVersionsRequest = Static<typeof GetTableVersionsRequestSchema>

export const TableListSchema = Type.Array(TableSchema, { ref: 'TableList' })

export type TableList = Static<typeof TableListSchema>

export const GetTablesResponseSchema = Type.Object(
  {
    TableList: Type.Optional(
      Type.Intersect([
        TableListSchema,
        Type.Any({ description: 'A list of the requested <code>Table</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A continuation token, present if the current list segment is not the last.',
        }),
      ]),
    ),
  },
  { ref: 'GetTablesResponse' },
)

export type GetTablesResponse = Static<typeof GetTablesResponseSchema>

export const FilterStringSchema = Type.String({
  ref: 'FilterString',
  minLength: 0,
  maxLength: 2048,
})

export type FilterString = Static<typeof FilterStringSchema>

export const GetTablesRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The database in the catalog whose tables to list. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    Expression: Type.Optional(
      Type.Intersect([
        FilterStringSchema,
        Type.Any({
          description:
            'A regular expression pattern. If present, only those tables whose names match the pattern are returned.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, included if this is a continuation call.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        CatalogGetterPageSizeSchema,
        Type.Any({ description: 'The maximum number of tables to return in a single response.' }),
      ]),
    ),
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdStringSchema,
        Type.Any({ description: 'The transaction ID at which to read the table contents.' }),
      ]),
    ),
    QueryAsOfTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
        }),
      ]),
    ),
  },
  { ref: 'GetTablesRequest' },
)

export type GetTablesRequest = Static<typeof GetTablesRequestSchema>

export const GetTagsResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'The requested tags.' })]),
    ),
  },
  { ref: 'GetTagsResponse' },
)

export type GetTagsResponse = Static<typeof GetTagsResponseSchema>

export const GetTagsRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      GlueResourceArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the resource for which to retrieve tags.',
      }),
    ]),
  },
  { ref: 'GetTagsRequest' },
)

export type GetTagsRequest = Static<typeof GetTagsRequestSchema>

export const GetTriggerResponseSchema = Type.Object(
  {
    Trigger: Type.Optional(
      Type.Intersect([
        TriggerSchema,
        Type.Any({ description: 'The requested trigger definition.' }),
      ]),
    ),
  },
  { ref: 'GetTriggerResponse' },
)

export type GetTriggerResponse = Static<typeof GetTriggerResponseSchema>

export const GetTriggerRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the trigger to retrieve.' }),
    ]),
  },
  { ref: 'GetTriggerRequest' },
)

export type GetTriggerRequest = Static<typeof GetTriggerRequestSchema>

export const GetTriggersResponseSchema = Type.Object(
  {
    Triggers: Type.Optional(
      Type.Intersect([
        TriggerListSchema,
        Type.Any({ description: 'A list of triggers for the specified job.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A continuation token, if not all the requested triggers have yet been returned.',
        }),
      ]),
    ),
  },
  { ref: 'GetTriggersResponse' },
)

export type GetTriggersResponse = Static<typeof GetTriggersResponseSchema>

export const GetTriggersRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
    DependentJobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the job to retrieve triggers for. The trigger that can start this job is returned, and if there is no such trigger, all triggers are returned.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of the response.' }),
      ]),
    ),
  },
  { ref: 'GetTriggersRequest' },
)

export type GetTriggersRequest = Static<typeof GetTriggersRequestSchema>

export const GetUnfilteredPartitionMetadataResponseSchema = Type.Object(
  {
    Partition: Type.Optional(
      Type.Intersect([
        PartitionSchema,
        Type.Any({ description: 'A Partition object containing the partition metadata.' }),
      ]),
    ),
    AuthorizedColumns: Type.Optional(
      Type.Intersect([
        NameStringListSchema,
        Type.Any({
          description: 'A list of column names that the user has been granted access to.',
        }),
      ]),
    ),
    IsRegisteredWithLakeFormation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that indicates whether the partition location is registered with Lake Formation.',
        }),
      ]),
    ),
  },
  { ref: 'GetUnfilteredPartitionMetadataResponse' },
)

export type GetUnfilteredPartitionMetadataResponse = Static<
  typeof GetUnfilteredPartitionMetadataResponseSchema
>

export const AuditContextStringSchema = Type.String({
  ref: 'AuditContextString',
  minLength: 0,
  maxLength: 2048,
})

export type AuditContextString = Static<typeof AuditContextStringSchema>

export const AuditColumnNamesListSchema = Type.Array(ColumnNameStringSchema, {
  ref: 'AuditColumnNamesList',
})

export type AuditColumnNamesList = Static<typeof AuditColumnNamesListSchema>

export const AuditContextSchema = Type.Object(
  {
    AdditionalAuditContext: Type.Optional(
      Type.Intersect([
        AuditContextStringSchema,
        Type.Any({ description: 'A string containing the additional audit context information.' }),
      ]),
    ),
    RequestedColumns: Type.Optional(
      Type.Intersect([
        AuditColumnNamesListSchema,
        Type.Any({ description: 'The requested columns for audit.' }),
      ]),
    ),
    AllColumnsRequested: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'All columns request for audit.' }),
      ]),
    ),
  },
  { ref: 'AuditContext', description: 'A structure containing the Lake Formation audit context.' },
)

export type AuditContext = Static<typeof AuditContextSchema>

export const PermissionTypeSchema = Type.Union(
  [
    Type.Literal('COLUMN_PERMISSION'),
    Type.Literal('CELL_FILTER_PERMISSION'),
    Type.Literal('NESTED_PERMISSION'),
    Type.Literal('NESTED_CELL_PERMISSION'),
  ],
  { ref: 'PermissionType' },
)

export type PermissionType = Static<typeof PermissionTypeSchema>

export const PermissionTypeListSchema = Type.Array(PermissionTypeSchema, {
  ref: 'PermissionTypeList',
  minItems: 1,
  maxItems: 255,
})

export type PermissionTypeList = Static<typeof PermissionTypeListSchema>

export const GetUnfilteredPartitionMetadataRequestSchema = Type.Object(
  {
    CatalogId: Type.Intersect([
      CatalogIdStringSchema,
      Type.Any({ description: 'The catalog ID where the partition resides.' }),
    ]),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: '(Required) Specifies the name of a database that contains the partition.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: '(Required) Specifies the name of a table that contains the partition.',
      }),
    ]),
    PartitionValues: Type.Intersect([
      ValueStringListSchema,
      Type.Any({ description: '(Required) A list of partition key values.' }),
    ]),
    AuditContext: Type.Optional(
      Type.Intersect([
        AuditContextSchema,
        Type.Any({
          description: 'A structure containing Lake Formation audit context information.',
        }),
      ]),
    ),
    SupportedPermissionTypes: Type.Intersect([
      PermissionTypeListSchema,
      Type.Any({ description: '(Required) A list of supported permission types. ' }),
    ]),
  },
  { ref: 'GetUnfilteredPartitionMetadataRequest' },
)

export type GetUnfilteredPartitionMetadataRequest = Static<
  typeof GetUnfilteredPartitionMetadataRequestSchema
>

export const PermissionTypeMismatchExceptionSchema = Type.Any({
  ref: 'PermissionTypeMismatchException',
})

export type PermissionTypeMismatchException = Static<typeof PermissionTypeMismatchExceptionSchema>

export const UnfilteredPartitionSchema = Type.Object(
  {
    Partition: Type.Optional(
      Type.Intersect([PartitionSchema, Type.Any({ description: 'The partition object.' })]),
    ),
    AuthorizedColumns: Type.Optional(
      Type.Intersect([
        NameStringListSchema,
        Type.Any({ description: 'The list of columns the user has permissions to access.' }),
      ]),
    ),
    IsRegisteredWithLakeFormation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating that the partition location is registered with Lake Formation.',
        }),
      ]),
    ),
  },
  { ref: 'UnfilteredPartition', description: 'A partition that contains unfiltered metadata.' },
)

export type UnfilteredPartition = Static<typeof UnfilteredPartitionSchema>

export const UnfilteredPartitionListSchema = Type.Array(UnfilteredPartitionSchema, {
  ref: 'UnfilteredPartitionList',
})

export type UnfilteredPartitionList = Static<typeof UnfilteredPartitionListSchema>

export const GetUnfilteredPartitionsMetadataResponseSchema = Type.Object(
  {
    UnfilteredPartitions: Type.Optional(
      Type.Intersect([
        UnfilteredPartitionListSchema,
        Type.Any({ description: 'A list of requested partitions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if the returned list of partitions does not include the last one.',
        }),
      ]),
    ),
  },
  { ref: 'GetUnfilteredPartitionsMetadataResponse' },
)

export type GetUnfilteredPartitionsMetadataResponse = Static<
  typeof GetUnfilteredPartitionsMetadataResponseSchema
>

export const GetUnfilteredPartitionsMetadataRequestSchema = Type.Object(
  {
    CatalogId: Type.Intersect([
      CatalogIdStringSchema,
      Type.Any({
        description:
          'The ID of the Data Catalog where the partitions in question reside. If none is provided, the AWS account ID is used by default. ',
      }),
    ]),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the catalog database where the partitions reside.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the table that contains the partition.' }),
    ]),
    Expression: Type.Optional(
      Type.Intersect([
        PredicateStringSchema,
        Type.Any({
          description:
            "<p>An expression that filters the partitions to be returned.</p> <p>The expression uses SQL syntax similar to the SQL <code>WHERE</code> filter clause. The SQL statement parser <a href=\"http://jsqlparser.sourceforge.net/home.php\">JSQLParser</a> parses the expression. </p> <p> <i>Operators</i>: The following are the operators that you can use in the <code>Expression</code> API call:</p> <dl> <dt>=</dt> <dd> <p>Checks whether the values of the two operands are equal; if yes, then the condition becomes true.</p> <p>Example: Assume 'variable a' holds 10 and 'variable b' holds 20. </p> <p>(a = b) is not true.</p> </dd> <dt>&lt; &gt;</dt> <dd> <p>Checks whether the values of two operands are equal; if the values are not equal, then the condition becomes true.</p> <p>Example: (a &lt; &gt; b) is true.</p> </dd> <dt>&gt;</dt> <dd> <p>Checks whether the value of the left operand is greater than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt; b) is not true.</p> </dd> <dt>&lt;</dt> <dd> <p>Checks whether the value of the left operand is less than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt; b) is true.</p> </dd> <dt>&gt;=</dt> <dd> <p>Checks whether the value of the left operand is greater than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt;= b) is not true.</p> </dd> <dt>&lt;=</dt> <dd> <p>Checks whether the value of the left operand is less than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt;= b) is true.</p> </dd> <dt>AND, OR, IN, BETWEEN, LIKE, NOT, IS NULL</dt> <dd> <p>Logical operators.</p> </dd> </dl> <p> <i>Supported Partition Key Types</i>: The following are the supported partition keys.</p> <ul> <li> <p> <code>string</code> </p> </li> <li> <p> <code>date</code> </p> </li> <li> <p> <code>timestamp</code> </p> </li> <li> <p> <code>int</code> </p> </li> <li> <p> <code>bigint</code> </p> </li> <li> <p> <code>long</code> </p> </li> <li> <p> <code>tinyint</code> </p> </li> <li> <p> <code>smallint</code> </p> </li> <li> <p> <code>decimal</code> </p> </li> </ul> <p>If an type is encountered that is not valid, an exception is thrown. </p>",
        }),
      ]),
    ),
    AuditContext: Type.Optional(
      Type.Intersect([
        AuditContextSchema,
        Type.Any({
          description: 'A structure containing Lake Formation audit context information.',
        }),
      ]),
    ),
    SupportedPermissionTypes: Type.Intersect([
      PermissionTypeListSchema,
      Type.Any({ description: 'A list of supported permission types. ' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if this is not the first call to retrieve these partitions.',
        }),
      ]),
    ),
    Segment: Type.Optional(
      Type.Intersect([
        SegmentSchema,
        Type.Any({ description: "The segment of the table's partitions to scan in this request." }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description: 'The maximum number of partitions to return in a single response.',
        }),
      ]),
    ),
  },
  { ref: 'GetUnfilteredPartitionsMetadataRequest' },
)

export type GetUnfilteredPartitionsMetadataRequest = Static<
  typeof GetUnfilteredPartitionsMetadataRequestSchema
>

export const ColumnRowFilterSchema = Type.Object(
  {
    ColumnName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'A string containing the name of the column.' }),
      ]),
    ),
    RowFilterExpression: Type.Optional(
      Type.Intersect([
        PredicateStringSchema,
        Type.Any({ description: 'A string containing the row-level filter expression.' }),
      ]),
    ),
  },
  {
    ref: 'ColumnRowFilter',
    description: 'A filter that uses both column-level and row-level filtering.',
  },
)

export type ColumnRowFilter = Static<typeof ColumnRowFilterSchema>

export const ColumnRowFilterListSchema = Type.Array(ColumnRowFilterSchema, {
  ref: 'ColumnRowFilterList',
})

export type ColumnRowFilterList = Static<typeof ColumnRowFilterListSchema>

export const GetUnfilteredTableMetadataResponseSchema = Type.Object(
  {
    Table: Type.Optional(
      Type.Intersect([
        TableSchema,
        Type.Any({ description: 'A Table object containing the table metadata.' }),
      ]),
    ),
    AuthorizedColumns: Type.Optional(
      Type.Intersect([
        NameStringListSchema,
        Type.Any({
          description: 'A list of column names that the user has been granted access to.',
        }),
      ]),
    ),
    IsRegisteredWithLakeFormation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that indicates whether the partition location is registered with Lake Formation.',
        }),
      ]),
    ),
    CellFilters: Type.Optional(
      Type.Intersect([
        ColumnRowFilterListSchema,
        Type.Any({ description: 'A list of column row filters.' }),
      ]),
    ),
  },
  { ref: 'GetUnfilteredTableMetadataResponse' },
)

export type GetUnfilteredTableMetadataResponse = Static<
  typeof GetUnfilteredTableMetadataResponseSchema
>

export const GetUnfilteredTableMetadataRequestSchema = Type.Object(
  {
    CatalogId: Type.Intersect([
      CatalogIdStringSchema,
      Type.Any({ description: 'The catalog ID where the table resides.' }),
    ]),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: '(Required) Specifies the name of a database that contains the table.',
      }),
    ]),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          '(Required) Specifies the name of a table for which you are requesting metadata.',
      }),
    ]),
    AuditContext: Type.Optional(
      Type.Intersect([
        AuditContextSchema,
        Type.Any({
          description: 'A structure containing Lake Formation audit context information.',
        }),
      ]),
    ),
    SupportedPermissionTypes: Type.Intersect([
      PermissionTypeListSchema,
      Type.Any({ description: '(Required) A list of supported permission types. ' }),
    ]),
  },
  { ref: 'GetUnfilteredTableMetadataRequest' },
)

export type GetUnfilteredTableMetadataRequest = Static<
  typeof GetUnfilteredTableMetadataRequestSchema
>

export const UserDefinedFunctionSchema = Type.Object(
  {
    FunctionName: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the function.' })]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the catalog database that contains the function.' }),
      ]),
    ),
    ClassName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The Java class that contains the function code.' }),
      ]),
    ),
    OwnerName: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The owner of the function.' })]),
    ),
    OwnerType: Type.Optional(
      Type.Intersect([PrincipalTypeSchema, Type.Any({ description: 'The owner type.' })]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the function was created.' }),
      ]),
    ),
    ResourceUris: Type.Optional(
      Type.Intersect([
        ResourceUriListSchema,
        Type.Any({ description: 'The resource URIs for the function.' }),
      ]),
    ),
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({ description: 'The ID of the Data Catalog in which the function resides.' }),
      ]),
    ),
  },
  {
    ref: 'UserDefinedFunction',
    description:
      'Represents the equivalent of a Hive user-defined function (<code>UDF</code>) definition.',
  },
)

export type UserDefinedFunction = Static<typeof UserDefinedFunctionSchema>

export const GetUserDefinedFunctionResponseSchema = Type.Object(
  {
    UserDefinedFunction: Type.Optional(
      Type.Intersect([
        UserDefinedFunctionSchema,
        Type.Any({ description: 'The requested function definition.' }),
      ]),
    ),
  },
  { ref: 'GetUserDefinedFunctionResponse' },
)

export type GetUserDefinedFunctionResponse = Static<typeof GetUserDefinedFunctionResponseSchema>

export const GetUserDefinedFunctionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the function to be retrieved is located. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the catalog database where the function is located.' }),
    ]),
    FunctionName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the function.' }),
    ]),
  },
  { ref: 'GetUserDefinedFunctionRequest' },
)

export type GetUserDefinedFunctionRequest = Static<typeof GetUserDefinedFunctionRequestSchema>

export const UserDefinedFunctionListSchema = Type.Array(UserDefinedFunctionSchema, {
  ref: 'UserDefinedFunctionList',
})

export type UserDefinedFunctionList = Static<typeof UserDefinedFunctionListSchema>

export const GetUserDefinedFunctionsResponseSchema = Type.Object(
  {
    UserDefinedFunctions: Type.Optional(
      Type.Intersect([
        UserDefinedFunctionListSchema,
        Type.Any({ description: 'A list of requested function definitions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if the list of functions returned does not include the last requested function.',
        }),
      ]),
    ),
  },
  { ref: 'GetUserDefinedFunctionsResponse' },
)

export type GetUserDefinedFunctionsResponse = Static<typeof GetUserDefinedFunctionsResponseSchema>

export const GetUserDefinedFunctionsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the functions to be retrieved are located. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the catalog database where the functions are located. If none is provided, functions from all the databases across the catalog will be returned.',
        }),
      ]),
    ),
    Pattern: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'An optional function-name pattern string that filters the function definitions returned.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        CatalogGetterPageSizeSchema,
        Type.Any({ description: 'The maximum number of functions to return in one response.' }),
      ]),
    ),
  },
  { ref: 'GetUserDefinedFunctionsRequest' },
)

export type GetUserDefinedFunctionsRequest = Static<typeof GetUserDefinedFunctionsRequestSchema>

export const GetWorkflowResponseSchema = Type.Object(
  {
    Workflow: Type.Optional(
      Type.Intersect([
        WorkflowSchema,
        Type.Any({ description: 'The resource metadata for the workflow.' }),
      ]),
    ),
  },
  { ref: 'GetWorkflowResponse' },
)

export type GetWorkflowResponse = Static<typeof GetWorkflowResponseSchema>

export const GetWorkflowRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the workflow to retrieve.' }),
    ]),
    IncludeGraph: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Specifies whether to include a graph when returning the workflow resource metadata.',
        }),
      ]),
    ),
  },
  { ref: 'GetWorkflowRequest' },
)

export type GetWorkflowRequest = Static<typeof GetWorkflowRequestSchema>

export const GetWorkflowRunResponseSchema = Type.Object(
  {
    Run: Type.Optional(
      Type.Intersect([
        WorkflowRunSchema,
        Type.Any({ description: 'The requested workflow run metadata.' }),
      ]),
    ),
  },
  { ref: 'GetWorkflowRunResponse' },
)

export type GetWorkflowRunResponse = Static<typeof GetWorkflowRunResponseSchema>

export const GetWorkflowRunRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the workflow being run.' }),
    ]),
    RunId: Type.Intersect([
      IdStringSchema,
      Type.Any({ description: 'The ID of the workflow run.' }),
    ]),
    IncludeGraph: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Specifies whether to include the workflow graph in response or not.',
        }),
      ]),
    ),
  },
  { ref: 'GetWorkflowRunRequest' },
)

export type GetWorkflowRunRequest = Static<typeof GetWorkflowRunRequestSchema>

export const GetWorkflowRunPropertiesResponseSchema = Type.Object(
  {
    RunProperties: Type.Optional(
      Type.Intersect([
        WorkflowRunPropertiesSchema,
        Type.Any({
          description: 'The workflow run properties which were set during the specified run.',
        }),
      ]),
    ),
  },
  { ref: 'GetWorkflowRunPropertiesResponse' },
)

export type GetWorkflowRunPropertiesResponse = Static<typeof GetWorkflowRunPropertiesResponseSchema>

export const GetWorkflowRunPropertiesRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the workflow which was run.' }),
    ]),
    RunId: Type.Intersect([
      IdStringSchema,
      Type.Any({
        description: 'The ID of the workflow run whose run properties should be returned.',
      }),
    ]),
  },
  { ref: 'GetWorkflowRunPropertiesRequest' },
)

export type GetWorkflowRunPropertiesRequest = Static<typeof GetWorkflowRunPropertiesRequestSchema>

export const WorkflowRunsSchema = Type.Array(WorkflowRunSchema, {
  ref: 'WorkflowRuns',
  minItems: 1,
  maxItems: 1000,
})

export type WorkflowRuns = Static<typeof WorkflowRunsSchema>

export const GetWorkflowRunsResponseSchema = Type.Object(
  {
    Runs: Type.Optional(
      Type.Intersect([
        WorkflowRunsSchema,
        Type.Any({ description: 'A list of workflow run metadata objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A continuation token, if not all requested workflow runs have been returned.',
        }),
      ]),
    ),
  },
  { ref: 'GetWorkflowRunsResponse' },
)

export type GetWorkflowRunsResponse = Static<typeof GetWorkflowRunsResponseSchema>

export const GetWorkflowRunsRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the workflow whose metadata of runs should be returned.' }),
    ]),
    IncludeGraph: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Specifies whether to include the workflow graph in response or not.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The maximum size of the response.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description: 'The maximum number of workflow runs to be included in the response.',
        }),
      ]),
    ),
  },
  { ref: 'GetWorkflowRunsRequest' },
)

export type GetWorkflowRunsRequest = Static<typeof GetWorkflowRunsRequestSchema>

export const ImportCatalogToGlueResponseSchema = Type.Object(
  {},
  { ref: 'ImportCatalogToGlueResponse' },
)

export type ImportCatalogToGlueResponse = Static<typeof ImportCatalogToGlueResponseSchema>

export const ImportCatalogToGlueRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the catalog to import. Currently, this should be the Amazon Web Services account ID.',
        }),
      ]),
    ),
  },
  { ref: 'ImportCatalogToGlueRequest' },
)

export type ImportCatalogToGlueRequest = Static<typeof ImportCatalogToGlueRequestSchema>

export const ListBlueprintsResponseSchema = Type.Object(
  {
    Blueprints: Type.Optional(
      Type.Intersect([
        BlueprintNamesSchema,
        Type.Any({ description: 'List of names of blueprints in the account.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'A continuation token, if not all blueprint names have been returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListBlueprintsResponse' },
)

export type ListBlueprintsResponse = Static<typeof ListBlueprintsResponseSchema>

export const ListBlueprintsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation request.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of a list to return.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Filters the list by an Amazon Web Services resource tag.' }),
      ]),
    ),
  },
  { ref: 'ListBlueprintsRequest' },
)

export type ListBlueprintsRequest = Static<typeof ListBlueprintsRequestSchema>

export const ListCrawlersResponseSchema = Type.Object(
  {
    CrawlerNames: Type.Optional(
      Type.Intersect([
        CrawlerNameListSchema,
        Type.Any({
          description:
            'The names of all crawlers in the account, or the crawlers with the specified tags.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if the returned list does not contain the last metric available.',
        }),
      ]),
    ),
  },
  { ref: 'ListCrawlersResponse' },
)

export type ListCrawlersResponse = Static<typeof ListCrawlersResponseSchema>

export const ListCrawlersRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of a list to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation request.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Specifies to return only these tagged resources.' }),
      ]),
    ),
  },
  { ref: 'ListCrawlersRequest' },
)

export type ListCrawlersRequest = Static<typeof ListCrawlersRequestSchema>

export const CrawlIdSchema = Type.String({ ref: 'CrawlId' })

export type CrawlId = Static<typeof CrawlIdSchema>

export const CrawlerHistoryStateSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'CrawlerHistoryState' },
)

export type CrawlerHistoryState = Static<typeof CrawlerHistoryStateSchema>

export const CrawlerHistorySchema = Type.Object(
  {
    CrawlId: Type.Optional(
      Type.Intersect([
        CrawlIdSchema,
        Type.Any({ description: 'A UUID identifier for each crawl.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        CrawlerHistoryStateSchema,
        Type.Any({ description: 'The state of the crawl.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time on which the crawl started.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time on which the crawl ended.' }),
      ]),
    ),
    Summary: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'A run summary for the specific crawl in JSON. Contains the catalog tables and partitions that were added, updated, or deleted.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({
          description: 'If an error occurred, the error message associated with the crawl.',
        }),
      ]),
    ),
    LogGroup: Type.Optional(
      Type.Intersect([
        LogGroupSchema,
        Type.Any({ description: 'The log group associated with the crawl.' }),
      ]),
    ),
    LogStream: Type.Optional(
      Type.Intersect([
        LogStreamSchema,
        Type.Any({ description: 'The log stream associated with the crawl.' }),
      ]),
    ),
    MessagePrefix: Type.Optional(
      Type.Intersect([
        MessagePrefixSchema,
        Type.Any({ description: 'The prefix for a CloudWatch message about this crawl.' }),
      ]),
    ),
    DPUHour: Type.Optional(
      Type.Intersect([
        NonNegativeDoubleSchema,
        Type.Any({
          description: 'The number of data processing units (DPU) used in hours for the crawl.',
        }),
      ]),
    ),
  },
  { ref: 'CrawlerHistory', description: 'Contains the information for a run of a crawler.' },
)

export type CrawlerHistory = Static<typeof CrawlerHistorySchema>

export const CrawlerHistoryListSchema = Type.Array(CrawlerHistorySchema, {
  ref: 'CrawlerHistoryList',
})

export type CrawlerHistoryList = Static<typeof CrawlerHistoryListSchema>

export const ListCrawlsResponseSchema = Type.Object(
  {
    Crawls: Type.Optional(
      Type.Intersect([
        CrawlerHistoryListSchema,
        Type.Any({
          description:
            'A list of <code>CrawlerHistory</code> objects representing the crawl runs that meet your criteria.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
      ]),
    ),
  },
  { ref: 'ListCrawlsResponse' },
)

export type ListCrawlsResponse = Static<typeof ListCrawlsResponseSchema>

export const FieldNameSchema = Type.Union(
  [
    Type.Literal('CRAWL_ID'),
    Type.Literal('STATE'),
    Type.Literal('START_TIME'),
    Type.Literal('END_TIME'),
    Type.Literal('DPU_HOUR'),
  ],
  { ref: 'FieldName' },
)

export type FieldName = Static<typeof FieldNameSchema>

export const FilterOperatorSchema = Type.Union(
  [
    Type.Literal('GT'),
    Type.Literal('GE'),
    Type.Literal('LT'),
    Type.Literal('LE'),
    Type.Literal('EQ'),
    Type.Literal('NE'),
  ],
  { ref: 'FilterOperator' },
)

export type FilterOperator = Static<typeof FilterOperatorSchema>

export const CrawlsFilterSchema = Type.Object(
  {
    FieldName: Type.Optional(
      Type.Intersect([
        FieldNameSchema,
        Type.Any({
          description:
            '<p>A key used to filter the crawler runs for a specified crawler. Valid values for each of the field names are:</p> <ul> <li> <p> <code>CRAWL_ID</code>: A string representing the UUID identifier for a crawl.</p> </li> <li> <p> <code>STATE</code>: A string representing the state of the crawl.</p> </li> <li> <p> <code>START_TIME</code> and <code>END_TIME</code>: The epoch timestamp in milliseconds.</p> </li> <li> <p> <code>DPU_HOUR</code>: The number of data processing unit (DPU) hours used for the crawl.</p> </li> </ul>',
        }),
      ]),
    ),
    FilterOperator: Type.Optional(
      Type.Intersect([
        FilterOperatorSchema,
        Type.Any({
          description:
            '<p>A defined comparator that operates on the value. The available operators are:</p> <ul> <li> <p> <code>GT</code>: Greater than.</p> </li> <li> <p> <code>GE</code>: Greater than or equal to.</p> </li> <li> <p> <code>LT</code>: Less than.</p> </li> <li> <p> <code>LE</code>: Less than or equal to.</p> </li> <li> <p> <code>EQ</code>: Equal to.</p> </li> <li> <p> <code>NE</code>: Not equal to.</p> </li> </ul>',
        }),
      ]),
    ),
    FieldValue: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The value provided for comparison on the crawl field. ' }),
      ]),
    ),
  },
  {
    ref: 'CrawlsFilter',
    description:
      'A list of fields, comparators and value that you can use to filter the crawler runs for a specified crawler.',
  },
)

export type CrawlsFilter = Static<typeof CrawlsFilterSchema>

export const CrawlsFilterListSchema = Type.Array(CrawlsFilterSchema, { ref: 'CrawlsFilterList' })

export type CrawlsFilterList = Static<typeof CrawlsFilterListSchema>

export const ListCrawlsRequestSchema = Type.Object(
  {
    CrawlerName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the crawler whose runs you want to retrieve.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results to return. The default is 20, and maximum is 100.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        CrawlsFilterListSchema,
        Type.Any({
          description:
            'Filters the crawls by the criteria you specify in a list of <code>CrawlsFilter</code> objects.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
  },
  { ref: 'ListCrawlsRequest' },
)

export type ListCrawlsRequest = Static<typeof ListCrawlsRequestSchema>

export const ListCustomEntityTypesResponseSchema = Type.Object(
  {
    CustomEntityTypes: Type.Optional(
      Type.Intersect([
        CustomEntityTypesSchema,
        Type.Any({
          description:
            'A list of <code>CustomEntityType</code> objects representing custom patterns.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A pagination token, if more results are available.' }),
      ]),
    ),
  },
  { ref: 'ListCustomEntityTypesResponse' },
)

export type ListCustomEntityTypesResponse = Static<typeof ListCustomEntityTypesResponseSchema>

export const ListCustomEntityTypesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A paginated token to offset the results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'A list of key-value pair tags.' })]),
    ),
  },
  { ref: 'ListCustomEntityTypesRequest' },
)

export type ListCustomEntityTypesRequest = Static<typeof ListCustomEntityTypesRequestSchema>

export const DataQualityResultDescriptionSchema = Type.Object(
  {
    ResultId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique result ID for this data quality result.' }),
      ]),
    ),
    DataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({ description: 'The table name associated with the data quality result.' }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The job name associated with the data quality result.' }),
      ]),
    ),
    JobRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The job run ID associated with the data quality result.' }),
      ]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the run started for this data quality result.' }),
      ]),
    ),
  },
  { ref: 'DataQualityResultDescription', description: 'Describes a data quality result.' },
)

export type DataQualityResultDescription = Static<typeof DataQualityResultDescriptionSchema>

export const DataQualityResultDescriptionListSchema = Type.Array(
  DataQualityResultDescriptionSchema,
  { ref: 'DataQualityResultDescriptionList' },
)

export type DataQualityResultDescriptionList = Static<typeof DataQualityResultDescriptionListSchema>

export const ListDataQualityResultsResponseSchema = Type.Object(
  {
    Results: Type.Intersect([
      DataQualityResultDescriptionListSchema,
      Type.Any({ description: 'A list of <code>DataQualityResultDescription</code> objects.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A pagination token, if more results are available.' }),
      ]),
    ),
  },
  { ref: 'ListDataQualityResultsResponse' },
)

export type ListDataQualityResultsResponse = Static<typeof ListDataQualityResultsResponseSchema>

export const DataQualityResultFilterCriteriaSchema = Type.Object(
  {
    DataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({
          description:
            'Filter results by the specified data source. For example, retrieving all results for an Glue table.',
        }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'Filter results by the specified job name.' }),
      ]),
    ),
    JobRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'Filter results by the specified job run ID.' }),
      ]),
    ),
    StartedAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter results by runs that started after this time.' }),
      ]),
    ),
    StartedBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter results by runs that started before this time.' }),
      ]),
    ),
  },
  {
    ref: 'DataQualityResultFilterCriteria',
    description: 'Criteria used to return data quality results.',
  },
)

export type DataQualityResultFilterCriteria = Static<typeof DataQualityResultFilterCriteriaSchema>

export const ListDataQualityResultsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        DataQualityResultFilterCriteriaSchema,
        Type.Any({ description: 'The filter criteria.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A paginated token to offset the results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListDataQualityResultsRequest' },
)

export type ListDataQualityResultsRequest = Static<typeof ListDataQualityResultsRequestSchema>

export const DataQualityRuleRecommendationRunDescriptionSchema = Type.Object(
  {
    RunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique run identifier associated with this run.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([TaskStatusTypeSchema, Type.Any({ description: 'The status for this run.' })]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when this run started.' }),
      ]),
    ),
    DataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({
          description: 'The data source (Glue table) associated with the recommendation run.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataQualityRuleRecommendationRunDescription',
    description: 'Describes the result of a data quality rule recommendation run.',
  },
)

export type DataQualityRuleRecommendationRunDescription = Static<
  typeof DataQualityRuleRecommendationRunDescriptionSchema
>

export const DataQualityRuleRecommendationRunListSchema = Type.Array(
  DataQualityRuleRecommendationRunDescriptionSchema,
  { ref: 'DataQualityRuleRecommendationRunList' },
)

export type DataQualityRuleRecommendationRunList = Static<
  typeof DataQualityRuleRecommendationRunListSchema
>

export const ListDataQualityRuleRecommendationRunsResponseSchema = Type.Object(
  {
    Runs: Type.Optional(
      Type.Intersect([
        DataQualityRuleRecommendationRunListSchema,
        Type.Any({
          description:
            'A list of <code>DataQualityRuleRecommendationRunDescription</code> objects.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A pagination token, if more results are available.' }),
      ]),
    ),
  },
  { ref: 'ListDataQualityRuleRecommendationRunsResponse' },
)

export type ListDataQualityRuleRecommendationRunsResponse = Static<
  typeof ListDataQualityRuleRecommendationRunsResponseSchema
>

export const DataQualityRuleRecommendationRunFilterSchema = Type.Object(
  {
    DataSource: Type.Intersect([
      DataSourceSchema,
      Type.Any({ description: 'Filter based on a specified data source (Glue table).' }),
    ]),
    StartedBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter based on time for results started before provided time.' }),
      ]),
    ),
    StartedAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter based on time for results started after provided time.' }),
      ]),
    ),
  },
  {
    ref: 'DataQualityRuleRecommendationRunFilter',
    description: 'A filter for listing data quality recommendation runs.',
  },
)

export type DataQualityRuleRecommendationRunFilter = Static<
  typeof DataQualityRuleRecommendationRunFilterSchema
>

export const ListDataQualityRuleRecommendationRunsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        DataQualityRuleRecommendationRunFilterSchema,
        Type.Any({ description: 'The filter criteria.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A paginated token to offset the results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListDataQualityRuleRecommendationRunsRequest' },
)

export type ListDataQualityRuleRecommendationRunsRequest = Static<
  typeof ListDataQualityRuleRecommendationRunsRequestSchema
>

export const DataQualityRulesetEvaluationRunDescriptionSchema = Type.Object(
  {
    RunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique run identifier associated with this run.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([TaskStatusTypeSchema, Type.Any({ description: 'The status for this run.' })]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the run started.' }),
      ]),
    ),
    DataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({ description: 'The data source (an Glue table) associated with the run.' }),
      ]),
    ),
  },
  {
    ref: 'DataQualityRulesetEvaluationRunDescription',
    description: 'Describes the result of a data quality ruleset evaluation run.',
  },
)

export type DataQualityRulesetEvaluationRunDescription = Static<
  typeof DataQualityRulesetEvaluationRunDescriptionSchema
>

export const DataQualityRulesetEvaluationRunListSchema = Type.Array(
  DataQualityRulesetEvaluationRunDescriptionSchema,
  { ref: 'DataQualityRulesetEvaluationRunList' },
)

export type DataQualityRulesetEvaluationRunList = Static<
  typeof DataQualityRulesetEvaluationRunListSchema
>

export const ListDataQualityRulesetEvaluationRunsResponseSchema = Type.Object(
  {
    Runs: Type.Optional(
      Type.Intersect([
        DataQualityRulesetEvaluationRunListSchema,
        Type.Any({
          description:
            'A list of <code>DataQualityRulesetEvaluationRunDescription</code> objects representing data quality ruleset runs.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A pagination token, if more results are available.' }),
      ]),
    ),
  },
  { ref: 'ListDataQualityRulesetEvaluationRunsResponse' },
)

export type ListDataQualityRulesetEvaluationRunsResponse = Static<
  typeof ListDataQualityRulesetEvaluationRunsResponseSchema
>

export const DataQualityRulesetEvaluationRunFilterSchema = Type.Object(
  {
    DataSource: Type.Intersect([
      DataSourceSchema,
      Type.Any({
        description: 'Filter based on a data source (an Glue table) associated with the run.',
      }),
    ]),
    StartedBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter results by runs that started before this time.' }),
      ]),
    ),
    StartedAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter results by runs that started after this time.' }),
      ]),
    ),
  },
  { ref: 'DataQualityRulesetEvaluationRunFilter', description: 'The filter criteria.' },
)

export type DataQualityRulesetEvaluationRunFilter = Static<
  typeof DataQualityRulesetEvaluationRunFilterSchema
>

export const ListDataQualityRulesetEvaluationRunsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        DataQualityRulesetEvaluationRunFilterSchema,
        Type.Any({ description: 'The filter criteria.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A paginated token to offset the results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListDataQualityRulesetEvaluationRunsRequest' },
)

export type ListDataQualityRulesetEvaluationRunsRequest = Static<
  typeof ListDataQualityRulesetEvaluationRunsRequestSchema
>

export const DataQualityRulesetListDetailsSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the data quality ruleset.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the data quality ruleset.' }),
      ]),
    ),
    CreatedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time the data quality ruleset was created.' }),
      ]),
    ),
    LastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time the data quality ruleset was last modified.' }),
      ]),
    ),
    TargetTable: Type.Optional(
      Type.Intersect([
        DataQualityTargetTableSchema,
        Type.Any({ description: 'An object representing an Glue table.' }),
      ]),
    ),
    RecommendationRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({
          description:
            'When a ruleset was created from a recommendation run, this run ID is generated to link the two together.',
        }),
      ]),
    ),
    RuleCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'The number of rules in the ruleset.' }),
      ]),
    ),
  },
  {
    ref: 'DataQualityRulesetListDetails',
    description: 'Describes a data quality ruleset returned by <code>GetDataQualityRuleset</code>.',
  },
)

export type DataQualityRulesetListDetails = Static<typeof DataQualityRulesetListDetailsSchema>

export const DataQualityRulesetListSchema = Type.Array(DataQualityRulesetListDetailsSchema, {
  ref: 'DataQualityRulesetList',
})

export type DataQualityRulesetList = Static<typeof DataQualityRulesetListSchema>

export const ListDataQualityRulesetsResponseSchema = Type.Object(
  {
    Rulesets: Type.Optional(
      Type.Intersect([
        DataQualityRulesetListSchema,
        Type.Any({
          description: 'A paginated list of rulesets for the specified list of Glue tables.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A pagination token, if more results are available.' }),
      ]),
    ),
  },
  { ref: 'ListDataQualityRulesetsResponse' },
)

export type ListDataQualityRulesetsResponse = Static<typeof ListDataQualityRulesetsResponseSchema>

export const DataQualityRulesetFilterCriteriaSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the ruleset filter criteria.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The description of the ruleset filter criteria.' }),
      ]),
    ),
    CreatedBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter on rulesets created before this date.' }),
      ]),
    ),
    CreatedAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter on rulesets created after this date.' }),
      ]),
    ),
    LastModifiedBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter on rulesets last modified before this date.' }),
      ]),
    ),
    LastModifiedAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Filter on rulesets last modified after this date.' }),
      ]),
    ),
    TargetTable: Type.Optional(
      Type.Intersect([
        DataQualityTargetTableSchema,
        Type.Any({ description: 'The name and database name of the target table.' }),
      ]),
    ),
  },
  {
    ref: 'DataQualityRulesetFilterCriteria',
    description: 'The criteria used to filter data quality rulesets.',
  },
)

export type DataQualityRulesetFilterCriteria = Static<typeof DataQualityRulesetFilterCriteriaSchema>

export const ListDataQualityRulesetsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A paginated token to offset the results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        DataQualityRulesetFilterCriteriaSchema,
        Type.Any({ description: 'The filter criteria. ' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'A list of key-value pair tags.' })]),
    ),
  },
  { ref: 'ListDataQualityRulesetsRequest' },
)

export type ListDataQualityRulesetsRequest = Static<typeof ListDataQualityRulesetsRequestSchema>

export const DevEndpointNameListSchema = Type.Array(NameStringSchema, {
  ref: 'DevEndpointNameList',
})

export type DevEndpointNameList = Static<typeof DevEndpointNameListSchema>

export const ListDevEndpointsResponseSchema = Type.Object(
  {
    DevEndpointNames: Type.Optional(
      Type.Intersect([
        DevEndpointNameListSchema,
        Type.Any({
          description:
            'The names of all the <code>DevEndpoint</code>s in the account, or the <code>DevEndpoint</code>s with the specified tags.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A continuation token, if the returned list does not contain the last metric available.',
        }),
      ]),
    ),
  },
  { ref: 'ListDevEndpointsResponse' },
)

export type ListDevEndpointsResponse = Static<typeof ListDevEndpointsResponseSchema>

export const ListDevEndpointsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation request.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of a list to return.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Specifies to return only these tagged resources.' }),
      ]),
    ),
  },
  { ref: 'ListDevEndpointsRequest' },
)

export type ListDevEndpointsRequest = Static<typeof ListDevEndpointsRequestSchema>

export const ListJobsResponseSchema = Type.Object(
  {
    JobNames: Type.Optional(
      Type.Intersect([
        JobNameListSchema,
        Type.Any({
          description: 'The names of all jobs in the account, or the jobs with the specified tags.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A continuation token, if the returned list does not contain the last metric available.',
        }),
      ]),
    ),
  },
  { ref: 'ListJobsResponse' },
)

export type ListJobsResponse = Static<typeof ListJobsResponseSchema>

export const ListJobsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation request.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of a list to return.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Specifies to return only these tagged resources.' }),
      ]),
    ),
  },
  { ref: 'ListJobsRequest' },
)

export type ListJobsRequest = Static<typeof ListJobsRequestSchema>

export const TransformIdListSchema = Type.Array(HashStringSchema, { ref: 'TransformIdList' })

export type TransformIdList = Static<typeof TransformIdListSchema>

export const ListMLTransformsResponseSchema = Type.Object(
  {
    TransformIds: Type.Intersect([
      TransformIdListSchema,
      Type.Any({
        description:
          'The identifiers of all the machine learning transforms in the account, or the machine learning transforms with the specified tags.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A continuation token, if the returned list does not contain the last metric available.',
        }),
      ]),
    ),
  },
  { ref: 'ListMLTransformsResponse' },
)

export type ListMLTransformsResponse = Static<typeof ListMLTransformsResponseSchema>

export const ListMLTransformsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation request.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of a list to return.' }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        TransformFilterCriteriaSchema,
        Type.Any({
          description:
            'A <code>TransformFilterCriteria</code> used to filter the machine learning transforms.',
        }),
      ]),
    ),
    Sort: Type.Optional(
      Type.Intersect([
        TransformSortCriteriaSchema,
        Type.Any({
          description:
            'A <code>TransformSortCriteria</code> used to sort the machine learning transforms.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Specifies to return only these tagged resources.' }),
      ]),
    ),
  },
  { ref: 'ListMLTransformsRequest' },
)

export type ListMLTransformsRequest = Static<typeof ListMLTransformsRequestSchema>

export const RegistryListItemSchema = Type.Object(
  {
    RegistryName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the registry.' }),
      ]),
    ),
    RegistryArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the registry.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the registry.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RegistryStatusSchema,
        Type.Any({ description: 'The status of the registry.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimestampSchema,
        Type.Any({ description: 'The data the registry was created.' }),
      ]),
    ),
    UpdatedTime: Type.Optional(
      Type.Intersect([
        UpdatedTimestampSchema,
        Type.Any({ description: 'The date the registry was updated.' }),
      ]),
    ),
  },
  { ref: 'RegistryListItem', description: 'A structure containing the details for a registry.' },
)

export type RegistryListItem = Static<typeof RegistryListItemSchema>

export const RegistryListDefinitionSchema = Type.Array(RegistryListItemSchema, {
  ref: 'RegistryListDefinition',
})

export type RegistryListDefinition = Static<typeof RegistryListDefinitionSchema>

export const SchemaRegistryTokenStringSchema = Type.String({ ref: 'SchemaRegistryTokenString' })

export type SchemaRegistryTokenString = Static<typeof SchemaRegistryTokenStringSchema>

export const ListRegistriesResponseSchema = Type.Object(
  {
    Registries: Type.Optional(
      Type.Intersect([
        RegistryListDefinitionSchema,
        Type.Any({
          description:
            'An array of <code>RegistryDetailedListItem</code> objects containing minimal details of each registry.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        SchemaRegistryTokenStringSchema,
        Type.Any({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
      ]),
    ),
  },
  { ref: 'ListRegistriesResponse' },
)

export type ListRegistriesResponse = Static<typeof ListRegistriesResponseSchema>

export const MaxResultsNumberSchema = Type.Integer({
  ref: 'MaxResultsNumber',
  minimum: 1,
  maximum: 100,
})

export type MaxResultsNumber = Static<typeof MaxResultsNumberSchema>

export const ListRegistriesInputSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsNumberSchema,
        Type.Any({
          description:
            'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        SchemaRegistryTokenStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
  },
  { ref: 'ListRegistriesInput' },
)

export type ListRegistriesInput = Static<typeof ListRegistriesInputSchema>

export const SchemaVersionListItemSchema = Type.Object(
  {
    SchemaArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
      ]),
    ),
    SchemaVersionId: Type.Optional(
      Type.Intersect([
        SchemaVersionIdStringSchema,
        Type.Any({ description: 'The unique identifier of the schema version.' }),
      ]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([
        VersionLongNumberSchema,
        Type.Any({ description: 'The version number of the schema.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        SchemaVersionStatusSchema,
        Type.Any({ description: 'The status of the schema version.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimestampSchema,
        Type.Any({ description: 'The date and time the schema version was created.' }),
      ]),
    ),
  },
  {
    ref: 'SchemaVersionListItem',
    description: 'An object containing the details about a schema version.',
  },
)

export type SchemaVersionListItem = Static<typeof SchemaVersionListItemSchema>

export const SchemaVersionListSchema = Type.Array(SchemaVersionListItemSchema, {
  ref: 'SchemaVersionList',
})

export type SchemaVersionList = Static<typeof SchemaVersionListSchema>

export const ListSchemaVersionsResponseSchema = Type.Object(
  {
    Schemas: Type.Optional(
      Type.Intersect([
        SchemaVersionListSchema,
        Type.Any({
          description:
            'An array of <code>SchemaVersionList</code> objects containing details of each schema version.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        SchemaRegistryTokenStringSchema,
        Type.Any({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
      ]),
    ),
  },
  { ref: 'ListSchemaVersionsResponse' },
)

export type ListSchemaVersionsResponse = Static<typeof ListSchemaVersionsResponseSchema>

export const ListSchemaVersionsInputSchema = Type.Object(
  {
    SchemaId: Type.Intersect([
      SchemaIdSchema,
      Type.Any({
        description:
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsNumberSchema,
        Type.Any({
          description:
            'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        SchemaRegistryTokenStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
  },
  { ref: 'ListSchemaVersionsInput' },
)

export type ListSchemaVersionsInput = Static<typeof ListSchemaVersionsInputSchema>

export const SchemaListItemSchema = Type.Object(
  {
    RegistryName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'the name of the registry where the schema resides.' }),
      ]),
    ),
    SchemaName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the schema.' }),
      ]),
    ),
    SchemaArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the schema.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description for the schema.' }),
      ]),
    ),
    SchemaStatus: Type.Optional(
      Type.Intersect([SchemaStatusSchema, Type.Any({ description: 'The status of the schema.' })]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimestampSchema,
        Type.Any({ description: 'The date and time that a schema was created.' }),
      ]),
    ),
    UpdatedTime: Type.Optional(
      Type.Intersect([
        UpdatedTimestampSchema,
        Type.Any({ description: 'The date and time that a schema was updated.' }),
      ]),
    ),
  },
  { ref: 'SchemaListItem', description: 'An object that contains minimal details for a schema.' },
)

export type SchemaListItem = Static<typeof SchemaListItemSchema>

export const SchemaListDefinitionSchema = Type.Array(SchemaListItemSchema, {
  ref: 'SchemaListDefinition',
})

export type SchemaListDefinition = Static<typeof SchemaListDefinitionSchema>

export const ListSchemasResponseSchema = Type.Object(
  {
    Schemas: Type.Optional(
      Type.Intersect([
        SchemaListDefinitionSchema,
        Type.Any({
          description:
            'An array of <code>SchemaListItem</code> objects containing details of each schema.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        SchemaRegistryTokenStringSchema,
        Type.Any({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
      ]),
    ),
  },
  { ref: 'ListSchemasResponse' },
)

export type ListSchemasResponse = Static<typeof ListSchemasResponseSchema>

export const ListSchemasInputSchema = Type.Object(
  {
    RegistryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsNumberSchema,
        Type.Any({
          description:
            'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        SchemaRegistryTokenStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
  },
  { ref: 'ListSchemasInput' },
)

export type ListSchemasInput = Static<typeof ListSchemasInputSchema>

export const SessionIdListSchema = Type.Array(NameStringSchema, { ref: 'SessionIdList' })

export type SessionIdList = Static<typeof SessionIdListSchema>

export const SessionListSchema = Type.Array(SessionSchema, { ref: 'SessionList' })

export type SessionList = Static<typeof SessionListSchema>

export const OrchestrationTokenSchema = Type.String({
  ref: 'OrchestrationToken',
  maxLength: 400000,
})

export type OrchestrationToken = Static<typeof OrchestrationTokenSchema>

export const ListSessionsResponseSchema = Type.Object(
  {
    Ids: Type.Optional(
      Type.Intersect([
        SessionIdListSchema,
        Type.Any({ description: 'Returns the ID of the session. ' }),
      ]),
    ),
    Sessions: Type.Optional(
      Type.Intersect([
        SessionListSchema,
        Type.Any({ description: 'Returns the session object. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        OrchestrationTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more result. ',
        }),
      ]),
    ),
  },
  { ref: 'ListSessionsResponse' },
)

export type ListSessionsResponse = Static<typeof ListSessionsResponseSchema>

export const ListSessionsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        OrchestrationTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more result. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results. ' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'Tags belonging to the session. ' })]),
    ),
    RequestOrigin: Type.Optional(
      Type.Intersect([
        OrchestrationNameStringSchema,
        Type.Any({ description: 'The origin of the request. ' }),
      ]),
    ),
  },
  { ref: 'ListSessionsRequest' },
)

export type ListSessionsRequest = Static<typeof ListSessionsRequestSchema>

export const StatementListSchema = Type.Array(StatementSchema, { ref: 'StatementList' })

export type StatementList = Static<typeof StatementListSchema>

export const ListStatementsResponseSchema = Type.Object(
  {
    Statements: Type.Optional(
      Type.Intersect([
        StatementListSchema,
        Type.Any({ description: 'Returns the list of statements.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        OrchestrationTokenSchema,
        Type.Any({
          description: 'A continuation token, if not all statements have yet been returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListStatementsResponse' },
)

export type ListStatementsResponse = Static<typeof ListStatementsResponseSchema>

export const ListStatementsRequestSchema = Type.Object(
  {
    SessionId: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The Session ID of the statements.' }),
    ]),
    RequestOrigin: Type.Optional(
      Type.Intersect([
        OrchestrationNameStringSchema,
        Type.Any({ description: 'The origin of the request to list statements.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        OrchestrationTokenSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
  },
  { ref: 'ListStatementsRequest' },
)

export type ListStatementsRequest = Static<typeof ListStatementsRequestSchema>

export const ListTriggersResponseSchema = Type.Object(
  {
    TriggerNames: Type.Optional(
      Type.Intersect([
        TriggerNameListSchema,
        Type.Any({
          description:
            'The names of all triggers in the account, or the triggers with the specified tags.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A continuation token, if the returned list does not contain the last metric available.',
        }),
      ]),
    ),
  },
  { ref: 'ListTriggersResponse' },
)

export type ListTriggersResponse = Static<typeof ListTriggersResponseSchema>

export const ListTriggersRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation request.' }),
      ]),
    ),
    DependentJobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            ' The name of the job for which to retrieve triggers. The trigger that can start this job is returned. If there is no such trigger, all triggers are returned.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of a list to return.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Specifies to return only these tagged resources.' }),
      ]),
    ),
  },
  { ref: 'ListTriggersRequest' },
)

export type ListTriggersRequest = Static<typeof ListTriggersRequestSchema>

export const ListWorkflowsResponseSchema = Type.Object(
  {
    Workflows: Type.Optional(
      Type.Intersect([
        WorkflowNamesSchema,
        Type.Any({ description: 'List of names of workflows in the account.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'A continuation token, if not all workflow names have been returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListWorkflowsResponse' },
)

export type ListWorkflowsResponse = Static<typeof ListWorkflowsResponseSchema>

export const ListWorkflowsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation request.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of a list to return.' }),
      ]),
    ),
  },
  { ref: 'ListWorkflowsRequest' },
)

export type ListWorkflowsRequest = Static<typeof ListWorkflowsRequestSchema>

export const PutDataCatalogEncryptionSettingsResponseSchema = Type.Object(
  {},
  { ref: 'PutDataCatalogEncryptionSettingsResponse' },
)

export type PutDataCatalogEncryptionSettingsResponse = Static<
  typeof PutDataCatalogEncryptionSettingsResponseSchema
>

export const PutDataCatalogEncryptionSettingsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog to set the security configuration for. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DataCatalogEncryptionSettings: Type.Intersect([
      DataCatalogEncryptionSettingsSchema,
      Type.Any({ description: 'The security configuration to set.' }),
    ]),
  },
  { ref: 'PutDataCatalogEncryptionSettingsRequest' },
)

export type PutDataCatalogEncryptionSettingsRequest = Static<
  typeof PutDataCatalogEncryptionSettingsRequestSchema
>

export const PutResourcePolicyResponseSchema = Type.Object(
  {
    PolicyHash: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({
          description:
            'A hash of the policy that has just been set. This must be included in a subsequent call that overwrites or updates this policy.',
        }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyResponse' },
)

export type PutResourcePolicyResponse = Static<typeof PutResourcePolicyResponseSchema>

export const ExistConditionSchema = Type.Union(
  [Type.Literal('MUST_EXIST'), Type.Literal('NOT_EXIST'), Type.Literal('NONE')],
  { ref: 'ExistCondition' },
)

export type ExistCondition = Static<typeof ExistConditionSchema>

export const EnableHybridValuesSchema = Type.Union([Type.Literal('TRUE'), Type.Literal('FALSE')], {
  ref: 'EnableHybridValues',
})

export type EnableHybridValues = Static<typeof EnableHybridValuesSchema>

export const PutResourcePolicyRequestSchema = Type.Object(
  {
    PolicyInJson: Type.Intersect([
      PolicyJsonStringSchema,
      Type.Any({ description: 'Contains the policy document to set, in JSON format.' }),
    ]),
    ResourceArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'Do not use. For internal use only.' }),
      ]),
    ),
    PolicyHashCondition: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({
          description:
            'The hash value returned when the previous policy was set using <code>PutResourcePolicy</code>. Its purpose is to prevent concurrent modifications of a policy. Do not use this parameter if no previous policy has been set.',
        }),
      ]),
    ),
    PolicyExistsCondition: Type.Optional(
      Type.Intersect([
        ExistConditionSchema,
        Type.Any({
          description:
            'A value of <code>MUST_EXIST</code> is used to update a policy. A value of <code>NOT_EXIST</code> is used to create a new policy. If a value of <code>NONE</code> or a null value is used, the call does not depend on the existence of a policy.',
        }),
      ]),
    ),
    EnableHybrid: Type.Optional(
      Type.Intersect([
        EnableHybridValuesSchema,
        Type.Any({
          description:
            "<p>If <code>'TRUE'</code>, indicates that you are using both methods to grant cross-account access to Data Catalog resources:</p> <ul> <li> <p>By directly updating the resource policy with <code>PutResourePolicy</code> </p> </li> <li> <p>By using the <b>Grant permissions</b> command on the Amazon Web Services Management Console.</p> </li> </ul> <p>Must be set to <code>'TRUE'</code> if you have already used the Management Console to grant cross-account access, otherwise the call fails. Default is 'FALSE'.</p>",
        }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyRequest' },
)

export type PutResourcePolicyRequest = Static<typeof PutResourcePolicyRequestSchema>

export const MetadataKeyStringSchema = Type.String({
  ref: 'MetadataKeyString',
  pattern: '[a-zA-Z0-9+-=._./@]+',
  minLength: 1,
  maxLength: 128,
})

export type MetadataKeyString = Static<typeof MetadataKeyStringSchema>

export const MetadataValueStringSchema = Type.String({
  ref: 'MetadataValueString',
  pattern: '[a-zA-Z0-9+-=._./@]+',
  minLength: 1,
  maxLength: 256,
})

export type MetadataValueString = Static<typeof MetadataValueStringSchema>

export const PutSchemaVersionMetadataResponseSchema = Type.Object(
  {
    SchemaArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the schema.' }),
      ]),
    ),
    SchemaName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name for the schema.' }),
      ]),
    ),
    RegistryName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name for the registry.' }),
      ]),
    ),
    LatestVersion: Type.Optional(
      Type.Intersect([
        LatestSchemaVersionBooleanSchema,
        Type.Any({ description: 'The latest version of the schema.' }),
      ]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([
        VersionLongNumberSchema,
        Type.Any({ description: 'The version number of the schema.' }),
      ]),
    ),
    SchemaVersionId: Type.Optional(
      Type.Intersect([
        SchemaVersionIdStringSchema,
        Type.Any({ description: 'The unique version ID of the schema version.' }),
      ]),
    ),
    MetadataKey: Type.Optional(
      Type.Intersect([MetadataKeyStringSchema, Type.Any({ description: 'The metadata key.' })]),
    ),
    MetadataValue: Type.Optional(
      Type.Intersect([
        MetadataValueStringSchema,
        Type.Any({ description: 'The value of the metadata key.' }),
      ]),
    ),
  },
  { ref: 'PutSchemaVersionMetadataResponse' },
)

export type PutSchemaVersionMetadataResponse = Static<typeof PutSchemaVersionMetadataResponseSchema>

export const MetadataKeyValuePairSchema = Type.Object(
  {
    MetadataKey: Type.Optional(
      Type.Intersect([MetadataKeyStringSchema, Type.Any({ description: 'A metadata key.' })]),
    ),
    MetadataValue: Type.Optional(
      Type.Intersect([
        MetadataValueStringSchema,
        Type.Any({ description: 'A metadata key’s corresponding value.' }),
      ]),
    ),
  },
  {
    ref: 'MetadataKeyValuePair',
    description: 'A structure containing a key value pair for metadata.',
  },
)

export type MetadataKeyValuePair = Static<typeof MetadataKeyValuePairSchema>

export const PutSchemaVersionMetadataInputSchema = Type.Object(
  {
    SchemaId: Type.Optional(
      Type.Intersect([SchemaIdSchema, Type.Any({ description: 'The unique ID for the schema.' })]),
    ),
    SchemaVersionNumber: Type.Optional(
      Type.Intersect([
        SchemaVersionNumberSchema,
        Type.Any({ description: 'The version number of the schema.' }),
      ]),
    ),
    SchemaVersionId: Type.Optional(
      Type.Intersect([
        SchemaVersionIdStringSchema,
        Type.Any({ description: 'The unique version ID of the schema version.' }),
      ]),
    ),
    MetadataKeyValue: Type.Intersect([
      MetadataKeyValuePairSchema,
      Type.Any({ description: "The metadata key's corresponding value." }),
    ]),
  },
  { ref: 'PutSchemaVersionMetadataInput' },
)

export type PutSchemaVersionMetadataInput = Static<typeof PutSchemaVersionMetadataInputSchema>

export const PutWorkflowRunPropertiesResponseSchema = Type.Object(
  {},
  { ref: 'PutWorkflowRunPropertiesResponse' },
)

export type PutWorkflowRunPropertiesResponse = Static<typeof PutWorkflowRunPropertiesResponseSchema>

export const PutWorkflowRunPropertiesRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the workflow which was run.' }),
    ]),
    RunId: Type.Intersect([
      IdStringSchema,
      Type.Any({
        description: 'The ID of the workflow run for which the run properties should be updated.',
      }),
    ]),
    RunProperties: Type.Intersect([
      WorkflowRunPropertiesSchema,
      Type.Any({ description: 'The properties to put for the specified run.' }),
    ]),
  },
  { ref: 'PutWorkflowRunPropertiesRequest' },
)

export type PutWorkflowRunPropertiesRequest = Static<typeof PutWorkflowRunPropertiesRequestSchema>

export const OtherMetadataValueListItemSchema = Type.Object(
  {
    MetadataValue: Type.Optional(
      Type.Intersect([
        MetadataValueStringSchema,
        Type.Any({
          description:
            'The metadata key’s corresponding value for the other metadata belonging to the same metadata key.',
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimestampSchema,
        Type.Any({ description: 'The time at which the entry was created.' }),
      ]),
    ),
  },
  {
    ref: 'OtherMetadataValueListItem',
    description:
      'A structure containing other metadata for a schema version belonging to the same metadata key.',
  },
)

export type OtherMetadataValueListItem = Static<typeof OtherMetadataValueListItemSchema>

export const OtherMetadataValueListSchema = Type.Array(OtherMetadataValueListItemSchema, {
  ref: 'OtherMetadataValueList',
})

export type OtherMetadataValueList = Static<typeof OtherMetadataValueListSchema>

export const MetadataInfoSchema = Type.Object(
  {
    MetadataValue: Type.Optional(
      Type.Intersect([
        MetadataValueStringSchema,
        Type.Any({ description: 'The metadata key’s corresponding value.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimestampSchema,
        Type.Any({ description: 'The time at which the entry was created.' }),
      ]),
    ),
    OtherMetadataValueList: Type.Optional(
      Type.Intersect([
        OtherMetadataValueListSchema,
        Type.Any({ description: 'Other metadata belonging to the same metadata key.' }),
      ]),
    ),
  },
  {
    ref: 'MetadataInfo',
    description: 'A structure containing metadata information for a schema version.',
  },
)

export type MetadataInfo = Static<typeof MetadataInfoSchema>

export const MetadataInfoMapSchema = Type.Record(Type.String(), MetadataInfoSchema, {
  ref: 'MetadataInfoMap',
})

export type MetadataInfoMap = Static<typeof MetadataInfoMapSchema>

export const QuerySchemaVersionMetadataResponseSchema = Type.Object(
  {
    MetadataInfoMap: Type.Optional(
      Type.Intersect([
        MetadataInfoMapSchema,
        Type.Any({ description: 'A map of a metadata key and associated values.' }),
      ]),
    ),
    SchemaVersionId: Type.Optional(
      Type.Intersect([
        SchemaVersionIdStringSchema,
        Type.Any({ description: 'The unique version ID of the schema version.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        SchemaRegistryTokenStringSchema,
        Type.Any({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
      ]),
    ),
  },
  { ref: 'QuerySchemaVersionMetadataResponse' },
)

export type QuerySchemaVersionMetadataResponse = Static<
  typeof QuerySchemaVersionMetadataResponseSchema
>

export const MetadataListSchema = Type.Array(MetadataKeyValuePairSchema, { ref: 'MetadataList' })

export type MetadataList = Static<typeof MetadataListSchema>

export const QuerySchemaVersionMetadataMaxResultsSchema = Type.Integer({
  ref: 'QuerySchemaVersionMetadataMaxResults',
  minimum: 1,
  maximum: 50,
})

export type QuerySchemaVersionMetadataMaxResults = Static<
  typeof QuerySchemaVersionMetadataMaxResultsSchema
>

export const QuerySchemaVersionMetadataInputSchema = Type.Object(
  {
    SchemaId: Type.Optional(
      Type.Intersect([
        SchemaIdSchema,
        Type.Any({
          description:
            'A wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
        }),
      ]),
    ),
    SchemaVersionNumber: Type.Optional(
      Type.Intersect([
        SchemaVersionNumberSchema,
        Type.Any({ description: 'The version number of the schema.' }),
      ]),
    ),
    SchemaVersionId: Type.Optional(
      Type.Intersect([
        SchemaVersionIdStringSchema,
        Type.Any({ description: 'The unique version ID of the schema version.' }),
      ]),
    ),
    MetadataList: Type.Optional(
      Type.Intersect([
        MetadataListSchema,
        Type.Any({
          description:
            'Search key-value pairs for metadata, if they are not provided all the metadata information will be fetched.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        QuerySchemaVersionMetadataMaxResultsSchema,
        Type.Any({
          description:
            'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        SchemaRegistryTokenStringSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
  },
  { ref: 'QuerySchemaVersionMetadataInput' },
)

export type QuerySchemaVersionMetadataInput = Static<typeof QuerySchemaVersionMetadataInputSchema>

export const RegisterSchemaVersionResponseSchema = Type.Object(
  {
    SchemaVersionId: Type.Optional(
      Type.Intersect([
        SchemaVersionIdStringSchema,
        Type.Any({ description: 'The unique ID that represents the version of this schema.' }),
      ]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([
        VersionLongNumberSchema,
        Type.Any({
          description:
            'The version of this schema (for sync flow only, in case this is the first version).',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        SchemaVersionStatusSchema,
        Type.Any({ description: 'The status of the schema version.' }),
      ]),
    ),
  },
  { ref: 'RegisterSchemaVersionResponse' },
)

export type RegisterSchemaVersionResponse = Static<typeof RegisterSchemaVersionResponseSchema>

export const RegisterSchemaVersionInputSchema = Type.Object(
  {
    SchemaId: Type.Intersect([
      SchemaIdSchema,
      Type.Any({
        description:
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
      }),
    ]),
    SchemaDefinition: Type.Intersect([
      SchemaDefinitionStringSchema,
      Type.Any({
        description:
          'The schema definition using the <code>DataFormat</code> setting for the <code>SchemaName</code>.',
      }),
    ]),
  },
  { ref: 'RegisterSchemaVersionInput' },
)

export type RegisterSchemaVersionInput = Static<typeof RegisterSchemaVersionInputSchema>

export const RemoveSchemaVersionMetadataResponseSchema = Type.Object(
  {
    SchemaArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
      ]),
    ),
    SchemaName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the schema.' }),
      ]),
    ),
    RegistryName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the registry.' }),
      ]),
    ),
    LatestVersion: Type.Optional(
      Type.Intersect([
        LatestSchemaVersionBooleanSchema,
        Type.Any({ description: 'The latest version of the schema.' }),
      ]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([
        VersionLongNumberSchema,
        Type.Any({ description: 'The version number of the schema.' }),
      ]),
    ),
    SchemaVersionId: Type.Optional(
      Type.Intersect([
        SchemaVersionIdStringSchema,
        Type.Any({ description: 'The version ID for the schema version.' }),
      ]),
    ),
    MetadataKey: Type.Optional(
      Type.Intersect([MetadataKeyStringSchema, Type.Any({ description: 'The metadata key.' })]),
    ),
    MetadataValue: Type.Optional(
      Type.Intersect([
        MetadataValueStringSchema,
        Type.Any({ description: 'The value of the metadata key.' }),
      ]),
    ),
  },
  { ref: 'RemoveSchemaVersionMetadataResponse' },
)

export type RemoveSchemaVersionMetadataResponse = Static<
  typeof RemoveSchemaVersionMetadataResponseSchema
>

export const RemoveSchemaVersionMetadataInputSchema = Type.Object(
  {
    SchemaId: Type.Optional(
      Type.Intersect([
        SchemaIdSchema,
        Type.Any({
          description:
            'A wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
        }),
      ]),
    ),
    SchemaVersionNumber: Type.Optional(
      Type.Intersect([
        SchemaVersionNumberSchema,
        Type.Any({ description: 'The version number of the schema.' }),
      ]),
    ),
    SchemaVersionId: Type.Optional(
      Type.Intersect([
        SchemaVersionIdStringSchema,
        Type.Any({ description: 'The unique version ID of the schema version.' }),
      ]),
    ),
    MetadataKeyValue: Type.Intersect([
      MetadataKeyValuePairSchema,
      Type.Any({ description: 'The value of the metadata key.' }),
    ]),
  },
  { ref: 'RemoveSchemaVersionMetadataInput' },
)

export type RemoveSchemaVersionMetadataInput = Static<typeof RemoveSchemaVersionMetadataInputSchema>

export const ResetJobBookmarkResponseSchema = Type.Object(
  {
    JobBookmarkEntry: Type.Optional(
      Type.Intersect([
        JobBookmarkEntrySchema,
        Type.Any({ description: 'The reset bookmark entry.' }),
      ]),
    ),
  },
  { ref: 'ResetJobBookmarkResponse' },
)

export type ResetJobBookmarkResponse = Static<typeof ResetJobBookmarkResponseSchema>

export const ResetJobBookmarkRequestSchema = Type.Object(
  {
    JobName: Type.Intersect([
      JobNameSchema,
      Type.Any({ description: 'The name of the job in question.' }),
    ]),
    RunId: Type.Optional(
      Type.Intersect([
        RunIdSchema,
        Type.Any({ description: 'The unique run identifier associated with this job run.' }),
      ]),
    ),
  },
  { ref: 'ResetJobBookmarkRequest' },
)

export type ResetJobBookmarkRequest = Static<typeof ResetJobBookmarkRequestSchema>

export const NodeIdListSchema = Type.Array(NameStringSchema, { ref: 'NodeIdList' })

export type NodeIdList = Static<typeof NodeIdListSchema>

export const ResumeWorkflowRunResponseSchema = Type.Object(
  {
    RunId: Type.Optional(
      Type.Intersect([
        IdStringSchema,
        Type.Any({
          description:
            'The new ID assigned to the resumed workflow run. Each resume of a workflow run will have a new run ID.',
        }),
      ]),
    ),
    NodeIds: Type.Optional(
      Type.Intersect([
        NodeIdListSchema,
        Type.Any({
          description: 'A list of the node IDs for the nodes that were actually restarted.',
        }),
      ]),
    ),
  },
  { ref: 'ResumeWorkflowRunResponse' },
)

export type ResumeWorkflowRunResponse = Static<typeof ResumeWorkflowRunResponseSchema>

export const ResumeWorkflowRunRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the workflow to resume.' }),
    ]),
    RunId: Type.Intersect([
      IdStringSchema,
      Type.Any({ description: 'The ID of the workflow run to resume.' }),
    ]),
    NodeIds: Type.Intersect([
      NodeIdListSchema,
      Type.Any({
        description:
          'A list of the node IDs for the nodes you want to restart. The nodes that are to be restarted must have a run attempt in the original run.',
      }),
    ]),
  },
  { ref: 'ResumeWorkflowRunRequest' },
)

export type ResumeWorkflowRunRequest = Static<typeof ResumeWorkflowRunRequestSchema>

export const ConcurrentRunsExceededExceptionSchema = Type.Any({
  ref: 'ConcurrentRunsExceededException',
})

export type ConcurrentRunsExceededException = Static<typeof ConcurrentRunsExceededExceptionSchema>

export const IllegalWorkflowStateExceptionSchema = Type.Any({
  ref: 'IllegalWorkflowStateException',
})

export type IllegalWorkflowStateException = Static<typeof IllegalWorkflowStateExceptionSchema>

export const RunStatementResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({ description: 'Returns the Id of the statement that was run.' }),
      ]),
    ),
  },
  { ref: 'RunStatementResponse' },
)

export type RunStatementResponse = Static<typeof RunStatementResponseSchema>

export const OrchestrationStatementCodeStringSchema = Type.String({
  ref: 'OrchestrationStatementCodeString',
  maxLength: 68000,
})

export type OrchestrationStatementCodeString = Static<typeof OrchestrationStatementCodeStringSchema>

export const RunStatementRequestSchema = Type.Object(
  {
    SessionId: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The Session Id of the statement to be run.' }),
    ]),
    Code: Type.Intersect([
      OrchestrationStatementCodeStringSchema,
      Type.Any({ description: 'The statement code to be run.' }),
    ]),
    RequestOrigin: Type.Optional(
      Type.Intersect([
        OrchestrationNameStringSchema,
        Type.Any({ description: 'The origin of the request.' }),
      ]),
    ),
  },
  { ref: 'RunStatementRequest' },
)

export type RunStatementRequest = Static<typeof RunStatementRequestSchema>

export const SearchTablesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A continuation token, present if the current list segment is not the last.',
        }),
      ]),
    ),
    TableList: Type.Optional(
      Type.Intersect([
        TableListSchema,
        Type.Any({
          description:
            'A list of the requested <code>Table</code> objects. The <code>SearchTables</code> response returns only the tables that you have access to.',
        }),
      ]),
    ),
  },
  { ref: 'SearchTablesResponse' },
)

export type SearchTablesResponse = Static<typeof SearchTablesResponseSchema>

export const ComparatorSchema = Type.Union(
  [
    Type.Literal('EQUALS'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('LESS_THAN'),
    Type.Literal('GREATER_THAN_EQUALS'),
    Type.Literal('LESS_THAN_EQUALS'),
  ],
  { ref: 'Comparator' },
)

export type Comparator = Static<typeof ComparatorSchema>

export const PropertyPredicateSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([ValueStringSchema, Type.Any({ description: 'The key of the property.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([ValueStringSchema, Type.Any({ description: 'The value of the property.' })]),
    ),
    Comparator: Type.Optional(
      Type.Intersect([
        ComparatorSchema,
        Type.Any({ description: 'The comparator used to compare this property to others.' }),
      ]),
    ),
  },
  { ref: 'PropertyPredicate', description: 'Defines a property predicate.' },
)

export type PropertyPredicate = Static<typeof PropertyPredicateSchema>

export const SearchPropertyPredicatesSchema = Type.Array(PropertyPredicateSchema, {
  ref: 'SearchPropertyPredicates',
})

export type SearchPropertyPredicates = Static<typeof SearchPropertyPredicatesSchema>

export const SortSchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], { ref: 'Sort' })

export type Sort = Static<typeof SortSchema>

export const SortCriterionSchema = Type.Object(
  {
    FieldName: Type.Optional(
      Type.Intersect([
        ValueStringSchema,
        Type.Any({ description: 'The name of the field on which to sort.' }),
      ]),
    ),
    Sort: Type.Optional(
      Type.Intersect([SortSchema, Type.Any({ description: 'An ascending or descending sort.' })]),
    ),
  },
  { ref: 'SortCriterion', description: 'Specifies a field to sort by and a sort order.' },
)

export type SortCriterion = Static<typeof SortCriterionSchema>

export const SortCriteriaSchema = Type.Array(SortCriterionSchema, {
  ref: 'SortCriteria',
  minItems: 0,
  maxItems: 1,
})

export type SortCriteria = Static<typeof SortCriteriaSchema>

export const SearchTablesRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description: 'A unique identifier, consisting of <code> <i>account_id</i> </code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, included if this is a continuation call.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        SearchPropertyPredicatesSchema,
        Type.Any({
          description:
            '<p>A list of key-value pairs, and a comparator used to filter the search results. Returns all entities matching the predicate.</p> <p>The <code>Comparator</code> member of the <code>PropertyPredicate</code> struct is used only for time fields, and can be omitted for other field types. Also, when comparing string values, such as when <code>Key=Name</code>, a fuzzy match algorithm is used. The <code>Key</code> field (for example, the value of the <code>Name</code> field) is split on certain punctuation characters, for example, -, :, #, etc. into tokens. Then each token is exact-match compared with the <code>Value</code> member of <code>PropertyPredicate</code>. For example, if <code>Key=Name</code> and <code>Value=link</code>, tables named <code>customer-link</code> and <code>xx-link-yy</code> are returned, but <code>xxlinkyy</code> is not returned.</p>',
        }),
      ]),
    ),
    SearchText: Type.Optional(
      Type.Intersect([
        ValueStringSchema,
        Type.Any({
          description:
            '<p>A string used for a text search.</p> <p>Specifying a value in quotes filters based on an exact match to the value.</p>',
        }),
      ]),
    ),
    SortCriteria: Type.Optional(
      Type.Intersect([
        SortCriteriaSchema,
        Type.Any({
          description:
            'A list of criteria for sorting the results by a field name, in an ascending or descending order.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of tables to return in a single response.' }),
      ]),
    ),
    ResourceShareType: Type.Optional(
      Type.Intersect([
        ResourceShareTypeSchema,
        Type.Any({
          description:
            '<p>Allows you to specify that you want to search the tables shared with your account. The allowable values are <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FOREIGN</code>, will search the tables shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will search the tables shared with your account, as well as the tables in yor local account. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'SearchTablesRequest' },
)

export type SearchTablesRequest = Static<typeof SearchTablesRequestSchema>

export const StartBlueprintRunResponseSchema = Type.Object(
  {
    RunId: Type.Optional(
      Type.Intersect([
        IdStringSchema,
        Type.Any({ description: 'The run ID for this blueprint run.' }),
      ]),
    ),
  },
  { ref: 'StartBlueprintRunResponse' },
)

export type StartBlueprintRunResponse = Static<typeof StartBlueprintRunResponseSchema>

export const StartBlueprintRunRequestSchema = Type.Object(
  {
    BlueprintName: Type.Intersect([
      OrchestrationNameStringSchema,
      Type.Any({ description: 'The name of the blueprint.' }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        BlueprintParametersSchema,
        Type.Any({
          description: 'Specifies the parameters as a <code>BlueprintParameters</code> object.',
        }),
      ]),
    ),
    RoleArn: Type.Intersect([
      OrchestrationIAMRoleArnSchema,
      Type.Any({ description: 'Specifies the IAM role used to create the workflow.' }),
    ]),
  },
  { ref: 'StartBlueprintRunRequest' },
)

export type StartBlueprintRunRequest = Static<typeof StartBlueprintRunRequestSchema>

export const IllegalBlueprintStateExceptionSchema = Type.Any({
  ref: 'IllegalBlueprintStateException',
})

export type IllegalBlueprintStateException = Static<typeof IllegalBlueprintStateExceptionSchema>

export const StartCrawlerResponseSchema = Type.Object({}, { ref: 'StartCrawlerResponse' })

export type StartCrawlerResponse = Static<typeof StartCrawlerResponseSchema>

export const StartCrawlerRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the crawler to start.' }),
    ]),
  },
  { ref: 'StartCrawlerRequest' },
)

export type StartCrawlerRequest = Static<typeof StartCrawlerRequestSchema>

export const StartCrawlerScheduleResponseSchema = Type.Object(
  {},
  { ref: 'StartCrawlerScheduleResponse' },
)

export type StartCrawlerScheduleResponse = Static<typeof StartCrawlerScheduleResponseSchema>

export const StartCrawlerScheduleRequestSchema = Type.Object(
  {
    CrawlerName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the crawler to schedule.' }),
    ]),
  },
  { ref: 'StartCrawlerScheduleRequest' },
)

export type StartCrawlerScheduleRequest = Static<typeof StartCrawlerScheduleRequestSchema>

export const SchedulerRunningExceptionSchema = Type.Any({ ref: 'SchedulerRunningException' })

export type SchedulerRunningException = Static<typeof SchedulerRunningExceptionSchema>

export const NoScheduleExceptionSchema = Type.Any({ ref: 'NoScheduleException' })

export type NoScheduleException = Static<typeof NoScheduleExceptionSchema>

export const StartDataQualityRuleRecommendationRunResponseSchema = Type.Object(
  {
    RunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique run identifier associated with this run.' }),
      ]),
    ),
  },
  { ref: 'StartDataQualityRuleRecommendationRunResponse' },
)

export type StartDataQualityRuleRecommendationRunResponse = Static<
  typeof StartDataQualityRuleRecommendationRunResponseSchema
>

export const StartDataQualityRuleRecommendationRunRequestSchema = Type.Object(
  {
    DataSource: Type.Intersect([
      DataSourceSchema,
      Type.Any({ description: 'The data source (Glue table) associated with this run.' }),
    ]),
    Role: Type.Intersect([
      RoleStringSchema,
      Type.Any({ description: 'An IAM role supplied to encrypt the results of the run.' }),
    ]),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
      ]),
    ),
    CreatedRulesetName: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'A name for the ruleset.' })]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({
          description:
            'Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.',
        }),
      ]),
    ),
  },
  { ref: 'StartDataQualityRuleRecommendationRunRequest' },
)

export type StartDataQualityRuleRecommendationRunRequest = Static<
  typeof StartDataQualityRuleRecommendationRunRequestSchema
>

export const StartDataQualityRulesetEvaluationRunResponseSchema = Type.Object(
  {
    RunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique run identifier associated with this run.' }),
      ]),
    ),
  },
  { ref: 'StartDataQualityRulesetEvaluationRunResponse' },
)

export type StartDataQualityRulesetEvaluationRunResponse = Static<
  typeof StartDataQualityRulesetEvaluationRunResponseSchema
>

export const StartDataQualityRulesetEvaluationRunRequestSchema = Type.Object(
  {
    DataSource: Type.Intersect([
      DataSourceSchema,
      Type.Any({ description: 'The data source (Glue table) associated with this run.' }),
    ]),
    Role: Type.Intersect([
      RoleStringSchema,
      Type.Any({ description: 'An IAM role supplied to encrypt the results of the run.' }),
    ]),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({
          description:
            'Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.',
        }),
      ]),
    ),
    AdditionalRunOptions: Type.Optional(
      Type.Intersect([
        DataQualityEvaluationRunAdditionalRunOptionsSchema,
        Type.Any({ description: 'Additional run options you can specify for an evaluation run.' }),
      ]),
    ),
    RulesetNames: Type.Intersect([
      RulesetNamesSchema,
      Type.Any({ description: 'A list of ruleset names.' }),
    ]),
    AdditionalDataSources: Type.Optional(
      Type.Intersect([
        DataSourceMapSchema,
        Type.Any({
          description:
            'A map of reference strings to additional data sources you can specify for an evaluation run.',
        }),
      ]),
    ),
  },
  { ref: 'StartDataQualityRulesetEvaluationRunRequest' },
)

export type StartDataQualityRulesetEvaluationRunRequest = Static<
  typeof StartDataQualityRulesetEvaluationRunRequestSchema
>

export const StartExportLabelsTaskRunResponseSchema = Type.Object(
  {
    TaskRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique identifier for the task run.' }),
      ]),
    ),
  },
  { ref: 'StartExportLabelsTaskRunResponse' },
)

export type StartExportLabelsTaskRunResponse = Static<typeof StartExportLabelsTaskRunResponseSchema>

export const StartExportLabelsTaskRunRequestSchema = Type.Object(
  {
    TransformId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'The unique identifier of the machine learning transform.' }),
    ]),
    OutputS3Path: Type.Intersect([
      UriStringSchema,
      Type.Any({ description: 'The Amazon S3 path where you export the labels.' }),
    ]),
  },
  { ref: 'StartExportLabelsTaskRunRequest' },
)

export type StartExportLabelsTaskRunRequest = Static<typeof StartExportLabelsTaskRunRequestSchema>

export const StartImportLabelsTaskRunResponseSchema = Type.Object(
  {
    TaskRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique identifier for the task run.' }),
      ]),
    ),
  },
  { ref: 'StartImportLabelsTaskRunResponse' },
)

export type StartImportLabelsTaskRunResponse = Static<typeof StartImportLabelsTaskRunResponseSchema>

export const StartImportLabelsTaskRunRequestSchema = Type.Object(
  {
    TransformId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'The unique identifier of the machine learning transform.' }),
    ]),
    InputS3Path: Type.Intersect([
      UriStringSchema,
      Type.Any({
        description:
          'The Amazon Simple Storage Service (Amazon S3) path from where you import the labels.',
      }),
    ]),
    ReplaceAllLabels: Type.Optional(
      Type.Intersect([
        ReplaceBooleanSchema,
        Type.Any({ description: 'Indicates whether to overwrite your existing labels.' }),
      ]),
    ),
  },
  { ref: 'StartImportLabelsTaskRunRequest' },
)

export type StartImportLabelsTaskRunRequest = Static<typeof StartImportLabelsTaskRunRequestSchema>

export const StartJobRunResponseSchema = Type.Object(
  {
    JobRunId: Type.Optional(
      Type.Intersect([
        IdStringSchema,
        Type.Any({ description: 'The ID assigned to this job run.' }),
      ]),
    ),
  },
  { ref: 'StartJobRunResponse' },
)

export type StartJobRunResponse = Static<typeof StartJobRunResponseSchema>

export const StartJobRunRequestSchema = Type.Object(
  {
    JobName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the job definition to use.' }),
    ]),
    JobRunId: Type.Optional(
      Type.Intersect([
        IdStringSchema,
        Type.Any({ description: 'The ID of a previous <code>JobRun</code> to retry.' }),
      ]),
    ),
    Arguments: Type.Optional(
      Type.Intersect([
        GenericMapSchema,
        Type.Any({
          description:
            '<p>The job arguments associated with this run. For this job run, they replace the default arguments set in the job definition itself.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
        }),
      ]),
    ),
    AllocatedCapacity: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this JobRun. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
          deprecated: true,
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            '<p>The <code>JobRun</code> timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. This value overrides the timeout value set in the parent job.</p> <p>Streaming jobs do not have a timeout. The default for non-streaming jobs is 2,880 minutes (48 hours).</p>',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
        }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used with this job run.',
        }),
      ]),
    ),
    NotificationProperty: Type.Optional(
      Type.Intersect([
        NotificationPropertySchema,
        Type.Any({ description: 'Specifies configuration properties of a job run notification.' }),
      ]),
    ),
    WorkerType: Type.Optional(
      Type.Intersect([
        WorkerTypeSchema,
        Type.Any({
          description:
            '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
        }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
        }),
      ]),
    ),
    ExecutionClass: Type.Optional(
      Type.Intersect([
        ExecutionClassSchema,
        Type.Any({
          description:
            '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
        }),
      ]),
    ),
  },
  { ref: 'StartJobRunRequest' },
)

export type StartJobRunRequest = Static<typeof StartJobRunRequestSchema>

export const StartMLEvaluationTaskRunResponseSchema = Type.Object(
  {
    TaskRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique identifier associated with this run.' }),
      ]),
    ),
  },
  { ref: 'StartMLEvaluationTaskRunResponse' },
)

export type StartMLEvaluationTaskRunResponse = Static<typeof StartMLEvaluationTaskRunResponseSchema>

export const StartMLEvaluationTaskRunRequestSchema = Type.Object(
  {
    TransformId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'The unique identifier of the machine learning transform.' }),
    ]),
  },
  { ref: 'StartMLEvaluationTaskRunRequest' },
)

export type StartMLEvaluationTaskRunRequest = Static<typeof StartMLEvaluationTaskRunRequestSchema>

export const MLTransformNotReadyExceptionSchema = Type.Any({ ref: 'MLTransformNotReadyException' })

export type MLTransformNotReadyException = Static<typeof MLTransformNotReadyExceptionSchema>

export const StartMLLabelingSetGenerationTaskRunResponseSchema = Type.Object(
  {
    TaskRunId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({
          description: 'The unique run identifier that is associated with this task run.',
        }),
      ]),
    ),
  },
  { ref: 'StartMLLabelingSetGenerationTaskRunResponse' },
)

export type StartMLLabelingSetGenerationTaskRunResponse = Static<
  typeof StartMLLabelingSetGenerationTaskRunResponseSchema
>

export const StartMLLabelingSetGenerationTaskRunRequestSchema = Type.Object(
  {
    TransformId: Type.Intersect([
      HashStringSchema,
      Type.Any({ description: 'The unique identifier of the machine learning transform.' }),
    ]),
    OutputS3Path: Type.Intersect([
      UriStringSchema,
      Type.Any({
        description:
          'The Amazon Simple Storage Service (Amazon S3) path where you generate the labeling set.',
      }),
    ]),
  },
  { ref: 'StartMLLabelingSetGenerationTaskRunRequest' },
)

export type StartMLLabelingSetGenerationTaskRunRequest = Static<
  typeof StartMLLabelingSetGenerationTaskRunRequestSchema
>

export const StartTriggerResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the trigger that was started.' }),
      ]),
    ),
  },
  { ref: 'StartTriggerResponse' },
)

export type StartTriggerResponse = Static<typeof StartTriggerResponseSchema>

export const StartTriggerRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the trigger to start.' }),
    ]),
  },
  { ref: 'StartTriggerRequest' },
)

export type StartTriggerRequest = Static<typeof StartTriggerRequestSchema>

export const StartWorkflowRunResponseSchema = Type.Object(
  {
    RunId: Type.Optional(
      Type.Intersect([IdStringSchema, Type.Any({ description: 'An Id for the new run.' })]),
    ),
  },
  { ref: 'StartWorkflowRunResponse' },
)

export type StartWorkflowRunResponse = Static<typeof StartWorkflowRunResponseSchema>

export const StartWorkflowRunRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the workflow to start.' }),
    ]),
    RunProperties: Type.Optional(
      Type.Intersect([
        WorkflowRunPropertiesSchema,
        Type.Any({ description: 'The workflow run properties for the new workflow run.' }),
      ]),
    ),
  },
  { ref: 'StartWorkflowRunRequest' },
)

export type StartWorkflowRunRequest = Static<typeof StartWorkflowRunRequestSchema>

export const StopCrawlerResponseSchema = Type.Object({}, { ref: 'StopCrawlerResponse' })

export type StopCrawlerResponse = Static<typeof StopCrawlerResponseSchema>

export const StopCrawlerRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the crawler to stop.' }),
    ]),
  },
  { ref: 'StopCrawlerRequest' },
)

export type StopCrawlerRequest = Static<typeof StopCrawlerRequestSchema>

export const CrawlerNotRunningExceptionSchema = Type.Any({ ref: 'CrawlerNotRunningException' })

export type CrawlerNotRunningException = Static<typeof CrawlerNotRunningExceptionSchema>

export const CrawlerStoppingExceptionSchema = Type.Any({ ref: 'CrawlerStoppingException' })

export type CrawlerStoppingException = Static<typeof CrawlerStoppingExceptionSchema>

export const StopCrawlerScheduleResponseSchema = Type.Object(
  {},
  { ref: 'StopCrawlerScheduleResponse' },
)

export type StopCrawlerScheduleResponse = Static<typeof StopCrawlerScheduleResponseSchema>

export const StopCrawlerScheduleRequestSchema = Type.Object(
  {
    CrawlerName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the crawler whose schedule state to set.' }),
    ]),
  },
  { ref: 'StopCrawlerScheduleRequest' },
)

export type StopCrawlerScheduleRequest = Static<typeof StopCrawlerScheduleRequestSchema>

export const SchedulerNotRunningExceptionSchema = Type.Any({ ref: 'SchedulerNotRunningException' })

export type SchedulerNotRunningException = Static<typeof SchedulerNotRunningExceptionSchema>

export const StopSessionResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'Returns the Id of the stopped session.' }),
      ]),
    ),
  },
  { ref: 'StopSessionResponse' },
)

export type StopSessionResponse = Static<typeof StopSessionResponseSchema>

export const StopSessionRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The ID of the session to be stopped.' }),
    ]),
    RequestOrigin: Type.Optional(
      Type.Intersect([
        OrchestrationNameStringSchema,
        Type.Any({ description: 'The origin of the request.' }),
      ]),
    ),
  },
  { ref: 'StopSessionRequest' },
)

export type StopSessionRequest = Static<typeof StopSessionRequestSchema>

export const StopTriggerResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the trigger that was stopped.' }),
      ]),
    ),
  },
  { ref: 'StopTriggerResponse' },
)

export type StopTriggerResponse = Static<typeof StopTriggerResponseSchema>

export const StopTriggerRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the trigger to stop.' }),
    ]),
  },
  { ref: 'StopTriggerRequest' },
)

export type StopTriggerRequest = Static<typeof StopTriggerRequestSchema>

export const StopWorkflowRunResponseSchema = Type.Object({}, { ref: 'StopWorkflowRunResponse' })

export type StopWorkflowRunResponse = Static<typeof StopWorkflowRunResponseSchema>

export const StopWorkflowRunRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the workflow to stop.' }),
    ]),
    RunId: Type.Intersect([
      IdStringSchema,
      Type.Any({ description: 'The ID of the workflow run to stop.' }),
    ]),
  },
  { ref: 'StopWorkflowRunRequest' },
)

export type StopWorkflowRunRequest = Static<typeof StopWorkflowRunRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      GlueResourceArnSchema,
      Type.Any({
        description:
          'The ARN of the Glue resource to which to add the tags. For more information about Glue resource ARNs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-common.html#aws-glue-api-regex-aws-glue-arn-id">Glue ARN string pattern</a>.',
      }),
    ]),
    TagsToAdd: Type.Intersect([
      TagsMapSchema,
      Type.Any({ description: 'Tags to add to this resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagKeysListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeysList',
  minItems: 0,
  maxItems: 50,
})

export type TagKeysList = Static<typeof TagKeysListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      GlueResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource from which to remove the tags.',
      }),
    ]),
    TagsToRemove: Type.Intersect([
      TagKeysListSchema,
      Type.Any({ description: 'Tags to remove from this resource.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateBlueprintResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'Returns the name of the blueprint that was updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateBlueprintResponse' },
)

export type UpdateBlueprintResponse = Static<typeof UpdateBlueprintResponseSchema>

export const UpdateBlueprintRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      OrchestrationNameStringSchema,
      Type.Any({ description: 'The name of the blueprint.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        Generic512CharStringSchema,
        Type.Any({ description: 'A description of the blueprint.' }),
      ]),
    ),
    BlueprintLocation: Type.Intersect([
      OrchestrationS3LocationSchema,
      Type.Any({ description: 'Specifies a path in Amazon S3 where the blueprint is published.' }),
    ]),
  },
  { ref: 'UpdateBlueprintRequest' },
)

export type UpdateBlueprintRequest = Static<typeof UpdateBlueprintRequestSchema>

export const UpdateClassifierResponseSchema = Type.Object({}, { ref: 'UpdateClassifierResponse' })

export type UpdateClassifierResponse = Static<typeof UpdateClassifierResponseSchema>

export const UpdateGrokClassifierRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the <code>GrokClassifier</code>.' }),
    ]),
    Classification: Type.Optional(
      Type.Intersect([
        ClassificationSchema,
        Type.Any({
          description:
            'An identifier of the data format that the classifier matches, such as Twitter, JSON, Omniture logs, Amazon CloudWatch Logs, and so on.',
        }),
      ]),
    ),
    GrokPattern: Type.Optional(
      Type.Intersect([
        GrokPatternSchema,
        Type.Any({ description: 'The grok pattern used by this classifier.' }),
      ]),
    ),
    CustomPatterns: Type.Optional(
      Type.Intersect([
        CustomPatternsSchema,
        Type.Any({ description: 'Optional custom grok patterns used by this classifier.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateGrokClassifierRequest',
    description:
      'Specifies a grok classifier to update when passed to <code>UpdateClassifier</code>.',
  },
)

export type UpdateGrokClassifierRequest = Static<typeof UpdateGrokClassifierRequestSchema>

export const UpdateXMLClassifierRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the classifier.' }),
    ]),
    Classification: Type.Optional(
      Type.Intersect([
        ClassificationSchema,
        Type.Any({ description: 'An identifier of the data format that the classifier matches.' }),
      ]),
    ),
    RowTag: Type.Optional(
      Type.Intersect([
        RowTagSchema,
        Type.Any({
          description:
            'The XML tag designating the element that contains each record in an XML document being parsed. This cannot identify a self-closing element (closed by <code>/&gt;</code>). An empty row element that contains only attributes can be parsed as long as it ends with a closing tag (for example, <code>&lt;row item_a="A" item_b="B"&gt;&lt;/row&gt;</code> is okay, but <code>&lt;row item_a="A" item_b="B" /&gt;</code> is not).',
        }),
      ]),
    ),
  },
  { ref: 'UpdateXMLClassifierRequest', description: 'Specifies an XML classifier to be updated.' },
)

export type UpdateXMLClassifierRequest = Static<typeof UpdateXMLClassifierRequestSchema>

export const UpdateJsonClassifierRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the classifier.' }),
    ]),
    JsonPath: Type.Optional(
      Type.Intersect([
        JsonPathSchema,
        Type.Any({
          description:
            'A <code>JsonPath</code> string defining the JSON data for the classifier to classify. Glue supports a subset of JsonPath, as described in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html#custom-classifier-json">Writing JsonPath Custom Classifiers</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateJsonClassifierRequest', description: 'Specifies a JSON classifier to be updated.' },
)

export type UpdateJsonClassifierRequest = Static<typeof UpdateJsonClassifierRequestSchema>

export const UpdateCsvClassifierRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the classifier.' }),
    ]),
    Delimiter: Type.Optional(
      Type.Intersect([
        CsvColumnDelimiterSchema,
        Type.Any({
          description: 'A custom symbol to denote what separates each column entry in the row.',
        }),
      ]),
    ),
    QuoteSymbol: Type.Optional(
      Type.Intersect([
        CsvQuoteSymbolSchema,
        Type.Any({
          description:
            'A custom symbol to denote what combines content into a single column value. It must be different from the column delimiter.',
        }),
      ]),
    ),
    ContainsHeader: Type.Optional(
      Type.Intersect([
        CsvHeaderOptionSchema,
        Type.Any({ description: 'Indicates whether the CSV file contains a header.' }),
      ]),
    ),
    Header: Type.Optional(
      Type.Intersect([
        CsvHeaderSchema,
        Type.Any({ description: 'A list of strings representing column names.' }),
      ]),
    ),
    DisableValueTrimming: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Specifies not to trim values before identifying the type of column values. The default value is true.',
        }),
      ]),
    ),
    AllowSingleColumn: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Enables the processing of files that contain only one column.' }),
      ]),
    ),
    CustomDatatypeConfigured: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Specifies the configuration of custom datatypes.' }),
      ]),
    ),
    CustomDatatypes: Type.Optional(
      Type.Intersect([
        CustomDatatypesSchema,
        Type.Any({ description: 'Specifies a list of supported custom datatypes.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateCsvClassifierRequest',
    description: 'Specifies a custom CSV classifier to be updated.',
  },
)

export type UpdateCsvClassifierRequest = Static<typeof UpdateCsvClassifierRequestSchema>

export const UpdateClassifierRequestSchema = Type.Object(
  {
    GrokClassifier: Type.Optional(
      Type.Intersect([
        UpdateGrokClassifierRequestSchema,
        Type.Any({ description: 'A <code>GrokClassifier</code> object with updated fields.' }),
      ]),
    ),
    XMLClassifier: Type.Optional(
      Type.Intersect([
        UpdateXMLClassifierRequestSchema,
        Type.Any({ description: 'An <code>XMLClassifier</code> object with updated fields.' }),
      ]),
    ),
    JsonClassifier: Type.Optional(
      Type.Intersect([
        UpdateJsonClassifierRequestSchema,
        Type.Any({ description: 'A <code>JsonClassifier</code> object with updated fields.' }),
      ]),
    ),
    CsvClassifier: Type.Optional(
      Type.Intersect([
        UpdateCsvClassifierRequestSchema,
        Type.Any({ description: 'A <code>CsvClassifier</code> object with updated fields.' }),
      ]),
    ),
  },
  { ref: 'UpdateClassifierRequest' },
)

export type UpdateClassifierRequest = Static<typeof UpdateClassifierRequestSchema>

export const VersionMismatchExceptionSchema = Type.Any({ ref: 'VersionMismatchException' })

export type VersionMismatchException = Static<typeof VersionMismatchExceptionSchema>

export const ColumnStatisticsErrorSchema = Type.Object(
  {
    ColumnStatistics: Type.Optional(
      Type.Intersect([
        ColumnStatisticsSchema,
        Type.Any({ description: 'The <code>ColumnStatistics</code> of the column.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        ErrorDetailSchema,
        Type.Any({
          description: 'An error message with the reason for the failure of an operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'ColumnStatisticsError',
    description:
      'Encapsulates a <code>ColumnStatistics</code> object that failed and the reason for failure.',
  },
)

export type ColumnStatisticsError = Static<typeof ColumnStatisticsErrorSchema>

export const ColumnStatisticsErrorsSchema = Type.Array(ColumnStatisticsErrorSchema, {
  ref: 'ColumnStatisticsErrors',
})

export type ColumnStatisticsErrors = Static<typeof ColumnStatisticsErrorsSchema>

export const UpdateColumnStatisticsForPartitionResponseSchema = Type.Object(
  {
    Errors: Type.Optional(
      Type.Intersect([
        ColumnStatisticsErrorsSchema,
        Type.Any({ description: 'Error occurred during updating column statistics data.' }),
      ]),
    ),
  },
  { ref: 'UpdateColumnStatisticsForPartitionResponse' },
)

export type UpdateColumnStatisticsForPartitionResponse = Static<
  typeof UpdateColumnStatisticsForPartitionResponseSchema
>

export const UpdateColumnStatisticsListSchema = Type.Array(ColumnStatisticsSchema, {
  ref: 'UpdateColumnStatisticsList',
  minItems: 0,
  maxItems: 25,
})

export type UpdateColumnStatisticsList = Static<typeof UpdateColumnStatisticsListSchema>

export const UpdateColumnStatisticsForPartitionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the catalog database where the partitions reside.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: "The name of the partitions' table." }),
    ]),
    PartitionValues: Type.Intersect([
      ValueStringListSchema,
      Type.Any({ description: 'A list of partition values identifying the partition.' }),
    ]),
    ColumnStatisticsList: Type.Intersect([
      UpdateColumnStatisticsListSchema,
      Type.Any({ description: 'A list of the column statistics.' }),
    ]),
  },
  { ref: 'UpdateColumnStatisticsForPartitionRequest' },
)

export type UpdateColumnStatisticsForPartitionRequest = Static<
  typeof UpdateColumnStatisticsForPartitionRequestSchema
>

export const UpdateColumnStatisticsForTableResponseSchema = Type.Object(
  {
    Errors: Type.Optional(
      Type.Intersect([
        ColumnStatisticsErrorsSchema,
        Type.Any({ description: 'List of ColumnStatisticsErrors.' }),
      ]),
    ),
  },
  { ref: 'UpdateColumnStatisticsForTableResponse' },
)

export type UpdateColumnStatisticsForTableResponse = Static<
  typeof UpdateColumnStatisticsForTableResponseSchema
>

export const UpdateColumnStatisticsForTableRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the catalog database where the partitions reside.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: "The name of the partitions' table." }),
    ]),
    ColumnStatisticsList: Type.Intersect([
      UpdateColumnStatisticsListSchema,
      Type.Any({ description: 'A list of the column statistics.' }),
    ]),
  },
  { ref: 'UpdateColumnStatisticsForTableRequest' },
)

export type UpdateColumnStatisticsForTableRequest = Static<
  typeof UpdateColumnStatisticsForTableRequestSchema
>

export const UpdateConnectionResponseSchema = Type.Object({}, { ref: 'UpdateConnectionResponse' })

export type UpdateConnectionResponse = Static<typeof UpdateConnectionResponseSchema>

export const UpdateConnectionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the connection definition to update.' }),
    ]),
    ConnectionInput: Type.Intersect([
      ConnectionInputSchema,
      Type.Any({
        description:
          'A <code>ConnectionInput</code> object that redefines the connection in question.',
      }),
    ]),
  },
  { ref: 'UpdateConnectionRequest' },
)

export type UpdateConnectionRequest = Static<typeof UpdateConnectionRequestSchema>

export const UpdateCrawlerResponseSchema = Type.Object({}, { ref: 'UpdateCrawlerResponse' })

export type UpdateCrawlerResponse = Static<typeof UpdateCrawlerResponseSchema>

export const DescriptionStringRemovableSchema = Type.String({
  ref: 'DescriptionStringRemovable',
  minLength: 0,
  maxLength: 2048,
})

export type DescriptionStringRemovable = Static<typeof DescriptionStringRemovableSchema>

export const UpdateCrawlerRequestSchema = Type.Object(
  {
    Name: Type.Intersect([NameStringSchema, Type.Any({ description: 'Name of the new crawler.' })]),
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'The IAM role or Amazon Resource Name (ARN) of an IAM role that is used by the new crawler to access customer resources.',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        DatabaseNameSchema,
        Type.Any({
          description:
            'The Glue database where results are stored, such as: <code>arn:aws:daylight:us-east-1::database/sometable/*</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringRemovableSchema,
        Type.Any({ description: 'A description of the new crawler.' }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        CrawlerTargetsSchema,
        Type.Any({ description: 'A list of targets to crawl.' }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        CronExpressionSchema,
        Type.Any({
          description:
            'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
        }),
      ]),
    ),
    Classifiers: Type.Optional(
      Type.Intersect([
        ClassifierNameListSchema,
        Type.Any({
          description:
            'A list of custom classifiers that the user has registered. By default, all built-in classifiers are included in a crawl, but these custom classifiers always override the default classifiers for a given classification.',
        }),
      ]),
    ),
    TablePrefix: Type.Optional(
      Type.Intersect([
        TablePrefixSchema,
        Type.Any({ description: 'The table prefix used for catalog tables that are created.' }),
      ]),
    ),
    SchemaChangePolicy: Type.Optional(
      Type.Intersect([
        SchemaChangePolicySchema,
        Type.Any({ description: "The policy for the crawler's update and deletion behavior." }),
      ]),
    ),
    RecrawlPolicy: Type.Optional(
      Type.Intersect([
        RecrawlPolicySchema,
        Type.Any({
          description:
            'A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.',
        }),
      ]),
    ),
    LineageConfiguration: Type.Optional(
      Type.Intersect([
        LineageConfigurationSchema,
        Type.Any({ description: 'Specifies data lineage configuration settings for the crawler.' }),
      ]),
    ),
    LakeFormationConfiguration: Type.Optional(
      Type.Intersect([
        LakeFormationConfigurationSchema,
        Type.Any({
          description: 'Specifies Lake Formation configuration settings for the crawler.',
        }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        CrawlerConfigurationSchema,
        Type.Any({
          description:
            'Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler\'s behavior. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html">Setting crawler configuration options</a>.',
        }),
      ]),
    ),
    CrawlerSecurityConfiguration: Type.Optional(
      Type.Intersect([
        CrawlerSecurityConfigurationSchema,
        Type.Any({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateCrawlerRequest' },
)

export type UpdateCrawlerRequest = Static<typeof UpdateCrawlerRequestSchema>

export const UpdateCrawlerScheduleResponseSchema = Type.Object(
  {},
  { ref: 'UpdateCrawlerScheduleResponse' },
)

export type UpdateCrawlerScheduleResponse = Static<typeof UpdateCrawlerScheduleResponseSchema>

export const UpdateCrawlerScheduleRequestSchema = Type.Object(
  {
    CrawlerName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the crawler whose schedule to update.' }),
    ]),
    Schedule: Type.Optional(
      Type.Intersect([
        CronExpressionSchema,
        Type.Any({
          description:
            'The updated <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateCrawlerScheduleRequest' },
)

export type UpdateCrawlerScheduleRequest = Static<typeof UpdateCrawlerScheduleRequestSchema>

export const UpdateDataQualityRulesetResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the data quality ruleset.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the ruleset.' }),
      ]),
    ),
    Ruleset: Type.Optional(
      Type.Intersect([
        DataQualityRulesetStringSchema,
        Type.Any({
          description:
            'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDataQualityRulesetResponse' },
)

export type UpdateDataQualityRulesetResponse = Static<typeof UpdateDataQualityRulesetResponseSchema>

export const UpdateDataQualityRulesetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the data quality ruleset.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the ruleset.' }),
      ]),
    ),
    Ruleset: Type.Optional(
      Type.Intersect([
        DataQualityRulesetStringSchema,
        Type.Any({
          description:
            'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDataQualityRulesetRequest' },
)

export type UpdateDataQualityRulesetRequest = Static<typeof UpdateDataQualityRulesetRequestSchema>

export const UpdateDatabaseResponseSchema = Type.Object({}, { ref: 'UpdateDatabaseResponse' })

export type UpdateDatabaseResponse = Static<typeof UpdateDatabaseResponseSchema>

export const UpdateDatabaseRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog in which the metadata database resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the database to update in the catalog. For Hive compatibility, this is folded to lowercase.',
      }),
    ]),
    DatabaseInput: Type.Intersect([
      DatabaseInputSchema,
      Type.Any({
        description:
          'A <code>DatabaseInput</code> object specifying the new definition of the metadata database in the catalog.',
      }),
    ]),
  },
  { ref: 'UpdateDatabaseRequest' },
)

export type UpdateDatabaseRequest = Static<typeof UpdateDatabaseRequestSchema>

export const UpdateDevEndpointResponseSchema = Type.Object({}, { ref: 'UpdateDevEndpointResponse' })

export type UpdateDevEndpointResponse = Static<typeof UpdateDevEndpointResponseSchema>

export const DevEndpointCustomLibrariesSchema = Type.Object(
  {
    ExtraPythonLibsS3Path: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>The paths to one or more Python libraries in an Amazon Simple Storage Service (Amazon S3) bucket that should be loaded in your <code>DevEndpoint</code>. Multiple values must be complete paths separated by a comma.</p> <note> <p>You can only use pure Python libraries with a <code>DevEndpoint</code>. Libraries that rely on C extensions, such as the <a href="http://pandas.pydata.org/">pandas</a> Python data analysis library, are not currently supported.</p> </note>',
        }),
      ]),
    ),
    ExtraJarsS3Path: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>The path to one or more Java <code>.jar</code> files in an S3 bucket that should be loaded in your <code>DevEndpoint</code>.</p> <note> <p>You can only use pure Java/Scala libraries with a <code>DevEndpoint</code>.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'DevEndpointCustomLibraries',
    description: 'Custom libraries to be loaded into a development endpoint.',
  },
)

export type DevEndpointCustomLibraries = Static<typeof DevEndpointCustomLibrariesSchema>

export const UpdateDevEndpointRequestSchema = Type.Object(
  {
    EndpointName: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The name of the <code>DevEndpoint</code> to be updated.' }),
    ]),
    PublicKey: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The public key for the <code>DevEndpoint</code> to use.' }),
      ]),
    ),
    AddPublicKeys: Type.Optional(
      Type.Intersect([
        PublicKeysListSchema,
        Type.Any({
          description: 'The list of public keys for the <code>DevEndpoint</code> to use.',
        }),
      ]),
    ),
    DeletePublicKeys: Type.Optional(
      Type.Intersect([
        PublicKeysListSchema,
        Type.Any({
          description: 'The list of public keys to be deleted from the <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    CustomLibraries: Type.Optional(
      Type.Intersect([
        DevEndpointCustomLibrariesSchema,
        Type.Any({
          description:
            'Custom Python or Java libraries to be loaded in the <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    UpdateEtlLibraries: Type.Optional(
      Type.Intersect([
        BooleanValueSchema,
        Type.Any({
          description:
            ' <code>True</code> if the list of custom libraries to be loaded in the development endpoint needs to be updated, or <code>False</code> if otherwise.',
        }),
      ]),
    ),
    DeleteArguments: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The list of argument keys to be deleted from the map of arguments used to configure the <code>DevEndpoint</code>.',
        }),
      ]),
    ),
    AddArguments: Type.Optional(
      Type.Intersect([
        MapValueSchema,
        Type.Any({
          description:
            '<p>The map of arguments to add the map of arguments used to configure the <code>DevEndpoint</code>.</p> <p>Valid arguments are:</p> <ul> <li> <p> <code>"--enable-glue-datacatalog": ""</code> </p> </li> </ul> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDevEndpointRequest' },
)

export type UpdateDevEndpointRequest = Static<typeof UpdateDevEndpointRequestSchema>

export const UpdateJobResponseSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'Returns the name of the updated job definition.' }),
      ]),
    ),
  },
  { ref: 'UpdateJobResponse' },
)

export type UpdateJobResponse = Static<typeof UpdateJobResponseSchema>

export const JobUpdateSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'Description of the job being defined.' }),
      ]),
    ),
    LogUri: Type.Optional(
      Type.Intersect([
        UriStringSchema,
        Type.Any({ description: 'This field is reserved for future use.' }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleStringSchema,
        Type.Any({
          description:
            'The name or Amazon Resource Name (ARN) of the IAM role associated with this job (required).',
        }),
      ]),
    ),
    ExecutionProperty: Type.Optional(
      Type.Intersect([
        ExecutionPropertySchema,
        Type.Any({
          description:
            'An <code>ExecutionProperty</code> specifying the maximum number of concurrent runs allowed for this job.',
        }),
      ]),
    ),
    Command: Type.Optional(
      Type.Intersect([
        JobCommandSchema,
        Type.Any({ description: 'The <code>JobCommand</code> that runs this job (required).' }),
      ]),
    ),
    DefaultArguments: Type.Optional(
      Type.Intersect([
        GenericMapSchema,
        Type.Any({
          description:
            '<p>The default arguments for every run of this job, specified as name-value pairs.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
        }),
      ]),
    ),
    NonOverridableArguments: Type.Optional(
      Type.Intersect([
        GenericMapSchema,
        Type.Any({
          description:
            'Arguments for this job that are not overridden when providing job arguments in a job run, specified as name-value pairs.',
        }),
      ]),
    ),
    Connections: Type.Optional(
      Type.Intersect([
        ConnectionsListSchema,
        Type.Any({ description: 'The connections used for this job.' }),
      ]),
    ),
    MaxRetries: Type.Optional(
      Type.Intersect([
        MaxRetriesSchema,
        Type.Any({ description: 'The maximum number of times to retry this job if it fails.' }),
      ]),
    ),
    AllocatedCapacity: Type.Optional(
      Type.Intersect([
        IntegerValueSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this job. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
          deprecated: true,
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The job timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
        }),
      ]),
    ),
    WorkerType: Type.Optional(
      Type.Intersect([
        WorkerTypeSchema,
        Type.Any({
          description:
            '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
        }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
        }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used with this job.',
        }),
      ]),
    ),
    NotificationProperty: Type.Optional(
      Type.Intersect([
        NotificationPropertySchema,
        Type.Any({ description: 'Specifies the configuration properties of a job notification.' }),
      ]),
    ),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
        }),
      ]),
    ),
    CodeGenConfigurationNodes: Type.Optional(
      Type.Intersect([
        CodeGenConfigurationNodesSchema,
        Type.Any({
          description:
            'The representation of a directed acyclic graph on which both the Glue Studio visual component and Glue Studio code generation is based.',
        }),
      ]),
    ),
    ExecutionClass: Type.Optional(
      Type.Intersect([
        ExecutionClassSchema,
        Type.Any({
          description:
            '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
        }),
      ]),
    ),
    SourceControlDetails: Type.Optional(
      Type.Intersect([
        SourceControlDetailsSchema,
        Type.Any({
          description:
            'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobUpdate',
    description:
      'Specifies information used to update an existing job definition. The previous job definition is completely overwritten by this information.',
  },
)

export type JobUpdate = Static<typeof JobUpdateSchema>

export const UpdateJobRequestSchema = Type.Object(
  {
    JobName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the job definition to update.' }),
    ]),
    JobUpdate: Type.Intersect([
      JobUpdateSchema,
      Type.Any({
        description:
          'Specifies the values with which to update the job definition. Unspecified configuration is removed or reset to default values.',
      }),
    ]),
  },
  { ref: 'UpdateJobRequest' },
)

export type UpdateJobRequest = Static<typeof UpdateJobRequestSchema>

export const UpdateJobFromSourceControlResponseSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the Glue job.' })]),
    ),
  },
  { ref: 'UpdateJobFromSourceControlResponse' },
)

export type UpdateJobFromSourceControlResponse = Static<
  typeof UpdateJobFromSourceControlResponseSchema
>

export const CommitIdStringSchema = Type.String({
  ref: 'CommitIdString',
  minLength: 1,
  maxLength: 40,
})

export type CommitIdString = Static<typeof CommitIdStringSchema>

export const AuthTokenStringSchema = Type.String({
  ref: 'AuthTokenString',
  minLength: 1,
  maxLength: 255,
})

export type AuthTokenString = Static<typeof AuthTokenStringSchema>

export const UpdateJobFromSourceControlRequestSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the Glue job to be synchronized to or from the remote repository.',
        }),
      ]),
    ),
    Provider: Type.Optional(
      Type.Intersect([
        SourceControlProviderSchema,
        Type.Any({ description: 'The provider for the remote repository.' }),
      ]),
    ),
    RepositoryName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The name of the remote repository that contains the job artifacts.',
        }),
      ]),
    ),
    RepositoryOwner: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The owner of the remote repository that contains the job artifacts.',
        }),
      ]),
    ),
    BranchName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'An optional branch in the remote repository.' }),
      ]),
    ),
    Folder: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'An optional folder in the remote repository.' }),
      ]),
    ),
    CommitId: Type.Optional(
      Type.Intersect([
        CommitIdStringSchema,
        Type.Any({ description: 'A commit ID for a commit in the remote repository.' }),
      ]),
    ),
    AuthStrategy: Type.Optional(
      Type.Intersect([
        SourceControlAuthStrategySchema,
        Type.Any({
          description:
            'The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.',
        }),
      ]),
    ),
    AuthToken: Type.Optional(
      Type.Intersect([
        AuthTokenStringSchema,
        Type.Any({ description: 'The value of the authorization token.' }),
      ]),
    ),
  },
  { ref: 'UpdateJobFromSourceControlRequest' },
)

export type UpdateJobFromSourceControlRequest = Static<
  typeof UpdateJobFromSourceControlRequestSchema
>

export const UpdateMLTransformResponseSchema = Type.Object(
  {
    TransformId: Type.Optional(
      Type.Intersect([
        HashStringSchema,
        Type.Any({ description: 'The unique identifier for the transform that was updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateMLTransformResponse' },
)

export type UpdateMLTransformResponse = Static<typeof UpdateMLTransformResponseSchema>

export const UpdateMLTransformRequestSchema = Type.Object(
  {
    TransformId: Type.Intersect([
      HashStringSchema,
      Type.Any({
        description: 'A unique identifier that was generated when the transform was created.',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The unique name that you gave the transform when you created it.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({
          description: 'A description of the transform. The default is an empty string.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        TransformParametersSchema,
        Type.Any({
          description:
            'The configuration parameters that are specific to the transform type (algorithm) used. Conditionally dependent on the transform type.',
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleStringSchema,
        Type.Any({
          description:
            'The name or Amazon Resource Name (ARN) of the IAM role with the required permissions.',
        }),
      ]),
    ),
    GlueVersion: Type.Optional(
      Type.Intersect([
        GlueVersionStringSchema,
        Type.Any({
          description:
            'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
        }),
      ]),
    ),
    WorkerType: Type.Optional(
      Type.Intersect([
        WorkerTypeSchema,
        Type.Any({
          description:
            '<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul>',
        }),
      ]),
    ),
    NumberOfWorkers: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of workers of a defined <code>workerType</code> that are allocated when this task runs.',
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The timeout for a task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
      ]),
    ),
    MaxRetries: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The maximum number of times to retry a task for this transform after a task run fails.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMLTransformRequest' },
)

export type UpdateMLTransformRequest = Static<typeof UpdateMLTransformRequestSchema>

export const UpdatePartitionResponseSchema = Type.Object({}, { ref: 'UpdatePartitionResponse' })

export type UpdatePartitionResponse = Static<typeof UpdatePartitionResponseSchema>

export const UpdatePartitionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the partition to be updated resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the catalog database in which the table in question resides.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the table in which the partition to be updated is located.',
      }),
    ]),
    PartitionValueList: Type.Intersect([
      BoundedPartitionValueListSchema,
      Type.Any({
        description: 'List of partition key values that define the partition to update.',
      }),
    ]),
    PartitionInput: Type.Intersect([
      PartitionInputSchema,
      Type.Any({
        description:
          "<p>The new partition object to update the partition to.</p> <p>The <code>Values</code> property can't be changed. If you want to change the partition key values for a partition, delete and recreate the partition.</p>",
      }),
    ]),
  },
  { ref: 'UpdatePartitionRequest' },
)

export type UpdatePartitionRequest = Static<typeof UpdatePartitionRequestSchema>

export const UpdateRegistryResponseSchema = Type.Object(
  {
    RegistryName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the updated registry.' }),
      ]),
    ),
    RegistryArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource name (ARN) of the updated registry.' }),
      ]),
    ),
  },
  { ref: 'UpdateRegistryResponse' },
)

export type UpdateRegistryResponse = Static<typeof UpdateRegistryResponseSchema>

export const UpdateRegistryInputSchema = Type.Object(
  {
    RegistryId: Type.Intersect([
      RegistryIdSchema,
      Type.Any({
        description:
          'This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
      }),
    ]),
    Description: Type.Intersect([
      DescriptionStringSchema,
      Type.Any({
        description:
          'A description of the registry. If description is not provided, this field will not be updated.',
      }),
    ]),
  },
  { ref: 'UpdateRegistryInput' },
)

export type UpdateRegistryInput = Static<typeof UpdateRegistryInputSchema>

export const UpdateSchemaResponseSchema = Type.Object(
  {
    SchemaArn: Type.Optional(
      Type.Intersect([
        GlueResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
      ]),
    ),
    SchemaName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the schema.' }),
      ]),
    ),
    RegistryName: Type.Optional(
      Type.Intersect([
        SchemaRegistryNameStringSchema,
        Type.Any({ description: 'The name of the registry that contains the schema.' }),
      ]),
    ),
  },
  { ref: 'UpdateSchemaResponse' },
)

export type UpdateSchemaResponse = Static<typeof UpdateSchemaResponseSchema>

export const UpdateSchemaInputSchema = Type.Object(
  {
    SchemaId: Type.Intersect([
      SchemaIdSchema,
      Type.Any({
        description:
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>',
      }),
    ]),
    SchemaVersionNumber: Type.Optional(
      Type.Intersect([
        SchemaVersionNumberSchema,
        Type.Any({
          description:
            'Version number required for check pointing. One of <code>VersionNumber</code> or <code>Compatibility</code> has to be provided.',
        }),
      ]),
    ),
    Compatibility: Type.Optional(
      Type.Intersect([
        CompatibilitySchema,
        Type.Any({ description: 'The new compatibility setting for the schema.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The new description for the schema.' }),
      ]),
    ),
  },
  { ref: 'UpdateSchemaInput' },
)

export type UpdateSchemaInput = Static<typeof UpdateSchemaInputSchema>

export const UpdateSourceControlFromJobResponseSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the Glue job.' })]),
    ),
  },
  { ref: 'UpdateSourceControlFromJobResponse' },
)

export type UpdateSourceControlFromJobResponse = Static<
  typeof UpdateSourceControlFromJobResponseSchema
>

export const UpdateSourceControlFromJobRequestSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the Glue job to be synchronized to or from the remote repository.',
        }),
      ]),
    ),
    Provider: Type.Optional(
      Type.Intersect([
        SourceControlProviderSchema,
        Type.Any({ description: 'The provider for the remote repository.' }),
      ]),
    ),
    RepositoryName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The name of the remote repository that contains the job artifacts.',
        }),
      ]),
    ),
    RepositoryOwner: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description: 'The owner of the remote repository that contains the job artifacts.',
        }),
      ]),
    ),
    BranchName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'An optional branch in the remote repository.' }),
      ]),
    ),
    Folder: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'An optional folder in the remote repository.' }),
      ]),
    ),
    CommitId: Type.Optional(
      Type.Intersect([
        CommitIdStringSchema,
        Type.Any({ description: 'A commit ID for a commit in the remote repository.' }),
      ]),
    ),
    AuthStrategy: Type.Optional(
      Type.Intersect([
        SourceControlAuthStrategySchema,
        Type.Any({
          description:
            'The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.',
        }),
      ]),
    ),
    AuthToken: Type.Optional(
      Type.Intersect([
        AuthTokenStringSchema,
        Type.Any({ description: 'The value of the authorization token.' }),
      ]),
    ),
  },
  { ref: 'UpdateSourceControlFromJobRequest' },
)

export type UpdateSourceControlFromJobRequest = Static<
  typeof UpdateSourceControlFromJobRequestSchema
>

export const UpdateTableResponseSchema = Type.Object({}, { ref: 'UpdateTableResponse' })

export type UpdateTableResponse = Static<typeof UpdateTableResponseSchema>

export const UpdateTableRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the catalog database in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
    ]),
    TableInput: Type.Intersect([
      TableInputSchema,
      Type.Any({
        description:
          'An updated <code>TableInput</code> object to define the metadata table in the catalog.',
      }),
    ]),
    SkipArchive: Type.Optional(
      Type.Intersect([
        BooleanNullableSchema,
        Type.Any({
          description:
            'By default, <code>UpdateTable</code> always creates an archived version of the table before updating it. However, if <code>skipArchive</code> is set to true, <code>UpdateTable</code> does not create the archived version.',
        }),
      ]),
    ),
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdStringSchema,
        Type.Any({ description: 'The transaction ID at which to update the table contents. ' }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        VersionStringSchema,
        Type.Any({ description: 'The version ID at which to update the table contents. ' }),
      ]),
    ),
  },
  { ref: 'UpdateTableRequest' },
)

export type UpdateTableRequest = Static<typeof UpdateTableRequestSchema>

export const UpdateTriggerResponseSchema = Type.Object(
  {
    Trigger: Type.Optional(
      Type.Intersect([
        TriggerSchema,
        Type.Any({ description: 'The resulting trigger definition.' }),
      ]),
    ),
  },
  { ref: 'UpdateTriggerResponse' },
)

export type UpdateTriggerResponse = Static<typeof UpdateTriggerResponseSchema>

export const TriggerUpdateSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of this trigger.' }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
        }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        ActionListSchema,
        Type.Any({ description: 'The actions initiated by this trigger.' }),
      ]),
    ),
    Predicate: Type.Optional(
      Type.Intersect([
        PredicateSchema,
        Type.Any({
          description: 'The predicate of this trigger, which defines when it will fire.',
        }),
      ]),
    ),
    EventBatchingCondition: Type.Optional(
      Type.Intersect([
        EventBatchingConditionSchema,
        Type.Any({
          description:
            'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
        }),
      ]),
    ),
  },
  {
    ref: 'TriggerUpdate',
    description:
      'A structure used to provide information used to update a trigger. This object updates the previous trigger definition by overwriting it completely.',
  },
)

export type TriggerUpdate = Static<typeof TriggerUpdateSchema>

export const UpdateTriggerRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the trigger to update.' }),
    ]),
    TriggerUpdate: Type.Intersect([
      TriggerUpdateSchema,
      Type.Any({ description: 'The new values with which to update the trigger.' }),
    ]),
  },
  { ref: 'UpdateTriggerRequest' },
)

export type UpdateTriggerRequest = Static<typeof UpdateTriggerRequestSchema>

export const UpdateUserDefinedFunctionResponseSchema = Type.Object(
  {},
  { ref: 'UpdateUserDefinedFunctionResponse' },
)

export type UpdateUserDefinedFunctionResponse = Static<
  typeof UpdateUserDefinedFunctionResponseSchema
>

export const UpdateUserDefinedFunctionRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the function to be updated is located. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the catalog database where the function to be updated is located.',
      }),
    ]),
    FunctionName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the function.' }),
    ]),
    FunctionInput: Type.Intersect([
      UserDefinedFunctionInputSchema,
      Type.Any({
        description:
          'A <code>FunctionInput</code> object that redefines the function in the Data Catalog.',
      }),
    ]),
  },
  { ref: 'UpdateUserDefinedFunctionRequest' },
)

export type UpdateUserDefinedFunctionRequest = Static<typeof UpdateUserDefinedFunctionRequestSchema>

export const UpdateWorkflowResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the workflow which was specified in input.' }),
      ]),
    ),
  },
  { ref: 'UpdateWorkflowResponse' },
)

export type UpdateWorkflowResponse = Static<typeof UpdateWorkflowResponseSchema>

export const UpdateWorkflowRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the workflow to be updated.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The description of the workflow.' }),
      ]),
    ),
    DefaultRunProperties: Type.Optional(
      Type.Intersect([
        WorkflowRunPropertiesSchema,
        Type.Any({
          description:
            'A collection of properties to be used as part of each execution of the workflow.',
        }),
      ]),
    ),
    MaxConcurrentRuns: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateWorkflowRequest' },
)

export type UpdateWorkflowRequest = Static<typeof UpdateWorkflowRequestSchema>

export const AdditionalOptionKeysSchema = Type.Literal('performanceTuning.caching', {
  ref: 'AdditionalOptionKeys',
})

export type AdditionalOptionKeys = Static<typeof AdditionalOptionKeysSchema>

export const ConnectionPropertyKeySchema = Type.Union(
  [
    Type.Literal('HOST'),
    Type.Literal('PORT'),
    Type.Literal('USERNAME'),
    Type.Literal('PASSWORD'),
    Type.Literal('ENCRYPTED_PASSWORD'),
    Type.Literal('JDBC_DRIVER_JAR_URI'),
    Type.Literal('JDBC_DRIVER_CLASS_NAME'),
    Type.Literal('JDBC_ENGINE'),
    Type.Literal('JDBC_ENGINE_VERSION'),
    Type.Literal('CONFIG_FILES'),
    Type.Literal('INSTANCE_ID'),
    Type.Literal('JDBC_CONNECTION_URL'),
    Type.Literal('JDBC_ENFORCE_SSL'),
    Type.Literal('CUSTOM_JDBC_CERT'),
    Type.Literal('SKIP_CUSTOM_JDBC_CERT_VALIDATION'),
    Type.Literal('CUSTOM_JDBC_CERT_STRING'),
    Type.Literal('CONNECTION_URL'),
    Type.Literal('KAFKA_BOOTSTRAP_SERVERS'),
    Type.Literal('KAFKA_SSL_ENABLED'),
    Type.Literal('KAFKA_CUSTOM_CERT'),
    Type.Literal('KAFKA_SKIP_CUSTOM_CERT_VALIDATION'),
    Type.Literal('KAFKA_CLIENT_KEYSTORE'),
    Type.Literal('KAFKA_CLIENT_KEYSTORE_PASSWORD'),
    Type.Literal('KAFKA_CLIENT_KEY_PASSWORD'),
    Type.Literal('ENCRYPTED_KAFKA_CLIENT_KEYSTORE_PASSWORD'),
    Type.Literal('ENCRYPTED_KAFKA_CLIENT_KEY_PASSWORD'),
    Type.Literal('SECRET_ID'),
    Type.Literal('CONNECTOR_URL'),
    Type.Literal('CONNECTOR_TYPE'),
    Type.Literal('CONNECTOR_CLASS_NAME'),
    Type.Literal('KAFKA_SASL_MECHANISM'),
    Type.Literal('KAFKA_SASL_SCRAM_USERNAME'),
    Type.Literal('KAFKA_SASL_SCRAM_PASSWORD'),
    Type.Literal('KAFKA_SASL_SCRAM_SECRETS_ARN'),
    Type.Literal('ENCRYPTED_KAFKA_SASL_SCRAM_PASSWORD'),
    Type.Literal('KAFKA_SASL_GSSAPI_KEYTAB'),
    Type.Literal('KAFKA_SASL_GSSAPI_KRB5_CONF'),
    Type.Literal('KAFKA_SASL_GSSAPI_SERVICE'),
    Type.Literal('KAFKA_SASL_GSSAPI_PRINCIPAL'),
  ],
  { ref: 'ConnectionPropertyKey' },
)

export type ConnectionPropertyKey = Static<typeof ConnectionPropertyKeySchema>

export const JDBCDataTypeSchema = Type.Union(
  [
    Type.Literal('ARRAY'),
    Type.Literal('BIGINT'),
    Type.Literal('BINARY'),
    Type.Literal('BIT'),
    Type.Literal('BLOB'),
    Type.Literal('BOOLEAN'),
    Type.Literal('CHAR'),
    Type.Literal('CLOB'),
    Type.Literal('DATALINK'),
    Type.Literal('DATE'),
    Type.Literal('DECIMAL'),
    Type.Literal('DISTINCT'),
    Type.Literal('DOUBLE'),
    Type.Literal('FLOAT'),
    Type.Literal('INTEGER'),
    Type.Literal('JAVA_OBJECT'),
    Type.Literal('LONGNVARCHAR'),
    Type.Literal('LONGVARBINARY'),
    Type.Literal('LONGVARCHAR'),
    Type.Literal('NCHAR'),
    Type.Literal('NCLOB'),
    Type.Literal('NULL'),
    Type.Literal('NUMERIC'),
    Type.Literal('NVARCHAR'),
    Type.Literal('OTHER'),
    Type.Literal('REAL'),
    Type.Literal('REF'),
    Type.Literal('REF_CURSOR'),
    Type.Literal('ROWID'),
    Type.Literal('SMALLINT'),
    Type.Literal('SQLXML'),
    Type.Literal('STRUCT'),
    Type.Literal('TIME'),
    Type.Literal('TIME_WITH_TIMEZONE'),
    Type.Literal('TIMESTAMP'),
    Type.Literal('TIMESTAMP_WITH_TIMEZONE'),
    Type.Literal('TINYINT'),
    Type.Literal('VARBINARY'),
    Type.Literal('VARCHAR'),
  ],
  { ref: 'JDBCDataType' },
)

export type JDBCDataType = Static<typeof JDBCDataTypeSchema>

export const KeyStringSchema = Type.String({ ref: 'KeyString', minLength: 1, maxLength: 255 })

export type KeyString = Static<typeof KeyStringSchema>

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

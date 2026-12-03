import { type, scope } from 'arktype'

export const ValueStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type ValueStringSchema = typeof ValueStringSchema.infer

export const ValueStringListSchema = type(ValueStringSchema).array()

export type ValueStringListSchema = typeof ValueStringListSchema.infer

export const NameStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type NameStringSchema = typeof NameStringSchema.infer

export const DescriptionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type DescriptionStringSchema = typeof DescriptionStringSchema.infer

export const ErrorDetailSchema = type({
  'ErrorCode?': type(NameStringSchema).and(
    type('unknown').describe('The code associated with this error.'),
  ),
  'ErrorMessage?': type(DescriptionStringSchema).and(
    type('unknown').describe('A message describing the error.'),
  ),
}).describe('Contains details about an error.')

export type ErrorDetailSchema = typeof ErrorDetailSchema.infer

export const PartitionErrorSchema = type({
  'PartitionValues?': type(ValueStringListSchema).and(
    type('unknown').describe('The values that define the partition.'),
  ),
  'ErrorDetail?': type(ErrorDetailSchema).and(
    type('unknown').describe('The details about the partition error.'),
  ),
}).describe('Contains information about a partition error.')

export type PartitionErrorSchema = typeof PartitionErrorSchema.infer

export const PartitionErrorsSchema = type(PartitionErrorSchema).array()

export type PartitionErrorsSchema = typeof PartitionErrorsSchema.infer

export const BatchCreatePartitionResponseSchema = type({
  'Errors?': type(PartitionErrorsSchema).and(
    type('unknown').describe(
      'The errors encountered when trying to create the requested partitions.',
    ),
  ),
})

export type BatchCreatePartitionResponseSchema = typeof BatchCreatePartitionResponseSchema.infer

export const CatalogIdStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type CatalogIdStringSchema = typeof CatalogIdStringSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const ColumnTypeStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'))

export type ColumnTypeStringSchema = typeof ColumnTypeStringSchema.infer

export const CommentStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type CommentStringSchema = typeof CommentStringSchema.infer

export const ParametersMapValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 512000 || ctx.mustBe('at most 512000 characters'),
)

export type ParametersMapValueSchema = typeof ParametersMapValueSchema.infer

export const ParametersMapSchema = type({ '[string]': ParametersMapValueSchema })

export type ParametersMapSchema = typeof ParametersMapSchema.infer

export const ColumnSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the <code>Column</code>.'),
  ),
  'Type?': type(ColumnTypeStringSchema).and(
    type('unknown').describe('The data type of the <code>Column</code>.'),
  ),
  'Comment?': type(CommentStringSchema).and(type('unknown').describe('A free-form text comment.')),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe('These key-value pairs define properties associated with the column.'),
  ),
}).describe('A column in a <code>Table</code>.')

export type ColumnSchema = typeof ColumnSchema.infer

export const ColumnListSchema = type(ColumnSchema).array()

export type ColumnListSchema = typeof ColumnListSchema.infer

export const LocationStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2056 || ctx.mustBe('at most 2056 characters'),
)

export type LocationStringSchema = typeof LocationStringSchema.infer

export const LocationStringListSchema = type(LocationStringSchema).array()

export type LocationStringListSchema = typeof LocationStringListSchema.infer

export const FormatStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type FormatStringSchema = typeof FormatStringSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const IntegerSchema = type('number.integer')

export type IntegerSchema = typeof IntegerSchema.infer

export const SerDeInfoSchema = type({
  'Name?': type(NameStringSchema).and(type('unknown').describe('Name of the SerDe.')),
  'SerializationLibrary?': type(NameStringSchema).and(
    type('unknown').describe(
      'Usually the class that implements the SerDe. An example is <code>org.apache.hadoop.hive.serde2.columnar.ColumnarSerDe</code>.',
    ),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe(
      'These key-value pairs define initialization parameters for the SerDe.',
    ),
  ),
}).describe(
  'Information about a serialization/deserialization program (SerDe) that serves as an extractor and loader.',
)

export type SerDeInfoSchema = typeof SerDeInfoSchema.infer

export const NameStringListSchema = type(NameStringSchema).array()

export type NameStringListSchema = typeof NameStringListSchema.infer

export const IntegerFlagSchema = type('number.integer >= 0 & number.integer <= 1')

export type IntegerFlagSchema = typeof IntegerFlagSchema.infer

export const OrderSchema = type({
  Column: type(NameStringSchema).and(type('unknown').describe('The name of the column.')),
  SortOrder: type(IntegerFlagSchema).and(
    type('unknown').describe(
      'Indicates that the column is sorted in ascending order (<code>== 1</code>), or in descending order (<code>==0</code>).',
    ),
  ),
}).describe('Specifies the sort order of a sorted column.')

export type OrderSchema = typeof OrderSchema.infer

export const OrderListSchema = type(OrderSchema).array()

export type OrderListSchema = typeof OrderListSchema.infer

export const ColumnValuesStringSchema = type('string')

export type ColumnValuesStringSchema = typeof ColumnValuesStringSchema.infer

export const ColumnValueStringListSchema = type(ColumnValuesStringSchema).array()

export type ColumnValueStringListSchema = typeof ColumnValueStringListSchema.infer

export const LocationMapSchema = type({ '[string]': ColumnValuesStringSchema })

export type LocationMapSchema = typeof LocationMapSchema.infer

export const SkewedInfoSchema = type({
  'SkewedColumnNames?': type(NameStringListSchema).and(
    type('unknown').describe('A list of names of columns that contain skewed values.'),
  ),
  'SkewedColumnValues?': type(ColumnValueStringListSchema).and(
    type('unknown').describe(
      'A list of values that appear so frequently as to be considered skewed.',
    ),
  ),
  'SkewedColumnValueLocationMaps?': type(LocationMapSchema).and(
    type('unknown').describe('A mapping of skewed values to the columns that contain them.'),
  ),
}).describe(
  'Specifies skewed values in a table. Skewed values are those that occur with very high frequency.',
)

export type SkewedInfoSchema = typeof SkewedInfoSchema.infer

export const GlueResourceArnSchema = type('string')
  .and(/arn:(aws|aws-us-gov|aws-cn):glue:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))

export type GlueResourceArnSchema = typeof GlueResourceArnSchema.infer

export const SchemaRegistryNameStringSchema = type('string')
  .and(/[a-zA-Z0-9-_$#.]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SchemaRegistryNameStringSchema = typeof SchemaRegistryNameStringSchema.infer

export const SchemaIdSchema = type({
  'SchemaArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.',
    ),
  ),
  'SchemaName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe(
      'The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.',
    ),
  ),
  'RegistryName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the schema registry that contains the schema.'),
  ),
}).describe('The unique ID of the schema in the Glue schema registry.')

export type SchemaIdSchema = typeof SchemaIdSchema.infer

export const SchemaVersionIdStringSchema = type('string')
  .and(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type SchemaVersionIdStringSchema = typeof SchemaVersionIdStringSchema.infer

export const VersionLongNumberSchema = type('number.integer >= 1 & number.integer <= 100000')

export type VersionLongNumberSchema = typeof VersionLongNumberSchema.infer

export const SchemaReferenceSchema = type({
  'SchemaId?': type(SchemaIdSchema).and(
    type('unknown').describe(
      'A structure that contains schema identity fields. Either this or the <code>SchemaVersionId</code> has to be provided.',
    ),
  ),
  'SchemaVersionId?': type(SchemaVersionIdStringSchema).and(
    type('unknown').describe(
      'The unique ID assigned to a version of the schema. Either this or the <code>SchemaId</code> has to be provided.',
    ),
  ),
  'SchemaVersionNumber?': type(VersionLongNumberSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
}).describe('An object that references a schema stored in the Glue Schema Registry.')

export type SchemaReferenceSchema = typeof SchemaReferenceSchema.infer

export const StorageDescriptorSchema = type({
  'Columns?': type(ColumnListSchema).and(
    type('unknown').describe('A list of the <code>Columns</code> in the table.'),
  ),
  'Location?': type(LocationStringSchema).and(
    type('unknown').describe(
      'The physical location of the table. By default, this takes the form of the warehouse location, followed by the database location in the warehouse, followed by the table name.',
    ),
  ),
  'AdditionalLocations?': type(LocationStringListSchema).and(
    type('unknown').describe(
      'A list of locations that point to the path where a Delta table is located.',
    ),
  ),
  'InputFormat?': type(FormatStringSchema).and(
    type('unknown').describe(
      'The input format: <code>SequenceFileInputFormat</code> (binary), or <code>TextInputFormat</code>, or a custom format.',
    ),
  ),
  'OutputFormat?': type(FormatStringSchema).and(
    type('unknown').describe(
      'The output format: <code>SequenceFileOutputFormat</code> (binary), or <code>IgnoreKeyTextOutputFormat</code>, or a custom format.',
    ),
  ),
  'Compressed?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>True</code> if the data in the table is compressed, or <code>False</code> if not.',
    ),
  ),
  'NumberOfBuckets?': type(IntegerSchema).and(
    type('unknown').describe('Must be specified if the table contains any dimension columns.'),
  ),
  'SerdeInfo?': type(SerDeInfoSchema).and(
    type('unknown').describe('The serialization/deserialization (SerDe) information.'),
  ),
  'BucketColumns?': type(NameStringListSchema).and(
    type('unknown').describe(
      'A list of reducer grouping columns, clustering columns, and bucketing columns in the table.',
    ),
  ),
  'SortColumns?': type(OrderListSchema).and(
    type('unknown').describe('A list specifying the sort order of each bucket in the table.'),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe('The user-supplied properties in key-value form.'),
  ),
  'SkewedInfo?': type(SkewedInfoSchema).and(
    type('unknown').describe(
      'The information about values that appear frequently in a column (skewed values).',
    ),
  ),
  'StoredAsSubDirectories?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>True</code> if the table data is stored in subdirectories, or <code>False</code> if not.',
    ),
  ),
  'SchemaReference?': type(SchemaReferenceSchema).and(
    type('unknown').describe(
      '<p>An object that references a schema stored in the Glue Schema Registry.</p> <p>When creating a table, you can pass an empty list of columns for the schema, and instead use a schema reference.</p>',
    ),
  ),
}).describe('Describes the physical storage of table data.')

export type StorageDescriptorSchema = typeof StorageDescriptorSchema.infer

export const PartitionInputSchema = type({
  'Values?': type(ValueStringListSchema).and(
    type('unknown').describe(
      '<p>The values of the partition. Although this parameter is not required by the SDK, you must specify this parameter for a valid input.</p> <p>The values for the keys for the new partition must be passed as an array of String objects that must be ordered in the same order as the partition keys appearing in the Amazon S3 prefix. Otherwise Glue will add the values to the wrong keys.</p>',
    ),
  ),
  'LastAccessTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time at which the partition was accessed.'),
  ),
  'StorageDescriptor?': type(StorageDescriptorSchema).and(
    type('unknown').describe(
      'Provides information about the physical location where the partition is stored.',
    ),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe('These key-value pairs define partition parameters.'),
  ),
  'LastAnalyzedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The last time at which column statistics were computed for this partition.',
    ),
  ),
}).describe('The structure used to create and update a partition.')

export type PartitionInputSchema = typeof PartitionInputSchema.infer

export const PartitionInputListSchema = type(type(PartitionInputSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type PartitionInputListSchema = typeof PartitionInputListSchema.infer

export const BatchCreatePartitionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the catalog in which the partition is to be created. Currently, this should be the Amazon Web Services account ID.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the metadata database in which the partition is to be created.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the metadata table in which the partition is to be created.',
    ),
  ),
  PartitionInputList: type(PartitionInputListSchema).and(
    type('unknown').describe(
      'A list of <code>PartitionInput</code> structures that define the partitions to be created.',
    ),
  ),
})

export type BatchCreatePartitionRequestSchema = typeof BatchCreatePartitionRequestSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputExceptionSchema = typeof InvalidInputExceptionSchema.infer

export const AlreadyExistsExceptionSchema = type('unknown')

export type AlreadyExistsExceptionSchema = typeof AlreadyExistsExceptionSchema.infer

export const ResourceNumberLimitExceededExceptionSchema = type('unknown')

export type ResourceNumberLimitExceededExceptionSchema =
  typeof ResourceNumberLimitExceededExceptionSchema.infer

export const InternalServiceExceptionSchema = type('unknown')

export type InternalServiceExceptionSchema = typeof InternalServiceExceptionSchema.infer

export const EntityNotFoundExceptionSchema = type('unknown')

export type EntityNotFoundExceptionSchema = typeof EntityNotFoundExceptionSchema.infer

export const OperationTimeoutExceptionSchema = type('unknown')

export type OperationTimeoutExceptionSchema = typeof OperationTimeoutExceptionSchema.infer

export const GlueEncryptionExceptionSchema = type('unknown')

export type GlueEncryptionExceptionSchema = typeof GlueEncryptionExceptionSchema.infer

export const ErrorByNameSchema = type({ '[string]': ErrorDetailSchema })

export type ErrorByNameSchema = typeof ErrorByNameSchema.infer

export const BatchDeleteConnectionResponseSchema = type({
  'Succeeded?': type(NameStringListSchema).and(
    type('unknown').describe(
      'A list of names of the connection definitions that were successfully deleted.',
    ),
  ),
  'Errors?': type(ErrorByNameSchema).and(
    type('unknown').describe(
      'A map of the names of connections that were not successfully deleted to error details.',
    ),
  ),
})

export type BatchDeleteConnectionResponseSchema = typeof BatchDeleteConnectionResponseSchema.infer

export const DeleteConnectionNameListSchema = type(type(NameStringSchema).array()).and(
  type('0 <= unknown[] <= 25'),
)

export type DeleteConnectionNameListSchema = typeof DeleteConnectionNameListSchema.infer

export const BatchDeleteConnectionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  ConnectionNameList: type(DeleteConnectionNameListSchema).and(
    type('unknown').describe('A list of names of the connections to delete.'),
  ),
})

export type BatchDeleteConnectionRequestSchema = typeof BatchDeleteConnectionRequestSchema.infer

export const BatchDeletePartitionResponseSchema = type({
  'Errors?': type(PartitionErrorsSchema).and(
    type('unknown').describe(
      'The errors encountered when trying to delete the requested partitions.',
    ),
  ),
})

export type BatchDeletePartitionResponseSchema = typeof BatchDeletePartitionResponseSchema.infer

export const PartitionValueListSchema = type({
  Values: type(ValueStringListSchema).and(type('unknown').describe('The list of values.')),
}).describe('Contains a list of values defining partitions.')

export type PartitionValueListSchema = typeof PartitionValueListSchema.infer

export const BatchDeletePartitionValueListSchema = type(type(PartitionValueListSchema).array()).and(
  type('0 <= unknown[] <= 25'),
)

export type BatchDeletePartitionValueListSchema = typeof BatchDeletePartitionValueListSchema.infer

export const BatchDeletePartitionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partition to be deleted resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the catalog database in which the table in question resides.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe('The name of the table that contains the partitions to be deleted.'),
  ),
  PartitionsToDelete: type(BatchDeletePartitionValueListSchema).and(
    type('unknown').describe(
      'A list of <code>PartitionInput</code> structures that define the partitions to be deleted.',
    ),
  ),
})

export type BatchDeletePartitionRequestSchema = typeof BatchDeletePartitionRequestSchema.infer

export const TableErrorSchema = type({
  'TableName?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the table. For Hive compatibility, this must be entirely lowercase.',
    ),
  ),
  'ErrorDetail?': type(ErrorDetailSchema).and(
    type('unknown').describe('The details about the error.'),
  ),
}).describe('An error record for table operations.')

export type TableErrorSchema = typeof TableErrorSchema.infer

export const TableErrorsSchema = type(TableErrorSchema).array()

export type TableErrorsSchema = typeof TableErrorsSchema.infer

export const BatchDeleteTableResponseSchema = type({
  'Errors?': type(TableErrorsSchema).and(
    type('unknown').describe(
      'A list of errors encountered in attempting to delete the specified tables.',
    ),
  ),
})

export type BatchDeleteTableResponseSchema = typeof BatchDeleteTableResponseSchema.infer

export const BatchDeleteTableNameListSchema = type(type(NameStringSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type BatchDeleteTableNameListSchema = typeof BatchDeleteTableNameListSchema.infer

export const TransactionIdStringSchema = type('string')
  .and(/[\p{L}\p{N}\p{P}]*/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type TransactionIdStringSchema = typeof TransactionIdStringSchema.infer

export const BatchDeleteTableRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the catalog database in which the tables to delete reside. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  TablesToDelete: type(BatchDeleteTableNameListSchema).and(
    type('unknown').describe('A list of the table to delete.'),
  ),
  'TransactionId?': type(TransactionIdStringSchema).and(
    type('unknown').describe('The transaction ID at which to delete the table contents.'),
  ),
})

export type BatchDeleteTableRequestSchema = typeof BatchDeleteTableRequestSchema.infer

export const ResourceNotReadyExceptionSchema = type('unknown')

export type ResourceNotReadyExceptionSchema = typeof ResourceNotReadyExceptionSchema.infer

export const VersionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type VersionStringSchema = typeof VersionStringSchema.infer

export const TableVersionErrorSchema = type({
  'TableName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the table in question.'),
  ),
  'VersionId?': type(VersionStringSchema).and(
    type('unknown').describe(
      'The ID value of the version in question. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1.',
    ),
  ),
  'ErrorDetail?': type(ErrorDetailSchema).and(
    type('unknown').describe('The details about the error.'),
  ),
}).describe('An error record for table-version operations.')

export type TableVersionErrorSchema = typeof TableVersionErrorSchema.infer

export const TableVersionErrorsSchema = type(TableVersionErrorSchema).array()

export type TableVersionErrorsSchema = typeof TableVersionErrorsSchema.infer

export const BatchDeleteTableVersionResponseSchema = type({
  'Errors?': type(TableVersionErrorsSchema).and(
    type('unknown').describe(
      'A list of errors encountered while trying to delete the specified table versions.',
    ),
  ),
})

export type BatchDeleteTableVersionResponseSchema =
  typeof BatchDeleteTableVersionResponseSchema.infer

export const BatchDeleteTableVersionListSchema = type(type(VersionStringSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type BatchDeleteTableVersionListSchema = typeof BatchDeleteTableVersionListSchema.infer

export const BatchDeleteTableVersionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the table. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  VersionIds: type(BatchDeleteTableVersionListSchema).and(
    type('unknown').describe(
      'A list of the IDs of versions to be deleted. A <code>VersionId</code> is a string representation of an integer. Each version is incremented by 1.',
    ),
  ),
})

export type BatchDeleteTableVersionRequestSchema = typeof BatchDeleteTableVersionRequestSchema.infer

export const OrchestrationNameStringSchema = type('string')
  .and(/[\.\-_A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type OrchestrationNameStringSchema = typeof OrchestrationNameStringSchema.infer

export const Generic512CharStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type Generic512CharStringSchema = typeof Generic512CharStringSchema.infer

export const TimestampValueSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampValueSchema = typeof TimestampValueSchema.infer

export const BlueprintParameterSpecSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'))

export type BlueprintParameterSpecSchema = typeof BlueprintParameterSpecSchema.infer

export const GenericStringSchema = type('string')

export type GenericStringSchema = typeof GenericStringSchema.infer

export const BlueprintStatusSchema = type("'CREATING' | 'ACTIVE' | 'UPDATING' | 'FAILED'")

export type BlueprintStatusSchema = typeof BlueprintStatusSchema.infer

export const ErrorStringSchema = type('string')

export type ErrorStringSchema = typeof ErrorStringSchema.infer

export const LastActiveDefinitionSchema = type({
  'Description?': type(Generic512CharStringSchema).and(
    type('unknown').describe('The description of the blueprint.'),
  ),
  'LastModifiedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The date and time the blueprint was last modified.'),
  ),
  'ParameterSpec?': type(BlueprintParameterSpecSchema).and(
    type('unknown').describe('A JSON string specifying the parameters for the blueprint.'),
  ),
  'BlueprintLocation?': type(GenericStringSchema).and(
    type('unknown').describe(
      'Specifies a path in Amazon S3 where the blueprint is published by the Glue developer.',
    ),
  ),
  'BlueprintServiceLocation?': type(GenericStringSchema).and(
    type('unknown').describe(
      'Specifies a path in Amazon S3 where the blueprint is copied when you create or update the blueprint.',
    ),
  ),
}).describe(
  'When there are multiple versions of a blueprint and the latest version has some errors, this attribute indicates the last successful blueprint definition that is available with the service.',
)

export type LastActiveDefinitionSchema = typeof LastActiveDefinitionSchema.infer

export const BlueprintSchema = type({
  'Name?': type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The name of the blueprint.'),
  ),
  'Description?': type(Generic512CharStringSchema).and(
    type('unknown').describe('The description of the blueprint.'),
  ),
  'CreatedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The date and time the blueprint was registered.'),
  ),
  'LastModifiedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The date and time the blueprint was last modified.'),
  ),
  'ParameterSpec?': type(BlueprintParameterSpecSchema).and(
    type('unknown').describe(
      'A JSON string that indicates the list of parameter specifications for the blueprint.',
    ),
  ),
  'BlueprintLocation?': type(GenericStringSchema).and(
    type('unknown').describe('Specifies the path in Amazon S3 where the blueprint is published.'),
  ),
  'BlueprintServiceLocation?': type(GenericStringSchema).and(
    type('unknown').describe(
      'Specifies a path in Amazon S3 where the blueprint is copied when you call <code>CreateBlueprint/UpdateBlueprint</code> to register the blueprint in Glue.',
    ),
  ),
  'Status?': type(BlueprintStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the blueprint registration.</p> <ul> <li> <p>Creating — The blueprint registration is in progress.</p> </li> <li> <p>Active — The blueprint has been successfully registered.</p> </li> <li> <p>Updating — An update to the blueprint registration is in progress.</p> </li> <li> <p>Failed — The blueprint registration failed.</p> </li> </ul>',
    ),
  ),
  'ErrorMessage?': type(ErrorStringSchema).and(type('unknown').describe('An error message.')),
  'LastActiveDefinition?': type(LastActiveDefinitionSchema).and(
    type('unknown').describe(
      'When there are multiple versions of a blueprint and the latest version has some errors, this attribute indicates the last successful blueprint definition that is available with the service.',
    ),
  ),
}).describe('The details of a blueprint.')

export type BlueprintSchema = typeof BlueprintSchema.infer

export const BlueprintsSchema = type(BlueprintSchema).array()

export type BlueprintsSchema = typeof BlueprintsSchema.infer

export const BlueprintNamesSchema = type(OrchestrationNameStringSchema).array()

export type BlueprintNamesSchema = typeof BlueprintNamesSchema.infer

export const BatchGetBlueprintsResponseSchema = type({
  'Blueprints?': type(BlueprintsSchema).and(
    type('unknown').describe('Returns a list of blueprint as a <code>Blueprints</code> object.'),
  ),
  'MissingBlueprints?': type(BlueprintNamesSchema).and(
    type('unknown').describe('Returns a list of <code>BlueprintNames</code> that were not found.'),
  ),
})

export type BatchGetBlueprintsResponseSchema = typeof BatchGetBlueprintsResponseSchema.infer

export const BatchGetBlueprintNamesSchema = type(type(OrchestrationNameStringSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type BatchGetBlueprintNamesSchema = typeof BatchGetBlueprintNamesSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBooleanSchema = typeof NullableBooleanSchema.infer

export const BatchGetBlueprintsRequestSchema = type({
  Names: type(BatchGetBlueprintNamesSchema).and(
    type('unknown').describe('A list of blueprint names.'),
  ),
  'IncludeBlueprint?': type(NullableBooleanSchema).and(
    type('unknown').describe('Specifies whether or not to include the blueprint in the response.'),
  ),
  'IncludeParameterSpec?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Specifies whether or not to include the parameters, as a JSON string, for the blueprint in the response.',
    ),
  ),
})

export type BatchGetBlueprintsRequestSchema = typeof BatchGetBlueprintsRequestSchema.infer

export const RoleSchema = type('string')

export type RoleSchema = typeof RoleSchema.infer

export const PathSchema = type('string')

export type PathSchema = typeof PathSchema.infer

export const PathListSchema = type(PathSchema).array()

export type PathListSchema = typeof PathListSchema.infer

export const ConnectionNameSchema = type('string')

export type ConnectionNameSchema = typeof ConnectionNameSchema.infer

export const NullableIntegerSchema = type('number.integer')

export type NullableIntegerSchema = typeof NullableIntegerSchema.infer

export const EventQueueArnSchema = type('string')

export type EventQueueArnSchema = typeof EventQueueArnSchema.infer

export const S3TargetSchema = type({
  'Path?': type(PathSchema).and(type('unknown').describe('The path to the Amazon S3 target.')),
  'Exclusions?': type(PathListSchema).and(
    type('unknown').describe(
      'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
    ),
  ),
  'ConnectionName?': type(ConnectionNameSchema).and(
    type('unknown').describe(
      'The name of a connection which allows a job or crawler to access data in Amazon S3 within an Amazon Virtual Private Cloud environment (Amazon VPC).',
    ),
  ),
  'SampleSize?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'Sets the number of files in each leaf folder to be crawled when crawling sample files in a dataset. If not set, all the files are crawled. A valid value is an integer between 1 and 249.',
    ),
  ),
  'EventQueueArn?': type(EventQueueArnSchema).and(
    type('unknown').describe(
      'A valid Amazon SQS ARN. For example, <code>arn:aws:sqs:region:account:sqs</code>.',
    ),
  ),
  'DlqEventQueueArn?': type(EventQueueArnSchema).and(
    type('unknown').describe(
      'A valid Amazon dead-letter SQS ARN. For example, <code>arn:aws:sqs:region:account:deadLetterQueue</code>.',
    ),
  ),
}).describe('Specifies a data store in Amazon Simple Storage Service (Amazon S3).')

export type S3TargetSchema = typeof S3TargetSchema.infer

export const S3TargetListSchema = type(S3TargetSchema).array()

export type S3TargetListSchema = typeof S3TargetListSchema.infer

export const JdbcMetadataEntrySchema = type("'COMMENTS' | 'RAWTYPES'")

export type JdbcMetadataEntrySchema = typeof JdbcMetadataEntrySchema.infer

export const EnableAdditionalMetadataSchema = type(JdbcMetadataEntrySchema).array()

export type EnableAdditionalMetadataSchema = typeof EnableAdditionalMetadataSchema.infer

export const JdbcTargetSchema = type({
  'ConnectionName?': type(ConnectionNameSchema).and(
    type('unknown').describe('The name of the connection to use to connect to the JDBC target.'),
  ),
  'Path?': type(PathSchema).and(type('unknown').describe('The path of the JDBC target.')),
  'Exclusions?': type(PathListSchema).and(
    type('unknown').describe(
      'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
    ),
  ),
  'EnableAdditionalMetadata?': type(EnableAdditionalMetadataSchema).and(
    type('unknown').describe(
      '<p>Specify a value of <code>RAWTYPES</code> or <code>COMMENTS</code> to enable additional metadata in table responses. <code>RAWTYPES</code> provides the native-level datatype. <code>COMMENTS</code> provides comments associated with a column or table in the database.</p> <p>If you do not need additional metadata, keep the field empty.</p>',
    ),
  ),
}).describe('Specifies a JDBC data store to crawl.')

export type JdbcTargetSchema = typeof JdbcTargetSchema.infer

export const JdbcTargetListSchema = type(JdbcTargetSchema).array()

export type JdbcTargetListSchema = typeof JdbcTargetListSchema.infer

export const MongoDBTargetSchema = type({
  'ConnectionName?': type(ConnectionNameSchema).and(
    type('unknown').describe(
      'The name of the connection to use to connect to the Amazon DocumentDB or MongoDB target.',
    ),
  ),
  'Path?': type(PathSchema).and(
    type('unknown').describe(
      'The path of the Amazon DocumentDB or MongoDB target (database/collection).',
    ),
  ),
  'ScanAll?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to scan all the records, or to sample rows from the table. Scanning all the records can take a long time when the table is not a high throughput table.</p> <p>A value of <code>true</code> means to scan all records, while a value of <code>false</code> means to sample the records. If no value is specified, the value defaults to <code>true</code>.</p>',
    ),
  ),
}).describe('Specifies an Amazon DocumentDB or MongoDB data store to crawl.')

export type MongoDBTargetSchema = typeof MongoDBTargetSchema.infer

export const MongoDBTargetListSchema = type(MongoDBTargetSchema).array()

export type MongoDBTargetListSchema = typeof MongoDBTargetListSchema.infer

export const NullableDoubleSchema = type('number')

export type NullableDoubleSchema = typeof NullableDoubleSchema.infer

export const DynamoDBTargetSchema = type({
  'Path?': type(PathSchema).and(
    type('unknown').describe('The name of the DynamoDB table to crawl.'),
  ),
  'scanAll?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to scan all the records, or to sample rows from the table. Scanning all the records can take a long time when the table is not a high throughput table.</p> <p>A value of <code>true</code> means to scan all records, while a value of <code>false</code> means to sample the records. If no value is specified, the value defaults to <code>true</code>.</p>',
    ),
  ),
  'scanRate?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>The percentage of the configured read capacity units to use by the Glue crawler. Read capacity units is a term defined by DynamoDB, and is a numeric value that acts as rate limiter for the number of reads that can be performed on that table per second.</p> <p>The valid values are null or a value between 0.1 to 1.5. A null value is used when user does not provide a value, and defaults to 0.5 of the configured Read Capacity Unit (for provisioned tables), or 0.25 of the max configured Read Capacity Unit (for tables using on-demand mode).</p>',
    ),
  ),
}).describe('Specifies an Amazon DynamoDB table to crawl.')

export type DynamoDBTargetSchema = typeof DynamoDBTargetSchema.infer

export const DynamoDBTargetListSchema = type(DynamoDBTargetSchema).array()

export type DynamoDBTargetListSchema = typeof DynamoDBTargetListSchema.infer

export const CatalogTablesListSchema = type(type(NameStringSchema).array()).and(
  type('unknown[] >= 1'),
)

export type CatalogTablesListSchema = typeof CatalogTablesListSchema.infer

export const CatalogTargetSchema = type({
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the database to be synchronized.'),
  ),
  Tables: type(CatalogTablesListSchema).and(
    type('unknown').describe('A list of the tables to be synchronized.'),
  ),
  'ConnectionName?': type(ConnectionNameSchema).and(
    type('unknown').describe(
      'The name of the connection for an Amazon S3-backed Data Catalog table to be a target of the crawl when using a <code>Catalog</code> connection type paired with a <code>NETWORK</code> Connection type.',
    ),
  ),
  'EventQueueArn?': type(EventQueueArnSchema).and(
    type('unknown').describe(
      'A valid Amazon SQS ARN. For example, <code>arn:aws:sqs:region:account:sqs</code>.',
    ),
  ),
  'DlqEventQueueArn?': type(EventQueueArnSchema).and(
    type('unknown').describe(
      'A valid Amazon dead-letter SQS ARN. For example, <code>arn:aws:sqs:region:account:deadLetterQueue</code>.',
    ),
  ),
}).describe('Specifies an Glue Data Catalog target.')

export type CatalogTargetSchema = typeof CatalogTargetSchema.infer

export const CatalogTargetListSchema = type(CatalogTargetSchema).array()

export type CatalogTargetListSchema = typeof CatalogTargetListSchema.infer

export const DeltaTargetSchema = type({
  'DeltaTables?': type(PathListSchema).and(
    type('unknown').describe('A list of the Amazon S3 paths to the Delta tables.'),
  ),
  'ConnectionName?': type(ConnectionNameSchema).and(
    type('unknown').describe(
      'The name of the connection to use to connect to the Delta table target.',
    ),
  ),
  'WriteManifest?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to write the manifest files to the Delta table path.',
    ),
  ),
  'CreateNativeDeltaTable?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the crawler will create native tables, to allow integration with query engines that support querying of the Delta transaction log directly.',
    ),
  ),
}).describe('Specifies a Delta data store to crawl one or more Delta tables.')

export type DeltaTargetSchema = typeof DeltaTargetSchema.infer

export const DeltaTargetListSchema = type(DeltaTargetSchema).array()

export type DeltaTargetListSchema = typeof DeltaTargetListSchema.infer

export const IcebergTargetSchema = type({
  'Paths?': type(PathListSchema).and(
    type('unknown').describe(
      'One or more Amazon S3 paths that contains Iceberg metadata folders as <code>s3://bucket/prefix</code>.',
    ),
  ),
  'ConnectionName?': type(ConnectionNameSchema).and(
    type('unknown').describe('The name of the connection to use to connect to the Iceberg target.'),
  ),
  'Exclusions?': type(PathListSchema).and(
    type('unknown').describe(
      'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
    ),
  ),
  'MaximumTraversalDepth?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The maximum depth of Amazon S3 paths that the crawler can traverse to discover the Iceberg metadata folder in your Amazon S3 path. Used to limit the crawler run time.',
    ),
  ),
}).describe('Specifies an Apache Iceberg data source where Iceberg tables are stored in Amazon S3.')

export type IcebergTargetSchema = typeof IcebergTargetSchema.infer

export const IcebergTargetListSchema = type(IcebergTargetSchema).array()

export type IcebergTargetListSchema = typeof IcebergTargetListSchema.infer

export const HudiTargetSchema = type({
  'Paths?': type(PathListSchema).and(
    type('unknown').describe(
      '<p>An array of Amazon S3 location strings for Hudi, each indicating the root folder with which the metadata files for a Hudi table resides. The Hudi folder may be located in a child folder of the root folder.</p> <p>The crawler will scan all folders underneath a path for a Hudi folder.</p>',
    ),
  ),
  'ConnectionName?': type(ConnectionNameSchema).and(
    type('unknown').describe(
      'The name of the connection to use to connect to the Hudi target. If your Hudi files are stored in buckets that require VPC authorization, you can set their connection properties here.',
    ),
  ),
  'Exclusions?': type(PathListSchema).and(
    type('unknown').describe(
      'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
    ),
  ),
  'MaximumTraversalDepth?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The maximum depth of Amazon S3 paths that the crawler can traverse to discover the Hudi metadata folder in your Amazon S3 path. Used to limit the crawler run time.',
    ),
  ),
}).describe('Specifies an Apache Hudi data source.')

export type HudiTargetSchema = typeof HudiTargetSchema.infer

export const HudiTargetListSchema = type(HudiTargetSchema).array()

export type HudiTargetListSchema = typeof HudiTargetListSchema.infer

export const CrawlerTargetsSchema = type({
  'S3Targets?': type(S3TargetListSchema).and(
    type('unknown').describe('Specifies Amazon Simple Storage Service (Amazon S3) targets.'),
  ),
  'JdbcTargets?': type(JdbcTargetListSchema).and(
    type('unknown').describe('Specifies JDBC targets.'),
  ),
  'MongoDBTargets?': type(MongoDBTargetListSchema).and(
    type('unknown').describe('Specifies Amazon DocumentDB or MongoDB targets.'),
  ),
  'DynamoDBTargets?': type(DynamoDBTargetListSchema).and(
    type('unknown').describe('Specifies Amazon DynamoDB targets.'),
  ),
  'CatalogTargets?': type(CatalogTargetListSchema).and(
    type('unknown').describe('Specifies Glue Data Catalog targets.'),
  ),
  'DeltaTargets?': type(DeltaTargetListSchema).and(
    type('unknown').describe('Specifies Delta data store targets.'),
  ),
  'IcebergTargets?': type(IcebergTargetListSchema).and(
    type('unknown').describe('Specifies Apache Iceberg data store targets.'),
  ),
  'HudiTargets?': type(HudiTargetListSchema).and(
    type('unknown').describe('Specifies Apache Hudi data store targets.'),
  ),
}).describe('Specifies data stores to crawl.')

export type CrawlerTargetsSchema = typeof CrawlerTargetsSchema.infer

export const DatabaseNameSchema = type('string')

export type DatabaseNameSchema = typeof DatabaseNameSchema.infer

export const ClassifierNameListSchema = type(NameStringSchema).array()

export type ClassifierNameListSchema = typeof ClassifierNameListSchema.infer

export const RecrawlBehaviorSchema = type(
  "'CRAWL_EVERYTHING' | 'CRAWL_NEW_FOLDERS_ONLY' | 'CRAWL_EVENT_MODE'",
)

export type RecrawlBehaviorSchema = typeof RecrawlBehaviorSchema.infer

export const RecrawlPolicySchema = type({
  'RecrawlBehavior?': type(RecrawlBehaviorSchema).and(
    type('unknown').describe(
      '<p>Specifies whether to crawl the entire dataset again or to crawl only folders that were added since the last crawler run.</p> <p>A value of <code>CRAWL_EVERYTHING</code> specifies crawling the entire dataset again.</p> <p>A value of <code>CRAWL_NEW_FOLDERS_ONLY</code> specifies crawling only folders that were added since the last crawler run.</p> <p>A value of <code>CRAWL_EVENT_MODE</code> specifies crawling only the changes identified by Amazon S3 events.</p>',
    ),
  ),
}).describe(
  'When crawling an Amazon S3 data source after the first crawl is complete, specifies whether to crawl the entire dataset again or to crawl only folders that were added since the last crawler run. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/incremental-crawls.html">Incremental Crawls in Glue</a> in the developer guide.',
)

export type RecrawlPolicySchema = typeof RecrawlPolicySchema.infer

export const UpdateBehaviorSchema = type("'LOG' | 'UPDATE_IN_DATABASE'")

export type UpdateBehaviorSchema = typeof UpdateBehaviorSchema.infer

export const DeleteBehaviorSchema = type("'LOG' | 'DELETE_FROM_DATABASE' | 'DEPRECATE_IN_DATABASE'")

export type DeleteBehaviorSchema = typeof DeleteBehaviorSchema.infer

export const SchemaChangePolicySchema = type({
  'UpdateBehavior?': type(UpdateBehaviorSchema).and(
    type('unknown').describe('The update behavior when the crawler finds a changed schema.'),
  ),
  'DeleteBehavior?': type(DeleteBehaviorSchema).and(
    type('unknown').describe('The deletion behavior when the crawler finds a deleted object.'),
  ),
}).describe('A policy that specifies update and deletion behaviors for the crawler.')

export type SchemaChangePolicySchema = typeof SchemaChangePolicySchema.infer

export const CrawlerLineageSettingsSchema = type("'ENABLE' | 'DISABLE'")

export type CrawlerLineageSettingsSchema = typeof CrawlerLineageSettingsSchema.infer

export const LineageConfigurationSchema = type({
  'CrawlerLineageSettings?': type(CrawlerLineageSettingsSchema).and(
    type('unknown').describe(
      '<p>Specifies whether data lineage is enabled for the crawler. Valid values are:</p> <ul> <li> <p>ENABLE: enables data lineage for the crawler</p> </li> <li> <p>DISABLE: disables data lineage for the crawler</p> </li> </ul>',
    ),
  ),
}).describe('Specifies data lineage configuration settings for the crawler.')

export type LineageConfigurationSchema = typeof LineageConfigurationSchema.infer

export const CrawlerStateSchema = type("'READY' | 'RUNNING' | 'STOPPING'")

export type CrawlerStateSchema = typeof CrawlerStateSchema.infer

export const TablePrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TablePrefixSchema = typeof TablePrefixSchema.infer

export const CronExpressionSchema = type('string')

export type CronExpressionSchema = typeof CronExpressionSchema.infer

export const ScheduleStateSchema = type("'SCHEDULED' | 'NOT_SCHEDULED' | 'TRANSITIONING'")

export type ScheduleStateSchema = typeof ScheduleStateSchema.infer

export const ScheduleSchema = type({
  'ScheduleExpression?': type(CronExpressionSchema).and(
    type('unknown').describe(
      'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
    ),
  ),
  'State?': type(ScheduleStateSchema).and(type('unknown').describe('The state of the schedule.')),
}).describe('A scheduling object using a <code>cron</code> statement to schedule an event.')

export type ScheduleSchema = typeof ScheduleSchema.infer

export const MillisecondsCountSchema = type('number.integer')

export type MillisecondsCountSchema = typeof MillisecondsCountSchema.infer

export const LastCrawlStatusSchema = type("'SUCCEEDED' | 'CANCELLED' | 'FAILED'")

export type LastCrawlStatusSchema = typeof LastCrawlStatusSchema.infer

export const LogGroupSchema = type('string')
  .and(/[\.\-_\/#A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogGroupSchema = typeof LogGroupSchema.infer

export const LogStreamSchema = type('string')
  .and(/[^:*]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogStreamSchema = typeof LogStreamSchema.infer

export const MessagePrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type MessagePrefixSchema = typeof MessagePrefixSchema.infer

export const LastCrawlInfoSchema = type({
  'Status?': type(LastCrawlStatusSchema).and(type('unknown').describe('Status of the last crawl.')),
  'ErrorMessage?': type(DescriptionStringSchema).and(
    type('unknown').describe('If an error occurred, the error information about the last crawl.'),
  ),
  'LogGroup?': type(LogGroupSchema).and(
    type('unknown').describe('The log group for the last crawl.'),
  ),
  'LogStream?': type(LogStreamSchema).and(
    type('unknown').describe('The log stream for the last crawl.'),
  ),
  'MessagePrefix?': type(MessagePrefixSchema).and(
    type('unknown').describe('The prefix for a message about this crawl.'),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the crawl started.'),
  ),
}).describe('Status and error information about the most recent crawl.')

export type LastCrawlInfoSchema = typeof LastCrawlInfoSchema.infer

export const VersionIdSchema = type('number.integer')

export type VersionIdSchema = typeof VersionIdSchema.infer

export const CrawlerConfigurationSchema = type('string')

export type CrawlerConfigurationSchema = typeof CrawlerConfigurationSchema.infer

export const CrawlerSecurityConfigurationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CrawlerSecurityConfigurationSchema = typeof CrawlerSecurityConfigurationSchema.infer

export const AccountIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))

export type AccountIdSchema = typeof AccountIdSchema.infer

export const LakeFormationConfigurationSchema = type({
  'UseLakeFormationCredentials?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to use Lake Formation credentials for the crawler instead of the IAM role credentials.',
    ),
  ),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'Required for cross account crawls. For same account crawls as the target data, this can be left as null.',
    ),
  ),
}).describe('Specifies Lake Formation configuration settings for the crawler.')

export type LakeFormationConfigurationSchema = typeof LakeFormationConfigurationSchema.infer

export const CrawlerSchema = type({
  'Name?': type(NameStringSchema).and(type('unknown').describe('The name of the crawler.')),
  'Role?': type(RoleSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of an IAM role that's used to access customer resources, such as Amazon Simple Storage Service (Amazon S3) data.",
    ),
  ),
  'Targets?': type(CrawlerTargetsSchema).and(
    type('unknown').describe('A collection of targets to crawl.'),
  ),
  'DatabaseName?': type(DatabaseNameSchema).and(
    type('unknown').describe("The name of the database in which the crawler's output is stored."),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the crawler.'),
  ),
  'Classifiers?': type(ClassifierNameListSchema).and(
    type('unknown').describe(
      'A list of UTF-8 strings that specify the custom classifiers that are associated with the crawler.',
    ),
  ),
  'RecrawlPolicy?': type(RecrawlPolicySchema).and(
    type('unknown').describe(
      'A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.',
    ),
  ),
  'SchemaChangePolicy?': type(SchemaChangePolicySchema).and(
    type('unknown').describe(
      'The policy that specifies update and delete behaviors for the crawler.',
    ),
  ),
  'LineageConfiguration?': type(LineageConfigurationSchema).and(
    type('unknown').describe(
      'A configuration that specifies whether data lineage is enabled for the crawler.',
    ),
  ),
  'State?': type(CrawlerStateSchema).and(
    type('unknown').describe(
      'Indicates whether the crawler is running, or whether a run is pending.',
    ),
  ),
  'TablePrefix?': type(TablePrefixSchema).and(
    type('unknown').describe('The prefix added to the names of tables that are created.'),
  ),
  'Schedule?': type(ScheduleSchema).and(
    type('unknown').describe('For scheduled crawlers, the schedule when the crawler runs.'),
  ),
  'CrawlElapsedTime?': type(MillisecondsCountSchema).and(
    type('unknown').describe(
      'If the crawler is running, contains the total time elapsed since the last crawl began.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the crawler was created.'),
  ),
  'LastUpdated?': type(TimestampSchema).and(
    type('unknown').describe('The time that the crawler was last updated.'),
  ),
  'LastCrawl?': type(LastCrawlInfoSchema).and(
    type('unknown').describe(
      'The status of the last crawl, and potentially error information if an error occurred.',
    ),
  ),
  'Version?': type(VersionIdSchema).and(type('unknown').describe('The version of the crawler.')),
  'Configuration?': type(CrawlerConfigurationSchema).and(
    type('unknown').describe(
      'Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler\'s behavior. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html">Setting crawler configuration options</a>.',
    ),
  ),
  'CrawlerSecurityConfiguration?': type(CrawlerSecurityConfigurationSchema).and(
    type('unknown').describe(
      'The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.',
    ),
  ),
  'LakeFormationConfiguration?': type(LakeFormationConfigurationSchema).and(
    type('unknown').describe(
      'Specifies whether the crawler should use Lake Formation credentials for the crawler instead of the IAM role credentials.',
    ),
  ),
}).describe(
  'Specifies a crawler program that examines a data source and uses classifiers to try to determine its schema. If successful, the crawler records metadata concerning the data source in the Glue Data Catalog.',
)

export type CrawlerSchema = typeof CrawlerSchema.infer

export const CrawlerListSchema = type(CrawlerSchema).array()

export type CrawlerListSchema = typeof CrawlerListSchema.infer

export const CrawlerNameListSchema = type(type(NameStringSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type CrawlerNameListSchema = typeof CrawlerNameListSchema.infer

export const BatchGetCrawlersResponseSchema = type({
  'Crawlers?': type(CrawlerListSchema).and(
    type('unknown').describe('A list of crawler definitions.'),
  ),
  'CrawlersNotFound?': type(CrawlerNameListSchema).and(
    type('unknown').describe('A list of names of crawlers that were not found.'),
  ),
})

export type BatchGetCrawlersResponseSchema = typeof BatchGetCrawlersResponseSchema.infer

export const BatchGetCrawlersRequestSchema = type({
  CrawlerNames: type(CrawlerNameListSchema).and(
    type('unknown').describe(
      'A list of crawler names, which might be the names returned from the <code>ListCrawlers</code> operation.',
    ),
  ),
})

export type BatchGetCrawlersRequestSchema = typeof BatchGetCrawlersRequestSchema.infer

export const ContextWordsSchema = type(type(NameStringSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type ContextWordsSchema = typeof ContextWordsSchema.infer

export const CustomEntityTypeSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'A name for the custom pattern that allows it to be retrieved or deleted later. This name must be unique per Amazon Web Services account.',
    ),
  ),
  RegexString: type(NameStringSchema).and(
    type('unknown').describe(
      'A regular expression string that is used for detecting sensitive data in a custom pattern.',
    ),
  ),
  'ContextWords?': type(ContextWordsSchema).and(
    type('unknown').describe(
      '<p>A list of context words. If none of these context words are found within the vicinity of the regular expression the data will not be detected as sensitive data.</p> <p>If no context words are passed only a regular expression is checked.</p>',
    ),
  ),
}).describe(
  'An object representing a custom pattern for detecting sensitive data across the columns and rows of your structured data.',
)

export type CustomEntityTypeSchema = typeof CustomEntityTypeSchema.infer

export const CustomEntityTypesSchema = type(CustomEntityTypeSchema).array()

export type CustomEntityTypesSchema = typeof CustomEntityTypesSchema.infer

export const CustomEntityTypeNamesSchema = type(type(NameStringSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type CustomEntityTypeNamesSchema = typeof CustomEntityTypeNamesSchema.infer

export const BatchGetCustomEntityTypesResponseSchema = type({
  'CustomEntityTypes?': type(CustomEntityTypesSchema).and(
    type('unknown').describe(
      'A list of <code>CustomEntityType</code> objects representing the custom patterns that have been created.',
    ),
  ),
  'CustomEntityTypesNotFound?': type(CustomEntityTypeNamesSchema).and(
    type('unknown').describe('A list of the names of custom patterns that were not found.'),
  ),
})

export type BatchGetCustomEntityTypesResponseSchema =
  typeof BatchGetCustomEntityTypesResponseSchema.infer

export const BatchGetCustomEntityTypesRequestSchema = type({
  Names: type(CustomEntityTypeNamesSchema).and(
    type('unknown').describe('A list of names of the custom patterns that you want to retrieve.'),
  ),
})

export type BatchGetCustomEntityTypesRequestSchema =
  typeof BatchGetCustomEntityTypesRequestSchema.infer

export const HashStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type HashStringSchema = typeof HashStringSchema.infer

export const GenericBoundedDoubleSchema = type('number >= 0 & number <= 1')

export type GenericBoundedDoubleSchema = typeof GenericBoundedDoubleSchema.infer

export const GlueTableAdditionalOptionsSchema = type({ '[string]': DescriptionStringSchema })

export type GlueTableAdditionalOptionsSchema = typeof GlueTableAdditionalOptionsSchema.infer

export const GlueTableSchema = type({
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('A database name in the Glue Data Catalog.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe('A table name in the Glue Data Catalog.'),
  ),
  'CatalogId?': type(NameStringSchema).and(
    type('unknown').describe('A unique identifier for the Glue Data Catalog.'),
  ),
  'ConnectionName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the connection to the Glue Data Catalog.'),
  ),
  'AdditionalOptions?': type(GlueTableAdditionalOptionsSchema).and(
    type('unknown').describe(
      '<p>Additional options for the table. Currently there are two keys supported:</p> <ul> <li> <p> <code>pushDownPredicate</code>: to filter on partitions without having to list and read all the files in your dataset.</p> </li> <li> <p> <code>catalogPartitionPredicate</code>: to use server-side partition pruning using partition indexes in the Glue Data Catalog.</p> </li> </ul>',
    ),
  ),
}).describe(
  'The database and table in the Glue Data Catalog that is used for input or output data.',
)

export type GlueTableSchema = typeof GlueTableSchema.infer

export const DataSourceSchema = type({
  GlueTable: type(GlueTableSchema).and(type('unknown').describe('An Glue table.')),
}).describe('A data source (an Glue table) for which you want data quality results.')

export type DataSourceSchema = typeof DataSourceSchema.infer

export const DataQualityRuleResultStatusSchema = type("'PASS' | 'FAIL' | 'ERROR'")

export type DataQualityRuleResultStatusSchema = typeof DataQualityRuleResultStatusSchema.infer

export const EvaluatedMetricsMapSchema = type({ '[string]': NullableDoubleSchema })

export type EvaluatedMetricsMapSchema = typeof EvaluatedMetricsMapSchema.infer

export const DataQualityRuleResultSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the data quality rule.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the data quality rule.'),
  ),
  'EvaluationMessage?': type(DescriptionStringSchema).and(
    type('unknown').describe('An evaluation message.'),
  ),
  'Result?': type(DataQualityRuleResultStatusSchema).and(
    type('unknown').describe('A pass or fail status for the rule.'),
  ),
  'EvaluatedMetrics?': type(EvaluatedMetricsMapSchema).and(
    type('unknown').describe('A map of metrics associated with the evaluation of the rule.'),
  ),
}).describe('Describes the result of the evaluation of a data quality rule.')

export type DataQualityRuleResultSchema = typeof DataQualityRuleResultSchema.infer

export const DataQualityRuleResultsSchema = type(type(DataQualityRuleResultSchema).array()).and(
  type('1 <= unknown[] <= 2000'),
)

export type DataQualityRuleResultsSchema = typeof DataQualityRuleResultsSchema.infer

export const DataQualityResultSchema = type({
  'ResultId?': type(HashStringSchema).and(
    type('unknown').describe('A unique result ID for the data quality result.'),
  ),
  'Score?': type(GenericBoundedDoubleSchema).and(
    type('unknown').describe(
      'An aggregate data quality score. Represents the ratio of rules that passed to the total number of rules.',
    ),
  ),
  'DataSource?': type(DataSourceSchema).and(
    type('unknown').describe('The table associated with the data quality result, if any.'),
  ),
  'RulesetName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the ruleset associated with the data quality result.'),
  ),
  'EvaluationContext?': type(GenericStringSchema).and(
    type('unknown').describe(
      'In the context of a job in Glue Studio, each node in the canvas is typically assigned some sort of name and data quality nodes will have names. In the case of multiple nodes, the <code>evaluationContext</code> can differentiate the nodes.',
    ),
  ),
  'StartedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when this data quality run started.'),
  ),
  'CompletedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when this data quality run completed.'),
  ),
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe('The job name associated with the data quality result, if any.'),
  ),
  'JobRunId?': type(HashStringSchema).and(
    type('unknown').describe('The job run ID associated with the data quality result, if any.'),
  ),
  'RulesetEvaluationRunId?': type(HashStringSchema).and(
    type('unknown').describe(
      'The unique run ID for the ruleset evaluation for this data quality result.',
    ),
  ),
  'RuleResults?': type(DataQualityRuleResultsSchema).and(
    type('unknown').describe(
      'A list of <code>DataQualityRuleResult</code> objects representing the results for each rule. ',
    ),
  ),
}).describe('Describes a data quality result.')

export type DataQualityResultSchema = typeof DataQualityResultSchema.infer

export const DataQualityResultsListSchema = type(DataQualityResultSchema).array()

export type DataQualityResultsListSchema = typeof DataQualityResultsListSchema.infer

export const DataQualityResultIdsSchema = type(type(HashStringSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type DataQualityResultIdsSchema = typeof DataQualityResultIdsSchema.infer

export const BatchGetDataQualityResultResponseSchema = type({
  Results: type(DataQualityResultsListSchema).and(
    type('unknown').describe(
      'A list of <code>DataQualityResult</code> objects representing the data quality results.',
    ),
  ),
  'ResultsNotFound?': type(DataQualityResultIdsSchema).and(
    type('unknown').describe('A list of result IDs for which results were not found.'),
  ),
})

export type BatchGetDataQualityResultResponseSchema =
  typeof BatchGetDataQualityResultResponseSchema.infer

export const BatchGetDataQualityResultRequestSchema = type({
  ResultIds: type(DataQualityResultIdsSchema).and(
    type('unknown').describe('A list of unique result IDs for the data quality results.'),
  ),
})

export type BatchGetDataQualityResultRequestSchema =
  typeof BatchGetDataQualityResultRequestSchema.infer

export const RoleArnSchema = type('string').and(/arn:aws:iam::\d{12}:role\/.*/)

export type RoleArnSchema = typeof RoleArnSchema.infer

export const StringListSchema = type(GenericStringSchema).array()

export type StringListSchema = typeof StringListSchema.infer

export const IntegerValueSchema = type('number.integer')

export type IntegerValueSchema = typeof IntegerValueSchema.infer

export const WorkerTypeSchema = type(
  "'Standard' | 'G.1X' | 'G.2X' | 'G.025X' | 'G.4X' | 'G.8X' | 'Z.2X'",
)

export type WorkerTypeSchema = typeof WorkerTypeSchema.infer

export const GlueVersionStringSchema = type('string')
  .and(/^\w+\.\w+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type GlueVersionStringSchema = typeof GlueVersionStringSchema.infer

export const PublicKeysListSchema = type(type(GenericStringSchema).array()).and(
  type('unknown[] <= 5'),
)

export type PublicKeysListSchema = typeof PublicKeysListSchema.infer

export const MapValueSchema = type({ '[string]': GenericStringSchema })

export type MapValueSchema = typeof MapValueSchema.infer

export const DevEndpointSchema = type({
  'EndpointName?': type(GenericStringSchema).and(
    type('unknown').describe('The name of the <code>DevEndpoint</code>.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role used in this <code>DevEndpoint</code>.',
    ),
  ),
  'SecurityGroupIds?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of security group identifiers used in this <code>DevEndpoint</code>.',
    ),
  ),
  'SubnetId?': type(GenericStringSchema).and(
    type('unknown').describe('The subnet ID for this <code>DevEndpoint</code>.'),
  ),
  'YarnEndpointAddress?': type(GenericStringSchema).and(
    type('unknown').describe('The YARN endpoint address used by this <code>DevEndpoint</code>.'),
  ),
  'PrivateAddress?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A private IP address to access the <code>DevEndpoint</code> within a VPC if the <code>DevEndpoint</code> is created within one. The <code>PrivateAddress</code> field is present only when you create the <code>DevEndpoint</code> within your VPC.',
    ),
  ),
  'ZeppelinRemoteSparkInterpreterPort?': type(IntegerValueSchema).and(
    type('unknown').describe('The Apache Zeppelin port for the remote Apache Spark interpreter.'),
  ),
  'PublicAddress?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The public IP address used by this <code>DevEndpoint</code>. The <code>PublicAddress</code> field is present only when you create a non-virtual private cloud (VPC) <code>DevEndpoint</code>.',
    ),
  ),
  'Status?': type(GenericStringSchema).and(
    type('unknown').describe('The current status of this <code>DevEndpoint</code>.'),
  ),
  'WorkerType?': type(WorkerTypeSchema).and(
    type('unknown').describe(
      '<p>The type of predefined worker that is allocated to the development endpoint. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPU, 16 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPU, 32 GB of memory, 128 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> </ul> <p>Known issue: when a development endpoint is created with the <code>G.2X</code> <code>WorkerType</code> configuration, the Spark drivers for the development endpoint will run on 4 vCPU, 16 GB of memory, and a 64 GB disk. </p>',
    ),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      '<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for running your ETL scripts on development endpoints. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Development endpoints that are created without specifying a Glue version default to Glue 0.9.</p> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
    ),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      '<p>The number of workers of a defined <code>workerType</code> that are allocated to the development endpoint.</p> <p>The maximum number of workers you can define are 299 for <code>G.1X</code>, and 149 for <code>G.2X</code>. </p>',
    ),
  ),
  'NumberOfNodes?': type(IntegerValueSchema).and(
    type('unknown').describe(
      'The number of Glue Data Processing Units (DPUs) allocated to this <code>DevEndpoint</code>.',
    ),
  ),
  'AvailabilityZone?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Availability Zone where this <code>DevEndpoint</code> is located.',
    ),
  ),
  'VpcId?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The ID of the virtual private cloud (VPC) used by this <code>DevEndpoint</code>.',
    ),
  ),
  'ExtraPythonLibsS3Path?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>The paths to one or more Python libraries in an Amazon S3 bucket that should be loaded in your <code>DevEndpoint</code>. Multiple values must be complete paths separated by a comma.</p> <note> <p>You can only use pure Python libraries with a <code>DevEndpoint</code>. Libraries that rely on C extensions, such as the <a href="http://pandas.pydata.org/">pandas</a> Python data analysis library, are not currently supported.</p> </note>',
    ),
  ),
  'ExtraJarsS3Path?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>The path to one or more Java <code>.jar</code> files in an S3 bucket that should be loaded in your <code>DevEndpoint</code>.</p> <note> <p>You can only use pure Java/Scala libraries with a <code>DevEndpoint</code>.</p> </note>',
    ),
  ),
  'FailureReason?': type(GenericStringSchema).and(
    type('unknown').describe('The reason for a current failure in this <code>DevEndpoint</code>.'),
  ),
  'LastUpdateStatus?': type(GenericStringSchema).and(
    type('unknown').describe('The status of the last update.'),
  ),
  'CreatedTimestamp?': type(TimestampValueSchema).and(
    type('unknown').describe('The point in time at which this DevEndpoint was created.'),
  ),
  'LastModifiedTimestamp?': type(TimestampValueSchema).and(
    type('unknown').describe(
      'The point in time at which this <code>DevEndpoint</code> was last modified.',
    ),
  ),
  'PublicKey?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The public key to be used by this <code>DevEndpoint</code> for authentication. This attribute is provided for backward compatibility because the recommended attribute to use is public keys.',
    ),
  ),
  'PublicKeys?': type(PublicKeysListSchema).and(
    type('unknown').describe(
      '<p>A list of public keys to be used by the <code>DevEndpoints</code> for authentication. Using this attribute is preferred over a single public key because the public keys allow you to have a different private key per client.</p> <note> <p>If you previously created an endpoint with a public key, you must remove that key to be able to set a list of public keys. Call the <code>UpdateDevEndpoint</code> API operation with the public key content in the <code>deletePublicKeys</code> attribute, and the list of new keys in the <code>addPublicKeys</code> attribute.</p> </note>',
    ),
  ),
  'SecurityConfiguration?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the <code>SecurityConfiguration</code> structure to be used with this <code>DevEndpoint</code>.',
    ),
  ),
  'Arguments?': type(MapValueSchema).and(
    type('unknown').describe(
      '<p>A map of arguments used to configure the <code>DevEndpoint</code>.</p> <p>Valid arguments are:</p> <ul> <li> <p> <code>"--enable-glue-datacatalog": ""</code> </p> </li> </ul> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
    ),
  ),
}).describe(
  'A development endpoint where a developer can remotely debug extract, transform, and load (ETL) scripts.',
)

export type DevEndpointSchema = typeof DevEndpointSchema.infer

export const DevEndpointListSchema = type(DevEndpointSchema).array()

export type DevEndpointListSchema = typeof DevEndpointListSchema.infer

export const DevEndpointNamesSchema = type(type(GenericStringSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type DevEndpointNamesSchema = typeof DevEndpointNamesSchema.infer

export const BatchGetDevEndpointsResponseSchema = type({
  'DevEndpoints?': type(DevEndpointListSchema).and(
    type('unknown').describe('A list of <code>DevEndpoint</code> definitions.'),
  ),
  'DevEndpointsNotFound?': type(DevEndpointNamesSchema).and(
    type('unknown').describe('A list of <code>DevEndpoints</code> not found.'),
  ),
})

export type BatchGetDevEndpointsResponseSchema = typeof BatchGetDevEndpointsResponseSchema.infer

export const BatchGetDevEndpointsRequestSchema = type({
  DevEndpointNames: type(DevEndpointNamesSchema).and(
    type('unknown').describe(
      'The list of <code>DevEndpoint</code> names, which might be the names returned from the <code>ListDevEndpoint</code> operation.',
    ),
  ),
})

export type BatchGetDevEndpointsRequestSchema = typeof BatchGetDevEndpointsRequestSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const UriStringSchema = type('string')

export type UriStringSchema = typeof UriStringSchema.infer

export const RoleStringSchema = type('string')

export type RoleStringSchema = typeof RoleStringSchema.infer

export const MaxConcurrentRunsSchema = type('number.integer')

export type MaxConcurrentRunsSchema = typeof MaxConcurrentRunsSchema.infer

export const ExecutionPropertySchema = type({
  'MaxConcurrentRuns?': type(MaxConcurrentRunsSchema).and(
    type('unknown').describe(
      'The maximum number of concurrent runs allowed for the job. The default is 1. An error is returned when this threshold is reached. The maximum value you can specify is controlled by a service limit.',
    ),
  ),
}).describe('An execution property of a job.')

export type ExecutionPropertySchema = typeof ExecutionPropertySchema.infer

export const ScriptLocationStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 400000 || ctx.mustBe('at most 400000 characters'),
)

export type ScriptLocationStringSchema = typeof ScriptLocationStringSchema.infer

export const PythonVersionStringSchema = type('string').and(/^([2-3]|3[.]9)$/)

export type PythonVersionStringSchema = typeof PythonVersionStringSchema.infer

export const RuntimeNameStringSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RuntimeNameStringSchema = typeof RuntimeNameStringSchema.infer

export const JobCommandSchema = type({
  'Name?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of the job command. For an Apache Spark ETL job, this must be <code>glueetl</code>. For a Python shell job, it must be <code>pythonshell</code>. For an Apache Spark streaming ETL job, this must be <code>gluestreaming</code>. For a Ray job, this must be <code>glueray</code>.',
    ),
  ),
  'ScriptLocation?': type(ScriptLocationStringSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Simple Storage Service (Amazon S3) path to a script that runs a job.',
    ),
  ),
  'PythonVersion?': type(PythonVersionStringSchema).and(
    type('unknown').describe(
      'The Python version being used to run a Python shell job. Allowed values are 2 or 3.',
    ),
  ),
  'Runtime?': type(RuntimeNameStringSchema).and(
    type('unknown').describe(
      'In Ray jobs, Runtime is used to specify the versions of Ray, Python and additional libraries available in your environment. This field is not used in other job types. For supported runtime environment values, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-runtimes.html">Working with Ray jobs</a> in the Glue Developer Guide.',
    ),
  ),
}).describe('Specifies code that runs when a job is run.')

export type JobCommandSchema = typeof JobCommandSchema.infer

export const GenericMapSchema = type({ '[string]': GenericStringSchema })

export type GenericMapSchema = typeof GenericMapSchema.infer

export const OrchestrationStringListSchema = type(GenericStringSchema).array()

export type OrchestrationStringListSchema = typeof OrchestrationStringListSchema.infer

export const ConnectionsListSchema = type({
  'Connections?': type(OrchestrationStringListSchema).and(
    type('unknown').describe('A list of connections used by the job.'),
  ),
}).describe('Specifies the connections used by a job.')

export type ConnectionsListSchema = typeof ConnectionsListSchema.infer

export const MaxRetriesSchema = type('number.integer')

export type MaxRetriesSchema = typeof MaxRetriesSchema.infer

export const TimeoutSchema = type('number.integer >= 1')

export type TimeoutSchema = typeof TimeoutSchema.infer

export const NotifyDelayAfterSchema = type('number.integer >= 1')

export type NotifyDelayAfterSchema = typeof NotifyDelayAfterSchema.infer

export const NotificationPropertySchema = type({
  'NotifyDelayAfter?': type(NotifyDelayAfterSchema).and(
    type('unknown').describe(
      'After a job run starts, the number of minutes to wait before sending a job run delay notification.',
    ),
  ),
}).describe('Specifies configuration properties of a notification.')

export type NotificationPropertySchema = typeof NotificationPropertySchema.infer

export const NodeNameSchema = type('string')

export type NodeNameSchema = typeof NodeNameSchema.infer

export const EnclosedInStringPropertySchema = type('string')

export type EnclosedInStringPropertySchema = typeof EnclosedInStringPropertySchema.infer

export const EnclosedInStringPropertyWithQuoteSchema = type('string')

export type EnclosedInStringPropertyWithQuoteSchema =
  typeof EnclosedInStringPropertyWithQuoteSchema.infer

export const GlueStudioColumnNameStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type GlueStudioColumnNameStringSchema = typeof GlueStudioColumnNameStringSchema.infer

export const GlueStudioSchemaColumnSchema = type({
  Name: type(GlueStudioColumnNameStringSchema).and(
    type('unknown').describe('The name of the column in the Glue Studio schema.'),
  ),
  'Type?': type(ColumnTypeStringSchema).and(
    type('unknown').describe('The hive type for this column in the Glue Studio schema.'),
  ),
}).describe('Specifies a single column in a Glue schema definition.')

export type GlueStudioSchemaColumnSchema = typeof GlueStudioSchemaColumnSchema.infer

export const GlueStudioSchemaColumnListSchema = type(GlueStudioSchemaColumnSchema).array()

export type GlueStudioSchemaColumnListSchema = typeof GlueStudioSchemaColumnListSchema.infer

export const GlueSchemaSchema = type({
  'Columns?': type(GlueStudioSchemaColumnListSchema).and(
    type('unknown').describe('Specifies the column definitions that make up a Glue schema.'),
  ),
}).describe('Specifies a user-defined schema when a schema cannot be determined by Glue.')

export type GlueSchemaSchema = typeof GlueSchemaSchema.infer

export const GlueSchemasSchema = type(GlueSchemaSchema).array()

export type GlueSchemasSchema = typeof GlueSchemasSchema.infer

export const AthenaConnectorSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data source.')),
  ConnectionName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the connection that is associated with the connector.'),
  ),
  ConnectorName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The name of a connector that assists with accessing the data store in Glue Studio.',
    ),
  ),
  ConnectionType: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The type of connection, such as marketplace.athena or custom.athena, designating a connection to an Amazon Athena data store.',
    ),
  ),
  'ConnectionTable?': type(EnclosedInStringPropertyWithQuoteSchema).and(
    type('unknown').describe('The name of the table in the data source.'),
  ),
  SchemaName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The name of the Cloudwatch log group to read from. For example, <code>/aws-glue/jobs/output</code>.',
    ),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the custom Athena source.'),
  ),
}).describe('Specifies a connector to an Amazon Athena data source.')

export type AthenaConnectorSourceSchema = typeof AthenaConnectorSourceSchema.infer

export const BoxedNonNegativeLongSchema = type('number.integer >= 0')

export type BoxedNonNegativeLongSchema = typeof BoxedNonNegativeLongSchema.infer

export const EnclosedInStringPropertiesSchema = type(EnclosedInStringPropertySchema).array()

export type EnclosedInStringPropertiesSchema = typeof EnclosedInStringPropertiesSchema.infer

export const GlueRecordTypeSchema = type(
  "'DATE' | 'STRING' | 'TIMESTAMP' | 'INT' | 'FLOAT' | 'LONG' | 'BIGDECIMAL' | 'BYTE' | 'SHORT' | 'DOUBLE'",
)

export type GlueRecordTypeSchema = typeof GlueRecordTypeSchema.infer

export const JDBCDataTypeMappingSchema = type({ '[string]': GlueRecordTypeSchema })

export type JDBCDataTypeMappingSchema = typeof JDBCDataTypeMappingSchema.infer

export const JDBCConnectorOptionsSchema = type({
  'FilterPredicate?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      "<p>Extra condition clause to filter data from source. For example:</p> <p> <code>BillingCity='Mountain View'</code> </p> <p>When using a query instead of a table name, you should validate that the query works with the specified <code>filterPredicate</code>.</p>",
    ),
  ),
  'PartitionColumn?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      "The name of an integer column that is used for partitioning. This option works only when it's included with <code>lowerBound</code>, <code>upperBound</code>, and <code>numPartitions</code>. This option works the same way as in the Spark SQL JDBC reader.",
    ),
  ),
  'LowerBound?': type(BoxedNonNegativeLongSchema).and(
    type('unknown').describe(
      'The minimum value of <code>partitionColumn</code> that is used to decide partition stride.',
    ),
  ),
  'UpperBound?': type(BoxedNonNegativeLongSchema).and(
    type('unknown').describe(
      'The maximum value of <code>partitionColumn</code> that is used to decide partition stride.',
    ),
  ),
  'NumPartitions?': type(BoxedNonNegativeLongSchema).and(
    type('unknown').describe(
      'The number of partitions. This value, along with <code>lowerBound</code> (inclusive) and <code>upperBound</code> (exclusive), form partition strides for generated <code>WHERE</code> clause expressions that are used to split the <code>partitionColumn</code>.',
    ),
  ),
  'JobBookmarkKeys?': type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe('The name of the job bookmark keys on which to sort.'),
  ),
  'JobBookmarkKeysSortOrder?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('Specifies an ascending or descending sort order.'),
  ),
  'DataTypeMapping?': type(JDBCDataTypeMappingSchema).and(
    type('unknown').describe(
      'Custom data type mapping that builds a mapping from a JDBC data type to an Glue data type. For example, the option <code>"dataTypeMapping":{"FLOAT":"STRING"}</code> maps data fields of JDBC type <code>FLOAT</code> into the Java <code>String</code> type by calling the <code>ResultSet.getString()</code> method of the driver, and uses it to build the Glue record. The <code>ResultSet</code> object is implemented by each driver, so the behavior is specific to the driver you use. Refer to the documentation for your JDBC driver to understand how the driver performs the conversions.',
    ),
  ),
}).describe('Additional connection options for the connector.')

export type JDBCConnectorOptionsSchema = typeof JDBCConnectorOptionsSchema.infer

export const SqlQuerySchema = type('string')

export type SqlQuerySchema = typeof SqlQuerySchema.infer

export const JDBCConnectorSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data source.')),
  ConnectionName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the connection that is associated with the connector.'),
  ),
  ConnectorName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The name of a connector that assists with accessing the data store in Glue Studio.',
    ),
  ),
  ConnectionType: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The type of connection, such as marketplace.jdbc or custom.jdbc, designating a connection to a JDBC data store.',
    ),
  ),
  'AdditionalOptions?': type(JDBCConnectorOptionsSchema).and(
    type('unknown').describe('Additional connection options for the connector.'),
  ),
  'ConnectionTable?': type(EnclosedInStringPropertyWithQuoteSchema).and(
    type('unknown').describe('The name of the table in the data source.'),
  ),
  'Query?': type(SqlQuerySchema).and(
    type('unknown').describe(
      'The table or SQL query to get the data from. You can specify either <code>ConnectionTable</code> or <code>query</code>, but not both.',
    ),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the custom JDBC source.'),
  ),
}).describe('Specifies a connector to a JDBC data source.')

export type JDBCConnectorSourceSchema = typeof JDBCConnectorSourceSchema.infer

export const AdditionalOptionsSchema = type({ '[string]': EnclosedInStringPropertySchema })

export type AdditionalOptionsSchema = typeof AdditionalOptionsSchema.infer

export const SparkConnectorSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data source.')),
  ConnectionName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the connection that is associated with the connector.'),
  ),
  ConnectorName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The name of a connector that assists with accessing the data store in Glue Studio.',
    ),
  ),
  ConnectionType: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The type of connection, such as marketplace.spark or custom.spark, designating a connection to an Apache Spark data store.',
    ),
  ),
  'AdditionalOptions?': type(AdditionalOptionsSchema).and(
    type('unknown').describe('Additional connection options for the connector.'),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies data schema for the custom spark source.'),
  ),
}).describe('Specifies a connector to an Apache Spark data source.')

export type SparkConnectorSourceSchema = typeof SparkConnectorSourceSchema.infer

export const CatalogSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data store.')),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to read from.'),
  ),
}).describe('Specifies a data store in the Glue Data Catalog.')

export type CatalogSourceSchema = typeof CatalogSourceSchema.infer

export const RedshiftSourceSchema = type({
  Name: type(NodeNameSchema).and(
    type('unknown').describe('The name of the Amazon Redshift data store.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The database table to read from.'),
  ),
  'RedshiftTmpDir?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The Amazon S3 path where temporary data can be staged when copying out of the database.',
    ),
  ),
  'TmpDirIAMRole?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The IAM role with permissions.'),
  ),
}).describe('Specifies an Amazon Redshift data store.')

export type RedshiftSourceSchema = typeof RedshiftSourceSchema.infer

export const BoxedLongSchema = type('number.integer')

export type BoxedLongSchema = typeof BoxedLongSchema.infer

export const S3SourceAdditionalOptionsSchema = type({
  'BoundedSize?': type(BoxedLongSchema).and(
    type('unknown').describe(
      'Sets the upper limit for the target size of the dataset in bytes that will be processed.',
    ),
  ),
  'BoundedFiles?': type(BoxedLongSchema).and(
    type('unknown').describe(
      'Sets the upper limit for the target number of files that will be processed.',
    ),
  ),
}).describe('Specifies additional connection options for the Amazon S3 data store.')

export type S3SourceAdditionalOptionsSchema = typeof S3SourceAdditionalOptionsSchema.infer

export const S3CatalogSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data store.')),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The database table to read from.'),
  ),
  'PartitionPredicate?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'Partitions satisfying this predicate are deleted. Files within the retention period in these partitions are not deleted. Set to <code>""</code> – empty by default.',
    ),
  ),
  'AdditionalOptions?': type(S3SourceAdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options.'),
  ),
}).describe('Specifies an Amazon S3 data store in the Glue Data Catalog.')

export type S3CatalogSourceSchema = typeof S3CatalogSourceSchema.infer

export const CompressionTypeSchema = type("'gzip' | 'bzip2'")

export type CompressionTypeSchema = typeof CompressionTypeSchema.infer

export const BoxedBooleanSchema = type('boolean')

export type BoxedBooleanSchema = typeof BoxedBooleanSchema.infer

export const BoxedNonNegativeIntSchema = type('number.integer >= 0')

export type BoxedNonNegativeIntSchema = typeof BoxedNonNegativeIntSchema.infer

export const S3DirectSourceAdditionalOptionsSchema = type({
  'BoundedSize?': type(BoxedLongSchema).and(
    type('unknown').describe(
      'Sets the upper limit for the target size of the dataset in bytes that will be processed.',
    ),
  ),
  'BoundedFiles?': type(BoxedLongSchema).and(
    type('unknown').describe(
      'Sets the upper limit for the target number of files that will be processed.',
    ),
  ),
  'EnableSamplePath?': type(BoxedBooleanSchema).and(
    type('unknown').describe('Sets option to enable a sample path.'),
  ),
  'SamplePath?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('If enabled, specifies the sample path.'),
  ),
}).describe('Specifies additional connection options for the Amazon S3 data store.')

export type S3DirectSourceAdditionalOptionsSchema =
  typeof S3DirectSourceAdditionalOptionsSchema.infer

export const SeparatorSchema = type("'comma' | 'ctrla' | 'pipe' | 'semicolon' | 'tab'")

export type SeparatorSchema = typeof SeparatorSchema.infer

export const QuoteCharSchema = type("'quote' | 'quillemet' | 'single_quote' | 'disabled'")

export type QuoteCharSchema = typeof QuoteCharSchema.infer

export const BooleanValueSchema = type('boolean')

export type BooleanValueSchema = typeof BooleanValueSchema.infer

export const S3CsvSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data store.')),
  Paths: type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe('A list of the Amazon S3 paths to read from.'),
  ),
  'CompressionType?': type(CompressionTypeSchema).and(
    type('unknown').describe(
      'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
    ),
  ),
  'Exclusions?': type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe(
      'A string containing a JSON list of Unix-style glob patterns to exclude. For example, "[\\"**.pdf\\"]" excludes all PDF files. ',
    ),
  ),
  'GroupSize?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The target group size in bytes. The default is computed based on the input data size and the size of your cluster. When there are fewer than 50,000 input files, <code>"groupFiles"</code> must be set to <code>"inPartition"</code> for this to take effect.',
    ),
  ),
  'GroupFiles?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'Grouping files is turned on by default when the input contains more than 50,000 files. To turn on grouping with fewer than 50,000 files, set this parameter to "inPartition". To disable grouping when there are more than 50,000 files, set this parameter to <code>"none"</code>.',
    ),
  ),
  'Recurse?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'If set to true, recursively reads files in all subdirectories under the specified paths.',
    ),
  ),
  'MaxBand?': type(BoxedNonNegativeIntSchema).and(
    type('unknown').describe(
      "This option controls the duration in milliseconds after which the s3 listing is likely to be consistent. Files with modification timestamps falling within the last maxBand milliseconds are tracked specially when using JobBookmarks to account for Amazon S3 eventual consistency. Most users don't need to set this option. The default is 900000 milliseconds, or 15 minutes.",
    ),
  ),
  'MaxFilesInBand?': type(BoxedNonNegativeIntSchema).and(
    type('unknown').describe(
      'This option specifies the maximum number of files to save from the last maxBand seconds. If this number is exceeded, extra files are skipped and only processed in the next job run.',
    ),
  ),
  'AdditionalOptions?': type(S3DirectSourceAdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options.'),
  ),
  Separator: type(SeparatorSchema).and(
    type('unknown').describe(
      'Specifies the delimiter character. The default is a comma: ",", but any other character can be specified.',
    ),
  ),
  'Escaper?': type(EnclosedInStringPropertyWithQuoteSchema).and(
    type('unknown').describe(
      'Specifies a character to use for escaping. This option is used only when reading CSV files. The default value is <code>none</code>. If enabled, the character which immediately follows is used as-is, except for a small set of well-known escapes (<code>\\n</code>, <code>\\r</code>, <code>\\t</code>, and <code>\\0</code>).',
    ),
  ),
  QuoteChar: type(QuoteCharSchema).and(
    type('unknown').describe(
      "Specifies the character to use for quoting. The default is a double quote: <code>'\"'</code>. Set this to <code>-1</code> to turn off quoting entirely.",
    ),
  ),
  'Multiline?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that specifies whether a single record can span multiple lines. This can occur when a field contains a quoted new-line character. You must set this option to True if any record spans multiple lines. The default value is <code>False</code>, which allows for more aggressive file-splitting during parsing.',
    ),
  ),
  'WithHeader?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that specifies whether to treat the first line as a header. The default value is <code>False</code>.',
    ),
  ),
  'WriteHeader?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that specifies whether to write the header to output. The default value is <code>True</code>. ',
    ),
  ),
  'SkipFirst?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that specifies whether to skip the first data line. The default value is <code>False</code>.',
    ),
  ),
  'OptimizePerformance?': type(BooleanValueSchema).and(
    type('unknown').describe(
      'A Boolean value that specifies whether to use the advanced SIMD CSV reader along with Apache Arrow based columnar memory formats. Only available in Glue version 3.0.',
    ),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the S3 CSV source.'),
  ),
}).describe('Specifies a command-separated value (CSV) data store stored in Amazon S3.')

export type S3CsvSourceSchema = typeof S3CsvSourceSchema.infer

export const S3JsonSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data store.')),
  Paths: type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe('A list of the Amazon S3 paths to read from.'),
  ),
  'CompressionType?': type(CompressionTypeSchema).and(
    type('unknown').describe(
      'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
    ),
  ),
  'Exclusions?': type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe(
      'A string containing a JSON list of Unix-style glob patterns to exclude. For example, "[\\"**.pdf\\"]" excludes all PDF files. ',
    ),
  ),
  'GroupSize?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The target group size in bytes. The default is computed based on the input data size and the size of your cluster. When there are fewer than 50,000 input files, <code>"groupFiles"</code> must be set to <code>"inPartition"</code> for this to take effect.',
    ),
  ),
  'GroupFiles?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'Grouping files is turned on by default when the input contains more than 50,000 files. To turn on grouping with fewer than 50,000 files, set this parameter to "inPartition". To disable grouping when there are more than 50,000 files, set this parameter to <code>"none"</code>.',
    ),
  ),
  'Recurse?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'If set to true, recursively reads files in all subdirectories under the specified paths.',
    ),
  ),
  'MaxBand?': type(BoxedNonNegativeIntSchema).and(
    type('unknown').describe(
      "This option controls the duration in milliseconds after which the s3 listing is likely to be consistent. Files with modification timestamps falling within the last maxBand milliseconds are tracked specially when using JobBookmarks to account for Amazon S3 eventual consistency. Most users don't need to set this option. The default is 900000 milliseconds, or 15 minutes.",
    ),
  ),
  'MaxFilesInBand?': type(BoxedNonNegativeIntSchema).and(
    type('unknown').describe(
      'This option specifies the maximum number of files to save from the last maxBand seconds. If this number is exceeded, extra files are skipped and only processed in the next job run.',
    ),
  ),
  'AdditionalOptions?': type(S3DirectSourceAdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options.'),
  ),
  'JsonPath?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('A JsonPath string defining the JSON data.'),
  ),
  'Multiline?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that specifies whether a single record can span multiple lines. This can occur when a field contains a quoted new-line character. You must set this option to True if any record spans multiple lines. The default value is <code>False</code>, which allows for more aggressive file-splitting during parsing.',
    ),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the S3 JSON source.'),
  ),
}).describe('Specifies a JSON data store stored in Amazon S3.')

export type S3JsonSourceSchema = typeof S3JsonSourceSchema.infer

export const ParquetCompressionTypeSchema = type(
  "'snappy' | 'lzo' | 'gzip' | 'uncompressed' | 'none'",
)

export type ParquetCompressionTypeSchema = typeof ParquetCompressionTypeSchema.infer

export const S3ParquetSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data store.')),
  Paths: type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe('A list of the Amazon S3 paths to read from.'),
  ),
  'CompressionType?': type(ParquetCompressionTypeSchema).and(
    type('unknown').describe(
      'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
    ),
  ),
  'Exclusions?': type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe(
      'A string containing a JSON list of Unix-style glob patterns to exclude. For example, "[\\"**.pdf\\"]" excludes all PDF files. ',
    ),
  ),
  'GroupSize?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The target group size in bytes. The default is computed based on the input data size and the size of your cluster. When there are fewer than 50,000 input files, <code>"groupFiles"</code> must be set to <code>"inPartition"</code> for this to take effect.',
    ),
  ),
  'GroupFiles?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'Grouping files is turned on by default when the input contains more than 50,000 files. To turn on grouping with fewer than 50,000 files, set this parameter to "inPartition". To disable grouping when there are more than 50,000 files, set this parameter to <code>"none"</code>.',
    ),
  ),
  'Recurse?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'If set to true, recursively reads files in all subdirectories under the specified paths.',
    ),
  ),
  'MaxBand?': type(BoxedNonNegativeIntSchema).and(
    type('unknown').describe(
      "This option controls the duration in milliseconds after which the s3 listing is likely to be consistent. Files with modification timestamps falling within the last maxBand milliseconds are tracked specially when using JobBookmarks to account for Amazon S3 eventual consistency. Most users don't need to set this option. The default is 900000 milliseconds, or 15 minutes.",
    ),
  ),
  'MaxFilesInBand?': type(BoxedNonNegativeIntSchema).and(
    type('unknown').describe(
      'This option specifies the maximum number of files to save from the last maxBand seconds. If this number is exceeded, extra files are skipped and only processed in the next job run.',
    ),
  ),
  'AdditionalOptions?': type(S3DirectSourceAdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options.'),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the S3 Parquet source.'),
  ),
}).describe('Specifies an Apache Parquet data store stored in Amazon S3.')

export type S3ParquetSourceSchema = typeof S3ParquetSourceSchema.infer

export const RelationalCatalogSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data source.')),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to read from.'),
  ),
}).describe('Specifies a Relational database data source in the Glue Data Catalog.')

export type RelationalCatalogSourceSchema = typeof RelationalCatalogSourceSchema.infer

export const DynamoDBCatalogSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data source.')),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to read from.'),
  ),
}).describe('Specifies a DynamoDB data source in the Glue Data Catalog.')

export type DynamoDBCatalogSourceSchema = typeof DynamoDBCatalogSourceSchema.infer

export const NodeIdSchema = type('string').and(/[A-Za-z0-9_-]*/)

export type NodeIdSchema = typeof NodeIdSchema.infer

export const OneInputSchema = type(type(NodeIdSchema).array()).and(type('unknown[] == 1'))

export type OneInputSchema = typeof OneInputSchema.infer

export const JDBCConnectorTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  ConnectionName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the connection that is associated with the connector.'),
  ),
  ConnectionTable: type(EnclosedInStringPropertyWithQuoteSchema).and(
    type('unknown').describe('The name of the table in the data target.'),
  ),
  ConnectorName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of a connector that will be used.'),
  ),
  ConnectionType: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The type of connection, such as marketplace.jdbc or custom.jdbc, designating a connection to a JDBC data target.',
    ),
  ),
  'AdditionalOptions?': type(AdditionalOptionsSchema).and(
    type('unknown').describe('Additional connection options for the connector.'),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the JDBC target.'),
  ),
}).describe('Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.')

export type JDBCConnectorTargetSchema = typeof JDBCConnectorTargetSchema.infer

export const SparkConnectorTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  ConnectionName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of a connection for an Apache Spark connector.'),
  ),
  ConnectorName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of an Apache Spark connector.'),
  ),
  ConnectionType: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The type of connection, such as marketplace.spark or custom.spark, designating a connection to an Apache Spark data store.',
    ),
  ),
  'AdditionalOptions?': type(AdditionalOptionsSchema).and(
    type('unknown').describe('Additional connection options for the connector.'),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the custom spark target.'),
  ),
}).describe('Specifies a target that uses an Apache Spark connector.')

export type SparkConnectorTargetSchema = typeof SparkConnectorTargetSchema.infer

export const BasicCatalogTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of your data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The database that contains the table you want to use as the target. This database must already exist in the Data Catalog.',
    ),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The table that defines the schema of your output data. This table must already exist in the Data Catalog.',
    ),
  ),
}).describe('Specifies a target that uses a Glue Data Catalog table.')

export type BasicCatalogTargetSchema = typeof BasicCatalogTargetSchema.infer

export const EnclosedInStringPropertiesMinOneSchema = type(EnclosedInStringPropertySchema).array()

export type EnclosedInStringPropertiesMinOneSchema =
  typeof EnclosedInStringPropertiesMinOneSchema.infer

export const UpsertRedshiftTargetOptionsSchema = type({
  'TableLocation?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The physical location of the Redshift table.'),
  ),
  'ConnectionName?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the connection to use to write to Redshift.'),
  ),
  'UpsertKeys?': type(EnclosedInStringPropertiesMinOneSchema).and(
    type('unknown').describe('The keys used to determine whether to perform an update or insert.'),
  ),
}).describe('The options to configure an upsert operation when writing to a Redshift target .')

export type UpsertRedshiftTargetOptionsSchema = typeof UpsertRedshiftTargetOptionsSchema.infer

export const RedshiftTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to write to.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to write to.'),
  ),
  'RedshiftTmpDir?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The Amazon S3 path where temporary data can be staged when copying out of the database.',
    ),
  ),
  'TmpDirIAMRole?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The IAM role with permissions.'),
  ),
  'UpsertRedshiftOptions?': type(UpsertRedshiftTargetOptionsSchema).and(
    type('unknown').describe(
      'The set of options to configure an upsert operation when writing to a Redshift target.',
    ),
  ),
}).describe('Specifies a target that uses Amazon Redshift.')

export type RedshiftTargetSchema = typeof RedshiftTargetSchema.infer

export const GlueStudioPathListSchema = type(EnclosedInStringPropertiesSchema).array()

export type GlueStudioPathListSchema = typeof GlueStudioPathListSchema.infer

export const UpdateCatalogBehaviorSchema = type("'UPDATE_IN_DATABASE' | 'LOG'")

export type UpdateCatalogBehaviorSchema = typeof UpdateCatalogBehaviorSchema.infer

export const CatalogSchemaChangePolicySchema = type({
  'EnableUpdateCatalog?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Whether to use the specified update behavior when the crawler finds a changed schema.',
    ),
  ),
  'UpdateBehavior?': type(UpdateCatalogBehaviorSchema).and(
    type('unknown').describe('The update behavior when the crawler finds a changed schema.'),
  ),
}).describe('A policy that specifies update behavior for the crawler.')

export type CatalogSchemaChangePolicySchema = typeof CatalogSchemaChangePolicySchema.infer

export const S3CatalogTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  'PartitionKeys?': type(GlueStudioPathListSchema).and(
    type('unknown').describe('Specifies native partitioning using a sequence of keys.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to write to.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to write to.'),
  ),
  'SchemaChangePolicy?': type(CatalogSchemaChangePolicySchema).and(
    type('unknown').describe('A policy that specifies update behavior for the crawler.'),
  ),
}).describe('Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.')

export type S3CatalogTargetSchema = typeof S3CatalogTargetSchema.infer

export const DirectSchemaChangePolicySchema = type({
  'EnableUpdateCatalog?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Whether to use the specified update behavior when the crawler finds a changed schema.',
    ),
  ),
  'UpdateBehavior?': type(UpdateCatalogBehaviorSchema).and(
    type('unknown').describe('The update behavior when the crawler finds a changed schema.'),
  ),
  'Table?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'Specifies the table in the database that the schema change policy applies to.',
    ),
  ),
  'Database?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('Specifies the database that the schema change policy applies to.'),
  ),
}).describe('A policy that specifies update behavior for the crawler.')

export type DirectSchemaChangePolicySchema = typeof DirectSchemaChangePolicySchema.infer

export const S3GlueParquetTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  'PartitionKeys?': type(GlueStudioPathListSchema).and(
    type('unknown').describe('Specifies native partitioning using a sequence of keys.'),
  ),
  Path: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('A single Amazon S3 path to write to.'),
  ),
  'Compression?': type(ParquetCompressionTypeSchema).and(
    type('unknown').describe(
      'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
    ),
  ),
  'SchemaChangePolicy?': type(DirectSchemaChangePolicySchema).and(
    type('unknown').describe('A policy that specifies update behavior for the crawler.'),
  ),
}).describe('Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.')

export type S3GlueParquetTargetSchema = typeof S3GlueParquetTargetSchema.infer

export const TargetFormatSchema = type(
  "'json' | 'csv' | 'avro' | 'orc' | 'parquet' | 'hudi' | 'delta'",
)

export type TargetFormatSchema = typeof TargetFormatSchema.infer

export const S3DirectTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  'PartitionKeys?': type(GlueStudioPathListSchema).and(
    type('unknown').describe('Specifies native partitioning using a sequence of keys.'),
  ),
  Path: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('A single Amazon S3 path to write to.'),
  ),
  'Compression?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
    ),
  ),
  Format: type(TargetFormatSchema).and(
    type('unknown').describe('Specifies the data output format for the target.'),
  ),
  'SchemaChangePolicy?': type(DirectSchemaChangePolicySchema).and(
    type('unknown').describe('A policy that specifies update behavior for the crawler.'),
  ),
}).describe('Specifies a data target that writes to Amazon S3.')

export type S3DirectTargetSchema = typeof S3DirectTargetSchema.infer

export const MappingsSchema = scope({
  EnclosedInStringPropertySchema: EnclosedInStringPropertySchema,
  EnclosedInStringPropertiesSchema: EnclosedInStringPropertiesSchema,
  BoxedBooleanSchema: BoxedBooleanSchema,
  MappingsSchema: 'MappingSchema[]',
  MappingSchema: [
    {
      'ToKey?': [
        'EnclosedInStringPropertySchema',
        '&',
        [
          'unknown',
          '@',
          'After the apply mapping, what the name of the column should be. Can be the same as <code>FromPath</code>.',
        ],
      ],
      'FromPath?': [
        'EnclosedInStringPropertiesSchema',
        '&',
        ['unknown', '@', 'The table or column to be modified.'],
      ],
      'FromType?': [
        'EnclosedInStringPropertySchema',
        '&',
        ['unknown', '@', 'The type of the data to be modified.'],
      ],
      'ToType?': [
        'EnclosedInStringPropertySchema',
        '&',
        ['unknown', '@', 'The data type that the data is to be modified to.'],
      ],
      'Dropped?': [
        'BoxedBooleanSchema',
        '&',
        ['unknown', '@', 'If true, then the column is removed.'],
      ],
      'Children?': [
        'MappingsSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Only applicable to nested data structures. If you want to change the parent structure, but also one of its children, you can fill out this data strucutre. It is also <code>Mapping</code>, but its <code>FromPath</code> will be the parent\'s <code>FromPath</code> plus the <code>FromPath</code> from this structure.</p> <p>For the children part, suppose you have the structure:</p> <p> <code>{ "FromPath": "OuterStructure", "ToKey": "OuterStructure", "ToType": "Struct", "Dropped": false, "Chidlren": [{ "FromPath": "inner", "ToKey": "inner", "ToType": "Double", "Dropped": false, }] }</code> </p> <p>You can specify a <code>Mapping</code> that looks like:</p> <p> <code>{ "FromPath": "OuterStructure", "ToKey": "OuterStructure", "ToType": "Struct", "Dropped": false, "Chidlren": [{ "FromPath": "inner", "ToKey": "inner", "ToType": "Double", "Dropped": false, }] }</code> </p>',
        ],
      ],
    },
    '@',
    'Specifies the mapping of data property keys.',
  ],
}).export().MappingsSchema

export type MappingsSchema = typeof MappingsSchema.infer

export const MappingSchema = scope({
  EnclosedInStringPropertySchema: EnclosedInStringPropertySchema,
  EnclosedInStringPropertiesSchema: EnclosedInStringPropertiesSchema,
  BoxedBooleanSchema: BoxedBooleanSchema,
  MappingsSchema: 'MappingSchema[]',
  MappingSchema: [
    {
      'ToKey?': [
        'EnclosedInStringPropertySchema',
        '&',
        [
          'unknown',
          '@',
          'After the apply mapping, what the name of the column should be. Can be the same as <code>FromPath</code>.',
        ],
      ],
      'FromPath?': [
        'EnclosedInStringPropertiesSchema',
        '&',
        ['unknown', '@', 'The table or column to be modified.'],
      ],
      'FromType?': [
        'EnclosedInStringPropertySchema',
        '&',
        ['unknown', '@', 'The type of the data to be modified.'],
      ],
      'ToType?': [
        'EnclosedInStringPropertySchema',
        '&',
        ['unknown', '@', 'The data type that the data is to be modified to.'],
      ],
      'Dropped?': [
        'BoxedBooleanSchema',
        '&',
        ['unknown', '@', 'If true, then the column is removed.'],
      ],
      'Children?': [
        'MappingsSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Only applicable to nested data structures. If you want to change the parent structure, but also one of its children, you can fill out this data strucutre. It is also <code>Mapping</code>, but its <code>FromPath</code> will be the parent\'s <code>FromPath</code> plus the <code>FromPath</code> from this structure.</p> <p>For the children part, suppose you have the structure:</p> <p> <code>{ "FromPath": "OuterStructure", "ToKey": "OuterStructure", "ToType": "Struct", "Dropped": false, "Chidlren": [{ "FromPath": "inner", "ToKey": "inner", "ToType": "Double", "Dropped": false, }] }</code> </p> <p>You can specify a <code>Mapping</code> that looks like:</p> <p> <code>{ "FromPath": "OuterStructure", "ToKey": "OuterStructure", "ToType": "Struct", "Dropped": false, "Chidlren": [{ "FromPath": "inner", "ToKey": "inner", "ToType": "Double", "Dropped": false, }] }</code> </p>',
        ],
      ],
    },
    '@',
    'Specifies the mapping of data property keys.',
  ],
}).export().MappingSchema

export type MappingSchema = typeof MappingSchema.infer

export const ApplyMappingSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  Mapping: type(MappingsSchema).and(
    type('unknown').describe(
      'Specifies the mapping of data property keys in the data source to data property keys in the data target.',
    ),
  ),
}).describe(
  'Specifies a transform that maps data property keys in the data source to data property keys in the data target. You can rename keys, modify the data types for keys, and choose which keys to drop from the dataset.',
)

export type ApplyMappingSchema = typeof ApplyMappingSchema.infer

export const SelectFieldsSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  Paths: type(GlueStudioPathListSchema).and(
    type('unknown').describe('A JSON path to a variable in the data structure.'),
  ),
}).describe('Specifies a transform that chooses the data property keys that you want to keep.')

export type SelectFieldsSchema = typeof SelectFieldsSchema.infer

export const DropFieldsSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  Paths: type(GlueStudioPathListSchema).and(
    type('unknown').describe('A JSON path to a variable in the data structure.'),
  ),
}).describe('Specifies a transform that chooses the data property keys that you want to drop.')

export type DropFieldsSchema = typeof DropFieldsSchema.infer

export const RenameFieldSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  SourcePath: type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe(
      'A JSON path to a variable in the data structure for the source data.',
    ),
  ),
  TargetPath: type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe(
      'A JSON path to a variable in the data structure for the target data.',
    ),
  ),
}).describe('Specifies a transform that renames a single data property key.')

export type RenameFieldSchema = typeof RenameFieldSchema.infer

export const TopkSchema = type('number.integer >= 0 & number.integer <= 100')

export type TopkSchema = typeof TopkSchema.infer

export const ProbSchema = type('number >= 0 & number <= 1')

export type ProbSchema = typeof ProbSchema.infer

export const SpigotSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  Path: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'A path in Amazon S3 where the transform will write a subset of records from the dataset to a JSON file in an Amazon S3 bucket.',
    ),
  ),
  'Topk?': type(TopkSchema).and(
    type('unknown').describe(
      'Specifies a number of records to write starting from the beginning of the dataset.',
    ),
  ),
  'Prob?': type(ProbSchema).and(
    type('unknown').describe(
      'The probability (a decimal value with a maximum value of 1) of picking any given record. A value of 1 indicates that each row read from the dataset should be included in the sample output.',
    ),
  ),
}).describe('Specifies a transform that writes samples of the data to an Amazon S3 bucket.')

export type SpigotSchema = typeof SpigotSchema.infer

export const TwoInputsSchema = type(type(NodeIdSchema).array()).and(type('unknown[] == 2'))

export type TwoInputsSchema = typeof TwoInputsSchema.infer

export const JoinTypeSchema = type(
  "'equijoin' | 'left' | 'right' | 'outer' | 'leftsemi' | 'leftanti'",
)

export type JoinTypeSchema = typeof JoinTypeSchema.infer

export const JoinColumnSchema = type({
  From: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The column to be joined.'),
  ),
  Keys: type(GlueStudioPathListSchema).and(
    type('unknown').describe('The key of the column to be joined.'),
  ),
}).describe('Specifies a column to be joined.')

export type JoinColumnSchema = typeof JoinColumnSchema.infer

export const JoinColumnsSchema = type(type(JoinColumnSchema).array()).and(type('unknown[] == 2'))

export type JoinColumnsSchema = typeof JoinColumnsSchema.infer

export const JoinSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(TwoInputsSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  JoinType: type(JoinTypeSchema).and(
    type('unknown').describe('Specifies the type of join to be performed on the datasets.'),
  ),
  Columns: type(JoinColumnsSchema).and(
    type('unknown').describe('A list of the two columns to be joined.'),
  ),
}).describe(
  'Specifies a transform that joins two datasets into one dataset using a comparison phrase on the specified data property keys. You can use inner, outer, left, right, left semi, and left anti joins.',
)

export type JoinSchema = typeof JoinSchema.infer

export const SplitFieldsSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  Paths: type(GlueStudioPathListSchema).and(
    type('unknown').describe('A JSON path to a variable in the data structure.'),
  ),
}).describe(
  'Specifies a transform that splits data property keys into two <code>DynamicFrames</code>. The output is a collection of <code>DynamicFrames</code>: one with selected data property keys, and one with the remaining data property keys.',
)

export type SplitFieldsSchema = typeof SplitFieldsSchema.infer

export const NonNegativeIntSchema = type('number.integer >= 0')

export type NonNegativeIntSchema = typeof NonNegativeIntSchema.infer

export const SelectFromCollectionSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  Index: type(NonNegativeIntSchema).and(
    type('unknown').describe('The index for the DynamicFrame to be selected.'),
  ),
}).describe(
  'Specifies a transform that chooses one <code>DynamicFrame</code> from a collection of <code>DynamicFrames</code>. The output is the selected <code>DynamicFrame</code> ',
)

export type SelectFromCollectionSchema = typeof SelectFromCollectionSchema.infer

export const FillMissingValuesSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  ImputedPath: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'A JSON path to a variable in the data structure for the dataset that is imputed.',
    ),
  ),
  'FilledPath?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'A JSON path to a variable in the data structure for the dataset that is filled.',
    ),
  ),
}).describe(
  'Specifies a transform that locates records in the dataset that have missing values and adds a new field with a value determined by imputation. The input data set is used to train the machine learning model that determines what the missing value should be.',
)

export type FillMissingValuesSchema = typeof FillMissingValuesSchema.infer

export const FilterLogicalOperatorSchema = type("'AND' | 'OR'")

export type FilterLogicalOperatorSchema = typeof FilterLogicalOperatorSchema.infer

export const FilterOperationSchema = type("'EQ' | 'LT' | 'GT' | 'LTE' | 'GTE' | 'REGEX' | 'ISNULL'")

export type FilterOperationSchema = typeof FilterOperationSchema.infer

export const FilterValueTypeSchema = type("'COLUMNEXTRACTED' | 'CONSTANT'")

export type FilterValueTypeSchema = typeof FilterValueTypeSchema.infer

export const FilterValueSchema = type({
  Type: type(FilterValueTypeSchema).and(type('unknown').describe('The type of filter value.')),
  Value: type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe('The value to be associated.'),
  ),
}).describe('Represents a single entry in the list of values for a <code>FilterExpression</code>. ')

export type FilterValueSchema = typeof FilterValueSchema.infer

export const FilterValuesSchema = type(FilterValueSchema).array()

export type FilterValuesSchema = typeof FilterValuesSchema.infer

export const FilterExpressionSchema = type({
  Operation: type(FilterOperationSchema).and(
    type('unknown').describe('The type of operation to perform in the expression.'),
  ),
  'Negated?': type(BoxedBooleanSchema).and(
    type('unknown').describe('Whether the expression is to be negated.'),
  ),
  Values: type(FilterValuesSchema).and(type('unknown').describe('A list of filter values.')),
}).describe('Specifies a filter expression.')

export type FilterExpressionSchema = typeof FilterExpressionSchema.infer

export const FilterExpressionsSchema = type(FilterExpressionSchema).array()

export type FilterExpressionsSchema = typeof FilterExpressionsSchema.infer

export const FilterSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  LogicalOperator: type(FilterLogicalOperatorSchema).and(
    type('unknown').describe(
      'The operator used to filter rows by comparing the key value to a specified value.',
    ),
  ),
  Filters: type(FilterExpressionsSchema).and(
    type('unknown').describe('Specifies a filter expression.'),
  ),
}).describe('Specifies a transform that splits a dataset into two, based on a filter condition.')

export type FilterSchema = typeof FilterSchema.infer

export const ManyInputsSchema = type(type(NodeIdSchema).array()).and(type('unknown[] >= 1'))

export type ManyInputsSchema = typeof ManyInputsSchema.infer

export const ExtendedStringSchema = type('string').and(/[\s\S]*/)

export type ExtendedStringSchema = typeof ExtendedStringSchema.infer

export const CustomCodeSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(ManyInputsSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  Code: type(ExtendedStringSchema).and(
    type('unknown').describe('The custom code that is used to perform the data transformation.'),
  ),
  ClassName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name defined for the custom code node class.'),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the custom code transform.'),
  ),
}).describe(
  'Specifies a transform that uses custom code you provide to perform the data transformation. The output is a collection of DynamicFrames.',
)

export type CustomCodeSchema = typeof CustomCodeSchema.infer

export const SqlAliasSchema = type({
  From: type(NodeIdSchema).and(type('unknown').describe('A table, or a column in a table.')),
  Alias: type(EnclosedInStringPropertyWithQuoteSchema).and(
    type('unknown').describe('A temporary name given to a table, or a column in a table.'),
  ),
}).describe('Represents a single entry in the list of values for <code>SqlAliases</code>. ')

export type SqlAliasSchema = typeof SqlAliasSchema.infer

export const SqlAliasesSchema = type(SqlAliasSchema).array()

export type SqlAliasesSchema = typeof SqlAliasesSchema.infer

export const SparkSQLSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(ManyInputsSchema).and(
    type('unknown').describe(
      'The data inputs identified by their node names. You can associate a table name with each input node to use in the SQL query. The name you choose must meet the Spark SQL naming restrictions.',
    ),
  ),
  SqlQuery: type(SqlQuerySchema).and(
    type('unknown').describe(
      'A SQL query that must use Spark SQL syntax and return a single data set.',
    ),
  ),
  SqlAliases: type(SqlAliasesSchema).and(
    type('unknown').describe(
      '<p>A list of aliases. An alias allows you to specify what name to use in the SQL for a given input. For example, you have a datasource named "MyDataSource". If you specify <code>From</code> as MyDataSource, and <code>Alias</code> as SqlName, then in your SQL you can do:</p> <p> <code>select * from SqlName</code> </p> <p>and that gets data from MyDataSource.</p>',
    ),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the SparkSQL transform.'),
  ),
}).describe(
  'Specifies a transform where you enter a SQL query using Spark SQL syntax to transform the data. The output is a single <code>DynamicFrame</code>.',
)

export type SparkSQLSchema = typeof SparkSQLSchema.infer

export const BoxedPositiveIntSchema = type('number.integer >= 0')

export type BoxedPositiveIntSchema = typeof BoxedPositiveIntSchema.infer

export const StartingPositionSchema = type("'latest' | 'trim_horizon' | 'earliest' | 'timestamp'")

export type StartingPositionSchema = typeof StartingPositionSchema.infer

export const Iso8601DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Iso8601DateTimeSchema = typeof Iso8601DateTimeSchema.infer

export const KinesisStreamingSourceOptionsSchema = type({
  'EndpointUrl?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The URL of the Kinesis endpoint.'),
  ),
  'StreamName?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the Kinesis data stream.'),
  ),
  'Classification?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('An optional classification.'),
  ),
  'Delimiter?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('Specifies the delimiter character.'),
  ),
  'StartingPosition?': type(StartingPositionSchema).and(
    type('unknown').describe(
      '<p>The starting position in the Kinesis data stream to read data from. The possible values are <code>"latest"</code>, <code>"trim_horizon"</code>, <code>"earliest"</code>, or a timestamp string in UTC format in the pattern <code>yyyy-mm-ddTHH:MM:SSZ</code> (where <code>Z</code> represents a UTC timezone offset with a +/-. For example: "2023-04-04T08:00:00-04:00"). The default value is <code>"latest"</code>.</p> <p>Note: Using a value that is a timestamp string in UTC format for "startingPosition" is supported only for Glue version 4.0 or later.</p>',
    ),
  ),
  'MaxFetchTimeInMs?': type(BoxedNonNegativeLongSchema).and(
    type('unknown').describe(
      'The maximum time spent in the job executor to fetch a record from the Kinesis data stream per shard, specified in milliseconds (ms). The default value is <code>1000</code>.',
    ),
  ),
  'MaxFetchRecordsPerShard?': type(BoxedNonNegativeLongSchema).and(
    type('unknown').describe(
      'The maximum number of records to fetch per shard in the Kinesis data stream. The default value is <code>100000</code>.',
    ),
  ),
  'MaxRecordPerRead?': type(BoxedNonNegativeLongSchema).and(
    type('unknown').describe(
      'The maximum number of records to fetch from the Kinesis data stream in each getRecords operation. The default value is <code>10000</code>.',
    ),
  ),
  'AddIdleTimeBetweenReads?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Adds a time delay between two consecutive getRecords operations. The default value is <code>"False"</code>. This option is only configurable for Glue version 2.0 and above.',
    ),
  ),
  'IdleTimeBetweenReadsInMs?': type(BoxedNonNegativeLongSchema).and(
    type('unknown').describe(
      'The minimum time delay between two consecutive getRecords operations, specified in ms. The default value is <code>1000</code>. This option is only configurable for Glue version 2.0 and above.',
    ),
  ),
  'DescribeShardInterval?': type(BoxedNonNegativeLongSchema).and(
    type('unknown').describe(
      'The minimum time interval between two ListShards API calls for your script to consider resharding. The default value is <code>1s</code>.',
    ),
  ),
  'NumRetries?': type(BoxedNonNegativeIntSchema).and(
    type('unknown').describe(
      'The maximum number of retries for Kinesis Data Streams API requests. The default value is <code>3</code>.',
    ),
  ),
  'RetryIntervalMs?': type(BoxedNonNegativeLongSchema).and(
    type('unknown').describe(
      'The cool-off time period (specified in ms) before retrying the Kinesis Data Streams API call. The default value is <code>1000</code>.',
    ),
  ),
  'MaxRetryIntervalMs?': type(BoxedNonNegativeLongSchema).and(
    type('unknown').describe(
      'The maximum cool-off time period (specified in ms) between two retries of a Kinesis Data Streams API call. The default value is <code>10000</code>.',
    ),
  ),
  'AvoidEmptyBatches?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Avoids creating an empty microbatch job by checking for unread data in the Kinesis data stream before the batch is started. The default value is <code>"False"</code>.',
    ),
  ),
  'StreamArn?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Kinesis data stream.'),
  ),
  'RoleArn?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role to assume using AWS Security Token Service (AWS STS). This role must have permissions for describe or read record operations for the Kinesis data stream. You must use this parameter when accessing a data stream in a different account. Used in conjunction with <code>"awsSTSSessionName"</code>.',
    ),
  ),
  'RoleSessionName?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'An identifier for the session assuming the role using AWS STS. You must use this parameter when accessing a data stream in a different account. Used in conjunction with <code>"awsSTSRoleARN"</code>.',
    ),
  ),
  'AddRecordTimestamp?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      "When this option is set to 'true', the data output will contain an additional column named \"__src_timestamp\" that indicates the time when the corresponding record received by the stream. The default value is 'false'. This option is supported in Glue version 4.0 or later.",
    ),
  ),
  'EmitConsumerLagMetrics?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      "When this option is set to 'true', for each batch, it will emit the metrics for the duration between the oldest record received by the stream and the time it arrives in Glue to CloudWatch. The metric's name is \"glue.driver.streaming.maxConsumerLagInMs\". The default value is 'false'. This option is supported in Glue version 4.0 or later.",
    ),
  ),
  'StartingTimestamp?': type(Iso8601DateTimeSchema).and(
    type('unknown').describe(
      'The timestamp of the record in the Kinesis data stream to start reading data from. The possible values are a timestamp string in UTC format of the pattern <code>yyyy-mm-ddTHH:MM:SSZ</code> (where Z represents a UTC timezone offset with a +/-. For example: "2023-04-04T08:00:00+08:00"). ',
    ),
  ),
}).describe('Additional options for the Amazon Kinesis streaming data source.')

export type KinesisStreamingSourceOptionsSchema = typeof KinesisStreamingSourceOptionsSchema.infer

export const PollingTimeSchema = type('number.integer >= 10')

export type PollingTimeSchema = typeof PollingTimeSchema.infer

export const PositiveLongSchema = type('number.integer >= 1')

export type PositiveLongSchema = typeof PositiveLongSchema.infer

export const StreamingDataPreviewOptionsSchema = type({
  'PollingTime?': type(PollingTimeSchema).and(
    type('unknown').describe('The polling time in milliseconds.'),
  ),
  'RecordPollingLimit?': type(PositiveLongSchema).and(
    type('unknown').describe('The limit to the number of records polled.'),
  ),
}).describe('Specifies options related to data preview for viewing a sample of your data.')

export type StreamingDataPreviewOptionsSchema = typeof StreamingDataPreviewOptionsSchema.infer

export const DirectKinesisSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data source.')),
  'WindowSize?': type(BoxedPositiveIntSchema).and(
    type('unknown').describe('The amount of time to spend processing each micro batch.'),
  ),
  'DetectSchema?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Whether to automatically determine the schema from the incoming data.',
    ),
  ),
  'StreamingOptions?': type(KinesisStreamingSourceOptionsSchema).and(
    type('unknown').describe('Additional options for the Kinesis streaming data source.'),
  ),
  'DataPreviewOptions?': type(StreamingDataPreviewOptionsSchema).and(
    type('unknown').describe('Additional options for data preview.'),
  ),
}).describe('Specifies a direct Amazon Kinesis data source.')

export type DirectKinesisSourceSchema = typeof DirectKinesisSourceSchema.infer

export const KafkaStreamingSourceOptionsSchema = type({
  'BootstrapServers?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'A list of bootstrap server URLs, for example, as <code>b-1.vpc-test-2.o4q88o.c6.kafka.us-east-1.amazonaws.com:9094</code>. This option must be specified in the API call or defined in the table metadata in the Data Catalog.',
    ),
  ),
  'SecurityProtocol?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The protocol used to communicate with brokers. The possible values are <code>"SSL"</code> or <code>"PLAINTEXT"</code>.',
    ),
  ),
  'ConnectionName?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the connection.'),
  ),
  'TopicName?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The topic name as specified in Apache Kafka. You must specify at least one of <code>"topicName"</code>, <code>"assign"</code> or <code>"subscribePattern"</code>.',
    ),
  ),
  'Assign?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The specific <code>TopicPartitions</code> to consume. You must specify at least one of <code>"topicName"</code>, <code>"assign"</code> or <code>"subscribePattern"</code>.',
    ),
  ),
  'SubscribePattern?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'A Java regex string that identifies the topic list to subscribe to. You must specify at least one of <code>"topicName"</code>, <code>"assign"</code> or <code>"subscribePattern"</code>.',
    ),
  ),
  'Classification?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('An optional classification.'),
  ),
  'Delimiter?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('Specifies the delimiter character.'),
  ),
  'StartingOffsets?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The starting position in the Kafka topic to read data from. The possible values are <code>"earliest"</code> or <code>"latest"</code>. The default value is <code>"latest"</code>.',
    ),
  ),
  'EndingOffsets?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The end point when a batch query is ended. Possible values are either <code>"latest"</code> or a JSON string that specifies an ending offset for each <code>TopicPartition</code>.',
    ),
  ),
  'PollTimeoutMs?': type(BoxedNonNegativeLongSchema).and(
    type('unknown').describe(
      'The timeout in milliseconds to poll data from Kafka in Spark job executors. The default value is <code>512</code>.',
    ),
  ),
  'NumRetries?': type(BoxedNonNegativeIntSchema).and(
    type('unknown').describe(
      'The number of times to retry before failing to fetch Kafka offsets. The default value is <code>3</code>.',
    ),
  ),
  'RetryIntervalMs?': type(BoxedNonNegativeLongSchema).and(
    type('unknown').describe(
      'The time in milliseconds to wait before retrying to fetch Kafka offsets. The default value is <code>10</code>.',
    ),
  ),
  'MaxOffsetsPerTrigger?': type(BoxedNonNegativeLongSchema).and(
    type('unknown').describe(
      'The rate limit on the maximum number of offsets that are processed per trigger interval. The specified total number of offsets is proportionally split across <code>topicPartitions</code> of different volumes. The default value is null, which means that the consumer reads all offsets until the known latest offset.',
    ),
  ),
  'MinPartitions?': type(BoxedNonNegativeIntSchema).and(
    type('unknown').describe(
      'The desired minimum number of partitions to read from Kafka. The default value is null, which means that the number of spark partitions is equal to the number of Kafka partitions.',
    ),
  ),
  'IncludeHeaders?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Whether to include the Kafka headers. When the option is set to "true", the data output will contain an additional column named "glue_streaming_kafka_headers" with type <code>Array[Struct(key: String, value: String)]</code>. The default value is "false". This option is available in Glue version 3.0 or later only.',
    ),
  ),
  'AddRecordTimestamp?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      "When this option is set to 'true', the data output will contain an additional column named \"__src_timestamp\" that indicates the time when the corresponding record received by the topic. The default value is 'false'. This option is supported in Glue version 4.0 or later.",
    ),
  ),
  'EmitConsumerLagMetrics?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      "When this option is set to 'true', for each batch, it will emit the metrics for the duration between the oldest record received by the topic and the time it arrives in Glue to CloudWatch. The metric's name is \"glue.driver.streaming.maxConsumerLagInMs\". The default value is 'false'. This option is supported in Glue version 4.0 or later.",
    ),
  ),
  'StartingTimestamp?': type(Iso8601DateTimeSchema).and(
    type('unknown').describe(
      '<p>The timestamp of the record in the Kafka topic to start reading data from. The possible values are a timestamp string in UTC format of the pattern <code>yyyy-mm-ddTHH:MM:SSZ</code> (where Z represents a UTC timezone offset with a +/-. For example: "2023-04-04T08:00:00+08:00"). </p> <p>Only one of <code>StartingTimestamp</code> or <code>StartingOffsets</code> must be set.</p>',
    ),
  ),
}).describe('Additional options for streaming.')

export type KafkaStreamingSourceOptionsSchema = typeof KafkaStreamingSourceOptionsSchema.infer

export const DirectKafkaSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data store.')),
  'StreamingOptions?': type(KafkaStreamingSourceOptionsSchema).and(
    type('unknown').describe('Specifies the streaming options.'),
  ),
  'WindowSize?': type(BoxedPositiveIntSchema).and(
    type('unknown').describe('The amount of time to spend processing each micro batch.'),
  ),
  'DetectSchema?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Whether to automatically determine the schema from the incoming data.',
    ),
  ),
  'DataPreviewOptions?': type(StreamingDataPreviewOptionsSchema).and(
    type('unknown').describe(
      'Specifies options related to data preview for viewing a sample of your data.',
    ),
  ),
}).describe('Specifies an Apache Kafka data store.')

export type DirectKafkaSourceSchema = typeof DirectKafkaSourceSchema.infer

export const CatalogKinesisSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data source.')),
  'WindowSize?': type(BoxedPositiveIntSchema).and(
    type('unknown').describe('The amount of time to spend processing each micro batch.'),
  ),
  'DetectSchema?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Whether to automatically determine the schema from the incoming data.',
    ),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to read from.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to read from.'),
  ),
  'StreamingOptions?': type(KinesisStreamingSourceOptionsSchema).and(
    type('unknown').describe('Additional options for the Kinesis streaming data source.'),
  ),
  'DataPreviewOptions?': type(StreamingDataPreviewOptionsSchema).and(
    type('unknown').describe('Additional options for data preview.'),
  ),
}).describe('Specifies a Kinesis data source in the Glue Data Catalog.')

export type CatalogKinesisSourceSchema = typeof CatalogKinesisSourceSchema.infer

export const CatalogKafkaSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data store.')),
  'WindowSize?': type(BoxedPositiveIntSchema).and(
    type('unknown').describe('The amount of time to spend processing each micro batch.'),
  ),
  'DetectSchema?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Whether to automatically determine the schema from the incoming data.',
    ),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to read from.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to read from.'),
  ),
  'StreamingOptions?': type(KafkaStreamingSourceOptionsSchema).and(
    type('unknown').describe('Specifies the streaming options.'),
  ),
  'DataPreviewOptions?': type(StreamingDataPreviewOptionsSchema).and(
    type('unknown').describe(
      'Specifies options related to data preview for viewing a sample of your data.',
    ),
  ),
}).describe('Specifies an Apache Kafka data store in the Data Catalog.')

export type CatalogKafkaSourceSchema = typeof CatalogKafkaSourceSchema.infer

export const NullCheckBoxListSchema = type({
  'IsEmpty?': type(BoxedBooleanSchema).and(
    type('unknown').describe('Specifies that an empty string is considered as a null value.'),
  ),
  'IsNullString?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      "Specifies that a value spelling out the word 'null' is considered as a null value.",
    ),
  ),
  'IsNegOne?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Specifies that an integer value of -1 is considered as a null value.',
    ),
  ),
}).describe('Represents whether certain values are recognized as null values for removal.')

export type NullCheckBoxListSchema = typeof NullCheckBoxListSchema.infer

export const GenericLimitedStringSchema = type('string').and(/[A-Za-z0-9_-]*/)

export type GenericLimitedStringSchema = typeof GenericLimitedStringSchema.infer

export const DatatypeSchema = type({
  Id: type(GenericLimitedStringSchema).and(type('unknown').describe('The datatype of the value.')),
  Label: type(GenericLimitedStringSchema).and(
    type('unknown').describe('A label assigned to the datatype.'),
  ),
}).describe('A structure representing the datatype of the value.')

export type DatatypeSchema = typeof DatatypeSchema.infer

export const NullValueFieldSchema = type({
  Value: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The value of the null placeholder.'),
  ),
  Datatype: type(DatatypeSchema).and(type('unknown').describe('The datatype of the value.')),
}).describe(
  'Represents a custom null value such as a zeros or other value being used as a null placeholder unique to the dataset.',
)

export type NullValueFieldSchema = typeof NullValueFieldSchema.infer

export const NullValueFieldsSchema = type(type(NullValueFieldSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type NullValueFieldsSchema = typeof NullValueFieldsSchema.infer

export const DropNullFieldsSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  'NullCheckBoxList?': type(NullCheckBoxListSchema).and(
    type('unknown').describe(
      'A structure that represents whether certain values are recognized as null values for removal.',
    ),
  ),
  'NullTextList?': type(NullValueFieldsSchema).and(
    type('unknown').describe(
      '<p>A structure that specifies a list of NullValueField structures that represent a custom null value such as zero or other value being used as a null placeholder unique to the dataset.</p> <p>The <code>DropNullFields</code> transform removes custom null values only if both the value of the null placeholder and the datatype match the data.</p>',
    ),
  ),
}).describe(
  'Specifies a transform that removes columns from the dataset if all values in the column are \'null\'. By default, Glue Studio will recognize null objects, but some values such as empty strings, strings that are "null", -1 integers or other placeholders such as zeros, are not automatically recognized as nulls.',
)

export type DropNullFieldsSchema = typeof DropNullFieldsSchema.infer

export const MergeSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(TwoInputsSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  Source: type(NodeIdSchema).and(
    type('unknown').describe(
      'The source <code>DynamicFrame</code> that will be merged with a staging <code>DynamicFrame</code>.',
    ),
  ),
  PrimaryKeys: type(GlueStudioPathListSchema).and(
    type('unknown').describe(
      'The list of primary key fields to match records from the source and staging dynamic frames.',
    ),
  ),
}).describe(
  'Specifies a transform that merges a <code>DynamicFrame</code> with a staging <code>DynamicFrame</code> based on the specified primary keys to identify records. Duplicate records (records with the same primary keys) are not de-duplicated. ',
)

export type MergeSchema = typeof MergeSchema.infer

export const UnionTypeSchema = type("'ALL' | 'DISTINCT'")

export type UnionTypeSchema = typeof UnionTypeSchema.infer

export const UnionSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(TwoInputsSchema).and(
    type('unknown').describe('The node ID inputs to the transform.'),
  ),
  UnionType: type(UnionTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates the type of Union transform. </p> <p>Specify <code>ALL</code> to join all rows from data sources to the resulting DynamicFrame. The resulting union does not remove duplicate rows.</p> <p>Specify <code>DISTINCT</code> to remove duplicate rows in the resulting DynamicFrame.</p>',
    ),
  ),
}).describe(
  'Specifies a transform that combines the rows from two or more datasets into a single result.',
)

export type UnionSchema = typeof UnionSchema.infer

export const PiiTypeSchema = type("'RowAudit' | 'RowMasking' | 'ColumnAudit' | 'ColumnMasking'")

export type PiiTypeSchema = typeof PiiTypeSchema.infer

export const BoxedDoubleFractionSchema = type('number >= 0 & number <= 1')

export type BoxedDoubleFractionSchema = typeof BoxedDoubleFractionSchema.infer

export const MaskValueSchema = type('string')
  .and(/[*A-Za-z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MaskValueSchema = typeof MaskValueSchema.infer

export const PIIDetectionSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The node ID inputs to the transform.'),
  ),
  PiiType: type(PiiTypeSchema).and(
    type('unknown').describe('Indicates the type of PIIDetection transform. '),
  ),
  EntityTypesToDetect: type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe(
      '<p>Indicates the types of entities the PIIDetection transform will identify as PII data. </p> <p> PII type entities include: PERSON_NAME, DATE, USA_SNN, EMAIL, USA_ITIN, USA_PASSPORT_NUMBER, PHONE_NUMBER, BANK_ACCOUNT, IP_ADDRESS, MAC_ADDRESS, USA_CPT_CODE, USA_HCPCS_CODE, USA_NATIONAL_DRUG_CODE, USA_MEDICARE_BENEFICIARY_IDENTIFIER, USA_HEALTH_INSURANCE_CLAIM_NUMBER,CREDIT_CARD,USA_NATIONAL_PROVIDER_IDENTIFIER,USA_DEA_NUMBER,USA_DRIVING_LICENSE </p>',
    ),
  ),
  'OutputColumnName?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'Indicates the output column name that will contain any entity type detected in that row. ',
    ),
  ),
  'SampleFraction?': type(BoxedDoubleFractionSchema).and(
    type('unknown').describe(
      'Indicates the fraction of the data to sample when scanning for PII entities. ',
    ),
  ),
  'ThresholdFraction?': type(BoxedDoubleFractionSchema).and(
    type('unknown').describe(
      'Indicates the fraction of the data that must be met in order for a column to be identified as PII data. ',
    ),
  ),
  'MaskValue?': type(MaskValueSchema).and(
    type('unknown').describe('Indicates the value that will replace the detected entity. '),
  ),
}).describe('Specifies a transform that identifies, removes or masks PII data.')

export type PIIDetectionSchema = typeof PIIDetectionSchema.infer

export const AggFunctionSchema = type(
  "'avg' | 'countDistinct' | 'count' | 'first' | 'last' | 'kurtosis' | 'max' | 'min' | 'skewness' | 'stddev_samp' | 'stddev_pop' | 'sum' | 'sumDistinct' | 'var_samp' | 'var_pop'",
)

export type AggFunctionSchema = typeof AggFunctionSchema.infer

export const AggregateOperationSchema = type({
  Column: type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe(
      'Specifies the column on the data set on which the aggregation function will be applied.',
    ),
  ),
  AggFunc: type(AggFunctionSchema).and(
    type('unknown').describe(
      '<p>Specifies the aggregation function to apply.</p> <p>Possible aggregation functions include: avg countDistinct, count, first, last, kurtosis, max, min, skewness, stddev_samp, stddev_pop, sum, sumDistinct, var_samp, var_pop</p>',
    ),
  ),
}).describe(
  'Specifies the set of parameters needed to perform aggregation in the aggregate transform.',
)

export type AggregateOperationSchema = typeof AggregateOperationSchema.infer

export const AggregateOperationsSchema = type(type(AggregateOperationSchema).array()).and(
  type('1 <= unknown[] <= 30'),
)

export type AggregateOperationsSchema = typeof AggregateOperationsSchema.infer

export const AggregateSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe(
      'Specifies the fields and rows to use as inputs for the aggregate transform.',
    ),
  ),
  Groups: type(GlueStudioPathListSchema).and(
    type('unknown').describe('Specifies the fields to group by.'),
  ),
  Aggs: type(AggregateOperationsSchema).and(
    type('unknown').describe(
      'Specifies the aggregate functions to be performed on specified fields. ',
    ),
  ),
}).describe(
  'Specifies a transform that groups rows by chosen fields and computes the aggregated value by specified function.',
)

export type AggregateSchema = typeof AggregateSchema.infer

export const LimitedStringListSchema = type(GenericLimitedStringSchema).array()

export type LimitedStringListSchema = typeof LimitedStringListSchema.infer

export const LimitedPathListSchema = type(LimitedStringListSchema).array()

export type LimitedPathListSchema = typeof LimitedPathListSchema.infer

export const DropDuplicatesSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the transform node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The data inputs identified by their node names.'),
  ),
  'Columns?': type(LimitedPathListSchema).and(
    type('unknown').describe('The name of the columns to be merged or removed if repeating.'),
  ),
}).describe('Specifies a transform that removes rows of repeating data from a data set. ')

export type DropDuplicatesSchema = typeof DropDuplicatesSchema.infer

export const GovernedCatalogTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  'PartitionKeys?': type(GlueStudioPathListSchema).and(
    type('unknown').describe('Specifies native partitioning using a sequence of keys.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to write to.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to write to.'),
  ),
  'SchemaChangePolicy?': type(CatalogSchemaChangePolicySchema).and(
    type('unknown').describe('A policy that specifies update behavior for the governed catalog.'),
  ),
}).describe('Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.')

export type GovernedCatalogTargetSchema = typeof GovernedCatalogTargetSchema.infer

export const GovernedCatalogSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data store.')),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The database table to read from.'),
  ),
  'PartitionPredicate?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'Partitions satisfying this predicate are deleted. Files within the retention period in these partitions are not deleted. Set to <code>""</code> – empty by default.',
    ),
  ),
  'AdditionalOptions?': type(S3SourceAdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options.'),
  ),
}).describe('Specifies the data store in the governed Glue Data Catalog.')

export type GovernedCatalogSourceSchema = typeof GovernedCatalogSourceSchema.infer

export const MicrosoftSQLServerCatalogSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data source.')),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to read from.'),
  ),
}).describe('Specifies a Microsoft SQL server data source in the Glue Data Catalog.')

export type MicrosoftSQLServerCatalogSourceSchema =
  typeof MicrosoftSQLServerCatalogSourceSchema.infer

export const MySQLCatalogSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data source.')),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to read from.'),
  ),
}).describe('Specifies a MySQL data source in the Glue Data Catalog.')

export type MySQLCatalogSourceSchema = typeof MySQLCatalogSourceSchema.infer

export const OracleSQLCatalogSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data source.')),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to read from.'),
  ),
}).describe('Specifies an Oracle data source in the Glue Data Catalog.')

export type OracleSQLCatalogSourceSchema = typeof OracleSQLCatalogSourceSchema.infer

export const PostgreSQLCatalogSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data source.')),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to read from.'),
  ),
}).describe('Specifies a PostgresSQL data source in the Glue Data Catalog.')

export type PostgreSQLCatalogSourceSchema = typeof PostgreSQLCatalogSourceSchema.infer

export const MicrosoftSQLServerCatalogTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to write to.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to write to.'),
  ),
}).describe('Specifies a target that uses Microsoft SQL.')

export type MicrosoftSQLServerCatalogTargetSchema =
  typeof MicrosoftSQLServerCatalogTargetSchema.infer

export const MySQLCatalogTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to write to.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to write to.'),
  ),
}).describe('Specifies a target that uses MySQL.')

export type MySQLCatalogTargetSchema = typeof MySQLCatalogTargetSchema.infer

export const OracleSQLCatalogTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to write to.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to write to.'),
  ),
}).describe('Specifies a target that uses Oracle SQL.')

export type OracleSQLCatalogTargetSchema = typeof OracleSQLCatalogTargetSchema.infer

export const PostgreSQLCatalogTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to write to.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to write to.'),
  ),
}).describe('Specifies a target that uses Postgres SQL.')

export type PostgreSQLCatalogTargetSchema = typeof PostgreSQLCatalogTargetSchema.infer

export const ParamTypeSchema = type(
  "'str' | 'int' | 'float' | 'complex' | 'bool' | 'list' | 'null'",
)

export type ParamTypeSchema = typeof ParamTypeSchema.infer

export const TransformConfigParameterSchema = type({
  Name: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'Specifies the name of the parameter in the config file of the dynamic transform.',
    ),
  ),
  Type: type(ParamTypeSchema).and(
    type('unknown').describe(
      'Specifies the parameter type in the config file of the dynamic transform.',
    ),
  ),
  'ValidationRule?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'Specifies the validation rule in the config file of the dynamic transform.',
    ),
  ),
  'ValidationMessage?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'Specifies the validation message in the config file of the dynamic transform.',
    ),
  ),
  'Value?': type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe(
      'Specifies the value of the parameter in the config file of the dynamic transform.',
    ),
  ),
  'ListType?': type(ParamTypeSchema).and(
    type('unknown').describe(
      'Specifies the list type of the parameter in the config file of the dynamic transform.',
    ),
  ),
  'IsOptional?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the parameter is optional or not in the config file of the dynamic transform.',
    ),
  ),
}).describe('Specifies the parameters in the config file of the dynamic transform.')

export type TransformConfigParameterSchema = typeof TransformConfigParameterSchema.infer

export const TransformConfigParameterListSchema = type(TransformConfigParameterSchema).array()

export type TransformConfigParameterListSchema = typeof TransformConfigParameterListSchema.infer

export const DynamicTransformSchema = type({
  Name: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('Specifies the name of the dynamic transform.'),
  ),
  TransformName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'Specifies the name of the dynamic transform as it appears in the Glue Studio visual editor.',
    ),
  ),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('Specifies the inputs for the dynamic transform that are required.'),
  ),
  'Parameters?': type(TransformConfigParameterListSchema).and(
    type('unknown').describe('Specifies the parameters of the dynamic transform.'),
  ),
  FunctionName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('Specifies the name of the function of the dynamic transform.'),
  ),
  Path: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'Specifies the path of the dynamic transform source and config files.',
    ),
  ),
  'Version?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('This field is not used and will be deprecated in future release.'),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the dynamic transform.'),
  ),
}).describe('Specifies the set of parameters needed to perform the dynamic transform.')

export type DynamicTransformSchema = typeof DynamicTransformSchema.infer

export const DQDLStringSchema = type('string')
  .and(/([\u0020-\u007E\r\s\n])*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))

export type DQDLStringSchema = typeof DQDLStringSchema.infer

export const DQTransformOutputSchema = type("'PrimaryInput' | 'EvaluationResults'")

export type DQTransformOutputSchema = typeof DQTransformOutputSchema.infer

export const DQResultsPublishingOptionsSchema = type({
  'EvaluationContext?': type(GenericLimitedStringSchema).and(
    type('unknown').describe('The context of the evaluation.'),
  ),
  'ResultsS3Prefix?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The Amazon S3 prefix prepended to the results.'),
  ),
  'CloudWatchMetricsEnabled?': type(BoxedBooleanSchema).and(
    type('unknown').describe('Enable metrics for your data quality results.'),
  ),
  'ResultsPublishingEnabled?': type(BoxedBooleanSchema).and(
    type('unknown').describe('Enable publishing for your data quality results.'),
  ),
}).describe('Options to configure how your data quality evaluation results are published.')

export type DQResultsPublishingOptionsSchema = typeof DQResultsPublishingOptionsSchema.infer

export const DQStopJobOnFailureTimingSchema = type("'Immediate' | 'AfterDataLoad'")

export type DQStopJobOnFailureTimingSchema = typeof DQStopJobOnFailureTimingSchema.infer

export const DQStopJobOnFailureOptionsSchema = type({
  'StopJobOnFailureTiming?': type(DQStopJobOnFailureTimingSchema).and(
    type('unknown').describe(
      'When to stop job if your data quality evaluation fails. Options are Immediate or AfterDataLoad.',
    ),
  ),
}).describe('Options to configure how your job will stop if your data quality evaluation fails.')

export type DQStopJobOnFailureOptionsSchema = typeof DQStopJobOnFailureOptionsSchema.infer

export const EvaluateDataQualitySchema = type({
  Name: type(NodeNameSchema).and(
    type('unknown').describe('The name of the data quality evaluation.'),
  ),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The inputs of your data quality evaluation.'),
  ),
  Ruleset: type(DQDLStringSchema).and(
    type('unknown').describe('The ruleset for your data quality evaluation.'),
  ),
  'Output?': type(DQTransformOutputSchema).and(
    type('unknown').describe('The output of your data quality evaluation.'),
  ),
  'PublishingOptions?': type(DQResultsPublishingOptionsSchema).and(
    type('unknown').describe('Options to configure how your results are published.'),
  ),
  'StopJobOnFailureOptions?': type(DQStopJobOnFailureOptionsSchema).and(
    type('unknown').describe(
      'Options to configure how your job will stop if your data quality evaluation fails.',
    ),
  ),
}).describe('Specifies your data quality evaluation criteria.')

export type EvaluateDataQualitySchema = typeof EvaluateDataQualitySchema.infer

export const S3CatalogHudiSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the Hudi data source.')),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to read from.'),
  ),
  'AdditionalHudiOptions?': type(AdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options.'),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the Hudi source.'),
  ),
}).describe(
  'Specifies a Hudi data source that is registered in the Glue Data Catalog. The Hudi data source must be stored in Amazon S3.',
)

export type S3CatalogHudiSourceSchema = typeof S3CatalogHudiSourceSchema.infer

export const CatalogHudiSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the Hudi data source.')),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to read from.'),
  ),
  'AdditionalHudiOptions?': type(AdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options.'),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the Hudi source.'),
  ),
}).describe('Specifies a Hudi data source that is registered in the Glue Data Catalog.')

export type CatalogHudiSourceSchema = typeof CatalogHudiSourceSchema.infer

export const S3HudiSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the Hudi source.')),
  Paths: type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe('A list of the Amazon S3 paths to read from.'),
  ),
  'AdditionalHudiOptions?': type(AdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options.'),
  ),
  'AdditionalOptions?': type(S3DirectSourceAdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional options for the connector.'),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the Hudi source.'),
  ),
}).describe('Specifies a Hudi data source stored in Amazon S3.')

export type S3HudiSourceSchema = typeof S3HudiSourceSchema.infer

export const S3HudiCatalogTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  'PartitionKeys?': type(GlueStudioPathListSchema).and(
    type('unknown').describe('Specifies native partitioning using a sequence of keys.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to write to.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to write to.'),
  ),
  AdditionalOptions: type(AdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options for the connector.'),
  ),
  'SchemaChangePolicy?': type(CatalogSchemaChangePolicySchema).and(
    type('unknown').describe('A policy that specifies update behavior for the crawler.'),
  ),
}).describe('Specifies a target that writes to a Hudi data source in the Glue Data Catalog.')

export type S3HudiCatalogTargetSchema = typeof S3HudiCatalogTargetSchema.infer

export const HudiTargetCompressionTypeSchema = type("'gzip' | 'lzo' | 'uncompressed' | 'snappy'")

export type HudiTargetCompressionTypeSchema = typeof HudiTargetCompressionTypeSchema.infer

export const S3HudiDirectTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  Path: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The Amazon S3 path of your Hudi data source to write to.'),
  ),
  Compression: type(HudiTargetCompressionTypeSchema).and(
    type('unknown').describe(
      'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
    ),
  ),
  'PartitionKeys?': type(GlueStudioPathListSchema).and(
    type('unknown').describe('Specifies native partitioning using a sequence of keys.'),
  ),
  Format: type(TargetFormatSchema).and(
    type('unknown').describe('Specifies the data output format for the target.'),
  ),
  AdditionalOptions: type(AdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options for the connector.'),
  ),
  'SchemaChangePolicy?': type(DirectSchemaChangePolicySchema).and(
    type('unknown').describe('A policy that specifies update behavior for the crawler.'),
  ),
}).describe('Specifies a target that writes to a Hudi data source in Amazon S3.')

export type S3HudiDirectTargetSchema = typeof S3HudiDirectTargetSchema.infer

export const JDBCConnectionTypeSchema = type(
  "'sqlserver' | 'mysql' | 'oracle' | 'postgresql' | 'redshift'",
)

export type JDBCConnectionTypeSchema = typeof JDBCConnectionTypeSchema.infer

export const DirectJDBCSourceSchema = type({
  Name: type(NodeNameSchema).and(
    type('unknown').describe('The name of the JDBC source connection.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The database of the JDBC source connection.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The table of the JDBC source connection.'),
  ),
  ConnectionName: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The connection name of the JDBC source.'),
  ),
  ConnectionType: type(JDBCConnectionTypeSchema).and(
    type('unknown').describe('The connection type of the JDBC source.'),
  ),
  'RedshiftTmpDir?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The temp directory of the JDBC Redshift source.'),
  ),
}).describe('Specifies the direct JDBC source connection.')

export type DirectJDBCSourceSchema = typeof DirectJDBCSourceSchema.infer

export const S3CatalogDeltaSourceSchema = type({
  Name: type(NodeNameSchema).and(
    type('unknown').describe('The name of the Delta Lake data source.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to read from.'),
  ),
  'AdditionalDeltaOptions?': type(AdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options.'),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the Delta Lake source.'),
  ),
}).describe(
  'Specifies a Delta Lake data source that is registered in the Glue Data Catalog. The data source must be stored in Amazon S3.',
)

export type S3CatalogDeltaSourceSchema = typeof S3CatalogDeltaSourceSchema.infer

export const CatalogDeltaSourceSchema = type({
  Name: type(NodeNameSchema).and(
    type('unknown').describe('The name of the Delta Lake data source.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to read from.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to read from.'),
  ),
  'AdditionalDeltaOptions?': type(AdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options.'),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the Delta Lake source.'),
  ),
}).describe('Specifies a Delta Lake data source that is registered in the Glue Data Catalog.')

export type CatalogDeltaSourceSchema = typeof CatalogDeltaSourceSchema.infer

export const S3DeltaSourceSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the Delta Lake source.')),
  Paths: type(EnclosedInStringPropertiesSchema).and(
    type('unknown').describe('A list of the Amazon S3 paths to read from.'),
  ),
  'AdditionalDeltaOptions?': type(AdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options.'),
  ),
  'AdditionalOptions?': type(S3DirectSourceAdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional options for the connector.'),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies the data schema for the Delta Lake source.'),
  ),
}).describe('Specifies a Delta Lake data source stored in Amazon S3.')

export type S3DeltaSourceSchema = typeof S3DeltaSourceSchema.infer

export const S3DeltaCatalogTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  'PartitionKeys?': type(GlueStudioPathListSchema).and(
    type('unknown').describe('Specifies native partitioning using a sequence of keys.'),
  ),
  Table: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the table in the database to write to.'),
  ),
  Database: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The name of the database to write to.'),
  ),
  'AdditionalOptions?': type(AdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options for the connector.'),
  ),
  'SchemaChangePolicy?': type(CatalogSchemaChangePolicySchema).and(
    type('unknown').describe('A policy that specifies update behavior for the crawler.'),
  ),
}).describe('Specifies a target that writes to a Delta Lake data source in the Glue Data Catalog.')

export type S3DeltaCatalogTargetSchema = typeof S3DeltaCatalogTargetSchema.infer

export const DeltaTargetCompressionTypeSchema = type("'uncompressed' | 'snappy'")

export type DeltaTargetCompressionTypeSchema = typeof DeltaTargetCompressionTypeSchema.infer

export const S3DeltaDirectTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the data target.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
  'PartitionKeys?': type(GlueStudioPathListSchema).and(
    type('unknown').describe('Specifies native partitioning using a sequence of keys.'),
  ),
  Path: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The Amazon S3 path of your Delta Lake data source to write to.'),
  ),
  Compression: type(DeltaTargetCompressionTypeSchema).and(
    type('unknown').describe(
      'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
    ),
  ),
  Format: type(TargetFormatSchema).and(
    type('unknown').describe('Specifies the data output format for the target.'),
  ),
  'AdditionalOptions?': type(AdditionalOptionsSchema).and(
    type('unknown').describe('Specifies additional connection options for the connector.'),
  ),
  'SchemaChangePolicy?': type(DirectSchemaChangePolicySchema).and(
    type('unknown').describe('A policy that specifies update behavior for the crawler.'),
  ),
}).describe('Specifies a target that writes to a Delta Lake data source in Amazon S3.')

export type S3DeltaDirectTargetSchema = typeof S3DeltaDirectTargetSchema.infer

export const OptionSchema = type({
  'Value?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('Specifies the value of the option.'),
  ),
  'Label?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('Specifies the label of the option.'),
  ),
  'Description?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('Specifies the description of the option.'),
  ),
}).describe('Specifies an option value.')

export type OptionSchema = typeof OptionSchema.infer

export const AmazonRedshiftAdvancedOptionSchema = type({
  'Key?': type(GenericStringSchema).and(
    type('unknown').describe('The key for the additional connection option.'),
  ),
  'Value?': type(GenericStringSchema).and(
    type('unknown').describe('The value for the additional connection option.'),
  ),
}).describe('Specifies an optional value when connecting to the Redshift cluster.')

export type AmazonRedshiftAdvancedOptionSchema = typeof AmazonRedshiftAdvancedOptionSchema.infer

export const AmazonRedshiftAdvancedOptionsSchema = type(AmazonRedshiftAdvancedOptionSchema).array()

export type AmazonRedshiftAdvancedOptionsSchema = typeof AmazonRedshiftAdvancedOptionsSchema.infer

export const OptionListSchema = type(OptionSchema).array()

export type OptionListSchema = typeof OptionListSchema.infer

export const AmazonRedshiftNodeDataSchema = type({
  'AccessType?': type(GenericLimitedStringSchema).and(
    type('unknown').describe(
      'The access type for the Redshift connection. Can be a direct connection or catalog connections.',
    ),
  ),
  'SourceType?': type(GenericLimitedStringSchema).and(
    type('unknown').describe(
      'The source type to specify whether a specific table is the source or a custom query.',
    ),
  ),
  'Connection?': type(OptionSchema).and(
    type('unknown').describe('The Glue connection to the Redshift cluster.'),
  ),
  'Schema?': type(OptionSchema).and(
    type('unknown').describe('The Redshift schema name when working with a direct connection.'),
  ),
  'Table?': type(OptionSchema).and(
    type('unknown').describe('The Redshift table name when working with a direct connection.'),
  ),
  'CatalogDatabase?': type(OptionSchema).and(
    type('unknown').describe(
      'The name of the Glue Data Catalog database when working with a data catalog.',
    ),
  ),
  'CatalogTable?': type(OptionSchema).and(
    type('unknown').describe('The Glue Data Catalog table name when working with a data catalog.'),
  ),
  'CatalogRedshiftSchema?': type(GenericStringSchema).and(
    type('unknown').describe('The Redshift schema name when working with a data catalog.'),
  ),
  'CatalogRedshiftTable?': type(GenericStringSchema).and(
    type('unknown').describe('The database table to read from.'),
  ),
  'TempDir?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe(
      'The Amazon S3 path where temporary data can be staged when copying out of the database.',
    ),
  ),
  'IamRole?': type(OptionSchema).and(
    type('unknown').describe(
      'Optional. The role name use when connection to S3. The IAM role ill default to the role on the job when left blank.',
    ),
  ),
  'AdvancedOptions?': type(AmazonRedshiftAdvancedOptionsSchema).and(
    type('unknown').describe('Optional values when connecting to the Redshift cluster.'),
  ),
  'SampleQuery?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The SQL used to fetch the data from a Redshift sources when the SourceType is 'query'.",
    ),
  ),
  'PreAction?': type(GenericStringSchema).and(
    type('unknown').describe('The SQL used before a MERGE or APPEND with upsert is run.'),
  ),
  'PostAction?': type(GenericStringSchema).and(
    type('unknown').describe('The SQL used before a MERGE or APPEND with upsert is run.'),
  ),
  'Action?': type(GenericStringSchema).and(
    type('unknown').describe('Specifies how writing to a Redshift cluser will occur.'),
  ),
  'TablePrefix?': type(GenericLimitedStringSchema).and(
    type('unknown').describe('Specifies the prefix to a table.'),
  ),
  'Upsert?': type(BooleanValueSchema).and(
    type('unknown').describe('The action used on Redshift sinks when doing an APPEND.'),
  ),
  'MergeAction?': type(GenericLimitedStringSchema).and(
    type('unknown').describe(
      'The action used when to detemine how a MERGE in a Redshift sink will be handled.',
    ),
  ),
  'MergeWhenMatched?': type(GenericLimitedStringSchema).and(
    type('unknown').describe(
      'The action used when to detemine how a MERGE in a Redshift sink will be handled when an existing record matches a new record.',
    ),
  ),
  'MergeWhenNotMatched?': type(GenericLimitedStringSchema).and(
    type('unknown').describe(
      "The action used when to detemine how a MERGE in a Redshift sink will be handled when an existing record doesn't match a new record.",
    ),
  ),
  'MergeClause?': type(GenericStringSchema).and(
    type('unknown').describe('The SQL used in a custom merge to deal with matching records.'),
  ),
  'CrawlerConnection?': type(GenericStringSchema).and(
    type('unknown').describe(
      'Specifies the name of the connection that is associated with the catalog table used.',
    ),
  ),
  'TableSchema?': type(OptionListSchema).and(
    type('unknown').describe('The array of schema output for a given node.'),
  ),
  'StagingTable?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of the temporary staging table that is used when doing a MERGE or APPEND with upsert.',
    ),
  ),
  'SelectedColumns?': type(OptionListSchema).and(
    type('unknown').describe(
      'The list of column names used to determine a matching record when doing a MERGE or APPEND with upsert.',
    ),
  ),
}).describe('Specifies an Amazon Redshift node.')

export type AmazonRedshiftNodeDataSchema = typeof AmazonRedshiftNodeDataSchema.infer

export const AmazonRedshiftSourceSchema = type({
  'Name?': type(NodeNameSchema).and(
    type('unknown').describe('The name of the Amazon Redshift source.'),
  ),
  'Data?': type(AmazonRedshiftNodeDataSchema).and(
    type('unknown').describe('Specifies the data of the Amazon Reshift source node.'),
  ),
}).describe('Specifies an Amazon Redshift source.')

export type AmazonRedshiftSourceSchema = typeof AmazonRedshiftSourceSchema.infer

export const AmazonRedshiftTargetSchema = type({
  'Name?': type(NodeNameSchema).and(
    type('unknown').describe('The name of the Amazon Redshift target.'),
  ),
  'Data?': type(AmazonRedshiftNodeDataSchema).and(
    type('unknown').describe('Specifies the data of the Amazon Redshift target node.'),
  ),
  'Inputs?': type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
}).describe('Specifies an Amazon Redshift target.')

export type AmazonRedshiftTargetSchema = typeof AmazonRedshiftTargetSchema.infer

export const DQDLAliasesSchema = type({ '[string]': EnclosedInStringPropertySchema })

export type DQDLAliasesSchema = typeof DQDLAliasesSchema.infer

export const DQAdditionalOptionsSchema = type({ '[string]': GenericStringSchema })

export type DQAdditionalOptionsSchema = typeof DQAdditionalOptionsSchema.infer

export const EvaluateDataQualityMultiFrameSchema = type({
  Name: type(NodeNameSchema).and(
    type('unknown').describe('The name of the data quality evaluation.'),
  ),
  Inputs: type(ManyInputsSchema).and(
    type('unknown').describe(
      'The inputs of your data quality evaluation. The first input in this list is the primary data source.',
    ),
  ),
  'AdditionalDataSources?': type(DQDLAliasesSchema).and(
    type('unknown').describe('The aliases of all data sources except primary.'),
  ),
  Ruleset: type(DQDLStringSchema).and(
    type('unknown').describe('The ruleset for your data quality evaluation.'),
  ),
  'PublishingOptions?': type(DQResultsPublishingOptionsSchema).and(
    type('unknown').describe('Options to configure how your results are published.'),
  ),
  'AdditionalOptions?': type(DQAdditionalOptionsSchema).and(
    type('unknown').describe('Options to configure runtime behavior of the transform.'),
  ),
  'StopJobOnFailureOptions?': type(DQStopJobOnFailureOptionsSchema).and(
    type('unknown').describe(
      'Options to configure how your job will stop if your data quality evaluation fails.',
    ),
  ),
}).describe('Specifies your data quality evaluation criteria.')

export type EvaluateDataQualityMultiFrameSchema = typeof EvaluateDataQualityMultiFrameSchema.infer

export const RecipeVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))

export type RecipeVersionSchema = typeof RecipeVersionSchema.infer

export const RecipeReferenceSchema = type({
  RecipeArn: type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('The ARN of the DataBrew recipe.'),
  ),
  RecipeVersion: type(RecipeVersionSchema).and(
    type('unknown').describe('The RecipeVersion of the DataBrew recipe.'),
  ),
}).describe('A reference to a Glue DataBrew recipe.')

export type RecipeReferenceSchema = typeof RecipeReferenceSchema.infer

export const RecipeSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the Glue Studio node.')),
  Inputs: type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the recipe node, identified by id.'),
  ),
  RecipeReference: type(RecipeReferenceSchema).and(
    type('unknown').describe('A reference to the DataBrew recipe used by the node.'),
  ),
}).describe('A Glue Studio node that uses a Glue DataBrew recipe in Glue jobs.')

export type RecipeSchema = typeof RecipeSchema.infer

export const SnowflakeNodeDataSchema = type({
  'SourceType?': type(GenericLimitedStringSchema).and(
    type('unknown').describe(
      'Specifies how retrieved data is specified. Valid values: <code>"table"</code>, <code> "query"</code>.',
    ),
  ),
  'Connection?': type(OptionSchema).and(
    type('unknown').describe('Specifies a Glue Data Catalog Connection to a Snowflake endpoint.'),
  ),
  'Schema?': type(GenericStringSchema).and(
    type('unknown').describe('Specifies a Snowflake database schema for your node to use.'),
  ),
  'Table?': type(GenericStringSchema).and(
    type('unknown').describe('Specifies a Snowflake table for your node to use.'),
  ),
  'Database?': type(GenericStringSchema).and(
    type('unknown').describe('Specifies a Snowflake database for your node to use.'),
  ),
  'TempDir?': type(EnclosedInStringPropertySchema).and(
    type('unknown').describe('Not currently used.'),
  ),
  'IamRole?': type(OptionSchema).and(type('unknown').describe('Not currently used.')),
  'AdditionalOptions?': type(AdditionalOptionsSchema).and(
    type('unknown').describe(
      'Specifies additional options passed to the Snowflake connector. If options are specified elsewhere in this node, this will take precedence.',
    ),
  ),
  'SampleQuery?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A SQL string used to retrieve data with the <code>query</code> sourcetype.',
    ),
  ),
  'PreAction?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A SQL string run before the Snowflake connector performs its standard actions.',
    ),
  ),
  'PostAction?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A SQL string run after the Snowflake connector performs its standard actions.',
    ),
  ),
  'Action?': type(GenericStringSchema).and(
    type('unknown').describe(
      'Specifies what action to take when writing to a table with preexisting data. Valid values: <code> append</code>, <code>merge</code>, <code>truncate</code>, <code>drop</code>.',
    ),
  ),
  'Upsert?': type(BooleanValueSchema).and(
    type('unknown').describe(
      'Used when Action is <code>append</code>. Specifies the resolution behavior when a row already exists. If true, preexisting rows will be updated. If false, those rows will be inserted.',
    ),
  ),
  'MergeAction?': type(GenericLimitedStringSchema).and(
    type('unknown').describe(
      'Specifies a merge action. Valid values: <code>simple</code>, <code>custom</code>. If simple, merge behavior is defined by <code>MergeWhenMatched</code> and <code> MergeWhenNotMatched</code>. If custom, defined by <code>MergeClause</code>.',
    ),
  ),
  'MergeWhenMatched?': type(GenericLimitedStringSchema).and(
    type('unknown').describe(
      'Specifies how to resolve records that match preexisting data when merging. Valid values: <code> update</code>, <code>delete</code>.',
    ),
  ),
  'MergeWhenNotMatched?': type(GenericLimitedStringSchema).and(
    type('unknown').describe(
      'Specifies how to process records that do not match preexisting data when merging. Valid values: <code>insert</code>, <code>none</code>.',
    ),
  ),
  'MergeClause?': type(GenericStringSchema).and(
    type('unknown').describe('A SQL statement that specifies a custom merge behavior.'),
  ),
  'StagingTable?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of a staging table used when performing <code>merge</code> or upsert <code>append</code> actions. Data is written to this table, then moved to <code>table</code> by a generated postaction.',
    ),
  ),
  'SelectedColumns?': type(OptionListSchema).and(
    type('unknown').describe(
      'Specifies the columns combined to identify a record when detecting matches for merges and upserts. A list of structures with <code>value</code>, <code>label</code> and <code> description</code> keys. Each structure describes a column.',
    ),
  ),
  'AutoPushdown?': type(BooleanValueSchema).and(
    type('unknown').describe(
      'Specifies whether automatic query pushdown is enabled. If pushdown is enabled, then when a query is run on Spark, if part of the query can be "pushed down" to the Snowflake server, it is pushed down. This improves performance of some queries.',
    ),
  ),
  'TableSchema?': type(OptionListSchema).and(
    type('unknown').describe(
      'Manually defines the target schema for the node. A list of structures with <code>value</code> , <code>label</code> and <code>description</code> keys. Each structure defines a column.',
    ),
  ),
}).describe('Specifies configuration for Snowflake nodes in Glue Studio.')

export type SnowflakeNodeDataSchema = typeof SnowflakeNodeDataSchema.infer

export const SnowflakeSourceSchema = type({
  Name: type(NodeNameSchema).and(
    type('unknown').describe('The name of the Snowflake data source.'),
  ),
  Data: type(SnowflakeNodeDataSchema).and(
    type('unknown').describe('Configuration for the Snowflake data source.'),
  ),
  'OutputSchemas?': type(GlueSchemasSchema).and(
    type('unknown').describe('Specifies user-defined schemas for your output data.'),
  ),
}).describe('Specifies a Snowflake data source.')

export type SnowflakeSourceSchema = typeof SnowflakeSourceSchema.infer

export const SnowflakeTargetSchema = type({
  Name: type(NodeNameSchema).and(type('unknown').describe('The name of the Snowflake target.')),
  Data: type(SnowflakeNodeDataSchema).and(
    type('unknown').describe('Specifies the data of the Snowflake target node.'),
  ),
  'Inputs?': type(OneInputSchema).and(
    type('unknown').describe('The nodes that are inputs to the data target.'),
  ),
}).describe('Specifies a Snowflake target.')

export type SnowflakeTargetSchema = typeof SnowflakeTargetSchema.infer

export const CodeGenConfigurationNodeSchema = type({
  'AthenaConnectorSource?': type(AthenaConnectorSourceSchema).and(
    type('unknown').describe('Specifies a connector to an Amazon Athena data source.'),
  ),
  'JDBCConnectorSource?': type(JDBCConnectorSourceSchema).and(
    type('unknown').describe('Specifies a connector to a JDBC data source.'),
  ),
  'SparkConnectorSource?': type(SparkConnectorSourceSchema).and(
    type('unknown').describe('Specifies a connector to an Apache Spark data source.'),
  ),
  'CatalogSource?': type(CatalogSourceSchema).and(
    type('unknown').describe('Specifies a data store in the Glue Data Catalog.'),
  ),
  'RedshiftSource?': type(RedshiftSourceSchema).and(
    type('unknown').describe('Specifies an Amazon Redshift data store.'),
  ),
  'S3CatalogSource?': type(S3CatalogSourceSchema).and(
    type('unknown').describe('Specifies an Amazon S3 data store in the Glue Data Catalog.'),
  ),
  'S3CsvSource?': type(S3CsvSourceSchema).and(
    type('unknown').describe(
      'Specifies a command-separated value (CSV) data store stored in Amazon S3.',
    ),
  ),
  'S3JsonSource?': type(S3JsonSourceSchema).and(
    type('unknown').describe('Specifies a JSON data store stored in Amazon S3.'),
  ),
  'S3ParquetSource?': type(S3ParquetSourceSchema).and(
    type('unknown').describe('Specifies an Apache Parquet data store stored in Amazon S3.'),
  ),
  'RelationalCatalogSource?': type(RelationalCatalogSourceSchema).and(
    type('unknown').describe('Specifies a relational catalog data store in the Glue Data Catalog.'),
  ),
  'DynamoDBCatalogSource?': type(DynamoDBCatalogSourceSchema).and(
    type('unknown').describe('Specifies a DynamoDBC Catalog data store in the Glue Data Catalog.'),
  ),
  'JDBCConnectorTarget?': type(JDBCConnectorTargetSchema).and(
    type('unknown').describe(
      'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
    ),
  ),
  'SparkConnectorTarget?': type(SparkConnectorTargetSchema).and(
    type('unknown').describe('Specifies a target that uses an Apache Spark connector.'),
  ),
  'CatalogTarget?': type(BasicCatalogTargetSchema).and(
    type('unknown').describe('Specifies a target that uses a Glue Data Catalog table.'),
  ),
  'RedshiftTarget?': type(RedshiftTargetSchema).and(
    type('unknown').describe('Specifies a target that uses Amazon Redshift.'),
  ),
  'S3CatalogTarget?': type(S3CatalogTargetSchema).and(
    type('unknown').describe(
      'Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.',
    ),
  ),
  'S3GlueParquetTarget?': type(S3GlueParquetTargetSchema).and(
    type('unknown').describe(
      'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
    ),
  ),
  'S3DirectTarget?': type(S3DirectTargetSchema).and(
    type('unknown').describe('Specifies a data target that writes to Amazon S3.'),
  ),
  'ApplyMapping?': type(ApplyMappingSchema).and(
    type('unknown').describe(
      'Specifies a transform that maps data property keys in the data source to data property keys in the data target. You can rename keys, modify the data types for keys, and choose which keys to drop from the dataset.',
    ),
  ),
  'SelectFields?': type(SelectFieldsSchema).and(
    type('unknown').describe(
      'Specifies a transform that chooses the data property keys that you want to keep.',
    ),
  ),
  'DropFields?': type(DropFieldsSchema).and(
    type('unknown').describe(
      'Specifies a transform that chooses the data property keys that you want to drop.',
    ),
  ),
  'RenameField?': type(RenameFieldSchema).and(
    type('unknown').describe('Specifies a transform that renames a single data property key.'),
  ),
  'Spigot?': type(SpigotSchema).and(
    type('unknown').describe(
      'Specifies a transform that writes samples of the data to an Amazon S3 bucket.',
    ),
  ),
  'Join?': type(JoinSchema).and(
    type('unknown').describe(
      'Specifies a transform that joins two datasets into one dataset using a comparison phrase on the specified data property keys. You can use inner, outer, left, right, left semi, and left anti joins.',
    ),
  ),
  'SplitFields?': type(SplitFieldsSchema).and(
    type('unknown').describe(
      'Specifies a transform that splits data property keys into two <code>DynamicFrames</code>. The output is a collection of <code>DynamicFrames</code>: one with selected data property keys, and one with the remaining data property keys.',
    ),
  ),
  'SelectFromCollection?': type(SelectFromCollectionSchema).and(
    type('unknown').describe(
      'Specifies a transform that chooses one <code>DynamicFrame</code> from a collection of <code>DynamicFrames</code>. The output is the selected <code>DynamicFrame</code> ',
    ),
  ),
  'FillMissingValues?': type(FillMissingValuesSchema).and(
    type('unknown').describe(
      'Specifies a transform that locates records in the dataset that have missing values and adds a new field with a value determined by imputation. The input data set is used to train the machine learning model that determines what the missing value should be.',
    ),
  ),
  'Filter?': type(FilterSchema).and(
    type('unknown').describe(
      'Specifies a transform that splits a dataset into two, based on a filter condition.',
    ),
  ),
  'CustomCode?': type(CustomCodeSchema).and(
    type('unknown').describe(
      'Specifies a transform that uses custom code you provide to perform the data transformation. The output is a collection of DynamicFrames.',
    ),
  ),
  'SparkSQL?': type(SparkSQLSchema).and(
    type('unknown').describe(
      'Specifies a transform where you enter a SQL query using Spark SQL syntax to transform the data. The output is a single <code>DynamicFrame</code>.',
    ),
  ),
  'DirectKinesisSource?': type(DirectKinesisSourceSchema).and(
    type('unknown').describe('Specifies a direct Amazon Kinesis data source.'),
  ),
  'DirectKafkaSource?': type(DirectKafkaSourceSchema).and(
    type('unknown').describe('Specifies an Apache Kafka data store.'),
  ),
  'CatalogKinesisSource?': type(CatalogKinesisSourceSchema).and(
    type('unknown').describe('Specifies a Kinesis data source in the Glue Data Catalog.'),
  ),
  'CatalogKafkaSource?': type(CatalogKafkaSourceSchema).and(
    type('unknown').describe('Specifies an Apache Kafka data store in the Data Catalog.'),
  ),
  'DropNullFields?': type(DropNullFieldsSchema).and(
    type('unknown').describe(
      'Specifies a transform that removes columns from the dataset if all values in the column are \'null\'. By default, Glue Studio will recognize null objects, but some values such as empty strings, strings that are "null", -1 integers or other placeholders such as zeros, are not automatically recognized as nulls.',
    ),
  ),
  'Merge?': type(MergeSchema).and(
    type('unknown').describe(
      'Specifies a transform that merges a <code>DynamicFrame</code> with a staging <code>DynamicFrame</code> based on the specified primary keys to identify records. Duplicate records (records with the same primary keys) are not de-duplicated. ',
    ),
  ),
  'Union?': type(UnionSchema).and(
    type('unknown').describe(
      'Specifies a transform that combines the rows from two or more datasets into a single result.',
    ),
  ),
  'PIIDetection?': type(PIIDetectionSchema).and(
    type('unknown').describe('Specifies a transform that identifies, removes or masks PII data.'),
  ),
  'Aggregate?': type(AggregateSchema).and(
    type('unknown').describe(
      'Specifies a transform that groups rows by chosen fields and computes the aggregated value by specified function.',
    ),
  ),
  'DropDuplicates?': type(DropDuplicatesSchema).and(
    type('unknown').describe(
      'Specifies a transform that removes rows of repeating data from a data set.',
    ),
  ),
  'GovernedCatalogTarget?': type(GovernedCatalogTargetSchema).and(
    type('unknown').describe('Specifies a data target that writes to a goverened catalog.'),
  ),
  'GovernedCatalogSource?': type(GovernedCatalogSourceSchema).and(
    type('unknown').describe('Specifies a data source in a goverened Data Catalog.'),
  ),
  'MicrosoftSQLServerCatalogSource?': type(MicrosoftSQLServerCatalogSourceSchema).and(
    type('unknown').describe(
      'Specifies a Microsoft SQL server data source in the Glue Data Catalog.',
    ),
  ),
  'MySQLCatalogSource?': type(MySQLCatalogSourceSchema).and(
    type('unknown').describe('Specifies a MySQL data source in the Glue Data Catalog.'),
  ),
  'OracleSQLCatalogSource?': type(OracleSQLCatalogSourceSchema).and(
    type('unknown').describe('Specifies an Oracle data source in the Glue Data Catalog.'),
  ),
  'PostgreSQLCatalogSource?': type(PostgreSQLCatalogSourceSchema).and(
    type('unknown').describe('Specifies a PostgresSQL data source in the Glue Data Catalog.'),
  ),
  'MicrosoftSQLServerCatalogTarget?': type(MicrosoftSQLServerCatalogTargetSchema).and(
    type('unknown').describe('Specifies a target that uses Microsoft SQL.'),
  ),
  'MySQLCatalogTarget?': type(MySQLCatalogTargetSchema).and(
    type('unknown').describe('Specifies a target that uses MySQL.'),
  ),
  'OracleSQLCatalogTarget?': type(OracleSQLCatalogTargetSchema).and(
    type('unknown').describe('Specifies a target that uses Oracle SQL.'),
  ),
  'PostgreSQLCatalogTarget?': type(PostgreSQLCatalogTargetSchema).and(
    type('unknown').describe('Specifies a target that uses Postgres SQL.'),
  ),
  'DynamicTransform?': type(DynamicTransformSchema).and(
    type('unknown').describe('Specifies a custom visual transform created by a user.'),
  ),
  'EvaluateDataQuality?': type(EvaluateDataQualitySchema).and(
    type('unknown').describe('Specifies your data quality evaluation criteria.'),
  ),
  'S3CatalogHudiSource?': type(S3CatalogHudiSourceSchema).and(
    type('unknown').describe(
      'Specifies a Hudi data source that is registered in the Glue Data Catalog. The data source must be stored in Amazon S3.',
    ),
  ),
  'CatalogHudiSource?': type(CatalogHudiSourceSchema).and(
    type('unknown').describe(
      'Specifies a Hudi data source that is registered in the Glue Data Catalog.',
    ),
  ),
  'S3HudiSource?': type(S3HudiSourceSchema).and(
    type('unknown').describe('Specifies a Hudi data source stored in Amazon S3.'),
  ),
  'S3HudiCatalogTarget?': type(S3HudiCatalogTargetSchema).and(
    type('unknown').describe(
      'Specifies a target that writes to a Hudi data source in the Glue Data Catalog.',
    ),
  ),
  'S3HudiDirectTarget?': type(S3HudiDirectTargetSchema).and(
    type('unknown').describe('Specifies a target that writes to a Hudi data source in Amazon S3.'),
  ),
  'DirectJDBCSource?': DirectJDBCSourceSchema,
  'S3CatalogDeltaSource?': type(S3CatalogDeltaSourceSchema).and(
    type('unknown').describe(
      'Specifies a Delta Lake data source that is registered in the Glue Data Catalog. The data source must be stored in Amazon S3.',
    ),
  ),
  'CatalogDeltaSource?': type(CatalogDeltaSourceSchema).and(
    type('unknown').describe(
      'Specifies a Delta Lake data source that is registered in the Glue Data Catalog.',
    ),
  ),
  'S3DeltaSource?': type(S3DeltaSourceSchema).and(
    type('unknown').describe('Specifies a Delta Lake data source stored in Amazon S3.'),
  ),
  'S3DeltaCatalogTarget?': type(S3DeltaCatalogTargetSchema).and(
    type('unknown').describe(
      'Specifies a target that writes to a Delta Lake data source in the Glue Data Catalog.',
    ),
  ),
  'S3DeltaDirectTarget?': type(S3DeltaDirectTargetSchema).and(
    type('unknown').describe(
      'Specifies a target that writes to a Delta Lake data source in Amazon S3.',
    ),
  ),
  'AmazonRedshiftSource?': type(AmazonRedshiftSourceSchema).and(
    type('unknown').describe('Specifies a target that writes to a data source in Amazon Redshift.'),
  ),
  'AmazonRedshiftTarget?': type(AmazonRedshiftTargetSchema).and(
    type('unknown').describe('Specifies a target that writes to a data target in Amazon Redshift.'),
  ),
  'EvaluateDataQualityMultiFrame?': type(EvaluateDataQualityMultiFrameSchema).and(
    type('unknown').describe(
      'Specifies your data quality evaluation criteria. Allows multiple input data and returns a collection of Dynamic Frames.',
    ),
  ),
  'Recipe?': type(RecipeSchema).and(
    type('unknown').describe('Specifies a Glue DataBrew recipe node.'),
  ),
  'SnowflakeSource?': type(SnowflakeSourceSchema).and(
    type('unknown').describe('Specifies a Snowflake data source.'),
  ),
  'SnowflakeTarget?': type(SnowflakeTargetSchema).and(
    type('unknown').describe('Specifies a target that writes to a Snowflake data source.'),
  ),
}).describe(
  ' <code>CodeGenConfigurationNode</code> enumerates all valid Node types. One and only one of its member variables can be populated.',
)

export type CodeGenConfigurationNodeSchema = typeof CodeGenConfigurationNodeSchema.infer

export const CodeGenConfigurationNodesSchema = type({ '[string]': CodeGenConfigurationNodeSchema })

export type CodeGenConfigurationNodesSchema = typeof CodeGenConfigurationNodesSchema.infer

export const ExecutionClassSchema = type("'FLEX' | 'STANDARD'")

export type ExecutionClassSchema = typeof ExecutionClassSchema.infer

export const SourceControlProviderSchema = type("'GITHUB' | 'AWS_CODE_COMMIT'")

export type SourceControlProviderSchema = typeof SourceControlProviderSchema.infer

export const SourceControlAuthStrategySchema = type(
  "'PERSONAL_ACCESS_TOKEN' | 'AWS_SECRETS_MANAGER'",
)

export type SourceControlAuthStrategySchema = typeof SourceControlAuthStrategySchema.infer

export const SourceControlDetailsSchema = type({
  'Provider?': type(SourceControlProviderSchema).and(
    type('unknown').describe('The provider for the remote repository.'),
  ),
  'Repository?': type(Generic512CharStringSchema).and(
    type('unknown').describe('The name of the remote repository that contains the job artifacts.'),
  ),
  'Owner?': type(Generic512CharStringSchema).and(
    type('unknown').describe('The owner of the remote repository that contains the job artifacts.'),
  ),
  'Branch?': type(Generic512CharStringSchema).and(
    type('unknown').describe('An optional branch in the remote repository.'),
  ),
  'Folder?': type(Generic512CharStringSchema).and(
    type('unknown').describe('An optional folder in the remote repository.'),
  ),
  'LastCommitId?': type(Generic512CharStringSchema).and(
    type('unknown').describe('The last commit ID for a commit in the remote repository.'),
  ),
  'AuthStrategy?': type(SourceControlAuthStrategySchema).and(
    type('unknown').describe(
      'The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.',
    ),
  ),
  'AuthToken?': type(Generic512CharStringSchema).and(
    type('unknown').describe('The value of an authorization token.'),
  ),
}).describe(
  'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
)

export type SourceControlDetailsSchema = typeof SourceControlDetailsSchema.infer

export const JobSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name you assign to this job definition.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the job.'),
  ),
  'LogUri?': type(UriStringSchema).and(
    type('unknown').describe('This field is reserved for future use.'),
  ),
  'Role?': type(RoleStringSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of the IAM role associated with this job.',
    ),
  ),
  'CreatedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The time and date that this job definition was created.'),
  ),
  'LastModifiedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The last point in time when this job definition was modified.'),
  ),
  'ExecutionProperty?': type(ExecutionPropertySchema).and(
    type('unknown').describe(
      'An <code>ExecutionProperty</code> specifying the maximum number of concurrent runs allowed for this job.',
    ),
  ),
  'Command?': type(JobCommandSchema).and(
    type('unknown').describe('The <code>JobCommand</code> that runs this job.'),
  ),
  'DefaultArguments?': type(GenericMapSchema).and(
    type('unknown').describe(
      '<p>The default arguments for every run of this job, specified as name-value pairs.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
    ),
  ),
  'NonOverridableArguments?': type(GenericMapSchema).and(
    type('unknown').describe(
      'Arguments for this job that are not overridden when providing job arguments in a job run, specified as name-value pairs.',
    ),
  ),
  'Connections?': type(ConnectionsListSchema).and(
    type('unknown').describe('The connections used for this job.'),
  ),
  'MaxRetries?': type(MaxRetriesSchema).and(
    type('unknown').describe('The maximum number of times to retry this job after a JobRun fails.'),
  ),
  'AllocatedCapacity?': type(IntegerValueSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) allocated to runs of this job. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p> <p/>This property is deprecated, use MaxCapacity instead.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The job timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
    ),
  ),
  'MaxCapacity?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0 or later jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
    ),
  ),
  'WorkerType?': type(WorkerTypeSchema).and(
    type('unknown').describe(
      '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
    ),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
    ),
  ),
  'SecurityConfiguration?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the <code>SecurityConfiguration</code> structure to be used with this job.',
    ),
  ),
  'NotificationProperty?': type(NotificationPropertySchema).and(
    type('unknown').describe('Specifies configuration properties of a job notification.'),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
    ),
  ),
  'CodeGenConfigurationNodes?': type(CodeGenConfigurationNodesSchema).and(
    type('unknown').describe(
      'The representation of a directed acyclic graph on which both the Glue Studio visual component and Glue Studio code generation is based.',
    ),
  ),
  'ExecutionClass?': type(ExecutionClassSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
    ),
  ),
  'SourceControlDetails?': type(SourceControlDetailsSchema).and(
    type('unknown').describe(
      'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
    ),
  ),
}).describe('Specifies a job definition.')

export type JobSchema = typeof JobSchema.infer

export const JobListSchema = type(JobSchema).array()

export type JobListSchema = typeof JobListSchema.infer

export const JobNameListSchema = type(NameStringSchema).array()

export type JobNameListSchema = typeof JobNameListSchema.infer

export const BatchGetJobsResponseSchema = type({
  'Jobs?': type(JobListSchema).and(type('unknown').describe('A list of job definitions.')),
  'JobsNotFound?': type(JobNameListSchema).and(
    type('unknown').describe('A list of names of jobs not found.'),
  ),
})

export type BatchGetJobsResponseSchema = typeof BatchGetJobsResponseSchema.infer

export const BatchGetJobsRequestSchema = type({
  JobNames: type(JobNameListSchema).and(
    type('unknown').describe(
      'A list of job names, which might be the names returned from the <code>ListJobs</code> operation.',
    ),
  ),
})

export type BatchGetJobsRequestSchema = typeof BatchGetJobsRequestSchema.infer

export const PartitionSchema = type({
  'Values?': type(ValueStringListSchema).and(
    type('unknown').describe('The values of the partition.'),
  ),
  'DatabaseName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database in which to create the partition.'),
  ),
  'TableName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the database table in which to create the partition.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the partition was created.'),
  ),
  'LastAccessTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time at which the partition was accessed.'),
  ),
  'StorageDescriptor?': type(StorageDescriptorSchema).and(
    type('unknown').describe(
      'Provides information about the physical location where the partition is stored.',
    ),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe('These key-value pairs define partition parameters.'),
  ),
  'LastAnalyzedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The last time at which column statistics were computed for this partition.',
    ),
  ),
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe('The ID of the Data Catalog in which the partition resides.'),
  ),
}).describe('Represents a slice of table data.')

export type PartitionSchema = typeof PartitionSchema.infer

export const PartitionListSchema = type(PartitionSchema).array()

export type PartitionListSchema = typeof PartitionListSchema.infer

export const BatchGetPartitionValueListSchema = type(type(PartitionValueListSchema).array()).and(
  type('0 <= unknown[] <= 1000'),
)

export type BatchGetPartitionValueListSchema = typeof BatchGetPartitionValueListSchema.infer

export const BatchGetPartitionResponseSchema = type({
  'Partitions?': type(PartitionListSchema).and(
    type('unknown').describe('A list of the requested partitions.'),
  ),
  'UnprocessedKeys?': type(BatchGetPartitionValueListSchema).and(
    type('unknown').describe(
      'A list of the partition values in the request for which partitions were not returned.',
    ),
  ),
})

export type BatchGetPartitionResponseSchema = typeof BatchGetPartitionResponseSchema.infer

export const BatchGetPartitionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database where the partitions reside.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe("The name of the partitions' table."),
  ),
  PartitionsToGet: type(BatchGetPartitionValueListSchema).and(
    type('unknown').describe('A list of partition values identifying the partitions to retrieve.'),
  ),
})

export type BatchGetPartitionRequestSchema = typeof BatchGetPartitionRequestSchema.infer

export const InvalidStateExceptionSchema = type('unknown')

export type InvalidStateExceptionSchema = typeof InvalidStateExceptionSchema.infer

export const FederationSourceExceptionSchema = type('unknown')

export type FederationSourceExceptionSchema = typeof FederationSourceExceptionSchema.infer

export const FederationSourceRetryableExceptionSchema = type('unknown')

export type FederationSourceRetryableExceptionSchema =
  typeof FederationSourceRetryableExceptionSchema.infer

export const IdStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type IdStringSchema = typeof IdStringSchema.infer

export const TriggerTypeSchema = type("'SCHEDULED' | 'CONDITIONAL' | 'ON_DEMAND' | 'EVENT'")

export type TriggerTypeSchema = typeof TriggerTypeSchema.infer

export const TriggerStateSchema = type(
  "'CREATING' | 'CREATED' | 'ACTIVATING' | 'ACTIVATED' | 'DEACTIVATING' | 'DEACTIVATED' | 'DELETING' | 'UPDATING'",
)

export type TriggerStateSchema = typeof TriggerStateSchema.infer

export const ActionSchema = type({
  'JobName?': type(NameStringSchema).and(type('unknown').describe('The name of a job to be run.')),
  'Arguments?': type(GenericMapSchema).and(
    type('unknown').describe(
      '<p>The job arguments used when this trigger fires. For this job run, they replace the default arguments set in the job definition itself.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the key-value pairs that Glue consumes to set up your job, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p>',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The <code>JobRun</code> timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours). This overrides the timeout value set in the parent job.',
    ),
  ),
  'SecurityConfiguration?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the <code>SecurityConfiguration</code> structure to be used with this action.',
    ),
  ),
  'NotificationProperty?': type(NotificationPropertySchema).and(
    type('unknown').describe('Specifies configuration properties of a job run notification.'),
  ),
  'CrawlerName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the crawler to be used with this action.'),
  ),
}).describe('Defines an action to be initiated by a trigger.')

export type ActionSchema = typeof ActionSchema.infer

export const ActionListSchema = type(ActionSchema).array()

export type ActionListSchema = typeof ActionListSchema.infer

export const LogicalSchema = type("'AND' | 'ANY'")

export type LogicalSchema = typeof LogicalSchema.infer

export const LogicalOperatorSchema = type("'EQUALS'")

export type LogicalOperatorSchema = typeof LogicalOperatorSchema.infer

export const JobRunStateSchema = type(
  "'STARTING' | 'RUNNING' | 'STOPPING' | 'STOPPED' | 'SUCCEEDED' | 'FAILED' | 'TIMEOUT' | 'ERROR' | 'WAITING'",
)

export type JobRunStateSchema = typeof JobRunStateSchema.infer

export const CrawlStateSchema = type(
  "'RUNNING' | 'CANCELLING' | 'CANCELLED' | 'SUCCEEDED' | 'FAILED' | 'ERROR'",
)

export type CrawlStateSchema = typeof CrawlStateSchema.infer

export const ConditionSchema = type({
  'LogicalOperator?': type(LogicalOperatorSchema).and(
    type('unknown').describe('A logical operator.'),
  ),
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the job whose <code>JobRuns</code> this condition applies to, and on which this trigger waits.',
    ),
  ),
  'State?': type(JobRunStateSchema).and(
    type('unknown').describe(
      'The condition state. Currently, the only job states that a trigger can listen for are <code>SUCCEEDED</code>, <code>STOPPED</code>, <code>FAILED</code>, and <code>TIMEOUT</code>. The only crawler states that a trigger can listen for are <code>SUCCEEDED</code>, <code>FAILED</code>, and <code>CANCELLED</code>.',
    ),
  ),
  'CrawlerName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the crawler to which this condition applies.'),
  ),
  'CrawlState?': type(CrawlStateSchema).and(
    type('unknown').describe('The state of the crawler to which this condition applies.'),
  ),
}).describe('Defines a condition under which a trigger fires.')

export type ConditionSchema = typeof ConditionSchema.infer

export const ConditionListSchema = type(ConditionSchema).array()

export type ConditionListSchema = typeof ConditionListSchema.infer

export const PredicateSchema = type({
  'Logical?': type(LogicalSchema).and(
    type('unknown').describe(
      'An optional field if only one condition is listed. If multiple conditions are listed, then this field is required.',
    ),
  ),
  'Conditions?': type(ConditionListSchema).and(
    type('unknown').describe('A list of the conditions that determine when the trigger will fire.'),
  ),
}).describe('Defines the predicate of the trigger, which determines when it fires.')

export type PredicateSchema = typeof PredicateSchema.infer

export const BatchSizeSchema = type('number.integer >= 1 & number.integer <= 100')

export type BatchSizeSchema = typeof BatchSizeSchema.infer

export const BatchWindowSchema = type('number.integer >= 1 & number.integer <= 900')

export type BatchWindowSchema = typeof BatchWindowSchema.infer

export const EventBatchingConditionSchema = type({
  BatchSize: type(BatchSizeSchema).and(
    type('unknown').describe(
      'Number of events that must be received from Amazon EventBridge before EventBridge event trigger fires.',
    ),
  ),
  'BatchWindow?': type(BatchWindowSchema).and(
    type('unknown').describe(
      'Window of time in seconds after which EventBridge event trigger fires. Window starts when first event is received.',
    ),
  ),
}).describe(
  'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
)

export type EventBatchingConditionSchema = typeof EventBatchingConditionSchema.infer

export const TriggerSchema = type({
  'Name?': type(NameStringSchema).and(type('unknown').describe('The name of the trigger.')),
  'WorkflowName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the workflow associated with the trigger.'),
  ),
  'Id?': type(IdStringSchema).and(type('unknown').describe('Reserved for future use.')),
  'Type?': type(TriggerTypeSchema).and(
    type('unknown').describe('The type of trigger that this is.'),
  ),
  'State?': type(TriggerStateSchema).and(
    type('unknown').describe('The current state of the trigger.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of this trigger.'),
  ),
  'Schedule?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
    ),
  ),
  'Actions?': type(ActionListSchema).and(
    type('unknown').describe('The actions initiated by this trigger.'),
  ),
  'Predicate?': type(PredicateSchema).and(
    type('unknown').describe('The predicate of this trigger, which defines when it will fire.'),
  ),
  'EventBatchingCondition?': type(EventBatchingConditionSchema).and(
    type('unknown').describe(
      'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
    ),
  ),
}).describe('Information about a specific trigger.')

export type TriggerSchema = typeof TriggerSchema.infer

export const TriggerListSchema = type(TriggerSchema).array()

export type TriggerListSchema = typeof TriggerListSchema.infer

export const TriggerNameListSchema = type(NameStringSchema).array()

export type TriggerNameListSchema = typeof TriggerNameListSchema.infer

export const BatchGetTriggersResponseSchema = type({
  'Triggers?': type(TriggerListSchema).and(
    type('unknown').describe('A list of trigger definitions.'),
  ),
  'TriggersNotFound?': type(TriggerNameListSchema).and(
    type('unknown').describe('A list of names of triggers not found.'),
  ),
})

export type BatchGetTriggersResponseSchema = typeof BatchGetTriggersResponseSchema.infer

export const BatchGetTriggersRequestSchema = type({
  TriggerNames: type(TriggerNameListSchema).and(
    type('unknown').describe(
      'A list of trigger names, which may be the names returned from the <code>ListTriggers</code> operation.',
    ),
  ),
})

export type BatchGetTriggersRequestSchema = typeof BatchGetTriggersRequestSchema.infer

export const WorkflowRunPropertiesSchema = type({ '[string]': GenericStringSchema })

export type WorkflowRunPropertiesSchema = typeof WorkflowRunPropertiesSchema.infer

export const WorkflowRunStatusSchema = type(
  "'RUNNING' | 'COMPLETED' | 'STOPPING' | 'STOPPED' | 'ERROR'",
)

export type WorkflowRunStatusSchema = typeof WorkflowRunStatusSchema.infer

export const WorkflowRunStatisticsSchema = type({
  'TotalActions?': type(IntegerValueSchema).and(
    type('unknown').describe('Total number of Actions in the workflow run.'),
  ),
  'TimeoutActions?': type(IntegerValueSchema).and(
    type('unknown').describe('Total number of Actions that timed out.'),
  ),
  'FailedActions?': type(IntegerValueSchema).and(
    type('unknown').describe('Total number of Actions that have failed.'),
  ),
  'StoppedActions?': type(IntegerValueSchema).and(
    type('unknown').describe('Total number of Actions that have stopped.'),
  ),
  'SucceededActions?': type(IntegerValueSchema).and(
    type('unknown').describe('Total number of Actions that have succeeded.'),
  ),
  'RunningActions?': type(IntegerValueSchema).and(
    type('unknown').describe('Total number Actions in running state.'),
  ),
  'ErroredActions?': type(IntegerValueSchema).and(
    type('unknown').describe(
      'Indicates the count of job runs in the ERROR state in the workflow run.',
    ),
  ),
  'WaitingActions?': type(IntegerValueSchema).and(
    type('unknown').describe(
      'Indicates the count of job runs in WAITING state in the workflow run.',
    ),
  ),
}).describe('Workflow run statistics provides statistics about the workflow run.')

export type WorkflowRunStatisticsSchema = typeof WorkflowRunStatisticsSchema.infer

export const NodeTypeSchema = type("'CRAWLER' | 'JOB' | 'TRIGGER'")

export type NodeTypeSchema = typeof NodeTypeSchema.infer

export const TriggerNodeDetailsSchema = type({
  'Trigger?': type(TriggerSchema).and(
    type('unknown').describe('The information of the trigger represented by the trigger node.'),
  ),
}).describe('The details of a Trigger node present in the workflow.')

export type TriggerNodeDetailsSchema = typeof TriggerNodeDetailsSchema.infer

export const AttemptCountSchema = type('number.integer')

export type AttemptCountSchema = typeof AttemptCountSchema.infer

export const PredecessorSchema = type({
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the job definition used by the predecessor job run.'),
  ),
  'RunId?': type(IdStringSchema).and(
    type('unknown').describe('The job-run ID of the predecessor job run.'),
  ),
}).describe(
  'A job run that was used in the predicate of a conditional trigger that triggered this job run.',
)

export type PredecessorSchema = typeof PredecessorSchema.infer

export const PredecessorListSchema = type(PredecessorSchema).array()

export type PredecessorListSchema = typeof PredecessorListSchema.infer

export const ExecutionTimeSchema = type('number.integer')

export type ExecutionTimeSchema = typeof ExecutionTimeSchema.infer

export const JobRunSchema = type({
  'Id?': type(IdStringSchema).and(type('unknown').describe('The ID of this job run.')),
  'Attempt?': type(AttemptCountSchema).and(
    type('unknown').describe('The number of the attempt to run this job.'),
  ),
  'PreviousRunId?': type(IdStringSchema).and(
    type('unknown').describe(
      'The ID of the previous run of this job. For example, the <code>JobRunId</code> specified in the <code>StartJobRun</code> action.',
    ),
  ),
  'TriggerName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the trigger that started this job run.'),
  ),
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the job definition being used in this run.'),
  ),
  'StartedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The date and time at which this job run was started.'),
  ),
  'LastModifiedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The last time that this job run was modified.'),
  ),
  'CompletedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The date and time that this job run completed.'),
  ),
  'JobRunState?': type(JobRunStateSchema).and(
    type('unknown').describe(
      'The current state of the job run. For more information about the statuses of jobs that have terminated abnormally, see <a href="https://docs.aws.amazon.com/glue/latest/dg/job-run-statuses.html">Glue Job Run Statuses</a>.',
    ),
  ),
  'Arguments?': type(GenericMapSchema).and(
    type('unknown').describe(
      '<p>The job arguments associated with this run. For this job run, they replace the default arguments set in the job definition itself.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
    ),
  ),
  'ErrorMessage?': type(ErrorStringSchema).and(
    type('unknown').describe('An error message associated with this job run.'),
  ),
  'PredecessorRuns?': type(PredecessorListSchema).and(
    type('unknown').describe('A list of predecessors to this job run.'),
  ),
  'AllocatedCapacity?': type(IntegerValueSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) allocated to this JobRun. From 2 to 100 DPUs can be allocated; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
    ),
  ),
  'ExecutionTime?': type(ExecutionTimeSchema).and(
    type('unknown').describe(
      'The amount of time (in seconds) that the job run consumed resources.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      '<p>The <code>JobRun</code> timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. This value overrides the timeout value set in the parent job.</p> <p>Streaming jobs do not have a timeout. The default for non-streaming jobs is 2,880 minutes (48 hours).</p>',
    ),
  ),
  'MaxCapacity?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
    ),
  ),
  'WorkerType?': type(WorkerTypeSchema).and(
    type('unknown').describe(
      '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
    ),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
    ),
  ),
  'SecurityConfiguration?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the <code>SecurityConfiguration</code> structure to be used with this job run.',
    ),
  ),
  'LogGroupName?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The name of the log group for secure logging that can be server-side encrypted in Amazon CloudWatch using KMS. This name can be <code>/aws-glue/jobs/</code>, in which case the default encryption is <code>NONE</code>. If you add a role name and <code>SecurityConfiguration</code> name (in other words, <code>/aws-glue/jobs-yourRoleName-yourSecurityConfigurationName/</code>), then that security configuration is used to encrypt the log group.',
    ),
  ),
  'NotificationProperty?': type(NotificationPropertySchema).and(
    type('unknown').describe('Specifies configuration properties of a job run notification.'),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
    ),
  ),
  'DPUSeconds?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'This field populates only for Auto Scaling job runs, and represents the total time each executor ran during the lifecycle of a job run in seconds, multiplied by a DPU factor (1 for <code>G.1X</code>, 2 for <code>G.2X</code>, or 0.25 for <code>G.025X</code> workers). This value may be different than the <code>executionEngineRuntime</code> * <code>MaxCapacity</code> as in the case of Auto Scaling jobs, as the number of executors running at a given time may be less than the <code>MaxCapacity</code>. Therefore, it is possible that the value of <code>DPUSeconds</code> is less than <code>executionEngineRuntime</code> * <code>MaxCapacity</code>.',
    ),
  ),
  'ExecutionClass?': type(ExecutionClassSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
    ),
  ),
}).describe('Contains information about a job run.')

export type JobRunSchema = typeof JobRunSchema.infer

export const JobRunListSchema = type(JobRunSchema).array()

export type JobRunListSchema = typeof JobRunListSchema.infer

export const JobNodeDetailsSchema = type({
  'JobRuns?': type(JobRunListSchema).and(
    type('unknown').describe('The information for the job runs represented by the job node.'),
  ),
}).describe('The details of a Job node present in the workflow.')

export type JobNodeDetailsSchema = typeof JobNodeDetailsSchema.infer

export const CrawlSchema = type({
  'State?': type(CrawlStateSchema).and(type('unknown').describe('The state of the crawler.')),
  'StartedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The date and time on which the crawl started.'),
  ),
  'CompletedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The date and time on which the crawl completed.'),
  ),
  'ErrorMessage?': type(DescriptionStringSchema).and(
    type('unknown').describe('The error message associated with the crawl.'),
  ),
  'LogGroup?': type(LogGroupSchema).and(
    type('unknown').describe('The log group associated with the crawl.'),
  ),
  'LogStream?': type(LogStreamSchema).and(
    type('unknown').describe('The log stream associated with the crawl.'),
  ),
}).describe('The details of a crawl in the workflow.')

export type CrawlSchema = typeof CrawlSchema.infer

export const CrawlListSchema = type(CrawlSchema).array()

export type CrawlListSchema = typeof CrawlListSchema.infer

export const CrawlerNodeDetailsSchema = type({
  'Crawls?': type(CrawlListSchema).and(
    type('unknown').describe('A list of crawls represented by the crawl node.'),
  ),
}).describe('The details of a Crawler node present in the workflow.')

export type CrawlerNodeDetailsSchema = typeof CrawlerNodeDetailsSchema.infer

export const NodeSchema = type({
  'Type?': type(NodeTypeSchema).and(
    type('unknown').describe('The type of Glue component represented by the node.'),
  ),
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the Glue component represented by the node.'),
  ),
  'UniqueId?': type(NameStringSchema).and(
    type('unknown').describe('The unique Id assigned to the node within the workflow.'),
  ),
  'TriggerDetails?': type(TriggerNodeDetailsSchema).and(
    type('unknown').describe('Details of the Trigger when the node represents a Trigger.'),
  ),
  'JobDetails?': type(JobNodeDetailsSchema).and(
    type('unknown').describe('Details of the Job when the node represents a Job.'),
  ),
  'CrawlerDetails?': type(CrawlerNodeDetailsSchema).and(
    type('unknown').describe('Details of the crawler when the node represents a crawler.'),
  ),
}).describe('A node represents an Glue component (trigger, crawler, or job) on a workflow graph.')

export type NodeSchema = typeof NodeSchema.infer

export const NodeListSchema = type(NodeSchema).array()

export type NodeListSchema = typeof NodeListSchema.infer

export const EdgeSchema = type({
  'SourceId?': type(NameStringSchema).and(
    type('unknown').describe('The unique of the node within the workflow where the edge starts.'),
  ),
  'DestinationId?': type(NameStringSchema).and(
    type('unknown').describe('The unique of the node within the workflow where the edge ends.'),
  ),
}).describe(
  'An edge represents a directed connection between two Glue components that are part of the workflow the edge belongs to.',
)

export type EdgeSchema = typeof EdgeSchema.infer

export const EdgeListSchema = type(EdgeSchema).array()

export type EdgeListSchema = typeof EdgeListSchema.infer

export const WorkflowGraphSchema = type({
  'Nodes?': type(NodeListSchema).and(
    type('unknown').describe(
      'A list of the the Glue components belong to the workflow represented as nodes.',
    ),
  ),
  'Edges?': type(EdgeListSchema).and(
    type('unknown').describe(
      'A list of all the directed connections between the nodes belonging to the workflow.',
    ),
  ),
}).describe(
  'A workflow graph represents the complete workflow containing all the Glue components present in the workflow and all the directed connections between them.',
)

export type WorkflowGraphSchema = typeof WorkflowGraphSchema.infer

export const StartingEventBatchConditionSchema = type({
  'BatchSize?': type(NullableIntegerSchema).and(
    type('unknown').describe('Number of events in the batch.'),
  ),
  'BatchWindow?': type(NullableIntegerSchema).and(
    type('unknown').describe('Duration of the batch window in seconds.'),
  ),
}).describe(
  'The batch condition that started the workflow run. Either the number of events in the batch size arrived, in which case the BatchSize member is non-zero, or the batch window expired, in which case the BatchWindow member is non-zero.',
)

export type StartingEventBatchConditionSchema = typeof StartingEventBatchConditionSchema.infer

export const WorkflowRunSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('Name of the workflow that was run.'),
  ),
  'WorkflowRunId?': type(IdStringSchema).and(
    type('unknown').describe('The ID of this workflow run.'),
  ),
  'PreviousRunId?': type(IdStringSchema).and(
    type('unknown').describe('The ID of the previous workflow run.'),
  ),
  'WorkflowRunProperties?': type(WorkflowRunPropertiesSchema).and(
    type('unknown').describe('The workflow run properties which were set during the run.'),
  ),
  'StartedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The date and time when the workflow run was started.'),
  ),
  'CompletedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The date and time when the workflow run completed.'),
  ),
  'Status?': type(WorkflowRunStatusSchema).and(
    type('unknown').describe('The status of the workflow run.'),
  ),
  'ErrorMessage?': type(ErrorStringSchema).and(
    type('unknown').describe(
      'This error message describes any error that may have occurred in starting the workflow run. Currently the only error message is "Concurrent runs exceeded for workflow: <code>foo</code>."',
    ),
  ),
  'Statistics?': type(WorkflowRunStatisticsSchema).and(
    type('unknown').describe('The statistics of the run.'),
  ),
  'Graph?': type(WorkflowGraphSchema).and(
    type('unknown').describe(
      'The graph representing all the Glue components that belong to the workflow as nodes and directed connections between them as edges.',
    ),
  ),
  'StartingEventBatchCondition?': type(StartingEventBatchConditionSchema).and(
    type('unknown').describe('The batch condition that started the workflow run.'),
  ),
}).describe('A workflow run is an execution of a workflow providing all the runtime information.')

export type WorkflowRunSchema = typeof WorkflowRunSchema.infer

export const BlueprintDetailsSchema = type({
  'BlueprintName?': type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The name of the blueprint.'),
  ),
  'RunId?': type(IdStringSchema).and(type('unknown').describe('The run ID for this blueprint.')),
}).describe('The details of a blueprint.')

export type BlueprintDetailsSchema = typeof BlueprintDetailsSchema.infer

export const WorkflowSchema = type({
  'Name?': type(NameStringSchema).and(type('unknown').describe('The name of the workflow.')),
  'Description?': type(GenericStringSchema).and(
    type('unknown').describe('A description of the workflow.'),
  ),
  'DefaultRunProperties?': type(WorkflowRunPropertiesSchema).and(
    type('unknown').describe(
      'A collection of properties to be used as part of each execution of the workflow. The run properties are made available to each job in the workflow. A job can modify the properties for the next jobs in the flow.',
    ),
  ),
  'CreatedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The date and time when the workflow was created.'),
  ),
  'LastModifiedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The date and time when the workflow was last modified.'),
  ),
  'LastRun?': type(WorkflowRunSchema).and(
    type('unknown').describe('The information about the last execution of the workflow.'),
  ),
  'Graph?': type(WorkflowGraphSchema).and(
    type('unknown').describe(
      'The graph representing all the Glue components that belong to the workflow as nodes and directed connections between them as edges.',
    ),
  ),
  'MaxConcurrentRuns?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.',
    ),
  ),
  'BlueprintDetails?': type(BlueprintDetailsSchema).and(
    type('unknown').describe(
      'This structure indicates the details of the blueprint that this particular workflow is created from.',
    ),
  ),
}).describe(
  'A workflow is a collection of multiple dependent Glue jobs and crawlers that are run to complete a complex ETL task. A workflow manages the execution and monitoring of all its jobs and crawlers.',
)

export type WorkflowSchema = typeof WorkflowSchema.infer

export const WorkflowsSchema = type(type(WorkflowSchema).array()).and(type('1 <= unknown[] <= 25'))

export type WorkflowsSchema = typeof WorkflowsSchema.infer

export const WorkflowNamesSchema = type(type(NameStringSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type WorkflowNamesSchema = typeof WorkflowNamesSchema.infer

export const BatchGetWorkflowsResponseSchema = type({
  'Workflows?': type(WorkflowsSchema).and(
    type('unknown').describe('A list of workflow resource metadata.'),
  ),
  'MissingWorkflows?': type(WorkflowNamesSchema).and(
    type('unknown').describe('A list of names of workflows not found.'),
  ),
})

export type BatchGetWorkflowsResponseSchema = typeof BatchGetWorkflowsResponseSchema.infer

export const BatchGetWorkflowsRequestSchema = type({
  Names: type(WorkflowNamesSchema).and(
    type('unknown').describe(
      'A list of workflow names, which may be the names returned from the <code>ListWorkflows</code> operation.',
    ),
  ),
  'IncludeGraph?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to include a graph when returning the workflow resource metadata.',
    ),
  ),
})

export type BatchGetWorkflowsRequestSchema = typeof BatchGetWorkflowsRequestSchema.infer

export const BatchStopJobRunSuccessfulSubmissionSchema = type({
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the job definition used in the job run that was stopped.',
    ),
  ),
  'JobRunId?': type(IdStringSchema).and(
    type('unknown').describe('The <code>JobRunId</code> of the job run that was stopped.'),
  ),
}).describe('Records a successful request to stop a specified <code>JobRun</code>.')

export type BatchStopJobRunSuccessfulSubmissionSchema =
  typeof BatchStopJobRunSuccessfulSubmissionSchema.infer

export const BatchStopJobRunSuccessfulSubmissionListSchema = type(
  BatchStopJobRunSuccessfulSubmissionSchema,
).array()

export type BatchStopJobRunSuccessfulSubmissionListSchema =
  typeof BatchStopJobRunSuccessfulSubmissionListSchema.infer

export const BatchStopJobRunErrorSchema = type({
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the job definition that is used in the job run in question.',
    ),
  ),
  'JobRunId?': type(IdStringSchema).and(
    type('unknown').describe('The <code>JobRunId</code> of the job run in question.'),
  ),
  'ErrorDetail?': type(ErrorDetailSchema).and(
    type('unknown').describe('Specifies details about the error that was encountered.'),
  ),
}).describe('Records an error that occurred when attempting to stop a specified job run.')

export type BatchStopJobRunErrorSchema = typeof BatchStopJobRunErrorSchema.infer

export const BatchStopJobRunErrorListSchema = type(BatchStopJobRunErrorSchema).array()

export type BatchStopJobRunErrorListSchema = typeof BatchStopJobRunErrorListSchema.infer

export const BatchStopJobRunResponseSchema = type({
  'SuccessfulSubmissions?': type(BatchStopJobRunSuccessfulSubmissionListSchema).and(
    type('unknown').describe(
      'A list of the JobRuns that were successfully submitted for stopping.',
    ),
  ),
  'Errors?': type(BatchStopJobRunErrorListSchema).and(
    type('unknown').describe(
      'A list of the errors that were encountered in trying to stop <code>JobRuns</code>, including the <code>JobRunId</code> for which each error was encountered and details about the error.',
    ),
  ),
})

export type BatchStopJobRunResponseSchema = typeof BatchStopJobRunResponseSchema.infer

export const BatchStopJobRunJobRunIdListSchema = type(type(IdStringSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type BatchStopJobRunJobRunIdListSchema = typeof BatchStopJobRunJobRunIdListSchema.infer

export const BatchStopJobRunRequestSchema = type({
  JobName: type(NameStringSchema).and(
    type('unknown').describe('The name of the job definition for which to stop job runs.'),
  ),
  JobRunIds: type(BatchStopJobRunJobRunIdListSchema).and(
    type('unknown').describe(
      'A list of the <code>JobRunIds</code> that should be stopped for that job definition.',
    ),
  ),
})

export type BatchStopJobRunRequestSchema = typeof BatchStopJobRunRequestSchema.infer

export const BoundedPartitionValueListSchema = type(type(ValueStringSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type BoundedPartitionValueListSchema = typeof BoundedPartitionValueListSchema.infer

export const BatchUpdatePartitionFailureEntrySchema = type({
  'PartitionValueList?': type(BoundedPartitionValueListSchema).and(
    type('unknown').describe('A list of values defining the partitions.'),
  ),
  'ErrorDetail?': type(ErrorDetailSchema).and(
    type('unknown').describe('The details about the batch update partition error.'),
  ),
}).describe('Contains information about a batch update partition error.')

export type BatchUpdatePartitionFailureEntrySchema =
  typeof BatchUpdatePartitionFailureEntrySchema.infer

export const BatchUpdatePartitionFailureListSchema = type(
  BatchUpdatePartitionFailureEntrySchema,
).array()

export type BatchUpdatePartitionFailureListSchema =
  typeof BatchUpdatePartitionFailureListSchema.infer

export const BatchUpdatePartitionResponseSchema = type({
  'Errors?': type(BatchUpdatePartitionFailureListSchema).and(
    type('unknown').describe(
      'The errors encountered when trying to update the requested partitions. A list of <code>BatchUpdatePartitionFailureEntry</code> objects.',
    ),
  ),
})

export type BatchUpdatePartitionResponseSchema = typeof BatchUpdatePartitionResponseSchema.infer

export const BatchUpdatePartitionRequestEntrySchema = type({
  PartitionValueList: type(BoundedPartitionValueListSchema).and(
    type('unknown').describe('A list of values defining the partitions.'),
  ),
  PartitionInput: type(PartitionInputSchema).and(
    type('unknown').describe('The structure used to update a partition.'),
  ),
}).describe('A structure that contains the values and structure used to update a partition.')

export type BatchUpdatePartitionRequestEntrySchema =
  typeof BatchUpdatePartitionRequestEntrySchema.infer

export const BatchUpdatePartitionRequestEntryListSchema = type(
  type(BatchUpdatePartitionRequestEntrySchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type BatchUpdatePartitionRequestEntryListSchema =
  typeof BatchUpdatePartitionRequestEntryListSchema.infer

export const BatchUpdatePartitionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the catalog in which the partition is to be updated. Currently, this should be the Amazon Web Services account ID.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the metadata database in which the partition is to be updated.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the metadata table in which the partition is to be updated.',
    ),
  ),
  Entries: type(BatchUpdatePartitionRequestEntryListSchema).and(
    type('unknown').describe(
      'A list of up to 100 <code>BatchUpdatePartitionRequestEntry</code> objects to update.',
    ),
  ),
})

export type BatchUpdatePartitionRequestSchema = typeof BatchUpdatePartitionRequestSchema.infer

export const CancelDataQualityRuleRecommendationRunResponseSchema = type({})

export type CancelDataQualityRuleRecommendationRunResponseSchema =
  typeof CancelDataQualityRuleRecommendationRunResponseSchema.infer

export const CancelDataQualityRuleRecommendationRunRequestSchema = type({
  RunId: type(HashStringSchema).and(
    type('unknown').describe('The unique run identifier associated with this run.'),
  ),
})

export type CancelDataQualityRuleRecommendationRunRequestSchema =
  typeof CancelDataQualityRuleRecommendationRunRequestSchema.infer

export const CancelDataQualityRulesetEvaluationRunResponseSchema = type({})

export type CancelDataQualityRulesetEvaluationRunResponseSchema =
  typeof CancelDataQualityRulesetEvaluationRunResponseSchema.infer

export const CancelDataQualityRulesetEvaluationRunRequestSchema = type({
  RunId: type(HashStringSchema).and(
    type('unknown').describe('The unique run identifier associated with this run.'),
  ),
})

export type CancelDataQualityRulesetEvaluationRunRequestSchema =
  typeof CancelDataQualityRulesetEvaluationRunRequestSchema.infer

export const TaskStatusTypeSchema = type(
  "'STARTING' | 'RUNNING' | 'STOPPING' | 'STOPPED' | 'SUCCEEDED' | 'FAILED' | 'TIMEOUT'",
)

export type TaskStatusTypeSchema = typeof TaskStatusTypeSchema.infer

export const CancelMLTaskRunResponseSchema = type({
  'TransformId?': type(HashStringSchema).and(
    type('unknown').describe('The unique identifier of the machine learning transform.'),
  ),
  'TaskRunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique identifier for the task run.'),
  ),
  'Status?': type(TaskStatusTypeSchema).and(type('unknown').describe('The status for this run.')),
})

export type CancelMLTaskRunResponseSchema = typeof CancelMLTaskRunResponseSchema.infer

export const CancelMLTaskRunRequestSchema = type({
  TransformId: type(HashStringSchema).and(
    type('unknown').describe('The unique identifier of the machine learning transform.'),
  ),
  TaskRunId: type(HashStringSchema).and(
    type('unknown').describe('A unique identifier for the task run.'),
  ),
})

export type CancelMLTaskRunRequestSchema = typeof CancelMLTaskRunRequestSchema.infer

export const CancelStatementResponseSchema = type({})

export type CancelStatementResponseSchema = typeof CancelStatementResponseSchema.infer

export const CancelStatementRequestSchema = type({
  SessionId: type(NameStringSchema).and(
    type('unknown').describe('The Session ID of the statement to be cancelled.'),
  ),
  Id: type(IntegerValueSchema).and(
    type('unknown').describe('The ID of the statement to be cancelled.'),
  ),
  'RequestOrigin?': type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The origin of the request to cancel the statement.'),
  ),
})

export type CancelStatementRequestSchema = typeof CancelStatementRequestSchema.infer

export const IllegalSessionStateExceptionSchema = type('unknown')

export type IllegalSessionStateExceptionSchema = typeof IllegalSessionStateExceptionSchema.infer

export const IsVersionValidSchema = type('boolean')

export type IsVersionValidSchema = typeof IsVersionValidSchema.infer

export const SchemaValidationErrorSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))

export type SchemaValidationErrorSchema = typeof SchemaValidationErrorSchema.infer

export const CheckSchemaVersionValidityResponseSchema = type({
  'Valid?': type(IsVersionValidSchema).and(
    type('unknown').describe('Return true, if the schema is valid and false otherwise.'),
  ),
  'Error?': type(SchemaValidationErrorSchema).and(
    type('unknown').describe('A validation failure error message.'),
  ),
})

export type CheckSchemaVersionValidityResponseSchema =
  typeof CheckSchemaVersionValidityResponseSchema.infer

export const DataFormatSchema = type("'AVRO' | 'JSON' | 'PROTOBUF'")

export type DataFormatSchema = typeof DataFormatSchema.infer

export const SchemaDefinitionStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 170000 || ctx.mustBe('at most 170000 characters'))

export type SchemaDefinitionStringSchema = typeof SchemaDefinitionStringSchema.infer

export const CheckSchemaVersionValidityInputSchema = type({
  DataFormat: type(DataFormatSchema).and(
    type('unknown').describe(
      'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
    ),
  ),
  SchemaDefinition: type(SchemaDefinitionStringSchema).and(
    type('unknown').describe('The definition of the schema that has to be validated.'),
  ),
})

export type CheckSchemaVersionValidityInputSchema =
  typeof CheckSchemaVersionValidityInputSchema.infer

export const CreateBlueprintResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('Returns the name of the blueprint that was registered.'),
  ),
})

export type CreateBlueprintResponseSchema = typeof CreateBlueprintResponseSchema.infer

export const OrchestrationS3LocationSchema = type('string')
  .and(/^s3:\/\/([^\/]+)\/([^\/]+\/)*([^\/]+)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type OrchestrationS3LocationSchema = typeof OrchestrationS3LocationSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagsMapSchema = type({ '[string]': TagValueSchema })

export type TagsMapSchema = typeof TagsMapSchema.infer

export const CreateBlueprintRequestSchema = type({
  Name: type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The name of the blueprint.'),
  ),
  'Description?': type(Generic512CharStringSchema).and(
    type('unknown').describe('A description of the blueprint.'),
  ),
  BlueprintLocation: type(OrchestrationS3LocationSchema).and(
    type('unknown').describe('Specifies a path in Amazon S3 where the blueprint is published.'),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe('The tags to be applied to this blueprint.'),
  ),
})

export type CreateBlueprintRequestSchema = typeof CreateBlueprintRequestSchema.infer

export const CreateClassifierResponseSchema = type({})

export type CreateClassifierResponseSchema = typeof CreateClassifierResponseSchema.infer

export const ClassificationSchema = type('string')

export type ClassificationSchema = typeof ClassificationSchema.infer

export const GrokPatternSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type GrokPatternSchema = typeof GrokPatternSchema.infer

export const CustomPatternsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 16000 || ctx.mustBe('at most 16000 characters'))

export type CustomPatternsSchema = typeof CustomPatternsSchema.infer

export const CreateGrokClassifierRequestSchema = type({
  Classification: type(ClassificationSchema).and(
    type('unknown').describe(
      'An identifier of the data format that the classifier matches, such as Twitter, JSON, Omniture logs, Amazon CloudWatch Logs, and so on.',
    ),
  ),
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the new classifier.')),
  GrokPattern: type(GrokPatternSchema).and(
    type('unknown').describe('The grok pattern used by this classifier.'),
  ),
  'CustomPatterns?': type(CustomPatternsSchema).and(
    type('unknown').describe('Optional custom grok patterns used by this classifier.'),
  ),
}).describe('Specifies a <code>grok</code> classifier for <code>CreateClassifier</code> to create.')

export type CreateGrokClassifierRequestSchema = typeof CreateGrokClassifierRequestSchema.infer

export const RowTagSchema = type('string')

export type RowTagSchema = typeof RowTagSchema.infer

export const CreateXMLClassifierRequestSchema = type({
  Classification: type(ClassificationSchema).and(
    type('unknown').describe('An identifier of the data format that the classifier matches.'),
  ),
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the classifier.')),
  'RowTag?': type(RowTagSchema).and(
    type('unknown').describe(
      'The XML tag designating the element that contains each record in an XML document being parsed. This can\'t identify a self-closing element (closed by <code>/&gt;</code>). An empty row element that contains only attributes can be parsed as long as it ends with a closing tag (for example, <code>&lt;row item_a="A" item_b="B"&gt;&lt;/row&gt;</code> is okay, but <code>&lt;row item_a="A" item_b="B" /&gt;</code> is not).',
    ),
  ),
}).describe('Specifies an XML classifier for <code>CreateClassifier</code> to create.')

export type CreateXMLClassifierRequestSchema = typeof CreateXMLClassifierRequestSchema.infer

export const JsonPathSchema = type('string')

export type JsonPathSchema = typeof JsonPathSchema.infer

export const CreateJsonClassifierRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the classifier.')),
  JsonPath: type(JsonPathSchema).and(
    type('unknown').describe(
      'A <code>JsonPath</code> string defining the JSON data for the classifier to classify. Glue supports a subset of JsonPath, as described in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html#custom-classifier-json">Writing JsonPath Custom Classifiers</a>.',
    ),
  ),
}).describe('Specifies a JSON classifier for <code>CreateClassifier</code> to create.')

export type CreateJsonClassifierRequestSchema = typeof CreateJsonClassifierRequestSchema.infer

export const CsvColumnDelimiterSchema = type('string')
  .and(/[^\r\n]/)
  .narrow((data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'))

export type CsvColumnDelimiterSchema = typeof CsvColumnDelimiterSchema.infer

export const CsvQuoteSymbolSchema = type('string')
  .and(/[^\r\n]/)
  .narrow((data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'))

export type CsvQuoteSymbolSchema = typeof CsvQuoteSymbolSchema.infer

export const CsvHeaderOptionSchema = type("'UNKNOWN' | 'PRESENT' | 'ABSENT'")

export type CsvHeaderOptionSchema = typeof CsvHeaderOptionSchema.infer

export const CsvHeaderSchema = type(NameStringSchema).array()

export type CsvHeaderSchema = typeof CsvHeaderSchema.infer

export const CustomDatatypesSchema = type(NameStringSchema).array()

export type CustomDatatypesSchema = typeof CustomDatatypesSchema.infer

export const CreateCsvClassifierRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the classifier.')),
  'Delimiter?': type(CsvColumnDelimiterSchema).and(
    type('unknown').describe(
      'A custom symbol to denote what separates each column entry in the row.',
    ),
  ),
  'QuoteSymbol?': type(CsvQuoteSymbolSchema).and(
    type('unknown').describe(
      'A custom symbol to denote what combines content into a single column value. Must be different from the column delimiter.',
    ),
  ),
  'ContainsHeader?': type(CsvHeaderOptionSchema).and(
    type('unknown').describe('Indicates whether the CSV file contains a header.'),
  ),
  'Header?': type(CsvHeaderSchema).and(
    type('unknown').describe('A list of strings representing column names.'),
  ),
  'DisableValueTrimming?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Specifies not to trim values before identifying the type of column values. The default value is true.',
    ),
  ),
  'AllowSingleColumn?': type(NullableBooleanSchema).and(
    type('unknown').describe('Enables the processing of files that contain only one column.'),
  ),
  'CustomDatatypeConfigured?': type(NullableBooleanSchema).and(
    type('unknown').describe('Enables the configuration of custom datatypes.'),
  ),
  'CustomDatatypes?': type(CustomDatatypesSchema).and(
    type('unknown').describe('Creates a list of supported custom datatypes.'),
  ),
}).describe('Specifies a custom CSV classifier for <code>CreateClassifier</code> to create.')

export type CreateCsvClassifierRequestSchema = typeof CreateCsvClassifierRequestSchema.infer

export const CreateClassifierRequestSchema = type({
  'GrokClassifier?': type(CreateGrokClassifierRequestSchema).and(
    type('unknown').describe(
      'A <code>GrokClassifier</code> object specifying the classifier to create.',
    ),
  ),
  'XMLClassifier?': type(CreateXMLClassifierRequestSchema).and(
    type('unknown').describe(
      'An <code>XMLClassifier</code> object specifying the classifier to create.',
    ),
  ),
  'JsonClassifier?': type(CreateJsonClassifierRequestSchema).and(
    type('unknown').describe(
      'A <code>JsonClassifier</code> object specifying the classifier to create.',
    ),
  ),
  'CsvClassifier?': type(CreateCsvClassifierRequestSchema).and(
    type('unknown').describe(
      'A <code>CsvClassifier</code> object specifying the classifier to create.',
    ),
  ),
})

export type CreateClassifierRequestSchema = typeof CreateClassifierRequestSchema.infer

export const CreateConnectionResponseSchema = type({})

export type CreateConnectionResponseSchema = typeof CreateConnectionResponseSchema.infer

export const ConnectionTypeSchema = type(
  "'JDBC' | 'SFTP' | 'MONGODB' | 'KAFKA' | 'NETWORK' | 'MARKETPLACE' | 'CUSTOM'",
)

export type ConnectionTypeSchema = typeof ConnectionTypeSchema.infer

export const MatchCriteriaSchema = type(type(NameStringSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type MatchCriteriaSchema = typeof MatchCriteriaSchema.infer

export const ConnectionPropertiesSchema = type({ '[string]': ValueStringSchema })

export type ConnectionPropertiesSchema = typeof ConnectionPropertiesSchema.infer

export const SecurityGroupIdListSchema = type(type(NameStringSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type SecurityGroupIdListSchema = typeof SecurityGroupIdListSchema.infer

export const PhysicalConnectionRequirementsSchema = type({
  'SubnetId?': type(NameStringSchema).and(
    type('unknown').describe('The subnet ID used by the connection.'),
  ),
  'SecurityGroupIdList?': type(SecurityGroupIdListSchema).and(
    type('unknown').describe('The security group ID list used by the connection.'),
  ),
  'AvailabilityZone?': type(NameStringSchema).and(
    type('unknown').describe(
      "The connection's Availability Zone. This field is redundant because the specified subnet implies the Availability Zone to be used. Currently the field must be populated, but it will be deprecated in the future.",
    ),
  ),
}).describe('Specifies the physical requirements for a connection.')

export type PhysicalConnectionRequirementsSchema = typeof PhysicalConnectionRequirementsSchema.infer

export const ConnectionInputSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the connection. Connection will not function as expected without a name.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The description of the connection.'),
  ),
  ConnectionType: type(ConnectionTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the connection. Currently, these types are supported:</p> <ul> <li> <p> <code>JDBC</code> - Designates a connection to a database through Java Database Connectivity (JDBC).</p> <p> <code>JDBC</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: All of (<code>HOST</code>, <code>PORT</code>, <code>JDBC_ENGINE</code>) or <code>JDBC_CONNECTION_URL</code>.</p> </li> <li> <p>Required: All of (<code>USERNAME</code>, <code>PASSWORD</code>) or <code>SECRET_ID</code>.</p> </li> <li> <p>Optional: <code>JDBC_ENFORCE_SSL</code>, <code>CUSTOM_JDBC_CERT</code>, <code>CUSTOM_JDBC_CERT_STRING</code>, <code>SKIP_CUSTOM_JDBC_CERT_VALIDATION</code>. These parameters are used to configure SSL with JDBC.</p> </li> </ul> </li> <li> <p> <code>KAFKA</code> - Designates a connection to an Apache Kafka streaming platform.</p> <p> <code>KAFKA</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: <code>KAFKA_BOOTSTRAP_SERVERS</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SSL_ENABLED</code>, <code>KAFKA_CUSTOM_CERT</code>, <code>KAFKA_SKIP_CUSTOM_CERT_VALIDATION</code>. These parameters are used to configure SSL with <code>KAFKA</code>.</p> </li> <li> <p>Optional: <code>KAFKA_CLIENT_KEYSTORE</code>, <code>KAFKA_CLIENT_KEYSTORE_PASSWORD</code>, <code>KAFKA_CLIENT_KEY_PASSWORD</code>, <code>ENCRYPTED_KAFKA_CLIENT_KEYSTORE_PASSWORD</code>, <code>ENCRYPTED_KAFKA_CLIENT_KEY_PASSWORD</code>. These parameters are used to configure TLS client configuration with SSL in <code>KAFKA</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SASL_MECHANISM</code>. Can be specified as <code>SCRAM-SHA-512</code>, <code>GSSAPI</code>, or <code>AWS_MSK_IAM</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SASL_SCRAM_USERNAME</code>, <code>KAFKA_SASL_SCRAM_PASSWORD</code>, <code>ENCRYPTED_KAFKA_SASL_SCRAM_PASSWORD</code>. These parameters are used to configure SASL/SCRAM-SHA-512 authentication with <code>KAFKA</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SASL_GSSAPI_KEYTAB</code>, <code>KAFKA_SASL_GSSAPI_KRB5_CONF</code>, <code>KAFKA_SASL_GSSAPI_SERVICE</code>, <code>KAFKA_SASL_GSSAPI_PRINCIPAL</code>. These parameters are used to configure SASL/GSSAPI authentication with <code>KAFKA</code>.</p> </li> </ul> </li> <li> <p> <code>MONGODB</code> - Designates a connection to a MongoDB document database.</p> <p> <code>MONGODB</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: <code>CONNECTION_URL</code>.</p> </li> <li> <p>Required: All of (<code>USERNAME</code>, <code>PASSWORD</code>) or <code>SECRET_ID</code>.</p> </li> </ul> </li> <li> <p> <code>NETWORK</code> - Designates a network connection to a data source within an Amazon Virtual Private Cloud environment (Amazon VPC).</p> <p> <code>NETWORK</code> Connections do not require ConnectionParameters. Instead, provide a PhysicalConnectionRequirements.</p> </li> <li> <p> <code>MARKETPLACE</code> - Uses configuration settings contained in a connector purchased from Amazon Web Services Marketplace to read from and write to data stores that are not natively supported by Glue.</p> <p> <code>MARKETPLACE</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: <code>CONNECTOR_TYPE</code>, <code>CONNECTOR_URL</code>, <code>CONNECTOR_CLASS_NAME</code>, <code>CONNECTION_URL</code>.</p> </li> <li> <p>Required for <code>JDBC</code> <code>CONNECTOR_TYPE</code> connections: All of (<code>USERNAME</code>, <code>PASSWORD</code>) or <code>SECRET_ID</code>.</p> </li> </ul> </li> <li> <p> <code>CUSTOM</code> - Uses configuration settings contained in a custom connector to read from and write to data stores that are not natively supported by Glue.</p> </li> </ul> <p> <code>SFTP</code> is not supported.</p> <p>For more information about how optional ConnectionProperties are used to configure features in Glue, consult <a href="https://docs.aws.amazon.com/glue/latest/dg/connection-defining.html">Glue connection properties</a>.</p> <p>For more information about how optional ConnectionProperties are used to configure features in Glue Studio, consult <a href="https://docs.aws.amazon.com/glue/latest/ug/connectors-chapter.html">Using connectors and connections</a>.</p>',
    ),
  ),
  'MatchCriteria?': type(MatchCriteriaSchema).and(
    type('unknown').describe('A list of criteria that can be used in selecting this connection.'),
  ),
  ConnectionProperties: type(ConnectionPropertiesSchema).and(
    type('unknown').describe('These key-value pairs define parameters for the connection.'),
  ),
  'PhysicalConnectionRequirements?': type(PhysicalConnectionRequirementsSchema).and(
    type('unknown').describe(
      'A map of physical connection requirements, such as virtual private cloud (VPC) and <code>SecurityGroup</code>, that are needed to successfully make this connection.',
    ),
  ),
}).describe('A structure that is used to specify a connection to create or update.')

export type ConnectionInputSchema = typeof ConnectionInputSchema.infer

export const CreateConnectionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog in which to create the connection. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  ConnectionInput: type(ConnectionInputSchema).and(
    type('unknown').describe(
      'A <code>ConnectionInput</code> object defining the connection to create.',
    ),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe('The tags you assign to the connection.'),
  ),
})

export type CreateConnectionRequestSchema = typeof CreateConnectionRequestSchema.infer

export const CreateCrawlerResponseSchema = type({})

export type CreateCrawlerResponseSchema = typeof CreateCrawlerResponseSchema.infer

export const CreateCrawlerRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('Name of the new crawler.')),
  Role: type(RoleSchema).and(
    type('unknown').describe(
      'The IAM role or Amazon Resource Name (ARN) of an IAM role used by the new crawler to access customer resources.',
    ),
  ),
  'DatabaseName?': type(DatabaseNameSchema).and(
    type('unknown').describe(
      'The Glue database where results are written, such as: <code>arn:aws:daylight:us-east-1::database/sometable/*</code>.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the new crawler.'),
  ),
  Targets: type(CrawlerTargetsSchema).and(
    type('unknown').describe('A list of collection of targets to crawl.'),
  ),
  'Schedule?': type(CronExpressionSchema).and(
    type('unknown').describe(
      'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
    ),
  ),
  'Classifiers?': type(ClassifierNameListSchema).and(
    type('unknown').describe(
      'A list of custom classifiers that the user has registered. By default, all built-in classifiers are included in a crawl, but these custom classifiers always override the default classifiers for a given classification.',
    ),
  ),
  'TablePrefix?': type(TablePrefixSchema).and(
    type('unknown').describe('The table prefix used for catalog tables that are created.'),
  ),
  'SchemaChangePolicy?': type(SchemaChangePolicySchema).and(
    type('unknown').describe("The policy for the crawler's update and deletion behavior."),
  ),
  'RecrawlPolicy?': type(RecrawlPolicySchema).and(
    type('unknown').describe(
      'A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.',
    ),
  ),
  'LineageConfiguration?': type(LineageConfigurationSchema).and(
    type('unknown').describe('Specifies data lineage configuration settings for the crawler.'),
  ),
  'LakeFormationConfiguration?': type(LakeFormationConfigurationSchema).and(
    type('unknown').describe('Specifies Lake Formation configuration settings for the crawler.'),
  ),
  'Configuration?': type(CrawlerConfigurationSchema).and(
    type('unknown').describe(
      'Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler\'s behavior. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html">Setting crawler configuration options</a>.',
    ),
  ),
  'CrawlerSecurityConfiguration?': type(CrawlerSecurityConfigurationSchema).and(
    type('unknown').describe(
      'The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.',
    ),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'The tags to use with this crawler request. You may use tags to limit access to the crawler. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
    ),
  ),
})

export type CreateCrawlerRequestSchema = typeof CreateCrawlerRequestSchema.infer

export const CreateCustomEntityTypeResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the custom pattern you created.'),
  ),
})

export type CreateCustomEntityTypeResponseSchema = typeof CreateCustomEntityTypeResponseSchema.infer

export const CreateCustomEntityTypeRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'A name for the custom pattern that allows it to be retrieved or deleted later. This name must be unique per Amazon Web Services account.',
    ),
  ),
  RegexString: type(NameStringSchema).and(
    type('unknown').describe(
      'A regular expression string that is used for detecting sensitive data in a custom pattern.',
    ),
  ),
  'ContextWords?': type(ContextWordsSchema).and(
    type('unknown').describe(
      '<p>A list of context words. If none of these context words are found within the vicinity of the regular expression the data will not be detected as sensitive data.</p> <p>If no context words are passed only a regular expression is checked.</p>',
    ),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe('A list of tags applied to the custom entity type.'),
  ),
})

export type CreateCustomEntityTypeRequestSchema = typeof CreateCustomEntityTypeRequestSchema.infer

export const IdempotentParameterMismatchExceptionSchema = type('unknown')

export type IdempotentParameterMismatchExceptionSchema =
  typeof IdempotentParameterMismatchExceptionSchema.infer

export const CreateDataQualityRulesetResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('A unique name for the data quality ruleset.'),
  ),
})

export type CreateDataQualityRulesetResponseSchema =
  typeof CreateDataQualityRulesetResponseSchema.infer

export const DataQualityRulesetStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))

export type DataQualityRulesetStringSchema = typeof DataQualityRulesetStringSchema.infer

export const DataQualityTargetTableSchema = type({
  TableName: type(NameStringSchema).and(type('unknown').describe('The name of the Glue table.')),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the database where the Glue table exists.'),
  ),
  'CatalogId?': type(NameStringSchema).and(
    type('unknown').describe('The catalog id where the Glue table exists.'),
  ),
}).describe('An object representing an Glue table.')

export type DataQualityTargetTableSchema = typeof DataQualityTargetTableSchema.infer

export const CreateDataQualityRulesetRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('A unique name for the data quality ruleset.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the data quality ruleset.'),
  ),
  Ruleset: type(DataQualityRulesetStringSchema).and(
    type('unknown').describe(
      'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
    ),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe('A list of tags applied to the data quality ruleset.'),
  ),
  'TargetTable?': type(DataQualityTargetTableSchema).and(
    type('unknown').describe('A target table associated with the data quality ruleset.'),
  ),
  'ClientToken?': type(HashStringSchema).and(
    type('unknown').describe(
      'Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.',
    ),
  ),
})

export type CreateDataQualityRulesetRequestSchema =
  typeof CreateDataQualityRulesetRequestSchema.infer

export const CreateDatabaseResponseSchema = type({})

export type CreateDatabaseResponseSchema = typeof CreateDatabaseResponseSchema.infer

export const URISchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type URISchema = typeof URISchema.infer

export const DataLakePrincipalStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DataLakePrincipalStringSchema = typeof DataLakePrincipalStringSchema.infer

export const DataLakePrincipalSchema = type({
  'DataLakePrincipalIdentifier?': type(DataLakePrincipalStringSchema).and(
    type('unknown').describe('An identifier for the Lake Formation principal.'),
  ),
}).describe('The Lake Formation principal.')

export type DataLakePrincipalSchema = typeof DataLakePrincipalSchema.infer

export const PermissionSchema = type(
  "'ALL' | 'SELECT' | 'ALTER' | 'DROP' | 'DELETE' | 'INSERT' | 'CREATE_DATABASE' | 'CREATE_TABLE' | 'DATA_LOCATION_ACCESS'",
)

export type PermissionSchema = typeof PermissionSchema.infer

export const PermissionListSchema = type(PermissionSchema).array()

export type PermissionListSchema = typeof PermissionListSchema.infer

export const PrincipalPermissionsSchema = type({
  'Principal?': type(DataLakePrincipalSchema).and(
    type('unknown').describe('The principal who is granted permissions.'),
  ),
  'Permissions?': type(PermissionListSchema).and(
    type('unknown').describe('The permissions that are granted to the principal.'),
  ),
}).describe('Permissions granted to a principal.')

export type PrincipalPermissionsSchema = typeof PrincipalPermissionsSchema.infer

export const PrincipalPermissionsListSchema = type(PrincipalPermissionsSchema).array()

export type PrincipalPermissionsListSchema = typeof PrincipalPermissionsListSchema.infer

export const DatabaseIdentifierSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe('The ID of the Data Catalog in which the database resides.'),
  ),
  'DatabaseName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database.'),
  ),
  'Region?': type(NameStringSchema).and(type('unknown').describe('Region of the target database.')),
}).describe('A structure that describes a target database for resource linking.')

export type DatabaseIdentifierSchema = typeof DatabaseIdentifierSchema.infer

export const FederationIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type FederationIdentifierSchema = typeof FederationIdentifierSchema.infer

export const FederatedDatabaseSchema = type({
  'Identifier?': type(FederationIdentifierSchema).and(
    type('unknown').describe('A unique identifier for the federated database.'),
  ),
  'ConnectionName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the connection to the external metastore.'),
  ),
}).describe('A database that points to an entity outside the Glue Data Catalog.')

export type FederatedDatabaseSchema = typeof FederatedDatabaseSchema.infer

export const DatabaseInputSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the database. For Hive compatibility, this is folded to lowercase when it is stored.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the database.'),
  ),
  'LocationUri?': type(URISchema).and(
    type('unknown').describe('The location of the database (for example, an HDFS path). '),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe(
      '<p>These key-value pairs define parameters and properties of the database.</p> <p>These key-value pairs define parameters and properties of the database.</p>',
    ),
  ),
  'CreateTableDefaultPermissions?': type(PrincipalPermissionsListSchema).and(
    type('unknown').describe(
      'Creates a set of default permissions on the table for principals. Used by Lake Formation. Not used in the normal course of Glue operations.',
    ),
  ),
  'TargetDatabase?': type(DatabaseIdentifierSchema).and(
    type('unknown').describe(
      'A <code>DatabaseIdentifier</code> structure that describes a target database for resource linking.',
    ),
  ),
  'FederatedDatabase?': type(FederatedDatabaseSchema).and(
    type('unknown').describe(
      'A <code>FederatedDatabase</code> structure that references an entity outside the Glue Data Catalog.',
    ),
  ),
}).describe('The structure used to create or update a database.')

export type DatabaseInputSchema = typeof DatabaseInputSchema.infer

export const CreateDatabaseRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog in which to create the database. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseInput: type(DatabaseInputSchema).and(
    type('unknown').describe('The metadata for the database.'),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe('The tags you assign to the database.'),
  ),
})

export type CreateDatabaseRequestSchema = typeof CreateDatabaseRequestSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationExceptionSchema =
  typeof ConcurrentModificationExceptionSchema.infer

export const FederatedResourceAlreadyExistsExceptionSchema = type('unknown')

export type FederatedResourceAlreadyExistsExceptionSchema =
  typeof FederatedResourceAlreadyExistsExceptionSchema.infer

export const CreateDevEndpointResponseSchema = type({
  'EndpointName?': type(GenericStringSchema).and(
    type('unknown').describe('The name assigned to the new <code>DevEndpoint</code>.'),
  ),
  'Status?': type(GenericStringSchema).and(
    type('unknown').describe('The current status of the new <code>DevEndpoint</code>.'),
  ),
  'SecurityGroupIds?': type(StringListSchema).and(
    type('unknown').describe('The security groups assigned to the new <code>DevEndpoint</code>.'),
  ),
  'SubnetId?': type(GenericStringSchema).and(
    type('unknown').describe('The subnet ID assigned to the new <code>DevEndpoint</code>.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role assigned to the new <code>DevEndpoint</code>.',
    ),
  ),
  'YarnEndpointAddress?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The address of the YARN endpoint used by this <code>DevEndpoint</code>.',
    ),
  ),
  'ZeppelinRemoteSparkInterpreterPort?': type(IntegerValueSchema).and(
    type('unknown').describe('The Apache Zeppelin port for the remote Apache Spark interpreter.'),
  ),
  'NumberOfNodes?': type(IntegerValueSchema).and(
    type('unknown').describe(
      'The number of Glue Data Processing Units (DPUs) allocated to this DevEndpoint.',
    ),
  ),
  'WorkerType?': type(WorkerTypeSchema).and(
    type('unknown').describe(
      'The type of predefined worker that is allocated to the development endpoint. May be a value of Standard, G.1X, or G.2X.',
    ),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      '<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for running your ETL scripts on development endpoints. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p>',
    ),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of workers of a defined <code>workerType</code> that are allocated to the development endpoint.',
    ),
  ),
  'AvailabilityZone?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Availability Zone where this <code>DevEndpoint</code> is located.',
    ),
  ),
  'VpcId?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The ID of the virtual private cloud (VPC) used by this <code>DevEndpoint</code>.',
    ),
  ),
  'ExtraPythonLibsS3Path?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The paths to one or more Python libraries in an S3 bucket that will be loaded in your <code>DevEndpoint</code>.',
    ),
  ),
  'ExtraJarsS3Path?': type(GenericStringSchema).and(
    type('unknown').describe(
      'Path to one or more Java <code>.jar</code> files in an S3 bucket that will be loaded in your <code>DevEndpoint</code>.',
    ),
  ),
  'FailureReason?': type(GenericStringSchema).and(
    type('unknown').describe('The reason for a current failure in this <code>DevEndpoint</code>.'),
  ),
  'SecurityConfiguration?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the <code>SecurityConfiguration</code> structure being used with this <code>DevEndpoint</code>.',
    ),
  ),
  'CreatedTimestamp?': type(TimestampValueSchema).and(
    type('unknown').describe(
      'The point in time at which this <code>DevEndpoint</code> was created.',
    ),
  ),
  'Arguments?': type(MapValueSchema).and(
    type('unknown').describe(
      '<p>The map of arguments used to configure this <code>DevEndpoint</code>.</p> <p>Valid arguments are:</p> <ul> <li> <p> <code>"--enable-glue-datacatalog": ""</code> </p> </li> </ul> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
    ),
  ),
})

export type CreateDevEndpointResponseSchema = typeof CreateDevEndpointResponseSchema.infer

export const CreateDevEndpointRequestSchema = type({
  EndpointName: type(GenericStringSchema).and(
    type('unknown').describe('The name to be assigned to the new <code>DevEndpoint</code>.'),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe('The IAM role for the <code>DevEndpoint</code>.'),
  ),
  'SecurityGroupIds?': type(StringListSchema).and(
    type('unknown').describe(
      'Security group IDs for the security groups to be used by the new <code>DevEndpoint</code>.',
    ),
  ),
  'SubnetId?': type(GenericStringSchema).and(
    type('unknown').describe('The subnet ID for the new <code>DevEndpoint</code> to use.'),
  ),
  'PublicKey?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The public key to be used by this <code>DevEndpoint</code> for authentication. This attribute is provided for backward compatibility because the recommended attribute to use is public keys.',
    ),
  ),
  'PublicKeys?': type(PublicKeysListSchema).and(
    type('unknown').describe(
      '<p>A list of public keys to be used by the development endpoints for authentication. The use of this attribute is preferred over a single public key because the public keys allow you to have a different private key per client.</p> <note> <p>If you previously created an endpoint with a public key, you must remove that key to be able to set a list of public keys. Call the <code>UpdateDevEndpoint</code> API with the public key content in the <code>deletePublicKeys</code> attribute, and the list of new keys in the <code>addPublicKeys</code> attribute.</p> </note>',
    ),
  ),
  'NumberOfNodes?': type(IntegerValueSchema).and(
    type('unknown').describe(
      'The number of Glue Data Processing Units (DPUs) to allocate to this <code>DevEndpoint</code>.',
    ),
  ),
  'WorkerType?': type(WorkerTypeSchema).and(
    type('unknown').describe(
      '<p>The type of predefined worker that is allocated to the development endpoint. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPU, 16 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPU, 32 GB of memory, 128 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> </ul> <p>Known issue: when a development endpoint is created with the <code>G.2X</code> <code>WorkerType</code> configuration, the Spark drivers for the development endpoint will run on 4 vCPU, 16 GB of memory, and a 64 GB disk. </p>',
    ),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      '<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for running your ETL scripts on development endpoints. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Development endpoints that are created without specifying a Glue version default to Glue 0.9.</p> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
    ),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      '<p>The number of workers of a defined <code>workerType</code> that are allocated to the development endpoint.</p> <p>The maximum number of workers you can define are 299 for <code>G.1X</code>, and 149 for <code>G.2X</code>. </p>',
    ),
  ),
  'ExtraPythonLibsS3Path?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>The paths to one or more Python libraries in an Amazon S3 bucket that should be loaded in your <code>DevEndpoint</code>. Multiple values must be complete paths separated by a comma.</p> <note> <p>You can only use pure Python libraries with a <code>DevEndpoint</code>. Libraries that rely on C extensions, such as the <a href="http://pandas.pydata.org/">pandas</a> Python data analysis library, are not yet supported.</p> </note>',
    ),
  ),
  'ExtraJarsS3Path?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The path to one or more Java <code>.jar</code> files in an S3 bucket that should be loaded in your <code>DevEndpoint</code>.',
    ),
  ),
  'SecurityConfiguration?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the <code>SecurityConfiguration</code> structure to be used with this <code>DevEndpoint</code>.',
    ),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'The tags to use with this DevEndpoint. You may use tags to limit access to the DevEndpoint. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
    ),
  ),
  'Arguments?': type(MapValueSchema).and(
    type('unknown').describe('A map of arguments used to configure the <code>DevEndpoint</code>.'),
  ),
})

export type CreateDevEndpointRequestSchema = typeof CreateDevEndpointRequestSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationExceptionSchema = typeof ValidationExceptionSchema.infer

export const CreateJobResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The unique name that was provided for this job definition.'),
  ),
})

export type CreateJobResponseSchema = typeof CreateJobResponseSchema.infer

export const CreateJobRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'The name you assign to this job definition. It must be unique in your account.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('Description of the job being defined.'),
  ),
  'LogUri?': type(UriStringSchema).and(
    type('unknown').describe('This field is reserved for future use.'),
  ),
  Role: type(RoleStringSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of the IAM role associated with this job.',
    ),
  ),
  'ExecutionProperty?': type(ExecutionPropertySchema).and(
    type('unknown').describe(
      'An <code>ExecutionProperty</code> specifying the maximum number of concurrent runs allowed for this job.',
    ),
  ),
  Command: type(JobCommandSchema).and(
    type('unknown').describe('The <code>JobCommand</code> that runs this job.'),
  ),
  'DefaultArguments?': type(GenericMapSchema).and(
    type('unknown').describe(
      '<p>The default arguments for every run of this job, specified as name-value pairs.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
    ),
  ),
  'NonOverridableArguments?': type(GenericMapSchema).and(
    type('unknown').describe(
      'Arguments for this job that are not overridden when providing job arguments in a job run, specified as name-value pairs.',
    ),
  ),
  'Connections?': type(ConnectionsListSchema).and(
    type('unknown').describe('The connections used for this job.'),
  ),
  'MaxRetries?': type(MaxRetriesSchema).and(
    type('unknown').describe('The maximum number of times to retry this job if it fails.'),
  ),
  'AllocatedCapacity?': type(IntegerValueSchema).and(
    type('unknown').describe(
      '<p>This parameter is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this Job. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The job timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
    ),
  ),
  'MaxCapacity?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
    ),
  ),
  'SecurityConfiguration?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the <code>SecurityConfiguration</code> structure to be used with this job.',
    ),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'The tags to use with this job. You may use tags to limit access to the job. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
    ),
  ),
  'NotificationProperty?': type(NotificationPropertySchema).and(
    type('unknown').describe('Specifies configuration properties of a job notification.'),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
    ),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
    ),
  ),
  'WorkerType?': type(WorkerTypeSchema).and(
    type('unknown').describe(
      '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
    ),
  ),
  'CodeGenConfigurationNodes?': type(CodeGenConfigurationNodesSchema).and(
    type('unknown').describe(
      'The representation of a directed acyclic graph on which both the Glue Studio visual component and Glue Studio code generation is based.',
    ),
  ),
  'ExecutionClass?': type(ExecutionClassSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
    ),
  ),
  'SourceControlDetails?': type(SourceControlDetailsSchema).and(
    type('unknown').describe(
      'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
    ),
  ),
})

export type CreateJobRequestSchema = typeof CreateJobRequestSchema.infer

export const CreateMLTransformResponseSchema = type({
  'TransformId?': type(HashStringSchema).and(
    type('unknown').describe('A unique identifier that is generated for the transform.'),
  ),
})

export type CreateMLTransformResponseSchema = typeof CreateMLTransformResponseSchema.infer

export const GlueTablesSchema = type(type(GlueTableSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type GlueTablesSchema = typeof GlueTablesSchema.infer

export const TransformTypeSchema = type("'FIND_MATCHES'")

export type TransformTypeSchema = typeof TransformTypeSchema.infer

export const ColumnNameStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ColumnNameStringSchema = typeof ColumnNameStringSchema.infer

export const FindMatchesParametersSchema = type({
  'PrimaryKeyColumnName?': type(ColumnNameStringSchema).and(
    type('unknown').describe(
      'The name of a column that uniquely identifies rows in the source table. Used to help identify matching records.',
    ),
  ),
  'PrecisionRecallTradeoff?': type(GenericBoundedDoubleSchema).and(
    type('unknown').describe(
      '<p>The value selected when tuning your transform for a balance between precision and recall. A value of 0.5 means no preference; a value of 1.0 means a bias purely for precision, and a value of 0.0 means a bias for recall. Because this is a tradeoff, choosing values close to 1.0 means very low recall, and choosing values close to 0.0 results in very low precision.</p> <p>The precision metric indicates how often your model is correct when it predicts a match. </p> <p>The recall metric indicates that for an actual match, how often your model predicts the match.</p>',
    ),
  ),
  'AccuracyCostTradeoff?': type(GenericBoundedDoubleSchema).and(
    type('unknown').describe(
      '<p>The value that is selected when tuning your transform for a balance between accuracy and cost. A value of 0.5 means that the system balances accuracy and cost concerns. A value of 1.0 means a bias purely for accuracy, which typically results in a higher cost, sometimes substantially higher. A value of 0.0 means a bias purely for cost, which results in a less accurate <code>FindMatches</code> transform, sometimes with unacceptable accuracy.</p> <p>Accuracy measures how well the transform finds true positives and true negatives. Increasing accuracy requires more machine resources and cost. But it also results in increased recall. </p> <p>Cost measures how many compute resources, and thus money, are consumed to run the transform.</p>',
    ),
  ),
  'EnforceProvidedLabels?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>The value to switch on or off to force the output to match the provided labels from users. If the value is <code>True</code>, the <code>find matches</code> transform forces the output to match the provided labels. The results override the normal conflation results. If the value is <code>False</code>, the <code>find matches</code> transform does not ensure all the labels provided are respected, and the results rely on the trained model.</p> <p>Note that setting this value to true may increase the conflation execution time.</p>',
    ),
  ),
}).describe('The parameters to configure the find matches transform.')

export type FindMatchesParametersSchema = typeof FindMatchesParametersSchema.infer

export const TransformParametersSchema = type({
  TransformType: type(TransformTypeSchema).and(
    type('unknown').describe(
      '<p>The type of machine learning transform.</p> <p>For information about the types of machine learning transforms, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job-machine-learning-transform.html">Creating Machine Learning Transforms</a>.</p>',
    ),
  ),
  'FindMatchesParameters?': type(FindMatchesParametersSchema).and(
    type('unknown').describe('The parameters for the find matches algorithm.'),
  ),
}).describe(
  'The algorithm-specific parameters that are associated with the machine learning transform.',
)

export type TransformParametersSchema = typeof TransformParametersSchema.infer

export const MLUserDataEncryptionModeStringSchema = type("'DISABLED' | 'SSE-KMS'")

export type MLUserDataEncryptionModeStringSchema = typeof MLUserDataEncryptionModeStringSchema.infer

export const MLUserDataEncryptionSchema = type({
  MlUserDataEncryptionMode: type(MLUserDataEncryptionModeStringSchema).and(
    type('unknown').describe(
      '<p>The encryption mode applied to user data. Valid values are:</p> <ul> <li> <p>DISABLED: encryption is disabled</p> </li> <li> <p>SSEKMS: use of server-side encryption with Key Management Service (SSE-KMS) for user data stored in Amazon S3.</p> </li> </ul>',
    ),
  ),
  'KmsKeyId?': type(NameStringSchema).and(
    type('unknown').describe('The ID for the customer-provided KMS key.'),
  ),
}).describe('The encryption-at-rest settings of the transform that apply to accessing user data.')

export type MLUserDataEncryptionSchema = typeof MLUserDataEncryptionSchema.infer

export const TransformEncryptionSchema = type({
  'MlUserDataEncryption?': type(MLUserDataEncryptionSchema).and(
    type('unknown').describe(
      'An <code>MLUserDataEncryption</code> object containing the encryption mode and customer-provided KMS key ID.',
    ),
  ),
  'TaskRunSecurityConfigurationName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the security configuration.'),
  ),
}).describe(
  '<p>The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.</p> <p>Additionally, imported labels and trained transforms can now be encrypted using a customer provided KMS key.</p>',
)

export type TransformEncryptionSchema = typeof TransformEncryptionSchema.infer

export const CreateMLTransformRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('The unique name that you give the transform when you create it.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe(
      'A description of the machine learning transform that is being defined. The default is an empty string.',
    ),
  ),
  InputRecordTables: type(GlueTablesSchema).and(
    type('unknown').describe('A list of Glue table definitions used by the transform.'),
  ),
  Parameters: type(TransformParametersSchema).and(
    type('unknown').describe(
      'The algorithmic parameters that are specific to the transform type used. Conditionally dependent on the transform type.',
    ),
  ),
  Role: type(RoleStringSchema).and(
    type('unknown').describe(
      '<p>The name or Amazon Resource Name (ARN) of the IAM role with the required permissions. The required permissions include both Glue service role permissions to Glue resources, and Amazon S3 permissions required by the transform. </p> <ul> <li> <p>This role needs Glue service role permissions to allow access to resources in Glue. See <a href="https://docs.aws.amazon.com/glue/latest/dg/attach-policy-iam-user.html">Attach a Policy to IAM Users That Access Glue</a>.</p> </li> <li> <p>This role needs permission to your Amazon Simple Storage Service (Amazon S3) sources, targets, temporary directory, scripts, and any libraries used by the task run for this transform.</p> </li> </ul>',
    ),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
    ),
  ),
  'MaxCapacity?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
    ),
  ),
  'WorkerType?': type(WorkerTypeSchema).and(
    type('unknown').describe(
      '<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul>',
    ),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      '<p>The number of workers of a defined <code>workerType</code> that are allocated when this task runs.</p> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p>',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The timeout of the task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
    ),
  ),
  'MaxRetries?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of times to retry a task for this transform after a task run fails.',
    ),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'The tags to use with this machine learning transform. You may use tags to limit access to the machine learning transform. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
    ),
  ),
  'TransformEncryption?': type(TransformEncryptionSchema).and(
    type('unknown').describe(
      'The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.',
    ),
  ),
})

export type CreateMLTransformRequestSchema = typeof CreateMLTransformRequestSchema.infer

export const CreatePartitionResponseSchema = type({})

export type CreatePartitionResponseSchema = typeof CreatePartitionResponseSchema.infer

export const CreatePartitionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID of the catalog in which the partition is to be created.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the metadata database in which the partition is to be created.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the metadata table in which the partition is to be created.',
    ),
  ),
  PartitionInput: type(PartitionInputSchema).and(
    type('unknown').describe(
      'A <code>PartitionInput</code> structure defining the partition to be created.',
    ),
  ),
})

export type CreatePartitionRequestSchema = typeof CreatePartitionRequestSchema.infer

export const CreatePartitionIndexResponseSchema = type({})

export type CreatePartitionIndexResponseSchema = typeof CreatePartitionIndexResponseSchema.infer

export const KeyListSchema = type(type(NameStringSchema).array()).and(type('unknown[] >= 1'))

export type KeyListSchema = typeof KeyListSchema.infer

export const PartitionIndexSchema = type({
  Keys: type(KeyListSchema).and(type('unknown').describe('The keys for the partition index.')),
  IndexName: type(NameStringSchema).and(
    type('unknown').describe('The name of the partition index.'),
  ),
}).describe('A structure for a partition index.')

export type PartitionIndexSchema = typeof PartitionIndexSchema.infer

export const CreatePartitionIndexRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe('The catalog ID where the table resides.'),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'Specifies the name of a database in which you want to create a partition index.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe(
      'Specifies the name of a table in which you want to create a partition index.',
    ),
  ),
  PartitionIndex: type(PartitionIndexSchema).and(
    type('unknown').describe(
      'Specifies a <code>PartitionIndex</code> structure to create a partition index in an existing table.',
    ),
  ),
})

export type CreatePartitionIndexRequestSchema = typeof CreatePartitionIndexRequestSchema.infer

export const CreateRegistryResponseSchema = type({
  'RegistryArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the newly created registry.'),
  ),
  'RegistryName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the registry.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the registry.'),
  ),
  'Tags?': type(TagsMapSchema).and(type('unknown').describe('The tags for the registry.')),
})

export type CreateRegistryResponseSchema = typeof CreateRegistryResponseSchema.infer

export const CreateRegistryInputSchema = type({
  RegistryName: type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe(
      'Name of the registry to be created of max length of 255, and may only contain letters, numbers, hyphen, underscore, dollar sign, or hash mark. No whitespace.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe(
      'A description of the registry. If description is not provided, there will not be any default value for this.',
    ),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'Amazon Web Services tags that contain a key value pair and may be searched by console, command line, or API.',
    ),
  ),
})

export type CreateRegistryInputSchema = typeof CreateRegistryInputSchema.infer

export const CompatibilitySchema = type(
  "'NONE' | 'DISABLED' | 'BACKWARD' | 'BACKWARD_ALL' | 'FORWARD' | 'FORWARD_ALL' | 'FULL' | 'FULL_ALL'",
)

export type CompatibilitySchema = typeof CompatibilitySchema.infer

export const SchemaCheckpointNumberSchema = type('number.integer >= 1 & number.integer <= 100000')

export type SchemaCheckpointNumberSchema = typeof SchemaCheckpointNumberSchema.infer

export const SchemaStatusSchema = type("'AVAILABLE' | 'PENDING' | 'DELETING'")

export type SchemaStatusSchema = typeof SchemaStatusSchema.infer

export const SchemaVersionStatusSchema = type("'AVAILABLE' | 'PENDING' | 'FAILURE' | 'DELETING'")

export type SchemaVersionStatusSchema = typeof SchemaVersionStatusSchema.infer

export const CreateSchemaResponseSchema = type({
  'RegistryName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the registry.'),
  ),
  'RegistryArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the registry.'),
  ),
  'SchemaName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the schema.'),
  ),
  'SchemaArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schema.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the schema if specified when created.'),
  ),
  'DataFormat?': type(DataFormatSchema).and(
    type('unknown').describe(
      'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
    ),
  ),
  'Compatibility?': type(CompatibilitySchema).and(
    type('unknown').describe('The schema compatibility mode.'),
  ),
  'SchemaCheckpoint?': type(SchemaCheckpointNumberSchema).and(
    type('unknown').describe(
      'The version number of the checkpoint (the last time the compatibility mode was changed).',
    ),
  ),
  'LatestSchemaVersion?': type(VersionLongNumberSchema).and(
    type('unknown').describe(
      'The latest version of the schema associated with the returned schema definition.',
    ),
  ),
  'NextSchemaVersion?': type(VersionLongNumberSchema).and(
    type('unknown').describe(
      'The next version of the schema associated with the returned schema definition.',
    ),
  ),
  'SchemaStatus?': type(SchemaStatusSchema).and(
    type('unknown').describe('The status of the schema. '),
  ),
  'Tags?': type(TagsMapSchema).and(type('unknown').describe('The tags for the schema.')),
  'SchemaVersionId?': type(SchemaVersionIdStringSchema).and(
    type('unknown').describe('The unique identifier of the first schema version.'),
  ),
  'SchemaVersionStatus?': type(SchemaVersionStatusSchema).and(
    type('unknown').describe('The status of the first schema version created.'),
  ),
})

export type CreateSchemaResponseSchema = typeof CreateSchemaResponseSchema.infer

export const RegistryIdSchema = type({
  'RegistryName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe(
      'Name of the registry. Used only for lookup. One of <code>RegistryArn</code> or <code>RegistryName</code> has to be provided. ',
    ),
  ),
  'RegistryArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe(
      'Arn of the registry to be updated. One of <code>RegistryArn</code> or <code>RegistryName</code> has to be provided.',
    ),
  ),
}).describe(
  'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
)

export type RegistryIdSchema = typeof RegistryIdSchema.infer

export const CreateSchemaInputSchema = type({
  'RegistryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      ' This is a wrapper shape to contain the registry identity fields. If this is not provided, the default registry will be used. The ARN format for the same will be: <code>arn:aws:glue:us-east-2:&lt;customer id&gt;:registry/default-registry:random-5-letter-id</code>.',
    ),
  ),
  SchemaName: type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe(
      'Name of the schema to be created of max length of 255, and may only contain letters, numbers, hyphen, underscore, dollar sign, or hash mark. No whitespace.',
    ),
  ),
  DataFormat: type(DataFormatSchema).and(
    type('unknown').describe(
      'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
    ),
  ),
  'Compatibility?': type(CompatibilitySchema).and(
    type('unknown').describe(
      "<p>The compatibility mode of the schema. The possible values are:</p> <ul> <li> <p> <i>NONE</i>: No compatibility mode applies. You can use this choice in development scenarios or if you do not know the compatibility mode that you want to apply to schemas. Any new version added will be accepted without undergoing a compatibility check.</p> </li> <li> <p> <i>DISABLED</i>: This compatibility choice prevents versioning for a particular schema. You can use this choice to prevent future versioning of a schema.</p> </li> <li> <p> <i>BACKWARD</i>: This compatibility choice is recommended as it allows data receivers to read both the current and one previous schema version. This means that for instance, a new schema version cannot drop data fields or change the type of these fields, so they can't be read by readers using the previous version.</p> </li> <li> <p> <i>BACKWARD_ALL</i>: This compatibility choice allows data receivers to read both the current and all previous schema versions. You can use this choice when you need to delete fields or add optional fields, and check compatibility against all previous schema versions. </p> </li> <li> <p> <i>FORWARD</i>: This compatibility choice allows data receivers to read both the current and one next schema version, but not necessarily later versions. You can use this choice when you need to add fields or delete optional fields, but only check compatibility against the last schema version.</p> </li> <li> <p> <i>FORWARD_ALL</i>: This compatibility choice allows data receivers to read written by producers of any new registered schema. You can use this choice when you need to add fields or delete optional fields, and check compatibility against all previous schema versions.</p> </li> <li> <p> <i>FULL</i>: This compatibility choice allows data receivers to read data written by producers using the previous or next version of the schema, but not necessarily earlier or later versions. You can use this choice when you need to add or remove optional fields, but only check compatibility against the last schema version.</p> </li> <li> <p> <i>FULL_ALL</i>: This compatibility choice allows data receivers to read data written by producers using all previous schema versions. You can use this choice when you need to add or remove optional fields, and check compatibility against all previous schema versions.</p> </li> </ul>",
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe(
      'An optional description of the schema. If description is not provided, there will not be any automatic default value for this.',
    ),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'Amazon Web Services tags that contain a key value pair and may be searched by console, command line, or API. If specified, follows the Amazon Web Services tags-on-create pattern.',
    ),
  ),
  'SchemaDefinition?': type(SchemaDefinitionStringSchema).and(
    type('unknown').describe(
      'The schema definition using the <code>DataFormat</code> setting for <code>SchemaName</code>.',
    ),
  ),
})

export type CreateSchemaInputSchema = typeof CreateSchemaInputSchema.infer

export const PythonScriptSchema = type('string')

export type PythonScriptSchema = typeof PythonScriptSchema.infer

export const ScalaCodeSchema = type('string')

export type ScalaCodeSchema = typeof ScalaCodeSchema.infer

export const CreateScriptResponseSchema = type({
  'PythonScript?': type(PythonScriptSchema).and(
    type('unknown').describe('The Python script generated from the DAG.'),
  ),
  'ScalaCode?': type(ScalaCodeSchema).and(
    type('unknown').describe('The Scala code generated from the DAG.'),
  ),
})

export type CreateScriptResponseSchema = typeof CreateScriptResponseSchema.infer

export const CodeGenIdentifierSchema = type('string')
  .and(/[A-Za-z_][A-Za-z0-9_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type CodeGenIdentifierSchema = typeof CodeGenIdentifierSchema.infer

export const CodeGenNodeTypeSchema = type('string')

export type CodeGenNodeTypeSchema = typeof CodeGenNodeTypeSchema.infer

export const CodeGenArgNameSchema = type('string')

export type CodeGenArgNameSchema = typeof CodeGenArgNameSchema.infer

export const CodeGenArgValueSchema = type('string')

export type CodeGenArgValueSchema = typeof CodeGenArgValueSchema.infer

export const CodeGenNodeArgSchema = type({
  Name: type(CodeGenArgNameSchema).and(
    type('unknown').describe('The name of the argument or property.'),
  ),
  Value: type(CodeGenArgValueSchema).and(
    type('unknown').describe('The value of the argument or property.'),
  ),
  'Param?': type(BooleanSchema).and(
    type('unknown').describe('True if the value is used as a parameter.'),
  ),
}).describe('An argument or property of a node.')

export type CodeGenNodeArgSchema = typeof CodeGenNodeArgSchema.infer

export const CodeGenNodeArgsSchema = type(type(CodeGenNodeArgSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type CodeGenNodeArgsSchema = typeof CodeGenNodeArgsSchema.infer

export const CodeGenNodeSchema = type({
  Id: type(CodeGenIdentifierSchema).and(
    type('unknown').describe("A node identifier that is unique within the node's graph."),
  ),
  NodeType: type(CodeGenNodeTypeSchema).and(
    type('unknown').describe('The type of node that this is.'),
  ),
  Args: type(CodeGenNodeArgsSchema).and(
    type('unknown').describe('Properties of the node, in the form of name-value pairs.'),
  ),
  'LineNumber?': type(IntegerSchema).and(type('unknown').describe('The line number of the node.')),
}).describe('Represents a node in a directed acyclic graph (DAG)')

export type CodeGenNodeSchema = typeof CodeGenNodeSchema.infer

export const DagNodesSchema = type(CodeGenNodeSchema).array()

export type DagNodesSchema = typeof DagNodesSchema.infer

export const CodeGenEdgeSchema = type({
  Source: type(CodeGenIdentifierSchema).and(
    type('unknown').describe('The ID of the node at which the edge starts.'),
  ),
  Target: type(CodeGenIdentifierSchema).and(
    type('unknown').describe('The ID of the node at which the edge ends.'),
  ),
  'TargetParameter?': type(CodeGenArgNameSchema).and(
    type('unknown').describe('The target of the edge.'),
  ),
}).describe('Represents a directional edge in a directed acyclic graph (DAG).')

export type CodeGenEdgeSchema = typeof CodeGenEdgeSchema.infer

export const DagEdgesSchema = type(CodeGenEdgeSchema).array()

export type DagEdgesSchema = typeof DagEdgesSchema.infer

export const LanguageSchema = type("'PYTHON' | 'SCALA'")

export type LanguageSchema = typeof LanguageSchema.infer

export const CreateScriptRequestSchema = type({
  'DagNodes?': type(DagNodesSchema).and(
    type('unknown').describe('A list of the nodes in the DAG.'),
  ),
  'DagEdges?': type(DagEdgesSchema).and(
    type('unknown').describe('A list of the edges in the DAG.'),
  ),
  'Language?': type(LanguageSchema).and(
    type('unknown').describe('The programming language of the resulting code from the DAG.'),
  ),
})

export type CreateScriptRequestSchema = typeof CreateScriptRequestSchema.infer

export const CreateSecurityConfigurationResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name assigned to the new security configuration.'),
  ),
  'CreatedTimestamp?': type(TimestampValueSchema).and(
    type('unknown').describe('The time at which the new security configuration was created.'),
  ),
})

export type CreateSecurityConfigurationResponseSchema =
  typeof CreateSecurityConfigurationResponseSchema.infer

export const S3EncryptionModeSchema = type("'DISABLED' | 'SSE-KMS' | 'SSE-S3'")

export type S3EncryptionModeSchema = typeof S3EncryptionModeSchema.infer

export const KmsKeyArnSchema = type('string').and(/arn:aws:kms:.*/)

export type KmsKeyArnSchema = typeof KmsKeyArnSchema.infer

export const S3EncryptionSchema = type({
  'S3EncryptionMode?': type(S3EncryptionModeSchema).and(
    type('unknown').describe('The encryption mode to use for Amazon S3 data.'),
  ),
  'KmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the KMS key to be used to encrypt the data.',
    ),
  ),
}).describe('Specifies how Amazon Simple Storage Service (Amazon S3) data should be encrypted.')

export type S3EncryptionSchema = typeof S3EncryptionSchema.infer

export const S3EncryptionListSchema = type(S3EncryptionSchema).array()

export type S3EncryptionListSchema = typeof S3EncryptionListSchema.infer

export const CloudWatchEncryptionModeSchema = type("'DISABLED' | 'SSE-KMS'")

export type CloudWatchEncryptionModeSchema = typeof CloudWatchEncryptionModeSchema.infer

export const CloudWatchEncryptionSchema = type({
  'CloudWatchEncryptionMode?': type(CloudWatchEncryptionModeSchema).and(
    type('unknown').describe('The encryption mode to use for CloudWatch data.'),
  ),
  'KmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the KMS key to be used to encrypt the data.',
    ),
  ),
}).describe('Specifies how Amazon CloudWatch data should be encrypted.')

export type CloudWatchEncryptionSchema = typeof CloudWatchEncryptionSchema.infer

export const JobBookmarksEncryptionModeSchema = type("'DISABLED' | 'CSE-KMS'")

export type JobBookmarksEncryptionModeSchema = typeof JobBookmarksEncryptionModeSchema.infer

export const JobBookmarksEncryptionSchema = type({
  'JobBookmarksEncryptionMode?': type(JobBookmarksEncryptionModeSchema).and(
    type('unknown').describe('The encryption mode to use for job bookmarks data.'),
  ),
  'KmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the KMS key to be used to encrypt the data.',
    ),
  ),
}).describe('Specifies how job bookmark data should be encrypted.')

export type JobBookmarksEncryptionSchema = typeof JobBookmarksEncryptionSchema.infer

export const EncryptionConfigurationSchema = type({
  'S3Encryption?': type(S3EncryptionListSchema).and(
    type('unknown').describe(
      'The encryption configuration for Amazon Simple Storage Service (Amazon S3) data.',
    ),
  ),
  'CloudWatchEncryption?': type(CloudWatchEncryptionSchema).and(
    type('unknown').describe('The encryption configuration for Amazon CloudWatch.'),
  ),
  'JobBookmarksEncryption?': type(JobBookmarksEncryptionSchema).and(
    type('unknown').describe('The encryption configuration for job bookmarks.'),
  ),
}).describe('Specifies an encryption configuration.')

export type EncryptionConfigurationSchema = typeof EncryptionConfigurationSchema.infer

export const CreateSecurityConfigurationRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name for the new security configuration.'),
  ),
  EncryptionConfiguration: type(EncryptionConfigurationSchema).and(
    type('unknown').describe('The encryption configuration for the new security configuration.'),
  ),
})

export type CreateSecurityConfigurationRequestSchema =
  typeof CreateSecurityConfigurationRequestSchema.infer

export const SessionStatusSchema = type(
  "'PROVISIONING' | 'READY' | 'FAILED' | 'TIMEOUT' | 'STOPPING' | 'STOPPED'",
)

export type SessionStatusSchema = typeof SessionStatusSchema.infer

export const OrchestrationRoleArnSchema = type('string')
  .and(/arn:aws[^:]*:iam::[0-9]*:role\/.+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type OrchestrationRoleArnSchema = typeof OrchestrationRoleArnSchema.infer

export const SessionCommandSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe(
      "Specifies the name of the SessionCommand. Can be 'glueetl' or 'gluestreaming'.",
    ),
  ),
  'PythonVersion?': type(PythonVersionStringSchema).and(
    type('unknown').describe(
      'Specifies the Python version. The Python version indicates the version supported for jobs of type Spark.',
    ),
  ),
}).describe('The <code>SessionCommand</code> that runs the job.')

export type SessionCommandSchema = typeof SessionCommandSchema.infer

export const OrchestrationArgumentsValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type OrchestrationArgumentsValueSchema = typeof OrchestrationArgumentsValueSchema.infer

export const OrchestrationArgumentsMapSchema = type({
  '[string]': OrchestrationArgumentsValueSchema,
})

export type OrchestrationArgumentsMapSchema = typeof OrchestrationArgumentsMapSchema.infer

export const DoubleValueSchema = type('number')

export type DoubleValueSchema = typeof DoubleValueSchema.infer

export const SessionSchema = type({
  'Id?': type(NameStringSchema).and(type('unknown').describe('The ID of the session.')),
  'CreatedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The time and date when the session was created.'),
  ),
  'Status?': type(SessionStatusSchema).and(type('unknown').describe('The session status. ')),
  'ErrorMessage?': type(DescriptionStringSchema).and(
    type('unknown').describe('The error message displayed during the session.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The description of the session.'),
  ),
  'Role?': type(OrchestrationRoleArnSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of the IAM role associated with the Session.',
    ),
  ),
  'Command?': type(SessionCommandSchema).and(
    type('unknown').describe('The command object.See SessionCommand.'),
  ),
  'DefaultArguments?': type(OrchestrationArgumentsMapSchema).and(
    type('unknown').describe('A map array of key-value pairs. Max is 75 pairs. '),
  ),
  'Connections?': type(ConnectionsListSchema).and(
    type('unknown').describe('The number of connections used for the session.'),
  ),
  'Progress?': type(DoubleValueSchema).and(
    type('unknown').describe('The code execution progress of the session.'),
  ),
  'MaxCapacity?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The number of Glue data processing units (DPUs) that can be allocated when the job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB memory. ',
    ),
  ),
  'SecurityConfiguration?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the SecurityConfiguration structure to be used with the session.',
    ),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      'The Glue version determines the versions of Apache Spark and Python that Glue supports. The GlueVersion must be greater than 2.0.',
    ),
  ),
}).describe('The period in which a remote Spark runtime environment is running.')

export type SessionSchema = typeof SessionSchema.infer

export const CreateSessionResponseSchema = type({
  'Session?': type(SessionSchema).and(
    type('unknown').describe('Returns the session object in the response.'),
  ),
})

export type CreateSessionResponseSchema = typeof CreateSessionResponseSchema.infer

export const CreateSessionRequestSchema = type({
  Id: type(NameStringSchema).and(type('unknown').describe('The ID of the session request. ')),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The description of the session. '),
  ),
  Role: type(OrchestrationRoleArnSchema).and(type('unknown').describe('The IAM Role ARN ')),
  Command: type(SessionCommandSchema).and(
    type('unknown').describe('The <code>SessionCommand</code> that runs the job. '),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      ' The number of minutes before session times out. Default for Spark ETL jobs is 48 hours (2880 minutes), the maximum session lifetime for this job type. Consult the documentation for other job types. ',
    ),
  ),
  'IdleTimeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      ' The number of minutes when idle before session times out. Default for Spark ETL jobs is value of Timeout. Consult the documentation for other job types. ',
    ),
  ),
  'DefaultArguments?': type(OrchestrationArgumentsMapSchema).and(
    type('unknown').describe('A map array of key-value pairs. Max is 75 pairs. '),
  ),
  'Connections?': type(ConnectionsListSchema).and(
    type('unknown').describe('The number of connections to use for the session. '),
  ),
  'MaxCapacity?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The number of Glue data processing units (DPUs) that can be allocated when the job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB memory. ',
    ),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of workers of a defined <code>WorkerType</code> to use for the session. ',
    ),
  ),
  'WorkerType?': type(WorkerTypeSchema).and(
    type('unknown').describe(
      '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, or G.8X for Spark jobs. Accepts the value Z.2X for Ray notebooks.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
    ),
  ),
  'SecurityConfiguration?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the SecurityConfiguration structure to be used with the session ',
    ),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      'The Glue version determines the versions of Apache Spark and Python that Glue supports. The GlueVersion must be greater than 2.0. ',
    ),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe('The map of key value pairs (tags) belonging to the session.'),
  ),
  'RequestOrigin?': type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The origin of the request. '),
  ),
}).describe('Request to create a new session.')

export type CreateSessionRequestSchema = typeof CreateSessionRequestSchema.infer

export const CreateTableResponseSchema = type({})

export type CreateTableResponseSchema = typeof CreateTableResponseSchema.infer

export const NonNegativeIntegerSchema = type('number.integer >= 0')

export type NonNegativeIntegerSchema = typeof NonNegativeIntegerSchema.infer

export const ViewTextStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 409600 || ctx.mustBe('at most 409600 characters'),
)

export type ViewTextStringSchema = typeof ViewTextStringSchema.infer

export const TableTypeStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type TableTypeStringSchema = typeof TableTypeStringSchema.infer

export const TableIdentifierSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe('The ID of the Data Catalog in which the table resides.'),
  ),
  'DatabaseName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database that contains the target table.'),
  ),
  'Name?': type(NameStringSchema).and(type('unknown').describe('The name of the target table.')),
  'Region?': type(NameStringSchema).and(type('unknown').describe('Region of the target table.')),
}).describe('A structure that describes a target table for resource linking.')

export type TableIdentifierSchema = typeof TableIdentifierSchema.infer

export const TableInputSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'The table name. For Hive compatibility, this is folded to lowercase when it is stored.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the table.'),
  ),
  'Owner?': type(NameStringSchema).and(
    type('unknown').describe(
      'The table owner. Included for Apache Hive compatibility. Not used in the normal course of Glue operations.',
    ),
  ),
  'LastAccessTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that the table was accessed.'),
  ),
  'LastAnalyzedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that column statistics were computed for this table.'),
  ),
  'Retention?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe('The retention time for this table.'),
  ),
  'StorageDescriptor?': type(StorageDescriptorSchema).and(
    type('unknown').describe(
      'A storage descriptor containing information about the physical storage of this table.',
    ),
  ),
  'PartitionKeys?': type(ColumnListSchema).and(
    type('unknown').describe(
      '<p>A list of columns by which the table is partitioned. Only primitive types are supported as partition keys.</p> <p>When you create a table used by Amazon Athena, and you do not specify any <code>partitionKeys</code>, you must at least set the value of <code>partitionKeys</code> to an empty list. For example:</p> <p> <code>"PartitionKeys": []</code> </p>',
    ),
  ),
  'ViewOriginalText?': type(ViewTextStringSchema).and(
    type('unknown').describe(
      'Included for Apache Hive compatibility. Not used in the normal course of Glue operations. If the table is a <code>VIRTUAL_VIEW</code>, certain Athena configuration encoded in base64.',
    ),
  ),
  'ViewExpandedText?': type(ViewTextStringSchema).and(
    type('unknown').describe(
      'Included for Apache Hive compatibility. Not used in the normal course of Glue operations.',
    ),
  ),
  'TableType?': type(TableTypeStringSchema).and(
    type('unknown').describe(
      '<p>The type of this table. Glue will create tables with the <code>EXTERNAL_TABLE</code> type. Other services, such as Athena, may create tables with additional table types. </p> <p>Glue related table types:</p> <dl> <dt>EXTERNAL_TABLE</dt> <dd> <p>Hive compatible attribute - indicates a non-Hive managed table.</p> </dd> <dt>GOVERNED</dt> <dd> <p>Used by Lake Formation. The Glue Data Catalog understands <code>GOVERNED</code>.</p> </dd> </dl>',
    ),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe('These key-value pairs define properties associated with the table.'),
  ),
  'TargetTable?': type(TableIdentifierSchema).and(
    type('unknown').describe(
      'A <code>TableIdentifier</code> structure that describes a target table for resource linking.',
    ),
  ),
}).describe('A structure used to define a table.')

export type TableInputSchema = typeof TableInputSchema.infer

export const PartitionIndexListSchema = type(type(PartitionIndexSchema).array()).and(
  type('unknown[] <= 3'),
)

export type PartitionIndexListSchema = typeof PartitionIndexListSchema.infer

export const MetadataOperationSchema = type("'CREATE'")

export type MetadataOperationSchema = typeof MetadataOperationSchema.infer

export const IcebergInputSchema = type({
  MetadataOperation: type(MetadataOperationSchema).and(
    type('unknown').describe(
      'A required metadata operation. Can only be set to <code>CREATE</code>.',
    ),
  ),
  'Version?': type(VersionStringSchema).and(
    type('unknown').describe('The table version for the Iceberg table. Defaults to 2.'),
  ),
}).describe('A structure that defines an Apache Iceberg metadata table to create in the catalog.')

export type IcebergInputSchema = typeof IcebergInputSchema.infer

export const OpenTableFormatInputSchema = type({
  'IcebergInput?': type(IcebergInputSchema).and(
    type('unknown').describe(
      'Specifies an <code>IcebergInput</code> structure that defines an Apache Iceberg metadata table.',
    ),
  ),
}).describe('A structure representing an open format table.')

export type OpenTableFormatInputSchema = typeof OpenTableFormatInputSchema.infer

export const CreateTableRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog in which to create the <code>Table</code>. If none is supplied, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The catalog database in which to create the new table. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  TableInput: type(TableInputSchema).and(
    type('unknown').describe(
      'The <code>TableInput</code> object that defines the metadata table to create in the catalog.',
    ),
  ),
  'PartitionIndexes?': type(PartitionIndexListSchema).and(
    type('unknown').describe(
      'A list of partition indexes, <code>PartitionIndex</code> structures, to create in the table.',
    ),
  ),
  'TransactionId?': type(TransactionIdStringSchema).and(
    type('unknown').describe('The ID of the transaction.'),
  ),
  'OpenTableFormatInput?': type(OpenTableFormatInputSchema).and(
    type('unknown').describe(
      'Specifies an <code>OpenTableFormatInput</code> structure when creating an open format table.',
    ),
  ),
})

export type CreateTableRequestSchema = typeof CreateTableRequestSchema.infer

export const CreateTriggerResponseSchema = type({
  'Name?': type(NameStringSchema).and(type('unknown').describe('The name of the trigger.')),
})

export type CreateTriggerResponseSchema = typeof CreateTriggerResponseSchema.infer

export const CreateTriggerRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the trigger.')),
  'WorkflowName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the workflow associated with the trigger.'),
  ),
  Type: type(TriggerTypeSchema).and(type('unknown').describe('The type of the new trigger.')),
  'Schedule?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.</p> <p>This field is required when the trigger type is SCHEDULED.</p>',
    ),
  ),
  'Predicate?': type(PredicateSchema).and(
    type('unknown').describe(
      '<p>A predicate to specify when the new trigger should fire.</p> <p>This field is required when the trigger type is <code>CONDITIONAL</code>.</p>',
    ),
  ),
  Actions: type(ActionListSchema).and(
    type('unknown').describe('The actions initiated by this trigger when it fires.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the new trigger.'),
  ),
  'StartOnCreation?': type(BooleanValueSchema).and(
    type('unknown').describe(
      'Set to <code>true</code> to start <code>SCHEDULED</code> and <code>CONDITIONAL</code> triggers when created. True is not supported for <code>ON_DEMAND</code> triggers.',
    ),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'The tags to use with this trigger. You may use tags to limit access to the trigger. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide. ',
    ),
  ),
  'EventBatchingCondition?': type(EventBatchingConditionSchema).and(
    type('unknown').describe(
      'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
    ),
  ),
})

export type CreateTriggerRequestSchema = typeof CreateTriggerRequestSchema.infer

export const CreateUserDefinedFunctionResponseSchema = type({})

export type CreateUserDefinedFunctionResponseSchema =
  typeof CreateUserDefinedFunctionResponseSchema.infer

export const PrincipalTypeSchema = type("'USER' | 'ROLE' | 'GROUP'")

export type PrincipalTypeSchema = typeof PrincipalTypeSchema.infer

export const ResourceTypeSchema = type("'JAR' | 'FILE' | 'ARCHIVE'")

export type ResourceTypeSchema = typeof ResourceTypeSchema.infer

export const ResourceUriSchema = type({
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the resource.'),
  ),
  'Uri?': type(URISchema).and(type('unknown').describe('The URI for accessing the resource.')),
}).describe('The URIs for function resources.')

export type ResourceUriSchema = typeof ResourceUriSchema.infer

export const ResourceUriListSchema = type(type(ResourceUriSchema).array()).and(
  type('0 <= unknown[] <= 1000'),
)

export type ResourceUriListSchema = typeof ResourceUriListSchema.infer

export const UserDefinedFunctionInputSchema = type({
  'FunctionName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the function.'),
  ),
  'ClassName?': type(NameStringSchema).and(
    type('unknown').describe('The Java class that contains the function code.'),
  ),
  'OwnerName?': type(NameStringSchema).and(type('unknown').describe('The owner of the function.')),
  'OwnerType?': type(PrincipalTypeSchema).and(type('unknown').describe('The owner type.')),
  'ResourceUris?': type(ResourceUriListSchema).and(
    type('unknown').describe('The resource URIs for the function.'),
  ),
}).describe('A structure used to create or update a user-defined function.')

export type UserDefinedFunctionInputSchema = typeof UserDefinedFunctionInputSchema.infer

export const CreateUserDefinedFunctionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog in which to create the function. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database in which to create the function.'),
  ),
  FunctionInput: type(UserDefinedFunctionInputSchema).and(
    type('unknown').describe(
      'A <code>FunctionInput</code> object that defines the function to create in the Data Catalog.',
    ),
  ),
})

export type CreateUserDefinedFunctionRequestSchema =
  typeof CreateUserDefinedFunctionRequestSchema.infer

export const CreateWorkflowResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the workflow which was provided as part of the request.'),
  ),
})

export type CreateWorkflowResponseSchema = typeof CreateWorkflowResponseSchema.infer

export const CreateWorkflowRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'The name to be assigned to the workflow. It should be unique within your account.',
    ),
  ),
  'Description?': type(GenericStringSchema).and(
    type('unknown').describe('A description of the workflow.'),
  ),
  'DefaultRunProperties?': type(WorkflowRunPropertiesSchema).and(
    type('unknown').describe(
      'A collection of properties to be used as part of each execution of the workflow.',
    ),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe('The tags to be used with this workflow.'),
  ),
  'MaxConcurrentRuns?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.',
    ),
  ),
})

export type CreateWorkflowRequestSchema = typeof CreateWorkflowRequestSchema.infer

export const DeleteBlueprintResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('Returns the name of the blueprint that was deleted.'),
  ),
})

export type DeleteBlueprintResponseSchema = typeof DeleteBlueprintResponseSchema.infer

export const DeleteBlueprintRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the blueprint to delete.'),
  ),
})

export type DeleteBlueprintRequestSchema = typeof DeleteBlueprintRequestSchema.infer

export const DeleteClassifierResponseSchema = type({})

export type DeleteClassifierResponseSchema = typeof DeleteClassifierResponseSchema.infer

export const DeleteClassifierRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('Name of the classifier to remove.')),
})

export type DeleteClassifierRequestSchema = typeof DeleteClassifierRequestSchema.infer

export const DeleteColumnStatisticsForPartitionResponseSchema = type({})

export type DeleteColumnStatisticsForPartitionResponseSchema =
  typeof DeleteColumnStatisticsForPartitionResponseSchema.infer

export const DeleteColumnStatisticsForPartitionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database where the partitions reside.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe("The name of the partitions' table."),
  ),
  PartitionValues: type(ValueStringListSchema).and(
    type('unknown').describe('A list of partition values identifying the partition.'),
  ),
  ColumnName: type(NameStringSchema).and(type('unknown').describe('Name of the column.')),
})

export type DeleteColumnStatisticsForPartitionRequestSchema =
  typeof DeleteColumnStatisticsForPartitionRequestSchema.infer

export const DeleteColumnStatisticsForTableResponseSchema = type({})

export type DeleteColumnStatisticsForTableResponseSchema =
  typeof DeleteColumnStatisticsForTableResponseSchema.infer

export const DeleteColumnStatisticsForTableRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database where the partitions reside.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe("The name of the partitions' table."),
  ),
  ColumnName: type(NameStringSchema).and(type('unknown').describe('The name of the column.')),
})

export type DeleteColumnStatisticsForTableRequestSchema =
  typeof DeleteColumnStatisticsForTableRequestSchema.infer

export const DeleteConnectionResponseSchema = type({})

export type DeleteConnectionResponseSchema = typeof DeleteConnectionResponseSchema.infer

export const DeleteConnectionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  ConnectionName: type(NameStringSchema).and(
    type('unknown').describe('The name of the connection to delete.'),
  ),
})

export type DeleteConnectionRequestSchema = typeof DeleteConnectionRequestSchema.infer

export const DeleteCrawlerResponseSchema = type({})

export type DeleteCrawlerResponseSchema = typeof DeleteCrawlerResponseSchema.infer

export const DeleteCrawlerRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the crawler to remove.')),
})

export type DeleteCrawlerRequestSchema = typeof DeleteCrawlerRequestSchema.infer

export const CrawlerRunningExceptionSchema = type('unknown')

export type CrawlerRunningExceptionSchema = typeof CrawlerRunningExceptionSchema.infer

export const SchedulerTransitioningExceptionSchema = type('unknown')

export type SchedulerTransitioningExceptionSchema =
  typeof SchedulerTransitioningExceptionSchema.infer

export const DeleteCustomEntityTypeResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the custom pattern you deleted.'),
  ),
})

export type DeleteCustomEntityTypeResponseSchema = typeof DeleteCustomEntityTypeResponseSchema.infer

export const DeleteCustomEntityTypeRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the custom pattern that you want to delete.'),
  ),
})

export type DeleteCustomEntityTypeRequestSchema = typeof DeleteCustomEntityTypeRequestSchema.infer

export const DeleteDataQualityRulesetResponseSchema = type({})

export type DeleteDataQualityRulesetResponseSchema =
  typeof DeleteDataQualityRulesetResponseSchema.infer

export const DeleteDataQualityRulesetRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('A name for the data quality ruleset.'),
  ),
})

export type DeleteDataQualityRulesetRequestSchema =
  typeof DeleteDataQualityRulesetRequestSchema.infer

export const DeleteDatabaseResponseSchema = type({})

export type DeleteDatabaseResponseSchema = typeof DeleteDatabaseResponseSchema.infer

export const DeleteDatabaseRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog in which the database resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the database to delete. For Hive compatibility, this must be all lowercase.',
    ),
  ),
})

export type DeleteDatabaseRequestSchema = typeof DeleteDatabaseRequestSchema.infer

export const DeleteDevEndpointResponseSchema = type({})

export type DeleteDevEndpointResponseSchema = typeof DeleteDevEndpointResponseSchema.infer

export const DeleteDevEndpointRequestSchema = type({
  EndpointName: type(GenericStringSchema).and(
    type('unknown').describe('The name of the <code>DevEndpoint</code>.'),
  ),
})

export type DeleteDevEndpointRequestSchema = typeof DeleteDevEndpointRequestSchema.infer

export const DeleteJobResponseSchema = type({
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the job definition that was deleted.'),
  ),
})

export type DeleteJobResponseSchema = typeof DeleteJobResponseSchema.infer

export const DeleteJobRequestSchema = type({
  JobName: type(NameStringSchema).and(
    type('unknown').describe('The name of the job definition to delete.'),
  ),
})

export type DeleteJobRequestSchema = typeof DeleteJobRequestSchema.infer

export const DeleteMLTransformResponseSchema = type({
  'TransformId?': type(HashStringSchema).and(
    type('unknown').describe('The unique identifier of the transform that was deleted.'),
  ),
})

export type DeleteMLTransformResponseSchema = typeof DeleteMLTransformResponseSchema.infer

export const DeleteMLTransformRequestSchema = type({
  TransformId: type(HashStringSchema).and(
    type('unknown').describe('The unique identifier of the transform to delete.'),
  ),
})

export type DeleteMLTransformRequestSchema = typeof DeleteMLTransformRequestSchema.infer

export const DeletePartitionResponseSchema = type({})

export type DeletePartitionResponseSchema = typeof DeletePartitionResponseSchema.infer

export const DeletePartitionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partition to be deleted resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the catalog database in which the table in question resides.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe('The name of the table that contains the partition to be deleted.'),
  ),
  PartitionValues: type(ValueStringListSchema).and(
    type('unknown').describe('The values that define the partition.'),
  ),
})

export type DeletePartitionRequestSchema = typeof DeletePartitionRequestSchema.infer

export const DeletePartitionIndexResponseSchema = type({})

export type DeletePartitionIndexResponseSchema = typeof DeletePartitionIndexResponseSchema.infer

export const DeletePartitionIndexRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe('The catalog ID where the table resides.'),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'Specifies the name of a database from which you want to delete a partition index.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe(
      'Specifies the name of a table from which you want to delete a partition index.',
    ),
  ),
  IndexName: type(NameStringSchema).and(
    type('unknown').describe('The name of the partition index to be deleted.'),
  ),
})

export type DeletePartitionIndexRequestSchema = typeof DeletePartitionIndexRequestSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictExceptionSchema = typeof ConflictExceptionSchema.infer

export const RegistryStatusSchema = type("'AVAILABLE' | 'DELETING'")

export type RegistryStatusSchema = typeof RegistryStatusSchema.infer

export const DeleteRegistryResponseSchema = type({
  'RegistryName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the registry being deleted.'),
  ),
  'RegistryArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the registry being deleted.'),
  ),
  'Status?': type(RegistryStatusSchema).and(
    type('unknown').describe(
      'The status of the registry. A successful operation will return the <code>Deleting</code> status.',
    ),
  ),
})

export type DeleteRegistryResponseSchema = typeof DeleteRegistryResponseSchema.infer

export const DeleteRegistryInputSchema = type({
  RegistryId: type(RegistryIdSchema).and(
    type('unknown').describe(
      'This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
    ),
  ),
})

export type DeleteRegistryInputSchema = typeof DeleteRegistryInputSchema.infer

export const DeleteResourcePolicyResponseSchema = type({})

export type DeleteResourcePolicyResponseSchema = typeof DeleteResourcePolicyResponseSchema.infer

export const DeleteResourcePolicyRequestSchema = type({
  'PolicyHashCondition?': type(HashStringSchema).and(
    type('unknown').describe('The hash value returned when this policy was set.'),
  ),
  'ResourceArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The ARN of the Glue resource for the resource policy to be deleted.'),
  ),
})

export type DeleteResourcePolicyRequestSchema = typeof DeleteResourcePolicyRequestSchema.infer

export const ConditionCheckFailureExceptionSchema = type('unknown')

export type ConditionCheckFailureExceptionSchema = typeof ConditionCheckFailureExceptionSchema.infer

export const DeleteSchemaResponseSchema = type({
  'SchemaArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schema being deleted.'),
  ),
  'SchemaName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the schema being deleted.'),
  ),
  'Status?': type(SchemaStatusSchema).and(type('unknown').describe('The status of the schema.')),
})

export type DeleteSchemaResponseSchema = typeof DeleteSchemaResponseSchema.infer

export const DeleteSchemaInputSchema = type({
  SchemaId: type(SchemaIdSchema).and(
    type('unknown').describe(
      'This is a wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
    ),
  ),
})

export type DeleteSchemaInputSchema = typeof DeleteSchemaInputSchema.infer

export const ErrorCodeStringSchema = type('string')

export type ErrorCodeStringSchema = typeof ErrorCodeStringSchema.infer

export const ErrorMessageStringSchema = type('string')

export type ErrorMessageStringSchema = typeof ErrorMessageStringSchema.infer

export const ErrorDetailsSchema = type({
  'ErrorCode?': type(ErrorCodeStringSchema).and(
    type('unknown').describe('The error code for an error.'),
  ),
  'ErrorMessage?': type(ErrorMessageStringSchema).and(
    type('unknown').describe('The error message for an error.'),
  ),
}).describe('An object containing error details.')

export type ErrorDetailsSchema = typeof ErrorDetailsSchema.infer

export const SchemaVersionErrorItemSchema = type({
  'VersionNumber?': type(VersionLongNumberSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
  'ErrorDetails?': type(ErrorDetailsSchema).and(
    type('unknown').describe('The details of the error for the schema version.'),
  ),
}).describe('An object that contains the error details for an operation on a schema version.')

export type SchemaVersionErrorItemSchema = typeof SchemaVersionErrorItemSchema.infer

export const SchemaVersionErrorListSchema = type(SchemaVersionErrorItemSchema).array()

export type SchemaVersionErrorListSchema = typeof SchemaVersionErrorListSchema.infer

export const DeleteSchemaVersionsResponseSchema = type({
  'SchemaVersionErrors?': type(SchemaVersionErrorListSchema).and(
    type('unknown').describe(
      'A list of <code>SchemaVersionErrorItem</code> objects, each containing an error and schema version.',
    ),
  ),
})

export type DeleteSchemaVersionsResponseSchema = typeof DeleteSchemaVersionsResponseSchema.infer

export const VersionsStringSchema = type('string')
  .and(/[1-9][0-9]*|[1-9][0-9]*-[1-9][0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))

export type VersionsStringSchema = typeof VersionsStringSchema.infer

export const DeleteSchemaVersionsInputSchema = type({
  SchemaId: type(SchemaIdSchema).and(
    type('unknown').describe(
      'This is a wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
    ),
  ),
  Versions: type(VersionsStringSchema).and(
    type('unknown').describe(
      '<p>A version range may be supplied which may be of the format:</p> <ul> <li> <p>a single version number, 5</p> </li> <li> <p>a range, 5-8 : deletes versions 5, 6, 7, 8</p> </li> </ul>',
    ),
  ),
})

export type DeleteSchemaVersionsInputSchema = typeof DeleteSchemaVersionsInputSchema.infer

export const DeleteSecurityConfigurationResponseSchema = type({})

export type DeleteSecurityConfigurationResponseSchema =
  typeof DeleteSecurityConfigurationResponseSchema.infer

export const DeleteSecurityConfigurationRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the security configuration to delete.'),
  ),
})

export type DeleteSecurityConfigurationRequestSchema =
  typeof DeleteSecurityConfigurationRequestSchema.infer

export const DeleteSessionResponseSchema = type({
  'Id?': type(NameStringSchema).and(
    type('unknown').describe('Returns the ID of the deleted session.'),
  ),
})

export type DeleteSessionResponseSchema = typeof DeleteSessionResponseSchema.infer

export const DeleteSessionRequestSchema = type({
  Id: type(NameStringSchema).and(type('unknown').describe('The ID of the session to be deleted.')),
  'RequestOrigin?': type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The name of the origin of the delete session request.'),
  ),
})

export type DeleteSessionRequestSchema = typeof DeleteSessionRequestSchema.infer

export const DeleteTableResponseSchema = type({})

export type DeleteTableResponseSchema = typeof DeleteTableResponseSchema.infer

export const DeleteTableRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the catalog database in which the table resides. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the table to be deleted. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  'TransactionId?': type(TransactionIdStringSchema).and(
    type('unknown').describe('The transaction ID at which to delete the table contents.'),
  ),
})

export type DeleteTableRequestSchema = typeof DeleteTableRequestSchema.infer

export const DeleteTableVersionResponseSchema = type({})

export type DeleteTableVersionResponseSchema = typeof DeleteTableVersionResponseSchema.infer

export const DeleteTableVersionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the table. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  VersionId: type(VersionStringSchema).and(
    type('unknown').describe(
      'The ID of the table version to be deleted. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1.',
    ),
  ),
})

export type DeleteTableVersionRequestSchema = typeof DeleteTableVersionRequestSchema.infer

export const DeleteTriggerResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the trigger that was deleted.'),
  ),
})

export type DeleteTriggerResponseSchema = typeof DeleteTriggerResponseSchema.infer

export const DeleteTriggerRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the trigger to delete.')),
})

export type DeleteTriggerRequestSchema = typeof DeleteTriggerRequestSchema.infer

export const DeleteUserDefinedFunctionResponseSchema = type({})

export type DeleteUserDefinedFunctionResponseSchema =
  typeof DeleteUserDefinedFunctionResponseSchema.infer

export const DeleteUserDefinedFunctionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the function to be deleted is located. If none is supplied, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database where the function is located.'),
  ),
  FunctionName: type(NameStringSchema).and(
    type('unknown').describe('The name of the function definition to be deleted.'),
  ),
})

export type DeleteUserDefinedFunctionRequestSchema =
  typeof DeleteUserDefinedFunctionRequestSchema.infer

export const DeleteWorkflowResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('Name of the workflow specified in input.'),
  ),
})

export type DeleteWorkflowResponseSchema = typeof DeleteWorkflowResponseSchema.infer

export const DeleteWorkflowRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('Name of the workflow to be deleted.')),
})

export type DeleteWorkflowRequestSchema = typeof DeleteWorkflowRequestSchema.infer

export const GetBlueprintResponseSchema = type({
  'Blueprint?': type(BlueprintSchema).and(
    type('unknown').describe('Returns a <code>Blueprint</code> object.'),
  ),
})

export type GetBlueprintResponseSchema = typeof GetBlueprintResponseSchema.infer

export const GetBlueprintRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the blueprint.')),
  'IncludeBlueprint?': type(NullableBooleanSchema).and(
    type('unknown').describe('Specifies whether or not to include the blueprint in the response.'),
  ),
  'IncludeParameterSpec?': type(NullableBooleanSchema).and(
    type('unknown').describe('Specifies whether or not to include the parameter specification.'),
  ),
})

export type GetBlueprintRequestSchema = typeof GetBlueprintRequestSchema.infer

export const BlueprintRunStateSchema = type("'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'ROLLING_BACK'")

export type BlueprintRunStateSchema = typeof BlueprintRunStateSchema.infer

export const MessageStringSchema = type('string')

export type MessageStringSchema = typeof MessageStringSchema.infer

export const BlueprintParametersSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'))

export type BlueprintParametersSchema = typeof BlueprintParametersSchema.infer

export const OrchestrationIAMRoleArnSchema = type('string')
  .and(/arn:aws[^:]*:iam::[0-9]*:role\/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type OrchestrationIAMRoleArnSchema = typeof OrchestrationIAMRoleArnSchema.infer

export const BlueprintRunSchema = type({
  'BlueprintName?': type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The name of the blueprint.'),
  ),
  'RunId?': type(IdStringSchema).and(
    type('unknown').describe('The run ID for this blueprint run.'),
  ),
  'WorkflowName?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of a workflow that is created as a result of a successful blueprint run. If a blueprint run has an error, there will not be a workflow created.',
    ),
  ),
  'State?': type(BlueprintRunStateSchema).and(
    type('unknown').describe(
      '<p>The state of the blueprint run. Possible values are:</p> <ul> <li> <p>Running — The blueprint run is in progress.</p> </li> <li> <p>Succeeded — The blueprint run completed successfully.</p> </li> <li> <p>Failed — The blueprint run failed and rollback is complete.</p> </li> <li> <p>Rolling Back — The blueprint run failed and rollback is in progress.</p> </li> </ul>',
    ),
  ),
  'StartedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The date and time that the blueprint run started.'),
  ),
  'CompletedOn?': type(TimestampValueSchema).and(
    type('unknown').describe('The date and time that the blueprint run completed.'),
  ),
  'ErrorMessage?': type(MessageStringSchema).and(
    type('unknown').describe('Indicates any errors that are seen while running the blueprint.'),
  ),
  'RollbackErrorMessage?': type(MessageStringSchema).and(
    type('unknown').describe(
      'If there are any errors while creating the entities of a workflow, we try to roll back the created entities until that point and delete them. This attribute indicates the errors seen while trying to delete the entities that are created.',
    ),
  ),
  'Parameters?': type(BlueprintParametersSchema).and(
    type('unknown').describe(
      'The blueprint parameters as a string. You will have to provide a value for each key that is required from the parameter spec that is defined in the <code>Blueprint$ParameterSpec</code>.',
    ),
  ),
  'RoleArn?': type(OrchestrationIAMRoleArnSchema).and(
    type('unknown').describe(
      'The role ARN. This role will be assumed by the Glue service and will be used to create the workflow and other entities of a workflow.',
    ),
  ),
}).describe('The details of a blueprint run.')

export type BlueprintRunSchema = typeof BlueprintRunSchema.infer

export const GetBlueprintRunResponseSchema = type({
  'BlueprintRun?': type(BlueprintRunSchema).and(
    type('unknown').describe('Returns a <code>BlueprintRun</code> object.'),
  ),
})

export type GetBlueprintRunResponseSchema = typeof GetBlueprintRunResponseSchema.infer

export const GetBlueprintRunRequestSchema = type({
  BlueprintName: type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The name of the blueprint.'),
  ),
  RunId: type(IdStringSchema).and(
    type('unknown').describe('The run ID for the blueprint run you want to retrieve.'),
  ),
})

export type GetBlueprintRunRequestSchema = typeof GetBlueprintRunRequestSchema.infer

export const BlueprintRunsSchema = type(BlueprintRunSchema).array()

export type BlueprintRunsSchema = typeof BlueprintRunsSchema.infer

export const GetBlueprintRunsResponseSchema = type({
  'BlueprintRuns?': type(BlueprintRunsSchema).and(
    type('unknown').describe('Returns a list of <code>BlueprintRun</code> objects.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('A continuation token, if not all blueprint runs have been returned.'),
  ),
})

export type GetBlueprintRunsResponseSchema = typeof GetBlueprintRunsResponseSchema.infer

export const PageSizeSchema = type('number.integer >= 1 & number.integer <= 1000')

export type PageSizeSchema = typeof PageSizeSchema.infer

export const GetBlueprintRunsRequestSchema = type({
  BlueprintName: type(NameStringSchema).and(type('unknown').describe('The name of the blueprint.')),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation request.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of a list to return.'),
  ),
})

export type GetBlueprintRunsRequestSchema = typeof GetBlueprintRunsRequestSchema.infer

export const CatalogImportStatusSchema = type({
  'ImportCompleted?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>True</code> if the migration has completed, or <code>False</code> otherwise.',
    ),
  ),
  'ImportTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the migration was started.'),
  ),
  'ImportedBy?': type(NameStringSchema).and(
    type('unknown').describe('The name of the person who initiated the migration.'),
  ),
}).describe('A structure containing migration status information.')

export type CatalogImportStatusSchema = typeof CatalogImportStatusSchema.infer

export const GetCatalogImportStatusResponseSchema = type({
  'ImportStatus?': type(CatalogImportStatusSchema).and(
    type('unknown').describe('The status of the specified catalog migration.'),
  ),
})

export type GetCatalogImportStatusResponseSchema = typeof GetCatalogImportStatusResponseSchema.infer

export const GetCatalogImportStatusRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the catalog to migrate. Currently, this should be the Amazon Web Services account ID.',
    ),
  ),
})

export type GetCatalogImportStatusRequestSchema = typeof GetCatalogImportStatusRequestSchema.infer

export const GrokClassifierSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the classifier.')),
  Classification: type(ClassificationSchema).and(
    type('unknown').describe(
      'An identifier of the data format that the classifier matches, such as Twitter, JSON, Omniture logs, and so on.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this classifier was registered.'),
  ),
  'LastUpdated?': type(TimestampSchema).and(
    type('unknown').describe('The time that this classifier was last updated.'),
  ),
  'Version?': type(VersionIdSchema).and(
    type('unknown').describe('The version of this classifier.'),
  ),
  GrokPattern: type(GrokPatternSchema).and(
    type('unknown').describe(
      'The grok pattern applied to a data store by this classifier. For more information, see built-in patterns in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html">Writing Custom Classifiers</a>.',
    ),
  ),
  'CustomPatterns?': type(CustomPatternsSchema).and(
    type('unknown').describe(
      'Optional custom grok patterns defined by this classifier. For more information, see custom patterns in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html">Writing Custom Classifiers</a>.',
    ),
  ),
}).describe('A classifier that uses <code>grok</code> patterns.')

export type GrokClassifierSchema = typeof GrokClassifierSchema.infer

export const XMLClassifierSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the classifier.')),
  Classification: type(ClassificationSchema).and(
    type('unknown').describe('An identifier of the data format that the classifier matches.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this classifier was registered.'),
  ),
  'LastUpdated?': type(TimestampSchema).and(
    type('unknown').describe('The time that this classifier was last updated.'),
  ),
  'Version?': type(VersionIdSchema).and(
    type('unknown').describe('The version of this classifier.'),
  ),
  'RowTag?': type(RowTagSchema).and(
    type('unknown').describe(
      'The XML tag designating the element that contains each record in an XML document being parsed. This can\'t identify a self-closing element (closed by <code>/&gt;</code>). An empty row element that contains only attributes can be parsed as long as it ends with a closing tag (for example, <code>&lt;row item_a="A" item_b="B"&gt;&lt;/row&gt;</code> is okay, but <code>&lt;row item_a="A" item_b="B" /&gt;</code> is not).',
    ),
  ),
}).describe('A classifier for <code>XML</code> content.')

export type XMLClassifierSchema = typeof XMLClassifierSchema.infer

export const JsonClassifierSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the classifier.')),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this classifier was registered.'),
  ),
  'LastUpdated?': type(TimestampSchema).and(
    type('unknown').describe('The time that this classifier was last updated.'),
  ),
  'Version?': type(VersionIdSchema).and(
    type('unknown').describe('The version of this classifier.'),
  ),
  JsonPath: type(JsonPathSchema).and(
    type('unknown').describe(
      'A <code>JsonPath</code> string defining the JSON data for the classifier to classify. Glue supports a subset of JsonPath, as described in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html#custom-classifier-json">Writing JsonPath Custom Classifiers</a>.',
    ),
  ),
}).describe('A classifier for <code>JSON</code> content.')

export type JsonClassifierSchema = typeof JsonClassifierSchema.infer

export const CsvClassifierSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the classifier.')),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this classifier was registered.'),
  ),
  'LastUpdated?': type(TimestampSchema).and(
    type('unknown').describe('The time that this classifier was last updated.'),
  ),
  'Version?': type(VersionIdSchema).and(
    type('unknown').describe('The version of this classifier.'),
  ),
  'Delimiter?': type(CsvColumnDelimiterSchema).and(
    type('unknown').describe(
      'A custom symbol to denote what separates each column entry in the row.',
    ),
  ),
  'QuoteSymbol?': type(CsvQuoteSymbolSchema).and(
    type('unknown').describe(
      'A custom symbol to denote what combines content into a single column value. It must be different from the column delimiter.',
    ),
  ),
  'ContainsHeader?': type(CsvHeaderOptionSchema).and(
    type('unknown').describe('Indicates whether the CSV file contains a header.'),
  ),
  'Header?': type(CsvHeaderSchema).and(
    type('unknown').describe('A list of strings representing column names.'),
  ),
  'DisableValueTrimming?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Specifies not to trim values before identifying the type of column values. The default value is <code>true</code>.',
    ),
  ),
  'AllowSingleColumn?': type(NullableBooleanSchema).and(
    type('unknown').describe('Enables the processing of files that contain only one column.'),
  ),
  'CustomDatatypeConfigured?': type(NullableBooleanSchema).and(
    type('unknown').describe('Enables the custom datatype to be configured.'),
  ),
  'CustomDatatypes?': type(CustomDatatypesSchema).and(
    type('unknown').describe(
      'A list of custom datatypes including "BINARY", "BOOLEAN", "DATE", "DECIMAL", "DOUBLE", "FLOAT", "INT", "LONG", "SHORT", "STRING", "TIMESTAMP".',
    ),
  ),
}).describe('A classifier for custom <code>CSV</code> content.')

export type CsvClassifierSchema = typeof CsvClassifierSchema.infer

export const ClassifierSchema = type({
  'GrokClassifier?': type(GrokClassifierSchema).and(
    type('unknown').describe('A classifier that uses <code>grok</code>.'),
  ),
  'XMLClassifier?': type(XMLClassifierSchema).and(
    type('unknown').describe('A classifier for XML content.'),
  ),
  'JsonClassifier?': type(JsonClassifierSchema).and(
    type('unknown').describe('A classifier for JSON content.'),
  ),
  'CsvClassifier?': type(CsvClassifierSchema).and(
    type('unknown').describe('A classifier for comma-separated values (CSV).'),
  ),
}).describe(
  '<p>Classifiers are triggered during a crawl task. A classifier checks whether a given file is in a format it can handle. If it is, the classifier creates a schema in the form of a <code>StructType</code> object that matches that data format.</p> <p>You can use the standard classifiers that Glue provides, or you can write your own classifiers to best categorize your data sources and specify the appropriate schemas to use for them. A classifier can be a <code>grok</code> classifier, an <code>XML</code> classifier, a <code>JSON</code> classifier, or a custom <code>CSV</code> classifier, as specified in one of the fields in the <code>Classifier</code> object.</p>',
)

export type ClassifierSchema = typeof ClassifierSchema.infer

export const GetClassifierResponseSchema = type({
  'Classifier?': type(ClassifierSchema).and(type('unknown').describe('The requested classifier.')),
})

export type GetClassifierResponseSchema = typeof GetClassifierResponseSchema.infer

export const GetClassifierRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('Name of the classifier to retrieve.')),
})

export type GetClassifierRequestSchema = typeof GetClassifierRequestSchema.infer

export const ClassifierListSchema = type(ClassifierSchema).array()

export type ClassifierListSchema = typeof ClassifierListSchema.infer

export const TokenSchema = type('string')

export type TokenSchema = typeof TokenSchema.infer

export const GetClassifiersResponseSchema = type({
  'Classifiers?': type(ClassifierListSchema).and(
    type('unknown').describe('The requested list of classifier objects.'),
  ),
  'NextToken?': type(TokenSchema).and(type('unknown').describe('A continuation token.')),
})

export type GetClassifiersResponseSchema = typeof GetClassifiersResponseSchema.infer

export const GetClassifiersRequestSchema = type({
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The size of the list to return (optional).'),
  ),
  'NextToken?': type(TokenSchema).and(type('unknown').describe('An optional continuation token.')),
})

export type GetClassifiersRequestSchema = typeof GetClassifiersRequestSchema.infer

export const TypeStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))

export type TypeStringSchema = typeof TypeStringSchema.infer

export const ColumnStatisticsTypeSchema = type(
  "'BOOLEAN' | 'DATE' | 'DECIMAL' | 'DOUBLE' | 'LONG' | 'STRING' | 'BINARY'",
)

export type ColumnStatisticsTypeSchema = typeof ColumnStatisticsTypeSchema.infer

export const NonNegativeLongSchema = type('number.integer >= 0')

export type NonNegativeLongSchema = typeof NonNegativeLongSchema.infer

export const BooleanColumnStatisticsDataSchema = type({
  NumberOfTrues: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of true values in the column.'),
  ),
  NumberOfFalses: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of false values in the column.'),
  ),
  NumberOfNulls: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of null values in the column.'),
  ),
}).describe('Defines column statistics supported for Boolean data columns.')

export type BooleanColumnStatisticsDataSchema = typeof BooleanColumnStatisticsDataSchema.infer

export const DateColumnStatisticsDataSchema = type({
  'MinimumValue?': type(TimestampSchema).and(
    type('unknown').describe('The lowest value in the column.'),
  ),
  'MaximumValue?': type(TimestampSchema).and(
    type('unknown').describe('The highest value in the column.'),
  ),
  NumberOfNulls: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of null values in the column.'),
  ),
  NumberOfDistinctValues: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of distinct values in a column.'),
  ),
}).describe('Defines column statistics supported for timestamp data columns.')

export type DateColumnStatisticsDataSchema = typeof DateColumnStatisticsDataSchema.infer

export const BlobSchema = type('string')

export type BlobSchema = typeof BlobSchema.infer

export const DecimalNumberSchema = type({
  UnscaledValue: type(BlobSchema).and(type('unknown').describe('The unscaled numeric value.')),
  Scale: type(IntegerSchema).and(
    type('unknown').describe(
      'The scale that determines where the decimal point falls in the unscaled value.',
    ),
  ),
}).describe('Contains a numeric value in decimal format.')

export type DecimalNumberSchema = typeof DecimalNumberSchema.infer

export const DecimalColumnStatisticsDataSchema = type({
  'MinimumValue?': type(DecimalNumberSchema).and(
    type('unknown').describe('The lowest value in the column.'),
  ),
  'MaximumValue?': type(DecimalNumberSchema).and(
    type('unknown').describe('The highest value in the column.'),
  ),
  NumberOfNulls: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of null values in the column.'),
  ),
  NumberOfDistinctValues: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of distinct values in a column.'),
  ),
}).describe('Defines column statistics supported for fixed-point number data columns.')

export type DecimalColumnStatisticsDataSchema = typeof DecimalColumnStatisticsDataSchema.infer

export const DoubleSchema = type('number')

export type DoubleSchema = typeof DoubleSchema.infer

export const DoubleColumnStatisticsDataSchema = type({
  'MinimumValue?': type(DoubleSchema).and(
    type('unknown').describe('The lowest value in the column.'),
  ),
  'MaximumValue?': type(DoubleSchema).and(
    type('unknown').describe('The highest value in the column.'),
  ),
  NumberOfNulls: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of null values in the column.'),
  ),
  NumberOfDistinctValues: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of distinct values in a column.'),
  ),
}).describe('Defines column statistics supported for floating-point number data columns.')

export type DoubleColumnStatisticsDataSchema = typeof DoubleColumnStatisticsDataSchema.infer

export const LongSchema = type('number.integer')

export type LongSchema = typeof LongSchema.infer

export const LongColumnStatisticsDataSchema = type({
  'MinimumValue?': type(LongSchema).and(
    type('unknown').describe('The lowest value in the column.'),
  ),
  'MaximumValue?': type(LongSchema).and(
    type('unknown').describe('The highest value in the column.'),
  ),
  NumberOfNulls: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of null values in the column.'),
  ),
  NumberOfDistinctValues: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of distinct values in a column.'),
  ),
}).describe('Defines column statistics supported for integer data columns.')

export type LongColumnStatisticsDataSchema = typeof LongColumnStatisticsDataSchema.infer

export const NonNegativeDoubleSchema = type('number >= 0')

export type NonNegativeDoubleSchema = typeof NonNegativeDoubleSchema.infer

export const StringColumnStatisticsDataSchema = type({
  MaximumLength: type(NonNegativeLongSchema).and(
    type('unknown').describe('The size of the longest string in the column.'),
  ),
  AverageLength: type(NonNegativeDoubleSchema).and(
    type('unknown').describe('The average string length in the column.'),
  ),
  NumberOfNulls: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of null values in the column.'),
  ),
  NumberOfDistinctValues: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of distinct values in a column.'),
  ),
}).describe('Defines column statistics supported for character sequence data values.')

export type StringColumnStatisticsDataSchema = typeof StringColumnStatisticsDataSchema.infer

export const BinaryColumnStatisticsDataSchema = type({
  MaximumLength: type(NonNegativeLongSchema).and(
    type('unknown').describe('The size of the longest bit sequence in the column.'),
  ),
  AverageLength: type(NonNegativeDoubleSchema).and(
    type('unknown').describe('The average bit sequence length in the column.'),
  ),
  NumberOfNulls: type(NonNegativeLongSchema).and(
    type('unknown').describe('The number of null values in the column.'),
  ),
}).describe('Defines column statistics supported for bit sequence data values.')

export type BinaryColumnStatisticsDataSchema = typeof BinaryColumnStatisticsDataSchema.infer

export const ColumnStatisticsDataSchema = type({
  Type: type(ColumnStatisticsTypeSchema).and(
    type('unknown').describe('The type of column statistics data.'),
  ),
  'BooleanColumnStatisticsData?': type(BooleanColumnStatisticsDataSchema).and(
    type('unknown').describe('Boolean column statistics data.'),
  ),
  'DateColumnStatisticsData?': type(DateColumnStatisticsDataSchema).and(
    type('unknown').describe('Date column statistics data.'),
  ),
  'DecimalColumnStatisticsData?': type(DecimalColumnStatisticsDataSchema).and(
    type('unknown').describe(
      " Decimal column statistics data. UnscaledValues within are Base64-encoded binary objects storing big-endian, two's complement representations of the decimal's unscaled value. ",
    ),
  ),
  'DoubleColumnStatisticsData?': type(DoubleColumnStatisticsDataSchema).and(
    type('unknown').describe('Double column statistics data.'),
  ),
  'LongColumnStatisticsData?': type(LongColumnStatisticsDataSchema).and(
    type('unknown').describe('Long column statistics data.'),
  ),
  'StringColumnStatisticsData?': type(StringColumnStatisticsDataSchema).and(
    type('unknown').describe('String column statistics data.'),
  ),
  'BinaryColumnStatisticsData?': type(BinaryColumnStatisticsDataSchema).and(
    type('unknown').describe('Binary column statistics data.'),
  ),
}).describe(
  'Contains the individual types of column statistics data. Only one data object should be set and indicated by the <code>Type</code> attribute.',
)

export type ColumnStatisticsDataSchema = typeof ColumnStatisticsDataSchema.infer

export const ColumnStatisticsSchema = type({
  ColumnName: type(NameStringSchema).and(
    type('unknown').describe('Name of column which statistics belong to.'),
  ),
  ColumnType: type(TypeStringSchema).and(type('unknown').describe('The data type of the column.')),
  AnalyzedTime: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when column statistics were generated.'),
  ),
  StatisticsData: type(ColumnStatisticsDataSchema).and(
    type('unknown').describe(
      'A <code>ColumnStatisticData</code> object that contains the statistics data values.',
    ),
  ),
}).describe('Represents the generated column-level statistics for a table or partition.')

export type ColumnStatisticsSchema = typeof ColumnStatisticsSchema.infer

export const ColumnStatisticsListSchema = type(ColumnStatisticsSchema).array()

export type ColumnStatisticsListSchema = typeof ColumnStatisticsListSchema.infer

export const ColumnErrorSchema = type({
  'ColumnName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the column that failed.'),
  ),
  'Error?': type(ErrorDetailSchema).and(
    type('unknown').describe('An error message with the reason for the failure of an operation.'),
  ),
}).describe('Encapsulates a column name that failed and the reason for failure.')

export type ColumnErrorSchema = typeof ColumnErrorSchema.infer

export const ColumnErrorsSchema = type(ColumnErrorSchema).array()

export type ColumnErrorsSchema = typeof ColumnErrorsSchema.infer

export const GetColumnStatisticsForPartitionResponseSchema = type({
  'ColumnStatisticsList?': type(ColumnStatisticsListSchema).and(
    type('unknown').describe('List of ColumnStatistics that failed to be retrieved.'),
  ),
  'Errors?': type(ColumnErrorsSchema).and(
    type('unknown').describe('Error occurred during retrieving column statistics data.'),
  ),
})

export type GetColumnStatisticsForPartitionResponseSchema =
  typeof GetColumnStatisticsForPartitionResponseSchema.infer

export const GetColumnNamesListSchema = type(type(NameStringSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type GetColumnNamesListSchema = typeof GetColumnNamesListSchema.infer

export const GetColumnStatisticsForPartitionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database where the partitions reside.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe("The name of the partitions' table."),
  ),
  PartitionValues: type(ValueStringListSchema).and(
    type('unknown').describe('A list of partition values identifying the partition.'),
  ),
  ColumnNames: type(GetColumnNamesListSchema).and(
    type('unknown').describe('A list of the column names.'),
  ),
})

export type GetColumnStatisticsForPartitionRequestSchema =
  typeof GetColumnStatisticsForPartitionRequestSchema.infer

export const GetColumnStatisticsForTableResponseSchema = type({
  'ColumnStatisticsList?': type(ColumnStatisticsListSchema).and(
    type('unknown').describe('List of ColumnStatistics.'),
  ),
  'Errors?': type(ColumnErrorsSchema).and(
    type('unknown').describe('List of ColumnStatistics that failed to be retrieved.'),
  ),
})

export type GetColumnStatisticsForTableResponseSchema =
  typeof GetColumnStatisticsForTableResponseSchema.infer

export const GetColumnStatisticsForTableRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database where the partitions reside.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe("The name of the partitions' table."),
  ),
  ColumnNames: type(GetColumnNamesListSchema).and(
    type('unknown').describe('A list of the column names.'),
  ),
})

export type GetColumnStatisticsForTableRequestSchema =
  typeof GetColumnStatisticsForTableRequestSchema.infer

export const ConnectionSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the connection definition.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The description of the connection.'),
  ),
  'ConnectionType?': type(ConnectionTypeSchema).and(
    type('unknown').describe('The type of the connection. Currently, SFTP is not supported.'),
  ),
  'MatchCriteria?': type(MatchCriteriaSchema).and(
    type('unknown').describe('A list of criteria that can be used in selecting this connection.'),
  ),
  'ConnectionProperties?': type(ConnectionPropertiesSchema).and(
    type('unknown').describe(
      '<p>These key-value pairs define parameters for the connection:</p> <ul> <li> <p> <code>HOST</code> - The host URI: either the fully qualified domain name (FQDN) or the IPv4 address of the database host.</p> </li> <li> <p> <code>PORT</code> - The port number, between 1024 and 65535, of the port on which the database host is listening for database connections.</p> </li> <li> <p> <code>USER_NAME</code> - The name under which to log in to the database. The value string for <code>USER_NAME</code> is "<code>USERNAME</code>".</p> </li> <li> <p> <code>PASSWORD</code> - A password, if one is used, for the user name.</p> </li> <li> <p> <code>ENCRYPTED_PASSWORD</code> - When you enable connection password protection by setting <code>ConnectionPasswordEncryption</code> in the Data Catalog encryption settings, this field stores the encrypted password.</p> </li> <li> <p> <code>JDBC_DRIVER_JAR_URI</code> - The Amazon Simple Storage Service (Amazon S3) path of the JAR file that contains the JDBC driver to use.</p> </li> <li> <p> <code>JDBC_DRIVER_CLASS_NAME</code> - The class name of the JDBC driver to use.</p> </li> <li> <p> <code>JDBC_ENGINE</code> - The name of the JDBC engine to use.</p> </li> <li> <p> <code>JDBC_ENGINE_VERSION</code> - The version of the JDBC engine to use.</p> </li> <li> <p> <code>CONFIG_FILES</code> - (Reserved for future use.)</p> </li> <li> <p> <code>INSTANCE_ID</code> - The instance ID to use.</p> </li> <li> <p> <code>JDBC_CONNECTION_URL</code> - The URL for connecting to a JDBC data source.</p> </li> <li> <p> <code>JDBC_ENFORCE_SSL</code> - A Boolean string (true, false) specifying whether Secure Sockets Layer (SSL) with hostname matching is enforced for the JDBC connection on the client. The default is false.</p> </li> <li> <p> <code>CUSTOM_JDBC_CERT</code> - An Amazon S3 location specifying the customer\'s root certificate. Glue uses this root certificate to validate the customer’s certificate when connecting to the customer database. Glue only handles X.509 certificates. The certificate provided must be DER-encoded and supplied in Base64 encoding PEM format.</p> </li> <li> <p> <code>SKIP_CUSTOM_JDBC_CERT_VALIDATION</code> - By default, this is <code>false</code>. Glue validates the Signature algorithm and Subject Public Key Algorithm for the customer certificate. The only permitted algorithms for the Signature algorithm are SHA256withRSA, SHA384withRSA or SHA512withRSA. For the Subject Public Key Algorithm, the key length must be at least 2048. You can set the value of this property to <code>true</code> to skip Glue’s validation of the customer certificate.</p> </li> <li> <p> <code>CUSTOM_JDBC_CERT_STRING</code> - A custom JDBC certificate string which is used for domain match or distinguished name match to prevent a man-in-the-middle attack. In Oracle database, this is used as the <code>SSL_SERVER_CERT_DN</code>; in Microsoft SQL Server, this is used as the <code>hostNameInCertificate</code>.</p> </li> <li> <p> <code>CONNECTION_URL</code> - The URL for connecting to a general (non-JDBC) data source.</p> </li> <li> <p> <code>SECRET_ID</code> - The secret ID used for the secret manager of credentials.</p> </li> <li> <p> <code>CONNECTOR_URL</code> - The connector URL for a MARKETPLACE or CUSTOM connection.</p> </li> <li> <p> <code>CONNECTOR_TYPE</code> - The connector type for a MARKETPLACE or CUSTOM connection.</p> </li> <li> <p> <code>CONNECTOR_CLASS_NAME</code> - The connector class name for a MARKETPLACE or CUSTOM connection.</p> </li> <li> <p> <code>KAFKA_BOOTSTRAP_SERVERS</code> - A comma-separated list of host and port pairs that are the addresses of the Apache Kafka brokers in a Kafka cluster to which a Kafka client will connect to and bootstrap itself.</p> </li> <li> <p> <code>KAFKA_SSL_ENABLED</code> - Whether to enable or disable SSL on an Apache Kafka connection. Default value is "true".</p> </li> <li> <p> <code>KAFKA_CUSTOM_CERT</code> - The Amazon S3 URL for the private CA cert file (.pem format). The default is an empty string.</p> </li> <li> <p> <code>KAFKA_SKIP_CUSTOM_CERT_VALIDATION</code> - Whether to skip the validation of the CA cert file or not. Glue validates for three algorithms: SHA256withRSA, SHA384withRSA and SHA512withRSA. Default value is "false".</p> </li> <li> <p> <code>KAFKA_CLIENT_KEYSTORE</code> - The Amazon S3 location of the client keystore file for Kafka client side authentication (Optional).</p> </li> <li> <p> <code>KAFKA_CLIENT_KEYSTORE_PASSWORD</code> - The password to access the provided keystore (Optional).</p> </li> <li> <p> <code>KAFKA_CLIENT_KEY_PASSWORD</code> - A keystore can consist of multiple keys, so this is the password to access the client key to be used with the Kafka server side key (Optional).</p> </li> <li> <p> <code>ENCRYPTED_KAFKA_CLIENT_KEYSTORE_PASSWORD</code> - The encrypted version of the Kafka client keystore password (if the user has the Glue encrypt passwords setting selected).</p> </li> <li> <p> <code>ENCRYPTED_KAFKA_CLIENT_KEY_PASSWORD</code> - The encrypted version of the Kafka client key password (if the user has the Glue encrypt passwords setting selected).</p> </li> <li> <p> <code>KAFKA_SASL_MECHANISM</code> - <code>"SCRAM-SHA-512"</code>, <code>"GSSAPI"</code>, or <code>"AWS_MSK_IAM"</code>. These are the supported <a href="https://www.iana.org/assignments/sasl-mechanisms/sasl-mechanisms.xhtml">SASL Mechanisms</a>.</p> </li> <li> <p> <code>KAFKA_SASL_SCRAM_USERNAME</code> - A plaintext username used to authenticate with the "SCRAM-SHA-512" mechanism.</p> </li> <li> <p> <code>KAFKA_SASL_SCRAM_PASSWORD</code> - A plaintext password used to authenticate with the "SCRAM-SHA-512" mechanism.</p> </li> <li> <p> <code>ENCRYPTED_KAFKA_SASL_SCRAM_PASSWORD</code> - The encrypted version of the Kafka SASL SCRAM password (if the user has the Glue encrypt passwords setting selected).</p> </li> <li> <p> <code>KAFKA_SASL_SCRAM_SECRETS_ARN</code> - The Amazon Resource Name of a secret in Amazon Web Services Secrets Manager.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_KEYTAB</code> - The S3 location of a Kerberos <code>keytab</code> file. A keytab stores long-term keys for one or more principals. For more information, see <a href="https://web.mit.edu/kerberos/krb5-latest/doc/basic/keytab_def.html">MIT Kerberos Documentation: Keytab</a>.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_KRB5_CONF</code> - The S3 location of a Kerberos <code>krb5.conf</code> file. A krb5.conf stores Kerberos configuration information, such as the location of the KDC server. For more information, see <a href="https://web.mit.edu/kerberos/krb5-1.12/doc/admin/conf_files/krb5_conf.html">MIT Kerberos Documentation: krb5.conf</a>.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_SERVICE</code> - The Kerberos service name, as set with <code>sasl.kerberos.service.name</code> in your <a href="https://kafka.apache.org/documentation/#brokerconfigs_sasl.kerberos.service.name">Kafka Configuration</a>.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_PRINCIPAL</code> - The name of the Kerberos princial used by Glue. For more information, see <a href="https://kafka.apache.org/documentation/#security_sasl_kerberos_clientconfig">Kafka Documentation: Configuring Kafka Brokers</a>.</p> </li> </ul>',
    ),
  ),
  'PhysicalConnectionRequirements?': type(PhysicalConnectionRequirementsSchema).and(
    type('unknown').describe(
      'A map of physical connection requirements, such as virtual private cloud (VPC) and <code>SecurityGroup</code>, that are needed to make this connection successfully.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this connection definition was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this connection definition was updated.'),
  ),
  'LastUpdatedBy?': type(NameStringSchema).and(
    type('unknown').describe(
      'The user, group, or role that last updated this connection definition.',
    ),
  ),
}).describe('Defines a connection to a data source.')

export type ConnectionSchema = typeof ConnectionSchema.infer

export const GetConnectionResponseSchema = type({
  'Connection?': type(ConnectionSchema).and(
    type('unknown').describe('The requested connection definition.'),
  ),
})

export type GetConnectionResponseSchema = typeof GetConnectionResponseSchema.infer

export const GetConnectionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the connection definition to retrieve.'),
  ),
  'HidePassword?': type(BooleanSchema).and(
    type('unknown').describe(
      'Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.',
    ),
  ),
})

export type GetConnectionRequestSchema = typeof GetConnectionRequestSchema.infer

export const ConnectionListSchema = type(ConnectionSchema).array()

export type ConnectionListSchema = typeof ConnectionListSchema.infer

export const GetConnectionsResponseSchema = type({
  'ConnectionList?': type(ConnectionListSchema).and(
    type('unknown').describe('A list of requested connection definitions.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if the list of connections returned does not include the last of the filtered connections.',
    ),
  ),
})

export type GetConnectionsResponseSchema = typeof GetConnectionsResponseSchema.infer

export const GetConnectionsFilterSchema = type({
  'MatchCriteria?': type(MatchCriteriaSchema).and(
    type('unknown').describe(
      'A criteria string that must match the criteria recorded in the connection definition for that connection definition to be returned.',
    ),
  ),
  'ConnectionType?': type(ConnectionTypeSchema).and(
    type('unknown').describe(
      'The type of connections to return. Currently, SFTP is not supported.',
    ),
  ),
}).describe(
  'Filters the connection definitions that are returned by the <code>GetConnections</code> API operation.',
)

export type GetConnectionsFilterSchema = typeof GetConnectionsFilterSchema.infer

export const GetConnectionsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  'Filter?': type(GetConnectionsFilterSchema).and(
    type('unknown').describe('A filter that controls which connections are returned.'),
  ),
  'HidePassword?': type(BooleanSchema).and(
    type('unknown').describe(
      'Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of connections to return in one response.'),
  ),
})

export type GetConnectionsRequestSchema = typeof GetConnectionsRequestSchema.infer

export const GetCrawlerResponseSchema = type({
  'Crawler?': type(CrawlerSchema).and(
    type('unknown').describe('The metadata for the specified crawler.'),
  ),
})

export type GetCrawlerResponseSchema = typeof GetCrawlerResponseSchema.infer

export const GetCrawlerRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the crawler to retrieve metadata for.'),
  ),
})

export type GetCrawlerRequestSchema = typeof GetCrawlerRequestSchema.infer

export const CrawlerMetricsSchema = type({
  'CrawlerName?': type(NameStringSchema).and(type('unknown').describe('The name of the crawler.')),
  'TimeLeftSeconds?': type(NonNegativeDoubleSchema).and(
    type('unknown').describe('The estimated time left to complete a running crawl.'),
  ),
  'StillEstimating?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if the crawler is still estimating how long it will take to complete this run.',
    ),
  ),
  'LastRuntimeSeconds?': type(NonNegativeDoubleSchema).and(
    type('unknown').describe("The duration of the crawler's most recent run, in seconds."),
  ),
  'MedianRuntimeSeconds?': type(NonNegativeDoubleSchema).and(
    type('unknown').describe("The median duration of this crawler's runs, in seconds."),
  ),
  'TablesCreated?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe('The number of tables created by this crawler.'),
  ),
  'TablesUpdated?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe('The number of tables updated by this crawler.'),
  ),
  'TablesDeleted?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe('The number of tables deleted by this crawler.'),
  ),
}).describe('Metrics for a specified crawler.')

export type CrawlerMetricsSchema = typeof CrawlerMetricsSchema.infer

export const CrawlerMetricsListSchema = type(CrawlerMetricsSchema).array()

export type CrawlerMetricsListSchema = typeof CrawlerMetricsListSchema.infer

export const GetCrawlerMetricsResponseSchema = type({
  'CrawlerMetricsList?': type(CrawlerMetricsListSchema).and(
    type('unknown').describe('A list of metrics for the specified crawler.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if the returned list does not contain the last metric available.',
    ),
  ),
})

export type GetCrawlerMetricsResponseSchema = typeof GetCrawlerMetricsResponseSchema.infer

export const GetCrawlerMetricsRequestSchema = type({
  'CrawlerNameList?': type(CrawlerNameListSchema).and(
    type('unknown').describe('A list of the names of crawlers about which to retrieve metrics.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of a list to return.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
})

export type GetCrawlerMetricsRequestSchema = typeof GetCrawlerMetricsRequestSchema.infer

export const GetCrawlersResponseSchema = type({
  'Crawlers?': type(CrawlerListSchema).and(type('unknown').describe('A list of crawler metadata.')),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if the returned list has not reached the end of those defined in this customer account.',
    ),
  ),
})

export type GetCrawlersResponseSchema = typeof GetCrawlersResponseSchema.infer

export const GetCrawlersRequestSchema = type({
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The number of crawlers to return on each call.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation request.'),
  ),
})

export type GetCrawlersRequestSchema = typeof GetCrawlersRequestSchema.infer

export const GetCustomEntityTypeResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the custom pattern that you retrieved.'),
  ),
  'RegexString?': type(NameStringSchema).and(
    type('unknown').describe(
      'A regular expression string that is used for detecting sensitive data in a custom pattern.',
    ),
  ),
  'ContextWords?': type(ContextWordsSchema).and(
    type('unknown').describe(
      'A list of context words if specified when you created the custom pattern. If none of these context words are found within the vicinity of the regular expression the data will not be detected as sensitive data.',
    ),
  ),
})

export type GetCustomEntityTypeResponseSchema = typeof GetCustomEntityTypeResponseSchema.infer

export const GetCustomEntityTypeRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the custom pattern that you want to retrieve.'),
  ),
})

export type GetCustomEntityTypeRequestSchema = typeof GetCustomEntityTypeRequestSchema.infer

export const CatalogEncryptionModeSchema = type("'DISABLED' | 'SSE-KMS'")

export type CatalogEncryptionModeSchema = typeof CatalogEncryptionModeSchema.infer

export const EncryptionAtRestSchema = type({
  CatalogEncryptionMode: type(CatalogEncryptionModeSchema).and(
    type('unknown').describe('The encryption-at-rest mode for encrypting Data Catalog data.'),
  ),
  'SseAwsKmsKeyId?': type(NameStringSchema).and(
    type('unknown').describe('The ID of the KMS key to use for encryption at rest.'),
  ),
}).describe('Specifies the encryption-at-rest configuration for the Data Catalog.')

export type EncryptionAtRestSchema = typeof EncryptionAtRestSchema.infer

export const ConnectionPasswordEncryptionSchema = type({
  ReturnConnectionPasswordEncrypted: type(BooleanSchema).and(
    type('unknown').describe(
      'When the <code>ReturnConnectionPasswordEncrypted</code> flag is set to "true", passwords remain encrypted in the responses of <code>GetConnection</code> and <code>GetConnections</code>. This encryption takes effect independently from catalog encryption. ',
    ),
  ),
  'AwsKmsKeyId?': type(NameStringSchema).and(
    type('unknown').describe(
      '<p>An KMS key that is used to encrypt the connection password. </p> <p>If connection password protection is enabled, the caller of <code>CreateConnection</code> and <code>UpdateConnection</code> needs at least <code>kms:Encrypt</code> permission on the specified KMS key, to encrypt passwords before storing them in the Data Catalog. </p> <p>You can set the decrypt permission to enable or restrict access on the password key according to your security requirements.</p>',
    ),
  ),
}).describe(
  '<p>The data structure used by the Data Catalog to encrypt the password as part of <code>CreateConnection</code> or <code>UpdateConnection</code> and store it in the <code>ENCRYPTED_PASSWORD</code> field in the connection properties. You can enable catalog encryption or only password encryption.</p> <p>When a <code>CreationConnection</code> request arrives containing a password, the Data Catalog first encrypts the password using your KMS key. It then encrypts the whole connection object again if catalog encryption is also enabled.</p> <p>This encryption requires that you set KMS key permissions to enable or restrict access on the password key according to your security requirements. For example, you might want only administrators to have decrypt permission on the password key.</p>',
)

export type ConnectionPasswordEncryptionSchema = typeof ConnectionPasswordEncryptionSchema.infer

export const DataCatalogEncryptionSettingsSchema = type({
  'EncryptionAtRest?': type(EncryptionAtRestSchema).and(
    type('unknown').describe(
      'Specifies the encryption-at-rest configuration for the Data Catalog.',
    ),
  ),
  'ConnectionPasswordEncryption?': type(ConnectionPasswordEncryptionSchema).and(
    type('unknown').describe(
      'When connection password protection is enabled, the Data Catalog uses a customer-provided key to encrypt the password as part of <code>CreateConnection</code> or <code>UpdateConnection</code> and store it in the <code>ENCRYPTED_PASSWORD</code> field in the connection properties. You can enable catalog encryption or only password encryption.',
    ),
  ),
}).describe('Contains configuration information for maintaining Data Catalog security.')

export type DataCatalogEncryptionSettingsSchema = typeof DataCatalogEncryptionSettingsSchema.infer

export const GetDataCatalogEncryptionSettingsResponseSchema = type({
  'DataCatalogEncryptionSettings?': type(DataCatalogEncryptionSettingsSchema).and(
    type('unknown').describe('The requested security configuration.'),
  ),
})

export type GetDataCatalogEncryptionSettingsResponseSchema =
  typeof GetDataCatalogEncryptionSettingsResponseSchema.infer

export const GetDataCatalogEncryptionSettingsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog to retrieve the security configuration for. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
})

export type GetDataCatalogEncryptionSettingsRequestSchema =
  typeof GetDataCatalogEncryptionSettingsRequestSchema.infer

export const GetDataQualityResultResponseSchema = type({
  'ResultId?': type(HashStringSchema).and(
    type('unknown').describe('A unique result ID for the data quality result.'),
  ),
  'Score?': type(GenericBoundedDoubleSchema).and(
    type('unknown').describe(
      'An aggregate data quality score. Represents the ratio of rules that passed to the total number of rules.',
    ),
  ),
  'DataSource?': type(DataSourceSchema).and(
    type('unknown').describe('The table associated with the data quality result, if any.'),
  ),
  'RulesetName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the ruleset associated with the data quality result.'),
  ),
  'EvaluationContext?': type(GenericStringSchema).and(
    type('unknown').describe(
      'In the context of a job in Glue Studio, each node in the canvas is typically assigned some sort of name and data quality nodes will have names. In the case of multiple nodes, the <code>evaluationContext</code> can differentiate the nodes.',
    ),
  ),
  'StartedOn?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the run for this data quality result started.',
    ),
  ),
  'CompletedOn?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the run for this data quality result was completed.',
    ),
  ),
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe('The job name associated with the data quality result, if any.'),
  ),
  'JobRunId?': type(HashStringSchema).and(
    type('unknown').describe('The job run ID associated with the data quality result, if any.'),
  ),
  'RulesetEvaluationRunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique run ID associated with the ruleset evaluation.'),
  ),
  'RuleResults?': type(DataQualityRuleResultsSchema).and(
    type('unknown').describe(
      'A list of <code>DataQualityRuleResult</code> objects representing the results for each rule. ',
    ),
  ),
})

export type GetDataQualityResultResponseSchema = typeof GetDataQualityResultResponseSchema.infer

export const GetDataQualityResultRequestSchema = type({
  ResultId: type(HashStringSchema).and(
    type('unknown').describe('A unique result ID for the data quality result.'),
  ),
})

export type GetDataQualityResultRequestSchema = typeof GetDataQualityResultRequestSchema.infer

export const GetDataQualityRuleRecommendationRunResponseSchema = type({
  'RunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique run identifier associated with this run.'),
  ),
  'DataSource?': type(DataSourceSchema).and(
    type('unknown').describe('The data source (an Glue table) associated with this run.'),
  ),
  'Role?': type(RoleStringSchema).and(
    type('unknown').describe('An IAM role supplied to encrypt the results of the run.'),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
    ),
  ),
  'Status?': type(TaskStatusTypeSchema).and(type('unknown').describe('The status for this run.')),
  'ErrorString?': type(GenericStringSchema).and(
    type('unknown').describe('The error strings that are associated with the run.'),
  ),
  'StartedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when this run started.'),
  ),
  'LastModifiedOn?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp. The last point in time when this data quality rule recommendation run was modified.',
    ),
  ),
  'CompletedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when this run was completed.'),
  ),
  'ExecutionTime?': type(ExecutionTimeSchema).and(
    type('unknown').describe('The amount of time (in seconds) that the run consumed resources.'),
  ),
  'RecommendedRuleset?': type(DataQualityRulesetStringSchema).and(
    type('unknown').describe(
      'When a start rule recommendation run completes, it creates a recommended ruleset (a set of rules). This member has those rules in Data Quality Definition Language (DQDL) format.',
    ),
  ),
  'CreatedRulesetName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the ruleset that was created by the run.'),
  ),
})

export type GetDataQualityRuleRecommendationRunResponseSchema =
  typeof GetDataQualityRuleRecommendationRunResponseSchema.infer

export const GetDataQualityRuleRecommendationRunRequestSchema = type({
  RunId: type(HashStringSchema).and(
    type('unknown').describe('The unique run identifier associated with this run.'),
  ),
})

export type GetDataQualityRuleRecommendationRunRequestSchema =
  typeof GetDataQualityRuleRecommendationRunRequestSchema.infer

export const GetDataQualityRulesetResponseSchema = type({
  'Name?': type(NameStringSchema).and(type('unknown').describe('The name of the ruleset.')),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the ruleset.'),
  ),
  'Ruleset?': type(DataQualityRulesetStringSchema).and(
    type('unknown').describe(
      'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
    ),
  ),
  'TargetTable?': type(DataQualityTargetTableSchema).and(
    type('unknown').describe('The name and database name of the target table.'),
  ),
  'CreatedOn?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp. The time and date that this data quality ruleset was created.',
    ),
  ),
  'LastModifiedOn?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp. The last point in time when this data quality ruleset was modified.',
    ),
  ),
  'RecommendationRunId?': type(HashStringSchema).and(
    type('unknown').describe(
      'When a ruleset was created from a recommendation run, this run ID is generated to link the two together.',
    ),
  ),
})

export type GetDataQualityRulesetResponseSchema = typeof GetDataQualityRulesetResponseSchema.infer

export const GetDataQualityRulesetRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the ruleset.')),
})

export type GetDataQualityRulesetRequestSchema = typeof GetDataQualityRulesetRequestSchema.infer

export const DataQualityEvaluationRunAdditionalRunOptionsSchema = type({
  'CloudWatchMetricsEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe('Whether or not to enable CloudWatch metrics.'),
  ),
  'ResultsS3Prefix?': type(UriStringSchema).and(
    type('unknown').describe('Prefix for Amazon S3 to store results.'),
  ),
}).describe('Additional run options you can specify for an evaluation run.')

export type DataQualityEvaluationRunAdditionalRunOptionsSchema =
  typeof DataQualityEvaluationRunAdditionalRunOptionsSchema.infer

export const RulesetNamesSchema = type(type(NameStringSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type RulesetNamesSchema = typeof RulesetNamesSchema.infer

export const DataQualityResultIdListSchema = type(type(HashStringSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DataQualityResultIdListSchema = typeof DataQualityResultIdListSchema.infer

export const DataSourceMapSchema = type({ '[string]': DataSourceSchema })

export type DataSourceMapSchema = typeof DataSourceMapSchema.infer

export const GetDataQualityRulesetEvaluationRunResponseSchema = type({
  'RunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique run identifier associated with this run.'),
  ),
  'DataSource?': type(DataSourceSchema).and(
    type('unknown').describe(
      'The data source (an Glue table) associated with this evaluation run.',
    ),
  ),
  'Role?': type(RoleStringSchema).and(
    type('unknown').describe('An IAM role supplied to encrypt the results of the run.'),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
    ),
  ),
  'AdditionalRunOptions?': type(DataQualityEvaluationRunAdditionalRunOptionsSchema).and(
    type('unknown').describe('Additional run options you can specify for an evaluation run.'),
  ),
  'Status?': type(TaskStatusTypeSchema).and(type('unknown').describe('The status for this run.')),
  'ErrorString?': type(GenericStringSchema).and(
    type('unknown').describe('The error strings that are associated with the run.'),
  ),
  'StartedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when this run started.'),
  ),
  'LastModifiedOn?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp. The last point in time when this data quality rule recommendation run was modified.',
    ),
  ),
  'CompletedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when this run was completed.'),
  ),
  'ExecutionTime?': type(ExecutionTimeSchema).and(
    type('unknown').describe('The amount of time (in seconds) that the run consumed resources.'),
  ),
  'RulesetNames?': type(RulesetNamesSchema).and(
    type('unknown').describe('A list of ruleset names for the run.'),
  ),
  'ResultIds?': type(DataQualityResultIdListSchema).and(
    type('unknown').describe('A list of result IDs for the data quality results for the run.'),
  ),
  'AdditionalDataSources?': type(DataSourceMapSchema).and(
    type('unknown').describe(
      'A map of reference strings to additional data sources you can specify for an evaluation run.',
    ),
  ),
})

export type GetDataQualityRulesetEvaluationRunResponseSchema =
  typeof GetDataQualityRulesetEvaluationRunResponseSchema.infer

export const GetDataQualityRulesetEvaluationRunRequestSchema = type({
  RunId: type(HashStringSchema).and(
    type('unknown').describe('The unique run identifier associated with this run.'),
  ),
})

export type GetDataQualityRulesetEvaluationRunRequestSchema =
  typeof GetDataQualityRulesetEvaluationRunRequestSchema.infer

export const DatabaseSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the database. For Hive compatibility, this is folded to lowercase when it is stored.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the database.'),
  ),
  'LocationUri?': type(URISchema).and(
    type('unknown').describe('The location of the database (for example, an HDFS path).'),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe(
      'These key-value pairs define parameters and properties of the database.',
    ),
  ),
  'CreateTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the metadata database was created in the catalog.'),
  ),
  'CreateTableDefaultPermissions?': type(PrincipalPermissionsListSchema).and(
    type('unknown').describe(
      'Creates a set of default permissions on the table for principals. Used by Lake Formation. Not used in the normal course of Glue operations.',
    ),
  ),
  'TargetDatabase?': type(DatabaseIdentifierSchema).and(
    type('unknown').describe(
      'A <code>DatabaseIdentifier</code> structure that describes a target database for resource linking.',
    ),
  ),
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe('The ID of the Data Catalog in which the database resides.'),
  ),
  'FederatedDatabase?': type(FederatedDatabaseSchema).and(
    type('unknown').describe(
      'A <code>FederatedDatabase</code> structure that references an entity outside the Glue Data Catalog.',
    ),
  ),
}).describe(
  'The <code>Database</code> object represents a logical grouping of tables that might reside in a Hive metastore or an RDBMS.',
)

export type DatabaseSchema = typeof DatabaseSchema.infer

export const GetDatabaseResponseSchema = type({
  'Database?': type(DatabaseSchema).and(
    type('unknown').describe('The definition of the specified database in the Data Catalog.'),
  ),
})

export type GetDatabaseResponseSchema = typeof GetDatabaseResponseSchema.infer

export const GetDatabaseRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog in which the database resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the database to retrieve. For Hive compatibility, this should be all lowercase.',
    ),
  ),
})

export type GetDatabaseRequestSchema = typeof GetDatabaseRequestSchema.infer

export const DatabaseListSchema = type(DatabaseSchema).array()

export type DatabaseListSchema = typeof DatabaseListSchema.infer

export const GetDatabasesResponseSchema = type({
  DatabaseList: type(DatabaseListSchema).and(
    type('unknown').describe('A list of <code>Database</code> objects from the specified catalog.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
    ),
  ),
})

export type GetDatabasesResponseSchema = typeof GetDatabasesResponseSchema.infer

export const CatalogGetterPageSizeSchema = type('number.integer >= 1 & number.integer <= 100')

export type CatalogGetterPageSizeSchema = typeof CatalogGetterPageSizeSchema.infer

export const ResourceShareTypeSchema = type("'FOREIGN' | 'ALL' | 'FEDERATED'")

export type ResourceShareTypeSchema = typeof ResourceShareTypeSchema.infer

export const GetDatabasesRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog from which to retrieve <code>Databases</code>. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
  'MaxResults?': type(CatalogGetterPageSizeSchema).and(
    type('unknown').describe('The maximum number of databases to return in one response.'),
  ),
  'ResourceShareType?': type(ResourceShareTypeSchema).and(
    type('unknown').describe(
      '<p>Allows you to specify that you want to list the databases shared with your account. The allowable values are <code>FEDERATED</code>, <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FEDERATED</code>, will list the federated databases (referencing an external entity) shared with your account.</p> </li> <li> <p>If set to <code>FOREIGN</code>, will list the databases shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will list the databases shared with your account, as well as the databases in yor local account. </p> </li> </ul>',
    ),
  ),
})

export type GetDatabasesRequestSchema = typeof GetDatabasesRequestSchema.infer

export const GetDataflowGraphResponseSchema = type({
  'DagNodes?': type(DagNodesSchema).and(
    type('unknown').describe('A list of the nodes in the resulting DAG.'),
  ),
  'DagEdges?': type(DagEdgesSchema).and(
    type('unknown').describe('A list of the edges in the resulting DAG.'),
  ),
})

export type GetDataflowGraphResponseSchema = typeof GetDataflowGraphResponseSchema.infer

export const GetDataflowGraphRequestSchema = type({
  'PythonScript?': type(PythonScriptSchema).and(
    type('unknown').describe('The Python script to transform.'),
  ),
})

export type GetDataflowGraphRequestSchema = typeof GetDataflowGraphRequestSchema.infer

export const GetDevEndpointResponseSchema = type({
  'DevEndpoint?': type(DevEndpointSchema).and(
    type('unknown').describe('A <code>DevEndpoint</code> definition.'),
  ),
})

export type GetDevEndpointResponseSchema = typeof GetDevEndpointResponseSchema.infer

export const GetDevEndpointRequestSchema = type({
  EndpointName: type(GenericStringSchema).and(
    type('unknown').describe('Name of the <code>DevEndpoint</code> to retrieve information for.'),
  ),
})

export type GetDevEndpointRequestSchema = typeof GetDevEndpointRequestSchema.infer

export const GetDevEndpointsResponseSchema = type({
  'DevEndpoints?': type(DevEndpointListSchema).and(
    type('unknown').describe('A list of <code>DevEndpoint</code> definitions.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A continuation token, if not all <code>DevEndpoint</code> definitions have yet been returned.',
    ),
  ),
})

export type GetDevEndpointsResponseSchema = typeof GetDevEndpointsResponseSchema.infer

export const GetDevEndpointsRequestSchema = type({
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of information to return.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
})

export type GetDevEndpointsRequestSchema = typeof GetDevEndpointsRequestSchema.infer

export const GetJobResponseSchema = type({
  'Job?': type(JobSchema).and(type('unknown').describe('The requested job definition.')),
})

export type GetJobResponseSchema = typeof GetJobResponseSchema.infer

export const GetJobRequestSchema = type({
  JobName: type(NameStringSchema).and(
    type('unknown').describe('The name of the job definition to retrieve.'),
  ),
})

export type GetJobRequestSchema = typeof GetJobRequestSchema.infer

export const JobNameSchema = type('string')

export type JobNameSchema = typeof JobNameSchema.infer

export const RunIdSchema = type('string')

export type RunIdSchema = typeof RunIdSchema.infer

export const JsonValueSchema = type('string')

export type JsonValueSchema = typeof JsonValueSchema.infer

export const JobBookmarkEntrySchema = type({
  'JobName?': type(JobNameSchema).and(type('unknown').describe('The name of the job in question.')),
  'Version?': type(IntegerValueSchema).and(type('unknown').describe('The version of the job.')),
  'Run?': type(IntegerValueSchema).and(type('unknown').describe('The run ID number.')),
  'Attempt?': type(IntegerValueSchema).and(type('unknown').describe('The attempt ID number.')),
  'PreviousRunId?': type(RunIdSchema).and(
    type('unknown').describe('The unique run identifier associated with the previous job run.'),
  ),
  'RunId?': type(RunIdSchema).and(type('unknown').describe('The run ID number.')),
  'JobBookmark?': type(JsonValueSchema).and(type('unknown').describe('The bookmark itself.')),
}).describe('Defines a point that a job can resume processing.')

export type JobBookmarkEntrySchema = typeof JobBookmarkEntrySchema.infer

export const GetJobBookmarkResponseSchema = type({
  'JobBookmarkEntry?': type(JobBookmarkEntrySchema).and(
    type('unknown').describe('A structure that defines a point that a job can resume processing.'),
  ),
})

export type GetJobBookmarkResponseSchema = typeof GetJobBookmarkResponseSchema.infer

export const GetJobBookmarkRequestSchema = type({
  JobName: type(JobNameSchema).and(type('unknown').describe('The name of the job in question.')),
  'RunId?': type(RunIdSchema).and(
    type('unknown').describe('The unique run identifier associated with this job run.'),
  ),
})

export type GetJobBookmarkRequestSchema = typeof GetJobBookmarkRequestSchema.infer

export const GetJobRunResponseSchema = type({
  'JobRun?': type(JobRunSchema).and(type('unknown').describe('The requested job-run metadata.')),
})

export type GetJobRunResponseSchema = typeof GetJobRunResponseSchema.infer

export const GetJobRunRequestSchema = type({
  JobName: type(NameStringSchema).and(
    type('unknown').describe('Name of the job definition being run.'),
  ),
  RunId: type(IdStringSchema).and(type('unknown').describe('The ID of the job run.')),
  'PredecessorsIncluded?': type(BooleanValueSchema).and(
    type('unknown').describe('True if a list of predecessor runs should be returned.'),
  ),
})

export type GetJobRunRequestSchema = typeof GetJobRunRequestSchema.infer

export const GetJobRunsResponseSchema = type({
  'JobRuns?': type(JobRunListSchema).and(
    type('unknown').describe('A list of job-run metadata objects.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A continuation token, if not all requested job runs have been returned.',
    ),
  ),
})

export type GetJobRunsResponseSchema = typeof GetJobRunsResponseSchema.infer

export const GetJobRunsRequestSchema = type({
  JobName: type(NameStringSchema).and(
    type('unknown').describe('The name of the job definition for which to retrieve all job runs.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of the response.'),
  ),
})

export type GetJobRunsRequestSchema = typeof GetJobRunsRequestSchema.infer

export const GetJobsResponseSchema = type({
  'Jobs?': type(JobListSchema).and(type('unknown').describe('A list of job definitions.')),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A continuation token, if not all job definitions have yet been returned.',
    ),
  ),
})

export type GetJobsResponseSchema = typeof GetJobsResponseSchema.infer

export const GetJobsRequestSchema = type({
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of the response.'),
  ),
})

export type GetJobsRequestSchema = typeof GetJobsRequestSchema.infer

export const TaskTypeSchema = type(
  "'EVALUATION' | 'LABELING_SET_GENERATION' | 'IMPORT_LABELS' | 'EXPORT_LABELS' | 'FIND_MATCHES'",
)

export type TaskTypeSchema = typeof TaskTypeSchema.infer

export const ReplaceBooleanSchema = type('boolean')

export type ReplaceBooleanSchema = typeof ReplaceBooleanSchema.infer

export const ImportLabelsTaskRunPropertiesSchema = type({
  'InputS3Path?': type(UriStringSchema).and(
    type('unknown').describe(
      'The Amazon Simple Storage Service (Amazon S3) path from where you will import the labels.',
    ),
  ),
  'Replace?': type(ReplaceBooleanSchema).and(
    type('unknown').describe('Indicates whether to overwrite your existing labels.'),
  ),
}).describe('Specifies configuration properties for an importing labels task run.')

export type ImportLabelsTaskRunPropertiesSchema = typeof ImportLabelsTaskRunPropertiesSchema.infer

export const ExportLabelsTaskRunPropertiesSchema = type({
  'OutputS3Path?': type(UriStringSchema).and(
    type('unknown').describe(
      'The Amazon Simple Storage Service (Amazon S3) path where you will export the labels.',
    ),
  ),
}).describe('Specifies configuration properties for an exporting labels task run.')

export type ExportLabelsTaskRunPropertiesSchema = typeof ExportLabelsTaskRunPropertiesSchema.infer

export const LabelingSetGenerationTaskRunPropertiesSchema = type({
  'OutputS3Path?': type(UriStringSchema).and(
    type('unknown').describe(
      'The Amazon Simple Storage Service (Amazon S3) path where you will generate the labeling set.',
    ),
  ),
}).describe('Specifies configuration properties for a labeling set generation task run.')

export type LabelingSetGenerationTaskRunPropertiesSchema =
  typeof LabelingSetGenerationTaskRunPropertiesSchema.infer

export const FindMatchesTaskRunPropertiesSchema = type({
  'JobId?': type(HashStringSchema).and(
    type('unknown').describe('The job ID for the Find Matches task run.'),
  ),
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe('The name assigned to the job for the Find Matches task run.'),
  ),
  'JobRunId?': type(HashStringSchema).and(
    type('unknown').describe('The job run ID for the Find Matches task run.'),
  ),
}).describe('Specifies configuration properties for a Find Matches task run.')

export type FindMatchesTaskRunPropertiesSchema = typeof FindMatchesTaskRunPropertiesSchema.infer

export const TaskRunPropertiesSchema = type({
  'TaskType?': type(TaskTypeSchema).and(type('unknown').describe('The type of task run.')),
  'ImportLabelsTaskRunProperties?': type(ImportLabelsTaskRunPropertiesSchema).and(
    type('unknown').describe('The configuration properties for an importing labels task run.'),
  ),
  'ExportLabelsTaskRunProperties?': type(ExportLabelsTaskRunPropertiesSchema).and(
    type('unknown').describe('The configuration properties for an exporting labels task run.'),
  ),
  'LabelingSetGenerationTaskRunProperties?': type(LabelingSetGenerationTaskRunPropertiesSchema).and(
    type('unknown').describe(
      'The configuration properties for a labeling set generation task run.',
    ),
  ),
  'FindMatchesTaskRunProperties?': type(FindMatchesTaskRunPropertiesSchema).and(
    type('unknown').describe('The configuration properties for a find matches task run.'),
  ),
}).describe('The configuration properties for the task run.')

export type TaskRunPropertiesSchema = typeof TaskRunPropertiesSchema.infer

export const GetMLTaskRunResponseSchema = type({
  'TransformId?': type(HashStringSchema).and(
    type('unknown').describe('The unique identifier of the task run.'),
  ),
  'TaskRunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique run identifier associated with this run.'),
  ),
  'Status?': type(TaskStatusTypeSchema).and(
    type('unknown').describe('The status for this task run.'),
  ),
  'LogGroupName?': type(GenericStringSchema).and(
    type('unknown').describe('The names of the log groups that are associated with the task run.'),
  ),
  'Properties?': type(TaskRunPropertiesSchema).and(
    type('unknown').describe('The list of properties that are associated with the task run.'),
  ),
  'ErrorString?': type(GenericStringSchema).and(
    type('unknown').describe('The error strings that are associated with the task run.'),
  ),
  'StartedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when this task run started.'),
  ),
  'LastModifiedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when this task run was last modified.'),
  ),
  'CompletedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when this task run was completed.'),
  ),
  'ExecutionTime?': type(ExecutionTimeSchema).and(
    type('unknown').describe(
      'The amount of time (in seconds) that the task run consumed resources.',
    ),
  ),
})

export type GetMLTaskRunResponseSchema = typeof GetMLTaskRunResponseSchema.infer

export const GetMLTaskRunRequestSchema = type({
  TransformId: type(HashStringSchema).and(
    type('unknown').describe('The unique identifier of the machine learning transform.'),
  ),
  TaskRunId: type(HashStringSchema).and(
    type('unknown').describe('The unique identifier of the task run.'),
  ),
})

export type GetMLTaskRunRequestSchema = typeof GetMLTaskRunRequestSchema.infer

export const TaskRunSchema = type({
  'TransformId?': type(HashStringSchema).and(
    type('unknown').describe('The unique identifier for the transform.'),
  ),
  'TaskRunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique identifier for this task run.'),
  ),
  'Status?': type(TaskStatusTypeSchema).and(
    type('unknown').describe('The current status of the requested task run.'),
  ),
  'LogGroupName?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The names of the log group for secure logging, associated with this task run.',
    ),
  ),
  'Properties?': type(TaskRunPropertiesSchema).and(
    type('unknown').describe('Specifies configuration properties associated with this task run.'),
  ),
  'ErrorString?': type(GenericStringSchema).and(
    type('unknown').describe('The list of error strings associated with this task run.'),
  ),
  'StartedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that this task run started.'),
  ),
  'LastModifiedOn?': type(TimestampSchema).and(
    type('unknown').describe('The last point in time that the requested task run was updated.'),
  ),
  'CompletedOn?': type(TimestampSchema).and(
    type('unknown').describe('The last point in time that the requested task run was completed.'),
  ),
  'ExecutionTime?': type(ExecutionTimeSchema).and(
    type('unknown').describe(
      'The amount of time (in seconds) that the task run consumed resources.',
    ),
  ),
}).describe('The sampling parameters that are associated with the machine learning transform.')

export type TaskRunSchema = typeof TaskRunSchema.infer

export const TaskRunListSchema = type(TaskRunSchema).array()

export type TaskRunListSchema = typeof TaskRunListSchema.infer

export const PaginationTokenSchema = type('string')

export type PaginationTokenSchema = typeof PaginationTokenSchema.infer

export const GetMLTaskRunsResponseSchema = type({
  'TaskRuns?': type(TaskRunListSchema).and(
    type('unknown').describe('A list of task runs that are associated with the transform.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A pagination token, if more results are available.'),
  ),
})

export type GetMLTaskRunsResponseSchema = typeof GetMLTaskRunsResponseSchema.infer

export const TaskRunFilterCriteriaSchema = type({
  'TaskRunType?': type(TaskTypeSchema).and(type('unknown').describe('The type of task run.')),
  'Status?': type(TaskStatusTypeSchema).and(
    type('unknown').describe('The current status of the task run.'),
  ),
  'StartedBefore?': type(TimestampSchema).and(
    type('unknown').describe('Filter on task runs started before this date.'),
  ),
  'StartedAfter?': type(TimestampSchema).and(
    type('unknown').describe('Filter on task runs started after this date.'),
  ),
}).describe(
  'The criteria that are used to filter the task runs for the machine learning transform.',
)

export type TaskRunFilterCriteriaSchema = typeof TaskRunFilterCriteriaSchema.infer

export const TaskRunSortColumnTypeSchema = type("'TASK_RUN_TYPE' | 'STATUS' | 'STARTED'")

export type TaskRunSortColumnTypeSchema = typeof TaskRunSortColumnTypeSchema.infer

export const SortDirectionTypeSchema = type("'DESCENDING' | 'ASCENDING'")

export type SortDirectionTypeSchema = typeof SortDirectionTypeSchema.infer

export const TaskRunSortCriteriaSchema = type({
  Column: type(TaskRunSortColumnTypeSchema).and(
    type('unknown').describe(
      'The column to be used to sort the list of task runs for the machine learning transform.',
    ),
  ),
  SortDirection: type(SortDirectionTypeSchema).and(
    type('unknown').describe(
      'The sort direction to be used to sort the list of task runs for the machine learning transform.',
    ),
  ),
}).describe(
  'The sorting criteria that are used to sort the list of task runs for the machine learning transform.',
)

export type TaskRunSortCriteriaSchema = typeof TaskRunSortCriteriaSchema.infer

export const GetMLTaskRunsRequestSchema = type({
  TransformId: type(HashStringSchema).and(
    type('unknown').describe('The unique identifier of the machine learning transform.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A token for pagination of the results. The default is empty.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return. '),
  ),
  'Filter?': type(TaskRunFilterCriteriaSchema).and(
    type('unknown').describe(
      'The filter criteria, in the <code>TaskRunFilterCriteria</code> structure, for the task run.',
    ),
  ),
  'Sort?': type(TaskRunSortCriteriaSchema).and(
    type('unknown').describe(
      'The sorting criteria, in the <code>TaskRunSortCriteria</code> structure, for the task run.',
    ),
  ),
})

export type GetMLTaskRunsRequestSchema = typeof GetMLTaskRunsRequestSchema.infer

export const TransformStatusTypeSchema = type("'NOT_READY' | 'READY' | 'DELETING'")

export type TransformStatusTypeSchema = typeof TransformStatusTypeSchema.infer

export const RecordsCountSchema = type('number.integer')

export type RecordsCountSchema = typeof RecordsCountSchema.infer

export const ConfusionMatrixSchema = type({
  'NumTruePositives?': type(RecordsCountSchema).and(
    type('unknown').describe(
      'The number of matches in the data that the transform correctly found, in the confusion matrix for your transform.',
    ),
  ),
  'NumFalsePositives?': type(RecordsCountSchema).and(
    type('unknown').describe(
      'The number of nonmatches in the data that the transform incorrectly classified as a match, in the confusion matrix for your transform.',
    ),
  ),
  'NumTrueNegatives?': type(RecordsCountSchema).and(
    type('unknown').describe(
      'The number of nonmatches in the data that the transform correctly rejected, in the confusion matrix for your transform.',
    ),
  ),
  'NumFalseNegatives?': type(RecordsCountSchema).and(
    type('unknown').describe(
      "The number of matches in the data that the transform didn't find, in the confusion matrix for your transform.",
    ),
  ),
}).describe(
  '<p>The confusion matrix shows you what your transform is predicting accurately and what types of errors it is making.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Confusion_matrix">Confusion matrix</a> in Wikipedia.</p>',
)

export type ConfusionMatrixSchema = typeof ConfusionMatrixSchema.infer

export const ColumnImportanceSchema = type({
  'ColumnName?': type(NameStringSchema).and(type('unknown').describe('The name of a column.')),
  'Importance?': type(GenericBoundedDoubleSchema).and(
    type('unknown').describe('The column importance score for the column, as a decimal.'),
  ),
}).describe(
  '<p>A structure containing the column name and column importance score for a column. </p> <p>Column importance helps you understand how columns contribute to your model, by identifying which columns in your records are more important than others.</p>',
)

export type ColumnImportanceSchema = typeof ColumnImportanceSchema.infer

export const ColumnImportanceListSchema = type(type(ColumnImportanceSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ColumnImportanceListSchema = typeof ColumnImportanceListSchema.infer

export const FindMatchesMetricsSchema = type({
  'AreaUnderPRCurve?': type(GenericBoundedDoubleSchema).and(
    type('unknown').describe(
      '<p>The area under the precision/recall curve (AUPRC) is a single number measuring the overall quality of the transform, that is independent of the choice made for precision vs. recall. Higher values indicate that you have a more attractive precision vs. recall tradeoff.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Precision_and_recall">Precision and recall</a> in Wikipedia.</p>',
    ),
  ),
  'Precision?': type(GenericBoundedDoubleSchema).and(
    type('unknown').describe(
      '<p>The precision metric indicates when often your transform is correct when it predicts a match. Specifically, it measures how well the transform finds true positives from the total true positives possible.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Precision_and_recall">Precision and recall</a> in Wikipedia.</p>',
    ),
  ),
  'Recall?': type(GenericBoundedDoubleSchema).and(
    type('unknown').describe(
      '<p>The recall metric indicates that for an actual match, how often your transform predicts the match. Specifically, it measures how well the transform finds true positives from the total records in the source data.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Precision_and_recall">Precision and recall</a> in Wikipedia.</p>',
    ),
  ),
  'F1?': type(GenericBoundedDoubleSchema).and(
    type('unknown').describe(
      '<p>The maximum F1 metric indicates the transform\'s accuracy between 0 and 1, where 1 is the best accuracy.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/F1_score">F1 score</a> in Wikipedia.</p>',
    ),
  ),
  'ConfusionMatrix?': type(ConfusionMatrixSchema).and(
    type('unknown').describe(
      '<p>The confusion matrix shows you what your transform is predicting accurately and what types of errors it is making.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Confusion_matrix">Confusion matrix</a> in Wikipedia.</p>',
    ),
  ),
  'ColumnImportances?': type(ColumnImportanceListSchema).and(
    type('unknown').describe(
      'A list of <code>ColumnImportance</code> structures containing column importance metrics, sorted in order of descending importance.',
    ),
  ),
}).describe(
  'The evaluation metrics for the find matches algorithm. The quality of your machine learning transform is measured by getting your transform to predict some matches and comparing the results to known matches from the same dataset. The quality metrics are based on a subset of your data, so they are not precise.',
)

export type FindMatchesMetricsSchema = typeof FindMatchesMetricsSchema.infer

export const EvaluationMetricsSchema = type({
  TransformType: type(TransformTypeSchema).and(
    type('unknown').describe('The type of machine learning transform.'),
  ),
  'FindMatchesMetrics?': type(FindMatchesMetricsSchema).and(
    type('unknown').describe('The evaluation metrics for the find matches algorithm.'),
  ),
}).describe(
  'Evaluation metrics provide an estimate of the quality of your machine learning transform.',
)

export type EvaluationMetricsSchema = typeof EvaluationMetricsSchema.infer

export const LabelCountSchema = type('number.integer')

export type LabelCountSchema = typeof LabelCountSchema.infer

export const SchemaColumnSchema = type({
  'Name?': type(ColumnNameStringSchema).and(type('unknown').describe('The name of the column.')),
  'DataType?': type(ColumnTypeStringSchema).and(
    type('unknown').describe('The type of data in the column.'),
  ),
}).describe(
  'A key-value pair representing a column and data type that this transform can run against. The <code>Schema</code> parameter of the <code>MLTransform</code> may contain up to 100 of these structures.',
)

export type SchemaColumnSchema = typeof SchemaColumnSchema.infer

export const TransformSchemaSchema = type(type(SchemaColumnSchema).array()).and(
  type('unknown[] <= 100'),
)

export type TransformSchemaSchema = typeof TransformSchemaSchema.infer

export const GetMLTransformResponseSchema = type({
  'TransformId?': type(HashStringSchema).and(
    type('unknown').describe(
      'The unique identifier of the transform, generated at the time that the transform was created.',
    ),
  ),
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The unique name given to the transform when it was created.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the transform.'),
  ),
  'Status?': type(TransformStatusTypeSchema).and(
    type('unknown').describe(
      'The last known status of the transform (to indicate whether it can be used or not). One of "NOT_READY", "READY", or "DELETING".',
    ),
  ),
  'CreatedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the transform was created.'),
  ),
  'LastModifiedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the transform was last modified.'),
  ),
  'InputRecordTables?': type(GlueTablesSchema).and(
    type('unknown').describe('A list of Glue table definitions used by the transform.'),
  ),
  'Parameters?': type(TransformParametersSchema).and(
    type('unknown').describe(
      'The configuration parameters that are specific to the algorithm used.',
    ),
  ),
  'EvaluationMetrics?': type(EvaluationMetricsSchema).and(
    type('unknown').describe('The latest evaluation metrics.'),
  ),
  'LabelCount?': type(LabelCountSchema).and(
    type('unknown').describe('The number of labels available for this transform.'),
  ),
  'Schema?': type(TransformSchemaSchema).and(
    type('unknown').describe(
      'The <code>Map&lt;Column, Type&gt;</code> object that represents the schema that this transform accepts. Has an upper bound of 100 columns.',
    ),
  ),
  'Role?': type(RoleStringSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of the IAM role with the required permissions.',
    ),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
    ),
  ),
  'MaxCapacity?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
    ),
  ),
  'WorkerType?': type(WorkerTypeSchema).and(
    type('unknown').describe(
      '<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul>',
    ),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of workers of a defined <code>workerType</code> that are allocated when this task runs.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The timeout for a task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
    ),
  ),
  'MaxRetries?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of times to retry a task for this transform after a task run fails.',
    ),
  ),
  'TransformEncryption?': type(TransformEncryptionSchema).and(
    type('unknown').describe(
      'The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.',
    ),
  ),
})

export type GetMLTransformResponseSchema = typeof GetMLTransformResponseSchema.infer

export const GetMLTransformRequestSchema = type({
  TransformId: type(HashStringSchema).and(
    type('unknown').describe(
      'The unique identifier of the transform, generated at the time that the transform was created.',
    ),
  ),
})

export type GetMLTransformRequestSchema = typeof GetMLTransformRequestSchema.infer

export const MLTransformSchema = type({
  'TransformId?': type(HashStringSchema).and(
    type('unknown').describe(
      'The unique transform ID that is generated for the machine learning transform. The ID is guaranteed to be unique and does not change.',
    ),
  ),
  'Name?': type(NameStringSchema).and(
    type('unknown').describe(
      'A user-defined name for the machine learning transform. Names are not guaranteed unique and can be changed at any time.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe(
      'A user-defined, long-form description text for the machine learning transform. Descriptions are not guaranteed to be unique and can be changed at any time.',
    ),
  ),
  'Status?': type(TransformStatusTypeSchema).and(
    type('unknown').describe('The current status of the machine learning transform.'),
  ),
  'CreatedOn?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp. The time and date that this machine learning transform was created.',
    ),
  ),
  'LastModifiedOn?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp. The last point in time when this machine learning transform was modified.',
    ),
  ),
  'InputRecordTables?': type(GlueTablesSchema).and(
    type('unknown').describe('A list of Glue table definitions used by the transform.'),
  ),
  'Parameters?': type(TransformParametersSchema).and(
    type('unknown').describe(
      'A <code>TransformParameters</code> object. You can use parameters to tune (customize) the behavior of the machine learning transform by specifying what data it learns from and your preference on various tradeoffs (such as precious vs. recall, or accuracy vs. cost).',
    ),
  ),
  'EvaluationMetrics?': type(EvaluationMetricsSchema).and(
    type('unknown').describe(
      'An <code>EvaluationMetrics</code> object. Evaluation metrics provide an estimate of the quality of your machine learning transform.',
    ),
  ),
  'LabelCount?': type(LabelCountSchema).and(
    type('unknown').describe(
      'A count identifier for the labeling files generated by Glue for this transform. As you create a better transform, you can iteratively download, label, and upload the labeling file.',
    ),
  ),
  'Schema?': type(TransformSchemaSchema).and(
    type('unknown').describe(
      'A map of key-value pairs representing the columns and data types that this transform can run against. Has an upper bound of 100 columns.',
    ),
  ),
  'Role?': type(RoleStringSchema).and(
    type('unknown').describe(
      '<p>The name or Amazon Resource Name (ARN) of the IAM role with the required permissions. The required permissions include both Glue service role permissions to Glue resources, and Amazon S3 permissions required by the transform. </p> <ul> <li> <p>This role needs Glue service role permissions to allow access to resources in Glue. See <a href="https://docs.aws.amazon.com/glue/latest/dg/attach-policy-iam-user.html">Attach a Policy to IAM Users That Access Glue</a>.</p> </li> <li> <p>This role needs permission to your Amazon Simple Storage Service (Amazon S3) sources, targets, temporary directory, scripts, and any libraries used by the task run for this transform.</p> </li> </ul>',
    ),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
    ),
  ),
  'MaxCapacity?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="http://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
    ),
  ),
  'WorkerType?': type(WorkerTypeSchema).and(
    type('unknown').describe(
      '<p>The type of predefined worker that is allocated when a task of this transform runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul>',
    ),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      '<p>The number of workers of a defined <code>workerType</code> that are allocated when a task of the transform runs.</p> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p>',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe('The timeout in minutes of the machine learning transform.'),
  ),
  'MaxRetries?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of times to retry after an <code>MLTaskRun</code> of the machine learning transform fails.',
    ),
  ),
  'TransformEncryption?': type(TransformEncryptionSchema).and(
    type('unknown').describe(
      'The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.',
    ),
  ),
}).describe('A structure for a machine learning transform.')

export type MLTransformSchema = typeof MLTransformSchema.infer

export const TransformListSchema = type(MLTransformSchema).array()

export type TransformListSchema = typeof TransformListSchema.infer

export const GetMLTransformsResponseSchema = type({
  Transforms: type(TransformListSchema).and(
    type('unknown').describe('A list of machine learning transforms.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A pagination token, if more results are available.'),
  ),
})

export type GetMLTransformsResponseSchema = typeof GetMLTransformsResponseSchema.infer

export const TransformFilterCriteriaSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe(
      'A unique transform name that is used to filter the machine learning transforms.',
    ),
  ),
  'TransformType?': type(TransformTypeSchema).and(
    type('unknown').describe(
      'The type of machine learning transform that is used to filter the machine learning transforms.',
    ),
  ),
  'Status?': type(TransformStatusTypeSchema).and(
    type('unknown').describe(
      'Filters the list of machine learning transforms by the last known status of the transforms (to indicate whether a transform can be used or not). One of "NOT_READY", "READY", or "DELETING".',
    ),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
    ),
  ),
  'CreatedBefore?': type(TimestampSchema).and(
    type('unknown').describe('The time and date before which the transforms were created.'),
  ),
  'CreatedAfter?': type(TimestampSchema).and(
    type('unknown').describe('The time and date after which the transforms were created.'),
  ),
  'LastModifiedBefore?': type(TimestampSchema).and(
    type('unknown').describe('Filter on transforms last modified before this date.'),
  ),
  'LastModifiedAfter?': type(TimestampSchema).and(
    type('unknown').describe('Filter on transforms last modified after this date.'),
  ),
  'Schema?': type(TransformSchemaSchema).and(
    type('unknown').describe(
      'Filters on datasets with a specific schema. The <code>Map&lt;Column, Type&gt;</code> object is an array of key-value pairs representing the schema this transform accepts, where <code>Column</code> is the name of a column, and <code>Type</code> is the type of the data such as an integer or string. Has an upper bound of 100 columns.',
    ),
  ),
}).describe('The criteria used to filter the machine learning transforms.')

export type TransformFilterCriteriaSchema = typeof TransformFilterCriteriaSchema.infer

export const TransformSortColumnTypeSchema = type(
  "'NAME' | 'TRANSFORM_TYPE' | 'STATUS' | 'CREATED' | 'LAST_MODIFIED'",
)

export type TransformSortColumnTypeSchema = typeof TransformSortColumnTypeSchema.infer

export const TransformSortCriteriaSchema = type({
  Column: type(TransformSortColumnTypeSchema).and(
    type('unknown').describe(
      'The column to be used in the sorting criteria that are associated with the machine learning transform.',
    ),
  ),
  SortDirection: type(SortDirectionTypeSchema).and(
    type('unknown').describe(
      'The sort direction to be used in the sorting criteria that are associated with the machine learning transform.',
    ),
  ),
}).describe('The sorting criteria that are associated with the machine learning transform.')

export type TransformSortCriteriaSchema = typeof TransformSortCriteriaSchema.infer

export const GetMLTransformsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A paginated token to offset the results.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'Filter?': type(TransformFilterCriteriaSchema).and(
    type('unknown').describe('The filter transformation criteria.'),
  ),
  'Sort?': type(TransformSortCriteriaSchema).and(type('unknown').describe('The sorting criteria.')),
})

export type GetMLTransformsRequestSchema = typeof GetMLTransformsRequestSchema.infer

export const TableNameSchema = type('string')

export type TableNameSchema = typeof TableNameSchema.infer

export const SchemaPathStringSchema = type('string')

export type SchemaPathStringSchema = typeof SchemaPathStringSchema.infer

export const FieldTypeSchema = type('string')

export type FieldTypeSchema = typeof FieldTypeSchema.infer

export const MappingEntrySchema = type({
  'SourceTable?': type(TableNameSchema).and(
    type('unknown').describe('The name of the source table.'),
  ),
  'SourcePath?': type(SchemaPathStringSchema).and(type('unknown').describe('The source path.')),
  'SourceType?': type(FieldTypeSchema).and(type('unknown').describe('The source type.')),
  'TargetTable?': type(TableNameSchema).and(type('unknown').describe('The target table.')),
  'TargetPath?': type(SchemaPathStringSchema).and(type('unknown').describe('The target path.')),
  'TargetType?': type(FieldTypeSchema).and(type('unknown').describe('The target type.')),
}).describe('Defines a mapping.')

export type MappingEntrySchema = typeof MappingEntrySchema.infer

export const MappingListSchema = type(MappingEntrySchema).array()

export type MappingListSchema = typeof MappingListSchema.infer

export const GetMappingResponseSchema = type({
  Mapping: type(MappingListSchema).and(
    type('unknown').describe('A list of mappings to the specified targets.'),
  ),
})

export type GetMappingResponseSchema = typeof GetMappingResponseSchema.infer

export const CatalogEntrySchema = type({
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The database in which the table metadata resides.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe('The name of the table in question.'),
  ),
}).describe('Specifies a table definition in the Glue Data Catalog.')

export type CatalogEntrySchema = typeof CatalogEntrySchema.infer

export const CatalogEntriesSchema = type(CatalogEntrySchema).array()

export type CatalogEntriesSchema = typeof CatalogEntriesSchema.infer

export const LocationSchema = type({
  'Jdbc?': type(CodeGenNodeArgsSchema).and(type('unknown').describe('A JDBC location.')),
  'S3?': type(CodeGenNodeArgsSchema).and(
    type('unknown').describe('An Amazon Simple Storage Service (Amazon S3) location.'),
  ),
  'DynamoDB?': type(CodeGenNodeArgsSchema).and(
    type('unknown').describe('An Amazon DynamoDB table location.'),
  ),
}).describe('The location of resources.')

export type LocationSchema = typeof LocationSchema.infer

export const GetMappingRequestSchema = type({
  Source: type(CatalogEntrySchema).and(type('unknown').describe('Specifies the source table.')),
  'Sinks?': type(CatalogEntriesSchema).and(type('unknown').describe('A list of target tables.')),
  'Location?': type(LocationSchema).and(type('unknown').describe('Parameters for the mapping.')),
})

export type GetMappingRequestSchema = typeof GetMappingRequestSchema.infer

export const GetPartitionResponseSchema = type({
  'Partition?': type(PartitionSchema).and(
    type('unknown').describe(
      'The requested information, in the form of a <code>Partition</code> object.',
    ),
  ),
})

export type GetPartitionResponseSchema = typeof GetPartitionResponseSchema.infer

export const GetPartitionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database where the partition resides.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe("The name of the partition's table."),
  ),
  PartitionValues: type(ValueStringListSchema).and(
    type('unknown').describe('The values that define the partition.'),
  ),
})

export type GetPartitionRequestSchema = typeof GetPartitionRequestSchema.infer

export const KeySchemaElementSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of a partition key.')),
  Type: type(ColumnTypeStringSchema).and(type('unknown').describe('The type of a partition key.')),
}).describe('A partition key pair consisting of a name and a type.')

export type KeySchemaElementSchema = typeof KeySchemaElementSchema.infer

export const KeySchemaElementListSchema = type(type(KeySchemaElementSchema).array()).and(
  type('unknown[] >= 1'),
)

export type KeySchemaElementListSchema = typeof KeySchemaElementListSchema.infer

export const PartitionIndexStatusSchema = type("'CREATING' | 'ACTIVE' | 'DELETING' | 'FAILED'")

export type PartitionIndexStatusSchema = typeof PartitionIndexStatusSchema.infer

export const BackfillErrorCodeSchema = type(
  "'ENCRYPTED_PARTITION_ERROR' | 'INTERNAL_ERROR' | 'INVALID_PARTITION_TYPE_DATA_ERROR' | 'MISSING_PARTITION_VALUE_ERROR' | 'UNSUPPORTED_PARTITION_CHARACTER_ERROR'",
)

export type BackfillErrorCodeSchema = typeof BackfillErrorCodeSchema.infer

export const BackfillErroredPartitionsListSchema = type(PartitionValueListSchema).array()

export type BackfillErroredPartitionsListSchema = typeof BackfillErroredPartitionsListSchema.infer

export const BackfillErrorSchema = type({
  'Code?': type(BackfillErrorCodeSchema).and(
    type('unknown').describe(
      'The error code for an error that occurred when registering partition indexes for an existing table.',
    ),
  ),
  'Partitions?': type(BackfillErroredPartitionsListSchema).and(
    type('unknown').describe('A list of a limited number of partitions in the response.'),
  ),
}).describe(
  "<p>A list of errors that can occur when registering partition indexes for an existing table.</p> <p>These errors give the details about why an index registration failed and provide a limited number of partitions in the response, so that you can fix the partitions at fault and try registering the index again. The most common set of errors that can occur are categorized as follows:</p> <ul> <li> <p>EncryptedPartitionError: The partitions are encrypted.</p> </li> <li> <p>InvalidPartitionTypeDataError: The partition value doesn't match the data type for that partition column.</p> </li> <li> <p>MissingPartitionValueError: The partitions are encrypted.</p> </li> <li> <p>UnsupportedPartitionCharacterError: Characters inside the partition value are not supported. For example: U+0000 , U+0001, U+0002.</p> </li> <li> <p>InternalError: Any error which does not belong to other error codes.</p> </li> </ul>",
)

export type BackfillErrorSchema = typeof BackfillErrorSchema.infer

export const BackfillErrorsSchema = type(BackfillErrorSchema).array()

export type BackfillErrorsSchema = typeof BackfillErrorsSchema.infer

export const PartitionIndexDescriptorSchema = type({
  IndexName: type(NameStringSchema).and(
    type('unknown').describe('The name of the partition index.'),
  ),
  Keys: type(KeySchemaElementListSchema).and(
    type('unknown').describe(
      'A list of one or more keys, as <code>KeySchemaElement</code> structures, for the partition index.',
    ),
  ),
  IndexStatus: type(PartitionIndexStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the partition index. </p> <p>The possible statuses are:</p> <ul> <li> <p>CREATING: The index is being created. When an index is in a CREATING state, the index or its table cannot be deleted.</p> </li> <li> <p>ACTIVE: The index creation succeeds.</p> </li> <li> <p>FAILED: The index creation fails. </p> </li> <li> <p>DELETING: The index is deleted from the list of indexes.</p> </li> </ul>',
    ),
  ),
  'BackfillErrors?': type(BackfillErrorsSchema).and(
    type('unknown').describe(
      'A list of errors that can occur when registering partition indexes for an existing table.',
    ),
  ),
}).describe('A descriptor for a partition index in a table.')

export type PartitionIndexDescriptorSchema = typeof PartitionIndexDescriptorSchema.infer

export const PartitionIndexDescriptorListSchema = type(PartitionIndexDescriptorSchema).array()

export type PartitionIndexDescriptorListSchema = typeof PartitionIndexDescriptorListSchema.infer

export const GetPartitionIndexesResponseSchema = type({
  'PartitionIndexDescriptorList?': type(PartitionIndexDescriptorListSchema).and(
    type('unknown').describe('A list of index descriptors.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, present if the current list segment is not the last.',
    ),
  ),
})

export type GetPartitionIndexesResponseSchema = typeof GetPartitionIndexesResponseSchema.infer

export const GetPartitionIndexesRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe('The catalog ID where the table resides.'),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'Specifies the name of a database from which you want to retrieve partition indexes.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe(
      'Specifies the name of a table for which you want to retrieve the partition indexes.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, included if this is a continuation call.'),
  ),
})

export type GetPartitionIndexesRequestSchema = typeof GetPartitionIndexesRequestSchema.infer

export const GetPartitionsResponseSchema = type({
  'Partitions?': type(PartitionListSchema).and(
    type('unknown').describe('A list of requested partitions.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if the returned list of partitions does not include the last one.',
    ),
  ),
})

export type GetPartitionsResponseSchema = typeof GetPartitionsResponseSchema.infer

export const PredicateStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PredicateStringSchema = typeof PredicateStringSchema.infer

export const TotalSegmentsIntegerSchema = type('number.integer >= 1 & number.integer <= 10')

export type TotalSegmentsIntegerSchema = typeof TotalSegmentsIntegerSchema.infer

export const SegmentSchema = type({
  SegmentNumber: type(NonNegativeIntegerSchema).and(
    type('unknown').describe(
      'The zero-based index number of the segment. For example, if the total number of segments is 4, <code>SegmentNumber</code> values range from 0 through 3.',
    ),
  ),
  TotalSegments: type(TotalSegmentsIntegerSchema).and(
    type('unknown').describe('The total number of segments.'),
  ),
}).describe(
  "Defines a non-overlapping region of a table's partitions, allowing multiple requests to be run in parallel.",
)

export type SegmentSchema = typeof SegmentSchema.infer

export const BooleanNullableSchema = type('boolean')

export type BooleanNullableSchema = typeof BooleanNullableSchema.infer

export const GetPartitionsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partitions in question reside. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database where the partitions reside.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe("The name of the partitions' table."),
  ),
  'Expression?': type(PredicateStringSchema).and(
    type('unknown').describe(
      "<p>An expression that filters the partitions to be returned.</p> <p>The expression uses SQL syntax similar to the SQL <code>WHERE</code> filter clause. The SQL statement parser <a href=\"http://jsqlparser.sourceforge.net/home.php\">JSQLParser</a> parses the expression. </p> <p> <i>Operators</i>: The following are the operators that you can use in the <code>Expression</code> API call:</p> <dl> <dt>=</dt> <dd> <p>Checks whether the values of the two operands are equal; if yes, then the condition becomes true.</p> <p>Example: Assume 'variable a' holds 10 and 'variable b' holds 20. </p> <p>(a = b) is not true.</p> </dd> <dt>&lt; &gt;</dt> <dd> <p>Checks whether the values of two operands are equal; if the values are not equal, then the condition becomes true.</p> <p>Example: (a &lt; &gt; b) is true.</p> </dd> <dt>&gt;</dt> <dd> <p>Checks whether the value of the left operand is greater than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt; b) is not true.</p> </dd> <dt>&lt;</dt> <dd> <p>Checks whether the value of the left operand is less than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt; b) is true.</p> </dd> <dt>&gt;=</dt> <dd> <p>Checks whether the value of the left operand is greater than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt;= b) is not true.</p> </dd> <dt>&lt;=</dt> <dd> <p>Checks whether the value of the left operand is less than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt;= b) is true.</p> </dd> <dt>AND, OR, IN, BETWEEN, LIKE, NOT, IS NULL</dt> <dd> <p>Logical operators.</p> </dd> </dl> <p> <i>Supported Partition Key Types</i>: The following are the supported partition keys.</p> <ul> <li> <p> <code>string</code> </p> </li> <li> <p> <code>date</code> </p> </li> <li> <p> <code>timestamp</code> </p> </li> <li> <p> <code>int</code> </p> </li> <li> <p> <code>bigint</code> </p> </li> <li> <p> <code>long</code> </p> </li> <li> <p> <code>tinyint</code> </p> </li> <li> <p> <code>smallint</code> </p> </li> <li> <p> <code>decimal</code> </p> </li> </ul> <p>If an type is encountered that is not valid, an exception is thrown. </p> <p>The following list shows the valid operators on each type. When you define a crawler, the <code>partitionKey</code> type is created as a <code>STRING</code>, to be compatible with the catalog partitions. </p> <p> <i>Sample API Call</i>: </p>",
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if this is not the first call to retrieve these partitions.',
    ),
  ),
  'Segment?': type(SegmentSchema).and(
    type('unknown').describe("The segment of the table's partitions to scan in this request."),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of partitions to return in a single response.'),
  ),
  'ExcludeColumnSchema?': type(BooleanNullableSchema).and(
    type('unknown').describe(
      'When true, specifies not returning the partition column schema. Useful when you are interested only in other partition attributes such as partition values or location. This approach avoids the problem of a large response by not returning duplicate data.',
    ),
  ),
  'TransactionId?': type(TransactionIdStringSchema).and(
    type('unknown').describe('The transaction ID at which to read the partition contents.'),
  ),
  'QueryAsOfTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time as of when to read the partition contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
    ),
  ),
})

export type GetPartitionsRequestSchema = typeof GetPartitionsRequestSchema.infer

export const GetPlanResponseSchema = type({
  'PythonScript?': type(PythonScriptSchema).and(
    type('unknown').describe('A Python script to perform the mapping.'),
  ),
  'ScalaCode?': type(ScalaCodeSchema).and(
    type('unknown').describe('The Scala code to perform the mapping.'),
  ),
})

export type GetPlanResponseSchema = typeof GetPlanResponseSchema.infer

export const AdditionalPlanOptionsMapSchema = type({ '[string]': GenericStringSchema })

export type AdditionalPlanOptionsMapSchema = typeof AdditionalPlanOptionsMapSchema.infer

export const GetPlanRequestSchema = type({
  Mapping: type(MappingListSchema).and(
    type('unknown').describe('The list of mappings from a source table to target tables.'),
  ),
  Source: type(CatalogEntrySchema).and(type('unknown').describe('The source table.')),
  'Sinks?': type(CatalogEntriesSchema).and(type('unknown').describe('The target tables.')),
  'Location?': type(LocationSchema).and(
    type('unknown').describe('The parameters for the mapping.'),
  ),
  'Language?': type(LanguageSchema).and(
    type('unknown').describe('The programming language of the code to perform the mapping.'),
  ),
  'AdditionalPlanOptionsMap?': type(AdditionalPlanOptionsMapSchema).and(
    type('unknown').describe(
      '<p>A map to hold additional optional key-value parameters.</p> <p>Currently, these key-value pairs are supported:</p> <ul> <li> <p> <code>inferSchema</code>  —  Specifies whether to set <code>inferSchema</code> to true or false for the default script generated by an Glue job. For example, to set <code>inferSchema</code> to true, pass the following key value pair:</p> <p> <code>--additional-plan-options-map \'{"inferSchema":"true"}\'</code> </p> </li> </ul>',
    ),
  ),
})

export type GetPlanRequestSchema = typeof GetPlanRequestSchema.infer

export const CreatedTimestampSchema = type('string')

export type CreatedTimestampSchema = typeof CreatedTimestampSchema.infer

export const UpdatedTimestampSchema = type('string')

export type UpdatedTimestampSchema = typeof UpdatedTimestampSchema.infer

export const GetRegistryResponseSchema = type({
  'RegistryName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the registry.'),
  ),
  'RegistryArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the registry.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the registry.'),
  ),
  'Status?': type(RegistryStatusSchema).and(
    type('unknown').describe('The status of the registry.'),
  ),
  'CreatedTime?': type(CreatedTimestampSchema).and(
    type('unknown').describe('The date and time the registry was created.'),
  ),
  'UpdatedTime?': type(UpdatedTimestampSchema).and(
    type('unknown').describe('The date and time the registry was updated.'),
  ),
})

export type GetRegistryResponseSchema = typeof GetRegistryResponseSchema.infer

export const GetRegistryInputSchema = type({
  RegistryId: type(RegistryIdSchema).and(
    type('unknown').describe(
      'This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
    ),
  ),
})

export type GetRegistryInputSchema = typeof GetRegistryInputSchema.infer

export const PolicyJsonStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
)

export type PolicyJsonStringSchema = typeof PolicyJsonStringSchema.infer

export const GluePolicySchema = type({
  'PolicyInJson?': type(PolicyJsonStringSchema).and(
    type('unknown').describe('Contains the requested policy document, in JSON format.'),
  ),
  'PolicyHash?': type(HashStringSchema).and(
    type('unknown').describe('Contains the hash value associated with this policy.'),
  ),
  'CreateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time at which the policy was created.'),
  ),
  'UpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time at which the policy was last updated.'),
  ),
}).describe('A structure for returning a resource policy.')

export type GluePolicySchema = typeof GluePolicySchema.infer

export const GetResourcePoliciesResponseListSchema = type(GluePolicySchema).array()

export type GetResourcePoliciesResponseListSchema =
  typeof GetResourcePoliciesResponseListSchema.infer

export const GetResourcePoliciesResponseSchema = type({
  'GetResourcePoliciesResponseList?': type(GetResourcePoliciesResponseListSchema).and(
    type('unknown').describe(
      'A list of the individual resource policies and the account-level resource policy.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if the returned list does not contain the last resource policy available.',
    ),
  ),
})

export type GetResourcePoliciesResponseSchema = typeof GetResourcePoliciesResponseSchema.infer

export const GetResourcePoliciesRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation request.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of a list to return.'),
  ),
})

export type GetResourcePoliciesRequestSchema = typeof GetResourcePoliciesRequestSchema.infer

export const GetResourcePolicyResponseSchema = type({
  'PolicyInJson?': type(PolicyJsonStringSchema).and(
    type('unknown').describe('Contains the requested policy document, in JSON format.'),
  ),
  'PolicyHash?': type(HashStringSchema).and(
    type('unknown').describe('Contains the hash value associated with this policy.'),
  ),
  'CreateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time at which the policy was created.'),
  ),
  'UpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time at which the policy was last updated.'),
  ),
})

export type GetResourcePolicyResponseSchema = typeof GetResourcePolicyResponseSchema.infer

export const GetResourcePolicyRequestSchema = type({
  'ResourceArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe(
      'The ARN of the Glue resource for which to retrieve the resource policy. If not supplied, the Data Catalog resource policy is returned. Use <code>GetResourcePolicies</code> to view all existing resource policies. For more information see <a href="https://docs.aws.amazon.com/glue/latest/dg/glue-specifying-resource-arns.html">Specifying Glue Resource ARNs</a>. ',
    ),
  ),
})

export type GetResourcePolicyRequestSchema = typeof GetResourcePolicyRequestSchema.infer

export const GetSchemaResponseSchema = type({
  'RegistryName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the registry.'),
  ),
  'RegistryArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the registry.'),
  ),
  'SchemaName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the schema.'),
  ),
  'SchemaArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schema.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of schema if specified when created'),
  ),
  'DataFormat?': type(DataFormatSchema).and(
    type('unknown').describe(
      'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
    ),
  ),
  'Compatibility?': type(CompatibilitySchema).and(
    type('unknown').describe('The compatibility mode of the schema.'),
  ),
  'SchemaCheckpoint?': type(SchemaCheckpointNumberSchema).and(
    type('unknown').describe(
      'The version number of the checkpoint (the last time the compatibility mode was changed).',
    ),
  ),
  'LatestSchemaVersion?': type(VersionLongNumberSchema).and(
    type('unknown').describe(
      'The latest version of the schema associated with the returned schema definition.',
    ),
  ),
  'NextSchemaVersion?': type(VersionLongNumberSchema).and(
    type('unknown').describe(
      'The next version of the schema associated with the returned schema definition.',
    ),
  ),
  'SchemaStatus?': type(SchemaStatusSchema).and(
    type('unknown').describe('The status of the schema.'),
  ),
  'CreatedTime?': type(CreatedTimestampSchema).and(
    type('unknown').describe('The date and time the schema was created.'),
  ),
  'UpdatedTime?': type(UpdatedTimestampSchema).and(
    type('unknown').describe('The date and time the schema was updated.'),
  ),
})

export type GetSchemaResponseSchema = typeof GetSchemaResponseSchema.infer

export const GetSchemaInputSchema = type({
  SchemaId: type(SchemaIdSchema).and(
    type('unknown').describe(
      '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
    ),
  ),
})

export type GetSchemaInputSchema = typeof GetSchemaInputSchema.infer

export const GetSchemaByDefinitionResponseSchema = type({
  'SchemaVersionId?': type(SchemaVersionIdStringSchema).and(
    type('unknown').describe('The schema ID of the schema version.'),
  ),
  'SchemaArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schema.'),
  ),
  'DataFormat?': type(DataFormatSchema).and(
    type('unknown').describe(
      'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
    ),
  ),
  'Status?': type(SchemaVersionStatusSchema).and(
    type('unknown').describe('The status of the schema version.'),
  ),
  'CreatedTime?': type(CreatedTimestampSchema).and(
    type('unknown').describe('The date and time the schema was created.'),
  ),
})

export type GetSchemaByDefinitionResponseSchema = typeof GetSchemaByDefinitionResponseSchema.infer

export const GetSchemaByDefinitionInputSchema = type({
  SchemaId: type(SchemaIdSchema).and(
    type('unknown').describe(
      '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>',
    ),
  ),
  SchemaDefinition: type(SchemaDefinitionStringSchema).and(
    type('unknown').describe('The definition of the schema for which schema details are required.'),
  ),
})

export type GetSchemaByDefinitionInputSchema = typeof GetSchemaByDefinitionInputSchema.infer

export const GetSchemaVersionResponseSchema = type({
  'SchemaVersionId?': type(SchemaVersionIdStringSchema).and(
    type('unknown').describe('The <code>SchemaVersionId</code> of the schema version.'),
  ),
  'SchemaDefinition?': type(SchemaDefinitionStringSchema).and(
    type('unknown').describe('The schema definition for the schema ID.'),
  ),
  'DataFormat?': type(DataFormatSchema).and(
    type('unknown').describe(
      'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
    ),
  ),
  'SchemaArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schema.'),
  ),
  'VersionNumber?': type(VersionLongNumberSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
  'Status?': type(SchemaVersionStatusSchema).and(
    type('unknown').describe('The status of the schema version. '),
  ),
  'CreatedTime?': type(CreatedTimestampSchema).and(
    type('unknown').describe('The date and time the schema version was created.'),
  ),
})

export type GetSchemaVersionResponseSchema = typeof GetSchemaVersionResponseSchema.infer

export const LatestSchemaVersionBooleanSchema = type('boolean')

export type LatestSchemaVersionBooleanSchema = typeof LatestSchemaVersionBooleanSchema.infer

export const SchemaVersionNumberSchema = type({
  'LatestVersion?': type(LatestSchemaVersionBooleanSchema).and(
    type('unknown').describe('The latest version available for the schema.'),
  ),
  'VersionNumber?': type(VersionLongNumberSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
}).describe('A structure containing the schema version information.')

export type SchemaVersionNumberSchema = typeof SchemaVersionNumberSchema.infer

export const GetSchemaVersionInputSchema = type({
  'SchemaId?': type(SchemaIdSchema).and(
    type('unknown').describe(
      '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
    ),
  ),
  'SchemaVersionId?': type(SchemaVersionIdStringSchema).and(
    type('unknown').describe(
      'The <code>SchemaVersionId</code> of the schema version. This field is required for fetching by schema ID. Either this or the <code>SchemaId</code> wrapper has to be provided.',
    ),
  ),
  'SchemaVersionNumber?': type(SchemaVersionNumberSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
})

export type GetSchemaVersionInputSchema = typeof GetSchemaVersionInputSchema.infer

export const SchemaDefinitionDiffSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 340000 || ctx.mustBe('at most 340000 characters'))

export type SchemaDefinitionDiffSchema = typeof SchemaDefinitionDiffSchema.infer

export const GetSchemaVersionsDiffResponseSchema = type({
  'Diff?': type(SchemaDefinitionDiffSchema).and(
    type('unknown').describe('The difference between schemas as a string in JsonPatch format.'),
  ),
})

export type GetSchemaVersionsDiffResponseSchema = typeof GetSchemaVersionsDiffResponseSchema.infer

export const SchemaDiffTypeSchema = type("'SYNTAX_DIFF'")

export type SchemaDiffTypeSchema = typeof SchemaDiffTypeSchema.infer

export const GetSchemaVersionsDiffInputSchema = type({
  SchemaId: type(SchemaIdSchema).and(
    type('unknown').describe(
      '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>',
    ),
  ),
  FirstSchemaVersionNumber: type(SchemaVersionNumberSchema).and(
    type('unknown').describe('The first of the two schema versions to be compared.'),
  ),
  SecondSchemaVersionNumber: type(SchemaVersionNumberSchema).and(
    type('unknown').describe('The second of the two schema versions to be compared.'),
  ),
  SchemaDiffType: type(SchemaDiffTypeSchema).and(
    type('unknown').describe(
      'Refers to <code>SYNTAX_DIFF</code>, which is the currently supported diff type.',
    ),
  ),
})

export type GetSchemaVersionsDiffInputSchema = typeof GetSchemaVersionsDiffInputSchema.infer

export const SecurityConfigurationSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the security configuration.'),
  ),
  'CreatedTimeStamp?': type(TimestampValueSchema).and(
    type('unknown').describe('The time at which this security configuration was created.'),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'The encryption configuration associated with this security configuration.',
    ),
  ),
}).describe('Specifies a security configuration.')

export type SecurityConfigurationSchema = typeof SecurityConfigurationSchema.infer

export const GetSecurityConfigurationResponseSchema = type({
  'SecurityConfiguration?': type(SecurityConfigurationSchema).and(
    type('unknown').describe('The requested security configuration.'),
  ),
})

export type GetSecurityConfigurationResponseSchema =
  typeof GetSecurityConfigurationResponseSchema.infer

export const GetSecurityConfigurationRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the security configuration to retrieve.'),
  ),
})

export type GetSecurityConfigurationRequestSchema =
  typeof GetSecurityConfigurationRequestSchema.infer

export const SecurityConfigurationListSchema = type(SecurityConfigurationSchema).array()

export type SecurityConfigurationListSchema = typeof SecurityConfigurationListSchema.infer

export const GetSecurityConfigurationsResponseSchema = type({
  'SecurityConfigurations?': type(SecurityConfigurationListSchema).and(
    type('unknown').describe('A list of security configurations.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A continuation token, if there are more security configurations to return.',
    ),
  ),
})

export type GetSecurityConfigurationsResponseSchema =
  typeof GetSecurityConfigurationsResponseSchema.infer

export const GetSecurityConfigurationsRequestSchema = type({
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
})

export type GetSecurityConfigurationsRequestSchema =
  typeof GetSecurityConfigurationsRequestSchema.infer

export const GetSessionResponseSchema = type({
  'Session?': type(SessionSchema).and(
    type('unknown').describe('The session object is returned in the response.'),
  ),
})

export type GetSessionResponseSchema = typeof GetSessionResponseSchema.infer

export const GetSessionRequestSchema = type({
  Id: type(NameStringSchema).and(type('unknown').describe('The ID of the session. ')),
  'RequestOrigin?': type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The origin of the request. '),
  ),
})

export type GetSessionRequestSchema = typeof GetSessionRequestSchema.infer

export const StatementStateSchema = type(
  "'WAITING' | 'RUNNING' | 'AVAILABLE' | 'CANCELLING' | 'CANCELLED' | 'ERROR'",
)

export type StatementStateSchema = typeof StatementStateSchema.infer

export const StatementOutputDataSchema = type({
  'TextPlain?': type(GenericStringSchema).and(
    type('unknown').describe('The code execution output in text format.'),
  ),
}).describe('The code execution output in JSON format.')

export type StatementOutputDataSchema = typeof StatementOutputDataSchema.infer

export const StatementOutputSchema = type({
  'Data?': type(StatementOutputDataSchema).and(
    type('unknown').describe('The code execution output.'),
  ),
  'ExecutionCount?': type(IntegerValueSchema).and(
    type('unknown').describe('The execution count of the output.'),
  ),
  'Status?': type(StatementStateSchema).and(
    type('unknown').describe('The status of the code execution output.'),
  ),
  'ErrorName?': type(GenericStringSchema).and(
    type('unknown').describe('The name of the error in the output.'),
  ),
  'ErrorValue?': type(GenericStringSchema).and(
    type('unknown').describe('The error value of the output.'),
  ),
  'Traceback?': type(OrchestrationStringListSchema).and(
    type('unknown').describe('The traceback of the output.'),
  ),
}).describe('The code execution output in JSON format.')

export type StatementOutputSchema = typeof StatementOutputSchema.infer

export const LongValueSchema = type('number.integer')

export type LongValueSchema = typeof LongValueSchema.infer

export const StatementSchema = type({
  'Id?': type(IntegerValueSchema).and(type('unknown').describe('The ID of the statement.')),
  'Code?': type(GenericStringSchema).and(
    type('unknown').describe('The execution code of the statement.'),
  ),
  'State?': type(StatementStateSchema).and(
    type('unknown').describe('The state while request is actioned.'),
  ),
  'Output?': type(StatementOutputSchema).and(type('unknown').describe('The output in JSON.')),
  'Progress?': type(DoubleValueSchema).and(
    type('unknown').describe('The code execution progress.'),
  ),
  'StartedOn?': type(LongValueSchema).and(
    type('unknown').describe('The unix time and date that the job definition was started.'),
  ),
  'CompletedOn?': type(LongValueSchema).and(
    type('unknown').describe('The unix time and date that the job definition was completed.'),
  ),
}).describe('The statement or request for a particular action to occur in a session.')

export type StatementSchema = typeof StatementSchema.infer

export const GetStatementResponseSchema = type({
  'Statement?': type(StatementSchema).and(type('unknown').describe('Returns the statement.')),
})

export type GetStatementResponseSchema = typeof GetStatementResponseSchema.infer

export const GetStatementRequestSchema = type({
  SessionId: type(NameStringSchema).and(
    type('unknown').describe('The Session ID of the statement.'),
  ),
  Id: type(IntegerValueSchema).and(type('unknown').describe('The Id of the statement.')),
  'RequestOrigin?': type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The origin of the request.'),
  ),
})

export type GetStatementRequestSchema = typeof GetStatementRequestSchema.infer

export const FederatedTableSchema = type({
  'Identifier?': type(FederationIdentifierSchema).and(
    type('unknown').describe('A unique identifier for the federated table.'),
  ),
  'DatabaseIdentifier?': type(FederationIdentifierSchema).and(
    type('unknown').describe('A unique identifier for the federated database.'),
  ),
  'ConnectionName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the connection to the external metastore.'),
  ),
}).describe('A table that points to an entity outside the Glue Data Catalog.')

export type FederatedTableSchema = typeof FederatedTableSchema.infer

export const TableSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'The table name. For Hive compatibility, this must be entirely lowercase.',
    ),
  ),
  'DatabaseName?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the database where the table metadata resides. For Hive compatibility, this must be all lowercase.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the table.'),
  ),
  'Owner?': type(NameStringSchema).and(type('unknown').describe('The owner of the table.')),
  'CreateTime?': type(TimestampSchema).and(
    type('unknown').describe('The time when the table definition was created in the Data Catalog.'),
  ),
  'UpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that the table was updated.'),
  ),
  'LastAccessTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The last time that the table was accessed. This is usually taken from HDFS, and might not be reliable.',
    ),
  ),
  'LastAnalyzedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that column statistics were computed for this table.'),
  ),
  'Retention?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe('The retention time for this table.'),
  ),
  'StorageDescriptor?': type(StorageDescriptorSchema).and(
    type('unknown').describe(
      'A storage descriptor containing information about the physical storage of this table.',
    ),
  ),
  'PartitionKeys?': type(ColumnListSchema).and(
    type('unknown').describe(
      '<p>A list of columns by which the table is partitioned. Only primitive types are supported as partition keys.</p> <p>When you create a table used by Amazon Athena, and you do not specify any <code>partitionKeys</code>, you must at least set the value of <code>partitionKeys</code> to an empty list. For example:</p> <p> <code>"PartitionKeys": []</code> </p>',
    ),
  ),
  'ViewOriginalText?': type(ViewTextStringSchema).and(
    type('unknown').describe(
      'Included for Apache Hive compatibility. Not used in the normal course of Glue operations. If the table is a <code>VIRTUAL_VIEW</code>, certain Athena configuration encoded in base64.',
    ),
  ),
  'ViewExpandedText?': type(ViewTextStringSchema).and(
    type('unknown').describe(
      'Included for Apache Hive compatibility. Not used in the normal course of Glue operations.',
    ),
  ),
  'TableType?': type(TableTypeStringSchema).and(
    type('unknown').describe(
      '<p>The type of this table. Glue will create tables with the <code>EXTERNAL_TABLE</code> type. Other services, such as Athena, may create tables with additional table types. </p> <p>Glue related table types:</p> <dl> <dt>EXTERNAL_TABLE</dt> <dd> <p>Hive compatible attribute - indicates a non-Hive managed table.</p> </dd> <dt>GOVERNED</dt> <dd> <p>Used by Lake Formation. The Glue Data Catalog understands <code>GOVERNED</code>.</p> </dd> </dl>',
    ),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe('These key-value pairs define properties associated with the table.'),
  ),
  'CreatedBy?': type(NameStringSchema).and(
    type('unknown').describe('The person or entity who created the table.'),
  ),
  'IsRegisteredWithLakeFormation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the table has been registered with Lake Formation.',
    ),
  ),
  'TargetTable?': type(TableIdentifierSchema).and(
    type('unknown').describe(
      'A <code>TableIdentifier</code> structure that describes a target table for resource linking.',
    ),
  ),
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe('The ID of the Data Catalog in which the table resides.'),
  ),
  'VersionId?': type(VersionStringSchema).and(
    type('unknown').describe('The ID of the table version.'),
  ),
  'FederatedTable?': type(FederatedTableSchema).and(
    type('unknown').describe(
      'A <code>FederatedTable</code> structure that references an entity outside the Glue Data Catalog.',
    ),
  ),
}).describe('Represents a collection of related data organized in columns and rows.')

export type TableSchema = typeof TableSchema.infer

export const GetTableResponseSchema = type({
  'Table?': type(TableSchema).and(
    type('unknown').describe('The <code>Table</code> object that defines the specified table.'),
  ),
})

export type GetTableResponseSchema = typeof GetTableResponseSchema.infer

export const GetTableRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the table for which to retrieve the definition. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  'TransactionId?': type(TransactionIdStringSchema).and(
    type('unknown').describe('The transaction ID at which to read the table contents. '),
  ),
  'QueryAsOfTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
    ),
  ),
})

export type GetTableRequestSchema = typeof GetTableRequestSchema.infer

export const TableVersionSchema = type({
  'Table?': type(TableSchema).and(type('unknown').describe('The table in question.')),
  'VersionId?': type(VersionStringSchema).and(
    type('unknown').describe(
      'The ID value that identifies this table version. A <code>VersionId</code> is a string representation of an integer. Each version is incremented by 1.',
    ),
  ),
}).describe('Specifies a version of a table.')

export type TableVersionSchema = typeof TableVersionSchema.infer

export const GetTableVersionResponseSchema = type({
  'TableVersion?': type(TableVersionSchema).and(
    type('unknown').describe('The requested table version.'),
  ),
})

export type GetTableVersionResponseSchema = typeof GetTableVersionResponseSchema.infer

export const GetTableVersionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the table. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  'VersionId?': type(VersionStringSchema).and(
    type('unknown').describe(
      'The ID value of the table version to be retrieved. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1. ',
    ),
  ),
})

export type GetTableVersionRequestSchema = typeof GetTableVersionRequestSchema.infer

export const GetTableVersionsListSchema = type(TableVersionSchema).array()

export type GetTableVersionsListSchema = typeof GetTableVersionsListSchema.infer

export const GetTableVersionsResponseSchema = type({
  'TableVersions?': type(GetTableVersionsListSchema).and(
    type('unknown').describe(
      'A list of strings identifying available versions of the specified table.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if the list of available versions does not include the last one.',
    ),
  ),
})

export type GetTableVersionsResponseSchema = typeof GetTableVersionsResponseSchema.infer

export const GetTableVersionsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the table. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, if this is not the first call.'),
  ),
  'MaxResults?': type(CatalogGetterPageSizeSchema).and(
    type('unknown').describe('The maximum number of table versions to return in one response.'),
  ),
})

export type GetTableVersionsRequestSchema = typeof GetTableVersionsRequestSchema.infer

export const TableListSchema = type(TableSchema).array()

export type TableListSchema = typeof TableListSchema.infer

export const GetTablesResponseSchema = type({
  'TableList?': type(TableListSchema).and(
    type('unknown').describe('A list of the requested <code>Table</code> objects.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, present if the current list segment is not the last.',
    ),
  ),
})

export type GetTablesResponseSchema = typeof GetTablesResponseSchema.infer

export const FilterStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type FilterStringSchema = typeof FilterStringSchema.infer

export const GetTablesRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The database in the catalog whose tables to list. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  'Expression?': type(FilterStringSchema).and(
    type('unknown').describe(
      'A regular expression pattern. If present, only those tables whose names match the pattern are returned.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, included if this is a continuation call.'),
  ),
  'MaxResults?': type(CatalogGetterPageSizeSchema).and(
    type('unknown').describe('The maximum number of tables to return in a single response.'),
  ),
  'TransactionId?': type(TransactionIdStringSchema).and(
    type('unknown').describe('The transaction ID at which to read the table contents.'),
  ),
  'QueryAsOfTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
    ),
  ),
})

export type GetTablesRequestSchema = typeof GetTablesRequestSchema.infer

export const GetTagsResponseSchema = type({
  'Tags?': type(TagsMapSchema).and(type('unknown').describe('The requested tags.')),
})

export type GetTagsResponseSchema = typeof GetTagsResponseSchema.infer

export const GetTagsRequestSchema = type({
  ResourceArn: type(GlueResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource for which to retrieve tags.',
    ),
  ),
})

export type GetTagsRequestSchema = typeof GetTagsRequestSchema.infer

export const GetTriggerResponseSchema = type({
  'Trigger?': type(TriggerSchema).and(
    type('unknown').describe('The requested trigger definition.'),
  ),
})

export type GetTriggerResponseSchema = typeof GetTriggerResponseSchema.infer

export const GetTriggerRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the trigger to retrieve.'),
  ),
})

export type GetTriggerRequestSchema = typeof GetTriggerRequestSchema.infer

export const GetTriggersResponseSchema = type({
  'Triggers?': type(TriggerListSchema).and(
    type('unknown').describe('A list of triggers for the specified job.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A continuation token, if not all the requested triggers have yet been returned.',
    ),
  ),
})

export type GetTriggersResponseSchema = typeof GetTriggersResponseSchema.infer

export const GetTriggersRequestSchema = type({
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
  'DependentJobName?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the job to retrieve triggers for. The trigger that can start this job is returned, and if there is no such trigger, all triggers are returned.',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of the response.'),
  ),
})

export type GetTriggersRequestSchema = typeof GetTriggersRequestSchema.infer

export const GetUnfilteredPartitionMetadataResponseSchema = type({
  'Partition?': type(PartitionSchema).and(
    type('unknown').describe('A Partition object containing the partition metadata.'),
  ),
  'AuthorizedColumns?': type(NameStringListSchema).and(
    type('unknown').describe('A list of column names that the user has been granted access to.'),
  ),
  'IsRegisteredWithLakeFormation?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether the partition location is registered with Lake Formation.',
    ),
  ),
})

export type GetUnfilteredPartitionMetadataResponseSchema =
  typeof GetUnfilteredPartitionMetadataResponseSchema.infer

export const AuditContextStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AuditContextStringSchema = typeof AuditContextStringSchema.infer

export const AuditColumnNamesListSchema = type(ColumnNameStringSchema).array()

export type AuditColumnNamesListSchema = typeof AuditColumnNamesListSchema.infer

export const AuditContextSchema = type({
  'AdditionalAuditContext?': type(AuditContextStringSchema).and(
    type('unknown').describe('A string containing the additional audit context information.'),
  ),
  'RequestedColumns?': type(AuditColumnNamesListSchema).and(
    type('unknown').describe('The requested columns for audit.'),
  ),
  'AllColumnsRequested?': type(NullableBooleanSchema).and(
    type('unknown').describe('All columns request for audit.'),
  ),
}).describe('A structure containing the Lake Formation audit context.')

export type AuditContextSchema = typeof AuditContextSchema.infer

export const PermissionTypeSchema = type(
  "'COLUMN_PERMISSION' | 'CELL_FILTER_PERMISSION' | 'NESTED_PERMISSION' | 'NESTED_CELL_PERMISSION'",
)

export type PermissionTypeSchema = typeof PermissionTypeSchema.infer

export const PermissionTypeListSchema = type(type(PermissionTypeSchema).array()).and(
  type('1 <= unknown[] <= 255'),
)

export type PermissionTypeListSchema = typeof PermissionTypeListSchema.infer

export const GetUnfilteredPartitionMetadataRequestSchema = type({
  CatalogId: type(CatalogIdStringSchema).and(
    type('unknown').describe('The catalog ID where the partition resides.'),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      '(Required) Specifies the name of a database that contains the partition.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe(
      '(Required) Specifies the name of a table that contains the partition.',
    ),
  ),
  PartitionValues: type(ValueStringListSchema).and(
    type('unknown').describe('(Required) A list of partition key values.'),
  ),
  'AuditContext?': type(AuditContextSchema).and(
    type('unknown').describe('A structure containing Lake Formation audit context information.'),
  ),
  SupportedPermissionTypes: type(PermissionTypeListSchema).and(
    type('unknown').describe('(Required) A list of supported permission types. '),
  ),
})

export type GetUnfilteredPartitionMetadataRequestSchema =
  typeof GetUnfilteredPartitionMetadataRequestSchema.infer

export const PermissionTypeMismatchExceptionSchema = type('unknown')

export type PermissionTypeMismatchExceptionSchema =
  typeof PermissionTypeMismatchExceptionSchema.infer

export const UnfilteredPartitionSchema = type({
  'Partition?': type(PartitionSchema).and(type('unknown').describe('The partition object.')),
  'AuthorizedColumns?': type(NameStringListSchema).and(
    type('unknown').describe('The list of columns the user has permissions to access.'),
  ),
  'IsRegisteredWithLakeFormation?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating that the partition location is registered with Lake Formation.',
    ),
  ),
}).describe('A partition that contains unfiltered metadata.')

export type UnfilteredPartitionSchema = typeof UnfilteredPartitionSchema.infer

export const UnfilteredPartitionListSchema = type(UnfilteredPartitionSchema).array()

export type UnfilteredPartitionListSchema = typeof UnfilteredPartitionListSchema.infer

export const GetUnfilteredPartitionsMetadataResponseSchema = type({
  'UnfilteredPartitions?': type(UnfilteredPartitionListSchema).and(
    type('unknown').describe('A list of requested partitions.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if the returned list of partitions does not include the last one.',
    ),
  ),
})

export type GetUnfilteredPartitionsMetadataResponseSchema =
  typeof GetUnfilteredPartitionsMetadataResponseSchema.infer

export const GetUnfilteredPartitionsMetadataRequestSchema = type({
  CatalogId: type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partitions in question reside. If none is provided, the AWS account ID is used by default. ',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database where the partitions reside.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe('The name of the table that contains the partition.'),
  ),
  'Expression?': type(PredicateStringSchema).and(
    type('unknown').describe(
      "<p>An expression that filters the partitions to be returned.</p> <p>The expression uses SQL syntax similar to the SQL <code>WHERE</code> filter clause. The SQL statement parser <a href=\"http://jsqlparser.sourceforge.net/home.php\">JSQLParser</a> parses the expression. </p> <p> <i>Operators</i>: The following are the operators that you can use in the <code>Expression</code> API call:</p> <dl> <dt>=</dt> <dd> <p>Checks whether the values of the two operands are equal; if yes, then the condition becomes true.</p> <p>Example: Assume 'variable a' holds 10 and 'variable b' holds 20. </p> <p>(a = b) is not true.</p> </dd> <dt>&lt; &gt;</dt> <dd> <p>Checks whether the values of two operands are equal; if the values are not equal, then the condition becomes true.</p> <p>Example: (a &lt; &gt; b) is true.</p> </dd> <dt>&gt;</dt> <dd> <p>Checks whether the value of the left operand is greater than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt; b) is not true.</p> </dd> <dt>&lt;</dt> <dd> <p>Checks whether the value of the left operand is less than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt; b) is true.</p> </dd> <dt>&gt;=</dt> <dd> <p>Checks whether the value of the left operand is greater than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt;= b) is not true.</p> </dd> <dt>&lt;=</dt> <dd> <p>Checks whether the value of the left operand is less than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt;= b) is true.</p> </dd> <dt>AND, OR, IN, BETWEEN, LIKE, NOT, IS NULL</dt> <dd> <p>Logical operators.</p> </dd> </dl> <p> <i>Supported Partition Key Types</i>: The following are the supported partition keys.</p> <ul> <li> <p> <code>string</code> </p> </li> <li> <p> <code>date</code> </p> </li> <li> <p> <code>timestamp</code> </p> </li> <li> <p> <code>int</code> </p> </li> <li> <p> <code>bigint</code> </p> </li> <li> <p> <code>long</code> </p> </li> <li> <p> <code>tinyint</code> </p> </li> <li> <p> <code>smallint</code> </p> </li> <li> <p> <code>decimal</code> </p> </li> </ul> <p>If an type is encountered that is not valid, an exception is thrown. </p>",
    ),
  ),
  'AuditContext?': type(AuditContextSchema).and(
    type('unknown').describe('A structure containing Lake Formation audit context information.'),
  ),
  SupportedPermissionTypes: type(PermissionTypeListSchema).and(
    type('unknown').describe('A list of supported permission types. '),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if this is not the first call to retrieve these partitions.',
    ),
  ),
  'Segment?': type(SegmentSchema).and(
    type('unknown').describe("The segment of the table's partitions to scan in this request."),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of partitions to return in a single response.'),
  ),
})

export type GetUnfilteredPartitionsMetadataRequestSchema =
  typeof GetUnfilteredPartitionsMetadataRequestSchema.infer

export const ColumnRowFilterSchema = type({
  'ColumnName?': type(NameStringSchema).and(
    type('unknown').describe('A string containing the name of the column.'),
  ),
  'RowFilterExpression?': type(PredicateStringSchema).and(
    type('unknown').describe('A string containing the row-level filter expression.'),
  ),
}).describe('A filter that uses both column-level and row-level filtering.')

export type ColumnRowFilterSchema = typeof ColumnRowFilterSchema.infer

export const ColumnRowFilterListSchema = type(ColumnRowFilterSchema).array()

export type ColumnRowFilterListSchema = typeof ColumnRowFilterListSchema.infer

export const GetUnfilteredTableMetadataResponseSchema = type({
  'Table?': type(TableSchema).and(
    type('unknown').describe('A Table object containing the table metadata.'),
  ),
  'AuthorizedColumns?': type(NameStringListSchema).and(
    type('unknown').describe('A list of column names that the user has been granted access to.'),
  ),
  'IsRegisteredWithLakeFormation?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether the partition location is registered with Lake Formation.',
    ),
  ),
  'CellFilters?': type(ColumnRowFilterListSchema).and(
    type('unknown').describe('A list of column row filters.'),
  ),
})

export type GetUnfilteredTableMetadataResponseSchema =
  typeof GetUnfilteredTableMetadataResponseSchema.infer

export const GetUnfilteredTableMetadataRequestSchema = type({
  CatalogId: type(CatalogIdStringSchema).and(
    type('unknown').describe('The catalog ID where the table resides.'),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      '(Required) Specifies the name of a database that contains the table.',
    ),
  ),
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      '(Required) Specifies the name of a table for which you are requesting metadata.',
    ),
  ),
  'AuditContext?': type(AuditContextSchema).and(
    type('unknown').describe('A structure containing Lake Formation audit context information.'),
  ),
  SupportedPermissionTypes: type(PermissionTypeListSchema).and(
    type('unknown').describe('(Required) A list of supported permission types. '),
  ),
})

export type GetUnfilteredTableMetadataRequestSchema =
  typeof GetUnfilteredTableMetadataRequestSchema.infer

export const UserDefinedFunctionSchema = type({
  'FunctionName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the function.'),
  ),
  'DatabaseName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database that contains the function.'),
  ),
  'ClassName?': type(NameStringSchema).and(
    type('unknown').describe('The Java class that contains the function code.'),
  ),
  'OwnerName?': type(NameStringSchema).and(type('unknown').describe('The owner of the function.')),
  'OwnerType?': type(PrincipalTypeSchema).and(type('unknown').describe('The owner type.')),
  'CreateTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the function was created.'),
  ),
  'ResourceUris?': type(ResourceUriListSchema).and(
    type('unknown').describe('The resource URIs for the function.'),
  ),
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe('The ID of the Data Catalog in which the function resides.'),
  ),
}).describe(
  'Represents the equivalent of a Hive user-defined function (<code>UDF</code>) definition.',
)

export type UserDefinedFunctionSchema = typeof UserDefinedFunctionSchema.infer

export const GetUserDefinedFunctionResponseSchema = type({
  'UserDefinedFunction?': type(UserDefinedFunctionSchema).and(
    type('unknown').describe('The requested function definition.'),
  ),
})

export type GetUserDefinedFunctionResponseSchema = typeof GetUserDefinedFunctionResponseSchema.infer

export const GetUserDefinedFunctionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the function to be retrieved is located. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database where the function is located.'),
  ),
  FunctionName: type(NameStringSchema).and(type('unknown').describe('The name of the function.')),
})

export type GetUserDefinedFunctionRequestSchema = typeof GetUserDefinedFunctionRequestSchema.infer

export const UserDefinedFunctionListSchema = type(UserDefinedFunctionSchema).array()

export type UserDefinedFunctionListSchema = typeof UserDefinedFunctionListSchema.infer

export const GetUserDefinedFunctionsResponseSchema = type({
  'UserDefinedFunctions?': type(UserDefinedFunctionListSchema).and(
    type('unknown').describe('A list of requested function definitions.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if the list of functions returned does not include the last requested function.',
    ),
  ),
})

export type GetUserDefinedFunctionsResponseSchema =
  typeof GetUserDefinedFunctionsResponseSchema.infer

export const GetUserDefinedFunctionsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the functions to be retrieved are located. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  'DatabaseName?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the catalog database where the functions are located. If none is provided, functions from all the databases across the catalog will be returned.',
    ),
  ),
  Pattern: type(NameStringSchema).and(
    type('unknown').describe(
      'An optional function-name pattern string that filters the function definitions returned.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
  'MaxResults?': type(CatalogGetterPageSizeSchema).and(
    type('unknown').describe('The maximum number of functions to return in one response.'),
  ),
})

export type GetUserDefinedFunctionsRequestSchema = typeof GetUserDefinedFunctionsRequestSchema.infer

export const GetWorkflowResponseSchema = type({
  'Workflow?': type(WorkflowSchema).and(
    type('unknown').describe('The resource metadata for the workflow.'),
  ),
})

export type GetWorkflowResponseSchema = typeof GetWorkflowResponseSchema.infer

export const GetWorkflowRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the workflow to retrieve.'),
  ),
  'IncludeGraph?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to include a graph when returning the workflow resource metadata.',
    ),
  ),
})

export type GetWorkflowRequestSchema = typeof GetWorkflowRequestSchema.infer

export const GetWorkflowRunResponseSchema = type({
  'Run?': type(WorkflowRunSchema).and(
    type('unknown').describe('The requested workflow run metadata.'),
  ),
})

export type GetWorkflowRunResponseSchema = typeof GetWorkflowRunResponseSchema.infer

export const GetWorkflowRunRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('Name of the workflow being run.')),
  RunId: type(IdStringSchema).and(type('unknown').describe('The ID of the workflow run.')),
  'IncludeGraph?': type(NullableBooleanSchema).and(
    type('unknown').describe('Specifies whether to include the workflow graph in response or not.'),
  ),
})

export type GetWorkflowRunRequestSchema = typeof GetWorkflowRunRequestSchema.infer

export const GetWorkflowRunPropertiesResponseSchema = type({
  'RunProperties?': type(WorkflowRunPropertiesSchema).and(
    type('unknown').describe(
      'The workflow run properties which were set during the specified run.',
    ),
  ),
})

export type GetWorkflowRunPropertiesResponseSchema =
  typeof GetWorkflowRunPropertiesResponseSchema.infer

export const GetWorkflowRunPropertiesRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('Name of the workflow which was run.')),
  RunId: type(IdStringSchema).and(
    type('unknown').describe('The ID of the workflow run whose run properties should be returned.'),
  ),
})

export type GetWorkflowRunPropertiesRequestSchema =
  typeof GetWorkflowRunPropertiesRequestSchema.infer

export const WorkflowRunsSchema = type(type(WorkflowRunSchema).array()).and(
  type('1 <= unknown[] <= 1000'),
)

export type WorkflowRunsSchema = typeof WorkflowRunsSchema.infer

export const GetWorkflowRunsResponseSchema = type({
  'Runs?': type(WorkflowRunsSchema).and(
    type('unknown').describe('A list of workflow run metadata objects.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A continuation token, if not all requested workflow runs have been returned.',
    ),
  ),
})

export type GetWorkflowRunsResponseSchema = typeof GetWorkflowRunsResponseSchema.infer

export const GetWorkflowRunsRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('Name of the workflow whose metadata of runs should be returned.'),
  ),
  'IncludeGraph?': type(NullableBooleanSchema).and(
    type('unknown').describe('Specifies whether to include the workflow graph in response or not.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('The maximum size of the response.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of workflow runs to be included in the response.'),
  ),
})

export type GetWorkflowRunsRequestSchema = typeof GetWorkflowRunsRequestSchema.infer

export const ImportCatalogToGlueResponseSchema = type({})

export type ImportCatalogToGlueResponseSchema = typeof ImportCatalogToGlueResponseSchema.infer

export const ImportCatalogToGlueRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the catalog to import. Currently, this should be the Amazon Web Services account ID.',
    ),
  ),
})

export type ImportCatalogToGlueRequestSchema = typeof ImportCatalogToGlueRequestSchema.infer

export const ListBlueprintsResponseSchema = type({
  'Blueprints?': type(BlueprintNamesSchema).and(
    type('unknown').describe('List of names of blueprints in the account.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A continuation token, if not all blueprint names have been returned.',
    ),
  ),
})

export type ListBlueprintsResponseSchema = typeof ListBlueprintsResponseSchema.infer

export const ListBlueprintsRequestSchema = type({
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation request.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of a list to return.'),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe('Filters the list by an Amazon Web Services resource tag.'),
  ),
})

export type ListBlueprintsRequestSchema = typeof ListBlueprintsRequestSchema.infer

export const ListCrawlersResponseSchema = type({
  'CrawlerNames?': type(CrawlerNameListSchema).and(
    type('unknown').describe(
      'The names of all crawlers in the account, or the crawlers with the specified tags.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if the returned list does not contain the last metric available.',
    ),
  ),
})

export type ListCrawlersResponseSchema = typeof ListCrawlersResponseSchema.infer

export const ListCrawlersRequestSchema = type({
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of a list to return.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation request.'),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe('Specifies to return only these tagged resources.'),
  ),
})

export type ListCrawlersRequestSchema = typeof ListCrawlersRequestSchema.infer

export const CrawlIdSchema = type('string')

export type CrawlIdSchema = typeof CrawlIdSchema.infer

export const CrawlerHistoryStateSchema = type("'RUNNING' | 'COMPLETED' | 'FAILED' | 'STOPPED'")

export type CrawlerHistoryStateSchema = typeof CrawlerHistoryStateSchema.infer

export const CrawlerHistorySchema = type({
  'CrawlId?': type(CrawlIdSchema).and(
    type('unknown').describe('A UUID identifier for each crawl.'),
  ),
  'State?': type(CrawlerHistoryStateSchema).and(
    type('unknown').describe('The state of the crawl.'),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time on which the crawl started.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time on which the crawl ended.'),
  ),
  'Summary?': type(NameStringSchema).and(
    type('unknown').describe(
      'A run summary for the specific crawl in JSON. Contains the catalog tables and partitions that were added, updated, or deleted.',
    ),
  ),
  'ErrorMessage?': type(DescriptionStringSchema).and(
    type('unknown').describe('If an error occurred, the error message associated with the crawl.'),
  ),
  'LogGroup?': type(LogGroupSchema).and(
    type('unknown').describe('The log group associated with the crawl.'),
  ),
  'LogStream?': type(LogStreamSchema).and(
    type('unknown').describe('The log stream associated with the crawl.'),
  ),
  'MessagePrefix?': type(MessagePrefixSchema).and(
    type('unknown').describe('The prefix for a CloudWatch message about this crawl.'),
  ),
  'DPUHour?': type(NonNegativeDoubleSchema).and(
    type('unknown').describe(
      'The number of data processing units (DPU) used in hours for the crawl.',
    ),
  ),
}).describe('Contains the information for a run of a crawler.')

export type CrawlerHistorySchema = typeof CrawlerHistorySchema.infer

export const CrawlerHistoryListSchema = type(CrawlerHistorySchema).array()

export type CrawlerHistoryListSchema = typeof CrawlerHistoryListSchema.infer

export const ListCrawlsResponseSchema = type({
  'Crawls?': type(CrawlerHistoryListSchema).and(
    type('unknown').describe(
      'A list of <code>CrawlerHistory</code> objects representing the crawl runs that meet your criteria.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
    ),
  ),
})

export type ListCrawlsResponseSchema = typeof ListCrawlsResponseSchema.infer

export const FieldNameSchema = type("'CRAWL_ID' | 'STATE' | 'START_TIME' | 'END_TIME' | 'DPU_HOUR'")

export type FieldNameSchema = typeof FieldNameSchema.infer

export const FilterOperatorSchema = type("'GT' | 'GE' | 'LT' | 'LE' | 'EQ' | 'NE'")

export type FilterOperatorSchema = typeof FilterOperatorSchema.infer

export const CrawlsFilterSchema = type({
  'FieldName?': type(FieldNameSchema).and(
    type('unknown').describe(
      '<p>A key used to filter the crawler runs for a specified crawler. Valid values for each of the field names are:</p> <ul> <li> <p> <code>CRAWL_ID</code>: A string representing the UUID identifier for a crawl.</p> </li> <li> <p> <code>STATE</code>: A string representing the state of the crawl.</p> </li> <li> <p> <code>START_TIME</code> and <code>END_TIME</code>: The epoch timestamp in milliseconds.</p> </li> <li> <p> <code>DPU_HOUR</code>: The number of data processing unit (DPU) hours used for the crawl.</p> </li> </ul>',
    ),
  ),
  'FilterOperator?': type(FilterOperatorSchema).and(
    type('unknown').describe(
      '<p>A defined comparator that operates on the value. The available operators are:</p> <ul> <li> <p> <code>GT</code>: Greater than.</p> </li> <li> <p> <code>GE</code>: Greater than or equal to.</p> </li> <li> <p> <code>LT</code>: Less than.</p> </li> <li> <p> <code>LE</code>: Less than or equal to.</p> </li> <li> <p> <code>EQ</code>: Equal to.</p> </li> <li> <p> <code>NE</code>: Not equal to.</p> </li> </ul>',
    ),
  ),
  'FieldValue?': type(GenericStringSchema).and(
    type('unknown').describe('The value provided for comparison on the crawl field. '),
  ),
}).describe(
  'A list of fields, comparators and value that you can use to filter the crawler runs for a specified crawler.',
)

export type CrawlsFilterSchema = typeof CrawlsFilterSchema.infer

export const CrawlsFilterListSchema = type(CrawlsFilterSchema).array()

export type CrawlsFilterListSchema = typeof CrawlsFilterListSchema.infer

export const ListCrawlsRequestSchema = type({
  CrawlerName: type(NameStringSchema).and(
    type('unknown').describe('The name of the crawler whose runs you want to retrieve.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. The default is 20, and maximum is 100.',
    ),
  ),
  'Filters?': type(CrawlsFilterListSchema).and(
    type('unknown').describe(
      'Filters the crawls by the criteria you specify in a list of <code>CrawlsFilter</code> objects.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
})

export type ListCrawlsRequestSchema = typeof ListCrawlsRequestSchema.infer

export const ListCustomEntityTypesResponseSchema = type({
  'CustomEntityTypes?': type(CustomEntityTypesSchema).and(
    type('unknown').describe(
      'A list of <code>CustomEntityType</code> objects representing custom patterns.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A pagination token, if more results are available.'),
  ),
})

export type ListCustomEntityTypesResponseSchema = typeof ListCustomEntityTypesResponseSchema.infer

export const ListCustomEntityTypesRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A paginated token to offset the results.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'Tags?': type(TagsMapSchema).and(type('unknown').describe('A list of key-value pair tags.')),
})

export type ListCustomEntityTypesRequestSchema = typeof ListCustomEntityTypesRequestSchema.infer

export const DataQualityResultDescriptionSchema = type({
  'ResultId?': type(HashStringSchema).and(
    type('unknown').describe('The unique result ID for this data quality result.'),
  ),
  'DataSource?': type(DataSourceSchema).and(
    type('unknown').describe('The table name associated with the data quality result.'),
  ),
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe('The job name associated with the data quality result.'),
  ),
  'JobRunId?': type(HashStringSchema).and(
    type('unknown').describe('The job run ID associated with the data quality result.'),
  ),
  'StartedOn?': type(TimestampSchema).and(
    type('unknown').describe('The time that the run started for this data quality result.'),
  ),
}).describe('Describes a data quality result.')

export type DataQualityResultDescriptionSchema = typeof DataQualityResultDescriptionSchema.infer

export const DataQualityResultDescriptionListSchema = type(
  DataQualityResultDescriptionSchema,
).array()

export type DataQualityResultDescriptionListSchema =
  typeof DataQualityResultDescriptionListSchema.infer

export const ListDataQualityResultsResponseSchema = type({
  Results: type(DataQualityResultDescriptionListSchema).and(
    type('unknown').describe('A list of <code>DataQualityResultDescription</code> objects.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A pagination token, if more results are available.'),
  ),
})

export type ListDataQualityResultsResponseSchema = typeof ListDataQualityResultsResponseSchema.infer

export const DataQualityResultFilterCriteriaSchema = type({
  'DataSource?': type(DataSourceSchema).and(
    type('unknown').describe(
      'Filter results by the specified data source. For example, retrieving all results for an Glue table.',
    ),
  ),
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe('Filter results by the specified job name.'),
  ),
  'JobRunId?': type(HashStringSchema).and(
    type('unknown').describe('Filter results by the specified job run ID.'),
  ),
  'StartedAfter?': type(TimestampSchema).and(
    type('unknown').describe('Filter results by runs that started after this time.'),
  ),
  'StartedBefore?': type(TimestampSchema).and(
    type('unknown').describe('Filter results by runs that started before this time.'),
  ),
}).describe('Criteria used to return data quality results.')

export type DataQualityResultFilterCriteriaSchema =
  typeof DataQualityResultFilterCriteriaSchema.infer

export const ListDataQualityResultsRequestSchema = type({
  'Filter?': type(DataQualityResultFilterCriteriaSchema).and(
    type('unknown').describe('The filter criteria.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A paginated token to offset the results.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
})

export type ListDataQualityResultsRequestSchema = typeof ListDataQualityResultsRequestSchema.infer

export const DataQualityRuleRecommendationRunDescriptionSchema = type({
  'RunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique run identifier associated with this run.'),
  ),
  'Status?': type(TaskStatusTypeSchema).and(type('unknown').describe('The status for this run.')),
  'StartedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when this run started.'),
  ),
  'DataSource?': type(DataSourceSchema).and(
    type('unknown').describe(
      'The data source (Glue table) associated with the recommendation run.',
    ),
  ),
}).describe('Describes the result of a data quality rule recommendation run.')

export type DataQualityRuleRecommendationRunDescriptionSchema =
  typeof DataQualityRuleRecommendationRunDescriptionSchema.infer

export const DataQualityRuleRecommendationRunListSchema = type(
  DataQualityRuleRecommendationRunDescriptionSchema,
).array()

export type DataQualityRuleRecommendationRunListSchema =
  typeof DataQualityRuleRecommendationRunListSchema.infer

export const ListDataQualityRuleRecommendationRunsResponseSchema = type({
  'Runs?': type(DataQualityRuleRecommendationRunListSchema).and(
    type('unknown').describe(
      'A list of <code>DataQualityRuleRecommendationRunDescription</code> objects.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A pagination token, if more results are available.'),
  ),
})

export type ListDataQualityRuleRecommendationRunsResponseSchema =
  typeof ListDataQualityRuleRecommendationRunsResponseSchema.infer

export const DataQualityRuleRecommendationRunFilterSchema = type({
  DataSource: type(DataSourceSchema).and(
    type('unknown').describe('Filter based on a specified data source (Glue table).'),
  ),
  'StartedBefore?': type(TimestampSchema).and(
    type('unknown').describe('Filter based on time for results started before provided time.'),
  ),
  'StartedAfter?': type(TimestampSchema).and(
    type('unknown').describe('Filter based on time for results started after provided time.'),
  ),
}).describe('A filter for listing data quality recommendation runs.')

export type DataQualityRuleRecommendationRunFilterSchema =
  typeof DataQualityRuleRecommendationRunFilterSchema.infer

export const ListDataQualityRuleRecommendationRunsRequestSchema = type({
  'Filter?': type(DataQualityRuleRecommendationRunFilterSchema).and(
    type('unknown').describe('The filter criteria.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A paginated token to offset the results.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
})

export type ListDataQualityRuleRecommendationRunsRequestSchema =
  typeof ListDataQualityRuleRecommendationRunsRequestSchema.infer

export const DataQualityRulesetEvaluationRunDescriptionSchema = type({
  'RunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique run identifier associated with this run.'),
  ),
  'Status?': type(TaskStatusTypeSchema).and(type('unknown').describe('The status for this run.')),
  'StartedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the run started.'),
  ),
  'DataSource?': type(DataSourceSchema).and(
    type('unknown').describe('The data source (an Glue table) associated with the run.'),
  ),
}).describe('Describes the result of a data quality ruleset evaluation run.')

export type DataQualityRulesetEvaluationRunDescriptionSchema =
  typeof DataQualityRulesetEvaluationRunDescriptionSchema.infer

export const DataQualityRulesetEvaluationRunListSchema = type(
  DataQualityRulesetEvaluationRunDescriptionSchema,
).array()

export type DataQualityRulesetEvaluationRunListSchema =
  typeof DataQualityRulesetEvaluationRunListSchema.infer

export const ListDataQualityRulesetEvaluationRunsResponseSchema = type({
  'Runs?': type(DataQualityRulesetEvaluationRunListSchema).and(
    type('unknown').describe(
      'A list of <code>DataQualityRulesetEvaluationRunDescription</code> objects representing data quality ruleset runs.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A pagination token, if more results are available.'),
  ),
})

export type ListDataQualityRulesetEvaluationRunsResponseSchema =
  typeof ListDataQualityRulesetEvaluationRunsResponseSchema.infer

export const DataQualityRulesetEvaluationRunFilterSchema = type({
  DataSource: type(DataSourceSchema).and(
    type('unknown').describe(
      'Filter based on a data source (an Glue table) associated with the run.',
    ),
  ),
  'StartedBefore?': type(TimestampSchema).and(
    type('unknown').describe('Filter results by runs that started before this time.'),
  ),
  'StartedAfter?': type(TimestampSchema).and(
    type('unknown').describe('Filter results by runs that started after this time.'),
  ),
}).describe('The filter criteria.')

export type DataQualityRulesetEvaluationRunFilterSchema =
  typeof DataQualityRulesetEvaluationRunFilterSchema.infer

export const ListDataQualityRulesetEvaluationRunsRequestSchema = type({
  'Filter?': type(DataQualityRulesetEvaluationRunFilterSchema).and(
    type('unknown').describe('The filter criteria.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A paginated token to offset the results.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
})

export type ListDataQualityRulesetEvaluationRunsRequestSchema =
  typeof ListDataQualityRulesetEvaluationRunsRequestSchema.infer

export const DataQualityRulesetListDetailsSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the data quality ruleset.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the data quality ruleset.'),
  ),
  'CreatedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the data quality ruleset was created.'),
  ),
  'LastModifiedOn?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the data quality ruleset was last modified.'),
  ),
  'TargetTable?': type(DataQualityTargetTableSchema).and(
    type('unknown').describe('An object representing an Glue table.'),
  ),
  'RecommendationRunId?': type(HashStringSchema).and(
    type('unknown').describe(
      'When a ruleset was created from a recommendation run, this run ID is generated to link the two together.',
    ),
  ),
  'RuleCount?': type(NullableIntegerSchema).and(
    type('unknown').describe('The number of rules in the ruleset.'),
  ),
}).describe('Describes a data quality ruleset returned by <code>GetDataQualityRuleset</code>.')

export type DataQualityRulesetListDetailsSchema = typeof DataQualityRulesetListDetailsSchema.infer

export const DataQualityRulesetListSchema = type(DataQualityRulesetListDetailsSchema).array()

export type DataQualityRulesetListSchema = typeof DataQualityRulesetListSchema.infer

export const ListDataQualityRulesetsResponseSchema = type({
  'Rulesets?': type(DataQualityRulesetListSchema).and(
    type('unknown').describe('A paginated list of rulesets for the specified list of Glue tables.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A pagination token, if more results are available.'),
  ),
})

export type ListDataQualityRulesetsResponseSchema =
  typeof ListDataQualityRulesetsResponseSchema.infer

export const DataQualityRulesetFilterCriteriaSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the ruleset filter criteria.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The description of the ruleset filter criteria.'),
  ),
  'CreatedBefore?': type(TimestampSchema).and(
    type('unknown').describe('Filter on rulesets created before this date.'),
  ),
  'CreatedAfter?': type(TimestampSchema).and(
    type('unknown').describe('Filter on rulesets created after this date.'),
  ),
  'LastModifiedBefore?': type(TimestampSchema).and(
    type('unknown').describe('Filter on rulesets last modified before this date.'),
  ),
  'LastModifiedAfter?': type(TimestampSchema).and(
    type('unknown').describe('Filter on rulesets last modified after this date.'),
  ),
  'TargetTable?': type(DataQualityTargetTableSchema).and(
    type('unknown').describe('The name and database name of the target table.'),
  ),
}).describe('The criteria used to filter data quality rulesets.')

export type DataQualityRulesetFilterCriteriaSchema =
  typeof DataQualityRulesetFilterCriteriaSchema.infer

export const ListDataQualityRulesetsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A paginated token to offset the results.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'Filter?': type(DataQualityRulesetFilterCriteriaSchema).and(
    type('unknown').describe('The filter criteria. '),
  ),
  'Tags?': type(TagsMapSchema).and(type('unknown').describe('A list of key-value pair tags.')),
})

export type ListDataQualityRulesetsRequestSchema = typeof ListDataQualityRulesetsRequestSchema.infer

export const DevEndpointNameListSchema = type(NameStringSchema).array()

export type DevEndpointNameListSchema = typeof DevEndpointNameListSchema.infer

export const ListDevEndpointsResponseSchema = type({
  'DevEndpointNames?': type(DevEndpointNameListSchema).and(
    type('unknown').describe(
      'The names of all the <code>DevEndpoint</code>s in the account, or the <code>DevEndpoint</code>s with the specified tags.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A continuation token, if the returned list does not contain the last metric available.',
    ),
  ),
})

export type ListDevEndpointsResponseSchema = typeof ListDevEndpointsResponseSchema.infer

export const ListDevEndpointsRequestSchema = type({
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation request.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of a list to return.'),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe('Specifies to return only these tagged resources.'),
  ),
})

export type ListDevEndpointsRequestSchema = typeof ListDevEndpointsRequestSchema.infer

export const ListJobsResponseSchema = type({
  'JobNames?': type(JobNameListSchema).and(
    type('unknown').describe(
      'The names of all jobs in the account, or the jobs with the specified tags.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A continuation token, if the returned list does not contain the last metric available.',
    ),
  ),
})

export type ListJobsResponseSchema = typeof ListJobsResponseSchema.infer

export const ListJobsRequestSchema = type({
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation request.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of a list to return.'),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe('Specifies to return only these tagged resources.'),
  ),
})

export type ListJobsRequestSchema = typeof ListJobsRequestSchema.infer

export const TransformIdListSchema = type(HashStringSchema).array()

export type TransformIdListSchema = typeof TransformIdListSchema.infer

export const ListMLTransformsResponseSchema = type({
  TransformIds: type(TransformIdListSchema).and(
    type('unknown').describe(
      'The identifiers of all the machine learning transforms in the account, or the machine learning transforms with the specified tags.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A continuation token, if the returned list does not contain the last metric available.',
    ),
  ),
})

export type ListMLTransformsResponseSchema = typeof ListMLTransformsResponseSchema.infer

export const ListMLTransformsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation request.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of a list to return.'),
  ),
  'Filter?': type(TransformFilterCriteriaSchema).and(
    type('unknown').describe(
      'A <code>TransformFilterCriteria</code> used to filter the machine learning transforms.',
    ),
  ),
  'Sort?': type(TransformSortCriteriaSchema).and(
    type('unknown').describe(
      'A <code>TransformSortCriteria</code> used to sort the machine learning transforms.',
    ),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe('Specifies to return only these tagged resources.'),
  ),
})

export type ListMLTransformsRequestSchema = typeof ListMLTransformsRequestSchema.infer

export const RegistryListItemSchema = type({
  'RegistryName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the registry.'),
  ),
  'RegistryArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the registry.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the registry.'),
  ),
  'Status?': type(RegistryStatusSchema).and(
    type('unknown').describe('The status of the registry.'),
  ),
  'CreatedTime?': type(CreatedTimestampSchema).and(
    type('unknown').describe('The data the registry was created.'),
  ),
  'UpdatedTime?': type(UpdatedTimestampSchema).and(
    type('unknown').describe('The date the registry was updated.'),
  ),
}).describe('A structure containing the details for a registry.')

export type RegistryListItemSchema = typeof RegistryListItemSchema.infer

export const RegistryListDefinitionSchema = type(RegistryListItemSchema).array()

export type RegistryListDefinitionSchema = typeof RegistryListDefinitionSchema.infer

export const SchemaRegistryTokenStringSchema = type('string')

export type SchemaRegistryTokenStringSchema = typeof SchemaRegistryTokenStringSchema.infer

export const ListRegistriesResponseSchema = type({
  'Registries?': type(RegistryListDefinitionSchema).and(
    type('unknown').describe(
      'An array of <code>RegistryDetailedListItem</code> objects containing minimal details of each registry.',
    ),
  ),
  'NextToken?': type(SchemaRegistryTokenStringSchema).and(
    type('unknown').describe(
      'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
    ),
  ),
})

export type ListRegistriesResponseSchema = typeof ListRegistriesResponseSchema.infer

export const MaxResultsNumberSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultsNumberSchema = typeof MaxResultsNumberSchema.infer

export const ListRegistriesInputSchema = type({
  'MaxResults?': type(MaxResultsNumberSchema).and(
    type('unknown').describe(
      'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
    ),
  ),
  'NextToken?': type(SchemaRegistryTokenStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
})

export type ListRegistriesInputSchema = typeof ListRegistriesInputSchema.infer

export const SchemaVersionListItemSchema = type({
  'SchemaArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schema.'),
  ),
  'SchemaVersionId?': type(SchemaVersionIdStringSchema).and(
    type('unknown').describe('The unique identifier of the schema version.'),
  ),
  'VersionNumber?': type(VersionLongNumberSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
  'Status?': type(SchemaVersionStatusSchema).and(
    type('unknown').describe('The status of the schema version.'),
  ),
  'CreatedTime?': type(CreatedTimestampSchema).and(
    type('unknown').describe('The date and time the schema version was created.'),
  ),
}).describe('An object containing the details about a schema version.')

export type SchemaVersionListItemSchema = typeof SchemaVersionListItemSchema.infer

export const SchemaVersionListSchema = type(SchemaVersionListItemSchema).array()

export type SchemaVersionListSchema = typeof SchemaVersionListSchema.infer

export const ListSchemaVersionsResponseSchema = type({
  'Schemas?': type(SchemaVersionListSchema).and(
    type('unknown').describe(
      'An array of <code>SchemaVersionList</code> objects containing details of each schema version.',
    ),
  ),
  'NextToken?': type(SchemaRegistryTokenStringSchema).and(
    type('unknown').describe(
      'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
    ),
  ),
})

export type ListSchemaVersionsResponseSchema = typeof ListSchemaVersionsResponseSchema.infer

export const ListSchemaVersionsInputSchema = type({
  SchemaId: type(SchemaIdSchema).and(
    type('unknown').describe(
      '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
    ),
  ),
  'MaxResults?': type(MaxResultsNumberSchema).and(
    type('unknown').describe(
      'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
    ),
  ),
  'NextToken?': type(SchemaRegistryTokenStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
})

export type ListSchemaVersionsInputSchema = typeof ListSchemaVersionsInputSchema.infer

export const SchemaListItemSchema = type({
  'RegistryName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('the name of the registry where the schema resides.'),
  ),
  'SchemaName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the schema.'),
  ),
  'SchemaArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the schema.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description for the schema.'),
  ),
  'SchemaStatus?': type(SchemaStatusSchema).and(
    type('unknown').describe('The status of the schema.'),
  ),
  'CreatedTime?': type(CreatedTimestampSchema).and(
    type('unknown').describe('The date and time that a schema was created.'),
  ),
  'UpdatedTime?': type(UpdatedTimestampSchema).and(
    type('unknown').describe('The date and time that a schema was updated.'),
  ),
}).describe('An object that contains minimal details for a schema.')

export type SchemaListItemSchema = typeof SchemaListItemSchema.infer

export const SchemaListDefinitionSchema = type(SchemaListItemSchema).array()

export type SchemaListDefinitionSchema = typeof SchemaListDefinitionSchema.infer

export const ListSchemasResponseSchema = type({
  'Schemas?': type(SchemaListDefinitionSchema).and(
    type('unknown').describe(
      'An array of <code>SchemaListItem</code> objects containing details of each schema.',
    ),
  ),
  'NextToken?': type(SchemaRegistryTokenStringSchema).and(
    type('unknown').describe(
      'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
    ),
  ),
})

export type ListSchemasResponseSchema = typeof ListSchemasResponseSchema.infer

export const ListSchemasInputSchema = type({
  'RegistryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
    ),
  ),
  'MaxResults?': type(MaxResultsNumberSchema).and(
    type('unknown').describe(
      'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
    ),
  ),
  'NextToken?': type(SchemaRegistryTokenStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
})

export type ListSchemasInputSchema = typeof ListSchemasInputSchema.infer

export const SessionIdListSchema = type(NameStringSchema).array()

export type SessionIdListSchema = typeof SessionIdListSchema.infer

export const SessionListSchema = type(SessionSchema).array()

export type SessionListSchema = typeof SessionListSchema.infer

export const OrchestrationTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 400000 || ctx.mustBe('at most 400000 characters'),
)

export type OrchestrationTokenSchema = typeof OrchestrationTokenSchema.infer

export const ListSessionsResponseSchema = type({
  'Ids?': type(SessionIdListSchema).and(
    type('unknown').describe('Returns the ID of the session. '),
  ),
  'Sessions?': type(SessionListSchema).and(
    type('unknown').describe('Returns the session object. '),
  ),
  'NextToken?': type(OrchestrationTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more result. ',
    ),
  ),
})

export type ListSessionsResponseSchema = typeof ListSessionsResponseSchema.infer

export const ListSessionsRequestSchema = type({
  'NextToken?': type(OrchestrationTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more result. ',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results. '),
  ),
  'Tags?': type(TagsMapSchema).and(type('unknown').describe('Tags belonging to the session. ')),
  'RequestOrigin?': type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The origin of the request. '),
  ),
})

export type ListSessionsRequestSchema = typeof ListSessionsRequestSchema.infer

export const StatementListSchema = type(StatementSchema).array()

export type StatementListSchema = typeof StatementListSchema.infer

export const ListStatementsResponseSchema = type({
  'Statements?': type(StatementListSchema).and(
    type('unknown').describe('Returns the list of statements.'),
  ),
  'NextToken?': type(OrchestrationTokenSchema).and(
    type('unknown').describe('A continuation token, if not all statements have yet been returned.'),
  ),
})

export type ListStatementsResponseSchema = typeof ListStatementsResponseSchema.infer

export const ListStatementsRequestSchema = type({
  SessionId: type(NameStringSchema).and(
    type('unknown').describe('The Session ID of the statements.'),
  ),
  'RequestOrigin?': type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The origin of the request to list statements.'),
  ),
  'NextToken?': type(OrchestrationTokenSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
})

export type ListStatementsRequestSchema = typeof ListStatementsRequestSchema.infer

export const ListTriggersResponseSchema = type({
  'TriggerNames?': type(TriggerNameListSchema).and(
    type('unknown').describe(
      'The names of all triggers in the account, or the triggers with the specified tags.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A continuation token, if the returned list does not contain the last metric available.',
    ),
  ),
})

export type ListTriggersResponseSchema = typeof ListTriggersResponseSchema.infer

export const ListTriggersRequestSchema = type({
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation request.'),
  ),
  'DependentJobName?': type(NameStringSchema).and(
    type('unknown').describe(
      ' The name of the job for which to retrieve triggers. The trigger that can start this job is returned. If there is no such trigger, all triggers are returned.',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of a list to return.'),
  ),
  'Tags?': type(TagsMapSchema).and(
    type('unknown').describe('Specifies to return only these tagged resources.'),
  ),
})

export type ListTriggersRequestSchema = typeof ListTriggersRequestSchema.infer

export const ListWorkflowsResponseSchema = type({
  'Workflows?': type(WorkflowNamesSchema).and(
    type('unknown').describe('List of names of workflows in the account.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('A continuation token, if not all workflow names have been returned.'),
  ),
})

export type ListWorkflowsResponseSchema = typeof ListWorkflowsResponseSchema.infer

export const ListWorkflowsRequestSchema = type({
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation request.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of a list to return.'),
  ),
})

export type ListWorkflowsRequestSchema = typeof ListWorkflowsRequestSchema.infer

export const PutDataCatalogEncryptionSettingsResponseSchema = type({})

export type PutDataCatalogEncryptionSettingsResponseSchema =
  typeof PutDataCatalogEncryptionSettingsResponseSchema.infer

export const PutDataCatalogEncryptionSettingsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog to set the security configuration for. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DataCatalogEncryptionSettings: type(DataCatalogEncryptionSettingsSchema).and(
    type('unknown').describe('The security configuration to set.'),
  ),
})

export type PutDataCatalogEncryptionSettingsRequestSchema =
  typeof PutDataCatalogEncryptionSettingsRequestSchema.infer

export const PutResourcePolicyResponseSchema = type({
  'PolicyHash?': type(HashStringSchema).and(
    type('unknown').describe(
      'A hash of the policy that has just been set. This must be included in a subsequent call that overwrites or updates this policy.',
    ),
  ),
})

export type PutResourcePolicyResponseSchema = typeof PutResourcePolicyResponseSchema.infer

export const ExistConditionSchema = type("'MUST_EXIST' | 'NOT_EXIST' | 'NONE'")

export type ExistConditionSchema = typeof ExistConditionSchema.infer

export const EnableHybridValuesSchema = type("'TRUE' | 'FALSE'")

export type EnableHybridValuesSchema = typeof EnableHybridValuesSchema.infer

export const PutResourcePolicyRequestSchema = type({
  PolicyInJson: type(PolicyJsonStringSchema).and(
    type('unknown').describe('Contains the policy document to set, in JSON format.'),
  ),
  'ResourceArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('Do not use. For internal use only.'),
  ),
  'PolicyHashCondition?': type(HashStringSchema).and(
    type('unknown').describe(
      'The hash value returned when the previous policy was set using <code>PutResourcePolicy</code>. Its purpose is to prevent concurrent modifications of a policy. Do not use this parameter if no previous policy has been set.',
    ),
  ),
  'PolicyExistsCondition?': type(ExistConditionSchema).and(
    type('unknown').describe(
      'A value of <code>MUST_EXIST</code> is used to update a policy. A value of <code>NOT_EXIST</code> is used to create a new policy. If a value of <code>NONE</code> or a null value is used, the call does not depend on the existence of a policy.',
    ),
  ),
  'EnableHybrid?': type(EnableHybridValuesSchema).and(
    type('unknown').describe(
      "<p>If <code>'TRUE'</code>, indicates that you are using both methods to grant cross-account access to Data Catalog resources:</p> <ul> <li> <p>By directly updating the resource policy with <code>PutResourePolicy</code> </p> </li> <li> <p>By using the <b>Grant permissions</b> command on the Amazon Web Services Management Console.</p> </li> </ul> <p>Must be set to <code>'TRUE'</code> if you have already used the Management Console to grant cross-account access, otherwise the call fails. Default is 'FALSE'.</p>",
    ),
  ),
})

export type PutResourcePolicyRequestSchema = typeof PutResourcePolicyRequestSchema.infer

export const MetadataKeyStringSchema = type('string')
  .and(/[a-zA-Z0-9+-=._.\/@]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type MetadataKeyStringSchema = typeof MetadataKeyStringSchema.infer

export const MetadataValueStringSchema = type('string')
  .and(/[a-zA-Z0-9+-=._.\/@]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MetadataValueStringSchema = typeof MetadataValueStringSchema.infer

export const PutSchemaVersionMetadataResponseSchema = type({
  'SchemaArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the schema.'),
  ),
  'SchemaName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name for the schema.'),
  ),
  'RegistryName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name for the registry.'),
  ),
  'LatestVersion?': type(LatestSchemaVersionBooleanSchema).and(
    type('unknown').describe('The latest version of the schema.'),
  ),
  'VersionNumber?': type(VersionLongNumberSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
  'SchemaVersionId?': type(SchemaVersionIdStringSchema).and(
    type('unknown').describe('The unique version ID of the schema version.'),
  ),
  'MetadataKey?': type(MetadataKeyStringSchema).and(type('unknown').describe('The metadata key.')),
  'MetadataValue?': type(MetadataValueStringSchema).and(
    type('unknown').describe('The value of the metadata key.'),
  ),
})

export type PutSchemaVersionMetadataResponseSchema =
  typeof PutSchemaVersionMetadataResponseSchema.infer

export const MetadataKeyValuePairSchema = type({
  'MetadataKey?': type(MetadataKeyStringSchema).and(type('unknown').describe('A metadata key.')),
  'MetadataValue?': type(MetadataValueStringSchema).and(
    type('unknown').describe('A metadata key’s corresponding value.'),
  ),
}).describe('A structure containing a key value pair for metadata.')

export type MetadataKeyValuePairSchema = typeof MetadataKeyValuePairSchema.infer

export const PutSchemaVersionMetadataInputSchema = type({
  'SchemaId?': type(SchemaIdSchema).and(type('unknown').describe('The unique ID for the schema.')),
  'SchemaVersionNumber?': type(SchemaVersionNumberSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
  'SchemaVersionId?': type(SchemaVersionIdStringSchema).and(
    type('unknown').describe('The unique version ID of the schema version.'),
  ),
  MetadataKeyValue: type(MetadataKeyValuePairSchema).and(
    type('unknown').describe("The metadata key's corresponding value."),
  ),
})

export type PutSchemaVersionMetadataInputSchema = typeof PutSchemaVersionMetadataInputSchema.infer

export const PutWorkflowRunPropertiesResponseSchema = type({})

export type PutWorkflowRunPropertiesResponseSchema =
  typeof PutWorkflowRunPropertiesResponseSchema.infer

export const PutWorkflowRunPropertiesRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('Name of the workflow which was run.')),
  RunId: type(IdStringSchema).and(
    type('unknown').describe(
      'The ID of the workflow run for which the run properties should be updated.',
    ),
  ),
  RunProperties: type(WorkflowRunPropertiesSchema).and(
    type('unknown').describe('The properties to put for the specified run.'),
  ),
})

export type PutWorkflowRunPropertiesRequestSchema =
  typeof PutWorkflowRunPropertiesRequestSchema.infer

export const OtherMetadataValueListItemSchema = type({
  'MetadataValue?': type(MetadataValueStringSchema).and(
    type('unknown').describe(
      'The metadata key’s corresponding value for the other metadata belonging to the same metadata key.',
    ),
  ),
  'CreatedTime?': type(CreatedTimestampSchema).and(
    type('unknown').describe('The time at which the entry was created.'),
  ),
}).describe(
  'A structure containing other metadata for a schema version belonging to the same metadata key.',
)

export type OtherMetadataValueListItemSchema = typeof OtherMetadataValueListItemSchema.infer

export const OtherMetadataValueListSchema = type(OtherMetadataValueListItemSchema).array()

export type OtherMetadataValueListSchema = typeof OtherMetadataValueListSchema.infer

export const MetadataInfoSchema = type({
  'MetadataValue?': type(MetadataValueStringSchema).and(
    type('unknown').describe('The metadata key’s corresponding value.'),
  ),
  'CreatedTime?': type(CreatedTimestampSchema).and(
    type('unknown').describe('The time at which the entry was created.'),
  ),
  'OtherMetadataValueList?': type(OtherMetadataValueListSchema).and(
    type('unknown').describe('Other metadata belonging to the same metadata key.'),
  ),
}).describe('A structure containing metadata information for a schema version.')

export type MetadataInfoSchema = typeof MetadataInfoSchema.infer

export const MetadataInfoMapSchema = type({ '[string]': MetadataInfoSchema })

export type MetadataInfoMapSchema = typeof MetadataInfoMapSchema.infer

export const QuerySchemaVersionMetadataResponseSchema = type({
  'MetadataInfoMap?': type(MetadataInfoMapSchema).and(
    type('unknown').describe('A map of a metadata key and associated values.'),
  ),
  'SchemaVersionId?': type(SchemaVersionIdStringSchema).and(
    type('unknown').describe('The unique version ID of the schema version.'),
  ),
  'NextToken?': type(SchemaRegistryTokenStringSchema).and(
    type('unknown').describe(
      'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
    ),
  ),
})

export type QuerySchemaVersionMetadataResponseSchema =
  typeof QuerySchemaVersionMetadataResponseSchema.infer

export const MetadataListSchema = type(MetadataKeyValuePairSchema).array()

export type MetadataListSchema = typeof MetadataListSchema.infer

export const QuerySchemaVersionMetadataMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
)

export type QuerySchemaVersionMetadataMaxResultsSchema =
  typeof QuerySchemaVersionMetadataMaxResultsSchema.infer

export const QuerySchemaVersionMetadataInputSchema = type({
  'SchemaId?': type(SchemaIdSchema).and(
    type('unknown').describe(
      'A wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
    ),
  ),
  'SchemaVersionNumber?': type(SchemaVersionNumberSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
  'SchemaVersionId?': type(SchemaVersionIdStringSchema).and(
    type('unknown').describe('The unique version ID of the schema version.'),
  ),
  'MetadataList?': type(MetadataListSchema).and(
    type('unknown').describe(
      'Search key-value pairs for metadata, if they are not provided all the metadata information will be fetched.',
    ),
  ),
  'MaxResults?': type(QuerySchemaVersionMetadataMaxResultsSchema).and(
    type('unknown').describe(
      'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
    ),
  ),
  'NextToken?': type(SchemaRegistryTokenStringSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
})

export type QuerySchemaVersionMetadataInputSchema =
  typeof QuerySchemaVersionMetadataInputSchema.infer

export const RegisterSchemaVersionResponseSchema = type({
  'SchemaVersionId?': type(SchemaVersionIdStringSchema).and(
    type('unknown').describe('The unique ID that represents the version of this schema.'),
  ),
  'VersionNumber?': type(VersionLongNumberSchema).and(
    type('unknown').describe(
      'The version of this schema (for sync flow only, in case this is the first version).',
    ),
  ),
  'Status?': type(SchemaVersionStatusSchema).and(
    type('unknown').describe('The status of the schema version.'),
  ),
})

export type RegisterSchemaVersionResponseSchema = typeof RegisterSchemaVersionResponseSchema.infer

export const RegisterSchemaVersionInputSchema = type({
  SchemaId: type(SchemaIdSchema).and(
    type('unknown').describe(
      '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
    ),
  ),
  SchemaDefinition: type(SchemaDefinitionStringSchema).and(
    type('unknown').describe(
      'The schema definition using the <code>DataFormat</code> setting for the <code>SchemaName</code>.',
    ),
  ),
})

export type RegisterSchemaVersionInputSchema = typeof RegisterSchemaVersionInputSchema.infer

export const RemoveSchemaVersionMetadataResponseSchema = type({
  'SchemaArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schema.'),
  ),
  'SchemaName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the schema.'),
  ),
  'RegistryName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the registry.'),
  ),
  'LatestVersion?': type(LatestSchemaVersionBooleanSchema).and(
    type('unknown').describe('The latest version of the schema.'),
  ),
  'VersionNumber?': type(VersionLongNumberSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
  'SchemaVersionId?': type(SchemaVersionIdStringSchema).and(
    type('unknown').describe('The version ID for the schema version.'),
  ),
  'MetadataKey?': type(MetadataKeyStringSchema).and(type('unknown').describe('The metadata key.')),
  'MetadataValue?': type(MetadataValueStringSchema).and(
    type('unknown').describe('The value of the metadata key.'),
  ),
})

export type RemoveSchemaVersionMetadataResponseSchema =
  typeof RemoveSchemaVersionMetadataResponseSchema.infer

export const RemoveSchemaVersionMetadataInputSchema = type({
  'SchemaId?': type(SchemaIdSchema).and(
    type('unknown').describe(
      'A wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
    ),
  ),
  'SchemaVersionNumber?': type(SchemaVersionNumberSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
  'SchemaVersionId?': type(SchemaVersionIdStringSchema).and(
    type('unknown').describe('The unique version ID of the schema version.'),
  ),
  MetadataKeyValue: type(MetadataKeyValuePairSchema).and(
    type('unknown').describe('The value of the metadata key.'),
  ),
})

export type RemoveSchemaVersionMetadataInputSchema =
  typeof RemoveSchemaVersionMetadataInputSchema.infer

export const ResetJobBookmarkResponseSchema = type({
  'JobBookmarkEntry?': type(JobBookmarkEntrySchema).and(
    type('unknown').describe('The reset bookmark entry.'),
  ),
})

export type ResetJobBookmarkResponseSchema = typeof ResetJobBookmarkResponseSchema.infer

export const ResetJobBookmarkRequestSchema = type({
  JobName: type(JobNameSchema).and(type('unknown').describe('The name of the job in question.')),
  'RunId?': type(RunIdSchema).and(
    type('unknown').describe('The unique run identifier associated with this job run.'),
  ),
})

export type ResetJobBookmarkRequestSchema = typeof ResetJobBookmarkRequestSchema.infer

export const NodeIdListSchema = type(NameStringSchema).array()

export type NodeIdListSchema = typeof NodeIdListSchema.infer

export const ResumeWorkflowRunResponseSchema = type({
  'RunId?': type(IdStringSchema).and(
    type('unknown').describe(
      'The new ID assigned to the resumed workflow run. Each resume of a workflow run will have a new run ID.',
    ),
  ),
  'NodeIds?': type(NodeIdListSchema).and(
    type('unknown').describe('A list of the node IDs for the nodes that were actually restarted.'),
  ),
})

export type ResumeWorkflowRunResponseSchema = typeof ResumeWorkflowRunResponseSchema.infer

export const ResumeWorkflowRunRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the workflow to resume.')),
  RunId: type(IdStringSchema).and(
    type('unknown').describe('The ID of the workflow run to resume.'),
  ),
  NodeIds: type(NodeIdListSchema).and(
    type('unknown').describe(
      'A list of the node IDs for the nodes you want to restart. The nodes that are to be restarted must have a run attempt in the original run.',
    ),
  ),
})

export type ResumeWorkflowRunRequestSchema = typeof ResumeWorkflowRunRequestSchema.infer

export const ConcurrentRunsExceededExceptionSchema = type('unknown')

export type ConcurrentRunsExceededExceptionSchema =
  typeof ConcurrentRunsExceededExceptionSchema.infer

export const IllegalWorkflowStateExceptionSchema = type('unknown')

export type IllegalWorkflowStateExceptionSchema = typeof IllegalWorkflowStateExceptionSchema.infer

export const RunStatementResponseSchema = type({
  'Id?': type(IntegerValueSchema).and(
    type('unknown').describe('Returns the Id of the statement that was run.'),
  ),
})

export type RunStatementResponseSchema = typeof RunStatementResponseSchema.infer

export const OrchestrationStatementCodeStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 68000 || ctx.mustBe('at most 68000 characters'),
)

export type OrchestrationStatementCodeStringSchema =
  typeof OrchestrationStatementCodeStringSchema.infer

export const RunStatementRequestSchema = type({
  SessionId: type(NameStringSchema).and(
    type('unknown').describe('The Session Id of the statement to be run.'),
  ),
  Code: type(OrchestrationStatementCodeStringSchema).and(
    type('unknown').describe('The statement code to be run.'),
  ),
  'RequestOrigin?': type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The origin of the request.'),
  ),
})

export type RunStatementRequestSchema = typeof RunStatementRequestSchema.infer

export const SearchTablesResponseSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, present if the current list segment is not the last.',
    ),
  ),
  'TableList?': type(TableListSchema).and(
    type('unknown').describe(
      'A list of the requested <code>Table</code> objects. The <code>SearchTables</code> response returns only the tables that you have access to.',
    ),
  ),
})

export type SearchTablesResponseSchema = typeof SearchTablesResponseSchema.infer

export const ComparatorSchema = type(
  "'EQUALS' | 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_EQUALS' | 'LESS_THAN_EQUALS'",
)

export type ComparatorSchema = typeof ComparatorSchema.infer

export const PropertyPredicateSchema = type({
  'Key?': type(ValueStringSchema).and(type('unknown').describe('The key of the property.')),
  'Value?': type(ValueStringSchema).and(type('unknown').describe('The value of the property.')),
  'Comparator?': type(ComparatorSchema).and(
    type('unknown').describe('The comparator used to compare this property to others.'),
  ),
}).describe('Defines a property predicate.')

export type PropertyPredicateSchema = typeof PropertyPredicateSchema.infer

export const SearchPropertyPredicatesSchema = type(PropertyPredicateSchema).array()

export type SearchPropertyPredicatesSchema = typeof SearchPropertyPredicatesSchema.infer

export const SortSchema = type("'ASC' | 'DESC'")

export type SortSchema = typeof SortSchema.infer

export const SortCriterionSchema = type({
  'FieldName?': type(ValueStringSchema).and(
    type('unknown').describe('The name of the field on which to sort.'),
  ),
  'Sort?': type(SortSchema).and(type('unknown').describe('An ascending or descending sort.')),
}).describe('Specifies a field to sort by and a sort order.')

export type SortCriterionSchema = typeof SortCriterionSchema.infer

export const SortCriteriaSchema = type(type(SortCriterionSchema).array()).and(
  type('0 <= unknown[] <= 1'),
)

export type SortCriteriaSchema = typeof SortCriteriaSchema.infer

export const SearchTablesRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'A unique identifier, consisting of <code> <i>account_id</i> </code>.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, included if this is a continuation call.'),
  ),
  'Filters?': type(SearchPropertyPredicatesSchema).and(
    type('unknown').describe(
      '<p>A list of key-value pairs, and a comparator used to filter the search results. Returns all entities matching the predicate.</p> <p>The <code>Comparator</code> member of the <code>PropertyPredicate</code> struct is used only for time fields, and can be omitted for other field types. Also, when comparing string values, such as when <code>Key=Name</code>, a fuzzy match algorithm is used. The <code>Key</code> field (for example, the value of the <code>Name</code> field) is split on certain punctuation characters, for example, -, :, #, etc. into tokens. Then each token is exact-match compared with the <code>Value</code> member of <code>PropertyPredicate</code>. For example, if <code>Key=Name</code> and <code>Value=link</code>, tables named <code>customer-link</code> and <code>xx-link-yy</code> are returned, but <code>xxlinkyy</code> is not returned.</p>',
    ),
  ),
  'SearchText?': type(ValueStringSchema).and(
    type('unknown').describe(
      '<p>A string used for a text search.</p> <p>Specifying a value in quotes filters based on an exact match to the value.</p>',
    ),
  ),
  'SortCriteria?': type(SortCriteriaSchema).and(
    type('unknown').describe(
      'A list of criteria for sorting the results by a field name, in an ascending or descending order.',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of tables to return in a single response.'),
  ),
  'ResourceShareType?': type(ResourceShareTypeSchema).and(
    type('unknown').describe(
      '<p>Allows you to specify that you want to search the tables shared with your account. The allowable values are <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FOREIGN</code>, will search the tables shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will search the tables shared with your account, as well as the tables in yor local account. </p> </li> </ul>',
    ),
  ),
})

export type SearchTablesRequestSchema = typeof SearchTablesRequestSchema.infer

export const StartBlueprintRunResponseSchema = type({
  'RunId?': type(IdStringSchema).and(
    type('unknown').describe('The run ID for this blueprint run.'),
  ),
})

export type StartBlueprintRunResponseSchema = typeof StartBlueprintRunResponseSchema.infer

export const StartBlueprintRunRequestSchema = type({
  BlueprintName: type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The name of the blueprint.'),
  ),
  'Parameters?': type(BlueprintParametersSchema).and(
    type('unknown').describe(
      'Specifies the parameters as a <code>BlueprintParameters</code> object.',
    ),
  ),
  RoleArn: type(OrchestrationIAMRoleArnSchema).and(
    type('unknown').describe('Specifies the IAM role used to create the workflow.'),
  ),
})

export type StartBlueprintRunRequestSchema = typeof StartBlueprintRunRequestSchema.infer

export const IllegalBlueprintStateExceptionSchema = type('unknown')

export type IllegalBlueprintStateExceptionSchema = typeof IllegalBlueprintStateExceptionSchema.infer

export const StartCrawlerResponseSchema = type({})

export type StartCrawlerResponseSchema = typeof StartCrawlerResponseSchema.infer

export const StartCrawlerRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('Name of the crawler to start.')),
})

export type StartCrawlerRequestSchema = typeof StartCrawlerRequestSchema.infer

export const StartCrawlerScheduleResponseSchema = type({})

export type StartCrawlerScheduleResponseSchema = typeof StartCrawlerScheduleResponseSchema.infer

export const StartCrawlerScheduleRequestSchema = type({
  CrawlerName: type(NameStringSchema).and(
    type('unknown').describe('Name of the crawler to schedule.'),
  ),
})

export type StartCrawlerScheduleRequestSchema = typeof StartCrawlerScheduleRequestSchema.infer

export const SchedulerRunningExceptionSchema = type('unknown')

export type SchedulerRunningExceptionSchema = typeof SchedulerRunningExceptionSchema.infer

export const NoScheduleExceptionSchema = type('unknown')

export type NoScheduleExceptionSchema = typeof NoScheduleExceptionSchema.infer

export const StartDataQualityRuleRecommendationRunResponseSchema = type({
  'RunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique run identifier associated with this run.'),
  ),
})

export type StartDataQualityRuleRecommendationRunResponseSchema =
  typeof StartDataQualityRuleRecommendationRunResponseSchema.infer

export const StartDataQualityRuleRecommendationRunRequestSchema = type({
  DataSource: type(DataSourceSchema).and(
    type('unknown').describe('The data source (Glue table) associated with this run.'),
  ),
  Role: type(RoleStringSchema).and(
    type('unknown').describe('An IAM role supplied to encrypt the results of the run.'),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
    ),
  ),
  'CreatedRulesetName?': type(NameStringSchema).and(
    type('unknown').describe('A name for the ruleset.'),
  ),
  'ClientToken?': type(HashStringSchema).and(
    type('unknown').describe(
      'Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.',
    ),
  ),
})

export type StartDataQualityRuleRecommendationRunRequestSchema =
  typeof StartDataQualityRuleRecommendationRunRequestSchema.infer

export const StartDataQualityRulesetEvaluationRunResponseSchema = type({
  'RunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique run identifier associated with this run.'),
  ),
})

export type StartDataQualityRulesetEvaluationRunResponseSchema =
  typeof StartDataQualityRulesetEvaluationRunResponseSchema.infer

export const StartDataQualityRulesetEvaluationRunRequestSchema = type({
  DataSource: type(DataSourceSchema).and(
    type('unknown').describe('The data source (Glue table) associated with this run.'),
  ),
  Role: type(RoleStringSchema).and(
    type('unknown').describe('An IAM role supplied to encrypt the results of the run.'),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
    ),
  ),
  'ClientToken?': type(HashStringSchema).and(
    type('unknown').describe(
      'Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.',
    ),
  ),
  'AdditionalRunOptions?': type(DataQualityEvaluationRunAdditionalRunOptionsSchema).and(
    type('unknown').describe('Additional run options you can specify for an evaluation run.'),
  ),
  RulesetNames: type(RulesetNamesSchema).and(type('unknown').describe('A list of ruleset names.')),
  'AdditionalDataSources?': type(DataSourceMapSchema).and(
    type('unknown').describe(
      'A map of reference strings to additional data sources you can specify for an evaluation run.',
    ),
  ),
})

export type StartDataQualityRulesetEvaluationRunRequestSchema =
  typeof StartDataQualityRulesetEvaluationRunRequestSchema.infer

export const StartExportLabelsTaskRunResponseSchema = type({
  'TaskRunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique identifier for the task run.'),
  ),
})

export type StartExportLabelsTaskRunResponseSchema =
  typeof StartExportLabelsTaskRunResponseSchema.infer

export const StartExportLabelsTaskRunRequestSchema = type({
  TransformId: type(HashStringSchema).and(
    type('unknown').describe('The unique identifier of the machine learning transform.'),
  ),
  OutputS3Path: type(UriStringSchema).and(
    type('unknown').describe('The Amazon S3 path where you export the labels.'),
  ),
})

export type StartExportLabelsTaskRunRequestSchema =
  typeof StartExportLabelsTaskRunRequestSchema.infer

export const StartImportLabelsTaskRunResponseSchema = type({
  'TaskRunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique identifier for the task run.'),
  ),
})

export type StartImportLabelsTaskRunResponseSchema =
  typeof StartImportLabelsTaskRunResponseSchema.infer

export const StartImportLabelsTaskRunRequestSchema = type({
  TransformId: type(HashStringSchema).and(
    type('unknown').describe('The unique identifier of the machine learning transform.'),
  ),
  InputS3Path: type(UriStringSchema).and(
    type('unknown').describe(
      'The Amazon Simple Storage Service (Amazon S3) path from where you import the labels.',
    ),
  ),
  'ReplaceAllLabels?': type(ReplaceBooleanSchema).and(
    type('unknown').describe('Indicates whether to overwrite your existing labels.'),
  ),
})

export type StartImportLabelsTaskRunRequestSchema =
  typeof StartImportLabelsTaskRunRequestSchema.infer

export const StartJobRunResponseSchema = type({
  'JobRunId?': type(IdStringSchema).and(
    type('unknown').describe('The ID assigned to this job run.'),
  ),
})

export type StartJobRunResponseSchema = typeof StartJobRunResponseSchema.infer

export const StartJobRunRequestSchema = type({
  JobName: type(NameStringSchema).and(
    type('unknown').describe('The name of the job definition to use.'),
  ),
  'JobRunId?': type(IdStringSchema).and(
    type('unknown').describe('The ID of a previous <code>JobRun</code> to retry.'),
  ),
  'Arguments?': type(GenericMapSchema).and(
    type('unknown').describe(
      '<p>The job arguments associated with this run. For this job run, they replace the default arguments set in the job definition itself.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
    ),
  ),
  'AllocatedCapacity?': type(IntegerValueSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this JobRun. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      '<p>The <code>JobRun</code> timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. This value overrides the timeout value set in the parent job.</p> <p>Streaming jobs do not have a timeout. The default for non-streaming jobs is 2,880 minutes (48 hours).</p>',
    ),
  ),
  'MaxCapacity?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
    ),
  ),
  'SecurityConfiguration?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the <code>SecurityConfiguration</code> structure to be used with this job run.',
    ),
  ),
  'NotificationProperty?': type(NotificationPropertySchema).and(
    type('unknown').describe('Specifies configuration properties of a job run notification.'),
  ),
  'WorkerType?': type(WorkerTypeSchema).and(
    type('unknown').describe(
      '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
    ),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
    ),
  ),
  'ExecutionClass?': type(ExecutionClassSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
    ),
  ),
})

export type StartJobRunRequestSchema = typeof StartJobRunRequestSchema.infer

export const StartMLEvaluationTaskRunResponseSchema = type({
  'TaskRunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique identifier associated with this run.'),
  ),
})

export type StartMLEvaluationTaskRunResponseSchema =
  typeof StartMLEvaluationTaskRunResponseSchema.infer

export const StartMLEvaluationTaskRunRequestSchema = type({
  TransformId: type(HashStringSchema).and(
    type('unknown').describe('The unique identifier of the machine learning transform.'),
  ),
})

export type StartMLEvaluationTaskRunRequestSchema =
  typeof StartMLEvaluationTaskRunRequestSchema.infer

export const MLTransformNotReadyExceptionSchema = type('unknown')

export type MLTransformNotReadyExceptionSchema = typeof MLTransformNotReadyExceptionSchema.infer

export const StartMLLabelingSetGenerationTaskRunResponseSchema = type({
  'TaskRunId?': type(HashStringSchema).and(
    type('unknown').describe('The unique run identifier that is associated with this task run.'),
  ),
})

export type StartMLLabelingSetGenerationTaskRunResponseSchema =
  typeof StartMLLabelingSetGenerationTaskRunResponseSchema.infer

export const StartMLLabelingSetGenerationTaskRunRequestSchema = type({
  TransformId: type(HashStringSchema).and(
    type('unknown').describe('The unique identifier of the machine learning transform.'),
  ),
  OutputS3Path: type(UriStringSchema).and(
    type('unknown').describe(
      'The Amazon Simple Storage Service (Amazon S3) path where you generate the labeling set.',
    ),
  ),
})

export type StartMLLabelingSetGenerationTaskRunRequestSchema =
  typeof StartMLLabelingSetGenerationTaskRunRequestSchema.infer

export const StartTriggerResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the trigger that was started.'),
  ),
})

export type StartTriggerResponseSchema = typeof StartTriggerResponseSchema.infer

export const StartTriggerRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the trigger to start.')),
})

export type StartTriggerRequestSchema = typeof StartTriggerRequestSchema.infer

export const StartWorkflowRunResponseSchema = type({
  'RunId?': type(IdStringSchema).and(type('unknown').describe('An Id for the new run.')),
})

export type StartWorkflowRunResponseSchema = typeof StartWorkflowRunResponseSchema.infer

export const StartWorkflowRunRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the workflow to start.')),
  'RunProperties?': type(WorkflowRunPropertiesSchema).and(
    type('unknown').describe('The workflow run properties for the new workflow run.'),
  ),
})

export type StartWorkflowRunRequestSchema = typeof StartWorkflowRunRequestSchema.infer

export const StopCrawlerResponseSchema = type({})

export type StopCrawlerResponseSchema = typeof StopCrawlerResponseSchema.infer

export const StopCrawlerRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('Name of the crawler to stop.')),
})

export type StopCrawlerRequestSchema = typeof StopCrawlerRequestSchema.infer

export const CrawlerNotRunningExceptionSchema = type('unknown')

export type CrawlerNotRunningExceptionSchema = typeof CrawlerNotRunningExceptionSchema.infer

export const CrawlerStoppingExceptionSchema = type('unknown')

export type CrawlerStoppingExceptionSchema = typeof CrawlerStoppingExceptionSchema.infer

export const StopCrawlerScheduleResponseSchema = type({})

export type StopCrawlerScheduleResponseSchema = typeof StopCrawlerScheduleResponseSchema.infer

export const StopCrawlerScheduleRequestSchema = type({
  CrawlerName: type(NameStringSchema).and(
    type('unknown').describe('Name of the crawler whose schedule state to set.'),
  ),
})

export type StopCrawlerScheduleRequestSchema = typeof StopCrawlerScheduleRequestSchema.infer

export const SchedulerNotRunningExceptionSchema = type('unknown')

export type SchedulerNotRunningExceptionSchema = typeof SchedulerNotRunningExceptionSchema.infer

export const StopSessionResponseSchema = type({
  'Id?': type(NameStringSchema).and(
    type('unknown').describe('Returns the Id of the stopped session.'),
  ),
})

export type StopSessionResponseSchema = typeof StopSessionResponseSchema.infer

export const StopSessionRequestSchema = type({
  Id: type(NameStringSchema).and(type('unknown').describe('The ID of the session to be stopped.')),
  'RequestOrigin?': type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The origin of the request.'),
  ),
})

export type StopSessionRequestSchema = typeof StopSessionRequestSchema.infer

export const StopTriggerResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the trigger that was stopped.'),
  ),
})

export type StopTriggerResponseSchema = typeof StopTriggerResponseSchema.infer

export const StopTriggerRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the trigger to stop.')),
})

export type StopTriggerRequestSchema = typeof StopTriggerRequestSchema.infer

export const StopWorkflowRunResponseSchema = type({})

export type StopWorkflowRunResponseSchema = typeof StopWorkflowRunResponseSchema.infer

export const StopWorkflowRunRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the workflow to stop.')),
  RunId: type(IdStringSchema).and(type('unknown').describe('The ID of the workflow run to stop.')),
})

export type StopWorkflowRunRequestSchema = typeof StopWorkflowRunRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(GlueResourceArnSchema).and(
    type('unknown').describe(
      'The ARN of the Glue resource to which to add the tags. For more information about Glue resource ARNs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-common.html#aws-glue-api-regex-aws-glue-arn-id">Glue ARN string pattern</a>.',
    ),
  ),
  TagsToAdd: type(TagsMapSchema).and(type('unknown').describe('Tags to add to this resource.')),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const TagKeysListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagKeysListSchema = typeof TagKeysListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(GlueResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource from which to remove the tags.',
    ),
  ),
  TagsToRemove: type(TagKeysListSchema).and(
    type('unknown').describe('Tags to remove from this resource.'),
  ),
})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateBlueprintResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('Returns the name of the blueprint that was updated.'),
  ),
})

export type UpdateBlueprintResponseSchema = typeof UpdateBlueprintResponseSchema.infer

export const UpdateBlueprintRequestSchema = type({
  Name: type(OrchestrationNameStringSchema).and(
    type('unknown').describe('The name of the blueprint.'),
  ),
  'Description?': type(Generic512CharStringSchema).and(
    type('unknown').describe('A description of the blueprint.'),
  ),
  BlueprintLocation: type(OrchestrationS3LocationSchema).and(
    type('unknown').describe('Specifies a path in Amazon S3 where the blueprint is published.'),
  ),
})

export type UpdateBlueprintRequestSchema = typeof UpdateBlueprintRequestSchema.infer

export const UpdateClassifierResponseSchema = type({})

export type UpdateClassifierResponseSchema = typeof UpdateClassifierResponseSchema.infer

export const UpdateGrokClassifierRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the <code>GrokClassifier</code>.'),
  ),
  'Classification?': type(ClassificationSchema).and(
    type('unknown').describe(
      'An identifier of the data format that the classifier matches, such as Twitter, JSON, Omniture logs, Amazon CloudWatch Logs, and so on.',
    ),
  ),
  'GrokPattern?': type(GrokPatternSchema).and(
    type('unknown').describe('The grok pattern used by this classifier.'),
  ),
  'CustomPatterns?': type(CustomPatternsSchema).and(
    type('unknown').describe('Optional custom grok patterns used by this classifier.'),
  ),
}).describe('Specifies a grok classifier to update when passed to <code>UpdateClassifier</code>.')

export type UpdateGrokClassifierRequestSchema = typeof UpdateGrokClassifierRequestSchema.infer

export const UpdateXMLClassifierRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the classifier.')),
  'Classification?': type(ClassificationSchema).and(
    type('unknown').describe('An identifier of the data format that the classifier matches.'),
  ),
  'RowTag?': type(RowTagSchema).and(
    type('unknown').describe(
      'The XML tag designating the element that contains each record in an XML document being parsed. This cannot identify a self-closing element (closed by <code>/&gt;</code>). An empty row element that contains only attributes can be parsed as long as it ends with a closing tag (for example, <code>&lt;row item_a="A" item_b="B"&gt;&lt;/row&gt;</code> is okay, but <code>&lt;row item_a="A" item_b="B" /&gt;</code> is not).',
    ),
  ),
}).describe('Specifies an XML classifier to be updated.')

export type UpdateXMLClassifierRequestSchema = typeof UpdateXMLClassifierRequestSchema.infer

export const UpdateJsonClassifierRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the classifier.')),
  'JsonPath?': type(JsonPathSchema).and(
    type('unknown').describe(
      'A <code>JsonPath</code> string defining the JSON data for the classifier to classify. Glue supports a subset of JsonPath, as described in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html#custom-classifier-json">Writing JsonPath Custom Classifiers</a>.',
    ),
  ),
}).describe('Specifies a JSON classifier to be updated.')

export type UpdateJsonClassifierRequestSchema = typeof UpdateJsonClassifierRequestSchema.infer

export const UpdateCsvClassifierRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the classifier.')),
  'Delimiter?': type(CsvColumnDelimiterSchema).and(
    type('unknown').describe(
      'A custom symbol to denote what separates each column entry in the row.',
    ),
  ),
  'QuoteSymbol?': type(CsvQuoteSymbolSchema).and(
    type('unknown').describe(
      'A custom symbol to denote what combines content into a single column value. It must be different from the column delimiter.',
    ),
  ),
  'ContainsHeader?': type(CsvHeaderOptionSchema).and(
    type('unknown').describe('Indicates whether the CSV file contains a header.'),
  ),
  'Header?': type(CsvHeaderSchema).and(
    type('unknown').describe('A list of strings representing column names.'),
  ),
  'DisableValueTrimming?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Specifies not to trim values before identifying the type of column values. The default value is true.',
    ),
  ),
  'AllowSingleColumn?': type(NullableBooleanSchema).and(
    type('unknown').describe('Enables the processing of files that contain only one column.'),
  ),
  'CustomDatatypeConfigured?': type(NullableBooleanSchema).and(
    type('unknown').describe('Specifies the configuration of custom datatypes.'),
  ),
  'CustomDatatypes?': type(CustomDatatypesSchema).and(
    type('unknown').describe('Specifies a list of supported custom datatypes.'),
  ),
}).describe('Specifies a custom CSV classifier to be updated.')

export type UpdateCsvClassifierRequestSchema = typeof UpdateCsvClassifierRequestSchema.infer

export const UpdateClassifierRequestSchema = type({
  'GrokClassifier?': type(UpdateGrokClassifierRequestSchema).and(
    type('unknown').describe('A <code>GrokClassifier</code> object with updated fields.'),
  ),
  'XMLClassifier?': type(UpdateXMLClassifierRequestSchema).and(
    type('unknown').describe('An <code>XMLClassifier</code> object with updated fields.'),
  ),
  'JsonClassifier?': type(UpdateJsonClassifierRequestSchema).and(
    type('unknown').describe('A <code>JsonClassifier</code> object with updated fields.'),
  ),
  'CsvClassifier?': type(UpdateCsvClassifierRequestSchema).and(
    type('unknown').describe('A <code>CsvClassifier</code> object with updated fields.'),
  ),
})

export type UpdateClassifierRequestSchema = typeof UpdateClassifierRequestSchema.infer

export const VersionMismatchExceptionSchema = type('unknown')

export type VersionMismatchExceptionSchema = typeof VersionMismatchExceptionSchema.infer

export const ColumnStatisticsErrorSchema = type({
  'ColumnStatistics?': type(ColumnStatisticsSchema).and(
    type('unknown').describe('The <code>ColumnStatistics</code> of the column.'),
  ),
  'Error?': type(ErrorDetailSchema).and(
    type('unknown').describe('An error message with the reason for the failure of an operation.'),
  ),
}).describe(
  'Encapsulates a <code>ColumnStatistics</code> object that failed and the reason for failure.',
)

export type ColumnStatisticsErrorSchema = typeof ColumnStatisticsErrorSchema.infer

export const ColumnStatisticsErrorsSchema = type(ColumnStatisticsErrorSchema).array()

export type ColumnStatisticsErrorsSchema = typeof ColumnStatisticsErrorsSchema.infer

export const UpdateColumnStatisticsForPartitionResponseSchema = type({
  'Errors?': type(ColumnStatisticsErrorsSchema).and(
    type('unknown').describe('Error occurred during updating column statistics data.'),
  ),
})

export type UpdateColumnStatisticsForPartitionResponseSchema =
  typeof UpdateColumnStatisticsForPartitionResponseSchema.infer

export const UpdateColumnStatisticsListSchema = type(type(ColumnStatisticsSchema).array()).and(
  type('0 <= unknown[] <= 25'),
)

export type UpdateColumnStatisticsListSchema = typeof UpdateColumnStatisticsListSchema.infer

export const UpdateColumnStatisticsForPartitionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database where the partitions reside.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe("The name of the partitions' table."),
  ),
  PartitionValues: type(ValueStringListSchema).and(
    type('unknown').describe('A list of partition values identifying the partition.'),
  ),
  ColumnStatisticsList: type(UpdateColumnStatisticsListSchema).and(
    type('unknown').describe('A list of the column statistics.'),
  ),
})

export type UpdateColumnStatisticsForPartitionRequestSchema =
  typeof UpdateColumnStatisticsForPartitionRequestSchema.infer

export const UpdateColumnStatisticsForTableResponseSchema = type({
  'Errors?': type(ColumnStatisticsErrorsSchema).and(
    type('unknown').describe('List of ColumnStatisticsErrors.'),
  ),
})

export type UpdateColumnStatisticsForTableResponseSchema =
  typeof UpdateColumnStatisticsForTableResponseSchema.infer

export const UpdateColumnStatisticsForTableRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the catalog database where the partitions reside.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe("The name of the partitions' table."),
  ),
  ColumnStatisticsList: type(UpdateColumnStatisticsListSchema).and(
    type('unknown').describe('A list of the column statistics.'),
  ),
})

export type UpdateColumnStatisticsForTableRequestSchema =
  typeof UpdateColumnStatisticsForTableRequestSchema.infer

export const UpdateConnectionResponseSchema = type({})

export type UpdateConnectionResponseSchema = typeof UpdateConnectionResponseSchema.infer

export const UpdateConnectionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the connection definition to update.'),
  ),
  ConnectionInput: type(ConnectionInputSchema).and(
    type('unknown').describe(
      'A <code>ConnectionInput</code> object that redefines the connection in question.',
    ),
  ),
})

export type UpdateConnectionRequestSchema = typeof UpdateConnectionRequestSchema.infer

export const UpdateCrawlerResponseSchema = type({})

export type UpdateCrawlerResponseSchema = typeof UpdateCrawlerResponseSchema.infer

export const DescriptionStringRemovableSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type DescriptionStringRemovableSchema = typeof DescriptionStringRemovableSchema.infer

export const UpdateCrawlerRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('Name of the new crawler.')),
  'Role?': type(RoleSchema).and(
    type('unknown').describe(
      'The IAM role or Amazon Resource Name (ARN) of an IAM role that is used by the new crawler to access customer resources.',
    ),
  ),
  'DatabaseName?': type(DatabaseNameSchema).and(
    type('unknown').describe(
      'The Glue database where results are stored, such as: <code>arn:aws:daylight:us-east-1::database/sometable/*</code>.',
    ),
  ),
  'Description?': type(DescriptionStringRemovableSchema).and(
    type('unknown').describe('A description of the new crawler.'),
  ),
  'Targets?': type(CrawlerTargetsSchema).and(
    type('unknown').describe('A list of targets to crawl.'),
  ),
  'Schedule?': type(CronExpressionSchema).and(
    type('unknown').describe(
      'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
    ),
  ),
  'Classifiers?': type(ClassifierNameListSchema).and(
    type('unknown').describe(
      'A list of custom classifiers that the user has registered. By default, all built-in classifiers are included in a crawl, but these custom classifiers always override the default classifiers for a given classification.',
    ),
  ),
  'TablePrefix?': type(TablePrefixSchema).and(
    type('unknown').describe('The table prefix used for catalog tables that are created.'),
  ),
  'SchemaChangePolicy?': type(SchemaChangePolicySchema).and(
    type('unknown').describe("The policy for the crawler's update and deletion behavior."),
  ),
  'RecrawlPolicy?': type(RecrawlPolicySchema).and(
    type('unknown').describe(
      'A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.',
    ),
  ),
  'LineageConfiguration?': type(LineageConfigurationSchema).and(
    type('unknown').describe('Specifies data lineage configuration settings for the crawler.'),
  ),
  'LakeFormationConfiguration?': type(LakeFormationConfigurationSchema).and(
    type('unknown').describe('Specifies Lake Formation configuration settings for the crawler.'),
  ),
  'Configuration?': type(CrawlerConfigurationSchema).and(
    type('unknown').describe(
      'Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler\'s behavior. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html">Setting crawler configuration options</a>.',
    ),
  ),
  'CrawlerSecurityConfiguration?': type(CrawlerSecurityConfigurationSchema).and(
    type('unknown').describe(
      'The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.',
    ),
  ),
})

export type UpdateCrawlerRequestSchema = typeof UpdateCrawlerRequestSchema.infer

export const UpdateCrawlerScheduleResponseSchema = type({})

export type UpdateCrawlerScheduleResponseSchema = typeof UpdateCrawlerScheduleResponseSchema.infer

export const UpdateCrawlerScheduleRequestSchema = type({
  CrawlerName: type(NameStringSchema).and(
    type('unknown').describe('The name of the crawler whose schedule to update.'),
  ),
  'Schedule?': type(CronExpressionSchema).and(
    type('unknown').describe(
      'The updated <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
    ),
  ),
})

export type UpdateCrawlerScheduleRequestSchema = typeof UpdateCrawlerScheduleRequestSchema.infer

export const UpdateDataQualityRulesetResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the data quality ruleset.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the ruleset.'),
  ),
  'Ruleset?': type(DataQualityRulesetStringSchema).and(
    type('unknown').describe(
      'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
    ),
  ),
})

export type UpdateDataQualityRulesetResponseSchema =
  typeof UpdateDataQualityRulesetResponseSchema.infer

export const UpdateDataQualityRulesetRequestSchema = type({
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the data quality ruleset.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the ruleset.'),
  ),
  'Ruleset?': type(DataQualityRulesetStringSchema).and(
    type('unknown').describe(
      'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
    ),
  ),
})

export type UpdateDataQualityRulesetRequestSchema =
  typeof UpdateDataQualityRulesetRequestSchema.infer

export const UpdateDatabaseResponseSchema = type({})

export type UpdateDatabaseResponseSchema = typeof UpdateDatabaseResponseSchema.infer

export const UpdateDatabaseRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog in which the metadata database resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the database to update in the catalog. For Hive compatibility, this is folded to lowercase.',
    ),
  ),
  DatabaseInput: type(DatabaseInputSchema).and(
    type('unknown').describe(
      'A <code>DatabaseInput</code> object specifying the new definition of the metadata database in the catalog.',
    ),
  ),
})

export type UpdateDatabaseRequestSchema = typeof UpdateDatabaseRequestSchema.infer

export const UpdateDevEndpointResponseSchema = type({})

export type UpdateDevEndpointResponseSchema = typeof UpdateDevEndpointResponseSchema.infer

export const DevEndpointCustomLibrariesSchema = type({
  'ExtraPythonLibsS3Path?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>The paths to one or more Python libraries in an Amazon Simple Storage Service (Amazon S3) bucket that should be loaded in your <code>DevEndpoint</code>. Multiple values must be complete paths separated by a comma.</p> <note> <p>You can only use pure Python libraries with a <code>DevEndpoint</code>. Libraries that rely on C extensions, such as the <a href="http://pandas.pydata.org/">pandas</a> Python data analysis library, are not currently supported.</p> </note>',
    ),
  ),
  'ExtraJarsS3Path?': type(GenericStringSchema).and(
    type('unknown').describe(
      '<p>The path to one or more Java <code>.jar</code> files in an S3 bucket that should be loaded in your <code>DevEndpoint</code>.</p> <note> <p>You can only use pure Java/Scala libraries with a <code>DevEndpoint</code>.</p> </note>',
    ),
  ),
}).describe('Custom libraries to be loaded into a development endpoint.')

export type DevEndpointCustomLibrariesSchema = typeof DevEndpointCustomLibrariesSchema.infer

export const UpdateDevEndpointRequestSchema = type({
  EndpointName: type(GenericStringSchema).and(
    type('unknown').describe('The name of the <code>DevEndpoint</code> to be updated.'),
  ),
  'PublicKey?': type(GenericStringSchema).and(
    type('unknown').describe('The public key for the <code>DevEndpoint</code> to use.'),
  ),
  'AddPublicKeys?': type(PublicKeysListSchema).and(
    type('unknown').describe('The list of public keys for the <code>DevEndpoint</code> to use.'),
  ),
  'DeletePublicKeys?': type(PublicKeysListSchema).and(
    type('unknown').describe(
      'The list of public keys to be deleted from the <code>DevEndpoint</code>.',
    ),
  ),
  'CustomLibraries?': type(DevEndpointCustomLibrariesSchema).and(
    type('unknown').describe(
      'Custom Python or Java libraries to be loaded in the <code>DevEndpoint</code>.',
    ),
  ),
  'UpdateEtlLibraries?': type(BooleanValueSchema).and(
    type('unknown').describe(
      ' <code>True</code> if the list of custom libraries to be loaded in the development endpoint needs to be updated, or <code>False</code> if otherwise.',
    ),
  ),
  'DeleteArguments?': type(StringListSchema).and(
    type('unknown').describe(
      'The list of argument keys to be deleted from the map of arguments used to configure the <code>DevEndpoint</code>.',
    ),
  ),
  'AddArguments?': type(MapValueSchema).and(
    type('unknown').describe(
      '<p>The map of arguments to add the map of arguments used to configure the <code>DevEndpoint</code>.</p> <p>Valid arguments are:</p> <ul> <li> <p> <code>"--enable-glue-datacatalog": ""</code> </p> </li> </ul> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
    ),
  ),
})

export type UpdateDevEndpointRequestSchema = typeof UpdateDevEndpointRequestSchema.infer

export const UpdateJobResponseSchema = type({
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe('Returns the name of the updated job definition.'),
  ),
})

export type UpdateJobResponseSchema = typeof UpdateJobResponseSchema.infer

export const JobUpdateSchema = type({
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('Description of the job being defined.'),
  ),
  'LogUri?': type(UriStringSchema).and(
    type('unknown').describe('This field is reserved for future use.'),
  ),
  'Role?': type(RoleStringSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of the IAM role associated with this job (required).',
    ),
  ),
  'ExecutionProperty?': type(ExecutionPropertySchema).and(
    type('unknown').describe(
      'An <code>ExecutionProperty</code> specifying the maximum number of concurrent runs allowed for this job.',
    ),
  ),
  'Command?': type(JobCommandSchema).and(
    type('unknown').describe('The <code>JobCommand</code> that runs this job (required).'),
  ),
  'DefaultArguments?': type(GenericMapSchema).and(
    type('unknown').describe(
      '<p>The default arguments for every run of this job, specified as name-value pairs.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
    ),
  ),
  'NonOverridableArguments?': type(GenericMapSchema).and(
    type('unknown').describe(
      'Arguments for this job that are not overridden when providing job arguments in a job run, specified as name-value pairs.',
    ),
  ),
  'Connections?': type(ConnectionsListSchema).and(
    type('unknown').describe('The connections used for this job.'),
  ),
  'MaxRetries?': type(MaxRetriesSchema).and(
    type('unknown').describe('The maximum number of times to retry this job if it fails.'),
  ),
  'AllocatedCapacity?': type(IntegerValueSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this job. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The job timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
    ),
  ),
  'MaxCapacity?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
    ),
  ),
  'WorkerType?': type(WorkerTypeSchema).and(
    type('unknown').describe(
      '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
    ),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
    ),
  ),
  'SecurityConfiguration?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the <code>SecurityConfiguration</code> structure to be used with this job.',
    ),
  ),
  'NotificationProperty?': type(NotificationPropertySchema).and(
    type('unknown').describe('Specifies the configuration properties of a job notification.'),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
    ),
  ),
  'CodeGenConfigurationNodes?': type(CodeGenConfigurationNodesSchema).and(
    type('unknown').describe(
      'The representation of a directed acyclic graph on which both the Glue Studio visual component and Glue Studio code generation is based.',
    ),
  ),
  'ExecutionClass?': type(ExecutionClassSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
    ),
  ),
  'SourceControlDetails?': type(SourceControlDetailsSchema).and(
    type('unknown').describe(
      'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
    ),
  ),
}).describe(
  'Specifies information used to update an existing job definition. The previous job definition is completely overwritten by this information.',
)

export type JobUpdateSchema = typeof JobUpdateSchema.infer

export const UpdateJobRequestSchema = type({
  JobName: type(NameStringSchema).and(
    type('unknown').describe('The name of the job definition to update.'),
  ),
  JobUpdate: type(JobUpdateSchema).and(
    type('unknown').describe(
      'Specifies the values with which to update the job definition. Unspecified configuration is removed or reset to default values.',
    ),
  ),
})

export type UpdateJobRequestSchema = typeof UpdateJobRequestSchema.infer

export const UpdateJobFromSourceControlResponseSchema = type({
  'JobName?': type(NameStringSchema).and(type('unknown').describe('The name of the Glue job.')),
})

export type UpdateJobFromSourceControlResponseSchema =
  typeof UpdateJobFromSourceControlResponseSchema.infer

export const CommitIdStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type CommitIdStringSchema = typeof CommitIdStringSchema.infer

export const AuthTokenStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AuthTokenStringSchema = typeof AuthTokenStringSchema.infer

export const UpdateJobFromSourceControlRequestSchema = type({
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the Glue job to be synchronized to or from the remote repository.',
    ),
  ),
  'Provider?': type(SourceControlProviderSchema).and(
    type('unknown').describe('The provider for the remote repository.'),
  ),
  'RepositoryName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the remote repository that contains the job artifacts.'),
  ),
  'RepositoryOwner?': type(NameStringSchema).and(
    type('unknown').describe('The owner of the remote repository that contains the job artifacts.'),
  ),
  'BranchName?': type(NameStringSchema).and(
    type('unknown').describe('An optional branch in the remote repository.'),
  ),
  'Folder?': type(NameStringSchema).and(
    type('unknown').describe('An optional folder in the remote repository.'),
  ),
  'CommitId?': type(CommitIdStringSchema).and(
    type('unknown').describe('A commit ID for a commit in the remote repository.'),
  ),
  'AuthStrategy?': type(SourceControlAuthStrategySchema).and(
    type('unknown').describe(
      'The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.',
    ),
  ),
  'AuthToken?': type(AuthTokenStringSchema).and(
    type('unknown').describe('The value of the authorization token.'),
  ),
})

export type UpdateJobFromSourceControlRequestSchema =
  typeof UpdateJobFromSourceControlRequestSchema.infer

export const UpdateMLTransformResponseSchema = type({
  'TransformId?': type(HashStringSchema).and(
    type('unknown').describe('The unique identifier for the transform that was updated.'),
  ),
})

export type UpdateMLTransformResponseSchema = typeof UpdateMLTransformResponseSchema.infer

export const UpdateMLTransformRequestSchema = type({
  TransformId: type(HashStringSchema).and(
    type('unknown').describe(
      'A unique identifier that was generated when the transform was created.',
    ),
  ),
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The unique name that you gave the transform when you created it.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the transform. The default is an empty string.'),
  ),
  'Parameters?': type(TransformParametersSchema).and(
    type('unknown').describe(
      'The configuration parameters that are specific to the transform type (algorithm) used. Conditionally dependent on the transform type.',
    ),
  ),
  'Role?': type(RoleStringSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of the IAM role with the required permissions.',
    ),
  ),
  'GlueVersion?': type(GlueVersionStringSchema).and(
    type('unknown').describe(
      'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
    ),
  ),
  'MaxCapacity?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
    ),
  ),
  'WorkerType?': type(WorkerTypeSchema).and(
    type('unknown').describe(
      '<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul>',
    ),
  ),
  'NumberOfWorkers?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of workers of a defined <code>workerType</code> that are allocated when this task runs.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The timeout for a task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
    ),
  ),
  'MaxRetries?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of times to retry a task for this transform after a task run fails.',
    ),
  ),
})

export type UpdateMLTransformRequestSchema = typeof UpdateMLTransformRequestSchema.infer

export const UpdatePartitionResponseSchema = type({})

export type UpdatePartitionResponseSchema = typeof UpdatePartitionResponseSchema.infer

export const UpdatePartitionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partition to be updated resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the catalog database in which the table in question resides.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the table in which the partition to be updated is located.',
    ),
  ),
  PartitionValueList: type(BoundedPartitionValueListSchema).and(
    type('unknown').describe('List of partition key values that define the partition to update.'),
  ),
  PartitionInput: type(PartitionInputSchema).and(
    type('unknown').describe(
      "<p>The new partition object to update the partition to.</p> <p>The <code>Values</code> property can't be changed. If you want to change the partition key values for a partition, delete and recreate the partition.</p>",
    ),
  ),
})

export type UpdatePartitionRequestSchema = typeof UpdatePartitionRequestSchema.infer

export const UpdateRegistryResponseSchema = type({
  'RegistryName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the updated registry.'),
  ),
  'RegistryArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource name (ARN) of the updated registry.'),
  ),
})

export type UpdateRegistryResponseSchema = typeof UpdateRegistryResponseSchema.infer

export const UpdateRegistryInputSchema = type({
  RegistryId: type(RegistryIdSchema).and(
    type('unknown').describe(
      'This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
    ),
  ),
  Description: type(DescriptionStringSchema).and(
    type('unknown').describe(
      'A description of the registry. If description is not provided, this field will not be updated.',
    ),
  ),
})

export type UpdateRegistryInputSchema = typeof UpdateRegistryInputSchema.infer

export const UpdateSchemaResponseSchema = type({
  'SchemaArn?': type(GlueResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schema.'),
  ),
  'SchemaName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the schema.'),
  ),
  'RegistryName?': type(SchemaRegistryNameStringSchema).and(
    type('unknown').describe('The name of the registry that contains the schema.'),
  ),
})

export type UpdateSchemaResponseSchema = typeof UpdateSchemaResponseSchema.infer

export const UpdateSchemaInputSchema = type({
  SchemaId: type(SchemaIdSchema).and(
    type('unknown').describe(
      '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>',
    ),
  ),
  'SchemaVersionNumber?': type(SchemaVersionNumberSchema).and(
    type('unknown').describe(
      'Version number required for check pointing. One of <code>VersionNumber</code> or <code>Compatibility</code> has to be provided.',
    ),
  ),
  'Compatibility?': type(CompatibilitySchema).and(
    type('unknown').describe('The new compatibility setting for the schema.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The new description for the schema.'),
  ),
})

export type UpdateSchemaInputSchema = typeof UpdateSchemaInputSchema.infer

export const UpdateSourceControlFromJobResponseSchema = type({
  'JobName?': type(NameStringSchema).and(type('unknown').describe('The name of the Glue job.')),
})

export type UpdateSourceControlFromJobResponseSchema =
  typeof UpdateSourceControlFromJobResponseSchema.infer

export const UpdateSourceControlFromJobRequestSchema = type({
  'JobName?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the Glue job to be synchronized to or from the remote repository.',
    ),
  ),
  'Provider?': type(SourceControlProviderSchema).and(
    type('unknown').describe('The provider for the remote repository.'),
  ),
  'RepositoryName?': type(NameStringSchema).and(
    type('unknown').describe('The name of the remote repository that contains the job artifacts.'),
  ),
  'RepositoryOwner?': type(NameStringSchema).and(
    type('unknown').describe('The owner of the remote repository that contains the job artifacts.'),
  ),
  'BranchName?': type(NameStringSchema).and(
    type('unknown').describe('An optional branch in the remote repository.'),
  ),
  'Folder?': type(NameStringSchema).and(
    type('unknown').describe('An optional folder in the remote repository.'),
  ),
  'CommitId?': type(CommitIdStringSchema).and(
    type('unknown').describe('A commit ID for a commit in the remote repository.'),
  ),
  'AuthStrategy?': type(SourceControlAuthStrategySchema).and(
    type('unknown').describe(
      'The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.',
    ),
  ),
  'AuthToken?': type(AuthTokenStringSchema).and(
    type('unknown').describe('The value of the authorization token.'),
  ),
})

export type UpdateSourceControlFromJobRequestSchema =
  typeof UpdateSourceControlFromJobRequestSchema.infer

export const UpdateTableResponseSchema = type({})

export type UpdateTableResponseSchema = typeof UpdateTableResponseSchema.infer

export const UpdateTableRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the catalog database in which the table resides. For Hive compatibility, this name is entirely lowercase.',
    ),
  ),
  TableInput: type(TableInputSchema).and(
    type('unknown').describe(
      'An updated <code>TableInput</code> object to define the metadata table in the catalog.',
    ),
  ),
  'SkipArchive?': type(BooleanNullableSchema).and(
    type('unknown').describe(
      'By default, <code>UpdateTable</code> always creates an archived version of the table before updating it. However, if <code>skipArchive</code> is set to true, <code>UpdateTable</code> does not create the archived version.',
    ),
  ),
  'TransactionId?': type(TransactionIdStringSchema).and(
    type('unknown').describe('The transaction ID at which to update the table contents. '),
  ),
  'VersionId?': type(VersionStringSchema).and(
    type('unknown').describe('The version ID at which to update the table contents. '),
  ),
})

export type UpdateTableRequestSchema = typeof UpdateTableRequestSchema.infer

export const UpdateTriggerResponseSchema = type({
  'Trigger?': type(TriggerSchema).and(
    type('unknown').describe('The resulting trigger definition.'),
  ),
})

export type UpdateTriggerResponseSchema = typeof UpdateTriggerResponseSchema.infer

export const TriggerUpdateSchema = type({
  'Name?': type(NameStringSchema).and(type('unknown').describe('Reserved for future use.')),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of this trigger.'),
  ),
  'Schedule?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
    ),
  ),
  'Actions?': type(ActionListSchema).and(
    type('unknown').describe('The actions initiated by this trigger.'),
  ),
  'Predicate?': type(PredicateSchema).and(
    type('unknown').describe('The predicate of this trigger, which defines when it will fire.'),
  ),
  'EventBatchingCondition?': type(EventBatchingConditionSchema).and(
    type('unknown').describe(
      'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
    ),
  ),
}).describe(
  'A structure used to provide information used to update a trigger. This object updates the previous trigger definition by overwriting it completely.',
)

export type TriggerUpdateSchema = typeof TriggerUpdateSchema.infer

export const UpdateTriggerRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the trigger to update.')),
  TriggerUpdate: type(TriggerUpdateSchema).and(
    type('unknown').describe('The new values with which to update the trigger.'),
  ),
})

export type UpdateTriggerRequestSchema = typeof UpdateTriggerRequestSchema.infer

export const UpdateUserDefinedFunctionResponseSchema = type({})

export type UpdateUserDefinedFunctionResponseSchema =
  typeof UpdateUserDefinedFunctionResponseSchema.infer

export const UpdateUserDefinedFunctionRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the function to be updated is located. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the catalog database where the function to be updated is located.',
    ),
  ),
  FunctionName: type(NameStringSchema).and(type('unknown').describe('The name of the function.')),
  FunctionInput: type(UserDefinedFunctionInputSchema).and(
    type('unknown').describe(
      'A <code>FunctionInput</code> object that redefines the function in the Data Catalog.',
    ),
  ),
})

export type UpdateUserDefinedFunctionRequestSchema =
  typeof UpdateUserDefinedFunctionRequestSchema.infer

export const UpdateWorkflowResponseSchema = type({
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the workflow which was specified in input.'),
  ),
})

export type UpdateWorkflowResponseSchema = typeof UpdateWorkflowResponseSchema.infer

export const UpdateWorkflowRequestSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('Name of the workflow to be updated.')),
  'Description?': type(GenericStringSchema).and(
    type('unknown').describe('The description of the workflow.'),
  ),
  'DefaultRunProperties?': type(WorkflowRunPropertiesSchema).and(
    type('unknown').describe(
      'A collection of properties to be used as part of each execution of the workflow.',
    ),
  ),
  'MaxConcurrentRuns?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.',
    ),
  ),
})

export type UpdateWorkflowRequestSchema = typeof UpdateWorkflowRequestSchema.infer

export const AdditionalOptionKeysSchema = type("'performanceTuning.caching'")

export type AdditionalOptionKeysSchema = typeof AdditionalOptionKeysSchema.infer

export const ConnectionPropertyKeySchema = type.enumerated(
  'HOST',
  'PORT',
  'USERNAME',
  'PASSWORD',
  'ENCRYPTED_PASSWORD',
  'JDBC_DRIVER_JAR_URI',
  'JDBC_DRIVER_CLASS_NAME',
  'JDBC_ENGINE',
  'JDBC_ENGINE_VERSION',
  'CONFIG_FILES',
  'INSTANCE_ID',
  'JDBC_CONNECTION_URL',
  'JDBC_ENFORCE_SSL',
  'CUSTOM_JDBC_CERT',
  'SKIP_CUSTOM_JDBC_CERT_VALIDATION',
  'CUSTOM_JDBC_CERT_STRING',
  'CONNECTION_URL',
  'KAFKA_BOOTSTRAP_SERVERS',
  'KAFKA_SSL_ENABLED',
  'KAFKA_CUSTOM_CERT',
  'KAFKA_SKIP_CUSTOM_CERT_VALIDATION',
  'KAFKA_CLIENT_KEYSTORE',
  'KAFKA_CLIENT_KEYSTORE_PASSWORD',
  'KAFKA_CLIENT_KEY_PASSWORD',
  'ENCRYPTED_KAFKA_CLIENT_KEYSTORE_PASSWORD',
  'ENCRYPTED_KAFKA_CLIENT_KEY_PASSWORD',
  'SECRET_ID',
  'CONNECTOR_URL',
  'CONNECTOR_TYPE',
  'CONNECTOR_CLASS_NAME',
  'KAFKA_SASL_MECHANISM',
  'KAFKA_SASL_SCRAM_USERNAME',
  'KAFKA_SASL_SCRAM_PASSWORD',
  'KAFKA_SASL_SCRAM_SECRETS_ARN',
  'ENCRYPTED_KAFKA_SASL_SCRAM_PASSWORD',
  'KAFKA_SASL_GSSAPI_KEYTAB',
  'KAFKA_SASL_GSSAPI_KRB5_CONF',
  'KAFKA_SASL_GSSAPI_SERVICE',
  'KAFKA_SASL_GSSAPI_PRINCIPAL',
)

export type ConnectionPropertyKeySchema = typeof ConnectionPropertyKeySchema.infer

export const JDBCDataTypeSchema = type.enumerated(
  'ARRAY',
  'BIGINT',
  'BINARY',
  'BIT',
  'BLOB',
  'BOOLEAN',
  'CHAR',
  'CLOB',
  'DATALINK',
  'DATE',
  'DECIMAL',
  'DISTINCT',
  'DOUBLE',
  'FLOAT',
  'INTEGER',
  'JAVA_OBJECT',
  'LONGNVARCHAR',
  'LONGVARBINARY',
  'LONGVARCHAR',
  'NCHAR',
  'NCLOB',
  'NULL',
  'NUMERIC',
  'NVARCHAR',
  'OTHER',
  'REAL',
  'REF',
  'REF_CURSOR',
  'ROWID',
  'SMALLINT',
  'SQLXML',
  'STRUCT',
  'TIME',
  'TIME_WITH_TIMEZONE',
  'TIMESTAMP',
  'TIMESTAMP_WITH_TIMEZONE',
  'TINYINT',
  'VARBINARY',
  'VARCHAR',
)

export type JDBCDataTypeSchema = typeof JDBCDataTypeSchema.infer

export const KeyStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type KeyStringSchema = typeof KeyStringSchema.infer

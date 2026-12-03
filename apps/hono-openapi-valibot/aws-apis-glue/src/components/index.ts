import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ValueStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ValueString' }),
)

export type ValueString = v.InferOutput<typeof ValueStringSchema>

export const ValueStringListSchema = v.pipe(
  v.array(ValueStringSchema),
  v.metadata({ ref: 'ValueStringList' }),
)

export type ValueStringList = v.InferOutput<typeof ValueStringListSchema>

export const NameStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'NameString' }),
)

export type NameString = v.InferOutput<typeof NameStringSchema>

export const DescriptionStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'DescriptionString' }),
)

export type DescriptionString = v.InferOutput<typeof DescriptionStringSchema>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The code associated with this error.')),
        ]),
        ErrorMessage: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A message describing the error.')),
        ]),
      }),
    ),
    v.description('Contains details about an error.'),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const PartitionErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PartitionValues: v.intersect([
          ValueStringListSchema,
          v.pipe(v.any(), v.description('The values that define the partition.')),
        ]),
        ErrorDetail: v.intersect([
          ErrorDetailSchema,
          v.pipe(v.any(), v.description('The details about the partition error.')),
        ]),
      }),
    ),
    v.description('Contains information about a partition error.'),
  ),
  v.metadata({ ref: 'PartitionError' }),
)

export type PartitionError = v.InferOutput<typeof PartitionErrorSchema>

export const PartitionErrorsSchema = v.pipe(
  v.array(PartitionErrorSchema),
  v.metadata({ ref: 'PartitionErrors' }),
)

export type PartitionErrors = v.InferOutput<typeof PartitionErrorsSchema>

export const BatchCreatePartitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Errors: v.intersect([
        PartitionErrorsSchema,
        v.pipe(
          v.any(),
          v.description('The errors encountered when trying to create the requested partitions.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchCreatePartitionResponse' }),
)

export type BatchCreatePartitionResponse = v.InferOutput<typeof BatchCreatePartitionResponseSchema>

export const CatalogIdStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'CatalogIdString' }),
)

export type CatalogIdString = v.InferOutput<typeof CatalogIdStringSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ColumnTypeStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(131072)),
  v.metadata({ ref: 'ColumnTypeString' }),
)

export type ColumnTypeString = v.InferOutput<typeof ColumnTypeStringSchema>

export const CommentStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  v.metadata({ ref: 'CommentString' }),
)

export type CommentString = v.InferOutput<typeof CommentStringSchema>

export const ParametersMapValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(512000)),
  v.metadata({ ref: 'ParametersMapValue' }),
)

export type ParametersMapValue = v.InferOutput<typeof ParametersMapValueSchema>

export const ParametersMapSchema = v.pipe(
  v.record(v.string(), ParametersMapValueSchema),
  v.metadata({ ref: 'ParametersMap' }),
)

export type ParametersMap = v.InferOutput<typeof ParametersMapSchema>

export const ColumnSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the <code>Column</code>.')),
      ]),
      Type: v.optional(
        v.intersect([
          ColumnTypeStringSchema,
          v.pipe(v.any(), v.description('The data type of the <code>Column</code>.')),
        ]),
      ),
      Comment: v.optional(
        v.intersect([
          CommentStringSchema,
          v.pipe(v.any(), v.description('A free-form text comment.')),
        ]),
      ),
      Parameters: v.optional(
        v.intersect([
          ParametersMapSchema,
          v.pipe(
            v.any(),
            v.description('These key-value pairs define properties associated with the column.'),
          ),
        ]),
      ),
    }),
    v.description('A column in a <code>Table</code>.'),
  ),
  v.metadata({ ref: 'Column' }),
)

export type Column = v.InferOutput<typeof ColumnSchema>

export const ColumnListSchema = v.pipe(v.array(ColumnSchema), v.metadata({ ref: 'ColumnList' }))

export type ColumnList = v.InferOutput<typeof ColumnListSchema>

export const LocationStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2056)),
  v.metadata({ ref: 'LocationString' }),
)

export type LocationString = v.InferOutput<typeof LocationStringSchema>

export const LocationStringListSchema = v.pipe(
  v.array(LocationStringSchema),
  v.metadata({ ref: 'LocationStringList' }),
)

export type LocationStringList = v.InferOutput<typeof LocationStringListSchema>

export const FormatStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(128)),
  v.metadata({ ref: 'FormatString' }),
)

export type FormatString = v.InferOutput<typeof FormatStringSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const SerDeInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([NameStringSchema, v.pipe(v.any(), v.description('Name of the SerDe.'))]),
        SerializationLibrary: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Usually the class that implements the SerDe. An example is <code>org.apache.hadoop.hive.serde2.columnar.ColumnarSerDe</code>.',
            ),
          ),
        ]),
        Parameters: v.intersect([
          ParametersMapSchema,
          v.pipe(
            v.any(),
            v.description('These key-value pairs define initialization parameters for the SerDe.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a serialization/deserialization program (SerDe) that serves as an extractor and loader.',
    ),
  ),
  v.metadata({ ref: 'SerDeInfo' }),
)

export type SerDeInfo = v.InferOutput<typeof SerDeInfoSchema>

export const NameStringListSchema = v.pipe(
  v.array(NameStringSchema),
  v.metadata({ ref: 'NameStringList' }),
)

export type NameStringList = v.InferOutput<typeof NameStringListSchema>

export const IntegerFlagSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
  v.metadata({ ref: 'IntegerFlag' }),
)

export type IntegerFlag = v.InferOutput<typeof IntegerFlagSchema>

export const OrderSchema = v.pipe(
  v.pipe(
    v.object({
      Column: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the column.')),
      ]),
      SortOrder: v.intersect([
        IntegerFlagSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates that the column is sorted in ascending order (<code>== 1</code>), or in descending order (<code>==0</code>).',
          ),
        ),
      ]),
    }),
    v.description('Specifies the sort order of a sorted column.'),
  ),
  v.metadata({ ref: 'Order' }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const OrderListSchema = v.pipe(v.array(OrderSchema), v.metadata({ ref: 'OrderList' }))

export type OrderList = v.InferOutput<typeof OrderListSchema>

export const ColumnValuesStringSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ColumnValuesString' }),
)

export type ColumnValuesString = v.InferOutput<typeof ColumnValuesStringSchema>

export const ColumnValueStringListSchema = v.pipe(
  v.array(ColumnValuesStringSchema),
  v.metadata({ ref: 'ColumnValueStringList' }),
)

export type ColumnValueStringList = v.InferOutput<typeof ColumnValueStringListSchema>

export const LocationMapSchema = v.pipe(
  v.record(v.string(), ColumnValuesStringSchema),
  v.metadata({ ref: 'LocationMap' }),
)

export type LocationMap = v.InferOutput<typeof LocationMapSchema>

export const SkewedInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SkewedColumnNames: v.intersect([
          NameStringListSchema,
          v.pipe(v.any(), v.description('A list of names of columns that contain skewed values.')),
        ]),
        SkewedColumnValues: v.intersect([
          ColumnValueStringListSchema,
          v.pipe(
            v.any(),
            v.description('A list of values that appear so frequently as to be considered skewed.'),
          ),
        ]),
        SkewedColumnValueLocationMaps: v.intersect([
          LocationMapSchema,
          v.pipe(
            v.any(),
            v.description('A mapping of skewed values to the columns that contain them.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies skewed values in a table. Skewed values are those that occur with very high frequency.',
    ),
  ),
  v.metadata({ ref: 'SkewedInfo' }),
)

export type SkewedInfo = v.InferOutput<typeof SkewedInfoSchema>

export const GlueResourceArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:(aws|aws-us-gov|aws-cn):glue:.*/),
    v.minCodePoints(1),
    v.maxCodePoints(10240),
  ),
  v.metadata({ ref: 'GlueResourceArn' }),
)

export type GlueResourceArn = v.InferOutput<typeof GlueResourceArnSchema>

export const SchemaRegistryNameStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_$#.]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'SchemaRegistryNameString' }),
)

export type SchemaRegistryNameString = v.InferOutput<typeof SchemaRegistryNameStringSchema>

export const SchemaIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SchemaArn: v.intersect([
          GlueResourceArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.',
            ),
          ),
        ]),
        SchemaName: v.intersect([
          SchemaRegistryNameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.',
            ),
          ),
        ]),
        RegistryName: v.intersect([
          SchemaRegistryNameStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the schema registry that contains the schema.'),
          ),
        ]),
      }),
    ),
    v.description('The unique ID of the schema in the Glue schema registry.'),
  ),
  v.metadata({ ref: 'SchemaId' }),
)

export type SchemaId = v.InferOutput<typeof SchemaIdSchema>

export const SchemaVersionIdStringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'SchemaVersionIdString' }),
)

export type SchemaVersionIdString = v.InferOutput<typeof SchemaVersionIdStringSchema>

export const VersionLongNumberSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100000)),
  v.metadata({ ref: 'VersionLongNumber' }),
)

export type VersionLongNumber = v.InferOutput<typeof VersionLongNumberSchema>

export const SchemaReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SchemaId: v.intersect([
          SchemaIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that contains schema identity fields. Either this or the <code>SchemaVersionId</code> has to be provided.',
            ),
          ),
        ]),
        SchemaVersionId: v.intersect([
          SchemaVersionIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique ID assigned to a version of the schema. Either this or the <code>SchemaId</code> has to be provided.',
            ),
          ),
        ]),
        SchemaVersionNumber: v.intersect([
          VersionLongNumberSchema,
          v.pipe(v.any(), v.description('The version number of the schema.')),
        ]),
      }),
    ),
    v.description('An object that references a schema stored in the Glue Schema Registry.'),
  ),
  v.metadata({ ref: 'SchemaReference' }),
)

export type SchemaReference = v.InferOutput<typeof SchemaReferenceSchema>

export const StorageDescriptorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Columns: v.intersect([
          ColumnListSchema,
          v.pipe(v.any(), v.description('A list of the <code>Columns</code> in the table.')),
        ]),
        Location: v.intersect([
          LocationStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The physical location of the table. By default, this takes the form of the warehouse location, followed by the database location in the warehouse, followed by the table name.',
            ),
          ),
        ]),
        AdditionalLocations: v.intersect([
          LocationStringListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of locations that point to the path where a Delta table is located.',
            ),
          ),
        ]),
        InputFormat: v.intersect([
          FormatStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The input format: <code>SequenceFileInputFormat</code> (binary), or <code>TextInputFormat</code>, or a custom format.',
            ),
          ),
        ]),
        OutputFormat: v.intersect([
          FormatStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The output format: <code>SequenceFileOutputFormat</code> (binary), or <code>IgnoreKeyTextOutputFormat</code>, or a custom format.',
            ),
          ),
        ]),
        Compressed: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>True</code> if the data in the table is compressed, or <code>False</code> if not.',
            ),
          ),
        ]),
        NumberOfBuckets: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('Must be specified if the table contains any dimension columns.'),
          ),
        ]),
        SerdeInfo: v.intersect([
          SerDeInfoSchema,
          v.pipe(v.any(), v.description('The serialization/deserialization (SerDe) information.')),
        ]),
        BucketColumns: v.intersect([
          NameStringListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of reducer grouping columns, clustering columns, and bucketing columns in the table.',
            ),
          ),
        ]),
        SortColumns: v.intersect([
          OrderListSchema,
          v.pipe(
            v.any(),
            v.description('A list specifying the sort order of each bucket in the table.'),
          ),
        ]),
        Parameters: v.intersect([
          ParametersMapSchema,
          v.pipe(v.any(), v.description('The user-supplied properties in key-value form.')),
        ]),
        SkewedInfo: v.intersect([
          SkewedInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'The information about values that appear frequently in a column (skewed values).',
            ),
          ),
        ]),
        StoredAsSubDirectories: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>True</code> if the table data is stored in subdirectories, or <code>False</code> if not.',
            ),
          ),
        ]),
        SchemaReference: v.intersect([
          SchemaReferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An object that references a schema stored in the Glue Schema Registry.</p> <p>When creating a table, you can pass an empty list of columns for the schema, and instead use a schema reference.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the physical storage of table data.'),
  ),
  v.metadata({ ref: 'StorageDescriptor' }),
)

export type StorageDescriptor = v.InferOutput<typeof StorageDescriptorSchema>

export const PartitionInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Values: v.intersect([
          ValueStringListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The values of the partition. Although this parameter is not required by the SDK, you must specify this parameter for a valid input.</p> <p>The values for the keys for the new partition must be passed as an array of String objects that must be ordered in the same order as the partition keys appearing in the Amazon S3 prefix. Otherwise Glue will add the values to the wrong keys.</p>',
            ),
          ),
        ]),
        LastAccessTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The last time at which the partition was accessed.')),
        ]),
        StorageDescriptor: v.intersect([
          StorageDescriptorSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides information about the physical location where the partition is stored.',
            ),
          ),
        ]),
        Parameters: v.intersect([
          ParametersMapSchema,
          v.pipe(v.any(), v.description('These key-value pairs define partition parameters.')),
        ]),
        LastAnalyzedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The last time at which column statistics were computed for this partition.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The structure used to create and update a partition.'),
  ),
  v.metadata({ ref: 'PartitionInput' }),
)

export type PartitionInput = v.InferOutput<typeof PartitionInputSchema>

export const PartitionInputListSchema = v.pipe(
  v.pipe(v.array(PartitionInputSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'PartitionInputList' }),
)

export type PartitionInputList = v.InferOutput<typeof PartitionInputListSchema>

export const BatchCreatePartitionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the catalog in which the partition is to be created. Currently, this should be the Amazon Web Services account ID.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the metadata database in which the partition is to be created.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the metadata table in which the partition is to be created.'),
      ),
    ]),
    PartitionInputList: v.intersect([
      PartitionInputListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>PartitionInput</code> structures that define the partitions to be created.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchCreatePartitionRequest' }),
)

export type BatchCreatePartitionRequest = v.InferOutput<typeof BatchCreatePartitionRequestSchema>

export const InvalidInputExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInputException' }),
)

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const AlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AlreadyExistsException' }),
)

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const ResourceNumberLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNumberLimitExceededException' }),
)

export type ResourceNumberLimitExceededException = v.InferOutput<
  typeof ResourceNumberLimitExceededExceptionSchema
>

export const InternalServiceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServiceException' }),
)

export type InternalServiceException = v.InferOutput<typeof InternalServiceExceptionSchema>

export const EntityNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EntityNotFoundException' }),
)

export type EntityNotFoundException = v.InferOutput<typeof EntityNotFoundExceptionSchema>

export const OperationTimeoutExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OperationTimeoutException' }),
)

export type OperationTimeoutException = v.InferOutput<typeof OperationTimeoutExceptionSchema>

export const GlueEncryptionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'GlueEncryptionException' }),
)

export type GlueEncryptionException = v.InferOutput<typeof GlueEncryptionExceptionSchema>

export const ErrorByNameSchema = v.pipe(
  v.record(v.string(), ErrorDetailSchema),
  v.metadata({ ref: 'ErrorByName' }),
)

export type ErrorByName = v.InferOutput<typeof ErrorByNameSchema>

export const BatchDeleteConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Succeeded: v.intersect([
        NameStringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of names of the connection definitions that were successfully deleted.',
          ),
        ),
      ]),
      Errors: v.intersect([
        ErrorByNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of the names of connections that were not successfully deleted to error details.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchDeleteConnectionResponse' }),
)

export type BatchDeleteConnectionResponse = v.InferOutput<
  typeof BatchDeleteConnectionResponseSchema
>

export const DeleteConnectionNameListSchema = v.pipe(
  v.pipe(v.array(NameStringSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'DeleteConnectionNameList' }),
)

export type DeleteConnectionNameList = v.InferOutput<typeof DeleteConnectionNameListSchema>

export const BatchDeleteConnectionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    ConnectionNameList: v.intersect([
      DeleteConnectionNameListSchema,
      v.pipe(v.any(), v.description('A list of names of the connections to delete.')),
    ]),
  }),
  v.metadata({ ref: 'BatchDeleteConnectionRequest' }),
)

export type BatchDeleteConnectionRequest = v.InferOutput<typeof BatchDeleteConnectionRequestSchema>

export const BatchDeletePartitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Errors: v.intersect([
        PartitionErrorsSchema,
        v.pipe(
          v.any(),
          v.description('The errors encountered when trying to delete the requested partitions.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchDeletePartitionResponse' }),
)

export type BatchDeletePartitionResponse = v.InferOutput<typeof BatchDeletePartitionResponseSchema>

export const PartitionValueListSchema = v.pipe(
  v.pipe(
    v.object({
      Values: v.intersect([
        ValueStringListSchema,
        v.pipe(v.any(), v.description('The list of values.')),
      ]),
    }),
    v.description('Contains a list of values defining partitions.'),
  ),
  v.metadata({ ref: 'PartitionValueList' }),
)

export type PartitionValueList = v.InferOutput<typeof PartitionValueListSchema>

export const BatchDeletePartitionValueListSchema = v.pipe(
  v.pipe(v.array(PartitionValueListSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'BatchDeletePartitionValueList' }),
)

export type BatchDeletePartitionValueList = v.InferOutput<
  typeof BatchDeletePartitionValueListSchema
>

export const BatchDeletePartitionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the partition to be deleted resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database in which the table in question resides.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the table that contains the partitions to be deleted.'),
      ),
    ]),
    PartitionsToDelete: v.intersect([
      BatchDeletePartitionValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>PartitionInput</code> structures that define the partitions to be deleted.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchDeletePartitionRequest' }),
)

export type BatchDeletePartitionRequest = v.InferOutput<typeof BatchDeletePartitionRequestSchema>

export const TableErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the table. For Hive compatibility, this must be entirely lowercase.',
            ),
          ),
        ]),
        ErrorDetail: v.intersect([
          ErrorDetailSchema,
          v.pipe(v.any(), v.description('The details about the error.')),
        ]),
      }),
    ),
    v.description('An error record for table operations.'),
  ),
  v.metadata({ ref: 'TableError' }),
)

export type TableError = v.InferOutput<typeof TableErrorSchema>

export const TableErrorsSchema = v.pipe(
  v.array(TableErrorSchema),
  v.metadata({ ref: 'TableErrors' }),
)

export type TableErrors = v.InferOutput<typeof TableErrorsSchema>

export const BatchDeleteTableResponseSchema = v.pipe(
  v.partial(
    v.object({
      Errors: v.intersect([
        TableErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of errors encountered in attempting to delete the specified tables.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchDeleteTableResponse' }),
)

export type BatchDeleteTableResponse = v.InferOutput<typeof BatchDeleteTableResponseSchema>

export const BatchDeleteTableNameListSchema = v.pipe(
  v.pipe(v.array(NameStringSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'BatchDeleteTableNameList' }),
)

export type BatchDeleteTableNameList = v.InferOutput<typeof BatchDeleteTableNameListSchema>

export const TransactionIdStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\p{L}\p{N}\p{P}]*/u), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'TransactionIdString' }),
)

export type TransactionIdString = v.InferOutput<typeof TransactionIdStringSchema>

export const BatchDeleteTableRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the catalog database in which the tables to delete reside. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    TablesToDelete: v.intersect([
      BatchDeleteTableNameListSchema,
      v.pipe(v.any(), v.description('A list of the table to delete.')),
    ]),
    TransactionId: v.optional(
      v.intersect([
        TransactionIdStringSchema,
        v.pipe(v.any(), v.description('The transaction ID at which to delete the table contents.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchDeleteTableRequest' }),
)

export type BatchDeleteTableRequest = v.InferOutput<typeof BatchDeleteTableRequestSchema>

export const ResourceNotReadyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotReadyException' }),
)

export type ResourceNotReadyException = v.InferOutput<typeof ResourceNotReadyExceptionSchema>

export const VersionStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'VersionString' }),
)

export type VersionString = v.InferOutput<typeof VersionStringSchema>

export const TableVersionErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the table in question.')),
        ]),
        VersionId: v.intersect([
          VersionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID value of the version in question. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1.',
            ),
          ),
        ]),
        ErrorDetail: v.intersect([
          ErrorDetailSchema,
          v.pipe(v.any(), v.description('The details about the error.')),
        ]),
      }),
    ),
    v.description('An error record for table-version operations.'),
  ),
  v.metadata({ ref: 'TableVersionError' }),
)

export type TableVersionError = v.InferOutput<typeof TableVersionErrorSchema>

export const TableVersionErrorsSchema = v.pipe(
  v.array(TableVersionErrorSchema),
  v.metadata({ ref: 'TableVersionErrors' }),
)

export type TableVersionErrors = v.InferOutput<typeof TableVersionErrorsSchema>

export const BatchDeleteTableVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Errors: v.intersect([
        TableVersionErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of errors encountered while trying to delete the specified table versions.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchDeleteTableVersionResponse' }),
)

export type BatchDeleteTableVersionResponse = v.InferOutput<
  typeof BatchDeleteTableVersionResponseSchema
>

export const BatchDeleteTableVersionListSchema = v.pipe(
  v.pipe(v.array(VersionStringSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'BatchDeleteTableVersionList' }),
)

export type BatchDeleteTableVersionList = v.InferOutput<typeof BatchDeleteTableVersionListSchema>

export const BatchDeleteTableVersionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the table. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    VersionIds: v.intersect([
      BatchDeleteTableVersionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the IDs of versions to be deleted. A <code>VersionId</code> is a string representation of an integer. Each version is incremented by 1.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchDeleteTableVersionRequest' }),
)

export type BatchDeleteTableVersionRequest = v.InferOutput<
  typeof BatchDeleteTableVersionRequestSchema
>

export const OrchestrationNameStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\.\-_A-Za-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'OrchestrationNameString' }),
)

export type OrchestrationNameString = v.InferOutput<typeof OrchestrationNameStringSchema>

export const Generic512CharStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'Generic512CharString' }),
)

export type Generic512CharString = v.InferOutput<typeof Generic512CharStringSchema>

export const TimestampValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'TimestampValue' }),
)

export type TimestampValue = v.InferOutput<typeof TimestampValueSchema>

export const BlueprintParameterSpecSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(131072)),
  v.metadata({ ref: 'BlueprintParameterSpec' }),
)

export type BlueprintParameterSpec = v.InferOutput<typeof BlueprintParameterSpecSchema>

export const GenericStringSchema = v.pipe(v.string(), v.metadata({ ref: 'GenericString' }))

export type GenericString = v.InferOutput<typeof GenericStringSchema>

export const BlueprintStatusSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'UPDATING', 'FAILED']),
  v.metadata({ ref: 'BlueprintStatus' }),
)

export type BlueprintStatus = v.InferOutput<typeof BlueprintStatusSchema>

export const ErrorStringSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorString' }))

export type ErrorString = v.InferOutput<typeof ErrorStringSchema>

export const LastActiveDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Description: v.intersect([
          Generic512CharStringSchema,
          v.pipe(v.any(), v.description('The description of the blueprint.')),
        ]),
        LastModifiedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The date and time the blueprint was last modified.')),
        ]),
        ParameterSpec: v.intersect([
          BlueprintParameterSpecSchema,
          v.pipe(
            v.any(),
            v.description('A JSON string specifying the parameters for the blueprint.'),
          ),
        ]),
        BlueprintLocation: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a path in Amazon S3 where the blueprint is published by the Glue developer.',
            ),
          ),
        ]),
        BlueprintServiceLocation: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a path in Amazon S3 where the blueprint is copied when you create or update the blueprint.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'When there are multiple versions of a blueprint and the latest version has some errors, this attribute indicates the last successful blueprint definition that is available with the service.',
    ),
  ),
  v.metadata({ ref: 'LastActiveDefinition' }),
)

export type LastActiveDefinition = v.InferOutput<typeof LastActiveDefinitionSchema>

export const BlueprintSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          OrchestrationNameStringSchema,
          v.pipe(v.any(), v.description('The name of the blueprint.')),
        ]),
        Description: v.intersect([
          Generic512CharStringSchema,
          v.pipe(v.any(), v.description('The description of the blueprint.')),
        ]),
        CreatedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The date and time the blueprint was registered.')),
        ]),
        LastModifiedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The date and time the blueprint was last modified.')),
        ]),
        ParameterSpec: v.intersect([
          BlueprintParameterSpecSchema,
          v.pipe(
            v.any(),
            v.description(
              'A JSON string that indicates the list of parameter specifications for the blueprint.',
            ),
          ),
        ]),
        BlueprintLocation: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the path in Amazon S3 where the blueprint is published.'),
          ),
        ]),
        BlueprintServiceLocation: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a path in Amazon S3 where the blueprint is copied when you call <code>CreateBlueprint/UpdateBlueprint</code> to register the blueprint in Glue.',
            ),
          ),
        ]),
        Status: v.intersect([
          BlueprintStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the blueprint registration.</p> <ul> <li> <p>Creating — The blueprint registration is in progress.</p> </li> <li> <p>Active — The blueprint has been successfully registered.</p> </li> <li> <p>Updating — An update to the blueprint registration is in progress.</p> </li> <li> <p>Failed — The blueprint registration failed.</p> </li> </ul>',
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          ErrorStringSchema,
          v.pipe(v.any(), v.description('An error message.')),
        ]),
        LastActiveDefinition: v.intersect([
          LastActiveDefinitionSchema,
          v.pipe(
            v.any(),
            v.description(
              'When there are multiple versions of a blueprint and the latest version has some errors, this attribute indicates the last successful blueprint definition that is available with the service.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The details of a blueprint.'),
  ),
  v.metadata({ ref: 'Blueprint' }),
)

export type Blueprint = v.InferOutput<typeof BlueprintSchema>

export const BlueprintsSchema = v.pipe(v.array(BlueprintSchema), v.metadata({ ref: 'Blueprints' }))

export type Blueprints = v.InferOutput<typeof BlueprintsSchema>

export const BlueprintNamesSchema = v.pipe(
  v.array(OrchestrationNameStringSchema),
  v.metadata({ ref: 'BlueprintNames' }),
)

export type BlueprintNames = v.InferOutput<typeof BlueprintNamesSchema>

export const BatchGetBlueprintsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Blueprints: v.intersect([
        BlueprintsSchema,
        v.pipe(
          v.any(),
          v.description('Returns a list of blueprint as a <code>Blueprints</code> object.'),
        ),
      ]),
      MissingBlueprints: v.intersect([
        BlueprintNamesSchema,
        v.pipe(
          v.any(),
          v.description('Returns a list of <code>BlueprintNames</code> that were not found.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetBlueprintsResponse' }),
)

export type BatchGetBlueprintsResponse = v.InferOutput<typeof BatchGetBlueprintsResponseSchema>

export const BatchGetBlueprintNamesSchema = v.pipe(
  v.pipe(v.array(OrchestrationNameStringSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'BatchGetBlueprintNames' }),
)

export type BatchGetBlueprintNames = v.InferOutput<typeof BatchGetBlueprintNamesSchema>

export const NullableBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'NullableBoolean' }))

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const BatchGetBlueprintsRequestSchema = v.pipe(
  v.object({
    Names: v.intersect([
      BatchGetBlueprintNamesSchema,
      v.pipe(v.any(), v.description('A list of blueprint names.')),
    ]),
    IncludeBlueprint: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether or not to include the blueprint in the response.'),
        ),
      ]),
    ),
    IncludeParameterSpec: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether or not to include the parameters, as a JSON string, for the blueprint in the response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchGetBlueprintsRequest' }),
)

export type BatchGetBlueprintsRequest = v.InferOutput<typeof BatchGetBlueprintsRequestSchema>

export const RoleSchema = v.pipe(v.string(), v.metadata({ ref: 'Role' }))

export type Role = v.InferOutput<typeof RoleSchema>

export const PathSchema = v.pipe(v.string(), v.metadata({ ref: 'Path' }))

export type Path = v.InferOutput<typeof PathSchema>

export const PathListSchema = v.pipe(v.array(PathSchema), v.metadata({ ref: 'PathList' }))

export type PathList = v.InferOutput<typeof PathListSchema>

export const ConnectionNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ConnectionName' }))

export type ConnectionName = v.InferOutput<typeof ConnectionNameSchema>

export const NullableIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NullableInteger' }),
)

export type NullableInteger = v.InferOutput<typeof NullableIntegerSchema>

export const EventQueueArnSchema = v.pipe(v.string(), v.metadata({ ref: 'EventQueueArn' }))

export type EventQueueArn = v.InferOutput<typeof EventQueueArnSchema>

export const S3TargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Path: v.intersect([
          PathSchema,
          v.pipe(v.any(), v.description('The path to the Amazon S3 target.')),
        ]),
        Exclusions: v.intersect([
          PathListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
            ),
          ),
        ]),
        ConnectionName: v.intersect([
          ConnectionNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a connection which allows a job or crawler to access data in Amazon S3 within an Amazon Virtual Private Cloud environment (Amazon VPC).',
            ),
          ),
        ]),
        SampleSize: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sets the number of files in each leaf folder to be crawled when crawling sample files in a dataset. If not set, all the files are crawled. A valid value is an integer between 1 and 249.',
            ),
          ),
        ]),
        EventQueueArn: v.intersect([
          EventQueueArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'A valid Amazon SQS ARN. For example, <code>arn:aws:sqs:region:account:sqs</code>.',
            ),
          ),
        ]),
        DlqEventQueueArn: v.intersect([
          EventQueueArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'A valid Amazon dead-letter SQS ARN. For example, <code>arn:aws:sqs:region:account:deadLetterQueue</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies a data store in Amazon Simple Storage Service (Amazon S3).'),
  ),
  v.metadata({ ref: 'S3Target' }),
)

export type S3Target = v.InferOutput<typeof S3TargetSchema>

export const S3TargetListSchema = v.pipe(
  v.array(S3TargetSchema),
  v.metadata({ ref: 'S3TargetList' }),
)

export type S3TargetList = v.InferOutput<typeof S3TargetListSchema>

export const JdbcMetadataEntrySchema = v.pipe(
  v.picklist(['COMMENTS', 'RAWTYPES']),
  v.metadata({ ref: 'JdbcMetadataEntry' }),
)

export type JdbcMetadataEntry = v.InferOutput<typeof JdbcMetadataEntrySchema>

export const EnableAdditionalMetadataSchema = v.pipe(
  v.array(JdbcMetadataEntrySchema),
  v.metadata({ ref: 'EnableAdditionalMetadata' }),
)

export type EnableAdditionalMetadata = v.InferOutput<typeof EnableAdditionalMetadataSchema>

export const JdbcTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConnectionName: v.intersect([
          ConnectionNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the connection to use to connect to the JDBC target.'),
          ),
        ]),
        Path: v.intersect([
          PathSchema,
          v.pipe(v.any(), v.description('The path of the JDBC target.')),
        ]),
        Exclusions: v.intersect([
          PathListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
            ),
          ),
        ]),
        EnableAdditionalMetadata: v.intersect([
          EnableAdditionalMetadataSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specify a value of <code>RAWTYPES</code> or <code>COMMENTS</code> to enable additional metadata in table responses. <code>RAWTYPES</code> provides the native-level datatype. <code>COMMENTS</code> provides comments associated with a column or table in the database.</p> <p>If you do not need additional metadata, keep the field empty.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies a JDBC data store to crawl.'),
  ),
  v.metadata({ ref: 'JdbcTarget' }),
)

export type JdbcTarget = v.InferOutput<typeof JdbcTargetSchema>

export const JdbcTargetListSchema = v.pipe(
  v.array(JdbcTargetSchema),
  v.metadata({ ref: 'JdbcTargetList' }),
)

export type JdbcTargetList = v.InferOutput<typeof JdbcTargetListSchema>

export const MongoDBTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConnectionName: v.intersect([
          ConnectionNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the connection to use to connect to the Amazon DocumentDB or MongoDB target.',
            ),
          ),
        ]),
        Path: v.intersect([
          PathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The path of the Amazon DocumentDB or MongoDB target (database/collection).',
            ),
          ),
        ]),
        ScanAll: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether to scan all the records, or to sample rows from the table. Scanning all the records can take a long time when the table is not a high throughput table.</p> <p>A value of <code>true</code> means to scan all records, while a value of <code>false</code> means to sample the records. If no value is specified, the value defaults to <code>true</code>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies an Amazon DocumentDB or MongoDB data store to crawl.'),
  ),
  v.metadata({ ref: 'MongoDBTarget' }),
)

export type MongoDBTarget = v.InferOutput<typeof MongoDBTargetSchema>

export const MongoDBTargetListSchema = v.pipe(
  v.array(MongoDBTargetSchema),
  v.metadata({ ref: 'MongoDBTargetList' }),
)

export type MongoDBTargetList = v.InferOutput<typeof MongoDBTargetListSchema>

export const NullableDoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'NullableDouble' }))

export type NullableDouble = v.InferOutput<typeof NullableDoubleSchema>

export const DynamoDBTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Path: v.intersect([
          PathSchema,
          v.pipe(v.any(), v.description('The name of the DynamoDB table to crawl.')),
        ]),
        scanAll: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether to scan all the records, or to sample rows from the table. Scanning all the records can take a long time when the table is not a high throughput table.</p> <p>A value of <code>true</code> means to scan all records, while a value of <code>false</code> means to sample the records. If no value is specified, the value defaults to <code>true</code>.</p>',
            ),
          ),
        ]),
        scanRate: v.intersect([
          NullableDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The percentage of the configured read capacity units to use by the Glue crawler. Read capacity units is a term defined by DynamoDB, and is a numeric value that acts as rate limiter for the number of reads that can be performed on that table per second.</p> <p>The valid values are null or a value between 0.1 to 1.5. A null value is used when user does not provide a value, and defaults to 0.5 of the configured Read Capacity Unit (for provisioned tables), or 0.25 of the max configured Read Capacity Unit (for tables using on-demand mode).</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies an Amazon DynamoDB table to crawl.'),
  ),
  v.metadata({ ref: 'DynamoDBTarget' }),
)

export type DynamoDBTarget = v.InferOutput<typeof DynamoDBTargetSchema>

export const DynamoDBTargetListSchema = v.pipe(
  v.array(DynamoDBTargetSchema),
  v.metadata({ ref: 'DynamoDBTargetList' }),
)

export type DynamoDBTargetList = v.InferOutput<typeof DynamoDBTargetListSchema>

export const CatalogTablesListSchema = v.pipe(
  v.pipe(v.array(NameStringSchema), v.minLength(1)),
  v.metadata({ ref: 'CatalogTablesList' }),
)

export type CatalogTablesList = v.InferOutput<typeof CatalogTablesListSchema>

export const CatalogTargetSchema = v.pipe(
  v.pipe(
    v.object({
      DatabaseName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the database to be synchronized.')),
      ]),
      Tables: v.intersect([
        CatalogTablesListSchema,
        v.pipe(v.any(), v.description('A list of the tables to be synchronized.')),
      ]),
      ConnectionName: v.optional(
        v.intersect([
          ConnectionNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the connection for an Amazon S3-backed Data Catalog table to be a target of the crawl when using a <code>Catalog</code> connection type paired with a <code>NETWORK</code> Connection type.',
            ),
          ),
        ]),
      ),
      EventQueueArn: v.optional(
        v.intersect([
          EventQueueArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'A valid Amazon SQS ARN. For example, <code>arn:aws:sqs:region:account:sqs</code>.',
            ),
          ),
        ]),
      ),
      DlqEventQueueArn: v.optional(
        v.intersect([
          EventQueueArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'A valid Amazon dead-letter SQS ARN. For example, <code>arn:aws:sqs:region:account:deadLetterQueue</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies an Glue Data Catalog target.'),
  ),
  v.metadata({ ref: 'CatalogTarget' }),
)

export type CatalogTarget = v.InferOutput<typeof CatalogTargetSchema>

export const CatalogTargetListSchema = v.pipe(
  v.array(CatalogTargetSchema),
  v.metadata({ ref: 'CatalogTargetList' }),
)

export type CatalogTargetList = v.InferOutput<typeof CatalogTargetListSchema>

export const DeltaTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeltaTables: v.intersect([
          PathListSchema,
          v.pipe(v.any(), v.description('A list of the Amazon S3 paths to the Delta tables.')),
        ]),
        ConnectionName: v.intersect([
          ConnectionNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the connection to use to connect to the Delta table target.',
            ),
          ),
        ]),
        WriteManifest: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Specifies whether to write the manifest files to the Delta table path.'),
          ),
        ]),
        CreateNativeDeltaTable: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the crawler will create native tables, to allow integration with query engines that support querying of the Delta transaction log directly.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies a Delta data store to crawl one or more Delta tables.'),
  ),
  v.metadata({ ref: 'DeltaTarget' }),
)

export type DeltaTarget = v.InferOutput<typeof DeltaTargetSchema>

export const DeltaTargetListSchema = v.pipe(
  v.array(DeltaTargetSchema),
  v.metadata({ ref: 'DeltaTargetList' }),
)

export type DeltaTargetList = v.InferOutput<typeof DeltaTargetListSchema>

export const IcebergTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Paths: v.intersect([
          PathListSchema,
          v.pipe(
            v.any(),
            v.description(
              'One or more Amazon S3 paths that contains Iceberg metadata folders as <code>s3://bucket/prefix</code>.',
            ),
          ),
        ]),
        ConnectionName: v.intersect([
          ConnectionNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the connection to use to connect to the Iceberg target.'),
          ),
        ]),
        Exclusions: v.intersect([
          PathListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
            ),
          ),
        ]),
        MaximumTraversalDepth: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum depth of Amazon S3 paths that the crawler can traverse to discover the Iceberg metadata folder in your Amazon S3 path. Used to limit the crawler run time.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies an Apache Iceberg data source where Iceberg tables are stored in Amazon S3.',
    ),
  ),
  v.metadata({ ref: 'IcebergTarget' }),
)

export type IcebergTarget = v.InferOutput<typeof IcebergTargetSchema>

export const IcebergTargetListSchema = v.pipe(
  v.array(IcebergTargetSchema),
  v.metadata({ ref: 'IcebergTargetList' }),
)

export type IcebergTargetList = v.InferOutput<typeof IcebergTargetListSchema>

export const HudiTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Paths: v.intersect([
          PathListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An array of Amazon S3 location strings for Hudi, each indicating the root folder with which the metadata files for a Hudi table resides. The Hudi folder may be located in a child folder of the root folder.</p> <p>The crawler will scan all folders underneath a path for a Hudi folder.</p>',
            ),
          ),
        ]),
        ConnectionName: v.intersect([
          ConnectionNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the connection to use to connect to the Hudi target. If your Hudi files are stored in buckets that require VPC authorization, you can set their connection properties here.',
            ),
          ),
        ]),
        Exclusions: v.intersect([
          PathListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
            ),
          ),
        ]),
        MaximumTraversalDepth: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum depth of Amazon S3 paths that the crawler can traverse to discover the Hudi metadata folder in your Amazon S3 path. Used to limit the crawler run time.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies an Apache Hudi data source.'),
  ),
  v.metadata({ ref: 'HudiTarget' }),
)

export type HudiTarget = v.InferOutput<typeof HudiTargetSchema>

export const HudiTargetListSchema = v.pipe(
  v.array(HudiTargetSchema),
  v.metadata({ ref: 'HudiTargetList' }),
)

export type HudiTargetList = v.InferOutput<typeof HudiTargetListSchema>

export const CrawlerTargetsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3Targets: v.intersect([
          S3TargetListSchema,
          v.pipe(
            v.any(),
            v.description('Specifies Amazon Simple Storage Service (Amazon S3) targets.'),
          ),
        ]),
        JdbcTargets: v.intersect([
          JdbcTargetListSchema,
          v.pipe(v.any(), v.description('Specifies JDBC targets.')),
        ]),
        MongoDBTargets: v.intersect([
          MongoDBTargetListSchema,
          v.pipe(v.any(), v.description('Specifies Amazon DocumentDB or MongoDB targets.')),
        ]),
        DynamoDBTargets: v.intersect([
          DynamoDBTargetListSchema,
          v.pipe(v.any(), v.description('Specifies Amazon DynamoDB targets.')),
        ]),
        CatalogTargets: v.intersect([
          CatalogTargetListSchema,
          v.pipe(v.any(), v.description('Specifies Glue Data Catalog targets.')),
        ]),
        DeltaTargets: v.intersect([
          DeltaTargetListSchema,
          v.pipe(v.any(), v.description('Specifies Delta data store targets.')),
        ]),
        IcebergTargets: v.intersect([
          IcebergTargetListSchema,
          v.pipe(v.any(), v.description('Specifies Apache Iceberg data store targets.')),
        ]),
        HudiTargets: v.intersect([
          HudiTargetListSchema,
          v.pipe(v.any(), v.description('Specifies Apache Hudi data store targets.')),
        ]),
      }),
    ),
    v.description('Specifies data stores to crawl.'),
  ),
  v.metadata({ ref: 'CrawlerTargets' }),
)

export type CrawlerTargets = v.InferOutput<typeof CrawlerTargetsSchema>

export const DatabaseNameSchema = v.pipe(v.string(), v.metadata({ ref: 'DatabaseName' }))

export type DatabaseName = v.InferOutput<typeof DatabaseNameSchema>

export const ClassifierNameListSchema = v.pipe(
  v.array(NameStringSchema),
  v.metadata({ ref: 'ClassifierNameList' }),
)

export type ClassifierNameList = v.InferOutput<typeof ClassifierNameListSchema>

export const RecrawlBehaviorSchema = v.pipe(
  v.picklist(['CRAWL_EVERYTHING', 'CRAWL_NEW_FOLDERS_ONLY', 'CRAWL_EVENT_MODE']),
  v.metadata({ ref: 'RecrawlBehavior' }),
)

export type RecrawlBehavior = v.InferOutput<typeof RecrawlBehaviorSchema>

export const RecrawlPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecrawlBehavior: v.intersect([
          RecrawlBehaviorSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies whether to crawl the entire dataset again or to crawl only folders that were added since the last crawler run.</p> <p>A value of <code>CRAWL_EVERYTHING</code> specifies crawling the entire dataset again.</p> <p>A value of <code>CRAWL_NEW_FOLDERS_ONLY</code> specifies crawling only folders that were added since the last crawler run.</p> <p>A value of <code>CRAWL_EVENT_MODE</code> specifies crawling only the changes identified by Amazon S3 events.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'When crawling an Amazon S3 data source after the first crawl is complete, specifies whether to crawl the entire dataset again or to crawl only folders that were added since the last crawler run. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/incremental-crawls.html">Incremental Crawls in Glue</a> in the developer guide.',
    ),
  ),
  v.metadata({ ref: 'RecrawlPolicy' }),
)

export type RecrawlPolicy = v.InferOutput<typeof RecrawlPolicySchema>

export const UpdateBehaviorSchema = v.pipe(
  v.picklist(['LOG', 'UPDATE_IN_DATABASE']),
  v.metadata({ ref: 'UpdateBehavior' }),
)

export type UpdateBehavior = v.InferOutput<typeof UpdateBehaviorSchema>

export const DeleteBehaviorSchema = v.pipe(
  v.picklist(['LOG', 'DELETE_FROM_DATABASE', 'DEPRECATE_IN_DATABASE']),
  v.metadata({ ref: 'DeleteBehavior' }),
)

export type DeleteBehavior = v.InferOutput<typeof DeleteBehaviorSchema>

export const SchemaChangePolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UpdateBehavior: v.intersect([
          UpdateBehaviorSchema,
          v.pipe(
            v.any(),
            v.description('The update behavior when the crawler finds a changed schema.'),
          ),
        ]),
        DeleteBehavior: v.intersect([
          DeleteBehaviorSchema,
          v.pipe(
            v.any(),
            v.description('The deletion behavior when the crawler finds a deleted object.'),
          ),
        ]),
      }),
    ),
    v.description('A policy that specifies update and deletion behaviors for the crawler.'),
  ),
  v.metadata({ ref: 'SchemaChangePolicy' }),
)

export type SchemaChangePolicy = v.InferOutput<typeof SchemaChangePolicySchema>

export const CrawlerLineageSettingsSchema = v.pipe(
  v.picklist(['ENABLE', 'DISABLE']),
  v.metadata({ ref: 'CrawlerLineageSettings' }),
)

export type CrawlerLineageSettings = v.InferOutput<typeof CrawlerLineageSettingsSchema>

export const LineageConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CrawlerLineageSettings: v.intersect([
          CrawlerLineageSettingsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies whether data lineage is enabled for the crawler. Valid values are:</p> <ul> <li> <p>ENABLE: enables data lineage for the crawler</p> </li> <li> <p>DISABLE: disables data lineage for the crawler</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies data lineage configuration settings for the crawler.'),
  ),
  v.metadata({ ref: 'LineageConfiguration' }),
)

export type LineageConfiguration = v.InferOutput<typeof LineageConfigurationSchema>

export const CrawlerStateSchema = v.pipe(
  v.picklist(['READY', 'RUNNING', 'STOPPING']),
  v.metadata({ ref: 'CrawlerState' }),
)

export type CrawlerState = v.InferOutput<typeof CrawlerStateSchema>

export const TablePrefixSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
  v.metadata({ ref: 'TablePrefix' }),
)

export type TablePrefix = v.InferOutput<typeof TablePrefixSchema>

export const CronExpressionSchema = v.pipe(v.string(), v.metadata({ ref: 'CronExpression' }))

export type CronExpression = v.InferOutput<typeof CronExpressionSchema>

export const ScheduleStateSchema = v.pipe(
  v.picklist(['SCHEDULED', 'NOT_SCHEDULED', 'TRANSITIONING']),
  v.metadata({ ref: 'ScheduleState' }),
)

export type ScheduleState = v.InferOutput<typeof ScheduleStateSchema>

export const ScheduleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScheduleExpression: v.intersect([
          CronExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
            ),
          ),
        ]),
        State: v.intersect([
          ScheduleStateSchema,
          v.pipe(v.any(), v.description('The state of the schedule.')),
        ]),
      }),
    ),
    v.description('A scheduling object using a <code>cron</code> statement to schedule an event.'),
  ),
  v.metadata({ ref: 'Schedule' }),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const MillisecondsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MillisecondsCount' }),
)

export type MillisecondsCount = v.InferOutput<typeof MillisecondsCountSchema>

export const LastCrawlStatusSchema = v.pipe(
  v.picklist(['SUCCEEDED', 'CANCELLED', 'FAILED']),
  v.metadata({ ref: 'LastCrawlStatus' }),
)

export type LastCrawlStatus = v.InferOutput<typeof LastCrawlStatusSchema>

export const LogGroupSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\.\-_\/#A-Za-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'LogGroup' }),
)

export type LogGroup = v.InferOutput<typeof LogGroupSchema>

export const LogStreamSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^:*]*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'LogStream' }),
)

export type LogStream = v.InferOutput<typeof LogStreamSchema>

export const MessagePrefixSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'MessagePrefix' }),
)

export type MessagePrefix = v.InferOutput<typeof MessagePrefixSchema>

export const LastCrawlInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          LastCrawlStatusSchema,
          v.pipe(v.any(), v.description('Status of the last crawl.')),
        ]),
        ErrorMessage: v.intersect([
          DescriptionStringSchema,
          v.pipe(
            v.any(),
            v.description('If an error occurred, the error information about the last crawl.'),
          ),
        ]),
        LogGroup: v.intersect([
          LogGroupSchema,
          v.pipe(v.any(), v.description('The log group for the last crawl.')),
        ]),
        LogStream: v.intersect([
          LogStreamSchema,
          v.pipe(v.any(), v.description('The log stream for the last crawl.')),
        ]),
        MessagePrefix: v.intersect([
          MessagePrefixSchema,
          v.pipe(v.any(), v.description('The prefix for a message about this crawl.')),
        ]),
        StartTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which the crawl started.')),
        ]),
      }),
    ),
    v.description('Status and error information about the most recent crawl.'),
  ),
  v.metadata({ ref: 'LastCrawlInfo' }),
)

export type LastCrawlInfo = v.InferOutput<typeof LastCrawlInfoSchema>

export const VersionIdSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'VersionId' }),
)

export type VersionId = v.InferOutput<typeof VersionIdSchema>

export const CrawlerConfigurationSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CrawlerConfiguration' }),
)

export type CrawlerConfiguration = v.InferOutput<typeof CrawlerConfigurationSchema>

export const CrawlerSecurityConfigurationSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
  v.metadata({ ref: 'CrawlerSecurityConfiguration' }),
)

export type CrawlerSecurityConfiguration = v.InferOutput<typeof CrawlerSecurityConfigurationSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(12)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const LakeFormationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UseLakeFormationCredentials: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether to use Lake Formation credentials for the crawler instead of the IAM role credentials.',
            ),
          ),
        ]),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Required for cross account crawls. For same account crawls as the target data, this can be left as null.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies Lake Formation configuration settings for the crawler.'),
  ),
  v.metadata({ ref: 'LakeFormationConfiguration' }),
)

export type LakeFormationConfiguration = v.InferOutput<typeof LakeFormationConfigurationSchema>

export const CrawlerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the crawler.')),
        ]),
        Role: v.intersect([
          RoleSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Amazon Resource Name (ARN) of an IAM role that's used to access customer resources, such as Amazon Simple Storage Service (Amazon S3) data.",
            ),
          ),
        ]),
        Targets: v.intersect([
          CrawlerTargetsSchema,
          v.pipe(v.any(), v.description('A collection of targets to crawl.')),
        ]),
        DatabaseName: v.intersect([
          DatabaseNameSchema,
          v.pipe(
            v.any(),
            v.description("The name of the database in which the crawler's output is stored."),
          ),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A description of the crawler.')),
        ]),
        Classifiers: v.intersect([
          ClassifierNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of UTF-8 strings that specify the custom classifiers that are associated with the crawler.',
            ),
          ),
        ]),
        RecrawlPolicy: v.intersect([
          RecrawlPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              'A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.',
            ),
          ),
        ]),
        SchemaChangePolicy: v.intersect([
          SchemaChangePolicySchema,
          v.pipe(
            v.any(),
            v.description('The policy that specifies update and delete behaviors for the crawler.'),
          ),
        ]),
        LineageConfiguration: v.intersect([
          LineageConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A configuration that specifies whether data lineage is enabled for the crawler.',
            ),
          ),
        ]),
        State: v.intersect([
          CrawlerStateSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether the crawler is running, or whether a run is pending.'),
          ),
        ]),
        TablePrefix: v.intersect([
          TablePrefixSchema,
          v.pipe(
            v.any(),
            v.description('The prefix added to the names of tables that are created.'),
          ),
        ]),
        Schedule: v.intersect([
          ScheduleSchema,
          v.pipe(
            v.any(),
            v.description('For scheduled crawlers, the schedule when the crawler runs.'),
          ),
        ]),
        CrawlElapsedTime: v.intersect([
          MillisecondsCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the crawler is running, contains the total time elapsed since the last crawl began.',
            ),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that the crawler was created.')),
        ]),
        LastUpdated: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that the crawler was last updated.')),
        ]),
        LastCrawl: v.intersect([
          LastCrawlInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the last crawl, and potentially error information if an error occurred.',
            ),
          ),
        ]),
        Version: v.intersect([
          VersionIdSchema,
          v.pipe(v.any(), v.description('The version of the crawler.')),
        ]),
        Configuration: v.intersect([
          CrawlerConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler\'s behavior. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html">Setting crawler configuration options</a>.',
            ),
          ),
        ]),
        CrawlerSecurityConfiguration: v.intersect([
          CrawlerSecurityConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.',
            ),
          ),
        ]),
        LakeFormationConfiguration: v.intersect([
          LakeFormationConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the crawler should use Lake Formation credentials for the crawler instead of the IAM role credentials.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies a crawler program that examines a data source and uses classifiers to try to determine its schema. If successful, the crawler records metadata concerning the data source in the Glue Data Catalog.',
    ),
  ),
  v.metadata({ ref: 'Crawler' }),
)

export type Crawler = v.InferOutput<typeof CrawlerSchema>

export const CrawlerListSchema = v.pipe(v.array(CrawlerSchema), v.metadata({ ref: 'CrawlerList' }))

export type CrawlerList = v.InferOutput<typeof CrawlerListSchema>

export const CrawlerNameListSchema = v.pipe(
  v.pipe(v.array(NameStringSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'CrawlerNameList' }),
)

export type CrawlerNameList = v.InferOutput<typeof CrawlerNameListSchema>

export const BatchGetCrawlersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Crawlers: v.intersect([
        CrawlerListSchema,
        v.pipe(v.any(), v.description('A list of crawler definitions.')),
      ]),
      CrawlersNotFound: v.intersect([
        CrawlerNameListSchema,
        v.pipe(v.any(), v.description('A list of names of crawlers that were not found.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetCrawlersResponse' }),
)

export type BatchGetCrawlersResponse = v.InferOutput<typeof BatchGetCrawlersResponseSchema>

export const BatchGetCrawlersRequestSchema = v.pipe(
  v.object({
    CrawlerNames: v.intersect([
      CrawlerNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of crawler names, which might be the names returned from the <code>ListCrawlers</code> operation.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchGetCrawlersRequest' }),
)

export type BatchGetCrawlersRequest = v.InferOutput<typeof BatchGetCrawlersRequestSchema>

export const ContextWordsSchema = v.pipe(
  v.pipe(v.array(NameStringSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'ContextWords' }),
)

export type ContextWords = v.InferOutput<typeof ContextWordsSchema>

export const CustomEntityTypeSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name for the custom pattern that allows it to be retrieved or deleted later. This name must be unique per Amazon Web Services account.',
          ),
        ),
      ]),
      RegexString: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A regular expression string that is used for detecting sensitive data in a custom pattern.',
          ),
        ),
      ]),
      ContextWords: v.optional(
        v.intersect([
          ContextWordsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of context words. If none of these context words are found within the vicinity of the regular expression the data will not be detected as sensitive data.</p> <p>If no context words are passed only a regular expression is checked.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'An object representing a custom pattern for detecting sensitive data across the columns and rows of your structured data.',
    ),
  ),
  v.metadata({ ref: 'CustomEntityType' }),
)

export type CustomEntityType = v.InferOutput<typeof CustomEntityTypeSchema>

export const CustomEntityTypesSchema = v.pipe(
  v.array(CustomEntityTypeSchema),
  v.metadata({ ref: 'CustomEntityTypes' }),
)

export type CustomEntityTypes = v.InferOutput<typeof CustomEntityTypesSchema>

export const CustomEntityTypeNamesSchema = v.pipe(
  v.pipe(v.array(NameStringSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'CustomEntityTypeNames' }),
)

export type CustomEntityTypeNames = v.InferOutput<typeof CustomEntityTypeNamesSchema>

export const BatchGetCustomEntityTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      CustomEntityTypes: v.intersect([
        CustomEntityTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>CustomEntityType</code> objects representing the custom patterns that have been created.',
          ),
        ),
      ]),
      CustomEntityTypesNotFound: v.intersect([
        CustomEntityTypeNamesSchema,
        v.pipe(
          v.any(),
          v.description('A list of the names of custom patterns that were not found.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetCustomEntityTypesResponse' }),
)

export type BatchGetCustomEntityTypesResponse = v.InferOutput<
  typeof BatchGetCustomEntityTypesResponseSchema
>

export const BatchGetCustomEntityTypesRequestSchema = v.pipe(
  v.object({
    Names: v.intersect([
      CustomEntityTypeNamesSchema,
      v.pipe(
        v.any(),
        v.description('A list of names of the custom patterns that you want to retrieve.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchGetCustomEntityTypesRequest' }),
)

export type BatchGetCustomEntityTypesRequest = v.InferOutput<
  typeof BatchGetCustomEntityTypesRequestSchema
>

export const HashStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'HashString' }),
)

export type HashString = v.InferOutput<typeof HashStringSchema>

export const GenericBoundedDoubleSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
  v.metadata({ ref: 'GenericBoundedDouble' }),
)

export type GenericBoundedDouble = v.InferOutput<typeof GenericBoundedDoubleSchema>

export const GlueTableAdditionalOptionsSchema = v.pipe(
  v.record(v.string(), DescriptionStringSchema),
  v.metadata({ ref: 'GlueTableAdditionalOptions' }),
)

export type GlueTableAdditionalOptions = v.InferOutput<typeof GlueTableAdditionalOptionsSchema>

export const GlueTableSchema = v.pipe(
  v.pipe(
    v.object({
      DatabaseName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('A database name in the Glue Data Catalog.')),
      ]),
      TableName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('A table name in the Glue Data Catalog.')),
      ]),
      CatalogId: v.optional(
        v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('A unique identifier for the Glue Data Catalog.')),
        ]),
      ),
      ConnectionName: v.optional(
        v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the connection to the Glue Data Catalog.')),
        ]),
      ),
      AdditionalOptions: v.optional(
        v.intersect([
          GlueTableAdditionalOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Additional options for the table. Currently there are two keys supported:</p> <ul> <li> <p> <code>pushDownPredicate</code>: to filter on partitions without having to list and read all the files in your dataset.</p> </li> <li> <p> <code>catalogPartitionPredicate</code>: to use server-side partition pruning using partition indexes in the Glue Data Catalog.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The database and table in the Glue Data Catalog that is used for input or output data.',
    ),
  ),
  v.metadata({ ref: 'GlueTable' }),
)

export type GlueTable = v.InferOutput<typeof GlueTableSchema>

export const DataSourceSchema = v.pipe(
  v.pipe(
    v.object({
      GlueTable: v.intersect([GlueTableSchema, v.pipe(v.any(), v.description('An Glue table.'))]),
    }),
    v.description('A data source (an Glue table) for which you want data quality results.'),
  ),
  v.metadata({ ref: 'DataSource' }),
)

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const DataQualityRuleResultStatusSchema = v.pipe(
  v.picklist(['PASS', 'FAIL', 'ERROR']),
  v.metadata({ ref: 'DataQualityRuleResultStatus' }),
)

export type DataQualityRuleResultStatus = v.InferOutput<typeof DataQualityRuleResultStatusSchema>

export const EvaluatedMetricsMapSchema = v.pipe(
  v.record(v.string(), NullableDoubleSchema),
  v.metadata({ ref: 'EvaluatedMetricsMap' }),
)

export type EvaluatedMetricsMap = v.InferOutput<typeof EvaluatedMetricsMapSchema>

export const DataQualityRuleResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the data quality rule.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A description of the data quality rule.')),
        ]),
        EvaluationMessage: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('An evaluation message.')),
        ]),
        Result: v.intersect([
          DataQualityRuleResultStatusSchema,
          v.pipe(v.any(), v.description('A pass or fail status for the rule.')),
        ]),
        EvaluatedMetrics: v.intersect([
          EvaluatedMetricsMapSchema,
          v.pipe(
            v.any(),
            v.description('A map of metrics associated with the evaluation of the rule.'),
          ),
        ]),
      }),
    ),
    v.description('Describes the result of the evaluation of a data quality rule.'),
  ),
  v.metadata({ ref: 'DataQualityRuleResult' }),
)

export type DataQualityRuleResult = v.InferOutput<typeof DataQualityRuleResultSchema>

export const DataQualityRuleResultsSchema = v.pipe(
  v.pipe(v.array(DataQualityRuleResultSchema), v.minLength(1), v.maxLength(2000)),
  v.metadata({ ref: 'DataQualityRuleResults' }),
)

export type DataQualityRuleResults = v.InferOutput<typeof DataQualityRuleResultsSchema>

export const DataQualityResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResultId: v.intersect([
          HashStringSchema,
          v.pipe(v.any(), v.description('A unique result ID for the data quality result.')),
        ]),
        Score: v.intersect([
          GenericBoundedDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'An aggregate data quality score. Represents the ratio of rules that passed to the total number of rules.',
            ),
          ),
        ]),
        DataSource: v.intersect([
          DataSourceSchema,
          v.pipe(
            v.any(),
            v.description('The table associated with the data quality result, if any.'),
          ),
        ]),
        RulesetName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the ruleset associated with the data quality result.'),
          ),
        ]),
        EvaluationContext: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'In the context of a job in Glue Studio, each node in the canvas is typically assigned some sort of name and data quality nodes will have names. In the case of multiple nodes, the <code>evaluationContext</code> can differentiate the nodes.',
            ),
          ),
        ]),
        StartedOn: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time when this data quality run started.')),
        ]),
        CompletedOn: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time when this data quality run completed.')),
        ]),
        JobName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The job name associated with the data quality result, if any.'),
          ),
        ]),
        JobRunId: v.intersect([
          HashStringSchema,
          v.pipe(
            v.any(),
            v.description('The job run ID associated with the data quality result, if any.'),
          ),
        ]),
        RulesetEvaluationRunId: v.intersect([
          HashStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique run ID for the ruleset evaluation for this data quality result.',
            ),
          ),
        ]),
        RuleResults: v.intersect([
          DataQualityRuleResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataQualityRuleResult</code> objects representing the results for each rule. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a data quality result.'),
  ),
  v.metadata({ ref: 'DataQualityResult' }),
)

export type DataQualityResult = v.InferOutput<typeof DataQualityResultSchema>

export const DataQualityResultsListSchema = v.pipe(
  v.array(DataQualityResultSchema),
  v.metadata({ ref: 'DataQualityResultsList' }),
)

export type DataQualityResultsList = v.InferOutput<typeof DataQualityResultsListSchema>

export const DataQualityResultIdsSchema = v.pipe(
  v.pipe(v.array(HashStringSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'DataQualityResultIds' }),
)

export type DataQualityResultIds = v.InferOutput<typeof DataQualityResultIdsSchema>

export const BatchGetDataQualityResultResponseSchema = v.pipe(
  v.object({
    Results: v.intersect([
      DataQualityResultsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>DataQualityResult</code> objects representing the data quality results.',
        ),
      ),
    ]),
    ResultsNotFound: v.optional(
      v.intersect([
        DataQualityResultIdsSchema,
        v.pipe(v.any(), v.description('A list of result IDs for which results were not found.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchGetDataQualityResultResponse' }),
)

export type BatchGetDataQualityResultResponse = v.InferOutput<
  typeof BatchGetDataQualityResultResponseSchema
>

export const BatchGetDataQualityResultRequestSchema = v.pipe(
  v.object({
    ResultIds: v.intersect([
      DataQualityResultIdsSchema,
      v.pipe(v.any(), v.description('A list of unique result IDs for the data quality results.')),
    ]),
  }),
  v.metadata({ ref: 'BatchGetDataQualityResultRequest' }),
)

export type BatchGetDataQualityResultRequest = v.InferOutput<
  typeof BatchGetDataQualityResultRequestSchema
>

export const RoleArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:aws:iam::\d{12}:role\/.*/)),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const StringListSchema = v.pipe(
  v.array(GenericStringSchema),
  v.metadata({ ref: 'StringList' }),
)

export type StringList = v.InferOutput<typeof StringListSchema>

export const IntegerValueSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'IntegerValue' }),
)

export type IntegerValue = v.InferOutput<typeof IntegerValueSchema>

export const WorkerTypeSchema = v.pipe(
  v.picklist(['Standard', 'G.1X', 'G.2X', 'G.025X', 'G.4X', 'G.8X', 'Z.2X']),
  v.metadata({ ref: 'WorkerType' }),
)

export type WorkerType = v.InferOutput<typeof WorkerTypeSchema>

export const GlueVersionStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\w+\.\w+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'GlueVersionString' }),
)

export type GlueVersionString = v.InferOutput<typeof GlueVersionStringSchema>

export const PublicKeysListSchema = v.pipe(
  v.pipe(v.array(GenericStringSchema), v.maxLength(5)),
  v.metadata({ ref: 'PublicKeysList' }),
)

export type PublicKeysList = v.InferOutput<typeof PublicKeysListSchema>

export const MapValueSchema = v.pipe(
  v.record(v.string(), GenericStringSchema),
  v.metadata({ ref: 'MapValue' }),
)

export type MapValue = v.InferOutput<typeof MapValueSchema>

export const DevEndpointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EndpointName: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The name of the <code>DevEndpoint</code>.')),
        ]),
        RoleArn: v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the IAM role used in this <code>DevEndpoint</code>.',
            ),
          ),
        ]),
        SecurityGroupIds: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of security group identifiers used in this <code>DevEndpoint</code>.',
            ),
          ),
        ]),
        SubnetId: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The subnet ID for this <code>DevEndpoint</code>.')),
        ]),
        YarnEndpointAddress: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The YARN endpoint address used by this <code>DevEndpoint</code>.'),
          ),
        ]),
        PrivateAddress: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A private IP address to access the <code>DevEndpoint</code> within a VPC if the <code>DevEndpoint</code> is created within one. The <code>PrivateAddress</code> field is present only when you create the <code>DevEndpoint</code> within your VPC.',
            ),
          ),
        ]),
        ZeppelinRemoteSparkInterpreterPort: v.intersect([
          IntegerValueSchema,
          v.pipe(
            v.any(),
            v.description('The Apache Zeppelin port for the remote Apache Spark interpreter.'),
          ),
        ]),
        PublicAddress: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The public IP address used by this <code>DevEndpoint</code>. The <code>PublicAddress</code> field is present only when you create a non-virtual private cloud (VPC) <code>DevEndpoint</code>.',
            ),
          ),
        ]),
        Status: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The current status of this <code>DevEndpoint</code>.')),
        ]),
        WorkerType: v.intersect([
          WorkerTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of predefined worker that is allocated to the development endpoint. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPU, 16 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPU, 32 GB of memory, 128 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> </ul> <p>Known issue: when a development endpoint is created with the <code>G.2X</code> <code>WorkerType</code> configuration, the Spark drivers for the development endpoint will run on 4 vCPU, 16 GB of memory, and a 64 GB disk. </p>',
            ),
          ),
        ]),
        GlueVersion: v.intersect([
          GlueVersionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for running your ETL scripts on development endpoints. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Development endpoints that are created without specifying a Glue version default to Glue 0.9.</p> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
            ),
          ),
        ]),
        NumberOfWorkers: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of workers of a defined <code>workerType</code> that are allocated to the development endpoint.</p> <p>The maximum number of workers you can define are 299 for <code>G.1X</code>, and 149 for <code>G.2X</code>. </p>',
            ),
          ),
        ]),
        NumberOfNodes: v.intersect([
          IntegerValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of Glue Data Processing Units (DPUs) allocated to this <code>DevEndpoint</code>.',
            ),
          ),
        ]),
        AvailabilityZone: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services Availability Zone where this <code>DevEndpoint</code> is located.',
            ),
          ),
        ]),
        VpcId: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the virtual private cloud (VPC) used by this <code>DevEndpoint</code>.',
            ),
          ),
        ]),
        ExtraPythonLibsS3Path: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The paths to one or more Python libraries in an Amazon S3 bucket that should be loaded in your <code>DevEndpoint</code>. Multiple values must be complete paths separated by a comma.</p> <note> <p>You can only use pure Python libraries with a <code>DevEndpoint</code>. Libraries that rely on C extensions, such as the <a href="http://pandas.pydata.org/">pandas</a> Python data analysis library, are not currently supported.</p> </note>',
            ),
          ),
        ]),
        ExtraJarsS3Path: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The path to one or more Java <code>.jar</code> files in an S3 bucket that should be loaded in your <code>DevEndpoint</code>.</p> <note> <p>You can only use pure Java/Scala libraries with a <code>DevEndpoint</code>.</p> </note>',
            ),
          ),
        ]),
        FailureReason: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The reason for a current failure in this <code>DevEndpoint</code>.'),
          ),
        ]),
        LastUpdateStatus: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The status of the last update.')),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampValueSchema,
          v.pipe(
            v.any(),
            v.description('The point in time at which this DevEndpoint was created.'),
          ),
        ]),
        LastModifiedTimestamp: v.intersect([
          TimestampValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The point in time at which this <code>DevEndpoint</code> was last modified.',
            ),
          ),
        ]),
        PublicKey: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The public key to be used by this <code>DevEndpoint</code> for authentication. This attribute is provided for backward compatibility because the recommended attribute to use is public keys.',
            ),
          ),
        ]),
        PublicKeys: v.intersect([
          PublicKeysListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of public keys to be used by the <code>DevEndpoints</code> for authentication. Using this attribute is preferred over a single public key because the public keys allow you to have a different private key per client.</p> <note> <p>If you previously created an endpoint with a public key, you must remove that key to be able to set a list of public keys. Call the <code>UpdateDevEndpoint</code> API operation with the public key content in the <code>deletePublicKeys</code> attribute, and the list of new keys in the <code>addPublicKeys</code> attribute.</p> </note>',
            ),
          ),
        ]),
        SecurityConfiguration: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the <code>SecurityConfiguration</code> structure to be used with this <code>DevEndpoint</code>.',
            ),
          ),
        ]),
        Arguments: v.intersect([
          MapValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A map of arguments used to configure the <code>DevEndpoint</code>.</p> <p>Valid arguments are:</p> <ul> <li> <p> <code>"--enable-glue-datacatalog": ""</code> </p> </li> </ul> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A development endpoint where a developer can remotely debug extract, transform, and load (ETL) scripts.',
    ),
  ),
  v.metadata({ ref: 'DevEndpoint' }),
)

export type DevEndpoint = v.InferOutput<typeof DevEndpointSchema>

export const DevEndpointListSchema = v.pipe(
  v.array(DevEndpointSchema),
  v.metadata({ ref: 'DevEndpointList' }),
)

export type DevEndpointList = v.InferOutput<typeof DevEndpointListSchema>

export const DevEndpointNamesSchema = v.pipe(
  v.pipe(v.array(GenericStringSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'DevEndpointNames' }),
)

export type DevEndpointNames = v.InferOutput<typeof DevEndpointNamesSchema>

export const BatchGetDevEndpointsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DevEndpoints: v.intersect([
        DevEndpointListSchema,
        v.pipe(v.any(), v.description('A list of <code>DevEndpoint</code> definitions.')),
      ]),
      DevEndpointsNotFound: v.intersect([
        DevEndpointNamesSchema,
        v.pipe(v.any(), v.description('A list of <code>DevEndpoints</code> not found.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetDevEndpointsResponse' }),
)

export type BatchGetDevEndpointsResponse = v.InferOutput<typeof BatchGetDevEndpointsResponseSchema>

export const BatchGetDevEndpointsRequestSchema = v.pipe(
  v.object({
    DevEndpointNames: v.intersect([
      DevEndpointNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of <code>DevEndpoint</code> names, which might be the names returned from the <code>ListDevEndpoint</code> operation.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchGetDevEndpointsRequest' }),
)

export type BatchGetDevEndpointsRequest = v.InferOutput<typeof BatchGetDevEndpointsRequestSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const UriStringSchema = v.pipe(v.string(), v.metadata({ ref: 'UriString' }))

export type UriString = v.InferOutput<typeof UriStringSchema>

export const RoleStringSchema = v.pipe(v.string(), v.metadata({ ref: 'RoleString' }))

export type RoleString = v.InferOutput<typeof RoleStringSchema>

export const MaxConcurrentRunsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MaxConcurrentRuns' }),
)

export type MaxConcurrentRuns = v.InferOutput<typeof MaxConcurrentRunsSchema>

export const ExecutionPropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MaxConcurrentRuns: v.intersect([
          MaxConcurrentRunsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of concurrent runs allowed for the job. The default is 1. An error is returned when this threshold is reached. The maximum value you can specify is controlled by a service limit.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An execution property of a job.'),
  ),
  v.metadata({ ref: 'ExecutionProperty' }),
)

export type ExecutionProperty = v.InferOutput<typeof ExecutionPropertySchema>

export const ScriptLocationStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(400000)),
  v.metadata({ ref: 'ScriptLocationString' }),
)

export type ScriptLocationString = v.InferOutput<typeof ScriptLocationStringSchema>

export const PythonVersionStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([2-3]|3[.]9)$/)),
  v.metadata({ ref: 'PythonVersionString' }),
)

export type PythonVersionString = v.InferOutput<typeof PythonVersionStringSchema>

export const RuntimeNameStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(64)),
  v.metadata({ ref: 'RuntimeNameString' }),
)

export type RuntimeNameString = v.InferOutput<typeof RuntimeNameStringSchema>

export const JobCommandSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the job command. For an Apache Spark ETL job, this must be <code>glueetl</code>. For a Python shell job, it must be <code>pythonshell</code>. For an Apache Spark streaming ETL job, this must be <code>gluestreaming</code>. For a Ray job, this must be <code>glueray</code>.',
            ),
          ),
        ]),
        ScriptLocation: v.intersect([
          ScriptLocationStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the Amazon Simple Storage Service (Amazon S3) path to a script that runs a job.',
            ),
          ),
        ]),
        PythonVersion: v.intersect([
          PythonVersionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Python version being used to run a Python shell job. Allowed values are 2 or 3.',
            ),
          ),
        ]),
        Runtime: v.intersect([
          RuntimeNameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'In Ray jobs, Runtime is used to specify the versions of Ray, Python and additional libraries available in your environment. This field is not used in other job types. For supported runtime environment values, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-runtimes.html">Working with Ray jobs</a> in the Glue Developer Guide.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies code that runs when a job is run.'),
  ),
  v.metadata({ ref: 'JobCommand' }),
)

export type JobCommand = v.InferOutput<typeof JobCommandSchema>

export const GenericMapSchema = v.pipe(
  v.record(v.string(), GenericStringSchema),
  v.metadata({ ref: 'GenericMap' }),
)

export type GenericMap = v.InferOutput<typeof GenericMapSchema>

export const OrchestrationStringListSchema = v.pipe(
  v.array(GenericStringSchema),
  v.metadata({ ref: 'OrchestrationStringList' }),
)

export type OrchestrationStringList = v.InferOutput<typeof OrchestrationStringListSchema>

export const ConnectionsListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Connections: v.intersect([
          OrchestrationStringListSchema,
          v.pipe(v.any(), v.description('A list of connections used by the job.')),
        ]),
      }),
    ),
    v.description('Specifies the connections used by a job.'),
  ),
  v.metadata({ ref: 'ConnectionsList' }),
)

export type ConnectionsList = v.InferOutput<typeof ConnectionsListSchema>

export const MaxRetriesSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MaxRetries' }),
)

export type MaxRetries = v.InferOutput<typeof MaxRetriesSchema>

export const TimeoutSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'Timeout' }),
)

export type Timeout = v.InferOutput<typeof TimeoutSchema>

export const NotifyDelayAfterSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'NotifyDelayAfter' }),
)

export type NotifyDelayAfter = v.InferOutput<typeof NotifyDelayAfterSchema>

export const NotificationPropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NotifyDelayAfter: v.intersect([
          NotifyDelayAfterSchema,
          v.pipe(
            v.any(),
            v.description(
              'After a job run starts, the number of minutes to wait before sending a job run delay notification.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies configuration properties of a notification.'),
  ),
  v.metadata({ ref: 'NotificationProperty' }),
)

export type NotificationProperty = v.InferOutput<typeof NotificationPropertySchema>

export const NodeNameSchema = v.pipe(v.string(), v.metadata({ ref: 'NodeName' }))

export type NodeName = v.InferOutput<typeof NodeNameSchema>

export const EnclosedInStringPropertySchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'EnclosedInStringProperty' }),
)

export type EnclosedInStringProperty = v.InferOutput<typeof EnclosedInStringPropertySchema>

export const EnclosedInStringPropertyWithQuoteSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'EnclosedInStringPropertyWithQuote' }),
)

export type EnclosedInStringPropertyWithQuote = v.InferOutput<
  typeof EnclosedInStringPropertyWithQuoteSchema
>

export const GlueStudioColumnNameStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'GlueStudioColumnNameString' }),
)

export type GlueStudioColumnNameString = v.InferOutput<typeof GlueStudioColumnNameStringSchema>

export const GlueStudioSchemaColumnSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        GlueStudioColumnNameStringSchema,
        v.pipe(v.any(), v.description('The name of the column in the Glue Studio schema.')),
      ]),
      Type: v.optional(
        v.intersect([
          ColumnTypeStringSchema,
          v.pipe(
            v.any(),
            v.description('The hive type for this column in the Glue Studio schema.'),
          ),
        ]),
      ),
    }),
    v.description('Specifies a single column in a Glue schema definition.'),
  ),
  v.metadata({ ref: 'GlueStudioSchemaColumn' }),
)

export type GlueStudioSchemaColumn = v.InferOutput<typeof GlueStudioSchemaColumnSchema>

export const GlueStudioSchemaColumnListSchema = v.pipe(
  v.array(GlueStudioSchemaColumnSchema),
  v.metadata({ ref: 'GlueStudioSchemaColumnList' }),
)

export type GlueStudioSchemaColumnList = v.InferOutput<typeof GlueStudioSchemaColumnListSchema>

export const GlueSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Columns: v.intersect([
          GlueStudioSchemaColumnListSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the column definitions that make up a Glue schema.'),
          ),
        ]),
      }),
    ),
    v.description('Specifies a user-defined schema when a schema cannot be determined by Glue.'),
  ),
  v.metadata({ ref: 'GlueSchema' }),
)

export type GlueSchema = v.InferOutput<typeof GlueSchemaSchema>

export const GlueSchemasSchema = v.pipe(
  v.array(GlueSchemaSchema),
  v.metadata({ ref: 'GlueSchemas' }),
)

export type GlueSchemas = v.InferOutput<typeof GlueSchemasSchema>

export const AthenaConnectorSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data source.')),
      ]),
      ConnectionName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description('The name of the connection that is associated with the connector.'),
        ),
      ]),
      ConnectorName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a connector that assists with accessing the data store in Glue Studio.',
          ),
        ),
      ]),
      ConnectionType: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of connection, such as marketplace.athena or custom.athena, designating a connection to an Amazon Athena data store.',
          ),
        ),
      ]),
      ConnectionTable: v.optional(
        v.intersect([
          EnclosedInStringPropertyWithQuoteSchema,
          v.pipe(v.any(), v.description('The name of the table in the data source.')),
        ]),
      ),
      SchemaName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Cloudwatch log group to read from. For example, <code>/aws-glue/jobs/output</code>.',
          ),
        ),
      ]),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the custom Athena source.')),
        ]),
      ),
    }),
    v.description('Specifies a connector to an Amazon Athena data source.'),
  ),
  v.metadata({ ref: 'AthenaConnectorSource' }),
)

export type AthenaConnectorSource = v.InferOutput<typeof AthenaConnectorSourceSchema>

export const BoxedNonNegativeLongSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'BoxedNonNegativeLong' }),
)

export type BoxedNonNegativeLong = v.InferOutput<typeof BoxedNonNegativeLongSchema>

export const EnclosedInStringPropertiesSchema = v.pipe(
  v.array(EnclosedInStringPropertySchema),
  v.metadata({ ref: 'EnclosedInStringProperties' }),
)

export type EnclosedInStringProperties = v.InferOutput<typeof EnclosedInStringPropertiesSchema>

export const GlueRecordTypeSchema = v.pipe(
  v.picklist([
    'DATE',
    'STRING',
    'TIMESTAMP',
    'INT',
    'FLOAT',
    'LONG',
    'BIGDECIMAL',
    'BYTE',
    'SHORT',
    'DOUBLE',
  ]),
  v.metadata({ ref: 'GlueRecordType' }),
)

export type GlueRecordType = v.InferOutput<typeof GlueRecordTypeSchema>

export const JDBCDataTypeMappingSchema = v.pipe(
  v.record(v.string(), GlueRecordTypeSchema),
  v.metadata({ ref: 'JDBCDataTypeMapping' }),
)

export type JDBCDataTypeMapping = v.InferOutput<typeof JDBCDataTypeMappingSchema>

export const JDBCConnectorOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FilterPredicate: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Extra condition clause to filter data from source. For example:</p> <p> <code>BillingCity='Mountain View'</code> </p> <p>When using a query instead of a table name, you should validate that the query works with the specified <code>filterPredicate</code>.</p>",
            ),
          ),
        ]),
        PartitionColumn: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              "The name of an integer column that is used for partitioning. This option works only when it's included with <code>lowerBound</code>, <code>upperBound</code>, and <code>numPartitions</code>. This option works the same way as in the Spark SQL JDBC reader.",
            ),
          ),
        ]),
        LowerBound: v.intersect([
          BoxedNonNegativeLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum value of <code>partitionColumn</code> that is used to decide partition stride.',
            ),
          ),
        ]),
        UpperBound: v.intersect([
          BoxedNonNegativeLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum value of <code>partitionColumn</code> that is used to decide partition stride.',
            ),
          ),
        ]),
        NumPartitions: v.intersect([
          BoxedNonNegativeLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of partitions. This value, along with <code>lowerBound</code> (inclusive) and <code>upperBound</code> (exclusive), form partition strides for generated <code>WHERE</code> clause expressions that are used to split the <code>partitionColumn</code>.',
            ),
          ),
        ]),
        JobBookmarkKeys: v.intersect([
          EnclosedInStringPropertiesSchema,
          v.pipe(v.any(), v.description('The name of the job bookmark keys on which to sort.')),
        ]),
        JobBookmarkKeysSortOrder: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('Specifies an ascending or descending sort order.')),
        ]),
        DataTypeMapping: v.intersect([
          JDBCDataTypeMappingSchema,
          v.pipe(
            v.any(),
            v.description(
              'Custom data type mapping that builds a mapping from a JDBC data type to an Glue data type. For example, the option <code>"dataTypeMapping":{"FLOAT":"STRING"}</code> maps data fields of JDBC type <code>FLOAT</code> into the Java <code>String</code> type by calling the <code>ResultSet.getString()</code> method of the driver, and uses it to build the Glue record. The <code>ResultSet</code> object is implemented by each driver, so the behavior is specific to the driver you use. Refer to the documentation for your JDBC driver to understand how the driver performs the conversions.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Additional connection options for the connector.'),
  ),
  v.metadata({ ref: 'JDBCConnectorOptions' }),
)

export type JDBCConnectorOptions = v.InferOutput<typeof JDBCConnectorOptionsSchema>

export const SqlQuerySchema = v.pipe(v.string(), v.metadata({ ref: 'SqlQuery' }))

export type SqlQuery = v.InferOutput<typeof SqlQuerySchema>

export const JDBCConnectorSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data source.')),
      ]),
      ConnectionName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description('The name of the connection that is associated with the connector.'),
        ),
      ]),
      ConnectorName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a connector that assists with accessing the data store in Glue Studio.',
          ),
        ),
      ]),
      ConnectionType: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of connection, such as marketplace.jdbc or custom.jdbc, designating a connection to a JDBC data store.',
          ),
        ),
      ]),
      AdditionalOptions: v.optional(
        v.intersect([
          JDBCConnectorOptionsSchema,
          v.pipe(v.any(), v.description('Additional connection options for the connector.')),
        ]),
      ),
      ConnectionTable: v.optional(
        v.intersect([
          EnclosedInStringPropertyWithQuoteSchema,
          v.pipe(v.any(), v.description('The name of the table in the data source.')),
        ]),
      ),
      Query: v.optional(
        v.intersect([
          SqlQuerySchema,
          v.pipe(
            v.any(),
            v.description(
              'The table or SQL query to get the data from. You can specify either <code>ConnectionTable</code> or <code>query</code>, but not both.',
            ),
          ),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the custom JDBC source.')),
        ]),
      ),
    }),
    v.description('Specifies a connector to a JDBC data source.'),
  ),
  v.metadata({ ref: 'JDBCConnectorSource' }),
)

export type JDBCConnectorSource = v.InferOutput<typeof JDBCConnectorSourceSchema>

export const AdditionalOptionsSchema = v.pipe(
  v.record(v.string(), EnclosedInStringPropertySchema),
  v.metadata({ ref: 'AdditionalOptions' }),
)

export type AdditionalOptions = v.InferOutput<typeof AdditionalOptionsSchema>

export const SparkConnectorSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data source.')),
      ]),
      ConnectionName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description('The name of the connection that is associated with the connector.'),
        ),
      ]),
      ConnectorName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a connector that assists with accessing the data store in Glue Studio.',
          ),
        ),
      ]),
      ConnectionType: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of connection, such as marketplace.spark or custom.spark, designating a connection to an Apache Spark data store.',
          ),
        ),
      ]),
      AdditionalOptions: v.optional(
        v.intersect([
          AdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Additional connection options for the connector.')),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies data schema for the custom spark source.')),
        ]),
      ),
    }),
    v.description('Specifies a connector to an Apache Spark data source.'),
  ),
  v.metadata({ ref: 'SparkConnectorSource' }),
)

export type SparkConnectorSource = v.InferOutput<typeof SparkConnectorSourceSchema>

export const CatalogSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data store.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to read from.')),
      ]),
    }),
    v.description('Specifies a data store in the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'CatalogSource' }),
)

export type CatalogSource = v.InferOutput<typeof CatalogSourceSchema>

export const RedshiftSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the Amazon Redshift data store.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The database table to read from.')),
      ]),
      RedshiftTmpDir: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon S3 path where temporary data can be staged when copying out of the database.',
            ),
          ),
        ]),
      ),
      TmpDirIAMRole: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('The IAM role with permissions.')),
        ]),
      ),
    }),
    v.description('Specifies an Amazon Redshift data store.'),
  ),
  v.metadata({ ref: 'RedshiftSource' }),
)

export type RedshiftSource = v.InferOutput<typeof RedshiftSourceSchema>

export const BoxedLongSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'BoxedLong' }),
)

export type BoxedLong = v.InferOutput<typeof BoxedLongSchema>

export const S3SourceAdditionalOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BoundedSize: v.intersect([
          BoxedLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sets the upper limit for the target size of the dataset in bytes that will be processed.',
            ),
          ),
        ]),
        BoundedFiles: v.intersect([
          BoxedLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sets the upper limit for the target number of files that will be processed.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies additional connection options for the Amazon S3 data store.'),
  ),
  v.metadata({ ref: 'S3SourceAdditionalOptions' }),
)

export type S3SourceAdditionalOptions = v.InferOutput<typeof S3SourceAdditionalOptionsSchema>

export const S3CatalogSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data store.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The database table to read from.')),
      ]),
      PartitionPredicate: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'Partitions satisfying this predicate are deleted. Files within the retention period in these partitions are not deleted. Set to <code>""</code> – empty by default.',
            ),
          ),
        ]),
      ),
      AdditionalOptions: v.optional(
        v.intersect([
          S3SourceAdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Specifies additional connection options.')),
        ]),
      ),
    }),
    v.description('Specifies an Amazon S3 data store in the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'S3CatalogSource' }),
)

export type S3CatalogSource = v.InferOutput<typeof S3CatalogSourceSchema>

export const CompressionTypeSchema = v.pipe(
  v.picklist(['gzip', 'bzip2']),
  v.metadata({ ref: 'CompressionType' }),
)

export type CompressionType = v.InferOutput<typeof CompressionTypeSchema>

export const BoxedBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BoxedBoolean' }))

export type BoxedBoolean = v.InferOutput<typeof BoxedBooleanSchema>

export const BoxedNonNegativeIntSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'BoxedNonNegativeInt' }),
)

export type BoxedNonNegativeInt = v.InferOutput<typeof BoxedNonNegativeIntSchema>

export const S3DirectSourceAdditionalOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BoundedSize: v.intersect([
          BoxedLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sets the upper limit for the target size of the dataset in bytes that will be processed.',
            ),
          ),
        ]),
        BoundedFiles: v.intersect([
          BoxedLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sets the upper limit for the target number of files that will be processed.',
            ),
          ),
        ]),
        EnableSamplePath: v.intersect([
          BoxedBooleanSchema,
          v.pipe(v.any(), v.description('Sets option to enable a sample path.')),
        ]),
        SamplePath: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('If enabled, specifies the sample path.')),
        ]),
      }),
    ),
    v.description('Specifies additional connection options for the Amazon S3 data store.'),
  ),
  v.metadata({ ref: 'S3DirectSourceAdditionalOptions' }),
)

export type S3DirectSourceAdditionalOptions = v.InferOutput<
  typeof S3DirectSourceAdditionalOptionsSchema
>

export const SeparatorSchema = v.pipe(
  v.picklist(['comma', 'ctrla', 'pipe', 'semicolon', 'tab']),
  v.metadata({ ref: 'Separator' }),
)

export type Separator = v.InferOutput<typeof SeparatorSchema>

export const QuoteCharSchema = v.pipe(
  v.picklist(['quote', 'quillemet', 'single_quote', 'disabled']),
  v.metadata({ ref: 'QuoteChar' }),
)

export type QuoteChar = v.InferOutput<typeof QuoteCharSchema>

export const BooleanValueSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BooleanValue' }))

export type BooleanValue = v.InferOutput<typeof BooleanValueSchema>

export const S3CsvSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data store.')),
      ]),
      Paths: v.intersect([
        EnclosedInStringPropertiesSchema,
        v.pipe(v.any(), v.description('A list of the Amazon S3 paths to read from.')),
      ]),
      CompressionType: v.optional(
        v.intersect([
          CompressionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
            ),
          ),
        ]),
      ),
      Exclusions: v.optional(
        v.intersect([
          EnclosedInStringPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string containing a JSON list of Unix-style glob patterns to exclude. For example, "[\\"**.pdf\\"]" excludes all PDF files. ',
            ),
          ),
        ]),
      ),
      GroupSize: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'The target group size in bytes. The default is computed based on the input data size and the size of your cluster. When there are fewer than 50,000 input files, <code>"groupFiles"</code> must be set to <code>"inPartition"</code> for this to take effect.',
            ),
          ),
        ]),
      ),
      GroupFiles: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'Grouping files is turned on by default when the input contains more than 50,000 files. To turn on grouping with fewer than 50,000 files, set this parameter to "inPartition". To disable grouping when there are more than 50,000 files, set this parameter to <code>"none"</code>.',
            ),
          ),
        ]),
      ),
      Recurse: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'If set to true, recursively reads files in all subdirectories under the specified paths.',
            ),
          ),
        ]),
      ),
      MaxBand: v.optional(
        v.intersect([
          BoxedNonNegativeIntSchema,
          v.pipe(
            v.any(),
            v.description(
              "This option controls the duration in milliseconds after which the s3 listing is likely to be consistent. Files with modification timestamps falling within the last maxBand milliseconds are tracked specially when using JobBookmarks to account for Amazon S3 eventual consistency. Most users don't need to set this option. The default is 900000 milliseconds, or 15 minutes.",
            ),
          ),
        ]),
      ),
      MaxFilesInBand: v.optional(
        v.intersect([
          BoxedNonNegativeIntSchema,
          v.pipe(
            v.any(),
            v.description(
              'This option specifies the maximum number of files to save from the last maxBand seconds. If this number is exceeded, extra files are skipped and only processed in the next job run.',
            ),
          ),
        ]),
      ),
      AdditionalOptions: v.optional(
        v.intersect([
          S3DirectSourceAdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Specifies additional connection options.')),
        ]),
      ),
      Separator: v.intersect([
        SeparatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the delimiter character. The default is a comma: ",", but any other character can be specified.',
          ),
        ),
      ]),
      Escaper: v.optional(
        v.intersect([
          EnclosedInStringPropertyWithQuoteSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a character to use for escaping. This option is used only when reading CSV files. The default value is <code>none</code>. If enabled, the character which immediately follows is used as-is, except for a small set of well-known escapes (<code>\\n</code>, <code>\\r</code>, <code>\\t</code>, and <code>\\0</code>).',
            ),
          ),
        ]),
      ),
      QuoteChar: v.intersect([
        QuoteCharSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the character to use for quoting. The default is a double quote: <code>'\"'</code>. Set this to <code>-1</code> to turn off quoting entirely.",
          ),
        ),
      ]),
      Multiline: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value that specifies whether a single record can span multiple lines. This can occur when a field contains a quoted new-line character. You must set this option to True if any record spans multiple lines. The default value is <code>False</code>, which allows for more aggressive file-splitting during parsing.',
            ),
          ),
        ]),
      ),
      WithHeader: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value that specifies whether to treat the first line as a header. The default value is <code>False</code>.',
            ),
          ),
        ]),
      ),
      WriteHeader: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value that specifies whether to write the header to output. The default value is <code>True</code>. ',
            ),
          ),
        ]),
      ),
      SkipFirst: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value that specifies whether to skip the first data line. The default value is <code>False</code>.',
            ),
          ),
        ]),
      ),
      OptimizePerformance: v.optional(
        v.intersect([
          BooleanValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value that specifies whether to use the advanced SIMD CSV reader along with Apache Arrow based columnar memory formats. Only available in Glue version 3.0.',
            ),
          ),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the S3 CSV source.')),
        ]),
      ),
    }),
    v.description('Specifies a command-separated value (CSV) data store stored in Amazon S3.'),
  ),
  v.metadata({ ref: 'S3CsvSource' }),
)

export type S3CsvSource = v.InferOutput<typeof S3CsvSourceSchema>

export const S3JsonSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data store.')),
      ]),
      Paths: v.intersect([
        EnclosedInStringPropertiesSchema,
        v.pipe(v.any(), v.description('A list of the Amazon S3 paths to read from.')),
      ]),
      CompressionType: v.optional(
        v.intersect([
          CompressionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
            ),
          ),
        ]),
      ),
      Exclusions: v.optional(
        v.intersect([
          EnclosedInStringPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string containing a JSON list of Unix-style glob patterns to exclude. For example, "[\\"**.pdf\\"]" excludes all PDF files. ',
            ),
          ),
        ]),
      ),
      GroupSize: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'The target group size in bytes. The default is computed based on the input data size and the size of your cluster. When there are fewer than 50,000 input files, <code>"groupFiles"</code> must be set to <code>"inPartition"</code> for this to take effect.',
            ),
          ),
        ]),
      ),
      GroupFiles: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'Grouping files is turned on by default when the input contains more than 50,000 files. To turn on grouping with fewer than 50,000 files, set this parameter to "inPartition". To disable grouping when there are more than 50,000 files, set this parameter to <code>"none"</code>.',
            ),
          ),
        ]),
      ),
      Recurse: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'If set to true, recursively reads files in all subdirectories under the specified paths.',
            ),
          ),
        ]),
      ),
      MaxBand: v.optional(
        v.intersect([
          BoxedNonNegativeIntSchema,
          v.pipe(
            v.any(),
            v.description(
              "This option controls the duration in milliseconds after which the s3 listing is likely to be consistent. Files with modification timestamps falling within the last maxBand milliseconds are tracked specially when using JobBookmarks to account for Amazon S3 eventual consistency. Most users don't need to set this option. The default is 900000 milliseconds, or 15 minutes.",
            ),
          ),
        ]),
      ),
      MaxFilesInBand: v.optional(
        v.intersect([
          BoxedNonNegativeIntSchema,
          v.pipe(
            v.any(),
            v.description(
              'This option specifies the maximum number of files to save from the last maxBand seconds. If this number is exceeded, extra files are skipped and only processed in the next job run.',
            ),
          ),
        ]),
      ),
      AdditionalOptions: v.optional(
        v.intersect([
          S3DirectSourceAdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Specifies additional connection options.')),
        ]),
      ),
      JsonPath: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('A JsonPath string defining the JSON data.')),
        ]),
      ),
      Multiline: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value that specifies whether a single record can span multiple lines. This can occur when a field contains a quoted new-line character. You must set this option to True if any record spans multiple lines. The default value is <code>False</code>, which allows for more aggressive file-splitting during parsing.',
            ),
          ),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the S3 JSON source.')),
        ]),
      ),
    }),
    v.description('Specifies a JSON data store stored in Amazon S3.'),
  ),
  v.metadata({ ref: 'S3JsonSource' }),
)

export type S3JsonSource = v.InferOutput<typeof S3JsonSourceSchema>

export const ParquetCompressionTypeSchema = v.pipe(
  v.picklist(['snappy', 'lzo', 'gzip', 'uncompressed', 'none']),
  v.metadata({ ref: 'ParquetCompressionType' }),
)

export type ParquetCompressionType = v.InferOutput<typeof ParquetCompressionTypeSchema>

export const S3ParquetSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data store.')),
      ]),
      Paths: v.intersect([
        EnclosedInStringPropertiesSchema,
        v.pipe(v.any(), v.description('A list of the Amazon S3 paths to read from.')),
      ]),
      CompressionType: v.optional(
        v.intersect([
          ParquetCompressionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
            ),
          ),
        ]),
      ),
      Exclusions: v.optional(
        v.intersect([
          EnclosedInStringPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string containing a JSON list of Unix-style glob patterns to exclude. For example, "[\\"**.pdf\\"]" excludes all PDF files. ',
            ),
          ),
        ]),
      ),
      GroupSize: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'The target group size in bytes. The default is computed based on the input data size and the size of your cluster. When there are fewer than 50,000 input files, <code>"groupFiles"</code> must be set to <code>"inPartition"</code> for this to take effect.',
            ),
          ),
        ]),
      ),
      GroupFiles: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'Grouping files is turned on by default when the input contains more than 50,000 files. To turn on grouping with fewer than 50,000 files, set this parameter to "inPartition". To disable grouping when there are more than 50,000 files, set this parameter to <code>"none"</code>.',
            ),
          ),
        ]),
      ),
      Recurse: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'If set to true, recursively reads files in all subdirectories under the specified paths.',
            ),
          ),
        ]),
      ),
      MaxBand: v.optional(
        v.intersect([
          BoxedNonNegativeIntSchema,
          v.pipe(
            v.any(),
            v.description(
              "This option controls the duration in milliseconds after which the s3 listing is likely to be consistent. Files with modification timestamps falling within the last maxBand milliseconds are tracked specially when using JobBookmarks to account for Amazon S3 eventual consistency. Most users don't need to set this option. The default is 900000 milliseconds, or 15 minutes.",
            ),
          ),
        ]),
      ),
      MaxFilesInBand: v.optional(
        v.intersect([
          BoxedNonNegativeIntSchema,
          v.pipe(
            v.any(),
            v.description(
              'This option specifies the maximum number of files to save from the last maxBand seconds. If this number is exceeded, extra files are skipped and only processed in the next job run.',
            ),
          ),
        ]),
      ),
      AdditionalOptions: v.optional(
        v.intersect([
          S3DirectSourceAdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Specifies additional connection options.')),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the S3 Parquet source.')),
        ]),
      ),
    }),
    v.description('Specifies an Apache Parquet data store stored in Amazon S3.'),
  ),
  v.metadata({ ref: 'S3ParquetSource' }),
)

export type S3ParquetSource = v.InferOutput<typeof S3ParquetSourceSchema>

export const RelationalCatalogSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data source.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to read from.')),
      ]),
    }),
    v.description('Specifies a Relational database data source in the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'RelationalCatalogSource' }),
)

export type RelationalCatalogSource = v.InferOutput<typeof RelationalCatalogSourceSchema>

export const DynamoDBCatalogSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data source.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to read from.')),
      ]),
    }),
    v.description('Specifies a DynamoDB data source in the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'DynamoDBCatalogSource' }),
)

export type DynamoDBCatalogSource = v.InferOutput<typeof DynamoDBCatalogSourceSchema>

export const NodeIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Za-z0-9_-]*/)),
  v.metadata({ ref: 'NodeId' }),
)

export type NodeId = v.InferOutput<typeof NodeIdSchema>

export const OneInputSchema = v.pipe(
  v.pipe(v.array(NodeIdSchema), v.length(1)),
  v.metadata({ ref: 'OneInput' }),
)

export type OneInput = v.InferOutput<typeof OneInputSchema>

export const JDBCConnectorTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      ConnectionName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description('The name of the connection that is associated with the connector.'),
        ),
      ]),
      ConnectionTable: v.intersect([
        EnclosedInStringPropertyWithQuoteSchema,
        v.pipe(v.any(), v.description('The name of the table in the data target.')),
      ]),
      ConnectorName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of a connector that will be used.')),
      ]),
      ConnectionType: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of connection, such as marketplace.jdbc or custom.jdbc, designating a connection to a JDBC data target.',
          ),
        ),
      ]),
      AdditionalOptions: v.optional(
        v.intersect([
          AdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Additional connection options for the connector.')),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the JDBC target.')),
        ]),
      ),
    }),
    v.description(
      'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
    ),
  ),
  v.metadata({ ref: 'JDBCConnectorTarget' }),
)

export type JDBCConnectorTarget = v.InferOutput<typeof JDBCConnectorTargetSchema>

export const SparkConnectorTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      ConnectionName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of a connection for an Apache Spark connector.')),
      ]),
      ConnectorName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of an Apache Spark connector.')),
      ]),
      ConnectionType: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of connection, such as marketplace.spark or custom.spark, designating a connection to an Apache Spark data store.',
          ),
        ),
      ]),
      AdditionalOptions: v.optional(
        v.intersect([
          AdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Additional connection options for the connector.')),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the custom spark target.')),
        ]),
      ),
    }),
    v.description('Specifies a target that uses an Apache Spark connector.'),
  ),
  v.metadata({ ref: 'SparkConnectorTarget' }),
)

export type SparkConnectorTarget = v.InferOutput<typeof SparkConnectorTargetSchema>

export const BasicCatalogTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of your data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'The database that contains the table you want to use as the target. This database must already exist in the Data Catalog.',
          ),
        ),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'The table that defines the schema of your output data. This table must already exist in the Data Catalog.',
          ),
        ),
      ]),
    }),
    v.description('Specifies a target that uses a Glue Data Catalog table.'),
  ),
  v.metadata({ ref: 'BasicCatalogTarget' }),
)

export type BasicCatalogTarget = v.InferOutput<typeof BasicCatalogTargetSchema>

export const EnclosedInStringPropertiesMinOneSchema = v.pipe(
  v.array(EnclosedInStringPropertySchema),
  v.metadata({ ref: 'EnclosedInStringPropertiesMinOne' }),
)

export type EnclosedInStringPropertiesMinOne = v.InferOutput<
  typeof EnclosedInStringPropertiesMinOneSchema
>

export const UpsertRedshiftTargetOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableLocation: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('The physical location of the Redshift table.')),
        ]),
        ConnectionName: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('The name of the connection to use to write to Redshift.')),
        ]),
        UpsertKeys: v.intersect([
          EnclosedInStringPropertiesMinOneSchema,
          v.pipe(
            v.any(),
            v.description('The keys used to determine whether to perform an update or insert.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The options to configure an upsert operation when writing to a Redshift target .',
    ),
  ),
  v.metadata({ ref: 'UpsertRedshiftTargetOptions' }),
)

export type UpsertRedshiftTargetOptions = v.InferOutput<typeof UpsertRedshiftTargetOptionsSchema>

export const RedshiftTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to write to.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to write to.')),
      ]),
      RedshiftTmpDir: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon S3 path where temporary data can be staged when copying out of the database.',
            ),
          ),
        ]),
      ),
      TmpDirIAMRole: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('The IAM role with permissions.')),
        ]),
      ),
      UpsertRedshiftOptions: v.optional(
        v.intersect([
          UpsertRedshiftTargetOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The set of options to configure an upsert operation when writing to a Redshift target.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies a target that uses Amazon Redshift.'),
  ),
  v.metadata({ ref: 'RedshiftTarget' }),
)

export type RedshiftTarget = v.InferOutput<typeof RedshiftTargetSchema>

export const GlueStudioPathListSchema = v.pipe(
  v.array(EnclosedInStringPropertiesSchema),
  v.metadata({ ref: 'GlueStudioPathList' }),
)

export type GlueStudioPathList = v.InferOutput<typeof GlueStudioPathListSchema>

export const UpdateCatalogBehaviorSchema = v.pipe(
  v.picklist(['UPDATE_IN_DATABASE', 'LOG']),
  v.metadata({ ref: 'UpdateCatalogBehavior' }),
)

export type UpdateCatalogBehavior = v.InferOutput<typeof UpdateCatalogBehaviorSchema>

export const CatalogSchemaChangePolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EnableUpdateCatalog: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether to use the specified update behavior when the crawler finds a changed schema.',
            ),
          ),
        ]),
        UpdateBehavior: v.intersect([
          UpdateCatalogBehaviorSchema,
          v.pipe(
            v.any(),
            v.description('The update behavior when the crawler finds a changed schema.'),
          ),
        ]),
      }),
    ),
    v.description('A policy that specifies update behavior for the crawler.'),
  ),
  v.metadata({ ref: 'CatalogSchemaChangePolicy' }),
)

export type CatalogSchemaChangePolicy = v.InferOutput<typeof CatalogSchemaChangePolicySchema>

export const S3CatalogTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      PartitionKeys: v.optional(
        v.intersect([
          GlueStudioPathListSchema,
          v.pipe(v.any(), v.description('Specifies native partitioning using a sequence of keys.')),
        ]),
      ),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to write to.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to write to.')),
      ]),
      SchemaChangePolicy: v.optional(
        v.intersect([
          CatalogSchemaChangePolicySchema,
          v.pipe(
            v.any(),
            v.description('A policy that specifies update behavior for the crawler.'),
          ),
        ]),
      ),
    }),
    v.description('Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'S3CatalogTarget' }),
)

export type S3CatalogTarget = v.InferOutput<typeof S3CatalogTargetSchema>

export const DirectSchemaChangePolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EnableUpdateCatalog: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether to use the specified update behavior when the crawler finds a changed schema.',
            ),
          ),
        ]),
        UpdateBehavior: v.intersect([
          UpdateCatalogBehaviorSchema,
          v.pipe(
            v.any(),
            v.description('The update behavior when the crawler finds a changed schema.'),
          ),
        ]),
        Table: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the table in the database that the schema change policy applies to.',
            ),
          ),
        ]),
        Database: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description('Specifies the database that the schema change policy applies to.'),
          ),
        ]),
      }),
    ),
    v.description('A policy that specifies update behavior for the crawler.'),
  ),
  v.metadata({ ref: 'DirectSchemaChangePolicy' }),
)

export type DirectSchemaChangePolicy = v.InferOutput<typeof DirectSchemaChangePolicySchema>

export const S3GlueParquetTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      PartitionKeys: v.optional(
        v.intersect([
          GlueStudioPathListSchema,
          v.pipe(v.any(), v.description('Specifies native partitioning using a sequence of keys.')),
        ]),
      ),
      Path: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('A single Amazon S3 path to write to.')),
      ]),
      Compression: v.optional(
        v.intersect([
          ParquetCompressionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
            ),
          ),
        ]),
      ),
      SchemaChangePolicy: v.optional(
        v.intersect([
          DirectSchemaChangePolicySchema,
          v.pipe(
            v.any(),
            v.description('A policy that specifies update behavior for the crawler.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
    ),
  ),
  v.metadata({ ref: 'S3GlueParquetTarget' }),
)

export type S3GlueParquetTarget = v.InferOutput<typeof S3GlueParquetTargetSchema>

export const TargetFormatSchema = v.pipe(
  v.picklist(['json', 'csv', 'avro', 'orc', 'parquet', 'hudi', 'delta']),
  v.metadata({ ref: 'TargetFormat' }),
)

export type TargetFormat = v.InferOutput<typeof TargetFormatSchema>

export const S3DirectTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      PartitionKeys: v.optional(
        v.intersect([
          GlueStudioPathListSchema,
          v.pipe(v.any(), v.description('Specifies native partitioning using a sequence of keys.')),
        ]),
      ),
      Path: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('A single Amazon S3 path to write to.')),
      ]),
      Compression: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
            ),
          ),
        ]),
      ),
      Format: v.intersect([
        TargetFormatSchema,
        v.pipe(v.any(), v.description('Specifies the data output format for the target.')),
      ]),
      SchemaChangePolicy: v.optional(
        v.intersect([
          DirectSchemaChangePolicySchema,
          v.pipe(
            v.any(),
            v.description('A policy that specifies update behavior for the crawler.'),
          ),
        ]),
      ),
    }),
    v.description('Specifies a data target that writes to Amazon S3.'),
  ),
  v.metadata({ ref: 'S3DirectTarget' }),
)

export type S3DirectTarget = v.InferOutput<typeof S3DirectTargetSchema>

type MappingsType = v.InferOutput<typeof MappingSchema>[]

export const MappingsSchema: v.GenericSchema<MappingsType> = v.pipe(
  v.array(v.lazy(() => MappingSchema)),
  v.metadata({ ref: 'Mappings' }),
)

export type Mappings = v.InferOutput<typeof MappingsSchema>

type MappingType = {
  ToKey?:
    | (v.InferOutput<typeof EnclosedInStringPropertySchema> & { [key: string]: unknown })
    | undefined
  FromPath?:
    | (v.InferOutput<typeof EnclosedInStringPropertiesSchema> & { [key: string]: unknown })
    | undefined
  FromType?:
    | (v.InferOutput<typeof EnclosedInStringPropertySchema> & { [key: string]: unknown })
    | undefined
  ToType?:
    | (v.InferOutput<typeof EnclosedInStringPropertySchema> & { [key: string]: unknown })
    | undefined
  Dropped?: (v.InferOutput<typeof BoxedBooleanSchema> & { [key: string]: unknown }) | undefined
  Children?: (v.InferOutput<typeof MappingsSchema> & { [key: string]: unknown }) | undefined
}

export const MappingSchema: v.GenericSchema<MappingType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ToKey: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'After the apply mapping, what the name of the column should be. Can be the same as <code>FromPath</code>.',
            ),
          ),
        ]),
        FromPath: v.intersect([
          EnclosedInStringPropertiesSchema,
          v.pipe(v.any(), v.description('The table or column to be modified.')),
        ]),
        FromType: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('The type of the data to be modified.')),
        ]),
        ToType: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('The data type that the data is to be modified to.')),
        ]),
        Dropped: v.intersect([
          BoxedBooleanSchema,
          v.pipe(v.any(), v.description('If true, then the column is removed.')),
        ]),
        Children: v.intersect([
          v.lazy(() => MappingsSchema),
          v.pipe(
            v.any(),
            v.description(
              '<p>Only applicable to nested data structures. If you want to change the parent structure, but also one of its children, you can fill out this data strucutre. It is also <code>Mapping</code>, but its <code>FromPath</code> will be the parent\'s <code>FromPath</code> plus the <code>FromPath</code> from this structure.</p> <p>For the children part, suppose you have the structure:</p> <p> <code>{ "FromPath": "OuterStructure", "ToKey": "OuterStructure", "ToType": "Struct", "Dropped": false, "Chidlren": [{ "FromPath": "inner", "ToKey": "inner", "ToType": "Double", "Dropped": false, }] }</code> </p> <p>You can specify a <code>Mapping</code> that looks like:</p> <p> <code>{ "FromPath": "OuterStructure", "ToKey": "OuterStructure", "ToType": "Struct", "Dropped": false, "Chidlren": [{ "FromPath": "inner", "ToKey": "inner", "ToType": "Double", "Dropped": false, }] }</code> </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies the mapping of data property keys.'),
  ),
  v.metadata({ ref: 'Mapping' }),
)

export type Mapping = v.InferOutput<typeof MappingSchema>

export const ApplyMappingSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      Mapping: v.intersect([
        MappingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the mapping of data property keys in the data source to data property keys in the data target.',
          ),
        ),
      ]),
    }),
    v.description(
      'Specifies a transform that maps data property keys in the data source to data property keys in the data target. You can rename keys, modify the data types for keys, and choose which keys to drop from the dataset.',
    ),
  ),
  v.metadata({ ref: 'ApplyMapping' }),
)

export type ApplyMapping = v.InferOutput<typeof ApplyMappingSchema>

export const SelectFieldsSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      Paths: v.intersect([
        GlueStudioPathListSchema,
        v.pipe(v.any(), v.description('A JSON path to a variable in the data structure.')),
      ]),
    }),
    v.description(
      'Specifies a transform that chooses the data property keys that you want to keep.',
    ),
  ),
  v.metadata({ ref: 'SelectFields' }),
)

export type SelectFields = v.InferOutput<typeof SelectFieldsSchema>

export const DropFieldsSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      Paths: v.intersect([
        GlueStudioPathListSchema,
        v.pipe(v.any(), v.description('A JSON path to a variable in the data structure.')),
      ]),
    }),
    v.description(
      'Specifies a transform that chooses the data property keys that you want to drop.',
    ),
  ),
  v.metadata({ ref: 'DropFields' }),
)

export type DropFields = v.InferOutput<typeof DropFieldsSchema>

export const RenameFieldSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      SourcePath: v.intersect([
        EnclosedInStringPropertiesSchema,
        v.pipe(
          v.any(),
          v.description('A JSON path to a variable in the data structure for the source data.'),
        ),
      ]),
      TargetPath: v.intersect([
        EnclosedInStringPropertiesSchema,
        v.pipe(
          v.any(),
          v.description('A JSON path to a variable in the data structure for the target data.'),
        ),
      ]),
    }),
    v.description('Specifies a transform that renames a single data property key.'),
  ),
  v.metadata({ ref: 'RenameField' }),
)

export type RenameField = v.InferOutput<typeof RenameFieldSchema>

export const TopkSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'Topk' }),
)

export type Topk = v.InferOutput<typeof TopkSchema>

export const ProbSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
  v.metadata({ ref: 'Prob' }),
)

export type Prob = v.InferOutput<typeof ProbSchema>

export const SpigotSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      Path: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'A path in Amazon S3 where the transform will write a subset of records from the dataset to a JSON file in an Amazon S3 bucket.',
          ),
        ),
      ]),
      Topk: v.optional(
        v.intersect([
          TopkSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a number of records to write starting from the beginning of the dataset.',
            ),
          ),
        ]),
      ),
      Prob: v.optional(
        v.intersect([
          ProbSchema,
          v.pipe(
            v.any(),
            v.description(
              'The probability (a decimal value with a maximum value of 1) of picking any given record. A value of 1 indicates that each row read from the dataset should be included in the sample output.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies a transform that writes samples of the data to an Amazon S3 bucket.'),
  ),
  v.metadata({ ref: 'Spigot' }),
)

export type Spigot = v.InferOutput<typeof SpigotSchema>

export const TwoInputsSchema = v.pipe(
  v.pipe(v.array(NodeIdSchema), v.length(2)),
  v.metadata({ ref: 'TwoInputs' }),
)

export type TwoInputs = v.InferOutput<typeof TwoInputsSchema>

export const JoinTypeSchema = v.pipe(
  v.picklist(['equijoin', 'left', 'right', 'outer', 'leftsemi', 'leftanti']),
  v.metadata({ ref: 'JoinType' }),
)

export type JoinType = v.InferOutput<typeof JoinTypeSchema>

export const JoinColumnSchema = v.pipe(
  v.pipe(
    v.object({
      From: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The column to be joined.')),
      ]),
      Keys: v.intersect([
        GlueStudioPathListSchema,
        v.pipe(v.any(), v.description('The key of the column to be joined.')),
      ]),
    }),
    v.description('Specifies a column to be joined.'),
  ),
  v.metadata({ ref: 'JoinColumn' }),
)

export type JoinColumn = v.InferOutput<typeof JoinColumnSchema>

export const JoinColumnsSchema = v.pipe(
  v.pipe(v.array(JoinColumnSchema), v.length(2)),
  v.metadata({ ref: 'JoinColumns' }),
)

export type JoinColumns = v.InferOutput<typeof JoinColumnsSchema>

export const JoinSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        TwoInputsSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      JoinType: v.intersect([
        JoinTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the type of join to be performed on the datasets.'),
        ),
      ]),
      Columns: v.intersect([
        JoinColumnsSchema,
        v.pipe(v.any(), v.description('A list of the two columns to be joined.')),
      ]),
    }),
    v.description(
      'Specifies a transform that joins two datasets into one dataset using a comparison phrase on the specified data property keys. You can use inner, outer, left, right, left semi, and left anti joins.',
    ),
  ),
  v.metadata({ ref: 'Join' }),
)

export type Join = v.InferOutput<typeof JoinSchema>

export const SplitFieldsSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      Paths: v.intersect([
        GlueStudioPathListSchema,
        v.pipe(v.any(), v.description('A JSON path to a variable in the data structure.')),
      ]),
    }),
    v.description(
      'Specifies a transform that splits data property keys into two <code>DynamicFrames</code>. The output is a collection of <code>DynamicFrames</code>: one with selected data property keys, and one with the remaining data property keys.',
    ),
  ),
  v.metadata({ ref: 'SplitFields' }),
)

export type SplitFields = v.InferOutput<typeof SplitFieldsSchema>

export const NonNegativeIntSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'NonNegativeInt' }),
)

export type NonNegativeInt = v.InferOutput<typeof NonNegativeIntSchema>

export const SelectFromCollectionSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      Index: v.intersect([
        NonNegativeIntSchema,
        v.pipe(v.any(), v.description('The index for the DynamicFrame to be selected.')),
      ]),
    }),
    v.description(
      'Specifies a transform that chooses one <code>DynamicFrame</code> from a collection of <code>DynamicFrames</code>. The output is the selected <code>DynamicFrame</code> ',
    ),
  ),
  v.metadata({ ref: 'SelectFromCollection' }),
)

export type SelectFromCollection = v.InferOutput<typeof SelectFromCollectionSchema>

export const FillMissingValuesSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      ImputedPath: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON path to a variable in the data structure for the dataset that is imputed.',
          ),
        ),
      ]),
      FilledPath: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'A JSON path to a variable in the data structure for the dataset that is filled.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies a transform that locates records in the dataset that have missing values and adds a new field with a value determined by imputation. The input data set is used to train the machine learning model that determines what the missing value should be.',
    ),
  ),
  v.metadata({ ref: 'FillMissingValues' }),
)

export type FillMissingValues = v.InferOutput<typeof FillMissingValuesSchema>

export const FilterLogicalOperatorSchema = v.pipe(
  v.picklist(['AND', 'OR']),
  v.metadata({ ref: 'FilterLogicalOperator' }),
)

export type FilterLogicalOperator = v.InferOutput<typeof FilterLogicalOperatorSchema>

export const FilterOperationSchema = v.pipe(
  v.picklist(['EQ', 'LT', 'GT', 'LTE', 'GTE', 'REGEX', 'ISNULL']),
  v.metadata({ ref: 'FilterOperation' }),
)

export type FilterOperation = v.InferOutput<typeof FilterOperationSchema>

export const FilterValueTypeSchema = v.pipe(
  v.picklist(['COLUMNEXTRACTED', 'CONSTANT']),
  v.metadata({ ref: 'FilterValueType' }),
)

export type FilterValueType = v.InferOutput<typeof FilterValueTypeSchema>

export const FilterValueSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        FilterValueTypeSchema,
        v.pipe(v.any(), v.description('The type of filter value.')),
      ]),
      Value: v.intersect([
        EnclosedInStringPropertiesSchema,
        v.pipe(v.any(), v.description('The value to be associated.')),
      ]),
    }),
    v.description(
      'Represents a single entry in the list of values for a <code>FilterExpression</code>. ',
    ),
  ),
  v.metadata({ ref: 'FilterValue' }),
)

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValuesSchema = v.pipe(
  v.array(FilterValueSchema),
  v.metadata({ ref: 'FilterValues' }),
)

export type FilterValues = v.InferOutput<typeof FilterValuesSchema>

export const FilterExpressionSchema = v.pipe(
  v.pipe(
    v.object({
      Operation: v.intersect([
        FilterOperationSchema,
        v.pipe(v.any(), v.description('The type of operation to perform in the expression.')),
      ]),
      Negated: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(v.any(), v.description('Whether the expression is to be negated.')),
        ]),
      ),
      Values: v.intersect([
        FilterValuesSchema,
        v.pipe(v.any(), v.description('A list of filter values.')),
      ]),
    }),
    v.description('Specifies a filter expression.'),
  ),
  v.metadata({ ref: 'FilterExpression' }),
)

export type FilterExpression = v.InferOutput<typeof FilterExpressionSchema>

export const FilterExpressionsSchema = v.pipe(
  v.array(FilterExpressionSchema),
  v.metadata({ ref: 'FilterExpressions' }),
)

export type FilterExpressions = v.InferOutput<typeof FilterExpressionsSchema>

export const FilterSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      LogicalOperator: v.intersect([
        FilterLogicalOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator used to filter rows by comparing the key value to a specified value.',
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterExpressionsSchema,
        v.pipe(v.any(), v.description('Specifies a filter expression.')),
      ]),
    }),
    v.description(
      'Specifies a transform that splits a dataset into two, based on a filter condition.',
    ),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const ManyInputsSchema = v.pipe(
  v.pipe(v.array(NodeIdSchema), v.minLength(1)),
  v.metadata({ ref: 'ManyInputs' }),
)

export type ManyInputs = v.InferOutput<typeof ManyInputsSchema>

export const ExtendedStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/)),
  v.metadata({ ref: 'ExtendedString' }),
)

export type ExtendedString = v.InferOutput<typeof ExtendedStringSchema>

export const CustomCodeSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        ManyInputsSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      Code: v.intersect([
        ExtendedStringSchema,
        v.pipe(
          v.any(),
          v.description('The custom code that is used to perform the data transformation.'),
        ),
      ]),
      ClassName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name defined for the custom code node class.')),
      ]),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the data schema for the custom code transform.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies a transform that uses custom code you provide to perform the data transformation. The output is a collection of DynamicFrames.',
    ),
  ),
  v.metadata({ ref: 'CustomCode' }),
)

export type CustomCode = v.InferOutput<typeof CustomCodeSchema>

export const SqlAliasSchema = v.pipe(
  v.pipe(
    v.object({
      From: v.intersect([
        NodeIdSchema,
        v.pipe(v.any(), v.description('A table, or a column in a table.')),
      ]),
      Alias: v.intersect([
        EnclosedInStringPropertyWithQuoteSchema,
        v.pipe(
          v.any(),
          v.description('A temporary name given to a table, or a column in a table.'),
        ),
      ]),
    }),
    v.description('Represents a single entry in the list of values for <code>SqlAliases</code>. '),
  ),
  v.metadata({ ref: 'SqlAlias' }),
)

export type SqlAlias = v.InferOutput<typeof SqlAliasSchema>

export const SqlAliasesSchema = v.pipe(v.array(SqlAliasSchema), v.metadata({ ref: 'SqlAliases' }))

export type SqlAliases = v.InferOutput<typeof SqlAliasesSchema>

export const SparkSQLSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        ManyInputsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data inputs identified by their node names. You can associate a table name with each input node to use in the SQL query. The name you choose must meet the Spark SQL naming restrictions.',
          ),
        ),
      ]),
      SqlQuery: v.intersect([
        SqlQuerySchema,
        v.pipe(
          v.any(),
          v.description('A SQL query that must use Spark SQL syntax and return a single data set.'),
        ),
      ]),
      SqlAliases: v.intersect([
        SqlAliasesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of aliases. An alias allows you to specify what name to use in the SQL for a given input. For example, you have a datasource named "MyDataSource". If you specify <code>From</code> as MyDataSource, and <code>Alias</code> as SqlName, then in your SQL you can do:</p> <p> <code>select * from SqlName</code> </p> <p>and that gets data from MyDataSource.</p>',
          ),
        ),
      ]),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the SparkSQL transform.')),
        ]),
      ),
    }),
    v.description(
      'Specifies a transform where you enter a SQL query using Spark SQL syntax to transform the data. The output is a single <code>DynamicFrame</code>.',
    ),
  ),
  v.metadata({ ref: 'SparkSQL' }),
)

export type SparkSQL = v.InferOutput<typeof SparkSQLSchema>

export const BoxedPositiveIntSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'BoxedPositiveInt' }),
)

export type BoxedPositiveInt = v.InferOutput<typeof BoxedPositiveIntSchema>

export const StartingPositionSchema = v.pipe(
  v.picklist(['latest', 'trim_horizon', 'earliest', 'timestamp']),
  v.metadata({ ref: 'StartingPosition' }),
)

export type StartingPosition = v.InferOutput<typeof StartingPositionSchema>

export const Iso8601DateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Iso8601DateTime' }),
)

export type Iso8601DateTime = v.InferOutput<typeof Iso8601DateTimeSchema>

export const KinesisStreamingSourceOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EndpointUrl: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('The URL of the Kinesis endpoint.')),
        ]),
        StreamName: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('The name of the Kinesis data stream.')),
        ]),
        Classification: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('An optional classification.')),
        ]),
        Delimiter: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('Specifies the delimiter character.')),
        ]),
        StartingPosition: v.intersect([
          StartingPositionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The starting position in the Kinesis data stream to read data from. The possible values are <code>"latest"</code>, <code>"trim_horizon"</code>, <code>"earliest"</code>, or a timestamp string in UTC format in the pattern <code>yyyy-mm-ddTHH:MM:SSZ</code> (where <code>Z</code> represents a UTC timezone offset with a +/-. For example: "2023-04-04T08:00:00-04:00"). The default value is <code>"latest"</code>.</p> <p>Note: Using a value that is a timestamp string in UTC format for "startingPosition" is supported only for Glue version 4.0 or later.</p>',
            ),
          ),
        ]),
        MaxFetchTimeInMs: v.intersect([
          BoxedNonNegativeLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum time spent in the job executor to fetch a record from the Kinesis data stream per shard, specified in milliseconds (ms). The default value is <code>1000</code>.',
            ),
          ),
        ]),
        MaxFetchRecordsPerShard: v.intersect([
          BoxedNonNegativeLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of records to fetch per shard in the Kinesis data stream. The default value is <code>100000</code>.',
            ),
          ),
        ]),
        MaxRecordPerRead: v.intersect([
          BoxedNonNegativeLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of records to fetch from the Kinesis data stream in each getRecords operation. The default value is <code>10000</code>.',
            ),
          ),
        ]),
        AddIdleTimeBetweenReads: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Adds a time delay between two consecutive getRecords operations. The default value is <code>"False"</code>. This option is only configurable for Glue version 2.0 and above.',
            ),
          ),
        ]),
        IdleTimeBetweenReadsInMs: v.intersect([
          BoxedNonNegativeLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum time delay between two consecutive getRecords operations, specified in ms. The default value is <code>1000</code>. This option is only configurable for Glue version 2.0 and above.',
            ),
          ),
        ]),
        DescribeShardInterval: v.intersect([
          BoxedNonNegativeLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum time interval between two ListShards API calls for your script to consider resharding. The default value is <code>1s</code>.',
            ),
          ),
        ]),
        NumRetries: v.intersect([
          BoxedNonNegativeIntSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of retries for Kinesis Data Streams API requests. The default value is <code>3</code>.',
            ),
          ),
        ]),
        RetryIntervalMs: v.intersect([
          BoxedNonNegativeLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The cool-off time period (specified in ms) before retrying the Kinesis Data Streams API call. The default value is <code>1000</code>.',
            ),
          ),
        ]),
        MaxRetryIntervalMs: v.intersect([
          BoxedNonNegativeLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum cool-off time period (specified in ms) between two retries of a Kinesis Data Streams API call. The default value is <code>10000</code>.',
            ),
          ),
        ]),
        AvoidEmptyBatches: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Avoids creating an empty microbatch job by checking for unread data in the Kinesis data stream before the batch is started. The default value is <code>"False"</code>.',
            ),
          ),
        ]),
        StreamArn: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the Kinesis data stream.'),
          ),
        ]),
        RoleArn: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the role to assume using AWS Security Token Service (AWS STS). This role must have permissions for describe or read record operations for the Kinesis data stream. You must use this parameter when accessing a data stream in a different account. Used in conjunction with <code>"awsSTSSessionName"</code>.',
            ),
          ),
        ]),
        RoleSessionName: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier for the session assuming the role using AWS STS. You must use this parameter when accessing a data stream in a different account. Used in conjunction with <code>"awsSTSRoleARN"</code>.',
            ),
          ),
        ]),
        AddRecordTimestamp: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              "When this option is set to 'true', the data output will contain an additional column named \"__src_timestamp\" that indicates the time when the corresponding record received by the stream. The default value is 'false'. This option is supported in Glue version 4.0 or later.",
            ),
          ),
        ]),
        EmitConsumerLagMetrics: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              "When this option is set to 'true', for each batch, it will emit the metrics for the duration between the oldest record received by the stream and the time it arrives in Glue to CloudWatch. The metric's name is \"glue.driver.streaming.maxConsumerLagInMs\". The default value is 'false'. This option is supported in Glue version 4.0 or later.",
            ),
          ),
        ]),
        StartingTimestamp: v.intersect([
          Iso8601DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp of the record in the Kinesis data stream to start reading data from. The possible values are a timestamp string in UTC format of the pattern <code>yyyy-mm-ddTHH:MM:SSZ</code> (where Z represents a UTC timezone offset with a +/-. For example: "2023-04-04T08:00:00+08:00"). ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Additional options for the Amazon Kinesis streaming data source.'),
  ),
  v.metadata({ ref: 'KinesisStreamingSourceOptions' }),
)

export type KinesisStreamingSourceOptions = v.InferOutput<
  typeof KinesisStreamingSourceOptionsSchema
>

export const PollingTimeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(10)),
  v.metadata({ ref: 'PollingTime' }),
)

export type PollingTime = v.InferOutput<typeof PollingTimeSchema>

export const PositiveLongSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'PositiveLong' }),
)

export type PositiveLong = v.InferOutput<typeof PositiveLongSchema>

export const StreamingDataPreviewOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PollingTime: v.intersect([
          PollingTimeSchema,
          v.pipe(v.any(), v.description('The polling time in milliseconds.')),
        ]),
        RecordPollingLimit: v.intersect([
          PositiveLongSchema,
          v.pipe(v.any(), v.description('The limit to the number of records polled.')),
        ]),
      }),
    ),
    v.description('Specifies options related to data preview for viewing a sample of your data.'),
  ),
  v.metadata({ ref: 'StreamingDataPreviewOptions' }),
)

export type StreamingDataPreviewOptions = v.InferOutput<typeof StreamingDataPreviewOptionsSchema>

export const DirectKinesisSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data source.')),
      ]),
      WindowSize: v.optional(
        v.intersect([
          BoxedPositiveIntSchema,
          v.pipe(
            v.any(),
            v.description('The amount of time to spend processing each micro batch.'),
          ),
        ]),
      ),
      DetectSchema: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Whether to automatically determine the schema from the incoming data.'),
          ),
        ]),
      ),
      StreamingOptions: v.optional(
        v.intersect([
          KinesisStreamingSourceOptionsSchema,
          v.pipe(
            v.any(),
            v.description('Additional options for the Kinesis streaming data source.'),
          ),
        ]),
      ),
      DataPreviewOptions: v.optional(
        v.intersect([
          StreamingDataPreviewOptionsSchema,
          v.pipe(v.any(), v.description('Additional options for data preview.')),
        ]),
      ),
    }),
    v.description('Specifies a direct Amazon Kinesis data source.'),
  ),
  v.metadata({ ref: 'DirectKinesisSource' }),
)

export type DirectKinesisSource = v.InferOutput<typeof DirectKinesisSourceSchema>

export const KafkaStreamingSourceOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BootstrapServers: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of bootstrap server URLs, for example, as <code>b-1.vpc-test-2.o4q88o.c6.kafka.us-east-1.amazonaws.com:9094</code>. This option must be specified in the API call or defined in the table metadata in the Data Catalog.',
            ),
          ),
        ]),
        SecurityProtocol: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'The protocol used to communicate with brokers. The possible values are <code>"SSL"</code> or <code>"PLAINTEXT"</code>.',
            ),
          ),
        ]),
        ConnectionName: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('The name of the connection.')),
        ]),
        TopicName: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'The topic name as specified in Apache Kafka. You must specify at least one of <code>"topicName"</code>, <code>"assign"</code> or <code>"subscribePattern"</code>.',
            ),
          ),
        ]),
        Assign: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'The specific <code>TopicPartitions</code> to consume. You must specify at least one of <code>"topicName"</code>, <code>"assign"</code> or <code>"subscribePattern"</code>.',
            ),
          ),
        ]),
        SubscribePattern: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'A Java regex string that identifies the topic list to subscribe to. You must specify at least one of <code>"topicName"</code>, <code>"assign"</code> or <code>"subscribePattern"</code>.',
            ),
          ),
        ]),
        Classification: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('An optional classification.')),
        ]),
        Delimiter: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('Specifies the delimiter character.')),
        ]),
        StartingOffsets: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'The starting position in the Kafka topic to read data from. The possible values are <code>"earliest"</code> or <code>"latest"</code>. The default value is <code>"latest"</code>.',
            ),
          ),
        ]),
        EndingOffsets: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'The end point when a batch query is ended. Possible values are either <code>"latest"</code> or a JSON string that specifies an ending offset for each <code>TopicPartition</code>.',
            ),
          ),
        ]),
        PollTimeoutMs: v.intersect([
          BoxedNonNegativeLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timeout in milliseconds to poll data from Kafka in Spark job executors. The default value is <code>512</code>.',
            ),
          ),
        ]),
        NumRetries: v.intersect([
          BoxedNonNegativeIntSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of times to retry before failing to fetch Kafka offsets. The default value is <code>3</code>.',
            ),
          ),
        ]),
        RetryIntervalMs: v.intersect([
          BoxedNonNegativeLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time in milliseconds to wait before retrying to fetch Kafka offsets. The default value is <code>10</code>.',
            ),
          ),
        ]),
        MaxOffsetsPerTrigger: v.intersect([
          BoxedNonNegativeLongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The rate limit on the maximum number of offsets that are processed per trigger interval. The specified total number of offsets is proportionally split across <code>topicPartitions</code> of different volumes. The default value is null, which means that the consumer reads all offsets until the known latest offset.',
            ),
          ),
        ]),
        MinPartitions: v.intersect([
          BoxedNonNegativeIntSchema,
          v.pipe(
            v.any(),
            v.description(
              'The desired minimum number of partitions to read from Kafka. The default value is null, which means that the number of spark partitions is equal to the number of Kafka partitions.',
            ),
          ),
        ]),
        IncludeHeaders: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether to include the Kafka headers. When the option is set to "true", the data output will contain an additional column named "glue_streaming_kafka_headers" with type <code>Array[Struct(key: String, value: String)]</code>. The default value is "false". This option is available in Glue version 3.0 or later only.',
            ),
          ),
        ]),
        AddRecordTimestamp: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              "When this option is set to 'true', the data output will contain an additional column named \"__src_timestamp\" that indicates the time when the corresponding record received by the topic. The default value is 'false'. This option is supported in Glue version 4.0 or later.",
            ),
          ),
        ]),
        EmitConsumerLagMetrics: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              "When this option is set to 'true', for each batch, it will emit the metrics for the duration between the oldest record received by the topic and the time it arrives in Glue to CloudWatch. The metric's name is \"glue.driver.streaming.maxConsumerLagInMs\". The default value is 'false'. This option is supported in Glue version 4.0 or later.",
            ),
          ),
        ]),
        StartingTimestamp: v.intersect([
          Iso8601DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The timestamp of the record in the Kafka topic to start reading data from. The possible values are a timestamp string in UTC format of the pattern <code>yyyy-mm-ddTHH:MM:SSZ</code> (where Z represents a UTC timezone offset with a +/-. For example: "2023-04-04T08:00:00+08:00"). </p> <p>Only one of <code>StartingTimestamp</code> or <code>StartingOffsets</code> must be set.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Additional options for streaming.'),
  ),
  v.metadata({ ref: 'KafkaStreamingSourceOptions' }),
)

export type KafkaStreamingSourceOptions = v.InferOutput<typeof KafkaStreamingSourceOptionsSchema>

export const DirectKafkaSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data store.')),
      ]),
      StreamingOptions: v.optional(
        v.intersect([
          KafkaStreamingSourceOptionsSchema,
          v.pipe(v.any(), v.description('Specifies the streaming options.')),
        ]),
      ),
      WindowSize: v.optional(
        v.intersect([
          BoxedPositiveIntSchema,
          v.pipe(
            v.any(),
            v.description('The amount of time to spend processing each micro batch.'),
          ),
        ]),
      ),
      DetectSchema: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Whether to automatically determine the schema from the incoming data.'),
          ),
        ]),
      ),
      DataPreviewOptions: v.optional(
        v.intersect([
          StreamingDataPreviewOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies options related to data preview for viewing a sample of your data.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies an Apache Kafka data store.'),
  ),
  v.metadata({ ref: 'DirectKafkaSource' }),
)

export type DirectKafkaSource = v.InferOutput<typeof DirectKafkaSourceSchema>

export const CatalogKinesisSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data source.')),
      ]),
      WindowSize: v.optional(
        v.intersect([
          BoxedPositiveIntSchema,
          v.pipe(
            v.any(),
            v.description('The amount of time to spend processing each micro batch.'),
          ),
        ]),
      ),
      DetectSchema: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Whether to automatically determine the schema from the incoming data.'),
          ),
        ]),
      ),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to read from.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to read from.')),
      ]),
      StreamingOptions: v.optional(
        v.intersect([
          KinesisStreamingSourceOptionsSchema,
          v.pipe(
            v.any(),
            v.description('Additional options for the Kinesis streaming data source.'),
          ),
        ]),
      ),
      DataPreviewOptions: v.optional(
        v.intersect([
          StreamingDataPreviewOptionsSchema,
          v.pipe(v.any(), v.description('Additional options for data preview.')),
        ]),
      ),
    }),
    v.description('Specifies a Kinesis data source in the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'CatalogKinesisSource' }),
)

export type CatalogKinesisSource = v.InferOutput<typeof CatalogKinesisSourceSchema>

export const CatalogKafkaSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data store.')),
      ]),
      WindowSize: v.optional(
        v.intersect([
          BoxedPositiveIntSchema,
          v.pipe(
            v.any(),
            v.description('The amount of time to spend processing each micro batch.'),
          ),
        ]),
      ),
      DetectSchema: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Whether to automatically determine the schema from the incoming data.'),
          ),
        ]),
      ),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to read from.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to read from.')),
      ]),
      StreamingOptions: v.optional(
        v.intersect([
          KafkaStreamingSourceOptionsSchema,
          v.pipe(v.any(), v.description('Specifies the streaming options.')),
        ]),
      ),
      DataPreviewOptions: v.optional(
        v.intersect([
          StreamingDataPreviewOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies options related to data preview for viewing a sample of your data.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies an Apache Kafka data store in the Data Catalog.'),
  ),
  v.metadata({ ref: 'CatalogKafkaSource' }),
)

export type CatalogKafkaSource = v.InferOutput<typeof CatalogKafkaSourceSchema>

export const NullCheckBoxListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IsEmpty: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Specifies that an empty string is considered as a null value.'),
          ),
        ]),
        IsNullString: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies that a value spelling out the word 'null' is considered as a null value.",
            ),
          ),
        ]),
        IsNegOne: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Specifies that an integer value of -1 is considered as a null value.'),
          ),
        ]),
      }),
    ),
    v.description('Represents whether certain values are recognized as null values for removal.'),
  ),
  v.metadata({ ref: 'NullCheckBoxList' }),
)

export type NullCheckBoxList = v.InferOutput<typeof NullCheckBoxListSchema>

export const GenericLimitedStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Za-z0-9_-]*/)),
  v.metadata({ ref: 'GenericLimitedString' }),
)

export type GenericLimitedString = v.InferOutput<typeof GenericLimitedStringSchema>

export const DatatypeSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        GenericLimitedStringSchema,
        v.pipe(v.any(), v.description('The datatype of the value.')),
      ]),
      Label: v.intersect([
        GenericLimitedStringSchema,
        v.pipe(v.any(), v.description('A label assigned to the datatype.')),
      ]),
    }),
    v.description('A structure representing the datatype of the value.'),
  ),
  v.metadata({ ref: 'Datatype' }),
)

export type Datatype = v.InferOutput<typeof DatatypeSchema>

export const NullValueFieldSchema = v.pipe(
  v.pipe(
    v.object({
      Value: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The value of the null placeholder.')),
      ]),
      Datatype: v.intersect([
        DatatypeSchema,
        v.pipe(v.any(), v.description('The datatype of the value.')),
      ]),
    }),
    v.description(
      'Represents a custom null value such as a zeros or other value being used as a null placeholder unique to the dataset.',
    ),
  ),
  v.metadata({ ref: 'NullValueField' }),
)

export type NullValueField = v.InferOutput<typeof NullValueFieldSchema>

export const NullValueFieldsSchema = v.pipe(
  v.pipe(v.array(NullValueFieldSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'NullValueFields' }),
)

export type NullValueFields = v.InferOutput<typeof NullValueFieldsSchema>

export const DropNullFieldsSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      NullCheckBoxList: v.optional(
        v.intersect([
          NullCheckBoxListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that represents whether certain values are recognized as null values for removal.',
            ),
          ),
        ]),
      ),
      NullTextList: v.optional(
        v.intersect([
          NullValueFieldsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A structure that specifies a list of NullValueField structures that represent a custom null value such as zero or other value being used as a null placeholder unique to the dataset.</p> <p>The <code>DropNullFields</code> transform removes custom null values only if both the value of the null placeholder and the datatype match the data.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies a transform that removes columns from the dataset if all values in the column are \'null\'. By default, Glue Studio will recognize null objects, but some values such as empty strings, strings that are "null", -1 integers or other placeholders such as zeros, are not automatically recognized as nulls.',
    ),
  ),
  v.metadata({ ref: 'DropNullFields' }),
)

export type DropNullFields = v.InferOutput<typeof DropNullFieldsSchema>

export const MergeSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        TwoInputsSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      Source: v.intersect([
        NodeIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source <code>DynamicFrame</code> that will be merged with a staging <code>DynamicFrame</code>.',
          ),
        ),
      ]),
      PrimaryKeys: v.intersect([
        GlueStudioPathListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of primary key fields to match records from the source and staging dynamic frames.',
          ),
        ),
      ]),
    }),
    v.description(
      'Specifies a transform that merges a <code>DynamicFrame</code> with a staging <code>DynamicFrame</code> based on the specified primary keys to identify records. Duplicate records (records with the same primary keys) are not de-duplicated. ',
    ),
  ),
  v.metadata({ ref: 'Merge' }),
)

export type Merge = v.InferOutput<typeof MergeSchema>

export const UnionTypeSchema = v.pipe(
  v.picklist(['ALL', 'DISTINCT']),
  v.metadata({ ref: 'UnionType' }),
)

export type UnionType = v.InferOutput<typeof UnionTypeSchema>

export const UnionSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        TwoInputsSchema,
        v.pipe(v.any(), v.description('The node ID inputs to the transform.')),
      ]),
      UnionType: v.intersect([
        UnionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the type of Union transform. </p> <p>Specify <code>ALL</code> to join all rows from data sources to the resulting DynamicFrame. The resulting union does not remove duplicate rows.</p> <p>Specify <code>DISTINCT</code> to remove duplicate rows in the resulting DynamicFrame.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      'Specifies a transform that combines the rows from two or more datasets into a single result.',
    ),
  ),
  v.metadata({ ref: 'Union' }),
)

export type Union = v.InferOutput<typeof UnionSchema>

export const PiiTypeSchema = v.pipe(
  v.picklist(['RowAudit', 'RowMasking', 'ColumnAudit', 'ColumnMasking']),
  v.metadata({ ref: 'PiiType' }),
)

export type PiiType = v.InferOutput<typeof PiiTypeSchema>

export const BoxedDoubleFractionSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
  v.metadata({ ref: 'BoxedDoubleFraction' }),
)

export type BoxedDoubleFraction = v.InferOutput<typeof BoxedDoubleFractionSchema>

export const MaskValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[*A-Za-z0-9_-]*/), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'MaskValue' }),
)

export type MaskValue = v.InferOutput<typeof MaskValueSchema>

export const PIIDetectionSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The node ID inputs to the transform.')),
      ]),
      PiiType: v.intersect([
        PiiTypeSchema,
        v.pipe(v.any(), v.description('Indicates the type of PIIDetection transform. ')),
      ]),
      EntityTypesToDetect: v.intersect([
        EnclosedInStringPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the types of entities the PIIDetection transform will identify as PII data. </p> <p> PII type entities include: PERSON_NAME, DATE, USA_SNN, EMAIL, USA_ITIN, USA_PASSPORT_NUMBER, PHONE_NUMBER, BANK_ACCOUNT, IP_ADDRESS, MAC_ADDRESS, USA_CPT_CODE, USA_HCPCS_CODE, USA_NATIONAL_DRUG_CODE, USA_MEDICARE_BENEFICIARY_IDENTIFIER, USA_HEALTH_INSURANCE_CLAIM_NUMBER,CREDIT_CARD,USA_NATIONAL_PROVIDER_IDENTIFIER,USA_DEA_NUMBER,USA_DRIVING_LICENSE </p>',
          ),
        ),
      ]),
      OutputColumnName: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the output column name that will contain any entity type detected in that row. ',
            ),
          ),
        ]),
      ),
      SampleFraction: v.optional(
        v.intersect([
          BoxedDoubleFractionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the fraction of the data to sample when scanning for PII entities. ',
            ),
          ),
        ]),
      ),
      ThresholdFraction: v.optional(
        v.intersect([
          BoxedDoubleFractionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the fraction of the data that must be met in order for a column to be identified as PII data. ',
            ),
          ),
        ]),
      ),
      MaskValue: v.optional(
        v.intersect([
          MaskValueSchema,
          v.pipe(
            v.any(),
            v.description('Indicates the value that will replace the detected entity. '),
          ),
        ]),
      ),
    }),
    v.description('Specifies a transform that identifies, removes or masks PII data.'),
  ),
  v.metadata({ ref: 'PIIDetection' }),
)

export type PIIDetection = v.InferOutput<typeof PIIDetectionSchema>

export const AggFunctionSchema = v.pipe(
  v.picklist([
    'avg',
    'countDistinct',
    'count',
    'first',
    'last',
    'kurtosis',
    'max',
    'min',
    'skewness',
    'stddev_samp',
    'stddev_pop',
    'sum',
    'sumDistinct',
    'var_samp',
    'var_pop',
  ]),
  v.metadata({ ref: 'AggFunction' }),
)

export type AggFunction = v.InferOutput<typeof AggFunctionSchema>

export const AggregateOperationSchema = v.pipe(
  v.pipe(
    v.object({
      Column: v.intersect([
        EnclosedInStringPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the column on the data set on which the aggregation function will be applied.',
          ),
        ),
      ]),
      AggFunc: v.intersect([
        AggFunctionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the aggregation function to apply.</p> <p>Possible aggregation functions include: avg countDistinct, count, first, last, kurtosis, max, min, skewness, stddev_samp, stddev_pop, sum, sumDistinct, var_samp, var_pop</p>',
          ),
        ),
      ]),
    }),
    v.description(
      'Specifies the set of parameters needed to perform aggregation in the aggregate transform.',
    ),
  ),
  v.metadata({ ref: 'AggregateOperation' }),
)

export type AggregateOperation = v.InferOutput<typeof AggregateOperationSchema>

export const AggregateOperationsSchema = v.pipe(
  v.pipe(v.array(AggregateOperationSchema), v.minLength(1), v.maxLength(30)),
  v.metadata({ ref: 'AggregateOperations' }),
)

export type AggregateOperations = v.InferOutput<typeof AggregateOperationsSchema>

export const AggregateSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the fields and rows to use as inputs for the aggregate transform.',
          ),
        ),
      ]),
      Groups: v.intersect([
        GlueStudioPathListSchema,
        v.pipe(v.any(), v.description('Specifies the fields to group by.')),
      ]),
      Aggs: v.intersect([
        AggregateOperationsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the aggregate functions to be performed on specified fields. '),
        ),
      ]),
    }),
    v.description(
      'Specifies a transform that groups rows by chosen fields and computes the aggregated value by specified function.',
    ),
  ),
  v.metadata({ ref: 'Aggregate' }),
)

export type Aggregate = v.InferOutput<typeof AggregateSchema>

export const LimitedStringListSchema = v.pipe(
  v.array(GenericLimitedStringSchema),
  v.metadata({ ref: 'LimitedStringList' }),
)

export type LimitedStringList = v.InferOutput<typeof LimitedStringListSchema>

export const LimitedPathListSchema = v.pipe(
  v.array(LimitedStringListSchema),
  v.metadata({ ref: 'LimitedPathList' }),
)

export type LimitedPathList = v.InferOutput<typeof LimitedPathListSchema>

export const DropDuplicatesSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the transform node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The data inputs identified by their node names.')),
      ]),
      Columns: v.optional(
        v.intersect([
          LimitedPathListSchema,
          v.pipe(
            v.any(),
            v.description('The name of the columns to be merged or removed if repeating.'),
          ),
        ]),
      ),
    }),
    v.description('Specifies a transform that removes rows of repeating data from a data set. '),
  ),
  v.metadata({ ref: 'DropDuplicates' }),
)

export type DropDuplicates = v.InferOutput<typeof DropDuplicatesSchema>

export const GovernedCatalogTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      PartitionKeys: v.optional(
        v.intersect([
          GlueStudioPathListSchema,
          v.pipe(v.any(), v.description('Specifies native partitioning using a sequence of keys.')),
        ]),
      ),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to write to.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to write to.')),
      ]),
      SchemaChangePolicy: v.optional(
        v.intersect([
          CatalogSchemaChangePolicySchema,
          v.pipe(
            v.any(),
            v.description('A policy that specifies update behavior for the governed catalog.'),
          ),
        ]),
      ),
    }),
    v.description('Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'GovernedCatalogTarget' }),
)

export type GovernedCatalogTarget = v.InferOutput<typeof GovernedCatalogTargetSchema>

export const GovernedCatalogSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data store.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The database table to read from.')),
      ]),
      PartitionPredicate: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'Partitions satisfying this predicate are deleted. Files within the retention period in these partitions are not deleted. Set to <code>""</code> – empty by default.',
            ),
          ),
        ]),
      ),
      AdditionalOptions: v.optional(
        v.intersect([
          S3SourceAdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Specifies additional connection options.')),
        ]),
      ),
    }),
    v.description('Specifies the data store in the governed Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'GovernedCatalogSource' }),
)

export type GovernedCatalogSource = v.InferOutput<typeof GovernedCatalogSourceSchema>

export const MicrosoftSQLServerCatalogSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data source.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to read from.')),
      ]),
    }),
    v.description('Specifies a Microsoft SQL server data source in the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'MicrosoftSQLServerCatalogSource' }),
)

export type MicrosoftSQLServerCatalogSource = v.InferOutput<
  typeof MicrosoftSQLServerCatalogSourceSchema
>

export const MySQLCatalogSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data source.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to read from.')),
      ]),
    }),
    v.description('Specifies a MySQL data source in the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'MySQLCatalogSource' }),
)

export type MySQLCatalogSource = v.InferOutput<typeof MySQLCatalogSourceSchema>

export const OracleSQLCatalogSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data source.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to read from.')),
      ]),
    }),
    v.description('Specifies an Oracle data source in the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'OracleSQLCatalogSource' }),
)

export type OracleSQLCatalogSource = v.InferOutput<typeof OracleSQLCatalogSourceSchema>

export const PostgreSQLCatalogSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data source.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to read from.')),
      ]),
    }),
    v.description('Specifies a PostgresSQL data source in the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'PostgreSQLCatalogSource' }),
)

export type PostgreSQLCatalogSource = v.InferOutput<typeof PostgreSQLCatalogSourceSchema>

export const MicrosoftSQLServerCatalogTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to write to.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to write to.')),
      ]),
    }),
    v.description('Specifies a target that uses Microsoft SQL.'),
  ),
  v.metadata({ ref: 'MicrosoftSQLServerCatalogTarget' }),
)

export type MicrosoftSQLServerCatalogTarget = v.InferOutput<
  typeof MicrosoftSQLServerCatalogTargetSchema
>

export const MySQLCatalogTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to write to.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to write to.')),
      ]),
    }),
    v.description('Specifies a target that uses MySQL.'),
  ),
  v.metadata({ ref: 'MySQLCatalogTarget' }),
)

export type MySQLCatalogTarget = v.InferOutput<typeof MySQLCatalogTargetSchema>

export const OracleSQLCatalogTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to write to.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to write to.')),
      ]),
    }),
    v.description('Specifies a target that uses Oracle SQL.'),
  ),
  v.metadata({ ref: 'OracleSQLCatalogTarget' }),
)

export type OracleSQLCatalogTarget = v.InferOutput<typeof OracleSQLCatalogTargetSchema>

export const PostgreSQLCatalogTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to write to.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to write to.')),
      ]),
    }),
    v.description('Specifies a target that uses Postgres SQL.'),
  ),
  v.metadata({ ref: 'PostgreSQLCatalogTarget' }),
)

export type PostgreSQLCatalogTarget = v.InferOutput<typeof PostgreSQLCatalogTargetSchema>

export const ParamTypeSchema = v.pipe(
  v.picklist(['str', 'int', 'float', 'complex', 'bool', 'list', 'null']),
  v.metadata({ ref: 'ParamType' }),
)

export type ParamType = v.InferOutput<typeof ParamTypeSchema>

export const TransformConfigParameterSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the parameter in the config file of the dynamic transform.',
          ),
        ),
      ]),
      Type: v.intersect([
        ParamTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the parameter type in the config file of the dynamic transform.',
          ),
        ),
      ]),
      ValidationRule: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the validation rule in the config file of the dynamic transform.',
            ),
          ),
        ]),
      ),
      ValidationMessage: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the validation message in the config file of the dynamic transform.',
            ),
          ),
        ]),
      ),
      Value: v.optional(
        v.intersect([
          EnclosedInStringPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the value of the parameter in the config file of the dynamic transform.',
            ),
          ),
        ]),
      ),
      ListType: v.optional(
        v.intersect([
          ParamTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the list type of the parameter in the config file of the dynamic transform.',
            ),
          ),
        ]),
      ),
      IsOptional: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the parameter is optional or not in the config file of the dynamic transform.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies the parameters in the config file of the dynamic transform.'),
  ),
  v.metadata({ ref: 'TransformConfigParameter' }),
)

export type TransformConfigParameter = v.InferOutput<typeof TransformConfigParameterSchema>

export const TransformConfigParameterListSchema = v.pipe(
  v.array(TransformConfigParameterSchema),
  v.metadata({ ref: 'TransformConfigParameterList' }),
)

export type TransformConfigParameterList = v.InferOutput<typeof TransformConfigParameterListSchema>

export const DynamicTransformSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('Specifies the name of the dynamic transform.')),
      ]),
      TransformName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the dynamic transform as it appears in the Glue Studio visual editor.',
          ),
        ),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the inputs for the dynamic transform that are required.'),
        ),
      ]),
      Parameters: v.optional(
        v.intersect([
          TransformConfigParameterListSchema,
          v.pipe(v.any(), v.description('Specifies the parameters of the dynamic transform.')),
        ]),
      ),
      FunctionName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description('Specifies the name of the function of the dynamic transform.'),
        ),
      ]),
      Path: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description('Specifies the path of the dynamic transform source and config files.'),
        ),
      ]),
      Version: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description('This field is not used and will be deprecated in future release.'),
          ),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the dynamic transform.')),
        ]),
      ),
    }),
    v.description('Specifies the set of parameters needed to perform the dynamic transform.'),
  ),
  v.metadata({ ref: 'DynamicTransform' }),
)

export type DynamicTransform = v.InferOutput<typeof DynamicTransformSchema>

export const DQDLStringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/([\u0020-\u007E\r\s\n])*/),
    v.minCodePoints(1),
    v.maxCodePoints(65536),
  ),
  v.metadata({ ref: 'DQDLString' }),
)

export type DQDLString = v.InferOutput<typeof DQDLStringSchema>

export const DQTransformOutputSchema = v.pipe(
  v.picklist(['PrimaryInput', 'EvaluationResults']),
  v.metadata({ ref: 'DQTransformOutput' }),
)

export type DQTransformOutput = v.InferOutput<typeof DQTransformOutputSchema>

export const DQResultsPublishingOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EvaluationContext: v.intersect([
          GenericLimitedStringSchema,
          v.pipe(v.any(), v.description('The context of the evaluation.')),
        ]),
        ResultsS3Prefix: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('The Amazon S3 prefix prepended to the results.')),
        ]),
        CloudWatchMetricsEnabled: v.intersect([
          BoxedBooleanSchema,
          v.pipe(v.any(), v.description('Enable metrics for your data quality results.')),
        ]),
        ResultsPublishingEnabled: v.intersect([
          BoxedBooleanSchema,
          v.pipe(v.any(), v.description('Enable publishing for your data quality results.')),
        ]),
      }),
    ),
    v.description('Options to configure how your data quality evaluation results are published.'),
  ),
  v.metadata({ ref: 'DQResultsPublishingOptions' }),
)

export type DQResultsPublishingOptions = v.InferOutput<typeof DQResultsPublishingOptionsSchema>

export const DQStopJobOnFailureTimingSchema = v.pipe(
  v.picklist(['Immediate', 'AfterDataLoad']),
  v.metadata({ ref: 'DQStopJobOnFailureTiming' }),
)

export type DQStopJobOnFailureTiming = v.InferOutput<typeof DQStopJobOnFailureTimingSchema>

export const DQStopJobOnFailureOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StopJobOnFailureTiming: v.intersect([
          DQStopJobOnFailureTimingSchema,
          v.pipe(
            v.any(),
            v.description(
              'When to stop job if your data quality evaluation fails. Options are Immediate or AfterDataLoad.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Options to configure how your job will stop if your data quality evaluation fails.',
    ),
  ),
  v.metadata({ ref: 'DQStopJobOnFailureOptions' }),
)

export type DQStopJobOnFailureOptions = v.InferOutput<typeof DQStopJobOnFailureOptionsSchema>

export const EvaluateDataQualitySchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data quality evaluation.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The inputs of your data quality evaluation.')),
      ]),
      Ruleset: v.intersect([
        DQDLStringSchema,
        v.pipe(v.any(), v.description('The ruleset for your data quality evaluation.')),
      ]),
      Output: v.optional(
        v.intersect([
          DQTransformOutputSchema,
          v.pipe(v.any(), v.description('The output of your data quality evaluation.')),
        ]),
      ),
      PublishingOptions: v.optional(
        v.intersect([
          DQResultsPublishingOptionsSchema,
          v.pipe(v.any(), v.description('Options to configure how your results are published.')),
        ]),
      ),
      StopJobOnFailureOptions: v.optional(
        v.intersect([
          DQStopJobOnFailureOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Options to configure how your job will stop if your data quality evaluation fails.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies your data quality evaluation criteria.'),
  ),
  v.metadata({ ref: 'EvaluateDataQuality' }),
)

export type EvaluateDataQuality = v.InferOutput<typeof EvaluateDataQualitySchema>

export const S3CatalogHudiSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the Hudi data source.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to read from.')),
      ]),
      AdditionalHudiOptions: v.optional(
        v.intersect([
          AdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Specifies additional connection options.')),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the Hudi source.')),
        ]),
      ),
    }),
    v.description(
      'Specifies a Hudi data source that is registered in the Glue Data Catalog. The Hudi data source must be stored in Amazon S3.',
    ),
  ),
  v.metadata({ ref: 'S3CatalogHudiSource' }),
)

export type S3CatalogHudiSource = v.InferOutput<typeof S3CatalogHudiSourceSchema>

export const CatalogHudiSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the Hudi data source.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to read from.')),
      ]),
      AdditionalHudiOptions: v.optional(
        v.intersect([
          AdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Specifies additional connection options.')),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the Hudi source.')),
        ]),
      ),
    }),
    v.description('Specifies a Hudi data source that is registered in the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'CatalogHudiSource' }),
)

export type CatalogHudiSource = v.InferOutput<typeof CatalogHudiSourceSchema>

export const S3HudiSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the Hudi source.')),
      ]),
      Paths: v.intersect([
        EnclosedInStringPropertiesSchema,
        v.pipe(v.any(), v.description('A list of the Amazon S3 paths to read from.')),
      ]),
      AdditionalHudiOptions: v.optional(
        v.intersect([
          AdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Specifies additional connection options.')),
        ]),
      ),
      AdditionalOptions: v.optional(
        v.intersect([
          S3DirectSourceAdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Specifies additional options for the connector.')),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the Hudi source.')),
        ]),
      ),
    }),
    v.description('Specifies a Hudi data source stored in Amazon S3.'),
  ),
  v.metadata({ ref: 'S3HudiSource' }),
)

export type S3HudiSource = v.InferOutput<typeof S3HudiSourceSchema>

export const S3HudiCatalogTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      PartitionKeys: v.optional(
        v.intersect([
          GlueStudioPathListSchema,
          v.pipe(v.any(), v.description('Specifies native partitioning using a sequence of keys.')),
        ]),
      ),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to write to.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to write to.')),
      ]),
      AdditionalOptions: v.intersect([
        AdditionalOptionsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies additional connection options for the connector.'),
        ),
      ]),
      SchemaChangePolicy: v.optional(
        v.intersect([
          CatalogSchemaChangePolicySchema,
          v.pipe(
            v.any(),
            v.description('A policy that specifies update behavior for the crawler.'),
          ),
        ]),
      ),
    }),
    v.description('Specifies a target that writes to a Hudi data source in the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'S3HudiCatalogTarget' }),
)

export type S3HudiCatalogTarget = v.InferOutput<typeof S3HudiCatalogTargetSchema>

export const HudiTargetCompressionTypeSchema = v.pipe(
  v.picklist(['gzip', 'lzo', 'uncompressed', 'snappy']),
  v.metadata({ ref: 'HudiTargetCompressionType' }),
)

export type HudiTargetCompressionType = v.InferOutput<typeof HudiTargetCompressionTypeSchema>

export const S3HudiDirectTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      Path: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The Amazon S3 path of your Hudi data source to write to.')),
      ]),
      Compression: v.intersect([
        HudiTargetCompressionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
          ),
        ),
      ]),
      PartitionKeys: v.optional(
        v.intersect([
          GlueStudioPathListSchema,
          v.pipe(v.any(), v.description('Specifies native partitioning using a sequence of keys.')),
        ]),
      ),
      Format: v.intersect([
        TargetFormatSchema,
        v.pipe(v.any(), v.description('Specifies the data output format for the target.')),
      ]),
      AdditionalOptions: v.intersect([
        AdditionalOptionsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies additional connection options for the connector.'),
        ),
      ]),
      SchemaChangePolicy: v.optional(
        v.intersect([
          DirectSchemaChangePolicySchema,
          v.pipe(
            v.any(),
            v.description('A policy that specifies update behavior for the crawler.'),
          ),
        ]),
      ),
    }),
    v.description('Specifies a target that writes to a Hudi data source in Amazon S3.'),
  ),
  v.metadata({ ref: 'S3HudiDirectTarget' }),
)

export type S3HudiDirectTarget = v.InferOutput<typeof S3HudiDirectTargetSchema>

export const JDBCConnectionTypeSchema = v.pipe(
  v.picklist(['sqlserver', 'mysql', 'oracle', 'postgresql', 'redshift']),
  v.metadata({ ref: 'JDBCConnectionType' }),
)

export type JDBCConnectionType = v.InferOutput<typeof JDBCConnectionTypeSchema>

export const DirectJDBCSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the JDBC source connection.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The database of the JDBC source connection.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The table of the JDBC source connection.')),
      ]),
      ConnectionName: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The connection name of the JDBC source.')),
      ]),
      ConnectionType: v.intersect([
        JDBCConnectionTypeSchema,
        v.pipe(v.any(), v.description('The connection type of the JDBC source.')),
      ]),
      RedshiftTmpDir: v.optional(
        v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('The temp directory of the JDBC Redshift source.')),
        ]),
      ),
    }),
    v.description('Specifies the direct JDBC source connection.'),
  ),
  v.metadata({ ref: 'DirectJDBCSource' }),
)

export type DirectJDBCSource = v.InferOutput<typeof DirectJDBCSourceSchema>

export const S3CatalogDeltaSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the Delta Lake data source.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to read from.')),
      ]),
      AdditionalDeltaOptions: v.optional(
        v.intersect([
          AdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Specifies additional connection options.')),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the Delta Lake source.')),
        ]),
      ),
    }),
    v.description(
      'Specifies a Delta Lake data source that is registered in the Glue Data Catalog. The data source must be stored in Amazon S3.',
    ),
  ),
  v.metadata({ ref: 'S3CatalogDeltaSource' }),
)

export type S3CatalogDeltaSource = v.InferOutput<typeof S3CatalogDeltaSourceSchema>

export const CatalogDeltaSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the Delta Lake data source.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to read from.')),
      ]),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to read from.')),
      ]),
      AdditionalDeltaOptions: v.optional(
        v.intersect([
          AdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Specifies additional connection options.')),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the Delta Lake source.')),
        ]),
      ),
    }),
    v.description(
      'Specifies a Delta Lake data source that is registered in the Glue Data Catalog.',
    ),
  ),
  v.metadata({ ref: 'CatalogDeltaSource' }),
)

export type CatalogDeltaSource = v.InferOutput<typeof CatalogDeltaSourceSchema>

export const S3DeltaSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the Delta Lake source.')),
      ]),
      Paths: v.intersect([
        EnclosedInStringPropertiesSchema,
        v.pipe(v.any(), v.description('A list of the Amazon S3 paths to read from.')),
      ]),
      AdditionalDeltaOptions: v.optional(
        v.intersect([
          AdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Specifies additional connection options.')),
        ]),
      ),
      AdditionalOptions: v.optional(
        v.intersect([
          S3DirectSourceAdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Specifies additional options for the connector.')),
        ]),
      ),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies the data schema for the Delta Lake source.')),
        ]),
      ),
    }),
    v.description('Specifies a Delta Lake data source stored in Amazon S3.'),
  ),
  v.metadata({ ref: 'S3DeltaSource' }),
)

export type S3DeltaSource = v.InferOutput<typeof S3DeltaSourceSchema>

export const S3DeltaCatalogTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      PartitionKeys: v.optional(
        v.intersect([
          GlueStudioPathListSchema,
          v.pipe(v.any(), v.description('Specifies native partitioning using a sequence of keys.')),
        ]),
      ),
      Table: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the table in the database to write to.')),
      ]),
      Database: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The name of the database to write to.')),
      ]),
      AdditionalOptions: v.optional(
        v.intersect([
          AdditionalOptionsSchema,
          v.pipe(
            v.any(),
            v.description('Specifies additional connection options for the connector.'),
          ),
        ]),
      ),
      SchemaChangePolicy: v.optional(
        v.intersect([
          CatalogSchemaChangePolicySchema,
          v.pipe(
            v.any(),
            v.description('A policy that specifies update behavior for the crawler.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies a target that writes to a Delta Lake data source in the Glue Data Catalog.',
    ),
  ),
  v.metadata({ ref: 'S3DeltaCatalogTarget' }),
)

export type S3DeltaCatalogTarget = v.InferOutput<typeof S3DeltaCatalogTargetSchema>

export const DeltaTargetCompressionTypeSchema = v.pipe(
  v.picklist(['uncompressed', 'snappy']),
  v.metadata({ ref: 'DeltaTargetCompressionType' }),
)

export type DeltaTargetCompressionType = v.InferOutput<typeof DeltaTargetCompressionTypeSchema>

export const S3DeltaDirectTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data target.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
      ]),
      PartitionKeys: v.optional(
        v.intersect([
          GlueStudioPathListSchema,
          v.pipe(v.any(), v.description('Specifies native partitioning using a sequence of keys.')),
        ]),
      ),
      Path: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(
          v.any(),
          v.description('The Amazon S3 path of your Delta Lake data source to write to.'),
        ),
      ]),
      Compression: v.intersect([
        DeltaTargetCompressionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
          ),
        ),
      ]),
      Format: v.intersect([
        TargetFormatSchema,
        v.pipe(v.any(), v.description('Specifies the data output format for the target.')),
      ]),
      AdditionalOptions: v.optional(
        v.intersect([
          AdditionalOptionsSchema,
          v.pipe(
            v.any(),
            v.description('Specifies additional connection options for the connector.'),
          ),
        ]),
      ),
      SchemaChangePolicy: v.optional(
        v.intersect([
          DirectSchemaChangePolicySchema,
          v.pipe(
            v.any(),
            v.description('A policy that specifies update behavior for the crawler.'),
          ),
        ]),
      ),
    }),
    v.description('Specifies a target that writes to a Delta Lake data source in Amazon S3.'),
  ),
  v.metadata({ ref: 'S3DeltaDirectTarget' }),
)

export type S3DeltaDirectTarget = v.InferOutput<typeof S3DeltaDirectTargetSchema>

export const OptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('Specifies the value of the option.')),
        ]),
        Label: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('Specifies the label of the option.')),
        ]),
        Description: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('Specifies the description of the option.')),
        ]),
      }),
    ),
    v.description('Specifies an option value.'),
  ),
  v.metadata({ ref: 'Option' }),
)

export type Option = v.InferOutput<typeof OptionSchema>

export const AmazonRedshiftAdvancedOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The key for the additional connection option.')),
        ]),
        Value: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The value for the additional connection option.')),
        ]),
      }),
    ),
    v.description('Specifies an optional value when connecting to the Redshift cluster.'),
  ),
  v.metadata({ ref: 'AmazonRedshiftAdvancedOption' }),
)

export type AmazonRedshiftAdvancedOption = v.InferOutput<typeof AmazonRedshiftAdvancedOptionSchema>

export const AmazonRedshiftAdvancedOptionsSchema = v.pipe(
  v.array(AmazonRedshiftAdvancedOptionSchema),
  v.metadata({ ref: 'AmazonRedshiftAdvancedOptions' }),
)

export type AmazonRedshiftAdvancedOptions = v.InferOutput<
  typeof AmazonRedshiftAdvancedOptionsSchema
>

export const OptionListSchema = v.pipe(v.array(OptionSchema), v.metadata({ ref: 'OptionList' }))

export type OptionList = v.InferOutput<typeof OptionListSchema>

export const AmazonRedshiftNodeDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccessType: v.intersect([
          GenericLimitedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The access type for the Redshift connection. Can be a direct connection or catalog connections.',
            ),
          ),
        ]),
        SourceType: v.intersect([
          GenericLimitedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The source type to specify whether a specific table is the source or a custom query.',
            ),
          ),
        ]),
        Connection: v.intersect([
          OptionSchema,
          v.pipe(v.any(), v.description('The Glue connection to the Redshift cluster.')),
        ]),
        Schema: v.intersect([
          OptionSchema,
          v.pipe(
            v.any(),
            v.description('The Redshift schema name when working with a direct connection.'),
          ),
        ]),
        Table: v.intersect([
          OptionSchema,
          v.pipe(
            v.any(),
            v.description('The Redshift table name when working with a direct connection.'),
          ),
        ]),
        CatalogDatabase: v.intersect([
          OptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Glue Data Catalog database when working with a data catalog.',
            ),
          ),
        ]),
        CatalogTable: v.intersect([
          OptionSchema,
          v.pipe(
            v.any(),
            v.description('The Glue Data Catalog table name when working with a data catalog.'),
          ),
        ]),
        CatalogRedshiftSchema: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The Redshift schema name when working with a data catalog.'),
          ),
        ]),
        CatalogRedshiftTable: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The database table to read from.')),
        ]),
        TempDir: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon S3 path where temporary data can be staged when copying out of the database.',
            ),
          ),
        ]),
        IamRole: v.intersect([
          OptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional. The role name use when connection to S3. The IAM role ill default to the role on the job when left blank.',
            ),
          ),
        ]),
        AdvancedOptions: v.intersect([
          AmazonRedshiftAdvancedOptionsSchema,
          v.pipe(
            v.any(),
            v.description('Optional values when connecting to the Redshift cluster.'),
          ),
        ]),
        SampleQuery: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The SQL used to fetch the data from a Redshift sources when the SourceType is 'query'.",
            ),
          ),
        ]),
        PreAction: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The SQL used before a MERGE or APPEND with upsert is run.'),
          ),
        ]),
        PostAction: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The SQL used before a MERGE or APPEND with upsert is run.'),
          ),
        ]),
        Action: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('Specifies how writing to a Redshift cluser will occur.')),
        ]),
        TablePrefix: v.intersect([
          GenericLimitedStringSchema,
          v.pipe(v.any(), v.description('Specifies the prefix to a table.')),
        ]),
        Upsert: v.intersect([
          BooleanValueSchema,
          v.pipe(v.any(), v.description('The action used on Redshift sinks when doing an APPEND.')),
        ]),
        MergeAction: v.intersect([
          GenericLimitedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The action used when to detemine how a MERGE in a Redshift sink will be handled.',
            ),
          ),
        ]),
        MergeWhenMatched: v.intersect([
          GenericLimitedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The action used when to detemine how a MERGE in a Redshift sink will be handled when an existing record matches a new record.',
            ),
          ),
        ]),
        MergeWhenNotMatched: v.intersect([
          GenericLimitedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The action used when to detemine how a MERGE in a Redshift sink will be handled when an existing record doesn't match a new record.",
            ),
          ),
        ]),
        MergeClause: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The SQL used in a custom merge to deal with matching records.'),
          ),
        ]),
        CrawlerConnection: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the name of the connection that is associated with the catalog table used.',
            ),
          ),
        ]),
        TableSchema: v.intersect([
          OptionListSchema,
          v.pipe(v.any(), v.description('The array of schema output for a given node.')),
        ]),
        StagingTable: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the temporary staging table that is used when doing a MERGE or APPEND with upsert.',
            ),
          ),
        ]),
        SelectedColumns: v.intersect([
          OptionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of column names used to determine a matching record when doing a MERGE or APPEND with upsert.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies an Amazon Redshift node.'),
  ),
  v.metadata({ ref: 'AmazonRedshiftNodeData' }),
)

export type AmazonRedshiftNodeData = v.InferOutput<typeof AmazonRedshiftNodeDataSchema>

export const AmazonRedshiftSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NodeNameSchema,
          v.pipe(v.any(), v.description('The name of the Amazon Redshift source.')),
        ]),
        Data: v.intersect([
          AmazonRedshiftNodeDataSchema,
          v.pipe(v.any(), v.description('Specifies the data of the Amazon Reshift source node.')),
        ]),
      }),
    ),
    v.description('Specifies an Amazon Redshift source.'),
  ),
  v.metadata({ ref: 'AmazonRedshiftSource' }),
)

export type AmazonRedshiftSource = v.InferOutput<typeof AmazonRedshiftSourceSchema>

export const AmazonRedshiftTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NodeNameSchema,
          v.pipe(v.any(), v.description('The name of the Amazon Redshift target.')),
        ]),
        Data: v.intersect([
          AmazonRedshiftNodeDataSchema,
          v.pipe(v.any(), v.description('Specifies the data of the Amazon Redshift target node.')),
        ]),
        Inputs: v.intersect([
          OneInputSchema,
          v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
        ]),
      }),
    ),
    v.description('Specifies an Amazon Redshift target.'),
  ),
  v.metadata({ ref: 'AmazonRedshiftTarget' }),
)

export type AmazonRedshiftTarget = v.InferOutput<typeof AmazonRedshiftTargetSchema>

export const DQDLAliasesSchema = v.pipe(
  v.record(v.string(), EnclosedInStringPropertySchema),
  v.metadata({ ref: 'DQDLAliases' }),
)

export type DQDLAliases = v.InferOutput<typeof DQDLAliasesSchema>

export const DQAdditionalOptionsSchema = v.pipe(
  v.record(v.string(), GenericStringSchema),
  v.metadata({ ref: 'DQAdditionalOptions' }),
)

export type DQAdditionalOptions = v.InferOutput<typeof DQAdditionalOptionsSchema>

export const EvaluateDataQualityMultiFrameSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the data quality evaluation.')),
      ]),
      Inputs: v.intersect([
        ManyInputsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The inputs of your data quality evaluation. The first input in this list is the primary data source.',
          ),
        ),
      ]),
      AdditionalDataSources: v.optional(
        v.intersect([
          DQDLAliasesSchema,
          v.pipe(v.any(), v.description('The aliases of all data sources except primary.')),
        ]),
      ),
      Ruleset: v.intersect([
        DQDLStringSchema,
        v.pipe(v.any(), v.description('The ruleset for your data quality evaluation.')),
      ]),
      PublishingOptions: v.optional(
        v.intersect([
          DQResultsPublishingOptionsSchema,
          v.pipe(v.any(), v.description('Options to configure how your results are published.')),
        ]),
      ),
      AdditionalOptions: v.optional(
        v.intersect([
          DQAdditionalOptionsSchema,
          v.pipe(v.any(), v.description('Options to configure runtime behavior of the transform.')),
        ]),
      ),
      StopJobOnFailureOptions: v.optional(
        v.intersect([
          DQStopJobOnFailureOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Options to configure how your job will stop if your data quality evaluation fails.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies your data quality evaluation criteria.'),
  ),
  v.metadata({ ref: 'EvaluateDataQualityMultiFrame' }),
)

export type EvaluateDataQualityMultiFrame = v.InferOutput<
  typeof EvaluateDataQualityMultiFrameSchema
>

export const RecipeVersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
  v.metadata({ ref: 'RecipeVersion' }),
)

export type RecipeVersion = v.InferOutput<typeof RecipeVersionSchema>

export const RecipeReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      RecipeArn: v.intersect([
        EnclosedInStringPropertySchema,
        v.pipe(v.any(), v.description('The ARN of the DataBrew recipe.')),
      ]),
      RecipeVersion: v.intersect([
        RecipeVersionSchema,
        v.pipe(v.any(), v.description('The RecipeVersion of the DataBrew recipe.')),
      ]),
    }),
    v.description('A reference to a Glue DataBrew recipe.'),
  ),
  v.metadata({ ref: 'RecipeReference' }),
)

export type RecipeReference = v.InferOutput<typeof RecipeReferenceSchema>

export const RecipeSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the Glue Studio node.')),
      ]),
      Inputs: v.intersect([
        OneInputSchema,
        v.pipe(
          v.any(),
          v.description('The nodes that are inputs to the recipe node, identified by id.'),
        ),
      ]),
      RecipeReference: v.intersect([
        RecipeReferenceSchema,
        v.pipe(v.any(), v.description('A reference to the DataBrew recipe used by the node.')),
      ]),
    }),
    v.description('A Glue Studio node that uses a Glue DataBrew recipe in Glue jobs.'),
  ),
  v.metadata({ ref: 'Recipe' }),
)

export type Recipe = v.InferOutput<typeof RecipeSchema>

export const SnowflakeNodeDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SourceType: v.intersect([
          GenericLimitedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies how retrieved data is specified. Valid values: <code>"table"</code>, <code> "query"</code>.',
            ),
          ),
        ]),
        Connection: v.intersect([
          OptionSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a Glue Data Catalog Connection to a Snowflake endpoint.'),
          ),
        ]),
        Schema: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a Snowflake database schema for your node to use.'),
          ),
        ]),
        Table: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('Specifies a Snowflake table for your node to use.')),
        ]),
        Database: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('Specifies a Snowflake database for your node to use.')),
        ]),
        TempDir: v.intersect([
          EnclosedInStringPropertySchema,
          v.pipe(v.any(), v.description('Not currently used.')),
        ]),
        IamRole: v.intersect([OptionSchema, v.pipe(v.any(), v.description('Not currently used.'))]),
        AdditionalOptions: v.intersect([
          AdditionalOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies additional options passed to the Snowflake connector. If options are specified elsewhere in this node, this will take precedence.',
            ),
          ),
        ]),
        SampleQuery: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A SQL string used to retrieve data with the <code>query</code> sourcetype.',
            ),
          ),
        ]),
        PreAction: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A SQL string run before the Snowflake connector performs its standard actions.',
            ),
          ),
        ]),
        PostAction: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A SQL string run after the Snowflake connector performs its standard actions.',
            ),
          ),
        ]),
        Action: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies what action to take when writing to a table with preexisting data. Valid values: <code> append</code>, <code>merge</code>, <code>truncate</code>, <code>drop</code>.',
            ),
          ),
        ]),
        Upsert: v.intersect([
          BooleanValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Used when Action is <code>append</code>. Specifies the resolution behavior when a row already exists. If true, preexisting rows will be updated. If false, those rows will be inserted.',
            ),
          ),
        ]),
        MergeAction: v.intersect([
          GenericLimitedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a merge action. Valid values: <code>simple</code>, <code>custom</code>. If simple, merge behavior is defined by <code>MergeWhenMatched</code> and <code> MergeWhenNotMatched</code>. If custom, defined by <code>MergeClause</code>.',
            ),
          ),
        ]),
        MergeWhenMatched: v.intersect([
          GenericLimitedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies how to resolve records that match preexisting data when merging. Valid values: <code> update</code>, <code>delete</code>.',
            ),
          ),
        ]),
        MergeWhenNotMatched: v.intersect([
          GenericLimitedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies how to process records that do not match preexisting data when merging. Valid values: <code>insert</code>, <code>none</code>.',
            ),
          ),
        ]),
        MergeClause: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('A SQL statement that specifies a custom merge behavior.')),
        ]),
        StagingTable: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a staging table used when performing <code>merge</code> or upsert <code>append</code> actions. Data is written to this table, then moved to <code>table</code> by a generated postaction.',
            ),
          ),
        ]),
        SelectedColumns: v.intersect([
          OptionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the columns combined to identify a record when detecting matches for merges and upserts. A list of structures with <code>value</code>, <code>label</code> and <code> description</code> keys. Each structure describes a column.',
            ),
          ),
        ]),
        AutoPushdown: v.intersect([
          BooleanValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether automatic query pushdown is enabled. If pushdown is enabled, then when a query is run on Spark, if part of the query can be "pushed down" to the Snowflake server, it is pushed down. This improves performance of some queries.',
            ),
          ),
        ]),
        TableSchema: v.intersect([
          OptionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Manually defines the target schema for the node. A list of structures with <code>value</code> , <code>label</code> and <code>description</code> keys. Each structure defines a column.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies configuration for Snowflake nodes in Glue Studio.'),
  ),
  v.metadata({ ref: 'SnowflakeNodeData' }),
)

export type SnowflakeNodeData = v.InferOutput<typeof SnowflakeNodeDataSchema>

export const SnowflakeSourceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the Snowflake data source.')),
      ]),
      Data: v.intersect([
        SnowflakeNodeDataSchema,
        v.pipe(v.any(), v.description('Configuration for the Snowflake data source.')),
      ]),
      OutputSchemas: v.optional(
        v.intersect([
          GlueSchemasSchema,
          v.pipe(v.any(), v.description('Specifies user-defined schemas for your output data.')),
        ]),
      ),
    }),
    v.description('Specifies a Snowflake data source.'),
  ),
  v.metadata({ ref: 'SnowflakeSource' }),
)

export type SnowflakeSource = v.InferOutput<typeof SnowflakeSourceSchema>

export const SnowflakeTargetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NodeNameSchema,
        v.pipe(v.any(), v.description('The name of the Snowflake target.')),
      ]),
      Data: v.intersect([
        SnowflakeNodeDataSchema,
        v.pipe(v.any(), v.description('Specifies the data of the Snowflake target node.')),
      ]),
      Inputs: v.optional(
        v.intersect([
          OneInputSchema,
          v.pipe(v.any(), v.description('The nodes that are inputs to the data target.')),
        ]),
      ),
    }),
    v.description('Specifies a Snowflake target.'),
  ),
  v.metadata({ ref: 'SnowflakeTarget' }),
)

export type SnowflakeTarget = v.InferOutput<typeof SnowflakeTargetSchema>

export const CodeGenConfigurationNodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AthenaConnectorSource: v.intersect([
          AthenaConnectorSourceSchema,
          v.pipe(v.any(), v.description('Specifies a connector to an Amazon Athena data source.')),
        ]),
        JDBCConnectorSource: v.intersect([
          JDBCConnectorSourceSchema,
          v.pipe(v.any(), v.description('Specifies a connector to a JDBC data source.')),
        ]),
        SparkConnectorSource: v.intersect([
          SparkConnectorSourceSchema,
          v.pipe(v.any(), v.description('Specifies a connector to an Apache Spark data source.')),
        ]),
        CatalogSource: v.intersect([
          CatalogSourceSchema,
          v.pipe(v.any(), v.description('Specifies a data store in the Glue Data Catalog.')),
        ]),
        RedshiftSource: v.intersect([
          RedshiftSourceSchema,
          v.pipe(v.any(), v.description('Specifies an Amazon Redshift data store.')),
        ]),
        S3CatalogSource: v.intersect([
          S3CatalogSourceSchema,
          v.pipe(
            v.any(),
            v.description('Specifies an Amazon S3 data store in the Glue Data Catalog.'),
          ),
        ]),
        S3CsvSource: v.intersect([
          S3CsvSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a command-separated value (CSV) data store stored in Amazon S3.',
            ),
          ),
        ]),
        S3JsonSource: v.intersect([
          S3JsonSourceSchema,
          v.pipe(v.any(), v.description('Specifies a JSON data store stored in Amazon S3.')),
        ]),
        S3ParquetSource: v.intersect([
          S3ParquetSourceSchema,
          v.pipe(
            v.any(),
            v.description('Specifies an Apache Parquet data store stored in Amazon S3.'),
          ),
        ]),
        RelationalCatalogSource: v.intersect([
          RelationalCatalogSourceSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a relational catalog data store in the Glue Data Catalog.'),
          ),
        ]),
        DynamoDBCatalogSource: v.intersect([
          DynamoDBCatalogSourceSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a DynamoDBC Catalog data store in the Glue Data Catalog.'),
          ),
        ]),
        JDBCConnectorTarget: v.intersect([
          JDBCConnectorTargetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
            ),
          ),
        ]),
        SparkConnectorTarget: v.intersect([
          SparkConnectorTargetSchema,
          v.pipe(v.any(), v.description('Specifies a target that uses an Apache Spark connector.')),
        ]),
        CatalogTarget: v.intersect([
          BasicCatalogTargetSchema,
          v.pipe(v.any(), v.description('Specifies a target that uses a Glue Data Catalog table.')),
        ]),
        RedshiftTarget: v.intersect([
          RedshiftTargetSchema,
          v.pipe(v.any(), v.description('Specifies a target that uses Amazon Redshift.')),
        ]),
        S3CatalogTarget: v.intersect([
          S3CatalogTargetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.',
            ),
          ),
        ]),
        S3GlueParquetTarget: v.intersect([
          S3GlueParquetTargetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
            ),
          ),
        ]),
        S3DirectTarget: v.intersect([
          S3DirectTargetSchema,
          v.pipe(v.any(), v.description('Specifies a data target that writes to Amazon S3.')),
        ]),
        ApplyMapping: v.intersect([
          ApplyMappingSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that maps data property keys in the data source to data property keys in the data target. You can rename keys, modify the data types for keys, and choose which keys to drop from the dataset.',
            ),
          ),
        ]),
        SelectFields: v.intersect([
          SelectFieldsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that chooses the data property keys that you want to keep.',
            ),
          ),
        ]),
        DropFields: v.intersect([
          DropFieldsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that chooses the data property keys that you want to drop.',
            ),
          ),
        ]),
        RenameField: v.intersect([
          RenameFieldSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a transform that renames a single data property key.'),
          ),
        ]),
        Spigot: v.intersect([
          SpigotSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that writes samples of the data to an Amazon S3 bucket.',
            ),
          ),
        ]),
        Join: v.intersect([
          JoinSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that joins two datasets into one dataset using a comparison phrase on the specified data property keys. You can use inner, outer, left, right, left semi, and left anti joins.',
            ),
          ),
        ]),
        SplitFields: v.intersect([
          SplitFieldsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that splits data property keys into two <code>DynamicFrames</code>. The output is a collection of <code>DynamicFrames</code>: one with selected data property keys, and one with the remaining data property keys.',
            ),
          ),
        ]),
        SelectFromCollection: v.intersect([
          SelectFromCollectionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that chooses one <code>DynamicFrame</code> from a collection of <code>DynamicFrames</code>. The output is the selected <code>DynamicFrame</code> ',
            ),
          ),
        ]),
        FillMissingValues: v.intersect([
          FillMissingValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that locates records in the dataset that have missing values and adds a new field with a value determined by imputation. The input data set is used to train the machine learning model that determines what the missing value should be.',
            ),
          ),
        ]),
        Filter: v.intersect([
          FilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that splits a dataset into two, based on a filter condition.',
            ),
          ),
        ]),
        CustomCode: v.intersect([
          CustomCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that uses custom code you provide to perform the data transformation. The output is a collection of DynamicFrames.',
            ),
          ),
        ]),
        SparkSQL: v.intersect([
          SparkSQLSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform where you enter a SQL query using Spark SQL syntax to transform the data. The output is a single <code>DynamicFrame</code>.',
            ),
          ),
        ]),
        DirectKinesisSource: v.intersect([
          DirectKinesisSourceSchema,
          v.pipe(v.any(), v.description('Specifies a direct Amazon Kinesis data source.')),
        ]),
        DirectKafkaSource: v.intersect([
          DirectKafkaSourceSchema,
          v.pipe(v.any(), v.description('Specifies an Apache Kafka data store.')),
        ]),
        CatalogKinesisSource: v.intersect([
          CatalogKinesisSourceSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a Kinesis data source in the Glue Data Catalog.'),
          ),
        ]),
        CatalogKafkaSource: v.intersect([
          CatalogKafkaSourceSchema,
          v.pipe(
            v.any(),
            v.description('Specifies an Apache Kafka data store in the Data Catalog.'),
          ),
        ]),
        DropNullFields: v.intersect([
          DropNullFieldsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that removes columns from the dataset if all values in the column are \'null\'. By default, Glue Studio will recognize null objects, but some values such as empty strings, strings that are "null", -1 integers or other placeholders such as zeros, are not automatically recognized as nulls.',
            ),
          ),
        ]),
        Merge: v.intersect([
          MergeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that merges a <code>DynamicFrame</code> with a staging <code>DynamicFrame</code> based on the specified primary keys to identify records. Duplicate records (records with the same primary keys) are not de-duplicated. ',
            ),
          ),
        ]),
        Union: v.intersect([
          UnionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that combines the rows from two or more datasets into a single result.',
            ),
          ),
        ]),
        PIIDetection: v.intersect([
          PIIDetectionSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a transform that identifies, removes or masks PII data.'),
          ),
        ]),
        Aggregate: v.intersect([
          AggregateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that groups rows by chosen fields and computes the aggregated value by specified function.',
            ),
          ),
        ]),
        DropDuplicates: v.intersect([
          DropDuplicatesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a transform that removes rows of repeating data from a data set.',
            ),
          ),
        ]),
        GovernedCatalogTarget: v.intersect([
          GovernedCatalogTargetSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a data target that writes to a goverened catalog.'),
          ),
        ]),
        GovernedCatalogSource: v.intersect([
          GovernedCatalogSourceSchema,
          v.pipe(v.any(), v.description('Specifies a data source in a goverened Data Catalog.')),
        ]),
        MicrosoftSQLServerCatalogSource: v.intersect([
          MicrosoftSQLServerCatalogSourceSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a Microsoft SQL server data source in the Glue Data Catalog.'),
          ),
        ]),
        MySQLCatalogSource: v.intersect([
          MySQLCatalogSourceSchema,
          v.pipe(v.any(), v.description('Specifies a MySQL data source in the Glue Data Catalog.')),
        ]),
        OracleSQLCatalogSource: v.intersect([
          OracleSQLCatalogSourceSchema,
          v.pipe(
            v.any(),
            v.description('Specifies an Oracle data source in the Glue Data Catalog.'),
          ),
        ]),
        PostgreSQLCatalogSource: v.intersect([
          PostgreSQLCatalogSourceSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a PostgresSQL data source in the Glue Data Catalog.'),
          ),
        ]),
        MicrosoftSQLServerCatalogTarget: v.intersect([
          MicrosoftSQLServerCatalogTargetSchema,
          v.pipe(v.any(), v.description('Specifies a target that uses Microsoft SQL.')),
        ]),
        MySQLCatalogTarget: v.intersect([
          MySQLCatalogTargetSchema,
          v.pipe(v.any(), v.description('Specifies a target that uses MySQL.')),
        ]),
        OracleSQLCatalogTarget: v.intersect([
          OracleSQLCatalogTargetSchema,
          v.pipe(v.any(), v.description('Specifies a target that uses Oracle SQL.')),
        ]),
        PostgreSQLCatalogTarget: v.intersect([
          PostgreSQLCatalogTargetSchema,
          v.pipe(v.any(), v.description('Specifies a target that uses Postgres SQL.')),
        ]),
        DynamicTransform: v.intersect([
          DynamicTransformSchema,
          v.pipe(v.any(), v.description('Specifies a custom visual transform created by a user.')),
        ]),
        EvaluateDataQuality: v.intersect([
          EvaluateDataQualitySchema,
          v.pipe(v.any(), v.description('Specifies your data quality evaluation criteria.')),
        ]),
        S3CatalogHudiSource: v.intersect([
          S3CatalogHudiSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a Hudi data source that is registered in the Glue Data Catalog. The data source must be stored in Amazon S3.',
            ),
          ),
        ]),
        CatalogHudiSource: v.intersect([
          CatalogHudiSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a Hudi data source that is registered in the Glue Data Catalog.',
            ),
          ),
        ]),
        S3HudiSource: v.intersect([
          S3HudiSourceSchema,
          v.pipe(v.any(), v.description('Specifies a Hudi data source stored in Amazon S3.')),
        ]),
        S3HudiCatalogTarget: v.intersect([
          S3HudiCatalogTargetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a target that writes to a Hudi data source in the Glue Data Catalog.',
            ),
          ),
        ]),
        S3HudiDirectTarget: v.intersect([
          S3HudiDirectTargetSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a target that writes to a Hudi data source in Amazon S3.'),
          ),
        ]),
        DirectJDBCSource: DirectJDBCSourceSchema,
        S3CatalogDeltaSource: v.intersect([
          S3CatalogDeltaSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a Delta Lake data source that is registered in the Glue Data Catalog. The data source must be stored in Amazon S3.',
            ),
          ),
        ]),
        CatalogDeltaSource: v.intersect([
          CatalogDeltaSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a Delta Lake data source that is registered in the Glue Data Catalog.',
            ),
          ),
        ]),
        S3DeltaSource: v.intersect([
          S3DeltaSourceSchema,
          v.pipe(v.any(), v.description('Specifies a Delta Lake data source stored in Amazon S3.')),
        ]),
        S3DeltaCatalogTarget: v.intersect([
          S3DeltaCatalogTargetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a target that writes to a Delta Lake data source in the Glue Data Catalog.',
            ),
          ),
        ]),
        S3DeltaDirectTarget: v.intersect([
          S3DeltaDirectTargetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a target that writes to a Delta Lake data source in Amazon S3.',
            ),
          ),
        ]),
        AmazonRedshiftSource: v.intersect([
          AmazonRedshiftSourceSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a target that writes to a data source in Amazon Redshift.'),
          ),
        ]),
        AmazonRedshiftTarget: v.intersect([
          AmazonRedshiftTargetSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a target that writes to a data target in Amazon Redshift.'),
          ),
        ]),
        EvaluateDataQualityMultiFrame: v.intersect([
          EvaluateDataQualityMultiFrameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies your data quality evaluation criteria. Allows multiple input data and returns a collection of Dynamic Frames.',
            ),
          ),
        ]),
        Recipe: v.intersect([
          RecipeSchema,
          v.pipe(v.any(), v.description('Specifies a Glue DataBrew recipe node.')),
        ]),
        SnowflakeSource: v.intersect([
          SnowflakeSourceSchema,
          v.pipe(v.any(), v.description('Specifies a Snowflake data source.')),
        ]),
        SnowflakeTarget: v.intersect([
          SnowflakeTargetSchema,
          v.pipe(
            v.any(),
            v.description('Specifies a target that writes to a Snowflake data source.'),
          ),
        ]),
      }),
    ),
    v.description(
      ' <code>CodeGenConfigurationNode</code> enumerates all valid Node types. One and only one of its member variables can be populated.',
    ),
  ),
  v.metadata({ ref: 'CodeGenConfigurationNode' }),
)

export type CodeGenConfigurationNode = v.InferOutput<typeof CodeGenConfigurationNodeSchema>

export const CodeGenConfigurationNodesSchema = v.pipe(
  v.record(v.string(), CodeGenConfigurationNodeSchema),
  v.metadata({ ref: 'CodeGenConfigurationNodes' }),
)

export type CodeGenConfigurationNodes = v.InferOutput<typeof CodeGenConfigurationNodesSchema>

export const ExecutionClassSchema = v.pipe(
  v.picklist(['FLEX', 'STANDARD']),
  v.metadata({ ref: 'ExecutionClass' }),
)

export type ExecutionClass = v.InferOutput<typeof ExecutionClassSchema>

export const SourceControlProviderSchema = v.pipe(
  v.picklist(['GITHUB', 'AWS_CODE_COMMIT']),
  v.metadata({ ref: 'SourceControlProvider' }),
)

export type SourceControlProvider = v.InferOutput<typeof SourceControlProviderSchema>

export const SourceControlAuthStrategySchema = v.pipe(
  v.picklist(['PERSONAL_ACCESS_TOKEN', 'AWS_SECRETS_MANAGER']),
  v.metadata({ ref: 'SourceControlAuthStrategy' }),
)

export type SourceControlAuthStrategy = v.InferOutput<typeof SourceControlAuthStrategySchema>

export const SourceControlDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Provider: v.intersect([
          SourceControlProviderSchema,
          v.pipe(v.any(), v.description('The provider for the remote repository.')),
        ]),
        Repository: v.intersect([
          Generic512CharStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the remote repository that contains the job artifacts.'),
          ),
        ]),
        Owner: v.intersect([
          Generic512CharStringSchema,
          v.pipe(
            v.any(),
            v.description('The owner of the remote repository that contains the job artifacts.'),
          ),
        ]),
        Branch: v.intersect([
          Generic512CharStringSchema,
          v.pipe(v.any(), v.description('An optional branch in the remote repository.')),
        ]),
        Folder: v.intersect([
          Generic512CharStringSchema,
          v.pipe(v.any(), v.description('An optional folder in the remote repository.')),
        ]),
        LastCommitId: v.intersect([
          Generic512CharStringSchema,
          v.pipe(
            v.any(),
            v.description('The last commit ID for a commit in the remote repository.'),
          ),
        ]),
        AuthStrategy: v.intersect([
          SourceControlAuthStrategySchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.',
            ),
          ),
        ]),
        AuthToken: v.intersect([
          Generic512CharStringSchema,
          v.pipe(v.any(), v.description('The value of an authorization token.')),
        ]),
      }),
    ),
    v.description(
      'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
    ),
  ),
  v.metadata({ ref: 'SourceControlDetails' }),
)

export type SourceControlDetails = v.InferOutput<typeof SourceControlDetailsSchema>

export const JobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name you assign to this job definition.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A description of the job.')),
        ]),
        LogUri: v.intersect([
          UriStringSchema,
          v.pipe(v.any(), v.description('This field is reserved for future use.')),
        ]),
        Role: v.intersect([
          RoleStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name or Amazon Resource Name (ARN) of the IAM role associated with this job.',
            ),
          ),
        ]),
        CreatedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The time and date that this job definition was created.')),
        ]),
        LastModifiedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(
            v.any(),
            v.description('The last point in time when this job definition was modified.'),
          ),
        ]),
        ExecutionProperty: v.intersect([
          ExecutionPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'An <code>ExecutionProperty</code> specifying the maximum number of concurrent runs allowed for this job.',
            ),
          ),
        ]),
        Command: v.intersect([
          JobCommandSchema,
          v.pipe(v.any(), v.description('The <code>JobCommand</code> that runs this job.')),
        ]),
        DefaultArguments: v.intersect([
          GenericMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The default arguments for every run of this job, specified as name-value pairs.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
            ),
          ),
        ]),
        NonOverridableArguments: v.intersect([
          GenericMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'Arguments for this job that are not overridden when providing job arguments in a job run, specified as name-value pairs.',
            ),
          ),
        ]),
        Connections: v.intersect([
          ConnectionsListSchema,
          v.pipe(v.any(), v.description('The connections used for this job.')),
        ]),
        MaxRetries: v.intersect([
          MaxRetriesSchema,
          v.pipe(
            v.any(),
            v.description('The maximum number of times to retry this job after a JobRun fails.'),
          ),
        ]),
        AllocatedCapacity: v.intersect([
          IntegerValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) allocated to runs of this job. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p> <p/>This property is deprecated, use MaxCapacity instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        Timeout: v.intersect([
          TimeoutSchema,
          v.pipe(
            v.any(),
            v.description(
              'The job timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
            ),
          ),
        ]),
        MaxCapacity: v.intersect([
          NullableDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0 or later jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
            ),
          ),
        ]),
        WorkerType: v.intersect([
          WorkerTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
            ),
          ),
        ]),
        NumberOfWorkers: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
            ),
          ),
        ]),
        SecurityConfiguration: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the <code>SecurityConfiguration</code> structure to be used with this job.',
            ),
          ),
        ]),
        NotificationProperty: v.intersect([
          NotificationPropertySchema,
          v.pipe(
            v.any(),
            v.description('Specifies configuration properties of a job notification.'),
          ),
        ]),
        GlueVersion: v.intersect([
          GlueVersionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
            ),
          ),
        ]),
        CodeGenConfigurationNodes: v.intersect([
          CodeGenConfigurationNodesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The representation of a directed acyclic graph on which both the Glue Studio visual component and Glue Studio code generation is based.',
            ),
          ),
        ]),
        ExecutionClass: v.intersect([
          ExecutionClassSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
            ),
          ),
        ]),
        SourceControlDetails: v.intersect([
          SourceControlDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies a job definition.'),
  ),
  v.metadata({ ref: 'Job' }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const JobListSchema = v.pipe(v.array(JobSchema), v.metadata({ ref: 'JobList' }))

export type JobList = v.InferOutput<typeof JobListSchema>

export const JobNameListSchema = v.pipe(
  v.array(NameStringSchema),
  v.metadata({ ref: 'JobNameList' }),
)

export type JobNameList = v.InferOutput<typeof JobNameListSchema>

export const BatchGetJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Jobs: v.intersect([
        JobListSchema,
        v.pipe(v.any(), v.description('A list of job definitions.')),
      ]),
      JobsNotFound: v.intersect([
        JobNameListSchema,
        v.pipe(v.any(), v.description('A list of names of jobs not found.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetJobsResponse' }),
)

export type BatchGetJobsResponse = v.InferOutput<typeof BatchGetJobsResponseSchema>

export const BatchGetJobsRequestSchema = v.pipe(
  v.object({
    JobNames: v.intersect([
      JobNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of job names, which might be the names returned from the <code>ListJobs</code> operation.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchGetJobsRequest' }),
)

export type BatchGetJobsRequest = v.InferOutput<typeof BatchGetJobsRequestSchema>

export const PartitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Values: v.intersect([
          ValueStringListSchema,
          v.pipe(v.any(), v.description('The values of the partition.')),
        ]),
        DatabaseName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the catalog database in which to create the partition.'),
          ),
        ]),
        TableName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the database table in which to create the partition.'),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which the partition was created.')),
        ]),
        LastAccessTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The last time at which the partition was accessed.')),
        ]),
        StorageDescriptor: v.intersect([
          StorageDescriptorSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides information about the physical location where the partition is stored.',
            ),
          ),
        ]),
        Parameters: v.intersect([
          ParametersMapSchema,
          v.pipe(v.any(), v.description('These key-value pairs define partition parameters.')),
        ]),
        LastAnalyzedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The last time at which column statistics were computed for this partition.',
            ),
          ),
        ]),
        CatalogId: v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the Data Catalog in which the partition resides.'),
          ),
        ]),
      }),
    ),
    v.description('Represents a slice of table data.'),
  ),
  v.metadata({ ref: 'Partition' }),
)

export type Partition = v.InferOutput<typeof PartitionSchema>

export const PartitionListSchema = v.pipe(
  v.array(PartitionSchema),
  v.metadata({ ref: 'PartitionList' }),
)

export type PartitionList = v.InferOutput<typeof PartitionListSchema>

export const BatchGetPartitionValueListSchema = v.pipe(
  v.pipe(v.array(PartitionValueListSchema), v.minLength(0), v.maxLength(1000)),
  v.metadata({ ref: 'BatchGetPartitionValueList' }),
)

export type BatchGetPartitionValueList = v.InferOutput<typeof BatchGetPartitionValueListSchema>

export const BatchGetPartitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Partitions: v.intersect([
        PartitionListSchema,
        v.pipe(v.any(), v.description('A list of the requested partitions.')),
      ]),
      UnprocessedKeys: v.intersect([
        BatchGetPartitionValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the partition values in the request for which partitions were not returned.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetPartitionResponse' }),
)

export type BatchGetPartitionResponse = v.InferOutput<typeof BatchGetPartitionResponseSchema>

export const BatchGetPartitionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database where the partitions reside.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description("The name of the partitions' table.")),
    ]),
    PartitionsToGet: v.intersect([
      BatchGetPartitionValueListSchema,
      v.pipe(
        v.any(),
        v.description('A list of partition values identifying the partitions to retrieve.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchGetPartitionRequest' }),
)

export type BatchGetPartitionRequest = v.InferOutput<typeof BatchGetPartitionRequestSchema>

export const InvalidStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidStateException' }),
)

export type InvalidStateException = v.InferOutput<typeof InvalidStateExceptionSchema>

export const FederationSourceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FederationSourceException' }),
)

export type FederationSourceException = v.InferOutput<typeof FederationSourceExceptionSchema>

export const FederationSourceRetryableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FederationSourceRetryableException' }),
)

export type FederationSourceRetryableException = v.InferOutput<
  typeof FederationSourceRetryableExceptionSchema
>

export const IdStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'IdString' }),
)

export type IdString = v.InferOutput<typeof IdStringSchema>

export const TriggerTypeSchema = v.pipe(
  v.picklist(['SCHEDULED', 'CONDITIONAL', 'ON_DEMAND', 'EVENT']),
  v.metadata({ ref: 'TriggerType' }),
)

export type TriggerType = v.InferOutput<typeof TriggerTypeSchema>

export const TriggerStateSchema = v.pipe(
  v.picklist([
    'CREATING',
    'CREATED',
    'ACTIVATING',
    'ACTIVATED',
    'DEACTIVATING',
    'DEACTIVATED',
    'DELETING',
    'UPDATING',
  ]),
  v.metadata({ ref: 'TriggerState' }),
)

export type TriggerState = v.InferOutput<typeof TriggerStateSchema>

export const ActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of a job to be run.')),
        ]),
        Arguments: v.intersect([
          GenericMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The job arguments used when this trigger fires. For this job run, they replace the default arguments set in the job definition itself.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the key-value pairs that Glue consumes to set up your job, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p>',
            ),
          ),
        ]),
        Timeout: v.intersect([
          TimeoutSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>JobRun</code> timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours). This overrides the timeout value set in the parent job.',
            ),
          ),
        ]),
        SecurityConfiguration: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the <code>SecurityConfiguration</code> structure to be used with this action.',
            ),
          ),
        ]),
        NotificationProperty: v.intersect([
          NotificationPropertySchema,
          v.pipe(
            v.any(),
            v.description('Specifies configuration properties of a job run notification.'),
          ),
        ]),
        CrawlerName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the crawler to be used with this action.')),
        ]),
      }),
    ),
    v.description('Defines an action to be initiated by a trigger.'),
  ),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const ActionListSchema = v.pipe(v.array(ActionSchema), v.metadata({ ref: 'ActionList' }))

export type ActionList = v.InferOutput<typeof ActionListSchema>

export const LogicalSchema = v.pipe(v.picklist(['AND', 'ANY']), v.metadata({ ref: 'Logical' }))

export type Logical = v.InferOutput<typeof LogicalSchema>

export const LogicalOperatorSchema = v.pipe(
  v.literal('EQUALS'),
  v.metadata({ ref: 'LogicalOperator' }),
)

export type LogicalOperator = v.InferOutput<typeof LogicalOperatorSchema>

export const JobRunStateSchema = v.pipe(
  v.picklist([
    'STARTING',
    'RUNNING',
    'STOPPING',
    'STOPPED',
    'SUCCEEDED',
    'FAILED',
    'TIMEOUT',
    'ERROR',
    'WAITING',
  ]),
  v.metadata({ ref: 'JobRunState' }),
)

export type JobRunState = v.InferOutput<typeof JobRunStateSchema>

export const CrawlStateSchema = v.pipe(
  v.picklist(['RUNNING', 'CANCELLING', 'CANCELLED', 'SUCCEEDED', 'FAILED', 'ERROR']),
  v.metadata({ ref: 'CrawlState' }),
)

export type CrawlState = v.InferOutput<typeof CrawlStateSchema>

export const ConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LogicalOperator: v.intersect([
          LogicalOperatorSchema,
          v.pipe(v.any(), v.description('A logical operator.')),
        ]),
        JobName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the job whose <code>JobRuns</code> this condition applies to, and on which this trigger waits.',
            ),
          ),
        ]),
        State: v.intersect([
          JobRunStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The condition state. Currently, the only job states that a trigger can listen for are <code>SUCCEEDED</code>, <code>STOPPED</code>, <code>FAILED</code>, and <code>TIMEOUT</code>. The only crawler states that a trigger can listen for are <code>SUCCEEDED</code>, <code>FAILED</code>, and <code>CANCELLED</code>.',
            ),
          ),
        ]),
        CrawlerName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the crawler to which this condition applies.'),
          ),
        ]),
        CrawlState: v.intersect([
          CrawlStateSchema,
          v.pipe(
            v.any(),
            v.description('The state of the crawler to which this condition applies.'),
          ),
        ]),
      }),
    ),
    v.description('Defines a condition under which a trigger fires.'),
  ),
  v.metadata({ ref: 'Condition' }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const ConditionListSchema = v.pipe(
  v.array(ConditionSchema),
  v.metadata({ ref: 'ConditionList' }),
)

export type ConditionList = v.InferOutput<typeof ConditionListSchema>

export const PredicateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Logical: v.intersect([
          LogicalSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional field if only one condition is listed. If multiple conditions are listed, then this field is required.',
            ),
          ),
        ]),
        Conditions: v.intersect([
          ConditionListSchema,
          v.pipe(
            v.any(),
            v.description('A list of the conditions that determine when the trigger will fire.'),
          ),
        ]),
      }),
    ),
    v.description('Defines the predicate of the trigger, which determines when it fires.'),
  ),
  v.metadata({ ref: 'Predicate' }),
)

export type Predicate = v.InferOutput<typeof PredicateSchema>

export const BatchSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'BatchSize' }),
)

export type BatchSize = v.InferOutput<typeof BatchSizeSchema>

export const BatchWindowSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(900)),
  v.metadata({ ref: 'BatchWindow' }),
)

export type BatchWindow = v.InferOutput<typeof BatchWindowSchema>

export const EventBatchingConditionSchema = v.pipe(
  v.pipe(
    v.object({
      BatchSize: v.intersect([
        BatchSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Number of events that must be received from Amazon EventBridge before EventBridge event trigger fires.',
          ),
        ),
      ]),
      BatchWindow: v.optional(
        v.intersect([
          BatchWindowSchema,
          v.pipe(
            v.any(),
            v.description(
              'Window of time in seconds after which EventBridge event trigger fires. Window starts when first event is received.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
    ),
  ),
  v.metadata({ ref: 'EventBatchingCondition' }),
)

export type EventBatchingCondition = v.InferOutput<typeof EventBatchingConditionSchema>

export const TriggerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the trigger.')),
        ]),
        WorkflowName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the workflow associated with the trigger.')),
        ]),
        Id: v.intersect([
          IdStringSchema,
          v.pipe(v.any(), v.description('Reserved for future use.')),
        ]),
        Type: v.intersect([
          TriggerTypeSchema,
          v.pipe(v.any(), v.description('The type of trigger that this is.')),
        ]),
        State: v.intersect([
          TriggerStateSchema,
          v.pipe(v.any(), v.description('The current state of the trigger.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A description of this trigger.')),
        ]),
        Schedule: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
            ),
          ),
        ]),
        Actions: v.intersect([
          ActionListSchema,
          v.pipe(v.any(), v.description('The actions initiated by this trigger.')),
        ]),
        Predicate: v.intersect([
          PredicateSchema,
          v.pipe(
            v.any(),
            v.description('The predicate of this trigger, which defines when it will fire.'),
          ),
        ]),
        EventBatchingCondition: v.intersect([
          EventBatchingConditionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a specific trigger.'),
  ),
  v.metadata({ ref: 'Trigger' }),
)

export type Trigger = v.InferOutput<typeof TriggerSchema>

export const TriggerListSchema = v.pipe(v.array(TriggerSchema), v.metadata({ ref: 'TriggerList' }))

export type TriggerList = v.InferOutput<typeof TriggerListSchema>

export const TriggerNameListSchema = v.pipe(
  v.array(NameStringSchema),
  v.metadata({ ref: 'TriggerNameList' }),
)

export type TriggerNameList = v.InferOutput<typeof TriggerNameListSchema>

export const BatchGetTriggersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Triggers: v.intersect([
        TriggerListSchema,
        v.pipe(v.any(), v.description('A list of trigger definitions.')),
      ]),
      TriggersNotFound: v.intersect([
        TriggerNameListSchema,
        v.pipe(v.any(), v.description('A list of names of triggers not found.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetTriggersResponse' }),
)

export type BatchGetTriggersResponse = v.InferOutput<typeof BatchGetTriggersResponseSchema>

export const BatchGetTriggersRequestSchema = v.pipe(
  v.object({
    TriggerNames: v.intersect([
      TriggerNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of trigger names, which may be the names returned from the <code>ListTriggers</code> operation.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchGetTriggersRequest' }),
)

export type BatchGetTriggersRequest = v.InferOutput<typeof BatchGetTriggersRequestSchema>

export const WorkflowRunPropertiesSchema = v.pipe(
  v.record(v.string(), GenericStringSchema),
  v.metadata({ ref: 'WorkflowRunProperties' }),
)

export type WorkflowRunProperties = v.InferOutput<typeof WorkflowRunPropertiesSchema>

export const WorkflowRunStatusSchema = v.pipe(
  v.picklist(['RUNNING', 'COMPLETED', 'STOPPING', 'STOPPED', 'ERROR']),
  v.metadata({ ref: 'WorkflowRunStatus' }),
)

export type WorkflowRunStatus = v.InferOutput<typeof WorkflowRunStatusSchema>

export const WorkflowRunStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TotalActions: v.intersect([
          IntegerValueSchema,
          v.pipe(v.any(), v.description('Total number of Actions in the workflow run.')),
        ]),
        TimeoutActions: v.intersect([
          IntegerValueSchema,
          v.pipe(v.any(), v.description('Total number of Actions that timed out.')),
        ]),
        FailedActions: v.intersect([
          IntegerValueSchema,
          v.pipe(v.any(), v.description('Total number of Actions that have failed.')),
        ]),
        StoppedActions: v.intersect([
          IntegerValueSchema,
          v.pipe(v.any(), v.description('Total number of Actions that have stopped.')),
        ]),
        SucceededActions: v.intersect([
          IntegerValueSchema,
          v.pipe(v.any(), v.description('Total number of Actions that have succeeded.')),
        ]),
        RunningActions: v.intersect([
          IntegerValueSchema,
          v.pipe(v.any(), v.description('Total number Actions in running state.')),
        ]),
        ErroredActions: v.intersect([
          IntegerValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the count of job runs in the ERROR state in the workflow run.',
            ),
          ),
        ]),
        WaitingActions: v.intersect([
          IntegerValueSchema,
          v.pipe(
            v.any(),
            v.description('Indicates the count of job runs in WAITING state in the workflow run.'),
          ),
        ]),
      }),
    ),
    v.description('Workflow run statistics provides statistics about the workflow run.'),
  ),
  v.metadata({ ref: 'WorkflowRunStatistics' }),
)

export type WorkflowRunStatistics = v.InferOutput<typeof WorkflowRunStatisticsSchema>

export const NodeTypeSchema = v.pipe(
  v.picklist(['CRAWLER', 'JOB', 'TRIGGER']),
  v.metadata({ ref: 'NodeType' }),
)

export type NodeType = v.InferOutput<typeof NodeTypeSchema>

export const TriggerNodeDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Trigger: v.intersect([
          TriggerSchema,
          v.pipe(
            v.any(),
            v.description('The information of the trigger represented by the trigger node.'),
          ),
        ]),
      }),
    ),
    v.description('The details of a Trigger node present in the workflow.'),
  ),
  v.metadata({ ref: 'TriggerNodeDetails' }),
)

export type TriggerNodeDetails = v.InferOutput<typeof TriggerNodeDetailsSchema>

export const AttemptCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'AttemptCount' }),
)

export type AttemptCount = v.InferOutput<typeof AttemptCountSchema>

export const PredecessorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the job definition used by the predecessor job run.'),
          ),
        ]),
        RunId: v.intersect([
          IdStringSchema,
          v.pipe(v.any(), v.description('The job-run ID of the predecessor job run.')),
        ]),
      }),
    ),
    v.description(
      'A job run that was used in the predicate of a conditional trigger that triggered this job run.',
    ),
  ),
  v.metadata({ ref: 'Predecessor' }),
)

export type Predecessor = v.InferOutput<typeof PredecessorSchema>

export const PredecessorListSchema = v.pipe(
  v.array(PredecessorSchema),
  v.metadata({ ref: 'PredecessorList' }),
)

export type PredecessorList = v.InferOutput<typeof PredecessorListSchema>

export const ExecutionTimeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ExecutionTime' }),
)

export type ExecutionTime = v.InferOutput<typeof ExecutionTimeSchema>

export const JobRunSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          IdStringSchema,
          v.pipe(v.any(), v.description('The ID of this job run.')),
        ]),
        Attempt: v.intersect([
          AttemptCountSchema,
          v.pipe(v.any(), v.description('The number of the attempt to run this job.')),
        ]),
        PreviousRunId: v.intersect([
          IdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the previous run of this job. For example, the <code>JobRunId</code> specified in the <code>StartJobRun</code> action.',
            ),
          ),
        ]),
        TriggerName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the trigger that started this job run.')),
        ]),
        JobName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the job definition being used in this run.')),
        ]),
        StartedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The date and time at which this job run was started.')),
        ]),
        LastModifiedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The last time that this job run was modified.')),
        ]),
        CompletedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The date and time that this job run completed.')),
        ]),
        JobRunState: v.intersect([
          JobRunStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current state of the job run. For more information about the statuses of jobs that have terminated abnormally, see <a href="https://docs.aws.amazon.com/glue/latest/dg/job-run-statuses.html">Glue Job Run Statuses</a>.',
            ),
          ),
        ]),
        Arguments: v.intersect([
          GenericMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The job arguments associated with this run. For this job run, they replace the default arguments set in the job definition itself.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          ErrorStringSchema,
          v.pipe(v.any(), v.description('An error message associated with this job run.')),
        ]),
        PredecessorRuns: v.intersect([
          PredecessorListSchema,
          v.pipe(v.any(), v.description('A list of predecessors to this job run.')),
        ]),
        AllocatedCapacity: v.intersect([
          IntegerValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) allocated to this JobRun. From 2 to 100 DPUs can be allocated; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        ExecutionTime: v.intersect([
          ExecutionTimeSchema,
          v.pipe(
            v.any(),
            v.description('The amount of time (in seconds) that the job run consumed resources.'),
          ),
        ]),
        Timeout: v.intersect([
          TimeoutSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The <code>JobRun</code> timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. This value overrides the timeout value set in the parent job.</p> <p>Streaming jobs do not have a timeout. The default for non-streaming jobs is 2,880 minutes (48 hours).</p>',
            ),
          ),
        ]),
        MaxCapacity: v.intersect([
          NullableDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
            ),
          ),
        ]),
        WorkerType: v.intersect([
          WorkerTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
            ),
          ),
        ]),
        NumberOfWorkers: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
            ),
          ),
        ]),
        SecurityConfiguration: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the <code>SecurityConfiguration</code> structure to be used with this job run.',
            ),
          ),
        ]),
        LogGroupName: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the log group for secure logging that can be server-side encrypted in Amazon CloudWatch using KMS. This name can be <code>/aws-glue/jobs/</code>, in which case the default encryption is <code>NONE</code>. If you add a role name and <code>SecurityConfiguration</code> name (in other words, <code>/aws-glue/jobs-yourRoleName-yourSecurityConfigurationName/</code>), then that security configuration is used to encrypt the log group.',
            ),
          ),
        ]),
        NotificationProperty: v.intersect([
          NotificationPropertySchema,
          v.pipe(
            v.any(),
            v.description('Specifies configuration properties of a job run notification.'),
          ),
        ]),
        GlueVersion: v.intersect([
          GlueVersionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
            ),
          ),
        ]),
        DPUSeconds: v.intersect([
          NullableDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'This field populates only for Auto Scaling job runs, and represents the total time each executor ran during the lifecycle of a job run in seconds, multiplied by a DPU factor (1 for <code>G.1X</code>, 2 for <code>G.2X</code>, or 0.25 for <code>G.025X</code> workers). This value may be different than the <code>executionEngineRuntime</code> * <code>MaxCapacity</code> as in the case of Auto Scaling jobs, as the number of executors running at a given time may be less than the <code>MaxCapacity</code>. Therefore, it is possible that the value of <code>DPUSeconds</code> is less than <code>executionEngineRuntime</code> * <code>MaxCapacity</code>.',
            ),
          ),
        ]),
        ExecutionClass: v.intersect([
          ExecutionClassSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about a job run.'),
  ),
  v.metadata({ ref: 'JobRun' }),
)

export type JobRun = v.InferOutput<typeof JobRunSchema>

export const JobRunListSchema = v.pipe(v.array(JobRunSchema), v.metadata({ ref: 'JobRunList' }))

export type JobRunList = v.InferOutput<typeof JobRunListSchema>

export const JobNodeDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobRuns: v.intersect([
          JobRunListSchema,
          v.pipe(
            v.any(),
            v.description('The information for the job runs represented by the job node.'),
          ),
        ]),
      }),
    ),
    v.description('The details of a Job node present in the workflow.'),
  ),
  v.metadata({ ref: 'JobNodeDetails' }),
)

export type JobNodeDetails = v.InferOutput<typeof JobNodeDetailsSchema>

export const CrawlSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        State: v.intersect([
          CrawlStateSchema,
          v.pipe(v.any(), v.description('The state of the crawler.')),
        ]),
        StartedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The date and time on which the crawl started.')),
        ]),
        CompletedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The date and time on which the crawl completed.')),
        ]),
        ErrorMessage: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('The error message associated with the crawl.')),
        ]),
        LogGroup: v.intersect([
          LogGroupSchema,
          v.pipe(v.any(), v.description('The log group associated with the crawl.')),
        ]),
        LogStream: v.intersect([
          LogStreamSchema,
          v.pipe(v.any(), v.description('The log stream associated with the crawl.')),
        ]),
      }),
    ),
    v.description('The details of a crawl in the workflow.'),
  ),
  v.metadata({ ref: 'Crawl' }),
)

export type Crawl = v.InferOutput<typeof CrawlSchema>

export const CrawlListSchema = v.pipe(v.array(CrawlSchema), v.metadata({ ref: 'CrawlList' }))

export type CrawlList = v.InferOutput<typeof CrawlListSchema>

export const CrawlerNodeDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Crawls: v.intersect([
          CrawlListSchema,
          v.pipe(v.any(), v.description('A list of crawls represented by the crawl node.')),
        ]),
      }),
    ),
    v.description('The details of a Crawler node present in the workflow.'),
  ),
  v.metadata({ ref: 'CrawlerNodeDetails' }),
)

export type CrawlerNodeDetails = v.InferOutput<typeof CrawlerNodeDetailsSchema>

export const NodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          NodeTypeSchema,
          v.pipe(v.any(), v.description('The type of Glue component represented by the node.')),
        ]),
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the Glue component represented by the node.')),
        ]),
        UniqueId: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The unique Id assigned to the node within the workflow.')),
        ]),
        TriggerDetails: v.intersect([
          TriggerNodeDetailsSchema,
          v.pipe(
            v.any(),
            v.description('Details of the Trigger when the node represents a Trigger.'),
          ),
        ]),
        JobDetails: v.intersect([
          JobNodeDetailsSchema,
          v.pipe(v.any(), v.description('Details of the Job when the node represents a Job.')),
        ]),
        CrawlerDetails: v.intersect([
          CrawlerNodeDetailsSchema,
          v.pipe(
            v.any(),
            v.description('Details of the crawler when the node represents a crawler.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A node represents an Glue component (trigger, crawler, or job) on a workflow graph.',
    ),
  ),
  v.metadata({ ref: 'Node' }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const NodeListSchema = v.pipe(v.array(NodeSchema), v.metadata({ ref: 'NodeList' }))

export type NodeList = v.InferOutput<typeof NodeListSchema>

export const EdgeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SourceId: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The unique of the node within the workflow where the edge starts.'),
          ),
        ]),
        DestinationId: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The unique of the node within the workflow where the edge ends.'),
          ),
        ]),
      }),
    ),
    v.description(
      'An edge represents a directed connection between two Glue components that are part of the workflow the edge belongs to.',
    ),
  ),
  v.metadata({ ref: 'Edge' }),
)

export type Edge = v.InferOutput<typeof EdgeSchema>

export const EdgeListSchema = v.pipe(v.array(EdgeSchema), v.metadata({ ref: 'EdgeList' }))

export type EdgeList = v.InferOutput<typeof EdgeListSchema>

export const WorkflowGraphSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Nodes: v.intersect([
          NodeListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of the the Glue components belong to the workflow represented as nodes.',
            ),
          ),
        ]),
        Edges: v.intersect([
          EdgeListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of all the directed connections between the nodes belonging to the workflow.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A workflow graph represents the complete workflow containing all the Glue components present in the workflow and all the directed connections between them.',
    ),
  ),
  v.metadata({ ref: 'WorkflowGraph' }),
)

export type WorkflowGraph = v.InferOutput<typeof WorkflowGraphSchema>

export const StartingEventBatchConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BatchSize: v.intersect([
          NullableIntegerSchema,
          v.pipe(v.any(), v.description('Number of events in the batch.')),
        ]),
        BatchWindow: v.intersect([
          NullableIntegerSchema,
          v.pipe(v.any(), v.description('Duration of the batch window in seconds.')),
        ]),
      }),
    ),
    v.description(
      'The batch condition that started the workflow run. Either the number of events in the batch size arrived, in which case the BatchSize member is non-zero, or the batch window expired, in which case the BatchWindow member is non-zero.',
    ),
  ),
  v.metadata({ ref: 'StartingEventBatchCondition' }),
)

export type StartingEventBatchCondition = v.InferOutput<typeof StartingEventBatchConditionSchema>

export const WorkflowRunSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('Name of the workflow that was run.')),
        ]),
        WorkflowRunId: v.intersect([
          IdStringSchema,
          v.pipe(v.any(), v.description('The ID of this workflow run.')),
        ]),
        PreviousRunId: v.intersect([
          IdStringSchema,
          v.pipe(v.any(), v.description('The ID of the previous workflow run.')),
        ]),
        WorkflowRunProperties: v.intersect([
          WorkflowRunPropertiesSchema,
          v.pipe(
            v.any(),
            v.description('The workflow run properties which were set during the run.'),
          ),
        ]),
        StartedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The date and time when the workflow run was started.')),
        ]),
        CompletedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The date and time when the workflow run completed.')),
        ]),
        Status: v.intersect([
          WorkflowRunStatusSchema,
          v.pipe(v.any(), v.description('The status of the workflow run.')),
        ]),
        ErrorMessage: v.intersect([
          ErrorStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'This error message describes any error that may have occurred in starting the workflow run. Currently the only error message is "Concurrent runs exceeded for workflow: <code>foo</code>."',
            ),
          ),
        ]),
        Statistics: v.intersect([
          WorkflowRunStatisticsSchema,
          v.pipe(v.any(), v.description('The statistics of the run.')),
        ]),
        Graph: v.intersect([
          WorkflowGraphSchema,
          v.pipe(
            v.any(),
            v.description(
              'The graph representing all the Glue components that belong to the workflow as nodes and directed connections between them as edges.',
            ),
          ),
        ]),
        StartingEventBatchCondition: v.intersect([
          StartingEventBatchConditionSchema,
          v.pipe(v.any(), v.description('The batch condition that started the workflow run.')),
        ]),
      }),
    ),
    v.description(
      'A workflow run is an execution of a workflow providing all the runtime information.',
    ),
  ),
  v.metadata({ ref: 'WorkflowRun' }),
)

export type WorkflowRun = v.InferOutput<typeof WorkflowRunSchema>

export const BlueprintDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BlueprintName: v.intersect([
          OrchestrationNameStringSchema,
          v.pipe(v.any(), v.description('The name of the blueprint.')),
        ]),
        RunId: v.intersect([
          IdStringSchema,
          v.pipe(v.any(), v.description('The run ID for this blueprint.')),
        ]),
      }),
    ),
    v.description('The details of a blueprint.'),
  ),
  v.metadata({ ref: 'BlueprintDetails' }),
)

export type BlueprintDetails = v.InferOutput<typeof BlueprintDetailsSchema>

export const WorkflowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the workflow.')),
        ]),
        Description: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('A description of the workflow.')),
        ]),
        DefaultRunProperties: v.intersect([
          WorkflowRunPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A collection of properties to be used as part of each execution of the workflow. The run properties are made available to each job in the workflow. A job can modify the properties for the next jobs in the flow.',
            ),
          ),
        ]),
        CreatedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The date and time when the workflow was created.')),
        ]),
        LastModifiedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The date and time when the workflow was last modified.')),
        ]),
        LastRun: v.intersect([
          WorkflowRunSchema,
          v.pipe(
            v.any(),
            v.description('The information about the last execution of the workflow.'),
          ),
        ]),
        Graph: v.intersect([
          WorkflowGraphSchema,
          v.pipe(
            v.any(),
            v.description(
              'The graph representing all the Glue components that belong to the workflow as nodes and directed connections between them as edges.',
            ),
          ),
        ]),
        MaxConcurrentRuns: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.',
            ),
          ),
        ]),
        BlueprintDetails: v.intersect([
          BlueprintDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'This structure indicates the details of the blueprint that this particular workflow is created from.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A workflow is a collection of multiple dependent Glue jobs and crawlers that are run to complete a complex ETL task. A workflow manages the execution and monitoring of all its jobs and crawlers.',
    ),
  ),
  v.metadata({ ref: 'Workflow' }),
)

export type Workflow = v.InferOutput<typeof WorkflowSchema>

export const WorkflowsSchema = v.pipe(
  v.pipe(v.array(WorkflowSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'Workflows' }),
)

export type Workflows = v.InferOutput<typeof WorkflowsSchema>

export const WorkflowNamesSchema = v.pipe(
  v.pipe(v.array(NameStringSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'WorkflowNames' }),
)

export type WorkflowNames = v.InferOutput<typeof WorkflowNamesSchema>

export const BatchGetWorkflowsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Workflows: v.intersect([
        WorkflowsSchema,
        v.pipe(v.any(), v.description('A list of workflow resource metadata.')),
      ]),
      MissingWorkflows: v.intersect([
        WorkflowNamesSchema,
        v.pipe(v.any(), v.description('A list of names of workflows not found.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetWorkflowsResponse' }),
)

export type BatchGetWorkflowsResponse = v.InferOutput<typeof BatchGetWorkflowsResponseSchema>

export const BatchGetWorkflowsRequestSchema = v.pipe(
  v.object({
    Names: v.intersect([
      WorkflowNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of workflow names, which may be the names returned from the <code>ListWorkflows</code> operation.',
        ),
      ),
    ]),
    IncludeGraph: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to include a graph when returning the workflow resource metadata.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchGetWorkflowsRequest' }),
)

export type BatchGetWorkflowsRequest = v.InferOutput<typeof BatchGetWorkflowsRequestSchema>

export const BatchStopJobRunSuccessfulSubmissionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the job definition used in the job run that was stopped.'),
          ),
        ]),
        JobRunId: v.intersect([
          IdStringSchema,
          v.pipe(
            v.any(),
            v.description('The <code>JobRunId</code> of the job run that was stopped.'),
          ),
        ]),
      }),
    ),
    v.description('Records a successful request to stop a specified <code>JobRun</code>.'),
  ),
  v.metadata({ ref: 'BatchStopJobRunSuccessfulSubmission' }),
)

export type BatchStopJobRunSuccessfulSubmission = v.InferOutput<
  typeof BatchStopJobRunSuccessfulSubmissionSchema
>

export const BatchStopJobRunSuccessfulSubmissionListSchema = v.pipe(
  v.array(BatchStopJobRunSuccessfulSubmissionSchema),
  v.metadata({ ref: 'BatchStopJobRunSuccessfulSubmissionList' }),
)

export type BatchStopJobRunSuccessfulSubmissionList = v.InferOutput<
  typeof BatchStopJobRunSuccessfulSubmissionListSchema
>

export const BatchStopJobRunErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the job definition that is used in the job run in question.',
            ),
          ),
        ]),
        JobRunId: v.intersect([
          IdStringSchema,
          v.pipe(v.any(), v.description('The <code>JobRunId</code> of the job run in question.')),
        ]),
        ErrorDetail: v.intersect([
          ErrorDetailSchema,
          v.pipe(v.any(), v.description('Specifies details about the error that was encountered.')),
        ]),
      }),
    ),
    v.description('Records an error that occurred when attempting to stop a specified job run.'),
  ),
  v.metadata({ ref: 'BatchStopJobRunError' }),
)

export type BatchStopJobRunError = v.InferOutput<typeof BatchStopJobRunErrorSchema>

export const BatchStopJobRunErrorListSchema = v.pipe(
  v.array(BatchStopJobRunErrorSchema),
  v.metadata({ ref: 'BatchStopJobRunErrorList' }),
)

export type BatchStopJobRunErrorList = v.InferOutput<typeof BatchStopJobRunErrorListSchema>

export const BatchStopJobRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      SuccessfulSubmissions: v.intersect([
        BatchStopJobRunSuccessfulSubmissionListSchema,
        v.pipe(
          v.any(),
          v.description('A list of the JobRuns that were successfully submitted for stopping.'),
        ),
      ]),
      Errors: v.intersect([
        BatchStopJobRunErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the errors that were encountered in trying to stop <code>JobRuns</code>, including the <code>JobRunId</code> for which each error was encountered and details about the error.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchStopJobRunResponse' }),
)

export type BatchStopJobRunResponse = v.InferOutput<typeof BatchStopJobRunResponseSchema>

export const BatchStopJobRunJobRunIdListSchema = v.pipe(
  v.pipe(v.array(IdStringSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'BatchStopJobRunJobRunIdList' }),
)

export type BatchStopJobRunJobRunIdList = v.InferOutput<typeof BatchStopJobRunJobRunIdListSchema>

export const BatchStopJobRunRequestSchema = v.pipe(
  v.object({
    JobName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the job definition for which to stop job runs.')),
    ]),
    JobRunIds: v.intersect([
      BatchStopJobRunJobRunIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the <code>JobRunIds</code> that should be stopped for that job definition.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchStopJobRunRequest' }),
)

export type BatchStopJobRunRequest = v.InferOutput<typeof BatchStopJobRunRequestSchema>

export const BoundedPartitionValueListSchema = v.pipe(
  v.pipe(v.array(ValueStringSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'BoundedPartitionValueList' }),
)

export type BoundedPartitionValueList = v.InferOutput<typeof BoundedPartitionValueListSchema>

export const BatchUpdatePartitionFailureEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PartitionValueList: v.intersect([
          BoundedPartitionValueListSchema,
          v.pipe(v.any(), v.description('A list of values defining the partitions.')),
        ]),
        ErrorDetail: v.intersect([
          ErrorDetailSchema,
          v.pipe(v.any(), v.description('The details about the batch update partition error.')),
        ]),
      }),
    ),
    v.description('Contains information about a batch update partition error.'),
  ),
  v.metadata({ ref: 'BatchUpdatePartitionFailureEntry' }),
)

export type BatchUpdatePartitionFailureEntry = v.InferOutput<
  typeof BatchUpdatePartitionFailureEntrySchema
>

export const BatchUpdatePartitionFailureListSchema = v.pipe(
  v.array(BatchUpdatePartitionFailureEntrySchema),
  v.metadata({ ref: 'BatchUpdatePartitionFailureList' }),
)

export type BatchUpdatePartitionFailureList = v.InferOutput<
  typeof BatchUpdatePartitionFailureListSchema
>

export const BatchUpdatePartitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Errors: v.intersect([
        BatchUpdatePartitionFailureListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The errors encountered when trying to update the requested partitions. A list of <code>BatchUpdatePartitionFailureEntry</code> objects.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchUpdatePartitionResponse' }),
)

export type BatchUpdatePartitionResponse = v.InferOutput<typeof BatchUpdatePartitionResponseSchema>

export const BatchUpdatePartitionRequestEntrySchema = v.pipe(
  v.pipe(
    v.object({
      PartitionValueList: v.intersect([
        BoundedPartitionValueListSchema,
        v.pipe(v.any(), v.description('A list of values defining the partitions.')),
      ]),
      PartitionInput: v.intersect([
        PartitionInputSchema,
        v.pipe(v.any(), v.description('The structure used to update a partition.')),
      ]),
    }),
    v.description('A structure that contains the values and structure used to update a partition.'),
  ),
  v.metadata({ ref: 'BatchUpdatePartitionRequestEntry' }),
)

export type BatchUpdatePartitionRequestEntry = v.InferOutput<
  typeof BatchUpdatePartitionRequestEntrySchema
>

export const BatchUpdatePartitionRequestEntryListSchema = v.pipe(
  v.pipe(v.array(BatchUpdatePartitionRequestEntrySchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'BatchUpdatePartitionRequestEntryList' }),
)

export type BatchUpdatePartitionRequestEntryList = v.InferOutput<
  typeof BatchUpdatePartitionRequestEntryListSchema
>

export const BatchUpdatePartitionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the catalog in which the partition is to be updated. Currently, this should be the Amazon Web Services account ID.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the metadata database in which the partition is to be updated.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the metadata table in which the partition is to be updated.'),
      ),
    ]),
    Entries: v.intersect([
      BatchUpdatePartitionRequestEntryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of up to 100 <code>BatchUpdatePartitionRequestEntry</code> objects to update.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchUpdatePartitionRequest' }),
)

export type BatchUpdatePartitionRequest = v.InferOutput<typeof BatchUpdatePartitionRequestSchema>

export const CancelDataQualityRuleRecommendationRunResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CancelDataQualityRuleRecommendationRunResponse' }),
)

export type CancelDataQualityRuleRecommendationRunResponse = v.InferOutput<
  typeof CancelDataQualityRuleRecommendationRunResponseSchema
>

export const CancelDataQualityRuleRecommendationRunRequestSchema = v.pipe(
  v.object({
    RunId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('The unique run identifier associated with this run.')),
    ]),
  }),
  v.metadata({ ref: 'CancelDataQualityRuleRecommendationRunRequest' }),
)

export type CancelDataQualityRuleRecommendationRunRequest = v.InferOutput<
  typeof CancelDataQualityRuleRecommendationRunRequestSchema
>

export const CancelDataQualityRulesetEvaluationRunResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CancelDataQualityRulesetEvaluationRunResponse' }),
)

export type CancelDataQualityRulesetEvaluationRunResponse = v.InferOutput<
  typeof CancelDataQualityRulesetEvaluationRunResponseSchema
>

export const CancelDataQualityRulesetEvaluationRunRequestSchema = v.pipe(
  v.object({
    RunId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('The unique run identifier associated with this run.')),
    ]),
  }),
  v.metadata({ ref: 'CancelDataQualityRulesetEvaluationRunRequest' }),
)

export type CancelDataQualityRulesetEvaluationRunRequest = v.InferOutput<
  typeof CancelDataQualityRulesetEvaluationRunRequestSchema
>

export const TaskStatusTypeSchema = v.pipe(
  v.picklist(['STARTING', 'RUNNING', 'STOPPING', 'STOPPED', 'SUCCEEDED', 'FAILED', 'TIMEOUT']),
  v.metadata({ ref: 'TaskStatusType' }),
)

export type TaskStatusType = v.InferOutput<typeof TaskStatusTypeSchema>

export const CancelMLTaskRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransformId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the machine learning transform.')),
      ]),
      TaskRunId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the task run.')),
      ]),
      Status: v.intersect([
        TaskStatusTypeSchema,
        v.pipe(v.any(), v.description('The status for this run.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CancelMLTaskRunResponse' }),
)

export type CancelMLTaskRunResponse = v.InferOutput<typeof CancelMLTaskRunResponseSchema>

export const CancelMLTaskRunRequestSchema = v.pipe(
  v.object({
    TransformId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the machine learning transform.')),
    ]),
    TaskRunId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('A unique identifier for the task run.')),
    ]),
  }),
  v.metadata({ ref: 'CancelMLTaskRunRequest' }),
)

export type CancelMLTaskRunRequest = v.InferOutput<typeof CancelMLTaskRunRequestSchema>

export const CancelStatementResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CancelStatementResponse' }),
)

export type CancelStatementResponse = v.InferOutput<typeof CancelStatementResponseSchema>

export const CancelStatementRequestSchema = v.pipe(
  v.object({
    SessionId: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The Session ID of the statement to be cancelled.')),
    ]),
    Id: v.intersect([
      IntegerValueSchema,
      v.pipe(v.any(), v.description('The ID of the statement to be cancelled.')),
    ]),
    RequestOrigin: v.optional(
      v.intersect([
        OrchestrationNameStringSchema,
        v.pipe(v.any(), v.description('The origin of the request to cancel the statement.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CancelStatementRequest' }),
)

export type CancelStatementRequest = v.InferOutput<typeof CancelStatementRequestSchema>

export const IllegalSessionStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IllegalSessionStateException' }),
)

export type IllegalSessionStateException = v.InferOutput<typeof IllegalSessionStateExceptionSchema>

export const IsVersionValidSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsVersionValid' }))

export type IsVersionValid = v.InferOutput<typeof IsVersionValidSchema>

export const SchemaValidationErrorSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
  v.metadata({ ref: 'SchemaValidationError' }),
)

export type SchemaValidationError = v.InferOutput<typeof SchemaValidationErrorSchema>

export const CheckSchemaVersionValidityResponseSchema = v.pipe(
  v.partial(
    v.object({
      Valid: v.intersect([
        IsVersionValidSchema,
        v.pipe(v.any(), v.description('Return true, if the schema is valid and false otherwise.')),
      ]),
      Error: v.intersect([
        SchemaValidationErrorSchema,
        v.pipe(v.any(), v.description('A validation failure error message.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CheckSchemaVersionValidityResponse' }),
)

export type CheckSchemaVersionValidityResponse = v.InferOutput<
  typeof CheckSchemaVersionValidityResponseSchema
>

export const DataFormatSchema = v.pipe(
  v.picklist(['AVRO', 'JSON', 'PROTOBUF']),
  v.metadata({ ref: 'DataFormat' }),
)

export type DataFormat = v.InferOutput<typeof DataFormatSchema>

export const SchemaDefinitionStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(170000)),
  v.metadata({ ref: 'SchemaDefinitionString' }),
)

export type SchemaDefinitionString = v.InferOutput<typeof SchemaDefinitionStringSchema>

export const CheckSchemaVersionValidityInputSchema = v.pipe(
  v.object({
    DataFormat: v.intersect([
      DataFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
        ),
      ),
    ]),
    SchemaDefinition: v.intersect([
      SchemaDefinitionStringSchema,
      v.pipe(v.any(), v.description('The definition of the schema that has to be validated.')),
    ]),
  }),
  v.metadata({ ref: 'CheckSchemaVersionValidityInput' }),
)

export type CheckSchemaVersionValidityInput = v.InferOutput<
  typeof CheckSchemaVersionValidityInputSchema
>

export const CreateBlueprintResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('Returns the name of the blueprint that was registered.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBlueprintResponse' }),
)

export type CreateBlueprintResponse = v.InferOutput<typeof CreateBlueprintResponseSchema>

export const OrchestrationS3LocationSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^s3:\/\/([^\/]+)\/([^\/]+\/)*([^\/]+)$/),
    v.minCodePoints(1),
    v.maxCodePoints(8192),
  ),
  v.metadata({ ref: 'OrchestrationS3Location' }),
)

export type OrchestrationS3Location = v.InferOutput<typeof OrchestrationS3LocationSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagsMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagsMap' }),
)

export type TagsMap = v.InferOutput<typeof TagsMapSchema>

export const CreateBlueprintRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      OrchestrationNameStringSchema,
      v.pipe(v.any(), v.description('The name of the blueprint.')),
    ]),
    Description: v.optional(
      v.intersect([
        Generic512CharStringSchema,
        v.pipe(v.any(), v.description('A description of the blueprint.')),
      ]),
    ),
    BlueprintLocation: v.intersect([
      OrchestrationS3LocationSchema,
      v.pipe(
        v.any(),
        v.description('Specifies a path in Amazon S3 where the blueprint is published.'),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('The tags to be applied to this blueprint.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateBlueprintRequest' }),
)

export type CreateBlueprintRequest = v.InferOutput<typeof CreateBlueprintRequestSchema>

export const CreateClassifierResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateClassifierResponse' }),
)

export type CreateClassifierResponse = v.InferOutput<typeof CreateClassifierResponseSchema>

export const ClassificationSchema = v.pipe(v.string(), v.metadata({ ref: 'Classification' }))

export type Classification = v.InferOutput<typeof ClassificationSchema>

export const GrokPatternSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'GrokPattern' }),
)

export type GrokPattern = v.InferOutput<typeof GrokPatternSchema>

export const CustomPatternsSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16000)),
  v.metadata({ ref: 'CustomPatterns' }),
)

export type CustomPatterns = v.InferOutput<typeof CustomPatternsSchema>

export const CreateGrokClassifierRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Classification: v.intersect([
        ClassificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier of the data format that the classifier matches, such as Twitter, JSON, Omniture logs, Amazon CloudWatch Logs, and so on.',
          ),
        ),
      ]),
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the new classifier.')),
      ]),
      GrokPattern: v.intersect([
        GrokPatternSchema,
        v.pipe(v.any(), v.description('The grok pattern used by this classifier.')),
      ]),
      CustomPatterns: v.optional(
        v.intersect([
          CustomPatternsSchema,
          v.pipe(v.any(), v.description('Optional custom grok patterns used by this classifier.')),
        ]),
      ),
    }),
    v.description(
      'Specifies a <code>grok</code> classifier for <code>CreateClassifier</code> to create.',
    ),
  ),
  v.metadata({ ref: 'CreateGrokClassifierRequest' }),
)

export type CreateGrokClassifierRequest = v.InferOutput<typeof CreateGrokClassifierRequestSchema>

export const RowTagSchema = v.pipe(v.string(), v.metadata({ ref: 'RowTag' }))

export type RowTag = v.InferOutput<typeof RowTagSchema>

export const CreateXMLClassifierRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Classification: v.intersect([
        ClassificationSchema,
        v.pipe(
          v.any(),
          v.description('An identifier of the data format that the classifier matches.'),
        ),
      ]),
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the classifier.')),
      ]),
      RowTag: v.optional(
        v.intersect([
          RowTagSchema,
          v.pipe(
            v.any(),
            v.description(
              'The XML tag designating the element that contains each record in an XML document being parsed. This can\'t identify a self-closing element (closed by <code>/&gt;</code>). An empty row element that contains only attributes can be parsed as long as it ends with a closing tag (for example, <code>&lt;row item_a="A" item_b="B"&gt;&lt;/row&gt;</code> is okay, but <code>&lt;row item_a="A" item_b="B" /&gt;</code> is not).',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies an XML classifier for <code>CreateClassifier</code> to create.'),
  ),
  v.metadata({ ref: 'CreateXMLClassifierRequest' }),
)

export type CreateXMLClassifierRequest = v.InferOutput<typeof CreateXMLClassifierRequestSchema>

export const JsonPathSchema = v.pipe(v.string(), v.metadata({ ref: 'JsonPath' }))

export type JsonPath = v.InferOutput<typeof JsonPathSchema>

export const CreateJsonClassifierRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the classifier.')),
      ]),
      JsonPath: v.intersect([
        JsonPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>JsonPath</code> string defining the JSON data for the classifier to classify. Glue supports a subset of JsonPath, as described in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html#custom-classifier-json">Writing JsonPath Custom Classifiers</a>.',
          ),
        ),
      ]),
    }),
    v.description('Specifies a JSON classifier for <code>CreateClassifier</code> to create.'),
  ),
  v.metadata({ ref: 'CreateJsonClassifierRequest' }),
)

export type CreateJsonClassifierRequest = v.InferOutput<typeof CreateJsonClassifierRequestSchema>

export const CsvColumnDelimiterSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^\r\n]/), v.codePoints(1)),
  v.metadata({ ref: 'CsvColumnDelimiter' }),
)

export type CsvColumnDelimiter = v.InferOutput<typeof CsvColumnDelimiterSchema>

export const CsvQuoteSymbolSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^\r\n]/), v.codePoints(1)),
  v.metadata({ ref: 'CsvQuoteSymbol' }),
)

export type CsvQuoteSymbol = v.InferOutput<typeof CsvQuoteSymbolSchema>

export const CsvHeaderOptionSchema = v.pipe(
  v.picklist(['UNKNOWN', 'PRESENT', 'ABSENT']),
  v.metadata({ ref: 'CsvHeaderOption' }),
)

export type CsvHeaderOption = v.InferOutput<typeof CsvHeaderOptionSchema>

export const CsvHeaderSchema = v.pipe(v.array(NameStringSchema), v.metadata({ ref: 'CsvHeader' }))

export type CsvHeader = v.InferOutput<typeof CsvHeaderSchema>

export const CustomDatatypesSchema = v.pipe(
  v.array(NameStringSchema),
  v.metadata({ ref: 'CustomDatatypes' }),
)

export type CustomDatatypes = v.InferOutput<typeof CustomDatatypesSchema>

export const CreateCsvClassifierRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the classifier.')),
      ]),
      Delimiter: v.optional(
        v.intersect([
          CsvColumnDelimiterSchema,
          v.pipe(
            v.any(),
            v.description('A custom symbol to denote what separates each column entry in the row.'),
          ),
        ]),
      ),
      QuoteSymbol: v.optional(
        v.intersect([
          CsvQuoteSymbolSchema,
          v.pipe(
            v.any(),
            v.description(
              'A custom symbol to denote what combines content into a single column value. Must be different from the column delimiter.',
            ),
          ),
        ]),
      ),
      ContainsHeader: v.optional(
        v.intersect([
          CsvHeaderOptionSchema,
          v.pipe(v.any(), v.description('Indicates whether the CSV file contains a header.')),
        ]),
      ),
      Header: v.optional(
        v.intersect([
          CsvHeaderSchema,
          v.pipe(v.any(), v.description('A list of strings representing column names.')),
        ]),
      ),
      DisableValueTrimming: v.optional(
        v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies not to trim values before identifying the type of column values. The default value is true.',
            ),
          ),
        ]),
      ),
      AllowSingleColumn: v.optional(
        v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Enables the processing of files that contain only one column.'),
          ),
        ]),
      ),
      CustomDatatypeConfigured: v.optional(
        v.intersect([
          NullableBooleanSchema,
          v.pipe(v.any(), v.description('Enables the configuration of custom datatypes.')),
        ]),
      ),
      CustomDatatypes: v.optional(
        v.intersect([
          CustomDatatypesSchema,
          v.pipe(v.any(), v.description('Creates a list of supported custom datatypes.')),
        ]),
      ),
    }),
    v.description('Specifies a custom CSV classifier for <code>CreateClassifier</code> to create.'),
  ),
  v.metadata({ ref: 'CreateCsvClassifierRequest' }),
)

export type CreateCsvClassifierRequest = v.InferOutput<typeof CreateCsvClassifierRequestSchema>

export const CreateClassifierRequestSchema = v.pipe(
  v.partial(
    v.object({
      GrokClassifier: v.intersect([
        CreateGrokClassifierRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>GrokClassifier</code> object specifying the classifier to create.',
          ),
        ),
      ]),
      XMLClassifier: v.intersect([
        CreateXMLClassifierRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>XMLClassifier</code> object specifying the classifier to create.',
          ),
        ),
      ]),
      JsonClassifier: v.intersect([
        CreateJsonClassifierRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>JsonClassifier</code> object specifying the classifier to create.',
          ),
        ),
      ]),
      CsvClassifier: v.intersect([
        CreateCsvClassifierRequestSchema,
        v.pipe(
          v.any(),
          v.description('A <code>CsvClassifier</code> object specifying the classifier to create.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateClassifierRequest' }),
)

export type CreateClassifierRequest = v.InferOutput<typeof CreateClassifierRequestSchema>

export const CreateConnectionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateConnectionResponse' }),
)

export type CreateConnectionResponse = v.InferOutput<typeof CreateConnectionResponseSchema>

export const ConnectionTypeSchema = v.pipe(
  v.picklist(['JDBC', 'SFTP', 'MONGODB', 'KAFKA', 'NETWORK', 'MARKETPLACE', 'CUSTOM']),
  v.metadata({ ref: 'ConnectionType' }),
)

export type ConnectionType = v.InferOutput<typeof ConnectionTypeSchema>

export const MatchCriteriaSchema = v.pipe(
  v.pipe(v.array(NameStringSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'MatchCriteria' }),
)

export type MatchCriteria = v.InferOutput<typeof MatchCriteriaSchema>

export const ConnectionPropertiesSchema = v.pipe(
  v.record(v.string(), ValueStringSchema),
  v.metadata({ ref: 'ConnectionProperties' }),
)

export type ConnectionProperties = v.InferOutput<typeof ConnectionPropertiesSchema>

export const SecurityGroupIdListSchema = v.pipe(
  v.pipe(v.array(NameStringSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'SecurityGroupIdList' }),
)

export type SecurityGroupIdList = v.InferOutput<typeof SecurityGroupIdListSchema>

export const PhysicalConnectionRequirementsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SubnetId: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The subnet ID used by the connection.')),
        ]),
        SecurityGroupIdList: v.intersect([
          SecurityGroupIdListSchema,
          v.pipe(v.any(), v.description('The security group ID list used by the connection.')),
        ]),
        AvailabilityZone: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The connection's Availability Zone. This field is redundant because the specified subnet implies the Availability Zone to be used. Currently the field must be populated, but it will be deprecated in the future.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies the physical requirements for a connection.'),
  ),
  v.metadata({ ref: 'PhysicalConnectionRequirements' }),
)

export type PhysicalConnectionRequirements = v.InferOutput<
  typeof PhysicalConnectionRequirementsSchema
>

export const ConnectionInputSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the connection. Connection will not function as expected without a name.',
          ),
        ),
      ]),
      Description: v.optional(
        v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('The description of the connection.')),
        ]),
      ),
      ConnectionType: v.intersect([
        ConnectionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the connection. Currently, these types are supported:</p> <ul> <li> <p> <code>JDBC</code> - Designates a connection to a database through Java Database Connectivity (JDBC).</p> <p> <code>JDBC</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: All of (<code>HOST</code>, <code>PORT</code>, <code>JDBC_ENGINE</code>) or <code>JDBC_CONNECTION_URL</code>.</p> </li> <li> <p>Required: All of (<code>USERNAME</code>, <code>PASSWORD</code>) or <code>SECRET_ID</code>.</p> </li> <li> <p>Optional: <code>JDBC_ENFORCE_SSL</code>, <code>CUSTOM_JDBC_CERT</code>, <code>CUSTOM_JDBC_CERT_STRING</code>, <code>SKIP_CUSTOM_JDBC_CERT_VALIDATION</code>. These parameters are used to configure SSL with JDBC.</p> </li> </ul> </li> <li> <p> <code>KAFKA</code> - Designates a connection to an Apache Kafka streaming platform.</p> <p> <code>KAFKA</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: <code>KAFKA_BOOTSTRAP_SERVERS</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SSL_ENABLED</code>, <code>KAFKA_CUSTOM_CERT</code>, <code>KAFKA_SKIP_CUSTOM_CERT_VALIDATION</code>. These parameters are used to configure SSL with <code>KAFKA</code>.</p> </li> <li> <p>Optional: <code>KAFKA_CLIENT_KEYSTORE</code>, <code>KAFKA_CLIENT_KEYSTORE_PASSWORD</code>, <code>KAFKA_CLIENT_KEY_PASSWORD</code>, <code>ENCRYPTED_KAFKA_CLIENT_KEYSTORE_PASSWORD</code>, <code>ENCRYPTED_KAFKA_CLIENT_KEY_PASSWORD</code>. These parameters are used to configure TLS client configuration with SSL in <code>KAFKA</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SASL_MECHANISM</code>. Can be specified as <code>SCRAM-SHA-512</code>, <code>GSSAPI</code>, or <code>AWS_MSK_IAM</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SASL_SCRAM_USERNAME</code>, <code>KAFKA_SASL_SCRAM_PASSWORD</code>, <code>ENCRYPTED_KAFKA_SASL_SCRAM_PASSWORD</code>. These parameters are used to configure SASL/SCRAM-SHA-512 authentication with <code>KAFKA</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SASL_GSSAPI_KEYTAB</code>, <code>KAFKA_SASL_GSSAPI_KRB5_CONF</code>, <code>KAFKA_SASL_GSSAPI_SERVICE</code>, <code>KAFKA_SASL_GSSAPI_PRINCIPAL</code>. These parameters are used to configure SASL/GSSAPI authentication with <code>KAFKA</code>.</p> </li> </ul> </li> <li> <p> <code>MONGODB</code> - Designates a connection to a MongoDB document database.</p> <p> <code>MONGODB</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: <code>CONNECTION_URL</code>.</p> </li> <li> <p>Required: All of (<code>USERNAME</code>, <code>PASSWORD</code>) or <code>SECRET_ID</code>.</p> </li> </ul> </li> <li> <p> <code>NETWORK</code> - Designates a network connection to a data source within an Amazon Virtual Private Cloud environment (Amazon VPC).</p> <p> <code>NETWORK</code> Connections do not require ConnectionParameters. Instead, provide a PhysicalConnectionRequirements.</p> </li> <li> <p> <code>MARKETPLACE</code> - Uses configuration settings contained in a connector purchased from Amazon Web Services Marketplace to read from and write to data stores that are not natively supported by Glue.</p> <p> <code>MARKETPLACE</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: <code>CONNECTOR_TYPE</code>, <code>CONNECTOR_URL</code>, <code>CONNECTOR_CLASS_NAME</code>, <code>CONNECTION_URL</code>.</p> </li> <li> <p>Required for <code>JDBC</code> <code>CONNECTOR_TYPE</code> connections: All of (<code>USERNAME</code>, <code>PASSWORD</code>) or <code>SECRET_ID</code>.</p> </li> </ul> </li> <li> <p> <code>CUSTOM</code> - Uses configuration settings contained in a custom connector to read from and write to data stores that are not natively supported by Glue.</p> </li> </ul> <p> <code>SFTP</code> is not supported.</p> <p>For more information about how optional ConnectionProperties are used to configure features in Glue, consult <a href="https://docs.aws.amazon.com/glue/latest/dg/connection-defining.html">Glue connection properties</a>.</p> <p>For more information about how optional ConnectionProperties are used to configure features in Glue Studio, consult <a href="https://docs.aws.amazon.com/glue/latest/ug/connectors-chapter.html">Using connectors and connections</a>.</p>',
          ),
        ),
      ]),
      MatchCriteria: v.optional(
        v.intersect([
          MatchCriteriaSchema,
          v.pipe(
            v.any(),
            v.description('A list of criteria that can be used in selecting this connection.'),
          ),
        ]),
      ),
      ConnectionProperties: v.intersect([
        ConnectionPropertiesSchema,
        v.pipe(
          v.any(),
          v.description('These key-value pairs define parameters for the connection.'),
        ),
      ]),
      PhysicalConnectionRequirements: v.optional(
        v.intersect([
          PhysicalConnectionRequirementsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A map of physical connection requirements, such as virtual private cloud (VPC) and <code>SecurityGroup</code>, that are needed to successfully make this connection.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A structure that is used to specify a connection to create or update.'),
  ),
  v.metadata({ ref: 'ConnectionInput' }),
)

export type ConnectionInput = v.InferOutput<typeof ConnectionInputSchema>

export const CreateConnectionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog in which to create the connection. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    ConnectionInput: v.intersect([
      ConnectionInputSchema,
      v.pipe(
        v.any(),
        v.description('A <code>ConnectionInput</code> object defining the connection to create.'),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('The tags you assign to the connection.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateConnectionRequest' }),
)

export type CreateConnectionRequest = v.InferOutput<typeof CreateConnectionRequestSchema>

export const CreateCrawlerResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateCrawlerResponse' }),
)

export type CreateCrawlerResponse = v.InferOutput<typeof CreateCrawlerResponseSchema>

export const CreateCrawlerRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the new crawler.')),
    ]),
    Role: v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IAM role or Amazon Resource Name (ARN) of an IAM role used by the new crawler to access customer resources.',
        ),
      ),
    ]),
    DatabaseName: v.optional(
      v.intersect([
        DatabaseNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Glue database where results are written, such as: <code>arn:aws:daylight:us-east-1::database/sometable/*</code>.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('A description of the new crawler.')),
      ]),
    ),
    Targets: v.intersect([
      CrawlerTargetsSchema,
      v.pipe(v.any(), v.description('A list of collection of targets to crawl.')),
    ]),
    Schedule: v.optional(
      v.intersect([
        CronExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
          ),
        ),
      ]),
    ),
    Classifiers: v.optional(
      v.intersect([
        ClassifierNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of custom classifiers that the user has registered. By default, all built-in classifiers are included in a crawl, but these custom classifiers always override the default classifiers for a given classification.',
          ),
        ),
      ]),
    ),
    TablePrefix: v.optional(
      v.intersect([
        TablePrefixSchema,
        v.pipe(
          v.any(),
          v.description('The table prefix used for catalog tables that are created.'),
        ),
      ]),
    ),
    SchemaChangePolicy: v.optional(
      v.intersect([
        SchemaChangePolicySchema,
        v.pipe(
          v.any(),
          v.description("The policy for the crawler's update and deletion behavior."),
        ),
      ]),
    ),
    RecrawlPolicy: v.optional(
      v.intersect([
        RecrawlPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.',
          ),
        ),
      ]),
    ),
    LineageConfiguration: v.optional(
      v.intersect([
        LineageConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Specifies data lineage configuration settings for the crawler.'),
        ),
      ]),
    ),
    LakeFormationConfiguration: v.optional(
      v.intersect([
        LakeFormationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Specifies Lake Formation configuration settings for the crawler.'),
        ),
      ]),
    ),
    Configuration: v.optional(
      v.intersect([
        CrawlerConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler\'s behavior. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html">Setting crawler configuration options</a>.',
          ),
        ),
      ]),
    ),
    CrawlerSecurityConfiguration: v.optional(
      v.intersect([
        CrawlerSecurityConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to use with this crawler request. You may use tags to limit access to the crawler. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateCrawlerRequest' }),
)

export type CreateCrawlerRequest = v.InferOutput<typeof CreateCrawlerRequestSchema>

export const CreateCustomEntityTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the custom pattern you created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCustomEntityTypeResponse' }),
)

export type CreateCustomEntityTypeResponse = v.InferOutput<
  typeof CreateCustomEntityTypeResponseSchema
>

export const CreateCustomEntityTypeRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name for the custom pattern that allows it to be retrieved or deleted later. This name must be unique per Amazon Web Services account.',
        ),
      ),
    ]),
    RegexString: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A regular expression string that is used for detecting sensitive data in a custom pattern.',
        ),
      ),
    ]),
    ContextWords: v.optional(
      v.intersect([
        ContextWordsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of context words. If none of these context words are found within the vicinity of the regular expression the data will not be detected as sensitive data.</p> <p>If no context words are passed only a regular expression is checked.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('A list of tags applied to the custom entity type.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateCustomEntityTypeRequest' }),
)

export type CreateCustomEntityTypeRequest = v.InferOutput<
  typeof CreateCustomEntityTypeRequestSchema
>

export const IdempotentParameterMismatchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IdempotentParameterMismatchException' }),
)

export type IdempotentParameterMismatchException = v.InferOutput<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const CreateDataQualityRulesetResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('A unique name for the data quality ruleset.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDataQualityRulesetResponse' }),
)

export type CreateDataQualityRulesetResponse = v.InferOutput<
  typeof CreateDataQualityRulesetResponseSchema
>

export const DataQualityRulesetStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)),
  v.metadata({ ref: 'DataQualityRulesetString' }),
)

export type DataQualityRulesetString = v.InferOutput<typeof DataQualityRulesetStringSchema>

export const DataQualityTargetTableSchema = v.pipe(
  v.pipe(
    v.object({
      TableName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the Glue table.')),
      ]),
      DatabaseName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the database where the Glue table exists.')),
      ]),
      CatalogId: v.optional(
        v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The catalog id where the Glue table exists.')),
        ]),
      ),
    }),
    v.description('An object representing an Glue table.'),
  ),
  v.metadata({ ref: 'DataQualityTargetTable' }),
)

export type DataQualityTargetTable = v.InferOutput<typeof DataQualityTargetTableSchema>

export const CreateDataQualityRulesetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('A unique name for the data quality ruleset.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('A description of the data quality ruleset.')),
      ]),
    ),
    Ruleset: v.intersect([
      DataQualityRulesetStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('A list of tags applied to the data quality ruleset.')),
      ]),
    ),
    TargetTable: v.optional(
      v.intersect([
        DataQualityTargetTableSchema,
        v.pipe(v.any(), v.description('A target table associated with the data quality ruleset.')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        HashStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDataQualityRulesetRequest' }),
)

export type CreateDataQualityRulesetRequest = v.InferOutput<
  typeof CreateDataQualityRulesetRequestSchema
>

export const CreateDatabaseResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateDatabaseResponse' }),
)

export type CreateDatabaseResponse = v.InferOutput<typeof CreateDatabaseResponseSchema>

export const URISchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'URI' }),
)

export type URI = v.InferOutput<typeof URISchema>

export const DataLakePrincipalStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'DataLakePrincipalString' }),
)

export type DataLakePrincipalString = v.InferOutput<typeof DataLakePrincipalStringSchema>

export const DataLakePrincipalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DataLakePrincipalIdentifier: v.intersect([
          DataLakePrincipalStringSchema,
          v.pipe(v.any(), v.description('An identifier for the Lake Formation principal.')),
        ]),
      }),
    ),
    v.description('The Lake Formation principal.'),
  ),
  v.metadata({ ref: 'DataLakePrincipal' }),
)

export type DataLakePrincipal = v.InferOutput<typeof DataLakePrincipalSchema>

export const PermissionSchema = v.pipe(
  v.picklist([
    'ALL',
    'SELECT',
    'ALTER',
    'DROP',
    'DELETE',
    'INSERT',
    'CREATE_DATABASE',
    'CREATE_TABLE',
    'DATA_LOCATION_ACCESS',
  ]),
  v.metadata({ ref: 'Permission' }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PermissionListSchema = v.pipe(
  v.array(PermissionSchema),
  v.metadata({ ref: 'PermissionList' }),
)

export type PermissionList = v.InferOutput<typeof PermissionListSchema>

export const PrincipalPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Principal: v.intersect([
          DataLakePrincipalSchema,
          v.pipe(v.any(), v.description('The principal who is granted permissions.')),
        ]),
        Permissions: v.intersect([
          PermissionListSchema,
          v.pipe(v.any(), v.description('The permissions that are granted to the principal.')),
        ]),
      }),
    ),
    v.description('Permissions granted to a principal.'),
  ),
  v.metadata({ ref: 'PrincipalPermissions' }),
)

export type PrincipalPermissions = v.InferOutput<typeof PrincipalPermissionsSchema>

export const PrincipalPermissionsListSchema = v.pipe(
  v.array(PrincipalPermissionsSchema),
  v.metadata({ ref: 'PrincipalPermissionsList' }),
)

export type PrincipalPermissionsList = v.InferOutput<typeof PrincipalPermissionsListSchema>

export const DatabaseIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CatalogId: v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the Data Catalog in which the database resides.'),
          ),
        ]),
        DatabaseName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the catalog database.')),
        ]),
        Region: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('Region of the target database.')),
        ]),
      }),
    ),
    v.description('A structure that describes a target database for resource linking.'),
  ),
  v.metadata({ ref: 'DatabaseIdentifier' }),
)

export type DatabaseIdentifier = v.InferOutput<typeof DatabaseIdentifierSchema>

export const FederationIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'FederationIdentifier' }),
)

export type FederationIdentifier = v.InferOutput<typeof FederationIdentifierSchema>

export const FederatedDatabaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Identifier: v.intersect([
          FederationIdentifierSchema,
          v.pipe(v.any(), v.description('A unique identifier for the federated database.')),
        ]),
        ConnectionName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the connection to the external metastore.')),
        ]),
      }),
    ),
    v.description('A database that points to an entity outside the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'FederatedDatabase' }),
)

export type FederatedDatabase = v.InferOutput<typeof FederatedDatabaseSchema>

export const DatabaseInputSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the database. For Hive compatibility, this is folded to lowercase when it is stored.',
          ),
        ),
      ]),
      Description: v.optional(
        v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A description of the database.')),
        ]),
      ),
      LocationUri: v.optional(
        v.intersect([
          URISchema,
          v.pipe(
            v.any(),
            v.description('The location of the database (for example, an HDFS path). '),
          ),
        ]),
      ),
      Parameters: v.optional(
        v.intersect([
          ParametersMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>These key-value pairs define parameters and properties of the database.</p> <p>These key-value pairs define parameters and properties of the database.</p>',
            ),
          ),
        ]),
      ),
      CreateTableDefaultPermissions: v.optional(
        v.intersect([
          PrincipalPermissionsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Creates a set of default permissions on the table for principals. Used by Lake Formation. Not used in the normal course of Glue operations.',
            ),
          ),
        ]),
      ),
      TargetDatabase: v.optional(
        v.intersect([
          DatabaseIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>DatabaseIdentifier</code> structure that describes a target database for resource linking.',
            ),
          ),
        ]),
      ),
      FederatedDatabase: v.optional(
        v.intersect([
          FederatedDatabaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>FederatedDatabase</code> structure that references an entity outside the Glue Data Catalog.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The structure used to create or update a database.'),
  ),
  v.metadata({ ref: 'DatabaseInput' }),
)

export type DatabaseInput = v.InferOutput<typeof DatabaseInputSchema>

export const CreateDatabaseRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog in which to create the database. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseInput: v.intersect([
      DatabaseInputSchema,
      v.pipe(v.any(), v.description('The metadata for the database.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('The tags you assign to the database.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDatabaseRequest' }),
)

export type CreateDatabaseRequest = v.InferOutput<typeof CreateDatabaseRequestSchema>

export const ConcurrentModificationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentModificationException' }),
)

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const FederatedResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FederatedResourceAlreadyExistsException' }),
)

export type FederatedResourceAlreadyExistsException = v.InferOutput<
  typeof FederatedResourceAlreadyExistsExceptionSchema
>

export const CreateDevEndpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      EndpointName: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The name assigned to the new <code>DevEndpoint</code>.')),
      ]),
      Status: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The current status of the new <code>DevEndpoint</code>.')),
      ]),
      SecurityGroupIds: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('The security groups assigned to the new <code>DevEndpoint</code>.'),
        ),
      ]),
      SubnetId: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('The subnet ID assigned to the new <code>DevEndpoint</code>.'),
        ),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role assigned to the new <code>DevEndpoint</code>.',
          ),
        ),
      ]),
      YarnEndpointAddress: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('The address of the YARN endpoint used by this <code>DevEndpoint</code>.'),
        ),
      ]),
      ZeppelinRemoteSparkInterpreterPort: v.intersect([
        IntegerValueSchema,
        v.pipe(
          v.any(),
          v.description('The Apache Zeppelin port for the remote Apache Spark interpreter.'),
        ),
      ]),
      NumberOfNodes: v.intersect([
        IntegerValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of Glue Data Processing Units (DPUs) allocated to this DevEndpoint.',
          ),
        ),
      ]),
      WorkerType: v.intersect([
        WorkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of predefined worker that is allocated to the development endpoint. May be a value of Standard, G.1X, or G.2X.',
          ),
        ),
      ]),
      GlueVersion: v.intersect([
        GlueVersionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for running your ETL scripts on development endpoints. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p>',
          ),
        ),
      ]),
      NumberOfWorkers: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of workers of a defined <code>workerType</code> that are allocated to the development endpoint.',
          ),
        ),
      ]),
      AvailabilityZone: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Availability Zone where this <code>DevEndpoint</code> is located.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the virtual private cloud (VPC) used by this <code>DevEndpoint</code>.',
          ),
        ),
      ]),
      ExtraPythonLibsS3Path: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The paths to one or more Python libraries in an S3 bucket that will be loaded in your <code>DevEndpoint</code>.',
          ),
        ),
      ]),
      ExtraJarsS3Path: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Path to one or more Java <code>.jar</code> files in an S3 bucket that will be loaded in your <code>DevEndpoint</code>.',
          ),
        ),
      ]),
      FailureReason: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('The reason for a current failure in this <code>DevEndpoint</code>.'),
        ),
      ]),
      SecurityConfiguration: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the <code>SecurityConfiguration</code> structure being used with this <code>DevEndpoint</code>.',
          ),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampValueSchema,
        v.pipe(
          v.any(),
          v.description('The point in time at which this <code>DevEndpoint</code> was created.'),
        ),
      ]),
      Arguments: v.intersect([
        MapValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The map of arguments used to configure this <code>DevEndpoint</code>.</p> <p>Valid arguments are:</p> <ul> <li> <p> <code>"--enable-glue-datacatalog": ""</code> </p> </li> </ul> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDevEndpointResponse' }),
)

export type CreateDevEndpointResponse = v.InferOutput<typeof CreateDevEndpointResponseSchema>

export const CreateDevEndpointRequestSchema = v.pipe(
  v.object({
    EndpointName: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description('The name to be assigned to the new <code>DevEndpoint</code>.'),
      ),
    ]),
    RoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(v.any(), v.description('The IAM role for the <code>DevEndpoint</code>.')),
    ]),
    SecurityGroupIds: v.optional(
      v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Security group IDs for the security groups to be used by the new <code>DevEndpoint</code>.',
          ),
        ),
      ]),
    ),
    SubnetId: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('The subnet ID for the new <code>DevEndpoint</code> to use.'),
        ),
      ]),
    ),
    PublicKey: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The public key to be used by this <code>DevEndpoint</code> for authentication. This attribute is provided for backward compatibility because the recommended attribute to use is public keys.',
          ),
        ),
      ]),
    ),
    PublicKeys: v.optional(
      v.intersect([
        PublicKeysListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of public keys to be used by the development endpoints for authentication. The use of this attribute is preferred over a single public key because the public keys allow you to have a different private key per client.</p> <note> <p>If you previously created an endpoint with a public key, you must remove that key to be able to set a list of public keys. Call the <code>UpdateDevEndpoint</code> API with the public key content in the <code>deletePublicKeys</code> attribute, and the list of new keys in the <code>addPublicKeys</code> attribute.</p> </note>',
          ),
        ),
      ]),
    ),
    NumberOfNodes: v.optional(
      v.intersect([
        IntegerValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of Glue Data Processing Units (DPUs) to allocate to this <code>DevEndpoint</code>.',
          ),
        ),
      ]),
    ),
    WorkerType: v.optional(
      v.intersect([
        WorkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of predefined worker that is allocated to the development endpoint. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPU, 16 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPU, 32 GB of memory, 128 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> </ul> <p>Known issue: when a development endpoint is created with the <code>G.2X</code> <code>WorkerType</code> configuration, the Spark drivers for the development endpoint will run on 4 vCPU, 16 GB of memory, and a 64 GB disk. </p>',
          ),
        ),
      ]),
    ),
    GlueVersion: v.optional(
      v.intersect([
        GlueVersionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for running your ETL scripts on development endpoints. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Development endpoints that are created without specifying a Glue version default to Glue 0.9.</p> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
          ),
        ),
      ]),
    ),
    NumberOfWorkers: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of workers of a defined <code>workerType</code> that are allocated to the development endpoint.</p> <p>The maximum number of workers you can define are 299 for <code>G.1X</code>, and 149 for <code>G.2X</code>. </p>',
          ),
        ),
      ]),
    ),
    ExtraPythonLibsS3Path: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The paths to one or more Python libraries in an Amazon S3 bucket that should be loaded in your <code>DevEndpoint</code>. Multiple values must be complete paths separated by a comma.</p> <note> <p>You can only use pure Python libraries with a <code>DevEndpoint</code>. Libraries that rely on C extensions, such as the <a href="http://pandas.pydata.org/">pandas</a> Python data analysis library, are not yet supported.</p> </note>',
          ),
        ),
      ]),
    ),
    ExtraJarsS3Path: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to one or more Java <code>.jar</code> files in an S3 bucket that should be loaded in your <code>DevEndpoint</code>.',
          ),
        ),
      ]),
    ),
    SecurityConfiguration: v.optional(
      v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the <code>SecurityConfiguration</code> structure to be used with this <code>DevEndpoint</code>.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to use with this DevEndpoint. You may use tags to limit access to the DevEndpoint. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
          ),
        ),
      ]),
    ),
    Arguments: v.optional(
      v.intersect([
        MapValueSchema,
        v.pipe(
          v.any(),
          v.description('A map of arguments used to configure the <code>DevEndpoint</code>.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDevEndpointRequest' }),
)

export type CreateDevEndpointRequest = v.InferOutput<typeof CreateDevEndpointRequestSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const CreateJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The unique name that was provided for this job definition.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateJobResponse' }),
)

export type CreateJobResponse = v.InferOutput<typeof CreateJobResponseSchema>

export const CreateJobRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name you assign to this job definition. It must be unique in your account.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('Description of the job being defined.')),
      ]),
    ),
    LogUri: v.optional(
      v.intersect([
        UriStringSchema,
        v.pipe(v.any(), v.description('This field is reserved for future use.')),
      ]),
    ),
    Role: v.intersect([
      RoleStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or Amazon Resource Name (ARN) of the IAM role associated with this job.',
        ),
      ),
    ]),
    ExecutionProperty: v.optional(
      v.intersect([
        ExecutionPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>ExecutionProperty</code> specifying the maximum number of concurrent runs allowed for this job.',
          ),
        ),
      ]),
    ),
    Command: v.intersect([
      JobCommandSchema,
      v.pipe(v.any(), v.description('The <code>JobCommand</code> that runs this job.')),
    ]),
    DefaultArguments: v.optional(
      v.intersect([
        GenericMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default arguments for every run of this job, specified as name-value pairs.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
          ),
        ),
      ]),
    ),
    NonOverridableArguments: v.optional(
      v.intersect([
        GenericMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Arguments for this job that are not overridden when providing job arguments in a job run, specified as name-value pairs.',
          ),
        ),
      ]),
    ),
    Connections: v.optional(
      v.intersect([
        ConnectionsListSchema,
        v.pipe(v.any(), v.description('The connections used for this job.')),
      ]),
    ),
    MaxRetries: v.optional(
      v.intersect([
        MaxRetriesSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of times to retry this job if it fails.'),
        ),
      ]),
    ),
    AllocatedCapacity: v.optional(
      v.intersect([
        IntegerValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this Job. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    Timeout: v.optional(
      v.intersect([
        TimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The job timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
          ),
        ),
      ]),
    ),
    MaxCapacity: v.optional(
      v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    SecurityConfiguration: v.optional(
      v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the <code>SecurityConfiguration</code> structure to be used with this job.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to use with this job. You may use tags to limit access to the job. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
          ),
        ),
      ]),
    ),
    NotificationProperty: v.optional(
      v.intersect([
        NotificationPropertySchema,
        v.pipe(v.any(), v.description('Specifies configuration properties of a job notification.')),
      ]),
    ),
    GlueVersion: v.optional(
      v.intersect([
        GlueVersionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
          ),
        ),
      ]),
    ),
    NumberOfWorkers: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
          ),
        ),
      ]),
    ),
    WorkerType: v.optional(
      v.intersect([
        WorkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    CodeGenConfigurationNodes: v.optional(
      v.intersect([
        CodeGenConfigurationNodesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The representation of a directed acyclic graph on which both the Glue Studio visual component and Glue Studio code generation is based.',
          ),
        ),
      ]),
    ),
    ExecutionClass: v.optional(
      v.intersect([
        ExecutionClassSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
          ),
        ),
      ]),
    ),
    SourceControlDetails: v.optional(
      v.intersect([
        SourceControlDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateJobRequest' }),
)

export type CreateJobRequest = v.InferOutput<typeof CreateJobRequestSchema>

export const CreateMLTransformResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransformId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('A unique identifier that is generated for the transform.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateMLTransformResponse' }),
)

export type CreateMLTransformResponse = v.InferOutput<typeof CreateMLTransformResponseSchema>

export const GlueTablesSchema = v.pipe(
  v.pipe(v.array(GlueTableSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'GlueTables' }),
)

export type GlueTables = v.InferOutput<typeof GlueTablesSchema>

export const TransformTypeSchema = v.pipe(
  v.literal('FIND_MATCHES'),
  v.metadata({ ref: 'TransformType' }),
)

export type TransformType = v.InferOutput<typeof TransformTypeSchema>

export const ColumnNameStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ColumnNameString' }),
)

export type ColumnNameString = v.InferOutput<typeof ColumnNameStringSchema>

export const FindMatchesParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PrimaryKeyColumnName: v.intersect([
          ColumnNameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a column that uniquely identifies rows in the source table. Used to help identify matching records.',
            ),
          ),
        ]),
        PrecisionRecallTradeoff: v.intersect([
          GenericBoundedDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value selected when tuning your transform for a balance between precision and recall. A value of 0.5 means no preference; a value of 1.0 means a bias purely for precision, and a value of 0.0 means a bias for recall. Because this is a tradeoff, choosing values close to 1.0 means very low recall, and choosing values close to 0.0 results in very low precision.</p> <p>The precision metric indicates how often your model is correct when it predicts a match. </p> <p>The recall metric indicates that for an actual match, how often your model predicts the match.</p>',
            ),
          ),
        ]),
        AccuracyCostTradeoff: v.intersect([
          GenericBoundedDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value that is selected when tuning your transform for a balance between accuracy and cost. A value of 0.5 means that the system balances accuracy and cost concerns. A value of 1.0 means a bias purely for accuracy, which typically results in a higher cost, sometimes substantially higher. A value of 0.0 means a bias purely for cost, which results in a less accurate <code>FindMatches</code> transform, sometimes with unacceptable accuracy.</p> <p>Accuracy measures how well the transform finds true positives and true negatives. Increasing accuracy requires more machine resources and cost. But it also results in increased recall. </p> <p>Cost measures how many compute resources, and thus money, are consumed to run the transform.</p>',
            ),
          ),
        ]),
        EnforceProvidedLabels: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value to switch on or off to force the output to match the provided labels from users. If the value is <code>True</code>, the <code>find matches</code> transform forces the output to match the provided labels. The results override the normal conflation results. If the value is <code>False</code>, the <code>find matches</code> transform does not ensure all the labels provided are respected, and the results rely on the trained model.</p> <p>Note that setting this value to true may increase the conflation execution time.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('The parameters to configure the find matches transform.'),
  ),
  v.metadata({ ref: 'FindMatchesParameters' }),
)

export type FindMatchesParameters = v.InferOutput<typeof FindMatchesParametersSchema>

export const TransformParametersSchema = v.pipe(
  v.pipe(
    v.object({
      TransformType: v.intersect([
        TransformTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of machine learning transform.</p> <p>For information about the types of machine learning transforms, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job-machine-learning-transform.html">Creating Machine Learning Transforms</a>.</p>',
          ),
        ),
      ]),
      FindMatchesParameters: v.optional(
        v.intersect([
          FindMatchesParametersSchema,
          v.pipe(v.any(), v.description('The parameters for the find matches algorithm.')),
        ]),
      ),
    }),
    v.description(
      'The algorithm-specific parameters that are associated with the machine learning transform.',
    ),
  ),
  v.metadata({ ref: 'TransformParameters' }),
)

export type TransformParameters = v.InferOutput<typeof TransformParametersSchema>

export const MLUserDataEncryptionModeStringSchema = v.pipe(
  v.picklist(['DISABLED', 'SSE-KMS']),
  v.metadata({ ref: 'MLUserDataEncryptionModeString' }),
)

export type MLUserDataEncryptionModeString = v.InferOutput<
  typeof MLUserDataEncryptionModeStringSchema
>

export const MLUserDataEncryptionSchema = v.pipe(
  v.pipe(
    v.object({
      MlUserDataEncryptionMode: v.intersect([
        MLUserDataEncryptionModeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The encryption mode applied to user data. Valid values are:</p> <ul> <li> <p>DISABLED: encryption is disabled</p> </li> <li> <p>SSEKMS: use of server-side encryption with Key Management Service (SSE-KMS) for user data stored in Amazon S3.</p> </li> </ul>',
          ),
        ),
      ]),
      KmsKeyId: v.optional(
        v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The ID for the customer-provided KMS key.')),
        ]),
      ),
    }),
    v.description(
      'The encryption-at-rest settings of the transform that apply to accessing user data.',
    ),
  ),
  v.metadata({ ref: 'MLUserDataEncryption' }),
)

export type MLUserDataEncryption = v.InferOutput<typeof MLUserDataEncryptionSchema>

export const TransformEncryptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MlUserDataEncryption: v.intersect([
          MLUserDataEncryptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'An <code>MLUserDataEncryption</code> object containing the encryption mode and customer-provided KMS key ID.',
            ),
          ),
        ]),
        TaskRunSecurityConfigurationName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the security configuration.')),
        ]),
      }),
    ),
    v.description(
      '<p>The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.</p> <p>Additionally, imported labels and trained transforms can now be encrypted using a customer provided KMS key.</p>',
    ),
  ),
  v.metadata({ ref: 'TransformEncryption' }),
)

export type TransformEncryption = v.InferOutput<typeof TransformEncryptionSchema>

export const CreateMLTransformRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The unique name that you give the transform when you create it.'),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the machine learning transform that is being defined. The default is an empty string.',
          ),
        ),
      ]),
    ),
    InputRecordTables: v.intersect([
      GlueTablesSchema,
      v.pipe(v.any(), v.description('A list of Glue table definitions used by the transform.')),
    ]),
    Parameters: v.intersect([
      TransformParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The algorithmic parameters that are specific to the transform type used. Conditionally dependent on the transform type.',
        ),
      ),
    ]),
    Role: v.intersect([
      RoleStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name or Amazon Resource Name (ARN) of the IAM role with the required permissions. The required permissions include both Glue service role permissions to Glue resources, and Amazon S3 permissions required by the transform. </p> <ul> <li> <p>This role needs Glue service role permissions to allow access to resources in Glue. See <a href="https://docs.aws.amazon.com/glue/latest/dg/attach-policy-iam-user.html">Attach a Policy to IAM Users That Access Glue</a>.</p> </li> <li> <p>This role needs permission to your Amazon Simple Storage Service (Amazon S3) sources, targets, temporary directory, scripts, and any libraries used by the task run for this transform.</p> </li> </ul>',
        ),
      ),
    ]),
    GlueVersion: v.optional(
      v.intersect([
        GlueVersionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
          ),
        ),
      ]),
    ),
    MaxCapacity: v.optional(
      v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
          ),
        ),
      ]),
    ),
    WorkerType: v.optional(
      v.intersect([
        WorkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    NumberOfWorkers: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of workers of a defined <code>workerType</code> that are allocated when this task runs.</p> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p>',
          ),
        ),
      ]),
    ),
    Timeout: v.optional(
      v.intersect([
        TimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timeout of the task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
          ),
        ),
      ]),
    ),
    MaxRetries: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of times to retry a task for this transform after a task run fails.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to use with this machine learning transform. You may use tags to limit access to the machine learning transform. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
          ),
        ),
      ]),
    ),
    TransformEncryption: v.optional(
      v.intersect([
        TransformEncryptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateMLTransformRequest' }),
)

export type CreateMLTransformRequest = v.InferOutput<typeof CreateMLTransformRequestSchema>

export const CreatePartitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreatePartitionResponse' }),
)

export type CreatePartitionResponse = v.InferOutput<typeof CreatePartitionResponseSchema>

export const CreatePartitionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID of the catalog in which the partition is to be created.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the metadata database in which the partition is to be created.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the metadata table in which the partition is to be created.'),
      ),
    ]),
    PartitionInput: v.intersect([
      PartitionInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>PartitionInput</code> structure defining the partition to be created.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreatePartitionRequest' }),
)

export type CreatePartitionRequest = v.InferOutput<typeof CreatePartitionRequestSchema>

export const CreatePartitionIndexResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreatePartitionIndexResponse' }),
)

export type CreatePartitionIndexResponse = v.InferOutput<typeof CreatePartitionIndexResponseSchema>

export const KeyListSchema = v.pipe(
  v.pipe(v.array(NameStringSchema), v.minLength(1)),
  v.metadata({ ref: 'KeyList' }),
)

export type KeyList = v.InferOutput<typeof KeyListSchema>

export const PartitionIndexSchema = v.pipe(
  v.pipe(
    v.object({
      Keys: v.intersect([
        KeyListSchema,
        v.pipe(v.any(), v.description('The keys for the partition index.')),
      ]),
      IndexName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the partition index.')),
      ]),
    }),
    v.description('A structure for a partition index.'),
  ),
  v.metadata({ ref: 'PartitionIndex' }),
)

export type PartitionIndex = v.InferOutput<typeof PartitionIndexSchema>

export const CreatePartitionIndexRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(v.any(), v.description('The catalog ID where the table resides.')),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the name of a database in which you want to create a partition index.',
        ),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the name of a table in which you want to create a partition index.',
        ),
      ),
    ]),
    PartitionIndex: v.intersect([
      PartitionIndexSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a <code>PartitionIndex</code> structure to create a partition index in an existing table.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreatePartitionIndexRequest' }),
)

export type CreatePartitionIndexRequest = v.InferOutput<typeof CreatePartitionIndexRequestSchema>

export const CreateRegistryResponseSchema = v.pipe(
  v.partial(
    v.object({
      RegistryArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the newly created registry.'),
        ),
      ]),
      RegistryName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name of the registry.')),
      ]),
      Description: v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('A description of the registry.')),
      ]),
      Tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('The tags for the registry.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateRegistryResponse' }),
)

export type CreateRegistryResponse = v.InferOutput<typeof CreateRegistryResponseSchema>

export const CreateRegistryInputSchema = v.pipe(
  v.object({
    RegistryName: v.intersect([
      SchemaRegistryNameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Name of the registry to be created of max length of 255, and may only contain letters, numbers, hyphen, underscore, dollar sign, or hash mark. No whitespace.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the registry. If description is not provided, there will not be any default value for this.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Web Services tags that contain a key value pair and may be searched by console, command line, or API.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateRegistryInput' }),
)

export type CreateRegistryInput = v.InferOutput<typeof CreateRegistryInputSchema>

export const CompatibilitySchema = v.pipe(
  v.picklist([
    'NONE',
    'DISABLED',
    'BACKWARD',
    'BACKWARD_ALL',
    'FORWARD',
    'FORWARD_ALL',
    'FULL',
    'FULL_ALL',
  ]),
  v.metadata({ ref: 'Compatibility' }),
)

export type Compatibility = v.InferOutput<typeof CompatibilitySchema>

export const SchemaCheckpointNumberSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100000)),
  v.metadata({ ref: 'SchemaCheckpointNumber' }),
)

export type SchemaCheckpointNumber = v.InferOutput<typeof SchemaCheckpointNumberSchema>

export const SchemaStatusSchema = v.pipe(
  v.picklist(['AVAILABLE', 'PENDING', 'DELETING']),
  v.metadata({ ref: 'SchemaStatus' }),
)

export type SchemaStatus = v.InferOutput<typeof SchemaStatusSchema>

export const SchemaVersionStatusSchema = v.pipe(
  v.picklist(['AVAILABLE', 'PENDING', 'FAILURE', 'DELETING']),
  v.metadata({ ref: 'SchemaVersionStatus' }),
)

export type SchemaVersionStatus = v.InferOutput<typeof SchemaVersionStatusSchema>

export const CreateSchemaResponseSchema = v.pipe(
  v.partial(
    v.object({
      RegistryName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name of the registry.')),
      ]),
      RegistryArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the registry.')),
      ]),
      SchemaName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name of the schema.')),
      ]),
      SchemaArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the schema.')),
      ]),
      Description: v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('A description of the schema if specified when created.')),
      ]),
      DataFormat: v.intersect([
        DataFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
          ),
        ),
      ]),
      Compatibility: v.intersect([
        CompatibilitySchema,
        v.pipe(v.any(), v.description('The schema compatibility mode.')),
      ]),
      SchemaCheckpoint: v.intersect([
        SchemaCheckpointNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of the checkpoint (the last time the compatibility mode was changed).',
          ),
        ),
      ]),
      LatestSchemaVersion: v.intersect([
        VersionLongNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The latest version of the schema associated with the returned schema definition.',
          ),
        ),
      ]),
      NextSchemaVersion: v.intersect([
        VersionLongNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next version of the schema associated with the returned schema definition.',
          ),
        ),
      ]),
      SchemaStatus: v.intersect([
        SchemaStatusSchema,
        v.pipe(v.any(), v.description('The status of the schema. ')),
      ]),
      Tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('The tags for the schema.')),
      ]),
      SchemaVersionId: v.intersect([
        SchemaVersionIdStringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the first schema version.')),
      ]),
      SchemaVersionStatus: v.intersect([
        SchemaVersionStatusSchema,
        v.pipe(v.any(), v.description('The status of the first schema version created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSchemaResponse' }),
)

export type CreateSchemaResponse = v.InferOutput<typeof CreateSchemaResponseSchema>

export const RegistryIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RegistryName: v.intersect([
          SchemaRegistryNameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Name of the registry. Used only for lookup. One of <code>RegistryArn</code> or <code>RegistryName</code> has to be provided. ',
            ),
          ),
        ]),
        RegistryArn: v.intersect([
          GlueResourceArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'Arn of the registry to be updated. One of <code>RegistryArn</code> or <code>RegistryName</code> has to be provided.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
    ),
  ),
  v.metadata({ ref: 'RegistryId' }),
)

export type RegistryId = v.InferOutput<typeof RegistryIdSchema>

export const CreateSchemaInputSchema = v.pipe(
  v.object({
    RegistryId: v.optional(
      v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This is a wrapper shape to contain the registry identity fields. If this is not provided, the default registry will be used. The ARN format for the same will be: <code>arn:aws:glue:us-east-2:&lt;customer id&gt;:registry/default-registry:random-5-letter-id</code>.',
          ),
        ),
      ]),
    ),
    SchemaName: v.intersect([
      SchemaRegistryNameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Name of the schema to be created of max length of 255, and may only contain letters, numbers, hyphen, underscore, dollar sign, or hash mark. No whitespace.',
        ),
      ),
    ]),
    DataFormat: v.intersect([
      DataFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
        ),
      ),
    ]),
    Compatibility: v.optional(
      v.intersect([
        CompatibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The compatibility mode of the schema. The possible values are:</p> <ul> <li> <p> <i>NONE</i>: No compatibility mode applies. You can use this choice in development scenarios or if you do not know the compatibility mode that you want to apply to schemas. Any new version added will be accepted without undergoing a compatibility check.</p> </li> <li> <p> <i>DISABLED</i>: This compatibility choice prevents versioning for a particular schema. You can use this choice to prevent future versioning of a schema.</p> </li> <li> <p> <i>BACKWARD</i>: This compatibility choice is recommended as it allows data receivers to read both the current and one previous schema version. This means that for instance, a new schema version cannot drop data fields or change the type of these fields, so they can't be read by readers using the previous version.</p> </li> <li> <p> <i>BACKWARD_ALL</i>: This compatibility choice allows data receivers to read both the current and all previous schema versions. You can use this choice when you need to delete fields or add optional fields, and check compatibility against all previous schema versions. </p> </li> <li> <p> <i>FORWARD</i>: This compatibility choice allows data receivers to read both the current and one next schema version, but not necessarily later versions. You can use this choice when you need to add fields or delete optional fields, but only check compatibility against the last schema version.</p> </li> <li> <p> <i>FORWARD_ALL</i>: This compatibility choice allows data receivers to read written by producers of any new registered schema. You can use this choice when you need to add fields or delete optional fields, and check compatibility against all previous schema versions.</p> </li> <li> <p> <i>FULL</i>: This compatibility choice allows data receivers to read data written by producers using the previous or next version of the schema, but not necessarily earlier or later versions. You can use this choice when you need to add or remove optional fields, but only check compatibility against the last schema version.</p> </li> <li> <p> <i>FULL_ALL</i>: This compatibility choice allows data receivers to read data written by producers using all previous schema versions. You can use this choice when you need to add or remove optional fields, and check compatibility against all previous schema versions.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional description of the schema. If description is not provided, there will not be any automatic default value for this.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Web Services tags that contain a key value pair and may be searched by console, command line, or API. If specified, follows the Amazon Web Services tags-on-create pattern.',
          ),
        ),
      ]),
    ),
    SchemaDefinition: v.optional(
      v.intersect([
        SchemaDefinitionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The schema definition using the <code>DataFormat</code> setting for <code>SchemaName</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateSchemaInput' }),
)

export type CreateSchemaInput = v.InferOutput<typeof CreateSchemaInputSchema>

export const PythonScriptSchema = v.pipe(v.string(), v.metadata({ ref: 'PythonScript' }))

export type PythonScript = v.InferOutput<typeof PythonScriptSchema>

export const ScalaCodeSchema = v.pipe(v.string(), v.metadata({ ref: 'ScalaCode' }))

export type ScalaCode = v.InferOutput<typeof ScalaCodeSchema>

export const CreateScriptResponseSchema = v.pipe(
  v.partial(
    v.object({
      PythonScript: v.intersect([
        PythonScriptSchema,
        v.pipe(v.any(), v.description('The Python script generated from the DAG.')),
      ]),
      ScalaCode: v.intersect([
        ScalaCodeSchema,
        v.pipe(v.any(), v.description('The Scala code generated from the DAG.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateScriptResponse' }),
)

export type CreateScriptResponse = v.InferOutput<typeof CreateScriptResponseSchema>

export const CodeGenIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Za-z_][A-Za-z0-9_]*/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'CodeGenIdentifier' }),
)

export type CodeGenIdentifier = v.InferOutput<typeof CodeGenIdentifierSchema>

export const CodeGenNodeTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'CodeGenNodeType' }))

export type CodeGenNodeType = v.InferOutput<typeof CodeGenNodeTypeSchema>

export const CodeGenArgNameSchema = v.pipe(v.string(), v.metadata({ ref: 'CodeGenArgName' }))

export type CodeGenArgName = v.InferOutput<typeof CodeGenArgNameSchema>

export const CodeGenArgValueSchema = v.pipe(v.string(), v.metadata({ ref: 'CodeGenArgValue' }))

export type CodeGenArgValue = v.InferOutput<typeof CodeGenArgValueSchema>

export const CodeGenNodeArgSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        CodeGenArgNameSchema,
        v.pipe(v.any(), v.description('The name of the argument or property.')),
      ]),
      Value: v.intersect([
        CodeGenArgValueSchema,
        v.pipe(v.any(), v.description('The value of the argument or property.')),
      ]),
      Param: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('True if the value is used as a parameter.')),
        ]),
      ),
    }),
    v.description('An argument or property of a node.'),
  ),
  v.metadata({ ref: 'CodeGenNodeArg' }),
)

export type CodeGenNodeArg = v.InferOutput<typeof CodeGenNodeArgSchema>

export const CodeGenNodeArgsSchema = v.pipe(
  v.pipe(v.array(CodeGenNodeArgSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'CodeGenNodeArgs' }),
)

export type CodeGenNodeArgs = v.InferOutput<typeof CodeGenNodeArgsSchema>

export const CodeGenNodeSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        CodeGenIdentifierSchema,
        v.pipe(v.any(), v.description("A node identifier that is unique within the node's graph.")),
      ]),
      NodeType: v.intersect([
        CodeGenNodeTypeSchema,
        v.pipe(v.any(), v.description('The type of node that this is.')),
      ]),
      Args: v.intersect([
        CodeGenNodeArgsSchema,
        v.pipe(v.any(), v.description('Properties of the node, in the form of name-value pairs.')),
      ]),
      LineNumber: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The line number of the node.')),
        ]),
      ),
    }),
    v.description('Represents a node in a directed acyclic graph (DAG)'),
  ),
  v.metadata({ ref: 'CodeGenNode' }),
)

export type CodeGenNode = v.InferOutput<typeof CodeGenNodeSchema>

export const DagNodesSchema = v.pipe(v.array(CodeGenNodeSchema), v.metadata({ ref: 'DagNodes' }))

export type DagNodes = v.InferOutput<typeof DagNodesSchema>

export const CodeGenEdgeSchema = v.pipe(
  v.pipe(
    v.object({
      Source: v.intersect([
        CodeGenIdentifierSchema,
        v.pipe(v.any(), v.description('The ID of the node at which the edge starts.')),
      ]),
      Target: v.intersect([
        CodeGenIdentifierSchema,
        v.pipe(v.any(), v.description('The ID of the node at which the edge ends.')),
      ]),
      TargetParameter: v.optional(
        v.intersect([
          CodeGenArgNameSchema,
          v.pipe(v.any(), v.description('The target of the edge.')),
        ]),
      ),
    }),
    v.description('Represents a directional edge in a directed acyclic graph (DAG).'),
  ),
  v.metadata({ ref: 'CodeGenEdge' }),
)

export type CodeGenEdge = v.InferOutput<typeof CodeGenEdgeSchema>

export const DagEdgesSchema = v.pipe(v.array(CodeGenEdgeSchema), v.metadata({ ref: 'DagEdges' }))

export type DagEdges = v.InferOutput<typeof DagEdgesSchema>

export const LanguageSchema = v.pipe(
  v.picklist(['PYTHON', 'SCALA']),
  v.metadata({ ref: 'Language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const CreateScriptRequestSchema = v.pipe(
  v.partial(
    v.object({
      DagNodes: v.intersect([
        DagNodesSchema,
        v.pipe(v.any(), v.description('A list of the nodes in the DAG.')),
      ]),
      DagEdges: v.intersect([
        DagEdgesSchema,
        v.pipe(v.any(), v.description('A list of the edges in the DAG.')),
      ]),
      Language: v.intersect([
        LanguageSchema,
        v.pipe(
          v.any(),
          v.description('The programming language of the resulting code from the DAG.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateScriptRequest' }),
)

export type CreateScriptRequest = v.InferOutput<typeof CreateScriptRequestSchema>

export const CreateSecurityConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name assigned to the new security configuration.')),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampValueSchema,
        v.pipe(
          v.any(),
          v.description('The time at which the new security configuration was created.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSecurityConfigurationResponse' }),
)

export type CreateSecurityConfigurationResponse = v.InferOutput<
  typeof CreateSecurityConfigurationResponseSchema
>

export const S3EncryptionModeSchema = v.pipe(
  v.picklist(['DISABLED', 'SSE-KMS', 'SSE-S3']),
  v.metadata({ ref: 'S3EncryptionMode' }),
)

export type S3EncryptionMode = v.InferOutput<typeof S3EncryptionModeSchema>

export const KmsKeyArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:aws:kms:.*/)),
  v.metadata({ ref: 'KmsKeyArn' }),
)

export type KmsKeyArn = v.InferOutput<typeof KmsKeyArnSchema>

export const S3EncryptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3EncryptionMode: v.intersect([
          S3EncryptionModeSchema,
          v.pipe(v.any(), v.description('The encryption mode to use for Amazon S3 data.')),
        ]),
        KmsKeyArn: v.intersect([
          KmsKeyArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the KMS key to be used to encrypt the data.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies how Amazon Simple Storage Service (Amazon S3) data should be encrypted.',
    ),
  ),
  v.metadata({ ref: 'S3Encryption' }),
)

export type S3Encryption = v.InferOutput<typeof S3EncryptionSchema>

export const S3EncryptionListSchema = v.pipe(
  v.array(S3EncryptionSchema),
  v.metadata({ ref: 'S3EncryptionList' }),
)

export type S3EncryptionList = v.InferOutput<typeof S3EncryptionListSchema>

export const CloudWatchEncryptionModeSchema = v.pipe(
  v.picklist(['DISABLED', 'SSE-KMS']),
  v.metadata({ ref: 'CloudWatchEncryptionMode' }),
)

export type CloudWatchEncryptionMode = v.InferOutput<typeof CloudWatchEncryptionModeSchema>

export const CloudWatchEncryptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudWatchEncryptionMode: v.intersect([
          CloudWatchEncryptionModeSchema,
          v.pipe(v.any(), v.description('The encryption mode to use for CloudWatch data.')),
        ]),
        KmsKeyArn: v.intersect([
          KmsKeyArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the KMS key to be used to encrypt the data.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies how Amazon CloudWatch data should be encrypted.'),
  ),
  v.metadata({ ref: 'CloudWatchEncryption' }),
)

export type CloudWatchEncryption = v.InferOutput<typeof CloudWatchEncryptionSchema>

export const JobBookmarksEncryptionModeSchema = v.pipe(
  v.picklist(['DISABLED', 'CSE-KMS']),
  v.metadata({ ref: 'JobBookmarksEncryptionMode' }),
)

export type JobBookmarksEncryptionMode = v.InferOutput<typeof JobBookmarksEncryptionModeSchema>

export const JobBookmarksEncryptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobBookmarksEncryptionMode: v.intersect([
          JobBookmarksEncryptionModeSchema,
          v.pipe(v.any(), v.description('The encryption mode to use for job bookmarks data.')),
        ]),
        KmsKeyArn: v.intersect([
          KmsKeyArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the KMS key to be used to encrypt the data.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies how job bookmark data should be encrypted.'),
  ),
  v.metadata({ ref: 'JobBookmarksEncryption' }),
)

export type JobBookmarksEncryption = v.InferOutput<typeof JobBookmarksEncryptionSchema>

export const EncryptionConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3Encryption: v.intersect([
          S3EncryptionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The encryption configuration for Amazon Simple Storage Service (Amazon S3) data.',
            ),
          ),
        ]),
        CloudWatchEncryption: v.intersect([
          CloudWatchEncryptionSchema,
          v.pipe(v.any(), v.description('The encryption configuration for Amazon CloudWatch.')),
        ]),
        JobBookmarksEncryption: v.intersect([
          JobBookmarksEncryptionSchema,
          v.pipe(v.any(), v.description('The encryption configuration for job bookmarks.')),
        ]),
      }),
    ),
    v.description('Specifies an encryption configuration.'),
  ),
  v.metadata({ ref: 'EncryptionConfiguration' }),
)

export type EncryptionConfiguration = v.InferOutput<typeof EncryptionConfigurationSchema>

export const CreateSecurityConfigurationRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name for the new security configuration.')),
    ]),
    EncryptionConfiguration: v.intersect([
      EncryptionConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The encryption configuration for the new security configuration.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateSecurityConfigurationRequest' }),
)

export type CreateSecurityConfigurationRequest = v.InferOutput<
  typeof CreateSecurityConfigurationRequestSchema
>

export const SessionStatusSchema = v.pipe(
  v.picklist(['PROVISIONING', 'READY', 'FAILED', 'TIMEOUT', 'STOPPING', 'STOPPED']),
  v.metadata({ ref: 'SessionStatus' }),
)

export type SessionStatus = v.InferOutput<typeof SessionStatusSchema>

export const OrchestrationRoleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws[^:]*:iam::[0-9]*:role\/.+/),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'OrchestrationRoleArn' }),
)

export type OrchestrationRoleArn = v.InferOutput<typeof OrchestrationRoleArnSchema>

export const SessionCommandSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the name of the SessionCommand. Can be 'glueetl' or 'gluestreaming'.",
            ),
          ),
        ]),
        PythonVersion: v.intersect([
          PythonVersionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the Python version. The Python version indicates the version supported for jobs of type Spark.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The <code>SessionCommand</code> that runs the job.'),
  ),
  v.metadata({ ref: 'SessionCommand' }),
)

export type SessionCommand = v.InferOutput<typeof SessionCommandSchema>

export const OrchestrationArgumentsValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
  v.metadata({ ref: 'OrchestrationArgumentsValue' }),
)

export type OrchestrationArgumentsValue = v.InferOutput<typeof OrchestrationArgumentsValueSchema>

export const OrchestrationArgumentsMapSchema = v.pipe(
  v.record(v.string(), OrchestrationArgumentsValueSchema),
  v.metadata({ ref: 'OrchestrationArgumentsMap' }),
)

export type OrchestrationArgumentsMap = v.InferOutput<typeof OrchestrationArgumentsMapSchema>

export const DoubleValueSchema = v.pipe(v.number(), v.metadata({ ref: 'DoubleValue' }))

export type DoubleValue = v.InferOutput<typeof DoubleValueSchema>

export const SessionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The ID of the session.')),
        ]),
        CreatedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The time and date when the session was created.')),
        ]),
        Status: v.intersect([
          SessionStatusSchema,
          v.pipe(v.any(), v.description('The session status. ')),
        ]),
        ErrorMessage: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('The error message displayed during the session.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('The description of the session.')),
        ]),
        Role: v.intersect([
          OrchestrationRoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name or Amazon Resource Name (ARN) of the IAM role associated with the Session.',
            ),
          ),
        ]),
        Command: v.intersect([
          SessionCommandSchema,
          v.pipe(v.any(), v.description('The command object.See SessionCommand.')),
        ]),
        DefaultArguments: v.intersect([
          OrchestrationArgumentsMapSchema,
          v.pipe(v.any(), v.description('A map array of key-value pairs. Max is 75 pairs. ')),
        ]),
        Connections: v.intersect([
          ConnectionsListSchema,
          v.pipe(v.any(), v.description('The number of connections used for the session.')),
        ]),
        Progress: v.intersect([
          DoubleValueSchema,
          v.pipe(v.any(), v.description('The code execution progress of the session.')),
        ]),
        MaxCapacity: v.intersect([
          NullableDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of Glue data processing units (DPUs) that can be allocated when the job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB memory. ',
            ),
          ),
        ]),
        SecurityConfiguration: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the SecurityConfiguration structure to be used with the session.',
            ),
          ),
        ]),
        GlueVersion: v.intersect([
          GlueVersionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Glue version determines the versions of Apache Spark and Python that Glue supports. The GlueVersion must be greater than 2.0.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The period in which a remote Spark runtime environment is running.'),
  ),
  v.metadata({ ref: 'Session' }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const CreateSessionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Session: v.intersect([
        SessionSchema,
        v.pipe(v.any(), v.description('Returns the session object in the response.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSessionResponse' }),
)

export type CreateSessionResponse = v.InferOutput<typeof CreateSessionResponseSchema>

export const CreateSessionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The ID of the session request. ')),
      ]),
      Description: v.optional(
        v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('The description of the session. ')),
        ]),
      ),
      Role: v.intersect([
        OrchestrationRoleArnSchema,
        v.pipe(v.any(), v.description('The IAM Role ARN ')),
      ]),
      Command: v.intersect([
        SessionCommandSchema,
        v.pipe(v.any(), v.description('The <code>SessionCommand</code> that runs the job. ')),
      ]),
      Timeout: v.optional(
        v.intersect([
          TimeoutSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The number of minutes before session times out. Default for Spark ETL jobs is 48 hours (2880 minutes), the maximum session lifetime for this job type. Consult the documentation for other job types. ',
            ),
          ),
        ]),
      ),
      IdleTimeout: v.optional(
        v.intersect([
          TimeoutSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The number of minutes when idle before session times out. Default for Spark ETL jobs is value of Timeout. Consult the documentation for other job types. ',
            ),
          ),
        ]),
      ),
      DefaultArguments: v.optional(
        v.intersect([
          OrchestrationArgumentsMapSchema,
          v.pipe(v.any(), v.description('A map array of key-value pairs. Max is 75 pairs. ')),
        ]),
      ),
      Connections: v.optional(
        v.intersect([
          ConnectionsListSchema,
          v.pipe(v.any(), v.description('The number of connections to use for the session. ')),
        ]),
      ),
      MaxCapacity: v.optional(
        v.intersect([
          NullableDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of Glue data processing units (DPUs) that can be allocated when the job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB memory. ',
            ),
          ),
        ]),
      ),
      NumberOfWorkers: v.optional(
        v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of workers of a defined <code>WorkerType</code> to use for the session. ',
            ),
          ),
        ]),
      ),
      WorkerType: v.optional(
        v.intersect([
          WorkerTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, or G.8X for Spark jobs. Accepts the value Z.2X for Ray notebooks.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      SecurityConfiguration: v.optional(
        v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the SecurityConfiguration structure to be used with the session ',
            ),
          ),
        ]),
      ),
      GlueVersion: v.optional(
        v.intersect([
          GlueVersionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Glue version determines the versions of Apache Spark and Python that Glue supports. The GlueVersion must be greater than 2.0. ',
            ),
          ),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          TagsMapSchema,
          v.pipe(
            v.any(),
            v.description('The map of key value pairs (tags) belonging to the session.'),
          ),
        ]),
      ),
      RequestOrigin: v.optional(
        v.intersect([
          OrchestrationNameStringSchema,
          v.pipe(v.any(), v.description('The origin of the request. ')),
        ]),
      ),
    }),
    v.description('Request to create a new session.'),
  ),
  v.metadata({ ref: 'CreateSessionRequest' }),
)

export type CreateSessionRequest = v.InferOutput<typeof CreateSessionRequestSchema>

export const CreateTableResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateTableResponse' }),
)

export type CreateTableResponse = v.InferOutput<typeof CreateTableResponseSchema>

export const NonNegativeIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'NonNegativeInteger' }),
)

export type NonNegativeInteger = v.InferOutput<typeof NonNegativeIntegerSchema>

export const ViewTextStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(409600)),
  v.metadata({ ref: 'ViewTextString' }),
)

export type ViewTextString = v.InferOutput<typeof ViewTextStringSchema>

export const TableTypeStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ ref: 'TableTypeString' }),
)

export type TableTypeString = v.InferOutput<typeof TableTypeStringSchema>

export const TableIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CatalogId: v.intersect([
          CatalogIdStringSchema,
          v.pipe(v.any(), v.description('The ID of the Data Catalog in which the table resides.')),
        ]),
        DatabaseName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the catalog database that contains the target table.'),
          ),
        ]),
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the target table.')),
        ]),
        Region: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('Region of the target table.')),
        ]),
      }),
    ),
    v.description('A structure that describes a target table for resource linking.'),
  ),
  v.metadata({ ref: 'TableIdentifier' }),
)

export type TableIdentifier = v.InferOutput<typeof TableIdentifierSchema>

export const TableInputSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The table name. For Hive compatibility, this is folded to lowercase when it is stored.',
          ),
        ),
      ]),
      Description: v.optional(
        v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A description of the table.')),
        ]),
      ),
      Owner: v.optional(
        v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The table owner. Included for Apache Hive compatibility. Not used in the normal course of Glue operations.',
            ),
          ),
        ]),
      ),
      LastAccessTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The last time that the table was accessed.')),
        ]),
      ),
      LastAnalyzedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The last time that column statistics were computed for this table.'),
          ),
        ]),
      ),
      Retention: v.optional(
        v.intersect([
          NonNegativeIntegerSchema,
          v.pipe(v.any(), v.description('The retention time for this table.')),
        ]),
      ),
      StorageDescriptor: v.optional(
        v.intersect([
          StorageDescriptorSchema,
          v.pipe(
            v.any(),
            v.description(
              'A storage descriptor containing information about the physical storage of this table.',
            ),
          ),
        ]),
      ),
      PartitionKeys: v.optional(
        v.intersect([
          ColumnListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of columns by which the table is partitioned. Only primitive types are supported as partition keys.</p> <p>When you create a table used by Amazon Athena, and you do not specify any <code>partitionKeys</code>, you must at least set the value of <code>partitionKeys</code> to an empty list. For example:</p> <p> <code>"PartitionKeys": []</code> </p>',
            ),
          ),
        ]),
      ),
      ViewOriginalText: v.optional(
        v.intersect([
          ViewTextStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Included for Apache Hive compatibility. Not used in the normal course of Glue operations. If the table is a <code>VIRTUAL_VIEW</code>, certain Athena configuration encoded in base64.',
            ),
          ),
        ]),
      ),
      ViewExpandedText: v.optional(
        v.intersect([
          ViewTextStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Included for Apache Hive compatibility. Not used in the normal course of Glue operations.',
            ),
          ),
        ]),
      ),
      TableType: v.optional(
        v.intersect([
          TableTypeStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of this table. Glue will create tables with the <code>EXTERNAL_TABLE</code> type. Other services, such as Athena, may create tables with additional table types. </p> <p>Glue related table types:</p> <dl> <dt>EXTERNAL_TABLE</dt> <dd> <p>Hive compatible attribute - indicates a non-Hive managed table.</p> </dd> <dt>GOVERNED</dt> <dd> <p>Used by Lake Formation. The Glue Data Catalog understands <code>GOVERNED</code>.</p> </dd> </dl>',
            ),
          ),
        ]),
      ),
      Parameters: v.optional(
        v.intersect([
          ParametersMapSchema,
          v.pipe(
            v.any(),
            v.description('These key-value pairs define properties associated with the table.'),
          ),
        ]),
      ),
      TargetTable: v.optional(
        v.intersect([
          TableIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>TableIdentifier</code> structure that describes a target table for resource linking.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A structure used to define a table.'),
  ),
  v.metadata({ ref: 'TableInput' }),
)

export type TableInput = v.InferOutput<typeof TableInputSchema>

export const PartitionIndexListSchema = v.pipe(
  v.pipe(v.array(PartitionIndexSchema), v.maxLength(3)),
  v.metadata({ ref: 'PartitionIndexList' }),
)

export type PartitionIndexList = v.InferOutput<typeof PartitionIndexListSchema>

export const MetadataOperationSchema = v.pipe(
  v.literal('CREATE'),
  v.metadata({ ref: 'MetadataOperation' }),
)

export type MetadataOperation = v.InferOutput<typeof MetadataOperationSchema>

export const IcebergInputSchema = v.pipe(
  v.pipe(
    v.object({
      MetadataOperation: v.intersect([
        MetadataOperationSchema,
        v.pipe(
          v.any(),
          v.description('A required metadata operation. Can only be set to <code>CREATE</code>.'),
        ),
      ]),
      Version: v.optional(
        v.intersect([
          VersionStringSchema,
          v.pipe(v.any(), v.description('The table version for the Iceberg table. Defaults to 2.')),
        ]),
      ),
    }),
    v.description(
      'A structure that defines an Apache Iceberg metadata table to create in the catalog.',
    ),
  ),
  v.metadata({ ref: 'IcebergInput' }),
)

export type IcebergInput = v.InferOutput<typeof IcebergInputSchema>

export const OpenTableFormatInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IcebergInput: v.intersect([
          IcebergInputSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies an <code>IcebergInput</code> structure that defines an Apache Iceberg metadata table.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A structure representing an open format table.'),
  ),
  v.metadata({ ref: 'OpenTableFormatInput' }),
)

export type OpenTableFormatInput = v.InferOutput<typeof OpenTableFormatInputSchema>

export const CreateTableRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog in which to create the <code>Table</code>. If none is supplied, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The catalog database in which to create the new table. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    TableInput: v.intersect([
      TableInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>TableInput</code> object that defines the metadata table to create in the catalog.',
        ),
      ),
    ]),
    PartitionIndexes: v.optional(
      v.intersect([
        PartitionIndexListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of partition indexes, <code>PartitionIndex</code> structures, to create in the table.',
          ),
        ),
      ]),
    ),
    TransactionId: v.optional(
      v.intersect([
        TransactionIdStringSchema,
        v.pipe(v.any(), v.description('The ID of the transaction.')),
      ]),
    ),
    OpenTableFormatInput: v.optional(
      v.intersect([
        OpenTableFormatInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies an <code>OpenTableFormatInput</code> structure when creating an open format table.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateTableRequest' }),
)

export type CreateTableRequest = v.InferOutput<typeof CreateTableRequestSchema>

export const CreateTriggerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the trigger.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateTriggerResponse' }),
)

export type CreateTriggerResponse = v.InferOutput<typeof CreateTriggerResponseSchema>

export const CreateTriggerRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the trigger.')),
    ]),
    WorkflowName: v.optional(
      v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the workflow associated with the trigger.')),
      ]),
    ),
    Type: v.intersect([
      TriggerTypeSchema,
      v.pipe(v.any(), v.description('The type of the new trigger.')),
    ]),
    Schedule: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.</p> <p>This field is required when the trigger type is SCHEDULED.</p>',
          ),
        ),
      ]),
    ),
    Predicate: v.optional(
      v.intersect([
        PredicateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A predicate to specify when the new trigger should fire.</p> <p>This field is required when the trigger type is <code>CONDITIONAL</code>.</p>',
          ),
        ),
      ]),
    ),
    Actions: v.intersect([
      ActionListSchema,
      v.pipe(v.any(), v.description('The actions initiated by this trigger when it fires.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('A description of the new trigger.')),
      ]),
    ),
    StartOnCreation: v.optional(
      v.intersect([
        BooleanValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>true</code> to start <code>SCHEDULED</code> and <code>CONDITIONAL</code> triggers when created. True is not supported for <code>ON_DEMAND</code> triggers.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to use with this trigger. You may use tags to limit access to the trigger. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide. ',
          ),
        ),
      ]),
    ),
    EventBatchingCondition: v.optional(
      v.intersect([
        EventBatchingConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateTriggerRequest' }),
)

export type CreateTriggerRequest = v.InferOutput<typeof CreateTriggerRequestSchema>

export const CreateUserDefinedFunctionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateUserDefinedFunctionResponse' }),
)

export type CreateUserDefinedFunctionResponse = v.InferOutput<
  typeof CreateUserDefinedFunctionResponseSchema
>

export const PrincipalTypeSchema = v.pipe(
  v.picklist(['USER', 'ROLE', 'GROUP']),
  v.metadata({ ref: 'PrincipalType' }),
)

export type PrincipalType = v.InferOutput<typeof PrincipalTypeSchema>

export const ResourceTypeSchema = v.pipe(
  v.picklist(['JAR', 'FILE', 'ARCHIVE']),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ResourceUriSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description('The type of the resource.')),
        ]),
        Uri: v.intersect([
          URISchema,
          v.pipe(v.any(), v.description('The URI for accessing the resource.')),
        ]),
      }),
    ),
    v.description('The URIs for function resources.'),
  ),
  v.metadata({ ref: 'ResourceUri' }),
)

export type ResourceUri = v.InferOutput<typeof ResourceUriSchema>

export const ResourceUriListSchema = v.pipe(
  v.pipe(v.array(ResourceUriSchema), v.minLength(0), v.maxLength(1000)),
  v.metadata({ ref: 'ResourceUriList' }),
)

export type ResourceUriList = v.InferOutput<typeof ResourceUriListSchema>

export const UserDefinedFunctionInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FunctionName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the function.')),
        ]),
        ClassName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The Java class that contains the function code.')),
        ]),
        OwnerName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The owner of the function.')),
        ]),
        OwnerType: v.intersect([
          PrincipalTypeSchema,
          v.pipe(v.any(), v.description('The owner type.')),
        ]),
        ResourceUris: v.intersect([
          ResourceUriListSchema,
          v.pipe(v.any(), v.description('The resource URIs for the function.')),
        ]),
      }),
    ),
    v.description('A structure used to create or update a user-defined function.'),
  ),
  v.metadata({ ref: 'UserDefinedFunctionInput' }),
)

export type UserDefinedFunctionInput = v.InferOutput<typeof UserDefinedFunctionInputSchema>

export const CreateUserDefinedFunctionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog in which to create the function. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database in which to create the function.'),
      ),
    ]),
    FunctionInput: v.intersect([
      UserDefinedFunctionInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>FunctionInput</code> object that defines the function to create in the Data Catalog.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateUserDefinedFunctionRequest' }),
)

export type CreateUserDefinedFunctionRequest = v.InferOutput<
  typeof CreateUserDefinedFunctionRequestSchema
>

export const CreateWorkflowResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the workflow which was provided as part of the request.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateWorkflowResponse' }),
)

export type CreateWorkflowResponse = v.InferOutput<typeof CreateWorkflowResponseSchema>

export const CreateWorkflowRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name to be assigned to the workflow. It should be unique within your account.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('A description of the workflow.')),
      ]),
    ),
    DefaultRunProperties: v.optional(
      v.intersect([
        WorkflowRunPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of properties to be used as part of each execution of the workflow.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('The tags to be used with this workflow.')),
      ]),
    ),
    MaxConcurrentRuns: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateWorkflowRequest' }),
)

export type CreateWorkflowRequest = v.InferOutput<typeof CreateWorkflowRequestSchema>

export const DeleteBlueprintResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('Returns the name of the blueprint that was deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteBlueprintResponse' }),
)

export type DeleteBlueprintResponse = v.InferOutput<typeof DeleteBlueprintResponseSchema>

export const DeleteBlueprintRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the blueprint to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteBlueprintRequest' }),
)

export type DeleteBlueprintRequest = v.InferOutput<typeof DeleteBlueprintRequestSchema>

export const DeleteClassifierResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteClassifierResponse' }),
)

export type DeleteClassifierResponse = v.InferOutput<typeof DeleteClassifierResponseSchema>

export const DeleteClassifierRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the classifier to remove.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteClassifierRequest' }),
)

export type DeleteClassifierRequest = v.InferOutput<typeof DeleteClassifierRequestSchema>

export const DeleteColumnStatisticsForPartitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteColumnStatisticsForPartitionResponse' }),
)

export type DeleteColumnStatisticsForPartitionResponse = v.InferOutput<
  typeof DeleteColumnStatisticsForPartitionResponseSchema
>

export const DeleteColumnStatisticsForPartitionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database where the partitions reside.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description("The name of the partitions' table.")),
    ]),
    PartitionValues: v.intersect([
      ValueStringListSchema,
      v.pipe(v.any(), v.description('A list of partition values identifying the partition.')),
    ]),
    ColumnName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the column.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteColumnStatisticsForPartitionRequest' }),
)

export type DeleteColumnStatisticsForPartitionRequest = v.InferOutput<
  typeof DeleteColumnStatisticsForPartitionRequestSchema
>

export const DeleteColumnStatisticsForTableResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteColumnStatisticsForTableResponse' }),
)

export type DeleteColumnStatisticsForTableResponse = v.InferOutput<
  typeof DeleteColumnStatisticsForTableResponseSchema
>

export const DeleteColumnStatisticsForTableRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database where the partitions reside.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description("The name of the partitions' table.")),
    ]),
    ColumnName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the column.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteColumnStatisticsForTableRequest' }),
)

export type DeleteColumnStatisticsForTableRequest = v.InferOutput<
  typeof DeleteColumnStatisticsForTableRequestSchema
>

export const DeleteConnectionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConnectionResponse' }),
)

export type DeleteConnectionResponse = v.InferOutput<typeof DeleteConnectionResponseSchema>

export const DeleteConnectionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    ConnectionName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the connection to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteConnectionRequest' }),
)

export type DeleteConnectionRequest = v.InferOutput<typeof DeleteConnectionRequestSchema>

export const DeleteCrawlerResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteCrawlerResponse' }),
)

export type DeleteCrawlerResponse = v.InferOutput<typeof DeleteCrawlerResponseSchema>

export const DeleteCrawlerRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the crawler to remove.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteCrawlerRequest' }),
)

export type DeleteCrawlerRequest = v.InferOutput<typeof DeleteCrawlerRequestSchema>

export const CrawlerRunningExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CrawlerRunningException' }),
)

export type CrawlerRunningException = v.InferOutput<typeof CrawlerRunningExceptionSchema>

export const SchedulerTransitioningExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SchedulerTransitioningException' }),
)

export type SchedulerTransitioningException = v.InferOutput<
  typeof SchedulerTransitioningExceptionSchema
>

export const DeleteCustomEntityTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the custom pattern you deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteCustomEntityTypeResponse' }),
)

export type DeleteCustomEntityTypeResponse = v.InferOutput<
  typeof DeleteCustomEntityTypeResponseSchema
>

export const DeleteCustomEntityTypeRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the custom pattern that you want to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteCustomEntityTypeRequest' }),
)

export type DeleteCustomEntityTypeRequest = v.InferOutput<
  typeof DeleteCustomEntityTypeRequestSchema
>

export const DeleteDataQualityRulesetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDataQualityRulesetResponse' }),
)

export type DeleteDataQualityRulesetResponse = v.InferOutput<
  typeof DeleteDataQualityRulesetResponseSchema
>

export const DeleteDataQualityRulesetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('A name for the data quality ruleset.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteDataQualityRulesetRequest' }),
)

export type DeleteDataQualityRulesetRequest = v.InferOutput<
  typeof DeleteDataQualityRulesetRequestSchema
>

export const DeleteDatabaseResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDatabaseResponse' }),
)

export type DeleteDatabaseResponse = v.InferOutput<typeof DeleteDatabaseResponseSchema>

export const DeleteDatabaseRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog in which the database resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the database to delete. For Hive compatibility, this must be all lowercase.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteDatabaseRequest' }),
)

export type DeleteDatabaseRequest = v.InferOutput<typeof DeleteDatabaseRequestSchema>

export const DeleteDevEndpointResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDevEndpointResponse' }),
)

export type DeleteDevEndpointResponse = v.InferOutput<typeof DeleteDevEndpointResponseSchema>

export const DeleteDevEndpointRequestSchema = v.pipe(
  v.object({
    EndpointName: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The name of the <code>DevEndpoint</code>.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteDevEndpointRequest' }),
)

export type DeleteDevEndpointRequest = v.InferOutput<typeof DeleteDevEndpointRequestSchema>

export const DeleteJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the job definition that was deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteJobResponse' }),
)

export type DeleteJobResponse = v.InferOutput<typeof DeleteJobResponseSchema>

export const DeleteJobRequestSchema = v.pipe(
  v.object({
    JobName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the job definition to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteJobRequest' }),
)

export type DeleteJobRequest = v.InferOutput<typeof DeleteJobRequestSchema>

export const DeleteMLTransformResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransformId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the transform that was deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteMLTransformResponse' }),
)

export type DeleteMLTransformResponse = v.InferOutput<typeof DeleteMLTransformResponseSchema>

export const DeleteMLTransformRequestSchema = v.pipe(
  v.object({
    TransformId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the transform to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteMLTransformRequest' }),
)

export type DeleteMLTransformRequest = v.InferOutput<typeof DeleteMLTransformRequestSchema>

export const DeletePartitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePartitionResponse' }),
)

export type DeletePartitionResponse = v.InferOutput<typeof DeletePartitionResponseSchema>

export const DeletePartitionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the partition to be deleted resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database in which the table in question resides.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the table that contains the partition to be deleted.'),
      ),
    ]),
    PartitionValues: v.intersect([
      ValueStringListSchema,
      v.pipe(v.any(), v.description('The values that define the partition.')),
    ]),
  }),
  v.metadata({ ref: 'DeletePartitionRequest' }),
)

export type DeletePartitionRequest = v.InferOutput<typeof DeletePartitionRequestSchema>

export const DeletePartitionIndexResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePartitionIndexResponse' }),
)

export type DeletePartitionIndexResponse = v.InferOutput<typeof DeletePartitionIndexResponseSchema>

export const DeletePartitionIndexRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(v.any(), v.description('The catalog ID where the table resides.')),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the name of a database from which you want to delete a partition index.',
        ),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the name of a table from which you want to delete a partition index.',
        ),
      ),
    ]),
    IndexName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the partition index to be deleted.')),
    ]),
  }),
  v.metadata({ ref: 'DeletePartitionIndexRequest' }),
)

export type DeletePartitionIndexRequest = v.InferOutput<typeof DeletePartitionIndexRequestSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const RegistryStatusSchema = v.pipe(
  v.picklist(['AVAILABLE', 'DELETING']),
  v.metadata({ ref: 'RegistryStatus' }),
)

export type RegistryStatus = v.InferOutput<typeof RegistryStatusSchema>

export const DeleteRegistryResponseSchema = v.pipe(
  v.partial(
    v.object({
      RegistryName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name of the registry being deleted.')),
      ]),
      RegistryArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the registry being deleted.'),
        ),
      ]),
      Status: v.intersect([
        RegistryStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the registry. A successful operation will return the <code>Deleting</code> status.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteRegistryResponse' }),
)

export type DeleteRegistryResponse = v.InferOutput<typeof DeleteRegistryResponseSchema>

export const DeleteRegistryInputSchema = v.pipe(
  v.object({
    RegistryId: v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteRegistryInput' }),
)

export type DeleteRegistryInput = v.InferOutput<typeof DeleteRegistryInputSchema>

export const DeleteResourcePolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourcePolicyResponse' }),
)

export type DeleteResourcePolicyResponse = v.InferOutput<typeof DeleteResourcePolicyResponseSchema>

export const DeleteResourcePolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      PolicyHashCondition: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The hash value returned when this policy was set.')),
      ]),
      ResourceArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the Glue resource for the resource policy to be deleted.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteResourcePolicyRequest' }),
)

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const ConditionCheckFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConditionCheckFailureException' }),
)

export type ConditionCheckFailureException = v.InferOutput<
  typeof ConditionCheckFailureExceptionSchema
>

export const DeleteSchemaResponseSchema = v.pipe(
  v.partial(
    v.object({
      SchemaArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the schema being deleted.'),
        ),
      ]),
      SchemaName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name of the schema being deleted.')),
      ]),
      Status: v.intersect([
        SchemaStatusSchema,
        v.pipe(v.any(), v.description('The status of the schema.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteSchemaResponse' }),
)

export type DeleteSchemaResponse = v.InferOutput<typeof DeleteSchemaResponseSchema>

export const DeleteSchemaInputSchema = v.pipe(
  v.object({
    SchemaId: v.intersect([
      SchemaIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is a wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteSchemaInput' }),
)

export type DeleteSchemaInput = v.InferOutput<typeof DeleteSchemaInputSchema>

export const ErrorCodeStringSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorCodeString' }))

export type ErrorCodeString = v.InferOutput<typeof ErrorCodeStringSchema>

export const ErrorMessageStringSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ErrorMessageString' }),
)

export type ErrorMessageString = v.InferOutput<typeof ErrorMessageStringSchema>

export const ErrorDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([
          ErrorCodeStringSchema,
          v.pipe(v.any(), v.description('The error code for an error.')),
        ]),
        ErrorMessage: v.intersect([
          ErrorMessageStringSchema,
          v.pipe(v.any(), v.description('The error message for an error.')),
        ]),
      }),
    ),
    v.description('An object containing error details.'),
  ),
  v.metadata({ ref: 'ErrorDetails' }),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const SchemaVersionErrorItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        VersionNumber: v.intersect([
          VersionLongNumberSchema,
          v.pipe(v.any(), v.description('The version number of the schema.')),
        ]),
        ErrorDetails: v.intersect([
          ErrorDetailsSchema,
          v.pipe(v.any(), v.description('The details of the error for the schema version.')),
        ]),
      }),
    ),
    v.description(
      'An object that contains the error details for an operation on a schema version.',
    ),
  ),
  v.metadata({ ref: 'SchemaVersionErrorItem' }),
)

export type SchemaVersionErrorItem = v.InferOutput<typeof SchemaVersionErrorItemSchema>

export const SchemaVersionErrorListSchema = v.pipe(
  v.array(SchemaVersionErrorItemSchema),
  v.metadata({ ref: 'SchemaVersionErrorList' }),
)

export type SchemaVersionErrorList = v.InferOutput<typeof SchemaVersionErrorListSchema>

export const DeleteSchemaVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      SchemaVersionErrors: v.intersect([
        SchemaVersionErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>SchemaVersionErrorItem</code> objects, each containing an error and schema version.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteSchemaVersionsResponse' }),
)

export type DeleteSchemaVersionsResponse = v.InferOutput<typeof DeleteSchemaVersionsResponseSchema>

export const VersionsStringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[1-9][0-9]*|[1-9][0-9]*-[1-9][0-9]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100000),
  ),
  v.metadata({ ref: 'VersionsString' }),
)

export type VersionsString = v.InferOutput<typeof VersionsStringSchema>

export const DeleteSchemaVersionsInputSchema = v.pipe(
  v.object({
    SchemaId: v.intersect([
      SchemaIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is a wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
        ),
      ),
    ]),
    Versions: v.intersect([
      VersionsStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A version range may be supplied which may be of the format:</p> <ul> <li> <p>a single version number, 5</p> </li> <li> <p>a range, 5-8 : deletes versions 5, 6, 7, 8</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteSchemaVersionsInput' }),
)

export type DeleteSchemaVersionsInput = v.InferOutput<typeof DeleteSchemaVersionsInputSchema>

export const DeleteSecurityConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSecurityConfigurationResponse' }),
)

export type DeleteSecurityConfigurationResponse = v.InferOutput<
  typeof DeleteSecurityConfigurationResponseSchema
>

export const DeleteSecurityConfigurationRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the security configuration to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteSecurityConfigurationRequest' }),
)

export type DeleteSecurityConfigurationRequest = v.InferOutput<
  typeof DeleteSecurityConfigurationRequestSchema
>

export const DeleteSessionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('Returns the ID of the deleted session.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteSessionResponse' }),
)

export type DeleteSessionResponse = v.InferOutput<typeof DeleteSessionResponseSchema>

export const DeleteSessionRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The ID of the session to be deleted.')),
    ]),
    RequestOrigin: v.optional(
      v.intersect([
        OrchestrationNameStringSchema,
        v.pipe(v.any(), v.description('The name of the origin of the delete session request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteSessionRequest' }),
)

export type DeleteSessionRequest = v.InferOutput<typeof DeleteSessionRequestSchema>

export const DeleteTableResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteTableResponse' }),
)

export type DeleteTableResponse = v.InferOutput<typeof DeleteTableResponseSchema>

export const DeleteTableRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the catalog database in which the table resides. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    Name: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the table to be deleted. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    TransactionId: v.optional(
      v.intersect([
        TransactionIdStringSchema,
        v.pipe(v.any(), v.description('The transaction ID at which to delete the table contents.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteTableRequest' }),
)

export type DeleteTableRequest = v.InferOutput<typeof DeleteTableRequestSchema>

export const DeleteTableVersionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteTableVersionResponse' }),
)

export type DeleteTableVersionResponse = v.InferOutput<typeof DeleteTableVersionResponseSchema>

export const DeleteTableVersionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the table. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    VersionId: v.intersect([
      VersionStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the table version to be deleted. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteTableVersionRequest' }),
)

export type DeleteTableVersionRequest = v.InferOutput<typeof DeleteTableVersionRequestSchema>

export const DeleteTriggerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the trigger that was deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteTriggerResponse' }),
)

export type DeleteTriggerResponse = v.InferOutput<typeof DeleteTriggerResponseSchema>

export const DeleteTriggerRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the trigger to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteTriggerRequest' }),
)

export type DeleteTriggerRequest = v.InferOutput<typeof DeleteTriggerRequestSchema>

export const DeleteUserDefinedFunctionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteUserDefinedFunctionResponse' }),
)

export type DeleteUserDefinedFunctionResponse = v.InferOutput<
  typeof DeleteUserDefinedFunctionResponseSchema
>

export const DeleteUserDefinedFunctionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the function to be deleted is located. If none is supplied, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database where the function is located.'),
      ),
    ]),
    FunctionName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the function definition to be deleted.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteUserDefinedFunctionRequest' }),
)

export type DeleteUserDefinedFunctionRequest = v.InferOutput<
  typeof DeleteUserDefinedFunctionRequestSchema
>

export const DeleteWorkflowResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('Name of the workflow specified in input.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteWorkflowResponse' }),
)

export type DeleteWorkflowResponse = v.InferOutput<typeof DeleteWorkflowResponseSchema>

export const DeleteWorkflowRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the workflow to be deleted.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteWorkflowRequest' }),
)

export type DeleteWorkflowRequest = v.InferOutput<typeof DeleteWorkflowRequestSchema>

export const GetBlueprintResponseSchema = v.pipe(
  v.partial(
    v.object({
      Blueprint: v.intersect([
        BlueprintSchema,
        v.pipe(v.any(), v.description('Returns a <code>Blueprint</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBlueprintResponse' }),
)

export type GetBlueprintResponse = v.InferOutput<typeof GetBlueprintResponseSchema>

export const GetBlueprintRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the blueprint.')),
    ]),
    IncludeBlueprint: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether or not to include the blueprint in the response.'),
        ),
      ]),
    ),
    IncludeParameterSpec: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether or not to include the parameter specification.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetBlueprintRequest' }),
)

export type GetBlueprintRequest = v.InferOutput<typeof GetBlueprintRequestSchema>

export const BlueprintRunStateSchema = v.pipe(
  v.picklist(['RUNNING', 'SUCCEEDED', 'FAILED', 'ROLLING_BACK']),
  v.metadata({ ref: 'BlueprintRunState' }),
)

export type BlueprintRunState = v.InferOutput<typeof BlueprintRunStateSchema>

export const MessageStringSchema = v.pipe(v.string(), v.metadata({ ref: 'MessageString' }))

export type MessageString = v.InferOutput<typeof MessageStringSchema>

export const BlueprintParametersSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(131072)),
  v.metadata({ ref: 'BlueprintParameters' }),
)

export type BlueprintParameters = v.InferOutput<typeof BlueprintParametersSchema>

export const OrchestrationIAMRoleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws[^:]*:iam::[0-9]*:role\/.+/),
    v.minCodePoints(1),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'OrchestrationIAMRoleArn' }),
)

export type OrchestrationIAMRoleArn = v.InferOutput<typeof OrchestrationIAMRoleArnSchema>

export const BlueprintRunSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BlueprintName: v.intersect([
          OrchestrationNameStringSchema,
          v.pipe(v.any(), v.description('The name of the blueprint.')),
        ]),
        RunId: v.intersect([
          IdStringSchema,
          v.pipe(v.any(), v.description('The run ID for this blueprint run.')),
        ]),
        WorkflowName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a workflow that is created as a result of a successful blueprint run. If a blueprint run has an error, there will not be a workflow created.',
            ),
          ),
        ]),
        State: v.intersect([
          BlueprintRunStateSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The state of the blueprint run. Possible values are:</p> <ul> <li> <p>Running — The blueprint run is in progress.</p> </li> <li> <p>Succeeded — The blueprint run completed successfully.</p> </li> <li> <p>Failed — The blueprint run failed and rollback is complete.</p> </li> <li> <p>Rolling Back — The blueprint run failed and rollback is in progress.</p> </li> </ul>',
            ),
          ),
        ]),
        StartedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The date and time that the blueprint run started.')),
        ]),
        CompletedOn: v.intersect([
          TimestampValueSchema,
          v.pipe(v.any(), v.description('The date and time that the blueprint run completed.')),
        ]),
        ErrorMessage: v.intersect([
          MessageStringSchema,
          v.pipe(
            v.any(),
            v.description('Indicates any errors that are seen while running the blueprint.'),
          ),
        ]),
        RollbackErrorMessage: v.intersect([
          MessageStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If there are any errors while creating the entities of a workflow, we try to roll back the created entities until that point and delete them. This attribute indicates the errors seen while trying to delete the entities that are created.',
            ),
          ),
        ]),
        Parameters: v.intersect([
          BlueprintParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'The blueprint parameters as a string. You will have to provide a value for each key that is required from the parameter spec that is defined in the <code>Blueprint$ParameterSpec</code>.',
            ),
          ),
        ]),
        RoleArn: v.intersect([
          OrchestrationIAMRoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The role ARN. This role will be assumed by the Glue service and will be used to create the workflow and other entities of a workflow.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The details of a blueprint run.'),
  ),
  v.metadata({ ref: 'BlueprintRun' }),
)

export type BlueprintRun = v.InferOutput<typeof BlueprintRunSchema>

export const GetBlueprintRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      BlueprintRun: v.intersect([
        BlueprintRunSchema,
        v.pipe(v.any(), v.description('Returns a <code>BlueprintRun</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBlueprintRunResponse' }),
)

export type GetBlueprintRunResponse = v.InferOutput<typeof GetBlueprintRunResponseSchema>

export const GetBlueprintRunRequestSchema = v.pipe(
  v.object({
    BlueprintName: v.intersect([
      OrchestrationNameStringSchema,
      v.pipe(v.any(), v.description('The name of the blueprint.')),
    ]),
    RunId: v.intersect([
      IdStringSchema,
      v.pipe(v.any(), v.description('The run ID for the blueprint run you want to retrieve.')),
    ]),
  }),
  v.metadata({ ref: 'GetBlueprintRunRequest' }),
)

export type GetBlueprintRunRequest = v.InferOutput<typeof GetBlueprintRunRequestSchema>

export const BlueprintRunsSchema = v.pipe(
  v.array(BlueprintRunSchema),
  v.metadata({ ref: 'BlueprintRuns' }),
)

export type BlueprintRuns = v.InferOutput<typeof BlueprintRunsSchema>

export const GetBlueprintRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      BlueprintRuns: v.intersect([
        BlueprintRunsSchema,
        v.pipe(v.any(), v.description('Returns a list of <code>BlueprintRun</code> objects.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('A continuation token, if not all blueprint runs have been returned.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBlueprintRunsResponse' }),
)

export type GetBlueprintRunsResponse = v.InferOutput<typeof GetBlueprintRunsResponseSchema>

export const PageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'PageSize' }),
)

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const GetBlueprintRunsRequestSchema = v.pipe(
  v.object({
    BlueprintName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the blueprint.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation request.')),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of a list to return.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetBlueprintRunsRequest' }),
)

export type GetBlueprintRunsRequest = v.InferOutput<typeof GetBlueprintRunsRequestSchema>

export const CatalogImportStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ImportCompleted: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>True</code> if the migration has completed, or <code>False</code> otherwise.',
            ),
          ),
        ]),
        ImportTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that the migration was started.')),
        ]),
        ImportedBy: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the person who initiated the migration.')),
        ]),
      }),
    ),
    v.description('A structure containing migration status information.'),
  ),
  v.metadata({ ref: 'CatalogImportStatus' }),
)

export type CatalogImportStatus = v.InferOutput<typeof CatalogImportStatusSchema>

export const GetCatalogImportStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      ImportStatus: v.intersect([
        CatalogImportStatusSchema,
        v.pipe(v.any(), v.description('The status of the specified catalog migration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCatalogImportStatusResponse' }),
)

export type GetCatalogImportStatusResponse = v.InferOutput<
  typeof GetCatalogImportStatusResponseSchema
>

export const GetCatalogImportStatusRequestSchema = v.pipe(
  v.partial(
    v.object({
      CatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the catalog to migrate. Currently, this should be the Amazon Web Services account ID.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCatalogImportStatusRequest' }),
)

export type GetCatalogImportStatusRequest = v.InferOutput<
  typeof GetCatalogImportStatusRequestSchema
>

export const GrokClassifierSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the classifier.')),
      ]),
      Classification: v.intersect([
        ClassificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier of the data format that the classifier matches, such as Twitter, JSON, Omniture logs, and so on.',
          ),
        ),
      ]),
      CreationTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that this classifier was registered.')),
        ]),
      ),
      LastUpdated: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that this classifier was last updated.')),
        ]),
      ),
      Version: v.optional(
        v.intersect([
          VersionIdSchema,
          v.pipe(v.any(), v.description('The version of this classifier.')),
        ]),
      ),
      GrokPattern: v.intersect([
        GrokPatternSchema,
        v.pipe(
          v.any(),
          v.description(
            'The grok pattern applied to a data store by this classifier. For more information, see built-in patterns in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html">Writing Custom Classifiers</a>.',
          ),
        ),
      ]),
      CustomPatterns: v.optional(
        v.intersect([
          CustomPatternsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional custom grok patterns defined by this classifier. For more information, see custom patterns in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html">Writing Custom Classifiers</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A classifier that uses <code>grok</code> patterns.'),
  ),
  v.metadata({ ref: 'GrokClassifier' }),
)

export type GrokClassifier = v.InferOutput<typeof GrokClassifierSchema>

export const XMLClassifierSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the classifier.')),
      ]),
      Classification: v.intersect([
        ClassificationSchema,
        v.pipe(
          v.any(),
          v.description('An identifier of the data format that the classifier matches.'),
        ),
      ]),
      CreationTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that this classifier was registered.')),
        ]),
      ),
      LastUpdated: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that this classifier was last updated.')),
        ]),
      ),
      Version: v.optional(
        v.intersect([
          VersionIdSchema,
          v.pipe(v.any(), v.description('The version of this classifier.')),
        ]),
      ),
      RowTag: v.optional(
        v.intersect([
          RowTagSchema,
          v.pipe(
            v.any(),
            v.description(
              'The XML tag designating the element that contains each record in an XML document being parsed. This can\'t identify a self-closing element (closed by <code>/&gt;</code>). An empty row element that contains only attributes can be parsed as long as it ends with a closing tag (for example, <code>&lt;row item_a="A" item_b="B"&gt;&lt;/row&gt;</code> is okay, but <code>&lt;row item_a="A" item_b="B" /&gt;</code> is not).',
            ),
          ),
        ]),
      ),
    }),
    v.description('A classifier for <code>XML</code> content.'),
  ),
  v.metadata({ ref: 'XMLClassifier' }),
)

export type XMLClassifier = v.InferOutput<typeof XMLClassifierSchema>

export const JsonClassifierSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the classifier.')),
      ]),
      CreationTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that this classifier was registered.')),
        ]),
      ),
      LastUpdated: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that this classifier was last updated.')),
        ]),
      ),
      Version: v.optional(
        v.intersect([
          VersionIdSchema,
          v.pipe(v.any(), v.description('The version of this classifier.')),
        ]),
      ),
      JsonPath: v.intersect([
        JsonPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>JsonPath</code> string defining the JSON data for the classifier to classify. Glue supports a subset of JsonPath, as described in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html#custom-classifier-json">Writing JsonPath Custom Classifiers</a>.',
          ),
        ),
      ]),
    }),
    v.description('A classifier for <code>JSON</code> content.'),
  ),
  v.metadata({ ref: 'JsonClassifier' }),
)

export type JsonClassifier = v.InferOutput<typeof JsonClassifierSchema>

export const CsvClassifierSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the classifier.')),
      ]),
      CreationTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that this classifier was registered.')),
        ]),
      ),
      LastUpdated: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that this classifier was last updated.')),
        ]),
      ),
      Version: v.optional(
        v.intersect([
          VersionIdSchema,
          v.pipe(v.any(), v.description('The version of this classifier.')),
        ]),
      ),
      Delimiter: v.optional(
        v.intersect([
          CsvColumnDelimiterSchema,
          v.pipe(
            v.any(),
            v.description('A custom symbol to denote what separates each column entry in the row.'),
          ),
        ]),
      ),
      QuoteSymbol: v.optional(
        v.intersect([
          CsvQuoteSymbolSchema,
          v.pipe(
            v.any(),
            v.description(
              'A custom symbol to denote what combines content into a single column value. It must be different from the column delimiter.',
            ),
          ),
        ]),
      ),
      ContainsHeader: v.optional(
        v.intersect([
          CsvHeaderOptionSchema,
          v.pipe(v.any(), v.description('Indicates whether the CSV file contains a header.')),
        ]),
      ),
      Header: v.optional(
        v.intersect([
          CsvHeaderSchema,
          v.pipe(v.any(), v.description('A list of strings representing column names.')),
        ]),
      ),
      DisableValueTrimming: v.optional(
        v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies not to trim values before identifying the type of column values. The default value is <code>true</code>.',
            ),
          ),
        ]),
      ),
      AllowSingleColumn: v.optional(
        v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Enables the processing of files that contain only one column.'),
          ),
        ]),
      ),
      CustomDatatypeConfigured: v.optional(
        v.intersect([
          NullableBooleanSchema,
          v.pipe(v.any(), v.description('Enables the custom datatype to be configured.')),
        ]),
      ),
      CustomDatatypes: v.optional(
        v.intersect([
          CustomDatatypesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of custom datatypes including "BINARY", "BOOLEAN", "DATE", "DECIMAL", "DOUBLE", "FLOAT", "INT", "LONG", "SHORT", "STRING", "TIMESTAMP".',
            ),
          ),
        ]),
      ),
    }),
    v.description('A classifier for custom <code>CSV</code> content.'),
  ),
  v.metadata({ ref: 'CsvClassifier' }),
)

export type CsvClassifier = v.InferOutput<typeof CsvClassifierSchema>

export const ClassifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GrokClassifier: v.intersect([
          GrokClassifierSchema,
          v.pipe(v.any(), v.description('A classifier that uses <code>grok</code>.')),
        ]),
        XMLClassifier: v.intersect([
          XMLClassifierSchema,
          v.pipe(v.any(), v.description('A classifier for XML content.')),
        ]),
        JsonClassifier: v.intersect([
          JsonClassifierSchema,
          v.pipe(v.any(), v.description('A classifier for JSON content.')),
        ]),
        CsvClassifier: v.intersect([
          CsvClassifierSchema,
          v.pipe(v.any(), v.description('A classifier for comma-separated values (CSV).')),
        ]),
      }),
    ),
    v.description(
      '<p>Classifiers are triggered during a crawl task. A classifier checks whether a given file is in a format it can handle. If it is, the classifier creates a schema in the form of a <code>StructType</code> object that matches that data format.</p> <p>You can use the standard classifiers that Glue provides, or you can write your own classifiers to best categorize your data sources and specify the appropriate schemas to use for them. A classifier can be a <code>grok</code> classifier, an <code>XML</code> classifier, a <code>JSON</code> classifier, or a custom <code>CSV</code> classifier, as specified in one of the fields in the <code>Classifier</code> object.</p>',
    ),
  ),
  v.metadata({ ref: 'Classifier' }),
)

export type Classifier = v.InferOutput<typeof ClassifierSchema>

export const GetClassifierResponseSchema = v.pipe(
  v.partial(
    v.object({
      Classifier: v.intersect([
        ClassifierSchema,
        v.pipe(v.any(), v.description('The requested classifier.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetClassifierResponse' }),
)

export type GetClassifierResponse = v.InferOutput<typeof GetClassifierResponseSchema>

export const GetClassifierRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the classifier to retrieve.')),
    ]),
  }),
  v.metadata({ ref: 'GetClassifierRequest' }),
)

export type GetClassifierRequest = v.InferOutput<typeof GetClassifierRequestSchema>

export const ClassifierListSchema = v.pipe(
  v.array(ClassifierSchema),
  v.metadata({ ref: 'ClassifierList' }),
)

export type ClassifierList = v.InferOutput<typeof ClassifierListSchema>

export const TokenSchema = v.pipe(v.string(), v.metadata({ ref: 'Token' }))

export type Token = v.InferOutput<typeof TokenSchema>

export const GetClassifiersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Classifiers: v.intersect([
        ClassifierListSchema,
        v.pipe(v.any(), v.description('The requested list of classifier objects.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A continuation token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetClassifiersResponse' }),
)

export type GetClassifiersResponse = v.InferOutput<typeof GetClassifiersResponseSchema>

export const GetClassifiersRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The size of the list to return (optional).')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('An optional continuation token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetClassifiersRequest' }),
)

export type GetClassifiersRequest = v.InferOutput<typeof GetClassifiersRequestSchema>

export const TypeStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20000)),
  v.metadata({ ref: 'TypeString' }),
)

export type TypeString = v.InferOutput<typeof TypeStringSchema>

export const ColumnStatisticsTypeSchema = v.pipe(
  v.picklist(['BOOLEAN', 'DATE', 'DECIMAL', 'DOUBLE', 'LONG', 'STRING', 'BINARY']),
  v.metadata({ ref: 'ColumnStatisticsType' }),
)

export type ColumnStatisticsType = v.InferOutput<typeof ColumnStatisticsTypeSchema>

export const NonNegativeLongSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'NonNegativeLong' }),
)

export type NonNegativeLong = v.InferOutput<typeof NonNegativeLongSchema>

export const BooleanColumnStatisticsDataSchema = v.pipe(
  v.pipe(
    v.object({
      NumberOfTrues: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of true values in the column.')),
      ]),
      NumberOfFalses: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of false values in the column.')),
      ]),
      NumberOfNulls: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of null values in the column.')),
      ]),
    }),
    v.description('Defines column statistics supported for Boolean data columns.'),
  ),
  v.metadata({ ref: 'BooleanColumnStatisticsData' }),
)

export type BooleanColumnStatisticsData = v.InferOutput<typeof BooleanColumnStatisticsDataSchema>

export const DateColumnStatisticsDataSchema = v.pipe(
  v.pipe(
    v.object({
      MinimumValue: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The lowest value in the column.')),
        ]),
      ),
      MaximumValue: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The highest value in the column.')),
        ]),
      ),
      NumberOfNulls: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of null values in the column.')),
      ]),
      NumberOfDistinctValues: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of distinct values in a column.')),
      ]),
    }),
    v.description('Defines column statistics supported for timestamp data columns.'),
  ),
  v.metadata({ ref: 'DateColumnStatisticsData' }),
)

export type DateColumnStatisticsData = v.InferOutput<typeof DateColumnStatisticsDataSchema>

export const BlobSchema = v.pipe(v.string(), v.metadata({ ref: 'Blob' }))

export type Blob = v.InferOutput<typeof BlobSchema>

export const DecimalNumberSchema = v.pipe(
  v.pipe(
    v.object({
      UnscaledValue: v.intersect([
        BlobSchema,
        v.pipe(v.any(), v.description('The unscaled numeric value.')),
      ]),
      Scale: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The scale that determines where the decimal point falls in the unscaled value.',
          ),
        ),
      ]),
    }),
    v.description('Contains a numeric value in decimal format.'),
  ),
  v.metadata({ ref: 'DecimalNumber' }),
)

export type DecimalNumber = v.InferOutput<typeof DecimalNumberSchema>

export const DecimalColumnStatisticsDataSchema = v.pipe(
  v.pipe(
    v.object({
      MinimumValue: v.optional(
        v.intersect([
          DecimalNumberSchema,
          v.pipe(v.any(), v.description('The lowest value in the column.')),
        ]),
      ),
      MaximumValue: v.optional(
        v.intersect([
          DecimalNumberSchema,
          v.pipe(v.any(), v.description('The highest value in the column.')),
        ]),
      ),
      NumberOfNulls: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of null values in the column.')),
      ]),
      NumberOfDistinctValues: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of distinct values in a column.')),
      ]),
    }),
    v.description('Defines column statistics supported for fixed-point number data columns.'),
  ),
  v.metadata({ ref: 'DecimalColumnStatisticsData' }),
)

export type DecimalColumnStatisticsData = v.InferOutput<typeof DecimalColumnStatisticsDataSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'Double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const DoubleColumnStatisticsDataSchema = v.pipe(
  v.pipe(
    v.object({
      MinimumValue: v.optional(
        v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The lowest value in the column.')),
        ]),
      ),
      MaximumValue: v.optional(
        v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The highest value in the column.')),
        ]),
      ),
      NumberOfNulls: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of null values in the column.')),
      ]),
      NumberOfDistinctValues: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of distinct values in a column.')),
      ]),
    }),
    v.description('Defines column statistics supported for floating-point number data columns.'),
  ),
  v.metadata({ ref: 'DoubleColumnStatisticsData' }),
)

export type DoubleColumnStatisticsData = v.InferOutput<typeof DoubleColumnStatisticsDataSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const LongColumnStatisticsDataSchema = v.pipe(
  v.pipe(
    v.object({
      MinimumValue: v.optional(
        v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The lowest value in the column.')),
        ]),
      ),
      MaximumValue: v.optional(
        v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The highest value in the column.')),
        ]),
      ),
      NumberOfNulls: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of null values in the column.')),
      ]),
      NumberOfDistinctValues: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of distinct values in a column.')),
      ]),
    }),
    v.description('Defines column statistics supported for integer data columns.'),
  ),
  v.metadata({ ref: 'LongColumnStatisticsData' }),
)

export type LongColumnStatisticsData = v.InferOutput<typeof LongColumnStatisticsDataSchema>

export const NonNegativeDoubleSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0)),
  v.metadata({ ref: 'NonNegativeDouble' }),
)

export type NonNegativeDouble = v.InferOutput<typeof NonNegativeDoubleSchema>

export const StringColumnStatisticsDataSchema = v.pipe(
  v.pipe(
    v.object({
      MaximumLength: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The size of the longest string in the column.')),
      ]),
      AverageLength: v.intersect([
        NonNegativeDoubleSchema,
        v.pipe(v.any(), v.description('The average string length in the column.')),
      ]),
      NumberOfNulls: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of null values in the column.')),
      ]),
      NumberOfDistinctValues: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of distinct values in a column.')),
      ]),
    }),
    v.description('Defines column statistics supported for character sequence data values.'),
  ),
  v.metadata({ ref: 'StringColumnStatisticsData' }),
)

export type StringColumnStatisticsData = v.InferOutput<typeof StringColumnStatisticsDataSchema>

export const BinaryColumnStatisticsDataSchema = v.pipe(
  v.pipe(
    v.object({
      MaximumLength: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The size of the longest bit sequence in the column.')),
      ]),
      AverageLength: v.intersect([
        NonNegativeDoubleSchema,
        v.pipe(v.any(), v.description('The average bit sequence length in the column.')),
      ]),
      NumberOfNulls: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The number of null values in the column.')),
      ]),
    }),
    v.description('Defines column statistics supported for bit sequence data values.'),
  ),
  v.metadata({ ref: 'BinaryColumnStatisticsData' }),
)

export type BinaryColumnStatisticsData = v.InferOutput<typeof BinaryColumnStatisticsDataSchema>

export const ColumnStatisticsDataSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        ColumnStatisticsTypeSchema,
        v.pipe(v.any(), v.description('The type of column statistics data.')),
      ]),
      BooleanColumnStatisticsData: v.optional(
        v.intersect([
          BooleanColumnStatisticsDataSchema,
          v.pipe(v.any(), v.description('Boolean column statistics data.')),
        ]),
      ),
      DateColumnStatisticsData: v.optional(
        v.intersect([
          DateColumnStatisticsDataSchema,
          v.pipe(v.any(), v.description('Date column statistics data.')),
        ]),
      ),
      DecimalColumnStatisticsData: v.optional(
        v.intersect([
          DecimalColumnStatisticsDataSchema,
          v.pipe(
            v.any(),
            v.description(
              " Decimal column statistics data. UnscaledValues within are Base64-encoded binary objects storing big-endian, two's complement representations of the decimal's unscaled value. ",
            ),
          ),
        ]),
      ),
      DoubleColumnStatisticsData: v.optional(
        v.intersect([
          DoubleColumnStatisticsDataSchema,
          v.pipe(v.any(), v.description('Double column statistics data.')),
        ]),
      ),
      LongColumnStatisticsData: v.optional(
        v.intersect([
          LongColumnStatisticsDataSchema,
          v.pipe(v.any(), v.description('Long column statistics data.')),
        ]),
      ),
      StringColumnStatisticsData: v.optional(
        v.intersect([
          StringColumnStatisticsDataSchema,
          v.pipe(v.any(), v.description('String column statistics data.')),
        ]),
      ),
      BinaryColumnStatisticsData: v.optional(
        v.intersect([
          BinaryColumnStatisticsDataSchema,
          v.pipe(v.any(), v.description('Binary column statistics data.')),
        ]),
      ),
    }),
    v.description(
      'Contains the individual types of column statistics data. Only one data object should be set and indicated by the <code>Type</code> attribute.',
    ),
  ),
  v.metadata({ ref: 'ColumnStatisticsData' }),
)

export type ColumnStatisticsData = v.InferOutput<typeof ColumnStatisticsDataSchema>

export const ColumnStatisticsSchema = v.pipe(
  v.pipe(
    v.object({
      ColumnName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('Name of column which statistics belong to.')),
      ]),
      ColumnType: v.intersect([
        TypeStringSchema,
        v.pipe(v.any(), v.description('The data type of the column.')),
      ]),
      AnalyzedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp of when column statistics were generated.')),
      ]),
      StatisticsData: v.intersect([
        ColumnStatisticsDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>ColumnStatisticData</code> object that contains the statistics data values.',
          ),
        ),
      ]),
    }),
    v.description('Represents the generated column-level statistics for a table or partition.'),
  ),
  v.metadata({ ref: 'ColumnStatistics' }),
)

export type ColumnStatistics = v.InferOutput<typeof ColumnStatisticsSchema>

export const ColumnStatisticsListSchema = v.pipe(
  v.array(ColumnStatisticsSchema),
  v.metadata({ ref: 'ColumnStatisticsList' }),
)

export type ColumnStatisticsList = v.InferOutput<typeof ColumnStatisticsListSchema>

export const ColumnErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ColumnName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the column that failed.')),
        ]),
        Error: v.intersect([
          ErrorDetailSchema,
          v.pipe(
            v.any(),
            v.description('An error message with the reason for the failure of an operation.'),
          ),
        ]),
      }),
    ),
    v.description('Encapsulates a column name that failed and the reason for failure.'),
  ),
  v.metadata({ ref: 'ColumnError' }),
)

export type ColumnError = v.InferOutput<typeof ColumnErrorSchema>

export const ColumnErrorsSchema = v.pipe(
  v.array(ColumnErrorSchema),
  v.metadata({ ref: 'ColumnErrors' }),
)

export type ColumnErrors = v.InferOutput<typeof ColumnErrorsSchema>

export const GetColumnStatisticsForPartitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      ColumnStatisticsList: v.intersect([
        ColumnStatisticsListSchema,
        v.pipe(v.any(), v.description('List of ColumnStatistics that failed to be retrieved.')),
      ]),
      Errors: v.intersect([
        ColumnErrorsSchema,
        v.pipe(v.any(), v.description('Error occurred during retrieving column statistics data.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetColumnStatisticsForPartitionResponse' }),
)

export type GetColumnStatisticsForPartitionResponse = v.InferOutput<
  typeof GetColumnStatisticsForPartitionResponseSchema
>

export const GetColumnNamesListSchema = v.pipe(
  v.pipe(v.array(NameStringSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'GetColumnNamesList' }),
)

export type GetColumnNamesList = v.InferOutput<typeof GetColumnNamesListSchema>

export const GetColumnStatisticsForPartitionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database where the partitions reside.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description("The name of the partitions' table.")),
    ]),
    PartitionValues: v.intersect([
      ValueStringListSchema,
      v.pipe(v.any(), v.description('A list of partition values identifying the partition.')),
    ]),
    ColumnNames: v.intersect([
      GetColumnNamesListSchema,
      v.pipe(v.any(), v.description('A list of the column names.')),
    ]),
  }),
  v.metadata({ ref: 'GetColumnStatisticsForPartitionRequest' }),
)

export type GetColumnStatisticsForPartitionRequest = v.InferOutput<
  typeof GetColumnStatisticsForPartitionRequestSchema
>

export const GetColumnStatisticsForTableResponseSchema = v.pipe(
  v.partial(
    v.object({
      ColumnStatisticsList: v.intersect([
        ColumnStatisticsListSchema,
        v.pipe(v.any(), v.description('List of ColumnStatistics.')),
      ]),
      Errors: v.intersect([
        ColumnErrorsSchema,
        v.pipe(v.any(), v.description('List of ColumnStatistics that failed to be retrieved.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetColumnStatisticsForTableResponse' }),
)

export type GetColumnStatisticsForTableResponse = v.InferOutput<
  typeof GetColumnStatisticsForTableResponseSchema
>

export const GetColumnStatisticsForTableRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database where the partitions reside.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description("The name of the partitions' table.")),
    ]),
    ColumnNames: v.intersect([
      GetColumnNamesListSchema,
      v.pipe(v.any(), v.description('A list of the column names.')),
    ]),
  }),
  v.metadata({ ref: 'GetColumnStatisticsForTableRequest' }),
)

export type GetColumnStatisticsForTableRequest = v.InferOutput<
  typeof GetColumnStatisticsForTableRequestSchema
>

export const ConnectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the connection definition.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('The description of the connection.')),
        ]),
        ConnectionType: v.intersect([
          ConnectionTypeSchema,
          v.pipe(
            v.any(),
            v.description('The type of the connection. Currently, SFTP is not supported.'),
          ),
        ]),
        MatchCriteria: v.intersect([
          MatchCriteriaSchema,
          v.pipe(
            v.any(),
            v.description('A list of criteria that can be used in selecting this connection.'),
          ),
        ]),
        ConnectionProperties: v.intersect([
          ConnectionPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>These key-value pairs define parameters for the connection:</p> <ul> <li> <p> <code>HOST</code> - The host URI: either the fully qualified domain name (FQDN) or the IPv4 address of the database host.</p> </li> <li> <p> <code>PORT</code> - The port number, between 1024 and 65535, of the port on which the database host is listening for database connections.</p> </li> <li> <p> <code>USER_NAME</code> - The name under which to log in to the database. The value string for <code>USER_NAME</code> is "<code>USERNAME</code>".</p> </li> <li> <p> <code>PASSWORD</code> - A password, if one is used, for the user name.</p> </li> <li> <p> <code>ENCRYPTED_PASSWORD</code> - When you enable connection password protection by setting <code>ConnectionPasswordEncryption</code> in the Data Catalog encryption settings, this field stores the encrypted password.</p> </li> <li> <p> <code>JDBC_DRIVER_JAR_URI</code> - The Amazon Simple Storage Service (Amazon S3) path of the JAR file that contains the JDBC driver to use.</p> </li> <li> <p> <code>JDBC_DRIVER_CLASS_NAME</code> - The class name of the JDBC driver to use.</p> </li> <li> <p> <code>JDBC_ENGINE</code> - The name of the JDBC engine to use.</p> </li> <li> <p> <code>JDBC_ENGINE_VERSION</code> - The version of the JDBC engine to use.</p> </li> <li> <p> <code>CONFIG_FILES</code> - (Reserved for future use.)</p> </li> <li> <p> <code>INSTANCE_ID</code> - The instance ID to use.</p> </li> <li> <p> <code>JDBC_CONNECTION_URL</code> - The URL for connecting to a JDBC data source.</p> </li> <li> <p> <code>JDBC_ENFORCE_SSL</code> - A Boolean string (true, false) specifying whether Secure Sockets Layer (SSL) with hostname matching is enforced for the JDBC connection on the client. The default is false.</p> </li> <li> <p> <code>CUSTOM_JDBC_CERT</code> - An Amazon S3 location specifying the customer\'s root certificate. Glue uses this root certificate to validate the customer’s certificate when connecting to the customer database. Glue only handles X.509 certificates. The certificate provided must be DER-encoded and supplied in Base64 encoding PEM format.</p> </li> <li> <p> <code>SKIP_CUSTOM_JDBC_CERT_VALIDATION</code> - By default, this is <code>false</code>. Glue validates the Signature algorithm and Subject Public Key Algorithm for the customer certificate. The only permitted algorithms for the Signature algorithm are SHA256withRSA, SHA384withRSA or SHA512withRSA. For the Subject Public Key Algorithm, the key length must be at least 2048. You can set the value of this property to <code>true</code> to skip Glue’s validation of the customer certificate.</p> </li> <li> <p> <code>CUSTOM_JDBC_CERT_STRING</code> - A custom JDBC certificate string which is used for domain match or distinguished name match to prevent a man-in-the-middle attack. In Oracle database, this is used as the <code>SSL_SERVER_CERT_DN</code>; in Microsoft SQL Server, this is used as the <code>hostNameInCertificate</code>.</p> </li> <li> <p> <code>CONNECTION_URL</code> - The URL for connecting to a general (non-JDBC) data source.</p> </li> <li> <p> <code>SECRET_ID</code> - The secret ID used for the secret manager of credentials.</p> </li> <li> <p> <code>CONNECTOR_URL</code> - The connector URL for a MARKETPLACE or CUSTOM connection.</p> </li> <li> <p> <code>CONNECTOR_TYPE</code> - The connector type for a MARKETPLACE or CUSTOM connection.</p> </li> <li> <p> <code>CONNECTOR_CLASS_NAME</code> - The connector class name for a MARKETPLACE or CUSTOM connection.</p> </li> <li> <p> <code>KAFKA_BOOTSTRAP_SERVERS</code> - A comma-separated list of host and port pairs that are the addresses of the Apache Kafka brokers in a Kafka cluster to which a Kafka client will connect to and bootstrap itself.</p> </li> <li> <p> <code>KAFKA_SSL_ENABLED</code> - Whether to enable or disable SSL on an Apache Kafka connection. Default value is "true".</p> </li> <li> <p> <code>KAFKA_CUSTOM_CERT</code> - The Amazon S3 URL for the private CA cert file (.pem format). The default is an empty string.</p> </li> <li> <p> <code>KAFKA_SKIP_CUSTOM_CERT_VALIDATION</code> - Whether to skip the validation of the CA cert file or not. Glue validates for three algorithms: SHA256withRSA, SHA384withRSA and SHA512withRSA. Default value is "false".</p> </li> <li> <p> <code>KAFKA_CLIENT_KEYSTORE</code> - The Amazon S3 location of the client keystore file for Kafka client side authentication (Optional).</p> </li> <li> <p> <code>KAFKA_CLIENT_KEYSTORE_PASSWORD</code> - The password to access the provided keystore (Optional).</p> </li> <li> <p> <code>KAFKA_CLIENT_KEY_PASSWORD</code> - A keystore can consist of multiple keys, so this is the password to access the client key to be used with the Kafka server side key (Optional).</p> </li> <li> <p> <code>ENCRYPTED_KAFKA_CLIENT_KEYSTORE_PASSWORD</code> - The encrypted version of the Kafka client keystore password (if the user has the Glue encrypt passwords setting selected).</p> </li> <li> <p> <code>ENCRYPTED_KAFKA_CLIENT_KEY_PASSWORD</code> - The encrypted version of the Kafka client key password (if the user has the Glue encrypt passwords setting selected).</p> </li> <li> <p> <code>KAFKA_SASL_MECHANISM</code> - <code>"SCRAM-SHA-512"</code>, <code>"GSSAPI"</code>, or <code>"AWS_MSK_IAM"</code>. These are the supported <a href="https://www.iana.org/assignments/sasl-mechanisms/sasl-mechanisms.xhtml">SASL Mechanisms</a>.</p> </li> <li> <p> <code>KAFKA_SASL_SCRAM_USERNAME</code> - A plaintext username used to authenticate with the "SCRAM-SHA-512" mechanism.</p> </li> <li> <p> <code>KAFKA_SASL_SCRAM_PASSWORD</code> - A plaintext password used to authenticate with the "SCRAM-SHA-512" mechanism.</p> </li> <li> <p> <code>ENCRYPTED_KAFKA_SASL_SCRAM_PASSWORD</code> - The encrypted version of the Kafka SASL SCRAM password (if the user has the Glue encrypt passwords setting selected).</p> </li> <li> <p> <code>KAFKA_SASL_SCRAM_SECRETS_ARN</code> - The Amazon Resource Name of a secret in Amazon Web Services Secrets Manager.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_KEYTAB</code> - The S3 location of a Kerberos <code>keytab</code> file. A keytab stores long-term keys for one or more principals. For more information, see <a href="https://web.mit.edu/kerberos/krb5-latest/doc/basic/keytab_def.html">MIT Kerberos Documentation: Keytab</a>.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_KRB5_CONF</code> - The S3 location of a Kerberos <code>krb5.conf</code> file. A krb5.conf stores Kerberos configuration information, such as the location of the KDC server. For more information, see <a href="https://web.mit.edu/kerberos/krb5-1.12/doc/admin/conf_files/krb5_conf.html">MIT Kerberos Documentation: krb5.conf</a>.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_SERVICE</code> - The Kerberos service name, as set with <code>sasl.kerberos.service.name</code> in your <a href="https://kafka.apache.org/documentation/#brokerconfigs_sasl.kerberos.service.name">Kafka Configuration</a>.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_PRINCIPAL</code> - The name of the Kerberos princial used by Glue. For more information, see <a href="https://kafka.apache.org/documentation/#security_sasl_kerberos_clientconfig">Kafka Documentation: Configuring Kafka Brokers</a>.</p> </li> </ul>',
            ),
          ),
        ]),
        PhysicalConnectionRequirements: v.intersect([
          PhysicalConnectionRequirementsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A map of physical connection requirements, such as virtual private cloud (VPC) and <code>SecurityGroup</code>, that are needed to make this connection successfully.',
            ),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that this connection definition was created.')),
        ]),
        LastUpdatedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The last time that this connection definition was updated.'),
          ),
        ]),
        LastUpdatedBy: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The user, group, or role that last updated this connection definition.'),
          ),
        ]),
      }),
    ),
    v.description('Defines a connection to a data source.'),
  ),
  v.metadata({ ref: 'Connection' }),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const GetConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Connection: v.intersect([
        ConnectionSchema,
        v.pipe(v.any(), v.description('The requested connection definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectionResponse' }),
)

export type GetConnectionResponse = v.InferOutput<typeof GetConnectionResponseSchema>

export const GetConnectionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the connection definition to retrieve.')),
    ]),
    HidePassword: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetConnectionRequest' }),
)

export type GetConnectionRequest = v.InferOutput<typeof GetConnectionRequestSchema>

export const ConnectionListSchema = v.pipe(
  v.array(ConnectionSchema),
  v.metadata({ ref: 'ConnectionList' }),
)

export type ConnectionList = v.InferOutput<typeof ConnectionListSchema>

export const GetConnectionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionList: v.intersect([
        ConnectionListSchema,
        v.pipe(v.any(), v.description('A list of requested connection definitions.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if the list of connections returned does not include the last of the filtered connections.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectionsResponse' }),
)

export type GetConnectionsResponse = v.InferOutput<typeof GetConnectionsResponseSchema>

export const GetConnectionsFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MatchCriteria: v.intersect([
          MatchCriteriaSchema,
          v.pipe(
            v.any(),
            v.description(
              'A criteria string that must match the criteria recorded in the connection definition for that connection definition to be returned.',
            ),
          ),
        ]),
        ConnectionType: v.intersect([
          ConnectionTypeSchema,
          v.pipe(
            v.any(),
            v.description('The type of connections to return. Currently, SFTP is not supported.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Filters the connection definitions that are returned by the <code>GetConnections</code> API operation.',
    ),
  ),
  v.metadata({ ref: 'GetConnectionsFilter' }),
)

export type GetConnectionsFilter = v.InferOutput<typeof GetConnectionsFilterSchema>

export const GetConnectionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      CatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
      Filter: v.intersect([
        GetConnectionsFilterSchema,
        v.pipe(v.any(), v.description('A filter that controls which connections are returned.')),
      ]),
      HidePassword: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of connections to return in one response.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectionsRequest' }),
)

export type GetConnectionsRequest = v.InferOutput<typeof GetConnectionsRequestSchema>

export const GetCrawlerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Crawler: v.intersect([
        CrawlerSchema,
        v.pipe(v.any(), v.description('The metadata for the specified crawler.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCrawlerResponse' }),
)

export type GetCrawlerResponse = v.InferOutput<typeof GetCrawlerResponseSchema>

export const GetCrawlerRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the crawler to retrieve metadata for.')),
    ]),
  }),
  v.metadata({ ref: 'GetCrawlerRequest' }),
)

export type GetCrawlerRequest = v.InferOutput<typeof GetCrawlerRequestSchema>

export const CrawlerMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CrawlerName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the crawler.')),
        ]),
        TimeLeftSeconds: v.intersect([
          NonNegativeDoubleSchema,
          v.pipe(v.any(), v.description('The estimated time left to complete a running crawl.')),
        ]),
        StillEstimating: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'True if the crawler is still estimating how long it will take to complete this run.',
            ),
          ),
        ]),
        LastRuntimeSeconds: v.intersect([
          NonNegativeDoubleSchema,
          v.pipe(
            v.any(),
            v.description("The duration of the crawler's most recent run, in seconds."),
          ),
        ]),
        MedianRuntimeSeconds: v.intersect([
          NonNegativeDoubleSchema,
          v.pipe(v.any(), v.description("The median duration of this crawler's runs, in seconds.")),
        ]),
        TablesCreated: v.intersect([
          NonNegativeIntegerSchema,
          v.pipe(v.any(), v.description('The number of tables created by this crawler.')),
        ]),
        TablesUpdated: v.intersect([
          NonNegativeIntegerSchema,
          v.pipe(v.any(), v.description('The number of tables updated by this crawler.')),
        ]),
        TablesDeleted: v.intersect([
          NonNegativeIntegerSchema,
          v.pipe(v.any(), v.description('The number of tables deleted by this crawler.')),
        ]),
      }),
    ),
    v.description('Metrics for a specified crawler.'),
  ),
  v.metadata({ ref: 'CrawlerMetrics' }),
)

export type CrawlerMetrics = v.InferOutput<typeof CrawlerMetricsSchema>

export const CrawlerMetricsListSchema = v.pipe(
  v.array(CrawlerMetricsSchema),
  v.metadata({ ref: 'CrawlerMetricsList' }),
)

export type CrawlerMetricsList = v.InferOutput<typeof CrawlerMetricsListSchema>

export const GetCrawlerMetricsResponseSchema = v.pipe(
  v.partial(
    v.object({
      CrawlerMetricsList: v.intersect([
        CrawlerMetricsListSchema,
        v.pipe(v.any(), v.description('A list of metrics for the specified crawler.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if the returned list does not contain the last metric available.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCrawlerMetricsResponse' }),
)

export type GetCrawlerMetricsResponse = v.InferOutput<typeof GetCrawlerMetricsResponseSchema>

export const GetCrawlerMetricsRequestSchema = v.pipe(
  v.partial(
    v.object({
      CrawlerNameList: v.intersect([
        CrawlerNameListSchema,
        v.pipe(
          v.any(),
          v.description('A list of the names of crawlers about which to retrieve metrics.'),
        ),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of a list to return.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCrawlerMetricsRequest' }),
)

export type GetCrawlerMetricsRequest = v.InferOutput<typeof GetCrawlerMetricsRequestSchema>

export const GetCrawlersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Crawlers: v.intersect([
        CrawlerListSchema,
        v.pipe(v.any(), v.description('A list of crawler metadata.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if the returned list has not reached the end of those defined in this customer account.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCrawlersResponse' }),
)

export type GetCrawlersResponse = v.InferOutput<typeof GetCrawlersResponseSchema>

export const GetCrawlersRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The number of crawlers to return on each call.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCrawlersRequest' }),
)

export type GetCrawlersRequest = v.InferOutput<typeof GetCrawlersRequestSchema>

export const GetCustomEntityTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the custom pattern that you retrieved.')),
      ]),
      RegexString: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A regular expression string that is used for detecting sensitive data in a custom pattern.',
          ),
        ),
      ]),
      ContextWords: v.intersect([
        ContextWordsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of context words if specified when you created the custom pattern. If none of these context words are found within the vicinity of the regular expression the data will not be detected as sensitive data.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCustomEntityTypeResponse' }),
)

export type GetCustomEntityTypeResponse = v.InferOutput<typeof GetCustomEntityTypeResponseSchema>

export const GetCustomEntityTypeRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the custom pattern that you want to retrieve.')),
    ]),
  }),
  v.metadata({ ref: 'GetCustomEntityTypeRequest' }),
)

export type GetCustomEntityTypeRequest = v.InferOutput<typeof GetCustomEntityTypeRequestSchema>

export const CatalogEncryptionModeSchema = v.pipe(
  v.picklist(['DISABLED', 'SSE-KMS']),
  v.metadata({ ref: 'CatalogEncryptionMode' }),
)

export type CatalogEncryptionMode = v.InferOutput<typeof CatalogEncryptionModeSchema>

export const EncryptionAtRestSchema = v.pipe(
  v.pipe(
    v.object({
      CatalogEncryptionMode: v.intersect([
        CatalogEncryptionModeSchema,
        v.pipe(
          v.any(),
          v.description('The encryption-at-rest mode for encrypting Data Catalog data.'),
        ),
      ]),
      SseAwsKmsKeyId: v.optional(
        v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The ID of the KMS key to use for encryption at rest.')),
        ]),
      ),
    }),
    v.description('Specifies the encryption-at-rest configuration for the Data Catalog.'),
  ),
  v.metadata({ ref: 'EncryptionAtRest' }),
)

export type EncryptionAtRest = v.InferOutput<typeof EncryptionAtRestSchema>

export const ConnectionPasswordEncryptionSchema = v.pipe(
  v.pipe(
    v.object({
      ReturnConnectionPasswordEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When the <code>ReturnConnectionPasswordEncrypted</code> flag is set to "true", passwords remain encrypted in the responses of <code>GetConnection</code> and <code>GetConnections</code>. This encryption takes effect independently from catalog encryption. ',
          ),
        ),
      ]),
      AwsKmsKeyId: v.optional(
        v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An KMS key that is used to encrypt the connection password. </p> <p>If connection password protection is enabled, the caller of <code>CreateConnection</code> and <code>UpdateConnection</code> needs at least <code>kms:Encrypt</code> permission on the specified KMS key, to encrypt passwords before storing them in the Data Catalog. </p> <p>You can set the decrypt permission to enable or restrict access on the password key according to your security requirements.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>The data structure used by the Data Catalog to encrypt the password as part of <code>CreateConnection</code> or <code>UpdateConnection</code> and store it in the <code>ENCRYPTED_PASSWORD</code> field in the connection properties. You can enable catalog encryption or only password encryption.</p> <p>When a <code>CreationConnection</code> request arrives containing a password, the Data Catalog first encrypts the password using your KMS key. It then encrypts the whole connection object again if catalog encryption is also enabled.</p> <p>This encryption requires that you set KMS key permissions to enable or restrict access on the password key according to your security requirements. For example, you might want only administrators to have decrypt permission on the password key.</p>',
    ),
  ),
  v.metadata({ ref: 'ConnectionPasswordEncryption' }),
)

export type ConnectionPasswordEncryption = v.InferOutput<typeof ConnectionPasswordEncryptionSchema>

export const DataCatalogEncryptionSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EncryptionAtRest: v.intersect([
          EncryptionAtRestSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the encryption-at-rest configuration for the Data Catalog.'),
          ),
        ]),
        ConnectionPasswordEncryption: v.intersect([
          ConnectionPasswordEncryptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'When connection password protection is enabled, the Data Catalog uses a customer-provided key to encrypt the password as part of <code>CreateConnection</code> or <code>UpdateConnection</code> and store it in the <code>ENCRYPTED_PASSWORD</code> field in the connection properties. You can enable catalog encryption or only password encryption.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains configuration information for maintaining Data Catalog security.'),
  ),
  v.metadata({ ref: 'DataCatalogEncryptionSettings' }),
)

export type DataCatalogEncryptionSettings = v.InferOutput<
  typeof DataCatalogEncryptionSettingsSchema
>

export const GetDataCatalogEncryptionSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DataCatalogEncryptionSettings: v.intersect([
        DataCatalogEncryptionSettingsSchema,
        v.pipe(v.any(), v.description('The requested security configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataCatalogEncryptionSettingsResponse' }),
)

export type GetDataCatalogEncryptionSettingsResponse = v.InferOutput<
  typeof GetDataCatalogEncryptionSettingsResponseSchema
>

export const GetDataCatalogEncryptionSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      CatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog to retrieve the security configuration for. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataCatalogEncryptionSettingsRequest' }),
)

export type GetDataCatalogEncryptionSettingsRequest = v.InferOutput<
  typeof GetDataCatalogEncryptionSettingsRequestSchema
>

export const GetDataQualityResultResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResultId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('A unique result ID for the data quality result.')),
      ]),
      Score: v.intersect([
        GenericBoundedDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'An aggregate data quality score. Represents the ratio of rules that passed to the total number of rules.',
          ),
        ),
      ]),
      DataSource: v.intersect([
        DataSourceSchema,
        v.pipe(
          v.any(),
          v.description('The table associated with the data quality result, if any.'),
        ),
      ]),
      RulesetName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the ruleset associated with the data quality result.'),
        ),
      ]),
      EvaluationContext: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'In the context of a job in Glue Studio, each node in the canvas is typically assigned some sort of name and data quality nodes will have names. In the case of multiple nodes, the <code>evaluationContext</code> can differentiate the nodes.',
          ),
        ),
      ]),
      StartedOn: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the run for this data quality result started.'),
        ),
      ]),
      CompletedOn: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the run for this data quality result was completed.',
          ),
        ),
      ]),
      JobName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The job name associated with the data quality result, if any.'),
        ),
      ]),
      JobRunId: v.intersect([
        HashStringSchema,
        v.pipe(
          v.any(),
          v.description('The job run ID associated with the data quality result, if any.'),
        ),
      ]),
      RulesetEvaluationRunId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique run ID associated with the ruleset evaluation.')),
      ]),
      RuleResults: v.intersect([
        DataQualityRuleResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>DataQualityRuleResult</code> objects representing the results for each rule. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataQualityResultResponse' }),
)

export type GetDataQualityResultResponse = v.InferOutput<typeof GetDataQualityResultResponseSchema>

export const GetDataQualityResultRequestSchema = v.pipe(
  v.object({
    ResultId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('A unique result ID for the data quality result.')),
    ]),
  }),
  v.metadata({ ref: 'GetDataQualityResultRequest' }),
)

export type GetDataQualityResultRequest = v.InferOutput<typeof GetDataQualityResultRequestSchema>

export const GetDataQualityRuleRecommendationRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      RunId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique run identifier associated with this run.')),
      ]),
      DataSource: v.intersect([
        DataSourceSchema,
        v.pipe(v.any(), v.description('The data source (an Glue table) associated with this run.')),
      ]),
      Role: v.intersect([
        RoleStringSchema,
        v.pipe(v.any(), v.description('An IAM role supplied to encrypt the results of the run.')),
      ]),
      NumberOfWorkers: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
          ),
        ),
      ]),
      Timeout: v.intersect([
        TimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
          ),
        ),
      ]),
      Status: v.intersect([
        TaskStatusTypeSchema,
        v.pipe(v.any(), v.description('The status for this run.')),
      ]),
      ErrorString: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The error strings that are associated with the run.')),
      ]),
      StartedOn: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when this run started.')),
      ]),
      LastModifiedOn: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp. The last point in time when this data quality rule recommendation run was modified.',
          ),
        ),
      ]),
      CompletedOn: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when this run was completed.')),
      ]),
      ExecutionTime: v.intersect([
        ExecutionTimeSchema,
        v.pipe(
          v.any(),
          v.description('The amount of time (in seconds) that the run consumed resources.'),
        ),
      ]),
      RecommendedRuleset: v.intersect([
        DataQualityRulesetStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'When a start rule recommendation run completes, it creates a recommended ruleset (a set of rules). This member has those rules in Data Quality Definition Language (DQDL) format.',
          ),
        ),
      ]),
      CreatedRulesetName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the ruleset that was created by the run.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataQualityRuleRecommendationRunResponse' }),
)

export type GetDataQualityRuleRecommendationRunResponse = v.InferOutput<
  typeof GetDataQualityRuleRecommendationRunResponseSchema
>

export const GetDataQualityRuleRecommendationRunRequestSchema = v.pipe(
  v.object({
    RunId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('The unique run identifier associated with this run.')),
    ]),
  }),
  v.metadata({ ref: 'GetDataQualityRuleRecommendationRunRequest' }),
)

export type GetDataQualityRuleRecommendationRunRequest = v.InferOutput<
  typeof GetDataQualityRuleRecommendationRunRequestSchema
>

export const GetDataQualityRulesetResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the ruleset.')),
      ]),
      Description: v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('A description of the ruleset.')),
      ]),
      Ruleset: v.intersect([
        DataQualityRulesetStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
          ),
        ),
      ]),
      TargetTable: v.intersect([
        DataQualityTargetTableSchema,
        v.pipe(v.any(), v.description('The name and database name of the target table.')),
      ]),
      CreatedOn: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp. The time and date that this data quality ruleset was created.',
          ),
        ),
      ]),
      LastModifiedOn: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp. The last point in time when this data quality ruleset was modified.',
          ),
        ),
      ]),
      RecommendationRunId: v.intersect([
        HashStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'When a ruleset was created from a recommendation run, this run ID is generated to link the two together.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataQualityRulesetResponse' }),
)

export type GetDataQualityRulesetResponse = v.InferOutput<
  typeof GetDataQualityRulesetResponseSchema
>

export const GetDataQualityRulesetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the ruleset.')),
    ]),
  }),
  v.metadata({ ref: 'GetDataQualityRulesetRequest' }),
)

export type GetDataQualityRulesetRequest = v.InferOutput<typeof GetDataQualityRulesetRequestSchema>

export const DataQualityEvaluationRunAdditionalRunOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudWatchMetricsEnabled: v.intersect([
          NullableBooleanSchema,
          v.pipe(v.any(), v.description('Whether or not to enable CloudWatch metrics.')),
        ]),
        ResultsS3Prefix: v.intersect([
          UriStringSchema,
          v.pipe(v.any(), v.description('Prefix for Amazon S3 to store results.')),
        ]),
      }),
    ),
    v.description('Additional run options you can specify for an evaluation run.'),
  ),
  v.metadata({ ref: 'DataQualityEvaluationRunAdditionalRunOptions' }),
)

export type DataQualityEvaluationRunAdditionalRunOptions = v.InferOutput<
  typeof DataQualityEvaluationRunAdditionalRunOptionsSchema
>

export const RulesetNamesSchema = v.pipe(
  v.pipe(v.array(NameStringSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'RulesetNames' }),
)

export type RulesetNames = v.InferOutput<typeof RulesetNamesSchema>

export const DataQualityResultIdListSchema = v.pipe(
  v.pipe(v.array(HashStringSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'DataQualityResultIdList' }),
)

export type DataQualityResultIdList = v.InferOutput<typeof DataQualityResultIdListSchema>

export const DataSourceMapSchema = v.pipe(
  v.record(v.string(), DataSourceSchema),
  v.metadata({ ref: 'DataSourceMap' }),
)

export type DataSourceMap = v.InferOutput<typeof DataSourceMapSchema>

export const GetDataQualityRulesetEvaluationRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      RunId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique run identifier associated with this run.')),
      ]),
      DataSource: v.intersect([
        DataSourceSchema,
        v.pipe(
          v.any(),
          v.description('The data source (an Glue table) associated with this evaluation run.'),
        ),
      ]),
      Role: v.intersect([
        RoleStringSchema,
        v.pipe(v.any(), v.description('An IAM role supplied to encrypt the results of the run.')),
      ]),
      NumberOfWorkers: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
          ),
        ),
      ]),
      Timeout: v.intersect([
        TimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
          ),
        ),
      ]),
      AdditionalRunOptions: v.intersect([
        DataQualityEvaluationRunAdditionalRunOptionsSchema,
        v.pipe(
          v.any(),
          v.description('Additional run options you can specify for an evaluation run.'),
        ),
      ]),
      Status: v.intersect([
        TaskStatusTypeSchema,
        v.pipe(v.any(), v.description('The status for this run.')),
      ]),
      ErrorString: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The error strings that are associated with the run.')),
      ]),
      StartedOn: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when this run started.')),
      ]),
      LastModifiedOn: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp. The last point in time when this data quality rule recommendation run was modified.',
          ),
        ),
      ]),
      CompletedOn: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when this run was completed.')),
      ]),
      ExecutionTime: v.intersect([
        ExecutionTimeSchema,
        v.pipe(
          v.any(),
          v.description('The amount of time (in seconds) that the run consumed resources.'),
        ),
      ]),
      RulesetNames: v.intersect([
        RulesetNamesSchema,
        v.pipe(v.any(), v.description('A list of ruleset names for the run.')),
      ]),
      ResultIds: v.intersect([
        DataQualityResultIdListSchema,
        v.pipe(
          v.any(),
          v.description('A list of result IDs for the data quality results for the run.'),
        ),
      ]),
      AdditionalDataSources: v.intersect([
        DataSourceMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of reference strings to additional data sources you can specify for an evaluation run.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataQualityRulesetEvaluationRunResponse' }),
)

export type GetDataQualityRulesetEvaluationRunResponse = v.InferOutput<
  typeof GetDataQualityRulesetEvaluationRunResponseSchema
>

export const GetDataQualityRulesetEvaluationRunRequestSchema = v.pipe(
  v.object({
    RunId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('The unique run identifier associated with this run.')),
    ]),
  }),
  v.metadata({ ref: 'GetDataQualityRulesetEvaluationRunRequest' }),
)

export type GetDataQualityRulesetEvaluationRunRequest = v.InferOutput<
  typeof GetDataQualityRulesetEvaluationRunRequestSchema
>

export const DatabaseSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the database. For Hive compatibility, this is folded to lowercase when it is stored.',
          ),
        ),
      ]),
      Description: v.optional(
        v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A description of the database.')),
        ]),
      ),
      LocationUri: v.optional(
        v.intersect([
          URISchema,
          v.pipe(
            v.any(),
            v.description('The location of the database (for example, an HDFS path).'),
          ),
        ]),
      ),
      Parameters: v.optional(
        v.intersect([
          ParametersMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'These key-value pairs define parameters and properties of the database.',
            ),
          ),
        ]),
      ),
      CreateTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the metadata database was created in the catalog.'),
          ),
        ]),
      ),
      CreateTableDefaultPermissions: v.optional(
        v.intersect([
          PrincipalPermissionsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Creates a set of default permissions on the table for principals. Used by Lake Formation. Not used in the normal course of Glue operations.',
            ),
          ),
        ]),
      ),
      TargetDatabase: v.optional(
        v.intersect([
          DatabaseIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>DatabaseIdentifier</code> structure that describes a target database for resource linking.',
            ),
          ),
        ]),
      ),
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the Data Catalog in which the database resides.'),
          ),
        ]),
      ),
      FederatedDatabase: v.optional(
        v.intersect([
          FederatedDatabaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>FederatedDatabase</code> structure that references an entity outside the Glue Data Catalog.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The <code>Database</code> object represents a logical grouping of tables that might reside in a Hive metastore or an RDBMS.',
    ),
  ),
  v.metadata({ ref: 'Database' }),
)

export type Database = v.InferOutput<typeof DatabaseSchema>

export const GetDatabaseResponseSchema = v.pipe(
  v.partial(
    v.object({
      Database: v.intersect([
        DatabaseSchema,
        v.pipe(
          v.any(),
          v.description('The definition of the specified database in the Data Catalog.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDatabaseResponse' }),
)

export type GetDatabaseResponse = v.InferOutput<typeof GetDatabaseResponseSchema>

export const GetDatabaseRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog in which the database resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the database to retrieve. For Hive compatibility, this should be all lowercase.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetDatabaseRequest' }),
)

export type GetDatabaseRequest = v.InferOutput<typeof GetDatabaseRequestSchema>

export const DatabaseListSchema = v.pipe(
  v.array(DatabaseSchema),
  v.metadata({ ref: 'DatabaseList' }),
)

export type DatabaseList = v.InferOutput<typeof DatabaseListSchema>

export const GetDatabasesResponseSchema = v.pipe(
  v.object({
    DatabaseList: v.intersect([
      DatabaseListSchema,
      v.pipe(
        v.any(),
        v.description('A list of <code>Database</code> objects from the specified catalog.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetDatabasesResponse' }),
)

export type GetDatabasesResponse = v.InferOutput<typeof GetDatabasesResponseSchema>

export const CatalogGetterPageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'CatalogGetterPageSize' }),
)

export type CatalogGetterPageSize = v.InferOutput<typeof CatalogGetterPageSizeSchema>

export const ResourceShareTypeSchema = v.pipe(
  v.picklist(['FOREIGN', 'ALL', 'FEDERATED']),
  v.metadata({ ref: 'ResourceShareType' }),
)

export type ResourceShareType = v.InferOutput<typeof ResourceShareTypeSchema>

export const GetDatabasesRequestSchema = v.pipe(
  v.partial(
    v.object({
      CatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog from which to retrieve <code>Databases</code>. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
      MaxResults: v.intersect([
        CatalogGetterPageSizeSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of databases to return in one response.'),
        ),
      ]),
      ResourceShareType: v.intersect([
        ResourceShareTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Allows you to specify that you want to list the databases shared with your account. The allowable values are <code>FEDERATED</code>, <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FEDERATED</code>, will list the federated databases (referencing an external entity) shared with your account.</p> </li> <li> <p>If set to <code>FOREIGN</code>, will list the databases shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will list the databases shared with your account, as well as the databases in yor local account. </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDatabasesRequest' }),
)

export type GetDatabasesRequest = v.InferOutput<typeof GetDatabasesRequestSchema>

export const GetDataflowGraphResponseSchema = v.pipe(
  v.partial(
    v.object({
      DagNodes: v.intersect([
        DagNodesSchema,
        v.pipe(v.any(), v.description('A list of the nodes in the resulting DAG.')),
      ]),
      DagEdges: v.intersect([
        DagEdgesSchema,
        v.pipe(v.any(), v.description('A list of the edges in the resulting DAG.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataflowGraphResponse' }),
)

export type GetDataflowGraphResponse = v.InferOutput<typeof GetDataflowGraphResponseSchema>

export const GetDataflowGraphRequestSchema = v.pipe(
  v.partial(
    v.object({
      PythonScript: v.intersect([
        PythonScriptSchema,
        v.pipe(v.any(), v.description('The Python script to transform.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataflowGraphRequest' }),
)

export type GetDataflowGraphRequest = v.InferOutput<typeof GetDataflowGraphRequestSchema>

export const GetDevEndpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      DevEndpoint: v.intersect([
        DevEndpointSchema,
        v.pipe(v.any(), v.description('A <code>DevEndpoint</code> definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDevEndpointResponse' }),
)

export type GetDevEndpointResponse = v.InferOutput<typeof GetDevEndpointResponseSchema>

export const GetDevEndpointRequestSchema = v.pipe(
  v.object({
    EndpointName: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description('Name of the <code>DevEndpoint</code> to retrieve information for.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetDevEndpointRequest' }),
)

export type GetDevEndpointRequest = v.InferOutput<typeof GetDevEndpointRequestSchema>

export const GetDevEndpointsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DevEndpoints: v.intersect([
        DevEndpointListSchema,
        v.pipe(v.any(), v.description('A list of <code>DevEndpoint</code> definitions.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if not all <code>DevEndpoint</code> definitions have yet been returned.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDevEndpointsResponse' }),
)

export type GetDevEndpointsResponse = v.InferOutput<typeof GetDevEndpointsResponseSchema>

export const GetDevEndpointsRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of information to return.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDevEndpointsRequest' }),
)

export type GetDevEndpointsRequest = v.InferOutput<typeof GetDevEndpointsRequestSchema>

export const GetJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      Job: v.intersect([
        JobSchema,
        v.pipe(v.any(), v.description('The requested job definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetJobResponse' }),
)

export type GetJobResponse = v.InferOutput<typeof GetJobResponseSchema>

export const GetJobRequestSchema = v.pipe(
  v.object({
    JobName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the job definition to retrieve.')),
    ]),
  }),
  v.metadata({ ref: 'GetJobRequest' }),
)

export type GetJobRequest = v.InferOutput<typeof GetJobRequestSchema>

export const JobNameSchema = v.pipe(v.string(), v.metadata({ ref: 'JobName' }))

export type JobName = v.InferOutput<typeof JobNameSchema>

export const RunIdSchema = v.pipe(v.string(), v.metadata({ ref: 'RunId' }))

export type RunId = v.InferOutput<typeof RunIdSchema>

export const JsonValueSchema = v.pipe(v.string(), v.metadata({ ref: 'JsonValue' }))

export type JsonValue = v.InferOutput<typeof JsonValueSchema>

export const JobBookmarkEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobName: v.intersect([
          JobNameSchema,
          v.pipe(v.any(), v.description('The name of the job in question.')),
        ]),
        Version: v.intersect([
          IntegerValueSchema,
          v.pipe(v.any(), v.description('The version of the job.')),
        ]),
        Run: v.intersect([
          IntegerValueSchema,
          v.pipe(v.any(), v.description('The run ID number.')),
        ]),
        Attempt: v.intersect([
          IntegerValueSchema,
          v.pipe(v.any(), v.description('The attempt ID number.')),
        ]),
        PreviousRunId: v.intersect([
          RunIdSchema,
          v.pipe(
            v.any(),
            v.description('The unique run identifier associated with the previous job run.'),
          ),
        ]),
        RunId: v.intersect([RunIdSchema, v.pipe(v.any(), v.description('The run ID number.'))]),
        JobBookmark: v.intersect([
          JsonValueSchema,
          v.pipe(v.any(), v.description('The bookmark itself.')),
        ]),
      }),
    ),
    v.description('Defines a point that a job can resume processing.'),
  ),
  v.metadata({ ref: 'JobBookmarkEntry' }),
)

export type JobBookmarkEntry = v.InferOutput<typeof JobBookmarkEntrySchema>

export const GetJobBookmarkResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobBookmarkEntry: v.intersect([
        JobBookmarkEntrySchema,
        v.pipe(
          v.any(),
          v.description('A structure that defines a point that a job can resume processing.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetJobBookmarkResponse' }),
)

export type GetJobBookmarkResponse = v.InferOutput<typeof GetJobBookmarkResponseSchema>

export const GetJobBookmarkRequestSchema = v.pipe(
  v.object({
    JobName: v.intersect([
      JobNameSchema,
      v.pipe(v.any(), v.description('The name of the job in question.')),
    ]),
    RunId: v.optional(
      v.intersect([
        RunIdSchema,
        v.pipe(v.any(), v.description('The unique run identifier associated with this job run.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetJobBookmarkRequest' }),
)

export type GetJobBookmarkRequest = v.InferOutput<typeof GetJobBookmarkRequestSchema>

export const GetJobRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobRun: v.intersect([
        JobRunSchema,
        v.pipe(v.any(), v.description('The requested job-run metadata.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetJobRunResponse' }),
)

export type GetJobRunResponse = v.InferOutput<typeof GetJobRunResponseSchema>

export const GetJobRunRequestSchema = v.pipe(
  v.object({
    JobName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the job definition being run.')),
    ]),
    RunId: v.intersect([IdStringSchema, v.pipe(v.any(), v.description('The ID of the job run.'))]),
    PredecessorsIncluded: v.optional(
      v.intersect([
        BooleanValueSchema,
        v.pipe(v.any(), v.description('True if a list of predecessor runs should be returned.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetJobRunRequest' }),
)

export type GetJobRunRequest = v.InferOutput<typeof GetJobRunRequestSchema>

export const GetJobRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobRuns: v.intersect([
        JobRunListSchema,
        v.pipe(v.any(), v.description('A list of job-run metadata objects.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('A continuation token, if not all requested job runs have been returned.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetJobRunsResponse' }),
)

export type GetJobRunsResponse = v.InferOutput<typeof GetJobRunsResponseSchema>

export const GetJobRunsRequestSchema = v.pipe(
  v.object({
    JobName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the job definition for which to retrieve all job runs.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of the response.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetJobRunsRequest' }),
)

export type GetJobRunsRequest = v.InferOutput<typeof GetJobRunsRequestSchema>

export const GetJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Jobs: v.intersect([
        JobListSchema,
        v.pipe(v.any(), v.description('A list of job definitions.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('A continuation token, if not all job definitions have yet been returned.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetJobsResponse' }),
)

export type GetJobsResponse = v.InferOutput<typeof GetJobsResponseSchema>

export const GetJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of the response.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetJobsRequest' }),
)

export type GetJobsRequest = v.InferOutput<typeof GetJobsRequestSchema>

export const TaskTypeSchema = v.pipe(
  v.picklist([
    'EVALUATION',
    'LABELING_SET_GENERATION',
    'IMPORT_LABELS',
    'EXPORT_LABELS',
    'FIND_MATCHES',
  ]),
  v.metadata({ ref: 'TaskType' }),
)

export type TaskType = v.InferOutput<typeof TaskTypeSchema>

export const ReplaceBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'ReplaceBoolean' }))

export type ReplaceBoolean = v.InferOutput<typeof ReplaceBooleanSchema>

export const ImportLabelsTaskRunPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InputS3Path: v.intersect([
          UriStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Simple Storage Service (Amazon S3) path from where you will import the labels.',
            ),
          ),
        ]),
        Replace: v.intersect([
          ReplaceBooleanSchema,
          v.pipe(v.any(), v.description('Indicates whether to overwrite your existing labels.')),
        ]),
      }),
    ),
    v.description('Specifies configuration properties for an importing labels task run.'),
  ),
  v.metadata({ ref: 'ImportLabelsTaskRunProperties' }),
)

export type ImportLabelsTaskRunProperties = v.InferOutput<
  typeof ImportLabelsTaskRunPropertiesSchema
>

export const ExportLabelsTaskRunPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OutputS3Path: v.intersect([
          UriStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Simple Storage Service (Amazon S3) path where you will export the labels.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies configuration properties for an exporting labels task run.'),
  ),
  v.metadata({ ref: 'ExportLabelsTaskRunProperties' }),
)

export type ExportLabelsTaskRunProperties = v.InferOutput<
  typeof ExportLabelsTaskRunPropertiesSchema
>

export const LabelingSetGenerationTaskRunPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OutputS3Path: v.intersect([
          UriStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Simple Storage Service (Amazon S3) path where you will generate the labeling set.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies configuration properties for a labeling set generation task run.'),
  ),
  v.metadata({ ref: 'LabelingSetGenerationTaskRunProperties' }),
)

export type LabelingSetGenerationTaskRunProperties = v.InferOutput<
  typeof LabelingSetGenerationTaskRunPropertiesSchema
>

export const FindMatchesTaskRunPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobId: v.intersect([
          HashStringSchema,
          v.pipe(v.any(), v.description('The job ID for the Find Matches task run.')),
        ]),
        JobName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The name assigned to the job for the Find Matches task run.'),
          ),
        ]),
        JobRunId: v.intersect([
          HashStringSchema,
          v.pipe(v.any(), v.description('The job run ID for the Find Matches task run.')),
        ]),
      }),
    ),
    v.description('Specifies configuration properties for a Find Matches task run.'),
  ),
  v.metadata({ ref: 'FindMatchesTaskRunProperties' }),
)

export type FindMatchesTaskRunProperties = v.InferOutput<typeof FindMatchesTaskRunPropertiesSchema>

export const TaskRunPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TaskType: v.intersect([
          TaskTypeSchema,
          v.pipe(v.any(), v.description('The type of task run.')),
        ]),
        ImportLabelsTaskRunProperties: v.intersect([
          ImportLabelsTaskRunPropertiesSchema,
          v.pipe(
            v.any(),
            v.description('The configuration properties for an importing labels task run.'),
          ),
        ]),
        ExportLabelsTaskRunProperties: v.intersect([
          ExportLabelsTaskRunPropertiesSchema,
          v.pipe(
            v.any(),
            v.description('The configuration properties for an exporting labels task run.'),
          ),
        ]),
        LabelingSetGenerationTaskRunProperties: v.intersect([
          LabelingSetGenerationTaskRunPropertiesSchema,
          v.pipe(
            v.any(),
            v.description('The configuration properties for a labeling set generation task run.'),
          ),
        ]),
        FindMatchesTaskRunProperties: v.intersect([
          FindMatchesTaskRunPropertiesSchema,
          v.pipe(
            v.any(),
            v.description('The configuration properties for a find matches task run.'),
          ),
        ]),
      }),
    ),
    v.description('The configuration properties for the task run.'),
  ),
  v.metadata({ ref: 'TaskRunProperties' }),
)

export type TaskRunProperties = v.InferOutput<typeof TaskRunPropertiesSchema>

export const GetMLTaskRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransformId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the task run.')),
      ]),
      TaskRunId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique run identifier associated with this run.')),
      ]),
      Status: v.intersect([
        TaskStatusTypeSchema,
        v.pipe(v.any(), v.description('The status for this task run.')),
      ]),
      LogGroupName: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('The names of the log groups that are associated with the task run.'),
        ),
      ]),
      Properties: v.intersect([
        TaskRunPropertiesSchema,
        v.pipe(
          v.any(),
          v.description('The list of properties that are associated with the task run.'),
        ),
      ]),
      ErrorString: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The error strings that are associated with the task run.')),
      ]),
      StartedOn: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when this task run started.')),
      ]),
      LastModifiedOn: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when this task run was last modified.')),
      ]),
      CompletedOn: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when this task run was completed.')),
      ]),
      ExecutionTime: v.intersect([
        ExecutionTimeSchema,
        v.pipe(
          v.any(),
          v.description('The amount of time (in seconds) that the task run consumed resources.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMLTaskRunResponse' }),
)

export type GetMLTaskRunResponse = v.InferOutput<typeof GetMLTaskRunResponseSchema>

export const GetMLTaskRunRequestSchema = v.pipe(
  v.object({
    TransformId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the machine learning transform.')),
    ]),
    TaskRunId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the task run.')),
    ]),
  }),
  v.metadata({ ref: 'GetMLTaskRunRequest' }),
)

export type GetMLTaskRunRequest = v.InferOutput<typeof GetMLTaskRunRequestSchema>

export const TaskRunSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TransformId: v.intersect([
          HashStringSchema,
          v.pipe(v.any(), v.description('The unique identifier for the transform.')),
        ]),
        TaskRunId: v.intersect([
          HashStringSchema,
          v.pipe(v.any(), v.description('The unique identifier for this task run.')),
        ]),
        Status: v.intersect([
          TaskStatusTypeSchema,
          v.pipe(v.any(), v.description('The current status of the requested task run.')),
        ]),
        LogGroupName: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The names of the log group for secure logging, associated with this task run.',
            ),
          ),
        ]),
        Properties: v.intersect([
          TaskRunPropertiesSchema,
          v.pipe(
            v.any(),
            v.description('Specifies configuration properties associated with this task run.'),
          ),
        ]),
        ErrorString: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The list of error strings associated with this task run.'),
          ),
        ]),
        StartedOn: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that this task run started.')),
        ]),
        LastModifiedOn: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The last point in time that the requested task run was updated.'),
          ),
        ]),
        CompletedOn: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The last point in time that the requested task run was completed.'),
          ),
        ]),
        ExecutionTime: v.intersect([
          ExecutionTimeSchema,
          v.pipe(
            v.any(),
            v.description('The amount of time (in seconds) that the task run consumed resources.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The sampling parameters that are associated with the machine learning transform.',
    ),
  ),
  v.metadata({ ref: 'TaskRun' }),
)

export type TaskRun = v.InferOutput<typeof TaskRunSchema>

export const TaskRunListSchema = v.pipe(v.array(TaskRunSchema), v.metadata({ ref: 'TaskRunList' }))

export type TaskRunList = v.InferOutput<typeof TaskRunListSchema>

export const PaginationTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'PaginationToken' }))

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const GetMLTaskRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      TaskRuns: v.intersect([
        TaskRunListSchema,
        v.pipe(
          v.any(),
          v.description('A list of task runs that are associated with the transform.'),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A pagination token, if more results are available.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMLTaskRunsResponse' }),
)

export type GetMLTaskRunsResponse = v.InferOutput<typeof GetMLTaskRunsResponseSchema>

export const TaskRunFilterCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TaskRunType: v.intersect([
          TaskTypeSchema,
          v.pipe(v.any(), v.description('The type of task run.')),
        ]),
        Status: v.intersect([
          TaskStatusTypeSchema,
          v.pipe(v.any(), v.description('The current status of the task run.')),
        ]),
        StartedBefore: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter on task runs started before this date.')),
        ]),
        StartedAfter: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter on task runs started after this date.')),
        ]),
      }),
    ),
    v.description(
      'The criteria that are used to filter the task runs for the machine learning transform.',
    ),
  ),
  v.metadata({ ref: 'TaskRunFilterCriteria' }),
)

export type TaskRunFilterCriteria = v.InferOutput<typeof TaskRunFilterCriteriaSchema>

export const TaskRunSortColumnTypeSchema = v.pipe(
  v.picklist(['TASK_RUN_TYPE', 'STATUS', 'STARTED']),
  v.metadata({ ref: 'TaskRunSortColumnType' }),
)

export type TaskRunSortColumnType = v.InferOutput<typeof TaskRunSortColumnTypeSchema>

export const SortDirectionTypeSchema = v.pipe(
  v.picklist(['DESCENDING', 'ASCENDING']),
  v.metadata({ ref: 'SortDirectionType' }),
)

export type SortDirectionType = v.InferOutput<typeof SortDirectionTypeSchema>

export const TaskRunSortCriteriaSchema = v.pipe(
  v.pipe(
    v.object({
      Column: v.intersect([
        TaskRunSortColumnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The column to be used to sort the list of task runs for the machine learning transform.',
          ),
        ),
      ]),
      SortDirection: v.intersect([
        SortDirectionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sort direction to be used to sort the list of task runs for the machine learning transform.',
          ),
        ),
      ]),
    }),
    v.description(
      'The sorting criteria that are used to sort the list of task runs for the machine learning transform.',
    ),
  ),
  v.metadata({ ref: 'TaskRunSortCriteria' }),
)

export type TaskRunSortCriteria = v.InferOutput<typeof TaskRunSortCriteriaSchema>

export const GetMLTaskRunsRequestSchema = v.pipe(
  v.object({
    TransformId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the machine learning transform.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token for pagination of the results. The default is empty.'),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return. ')),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        TaskRunFilterCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'The filter criteria, in the <code>TaskRunFilterCriteria</code> structure, for the task run.',
          ),
        ),
      ]),
    ),
    Sort: v.optional(
      v.intersect([
        TaskRunSortCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sorting criteria, in the <code>TaskRunSortCriteria</code> structure, for the task run.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetMLTaskRunsRequest' }),
)

export type GetMLTaskRunsRequest = v.InferOutput<typeof GetMLTaskRunsRequestSchema>

export const TransformStatusTypeSchema = v.pipe(
  v.picklist(['NOT_READY', 'READY', 'DELETING']),
  v.metadata({ ref: 'TransformStatusType' }),
)

export type TransformStatusType = v.InferOutput<typeof TransformStatusTypeSchema>

export const RecordsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'RecordsCount' }),
)

export type RecordsCount = v.InferOutput<typeof RecordsCountSchema>

export const ConfusionMatrixSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NumTruePositives: v.intersect([
          RecordsCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of matches in the data that the transform correctly found, in the confusion matrix for your transform.',
            ),
          ),
        ]),
        NumFalsePositives: v.intersect([
          RecordsCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of nonmatches in the data that the transform incorrectly classified as a match, in the confusion matrix for your transform.',
            ),
          ),
        ]),
        NumTrueNegatives: v.intersect([
          RecordsCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of nonmatches in the data that the transform correctly rejected, in the confusion matrix for your transform.',
            ),
          ),
        ]),
        NumFalseNegatives: v.intersect([
          RecordsCountSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of matches in the data that the transform didn't find, in the confusion matrix for your transform.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The confusion matrix shows you what your transform is predicting accurately and what types of errors it is making.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Confusion_matrix">Confusion matrix</a> in Wikipedia.</p>',
    ),
  ),
  v.metadata({ ref: 'ConfusionMatrix' }),
)

export type ConfusionMatrix = v.InferOutput<typeof ConfusionMatrixSchema>

export const ColumnImportanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ColumnName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of a column.')),
        ]),
        Importance: v.intersect([
          GenericBoundedDoubleSchema,
          v.pipe(
            v.any(),
            v.description('The column importance score for the column, as a decimal.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A structure containing the column name and column importance score for a column. </p> <p>Column importance helps you understand how columns contribute to your model, by identifying which columns in your records are more important than others.</p>',
    ),
  ),
  v.metadata({ ref: 'ColumnImportance' }),
)

export type ColumnImportance = v.InferOutput<typeof ColumnImportanceSchema>

export const ColumnImportanceListSchema = v.pipe(
  v.pipe(v.array(ColumnImportanceSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'ColumnImportanceList' }),
)

export type ColumnImportanceList = v.InferOutput<typeof ColumnImportanceListSchema>

export const FindMatchesMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AreaUnderPRCurve: v.intersect([
          GenericBoundedDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The area under the precision/recall curve (AUPRC) is a single number measuring the overall quality of the transform, that is independent of the choice made for precision vs. recall. Higher values indicate that you have a more attractive precision vs. recall tradeoff.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Precision_and_recall">Precision and recall</a> in Wikipedia.</p>',
            ),
          ),
        ]),
        Precision: v.intersect([
          GenericBoundedDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The precision metric indicates when often your transform is correct when it predicts a match. Specifically, it measures how well the transform finds true positives from the total true positives possible.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Precision_and_recall">Precision and recall</a> in Wikipedia.</p>',
            ),
          ),
        ]),
        Recall: v.intersect([
          GenericBoundedDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The recall metric indicates that for an actual match, how often your transform predicts the match. Specifically, it measures how well the transform finds true positives from the total records in the source data.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Precision_and_recall">Precision and recall</a> in Wikipedia.</p>',
            ),
          ),
        ]),
        F1: v.intersect([
          GenericBoundedDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum F1 metric indicates the transform\'s accuracy between 0 and 1, where 1 is the best accuracy.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/F1_score">F1 score</a> in Wikipedia.</p>',
            ),
          ),
        ]),
        ConfusionMatrix: v.intersect([
          ConfusionMatrixSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The confusion matrix shows you what your transform is predicting accurately and what types of errors it is making.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Confusion_matrix">Confusion matrix</a> in Wikipedia.</p>',
            ),
          ),
        ]),
        ColumnImportances: v.intersect([
          ColumnImportanceListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>ColumnImportance</code> structures containing column importance metrics, sorted in order of descending importance.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The evaluation metrics for the find matches algorithm. The quality of your machine learning transform is measured by getting your transform to predict some matches and comparing the results to known matches from the same dataset. The quality metrics are based on a subset of your data, so they are not precise.',
    ),
  ),
  v.metadata({ ref: 'FindMatchesMetrics' }),
)

export type FindMatchesMetrics = v.InferOutput<typeof FindMatchesMetricsSchema>

export const EvaluationMetricsSchema = v.pipe(
  v.pipe(
    v.object({
      TransformType: v.intersect([
        TransformTypeSchema,
        v.pipe(v.any(), v.description('The type of machine learning transform.')),
      ]),
      FindMatchesMetrics: v.optional(
        v.intersect([
          FindMatchesMetricsSchema,
          v.pipe(v.any(), v.description('The evaluation metrics for the find matches algorithm.')),
        ]),
      ),
    }),
    v.description(
      'Evaluation metrics provide an estimate of the quality of your machine learning transform.',
    ),
  ),
  v.metadata({ ref: 'EvaluationMetrics' }),
)

export type EvaluationMetrics = v.InferOutput<typeof EvaluationMetricsSchema>

export const LabelCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LabelCount' }),
)

export type LabelCount = v.InferOutput<typeof LabelCountSchema>

export const SchemaColumnSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ColumnNameStringSchema,
          v.pipe(v.any(), v.description('The name of the column.')),
        ]),
        DataType: v.intersect([
          ColumnTypeStringSchema,
          v.pipe(v.any(), v.description('The type of data in the column.')),
        ]),
      }),
    ),
    v.description(
      'A key-value pair representing a column and data type that this transform can run against. The <code>Schema</code> parameter of the <code>MLTransform</code> may contain up to 100 of these structures.',
    ),
  ),
  v.metadata({ ref: 'SchemaColumn' }),
)

export type SchemaColumn = v.InferOutput<typeof SchemaColumnSchema>

export const TransformSchemaSchema = v.pipe(
  v.pipe(v.array(SchemaColumnSchema), v.maxLength(100)),
  v.metadata({ ref: 'TransformSchema' }),
)

export type TransformSchema = v.InferOutput<typeof TransformSchemaSchema>

export const GetMLTransformResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransformId: v.intersect([
        HashStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the transform, generated at the time that the transform was created.',
          ),
        ),
      ]),
      Name: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The unique name given to the transform when it was created.'),
        ),
      ]),
      Description: v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('A description of the transform.')),
      ]),
      Status: v.intersect([
        TransformStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The last known status of the transform (to indicate whether it can be used or not). One of "NOT_READY", "READY", or "DELETING".',
          ),
        ),
      ]),
      CreatedOn: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the transform was created.')),
      ]),
      LastModifiedOn: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the transform was last modified.')),
      ]),
      InputRecordTables: v.intersect([
        GlueTablesSchema,
        v.pipe(v.any(), v.description('A list of Glue table definitions used by the transform.')),
      ]),
      Parameters: v.intersect([
        TransformParametersSchema,
        v.pipe(
          v.any(),
          v.description('The configuration parameters that are specific to the algorithm used.'),
        ),
      ]),
      EvaluationMetrics: v.intersect([
        EvaluationMetricsSchema,
        v.pipe(v.any(), v.description('The latest evaluation metrics.')),
      ]),
      LabelCount: v.intersect([
        LabelCountSchema,
        v.pipe(v.any(), v.description('The number of labels available for this transform.')),
      ]),
      Schema: v.intersect([
        TransformSchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>Map&lt;Column, Type&gt;</code> object that represents the schema that this transform accepts. Has an upper bound of 100 columns.',
          ),
        ),
      ]),
      Role: v.intersect([
        RoleStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or Amazon Resource Name (ARN) of the IAM role with the required permissions.',
          ),
        ),
      ]),
      GlueVersion: v.intersect([
        GlueVersionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
          ),
        ),
      ]),
      MaxCapacity: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
          ),
        ),
      ]),
      WorkerType: v.intersect([
        WorkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul>',
          ),
        ),
      ]),
      NumberOfWorkers: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of workers of a defined <code>workerType</code> that are allocated when this task runs.',
          ),
        ),
      ]),
      Timeout: v.intersect([
        TimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timeout for a task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
          ),
        ),
      ]),
      MaxRetries: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of times to retry a task for this transform after a task run fails.',
          ),
        ),
      ]),
      TransformEncryption: v.intersect([
        TransformEncryptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMLTransformResponse' }),
)

export type GetMLTransformResponse = v.InferOutput<typeof GetMLTransformResponseSchema>

export const GetMLTransformRequestSchema = v.pipe(
  v.object({
    TransformId: v.intersect([
      HashStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the transform, generated at the time that the transform was created.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetMLTransformRequest' }),
)

export type GetMLTransformRequest = v.InferOutput<typeof GetMLTransformRequestSchema>

export const MLTransformSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TransformId: v.intersect([
          HashStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique transform ID that is generated for the machine learning transform. The ID is guaranteed to be unique and does not change.',
            ),
          ),
        ]),
        Name: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A user-defined name for the machine learning transform. Names are not guaranteed unique and can be changed at any time.',
            ),
          ),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A user-defined, long-form description text for the machine learning transform. Descriptions are not guaranteed to be unique and can be changed at any time.',
            ),
          ),
        ]),
        Status: v.intersect([
          TransformStatusTypeSchema,
          v.pipe(v.any(), v.description('The current status of the machine learning transform.')),
        ]),
        CreatedOn: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A timestamp. The time and date that this machine learning transform was created.',
            ),
          ),
        ]),
        LastModifiedOn: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A timestamp. The last point in time when this machine learning transform was modified.',
            ),
          ),
        ]),
        InputRecordTables: v.intersect([
          GlueTablesSchema,
          v.pipe(v.any(), v.description('A list of Glue table definitions used by the transform.')),
        ]),
        Parameters: v.intersect([
          TransformParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>TransformParameters</code> object. You can use parameters to tune (customize) the behavior of the machine learning transform by specifying what data it learns from and your preference on various tradeoffs (such as precious vs. recall, or accuracy vs. cost).',
            ),
          ),
        ]),
        EvaluationMetrics: v.intersect([
          EvaluationMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An <code>EvaluationMetrics</code> object. Evaluation metrics provide an estimate of the quality of your machine learning transform.',
            ),
          ),
        ]),
        LabelCount: v.intersect([
          LabelCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'A count identifier for the labeling files generated by Glue for this transform. As you create a better transform, you can iteratively download, label, and upload the labeling file.',
            ),
          ),
        ]),
        Schema: v.intersect([
          TransformSchemaSchema,
          v.pipe(
            v.any(),
            v.description(
              'A map of key-value pairs representing the columns and data types that this transform can run against. Has an upper bound of 100 columns.',
            ),
          ),
        ]),
        Role: v.intersect([
          RoleStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name or Amazon Resource Name (ARN) of the IAM role with the required permissions. The required permissions include both Glue service role permissions to Glue resources, and Amazon S3 permissions required by the transform. </p> <ul> <li> <p>This role needs Glue service role permissions to allow access to resources in Glue. See <a href="https://docs.aws.amazon.com/glue/latest/dg/attach-policy-iam-user.html">Attach a Policy to IAM Users That Access Glue</a>.</p> </li> <li> <p>This role needs permission to your Amazon Simple Storage Service (Amazon S3) sources, targets, temporary directory, scripts, and any libraries used by the task run for this transform.</p> </li> </ul>',
            ),
          ),
        ]),
        GlueVersion: v.intersect([
          GlueVersionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
            ),
          ),
        ]),
        MaxCapacity: v.intersect([
          NullableDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="http://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
            ),
          ),
        ]),
        WorkerType: v.intersect([
          WorkerTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of predefined worker that is allocated when a task of this transform runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul>',
            ),
          ),
        ]),
        NumberOfWorkers: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of workers of a defined <code>workerType</code> that are allocated when a task of the transform runs.</p> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p>',
            ),
          ),
        ]),
        Timeout: v.intersect([
          TimeoutSchema,
          v.pipe(
            v.any(),
            v.description('The timeout in minutes of the machine learning transform.'),
          ),
        ]),
        MaxRetries: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of times to retry after an <code>MLTaskRun</code> of the machine learning transform fails.',
            ),
          ),
        ]),
        TransformEncryption: v.intersect([
          TransformEncryptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A structure for a machine learning transform.'),
  ),
  v.metadata({ ref: 'MLTransform' }),
)

export type MLTransform = v.InferOutput<typeof MLTransformSchema>

export const TransformListSchema = v.pipe(
  v.array(MLTransformSchema),
  v.metadata({ ref: 'TransformList' }),
)

export type TransformList = v.InferOutput<typeof TransformListSchema>

export const GetMLTransformsResponseSchema = v.pipe(
  v.object({
    Transforms: v.intersect([
      TransformListSchema,
      v.pipe(v.any(), v.description('A list of machine learning transforms.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A pagination token, if more results are available.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetMLTransformsResponse' }),
)

export type GetMLTransformsResponse = v.InferOutput<typeof GetMLTransformsResponseSchema>

export const TransformFilterCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique transform name that is used to filter the machine learning transforms.',
            ),
          ),
        ]),
        TransformType: v.intersect([
          TransformTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of machine learning transform that is used to filter the machine learning transforms.',
            ),
          ),
        ]),
        Status: v.intersect([
          TransformStatusTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the list of machine learning transforms by the last known status of the transforms (to indicate whether a transform can be used or not). One of "NOT_READY", "READY", or "DELETING".',
            ),
          ),
        ]),
        GlueVersion: v.intersect([
          GlueVersionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
            ),
          ),
        ]),
        CreatedBefore: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time and date before which the transforms were created.'),
          ),
        ]),
        CreatedAfter: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time and date after which the transforms were created.'),
          ),
        ]),
        LastModifiedBefore: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter on transforms last modified before this date.')),
        ]),
        LastModifiedAfter: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter on transforms last modified after this date.')),
        ]),
        Schema: v.intersect([
          TransformSchemaSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters on datasets with a specific schema. The <code>Map&lt;Column, Type&gt;</code> object is an array of key-value pairs representing the schema this transform accepts, where <code>Column</code> is the name of a column, and <code>Type</code> is the type of the data such as an integer or string. Has an upper bound of 100 columns.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The criteria used to filter the machine learning transforms.'),
  ),
  v.metadata({ ref: 'TransformFilterCriteria' }),
)

export type TransformFilterCriteria = v.InferOutput<typeof TransformFilterCriteriaSchema>

export const TransformSortColumnTypeSchema = v.pipe(
  v.picklist(['NAME', 'TRANSFORM_TYPE', 'STATUS', 'CREATED', 'LAST_MODIFIED']),
  v.metadata({ ref: 'TransformSortColumnType' }),
)

export type TransformSortColumnType = v.InferOutput<typeof TransformSortColumnTypeSchema>

export const TransformSortCriteriaSchema = v.pipe(
  v.pipe(
    v.object({
      Column: v.intersect([
        TransformSortColumnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The column to be used in the sorting criteria that are associated with the machine learning transform.',
          ),
        ),
      ]),
      SortDirection: v.intersect([
        SortDirectionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sort direction to be used in the sorting criteria that are associated with the machine learning transform.',
          ),
        ),
      ]),
    }),
    v.description('The sorting criteria that are associated with the machine learning transform.'),
  ),
  v.metadata({ ref: 'TransformSortCriteria' }),
)

export type TransformSortCriteria = v.InferOutput<typeof TransformSortCriteriaSchema>

export const GetMLTransformsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A paginated token to offset the results.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
      Filter: v.intersect([
        TransformFilterCriteriaSchema,
        v.pipe(v.any(), v.description('The filter transformation criteria.')),
      ]),
      Sort: v.intersect([
        TransformSortCriteriaSchema,
        v.pipe(v.any(), v.description('The sorting criteria.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMLTransformsRequest' }),
)

export type GetMLTransformsRequest = v.InferOutput<typeof GetMLTransformsRequestSchema>

export const TableNameSchema = v.pipe(v.string(), v.metadata({ ref: 'TableName' }))

export type TableName = v.InferOutput<typeof TableNameSchema>

export const SchemaPathStringSchema = v.pipe(v.string(), v.metadata({ ref: 'SchemaPathString' }))

export type SchemaPathString = v.InferOutput<typeof SchemaPathStringSchema>

export const FieldTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'FieldType' }))

export type FieldType = v.InferOutput<typeof FieldTypeSchema>

export const MappingEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SourceTable: v.intersect([
          TableNameSchema,
          v.pipe(v.any(), v.description('The name of the source table.')),
        ]),
        SourcePath: v.intersect([
          SchemaPathStringSchema,
          v.pipe(v.any(), v.description('The source path.')),
        ]),
        SourceType: v.intersect([
          FieldTypeSchema,
          v.pipe(v.any(), v.description('The source type.')),
        ]),
        TargetTable: v.intersect([
          TableNameSchema,
          v.pipe(v.any(), v.description('The target table.')),
        ]),
        TargetPath: v.intersect([
          SchemaPathStringSchema,
          v.pipe(v.any(), v.description('The target path.')),
        ]),
        TargetType: v.intersect([
          FieldTypeSchema,
          v.pipe(v.any(), v.description('The target type.')),
        ]),
      }),
    ),
    v.description('Defines a mapping.'),
  ),
  v.metadata({ ref: 'MappingEntry' }),
)

export type MappingEntry = v.InferOutput<typeof MappingEntrySchema>

export const MappingListSchema = v.pipe(
  v.array(MappingEntrySchema),
  v.metadata({ ref: 'MappingList' }),
)

export type MappingList = v.InferOutput<typeof MappingListSchema>

export const GetMappingResponseSchema = v.pipe(
  v.object({
    Mapping: v.intersect([
      MappingListSchema,
      v.pipe(v.any(), v.description('A list of mappings to the specified targets.')),
    ]),
  }),
  v.metadata({ ref: 'GetMappingResponse' }),
)

export type GetMappingResponse = v.InferOutput<typeof GetMappingResponseSchema>

export const CatalogEntrySchema = v.pipe(
  v.pipe(
    v.object({
      DatabaseName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The database in which the table metadata resides.')),
      ]),
      TableName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the table in question.')),
      ]),
    }),
    v.description('Specifies a table definition in the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'CatalogEntry' }),
)

export type CatalogEntry = v.InferOutput<typeof CatalogEntrySchema>

export const CatalogEntriesSchema = v.pipe(
  v.array(CatalogEntrySchema),
  v.metadata({ ref: 'CatalogEntries' }),
)

export type CatalogEntries = v.InferOutput<typeof CatalogEntriesSchema>

export const LocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Jdbc: v.intersect([
          CodeGenNodeArgsSchema,
          v.pipe(v.any(), v.description('A JDBC location.')),
        ]),
        S3: v.intersect([
          CodeGenNodeArgsSchema,
          v.pipe(v.any(), v.description('An Amazon Simple Storage Service (Amazon S3) location.')),
        ]),
        DynamoDB: v.intersect([
          CodeGenNodeArgsSchema,
          v.pipe(v.any(), v.description('An Amazon DynamoDB table location.')),
        ]),
      }),
    ),
    v.description('The location of resources.'),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const GetMappingRequestSchema = v.pipe(
  v.object({
    Source: v.intersect([
      CatalogEntrySchema,
      v.pipe(v.any(), v.description('Specifies the source table.')),
    ]),
    Sinks: v.optional(
      v.intersect([
        CatalogEntriesSchema,
        v.pipe(v.any(), v.description('A list of target tables.')),
      ]),
    ),
    Location: v.optional(
      v.intersect([LocationSchema, v.pipe(v.any(), v.description('Parameters for the mapping.'))]),
    ),
  }),
  v.metadata({ ref: 'GetMappingRequest' }),
)

export type GetMappingRequest = v.InferOutput<typeof GetMappingRequestSchema>

export const GetPartitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Partition: v.intersect([
        PartitionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The requested information, in the form of a <code>Partition</code> object.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPartitionResponse' }),
)

export type GetPartitionResponse = v.InferOutput<typeof GetPartitionResponseSchema>

export const GetPartitionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database where the partition resides.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description("The name of the partition's table.")),
    ]),
    PartitionValues: v.intersect([
      ValueStringListSchema,
      v.pipe(v.any(), v.description('The values that define the partition.')),
    ]),
  }),
  v.metadata({ ref: 'GetPartitionRequest' }),
)

export type GetPartitionRequest = v.InferOutput<typeof GetPartitionRequestSchema>

export const KeySchemaElementSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of a partition key.')),
      ]),
      Type: v.intersect([
        ColumnTypeStringSchema,
        v.pipe(v.any(), v.description('The type of a partition key.')),
      ]),
    }),
    v.description('A partition key pair consisting of a name and a type.'),
  ),
  v.metadata({ ref: 'KeySchemaElement' }),
)

export type KeySchemaElement = v.InferOutput<typeof KeySchemaElementSchema>

export const KeySchemaElementListSchema = v.pipe(
  v.pipe(v.array(KeySchemaElementSchema), v.minLength(1)),
  v.metadata({ ref: 'KeySchemaElementList' }),
)

export type KeySchemaElementList = v.InferOutput<typeof KeySchemaElementListSchema>

export const PartitionIndexStatusSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'DELETING', 'FAILED']),
  v.metadata({ ref: 'PartitionIndexStatus' }),
)

export type PartitionIndexStatus = v.InferOutput<typeof PartitionIndexStatusSchema>

export const BackfillErrorCodeSchema = v.pipe(
  v.picklist([
    'ENCRYPTED_PARTITION_ERROR',
    'INTERNAL_ERROR',
    'INVALID_PARTITION_TYPE_DATA_ERROR',
    'MISSING_PARTITION_VALUE_ERROR',
    'UNSUPPORTED_PARTITION_CHARACTER_ERROR',
  ]),
  v.metadata({ ref: 'BackfillErrorCode' }),
)

export type BackfillErrorCode = v.InferOutput<typeof BackfillErrorCodeSchema>

export const BackfillErroredPartitionsListSchema = v.pipe(
  v.array(PartitionValueListSchema),
  v.metadata({ ref: 'BackfillErroredPartitionsList' }),
)

export type BackfillErroredPartitionsList = v.InferOutput<
  typeof BackfillErroredPartitionsListSchema
>

export const BackfillErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Code: v.intersect([
          BackfillErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The error code for an error that occurred when registering partition indexes for an existing table.',
            ),
          ),
        ]),
        Partitions: v.intersect([
          BackfillErroredPartitionsListSchema,
          v.pipe(
            v.any(),
            v.description('A list of a limited number of partitions in the response.'),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>A list of errors that can occur when registering partition indexes for an existing table.</p> <p>These errors give the details about why an index registration failed and provide a limited number of partitions in the response, so that you can fix the partitions at fault and try registering the index again. The most common set of errors that can occur are categorized as follows:</p> <ul> <li> <p>EncryptedPartitionError: The partitions are encrypted.</p> </li> <li> <p>InvalidPartitionTypeDataError: The partition value doesn't match the data type for that partition column.</p> </li> <li> <p>MissingPartitionValueError: The partitions are encrypted.</p> </li> <li> <p>UnsupportedPartitionCharacterError: Characters inside the partition value are not supported. For example: U+0000 , U+0001, U+0002.</p> </li> <li> <p>InternalError: Any error which does not belong to other error codes.</p> </li> </ul>",
    ),
  ),
  v.metadata({ ref: 'BackfillError' }),
)

export type BackfillError = v.InferOutput<typeof BackfillErrorSchema>

export const BackfillErrorsSchema = v.pipe(
  v.array(BackfillErrorSchema),
  v.metadata({ ref: 'BackfillErrors' }),
)

export type BackfillErrors = v.InferOutput<typeof BackfillErrorsSchema>

export const PartitionIndexDescriptorSchema = v.pipe(
  v.pipe(
    v.object({
      IndexName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the partition index.')),
      ]),
      Keys: v.intersect([
        KeySchemaElementListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of one or more keys, as <code>KeySchemaElement</code> structures, for the partition index.',
          ),
        ),
      ]),
      IndexStatus: v.intersect([
        PartitionIndexStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the partition index. </p> <p>The possible statuses are:</p> <ul> <li> <p>CREATING: The index is being created. When an index is in a CREATING state, the index or its table cannot be deleted.</p> </li> <li> <p>ACTIVE: The index creation succeeds.</p> </li> <li> <p>FAILED: The index creation fails. </p> </li> <li> <p>DELETING: The index is deleted from the list of indexes.</p> </li> </ul>',
          ),
        ),
      ]),
      BackfillErrors: v.optional(
        v.intersect([
          BackfillErrorsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of errors that can occur when registering partition indexes for an existing table.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A descriptor for a partition index in a table.'),
  ),
  v.metadata({ ref: 'PartitionIndexDescriptor' }),
)

export type PartitionIndexDescriptor = v.InferOutput<typeof PartitionIndexDescriptorSchema>

export const PartitionIndexDescriptorListSchema = v.pipe(
  v.array(PartitionIndexDescriptorSchema),
  v.metadata({ ref: 'PartitionIndexDescriptorList' }),
)

export type PartitionIndexDescriptorList = v.InferOutput<typeof PartitionIndexDescriptorListSchema>

export const GetPartitionIndexesResponseSchema = v.pipe(
  v.partial(
    v.object({
      PartitionIndexDescriptorList: v.intersect([
        PartitionIndexDescriptorListSchema,
        v.pipe(v.any(), v.description('A list of index descriptors.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, present if the current list segment is not the last.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPartitionIndexesResponse' }),
)

export type GetPartitionIndexesResponse = v.InferOutput<typeof GetPartitionIndexesResponseSchema>

export const GetPartitionIndexesRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(v.any(), v.description('The catalog ID where the table resides.')),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the name of a database from which you want to retrieve partition indexes.',
        ),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the name of a table for which you want to retrieve the partition indexes.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description('A continuation token, included if this is a continuation call.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetPartitionIndexesRequest' }),
)

export type GetPartitionIndexesRequest = v.InferOutput<typeof GetPartitionIndexesRequestSchema>

export const GetPartitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Partitions: v.intersect([
        PartitionListSchema,
        v.pipe(v.any(), v.description('A list of requested partitions.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if the returned list of partitions does not include the last one.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPartitionsResponse' }),
)

export type GetPartitionsResponse = v.InferOutput<typeof GetPartitionsResponseSchema>

export const PredicateStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'PredicateString' }),
)

export type PredicateString = v.InferOutput<typeof PredicateStringSchema>

export const TotalSegmentsIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'TotalSegmentsInteger' }),
)

export type TotalSegmentsInteger = v.InferOutput<typeof TotalSegmentsIntegerSchema>

export const SegmentSchema = v.pipe(
  v.pipe(
    v.object({
      SegmentNumber: v.intersect([
        NonNegativeIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The zero-based index number of the segment. For example, if the total number of segments is 4, <code>SegmentNumber</code> values range from 0 through 3.',
          ),
        ),
      ]),
      TotalSegments: v.intersect([
        TotalSegmentsIntegerSchema,
        v.pipe(v.any(), v.description('The total number of segments.')),
      ]),
    }),
    v.description(
      "Defines a non-overlapping region of a table's partitions, allowing multiple requests to be run in parallel.",
    ),
  ),
  v.metadata({ ref: 'Segment' }),
)

export type Segment = v.InferOutput<typeof SegmentSchema>

export const BooleanNullableSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BooleanNullable' }))

export type BooleanNullable = v.InferOutput<typeof BooleanNullableSchema>

export const GetPartitionsRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the partitions in question reside. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database where the partitions reside.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description("The name of the partitions' table.")),
    ]),
    Expression: v.optional(
      v.intersect([
        PredicateStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An expression that filters the partitions to be returned.</p> <p>The expression uses SQL syntax similar to the SQL <code>WHERE</code> filter clause. The SQL statement parser <a href=\"http://jsqlparser.sourceforge.net/home.php\">JSQLParser</a> parses the expression. </p> <p> <i>Operators</i>: The following are the operators that you can use in the <code>Expression</code> API call:</p> <dl> <dt>=</dt> <dd> <p>Checks whether the values of the two operands are equal; if yes, then the condition becomes true.</p> <p>Example: Assume 'variable a' holds 10 and 'variable b' holds 20. </p> <p>(a = b) is not true.</p> </dd> <dt>&lt; &gt;</dt> <dd> <p>Checks whether the values of two operands are equal; if the values are not equal, then the condition becomes true.</p> <p>Example: (a &lt; &gt; b) is true.</p> </dd> <dt>&gt;</dt> <dd> <p>Checks whether the value of the left operand is greater than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt; b) is not true.</p> </dd> <dt>&lt;</dt> <dd> <p>Checks whether the value of the left operand is less than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt; b) is true.</p> </dd> <dt>&gt;=</dt> <dd> <p>Checks whether the value of the left operand is greater than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt;= b) is not true.</p> </dd> <dt>&lt;=</dt> <dd> <p>Checks whether the value of the left operand is less than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt;= b) is true.</p> </dd> <dt>AND, OR, IN, BETWEEN, LIKE, NOT, IS NULL</dt> <dd> <p>Logical operators.</p> </dd> </dl> <p> <i>Supported Partition Key Types</i>: The following are the supported partition keys.</p> <ul> <li> <p> <code>string</code> </p> </li> <li> <p> <code>date</code> </p> </li> <li> <p> <code>timestamp</code> </p> </li> <li> <p> <code>int</code> </p> </li> <li> <p> <code>bigint</code> </p> </li> <li> <p> <code>long</code> </p> </li> <li> <p> <code>tinyint</code> </p> </li> <li> <p> <code>smallint</code> </p> </li> <li> <p> <code>decimal</code> </p> </li> </ul> <p>If an type is encountered that is not valid, an exception is thrown. </p> <p>The following list shows the valid operators on each type. When you define a crawler, the <code>partitionKey</code> type is created as a <code>STRING</code>, to be compatible with the catalog partitions. </p> <p> <i>Sample API Call</i>: </p>",
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if this is not the first call to retrieve these partitions.',
          ),
        ),
      ]),
    ),
    Segment: v.optional(
      v.intersect([
        SegmentSchema,
        v.pipe(
          v.any(),
          v.description("The segment of the table's partitions to scan in this request."),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of partitions to return in a single response.'),
        ),
      ]),
    ),
    ExcludeColumnSchema: v.optional(
      v.intersect([
        BooleanNullableSchema,
        v.pipe(
          v.any(),
          v.description(
            'When true, specifies not returning the partition column schema. Useful when you are interested only in other partition attributes such as partition values or location. This approach avoids the problem of a large response by not returning duplicate data.',
          ),
        ),
      ]),
    ),
    TransactionId: v.optional(
      v.intersect([
        TransactionIdStringSchema,
        v.pipe(
          v.any(),
          v.description('The transaction ID at which to read the partition contents.'),
        ),
      ]),
    ),
    QueryAsOfTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time as of when to read the partition contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetPartitionsRequest' }),
)

export type GetPartitionsRequest = v.InferOutput<typeof GetPartitionsRequestSchema>

export const GetPlanResponseSchema = v.pipe(
  v.partial(
    v.object({
      PythonScript: v.intersect([
        PythonScriptSchema,
        v.pipe(v.any(), v.description('A Python script to perform the mapping.')),
      ]),
      ScalaCode: v.intersect([
        ScalaCodeSchema,
        v.pipe(v.any(), v.description('The Scala code to perform the mapping.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPlanResponse' }),
)

export type GetPlanResponse = v.InferOutput<typeof GetPlanResponseSchema>

export const AdditionalPlanOptionsMapSchema = v.pipe(
  v.record(v.string(), GenericStringSchema),
  v.metadata({ ref: 'AdditionalPlanOptionsMap' }),
)

export type AdditionalPlanOptionsMap = v.InferOutput<typeof AdditionalPlanOptionsMapSchema>

export const GetPlanRequestSchema = v.pipe(
  v.object({
    Mapping: v.intersect([
      MappingListSchema,
      v.pipe(v.any(), v.description('The list of mappings from a source table to target tables.')),
    ]),
    Source: v.intersect([CatalogEntrySchema, v.pipe(v.any(), v.description('The source table.'))]),
    Sinks: v.optional(
      v.intersect([CatalogEntriesSchema, v.pipe(v.any(), v.description('The target tables.'))]),
    ),
    Location: v.optional(
      v.intersect([
        LocationSchema,
        v.pipe(v.any(), v.description('The parameters for the mapping.')),
      ]),
    ),
    Language: v.optional(
      v.intersect([
        LanguageSchema,
        v.pipe(
          v.any(),
          v.description('The programming language of the code to perform the mapping.'),
        ),
      ]),
    ),
    AdditionalPlanOptionsMap: v.optional(
      v.intersect([
        AdditionalPlanOptionsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A map to hold additional optional key-value parameters.</p> <p>Currently, these key-value pairs are supported:</p> <ul> <li> <p> <code>inferSchema</code>  —  Specifies whether to set <code>inferSchema</code> to true or false for the default script generated by an Glue job. For example, to set <code>inferSchema</code> to true, pass the following key value pair:</p> <p> <code>--additional-plan-options-map \'{"inferSchema":"true"}\'</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetPlanRequest' }),
)

export type GetPlanRequest = v.InferOutput<typeof GetPlanRequestSchema>

export const CreatedTimestampSchema = v.pipe(v.string(), v.metadata({ ref: 'CreatedTimestamp' }))

export type CreatedTimestamp = v.InferOutput<typeof CreatedTimestampSchema>

export const UpdatedTimestampSchema = v.pipe(v.string(), v.metadata({ ref: 'UpdatedTimestamp' }))

export type UpdatedTimestamp = v.InferOutput<typeof UpdatedTimestampSchema>

export const GetRegistryResponseSchema = v.pipe(
  v.partial(
    v.object({
      RegistryName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name of the registry.')),
      ]),
      RegistryArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the registry.')),
      ]),
      Description: v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('A description of the registry.')),
      ]),
      Status: v.intersect([
        RegistryStatusSchema,
        v.pipe(v.any(), v.description('The status of the registry.')),
      ]),
      CreatedTime: v.intersect([
        CreatedTimestampSchema,
        v.pipe(v.any(), v.description('The date and time the registry was created.')),
      ]),
      UpdatedTime: v.intersect([
        UpdatedTimestampSchema,
        v.pipe(v.any(), v.description('The date and time the registry was updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRegistryResponse' }),
)

export type GetRegistryResponse = v.InferOutput<typeof GetRegistryResponseSchema>

export const GetRegistryInputSchema = v.pipe(
  v.object({
    RegistryId: v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetRegistryInput' }),
)

export type GetRegistryInput = v.InferOutput<typeof GetRegistryInputSchema>

export const PolicyJsonStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(2)),
  v.metadata({ ref: 'PolicyJsonString' }),
)

export type PolicyJsonString = v.InferOutput<typeof PolicyJsonStringSchema>

export const GluePolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PolicyInJson: v.intersect([
          PolicyJsonStringSchema,
          v.pipe(v.any(), v.description('Contains the requested policy document, in JSON format.')),
        ]),
        PolicyHash: v.intersect([
          HashStringSchema,
          v.pipe(v.any(), v.description('Contains the hash value associated with this policy.')),
        ]),
        CreateTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time at which the policy was created.')),
        ]),
        UpdateTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time at which the policy was last updated.')),
        ]),
      }),
    ),
    v.description('A structure for returning a resource policy.'),
  ),
  v.metadata({ ref: 'GluePolicy' }),
)

export type GluePolicy = v.InferOutput<typeof GluePolicySchema>

export const GetResourcePoliciesResponseListSchema = v.pipe(
  v.array(GluePolicySchema),
  v.metadata({ ref: 'GetResourcePoliciesResponseList' }),
)

export type GetResourcePoliciesResponseList = v.InferOutput<
  typeof GetResourcePoliciesResponseListSchema
>

export const GetResourcePoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      GetResourcePoliciesResponseList: v.intersect([
        GetResourcePoliciesResponseListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the individual resource policies and the account-level resource policy.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if the returned list does not contain the last resource policy available.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourcePoliciesResponse' }),
)

export type GetResourcePoliciesResponse = v.InferOutput<typeof GetResourcePoliciesResponseSchema>

export const GetResourcePoliciesRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation request.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of a list to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourcePoliciesRequest' }),
)

export type GetResourcePoliciesRequest = v.InferOutput<typeof GetResourcePoliciesRequestSchema>

export const GetResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      PolicyInJson: v.intersect([
        PolicyJsonStringSchema,
        v.pipe(v.any(), v.description('Contains the requested policy document, in JSON format.')),
      ]),
      PolicyHash: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('Contains the hash value associated with this policy.')),
      ]),
      CreateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time at which the policy was created.')),
      ]),
      UpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time at which the policy was last updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourcePolicyResponse' }),
)

export type GetResourcePolicyResponse = v.InferOutput<typeof GetResourcePolicyResponseSchema>

export const GetResourcePolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Glue resource for which to retrieve the resource policy. If not supplied, the Data Catalog resource policy is returned. Use <code>GetResourcePolicies</code> to view all existing resource policies. For more information see <a href="https://docs.aws.amazon.com/glue/latest/dg/glue-specifying-resource-arns.html">Specifying Glue Resource ARNs</a>. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourcePolicyRequest' }),
)

export type GetResourcePolicyRequest = v.InferOutput<typeof GetResourcePolicyRequestSchema>

export const GetSchemaResponseSchema = v.pipe(
  v.partial(
    v.object({
      RegistryName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name of the registry.')),
      ]),
      RegistryArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the registry.')),
      ]),
      SchemaName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name of the schema.')),
      ]),
      SchemaArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the schema.')),
      ]),
      Description: v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('A description of schema if specified when created')),
      ]),
      DataFormat: v.intersect([
        DataFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
          ),
        ),
      ]),
      Compatibility: v.intersect([
        CompatibilitySchema,
        v.pipe(v.any(), v.description('The compatibility mode of the schema.')),
      ]),
      SchemaCheckpoint: v.intersect([
        SchemaCheckpointNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of the checkpoint (the last time the compatibility mode was changed).',
          ),
        ),
      ]),
      LatestSchemaVersion: v.intersect([
        VersionLongNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The latest version of the schema associated with the returned schema definition.',
          ),
        ),
      ]),
      NextSchemaVersion: v.intersect([
        VersionLongNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next version of the schema associated with the returned schema definition.',
          ),
        ),
      ]),
      SchemaStatus: v.intersect([
        SchemaStatusSchema,
        v.pipe(v.any(), v.description('The status of the schema.')),
      ]),
      CreatedTime: v.intersect([
        CreatedTimestampSchema,
        v.pipe(v.any(), v.description('The date and time the schema was created.')),
      ]),
      UpdatedTime: v.intersect([
        UpdatedTimestampSchema,
        v.pipe(v.any(), v.description('The date and time the schema was updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSchemaResponse' }),
)

export type GetSchemaResponse = v.InferOutput<typeof GetSchemaResponseSchema>

export const GetSchemaInputSchema = v.pipe(
  v.object({
    SchemaId: v.intersect([
      SchemaIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetSchemaInput' }),
)

export type GetSchemaInput = v.InferOutput<typeof GetSchemaInputSchema>

export const GetSchemaByDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      SchemaVersionId: v.intersect([
        SchemaVersionIdStringSchema,
        v.pipe(v.any(), v.description('The schema ID of the schema version.')),
      ]),
      SchemaArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the schema.')),
      ]),
      DataFormat: v.intersect([
        DataFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
          ),
        ),
      ]),
      Status: v.intersect([
        SchemaVersionStatusSchema,
        v.pipe(v.any(), v.description('The status of the schema version.')),
      ]),
      CreatedTime: v.intersect([
        CreatedTimestampSchema,
        v.pipe(v.any(), v.description('The date and time the schema was created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSchemaByDefinitionResponse' }),
)

export type GetSchemaByDefinitionResponse = v.InferOutput<
  typeof GetSchemaByDefinitionResponseSchema
>

export const GetSchemaByDefinitionInputSchema = v.pipe(
  v.object({
    SchemaId: v.intersect([
      SchemaIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>',
        ),
      ),
    ]),
    SchemaDefinition: v.intersect([
      SchemaDefinitionStringSchema,
      v.pipe(
        v.any(),
        v.description('The definition of the schema for which schema details are required.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetSchemaByDefinitionInput' }),
)

export type GetSchemaByDefinitionInput = v.InferOutput<typeof GetSchemaByDefinitionInputSchema>

export const GetSchemaVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      SchemaVersionId: v.intersect([
        SchemaVersionIdStringSchema,
        v.pipe(v.any(), v.description('The <code>SchemaVersionId</code> of the schema version.')),
      ]),
      SchemaDefinition: v.intersect([
        SchemaDefinitionStringSchema,
        v.pipe(v.any(), v.description('The schema definition for the schema ID.')),
      ]),
      DataFormat: v.intersect([
        DataFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
          ),
        ),
      ]),
      SchemaArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the schema.')),
      ]),
      VersionNumber: v.intersect([
        VersionLongNumberSchema,
        v.pipe(v.any(), v.description('The version number of the schema.')),
      ]),
      Status: v.intersect([
        SchemaVersionStatusSchema,
        v.pipe(v.any(), v.description('The status of the schema version. ')),
      ]),
      CreatedTime: v.intersect([
        CreatedTimestampSchema,
        v.pipe(v.any(), v.description('The date and time the schema version was created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSchemaVersionResponse' }),
)

export type GetSchemaVersionResponse = v.InferOutput<typeof GetSchemaVersionResponseSchema>

export const LatestSchemaVersionBooleanSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'LatestSchemaVersionBoolean' }),
)

export type LatestSchemaVersionBoolean = v.InferOutput<typeof LatestSchemaVersionBooleanSchema>

export const SchemaVersionNumberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LatestVersion: v.intersect([
          LatestSchemaVersionBooleanSchema,
          v.pipe(v.any(), v.description('The latest version available for the schema.')),
        ]),
        VersionNumber: v.intersect([
          VersionLongNumberSchema,
          v.pipe(v.any(), v.description('The version number of the schema.')),
        ]),
      }),
    ),
    v.description('A structure containing the schema version information.'),
  ),
  v.metadata({ ref: 'SchemaVersionNumber' }),
)

export type SchemaVersionNumber = v.InferOutput<typeof SchemaVersionNumberSchema>

export const GetSchemaVersionInputSchema = v.pipe(
  v.partial(
    v.object({
      SchemaId: v.intersect([
        SchemaIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
          ),
        ),
      ]),
      SchemaVersionId: v.intersect([
        SchemaVersionIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>SchemaVersionId</code> of the schema version. This field is required for fetching by schema ID. Either this or the <code>SchemaId</code> wrapper has to be provided.',
          ),
        ),
      ]),
      SchemaVersionNumber: v.intersect([
        SchemaVersionNumberSchema,
        v.pipe(v.any(), v.description('The version number of the schema.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSchemaVersionInput' }),
)

export type GetSchemaVersionInput = v.InferOutput<typeof GetSchemaVersionInputSchema>

export const SchemaDefinitionDiffSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(340000)),
  v.metadata({ ref: 'SchemaDefinitionDiff' }),
)

export type SchemaDefinitionDiff = v.InferOutput<typeof SchemaDefinitionDiffSchema>

export const GetSchemaVersionsDiffResponseSchema = v.pipe(
  v.partial(
    v.object({
      Diff: v.intersect([
        SchemaDefinitionDiffSchema,
        v.pipe(
          v.any(),
          v.description('The difference between schemas as a string in JsonPatch format.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSchemaVersionsDiffResponse' }),
)

export type GetSchemaVersionsDiffResponse = v.InferOutput<
  typeof GetSchemaVersionsDiffResponseSchema
>

export const SchemaDiffTypeSchema = v.pipe(
  v.literal('SYNTAX_DIFF'),
  v.metadata({ ref: 'SchemaDiffType' }),
)

export type SchemaDiffType = v.InferOutput<typeof SchemaDiffTypeSchema>

export const GetSchemaVersionsDiffInputSchema = v.pipe(
  v.object({
    SchemaId: v.intersect([
      SchemaIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>',
        ),
      ),
    ]),
    FirstSchemaVersionNumber: v.intersect([
      SchemaVersionNumberSchema,
      v.pipe(v.any(), v.description('The first of the two schema versions to be compared.')),
    ]),
    SecondSchemaVersionNumber: v.intersect([
      SchemaVersionNumberSchema,
      v.pipe(v.any(), v.description('The second of the two schema versions to be compared.')),
    ]),
    SchemaDiffType: v.intersect([
      SchemaDiffTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Refers to <code>SYNTAX_DIFF</code>, which is the currently supported diff type.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetSchemaVersionsDiffInput' }),
)

export type GetSchemaVersionsDiffInput = v.InferOutput<typeof GetSchemaVersionsDiffInputSchema>

export const SecurityConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the security configuration.')),
        ]),
        CreatedTimeStamp: v.intersect([
          TimestampValueSchema,
          v.pipe(
            v.any(),
            v.description('The time at which this security configuration was created.'),
          ),
        ]),
        EncryptionConfiguration: v.intersect([
          EncryptionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The encryption configuration associated with this security configuration.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies a security configuration.'),
  ),
  v.metadata({ ref: 'SecurityConfiguration' }),
)

export type SecurityConfiguration = v.InferOutput<typeof SecurityConfigurationSchema>

export const GetSecurityConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      SecurityConfiguration: v.intersect([
        SecurityConfigurationSchema,
        v.pipe(v.any(), v.description('The requested security configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSecurityConfigurationResponse' }),
)

export type GetSecurityConfigurationResponse = v.InferOutput<
  typeof GetSecurityConfigurationResponseSchema
>

export const GetSecurityConfigurationRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the security configuration to retrieve.')),
    ]),
  }),
  v.metadata({ ref: 'GetSecurityConfigurationRequest' }),
)

export type GetSecurityConfigurationRequest = v.InferOutput<
  typeof GetSecurityConfigurationRequestSchema
>

export const SecurityConfigurationListSchema = v.pipe(
  v.array(SecurityConfigurationSchema),
  v.metadata({ ref: 'SecurityConfigurationList' }),
)

export type SecurityConfigurationList = v.InferOutput<typeof SecurityConfigurationListSchema>

export const GetSecurityConfigurationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      SecurityConfigurations: v.intersect([
        SecurityConfigurationListSchema,
        v.pipe(v.any(), v.description('A list of security configurations.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if there are more security configurations to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSecurityConfigurationsResponse' }),
)

export type GetSecurityConfigurationsResponse = v.InferOutput<
  typeof GetSecurityConfigurationsResponseSchema
>

export const GetSecurityConfigurationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSecurityConfigurationsRequest' }),
)

export type GetSecurityConfigurationsRequest = v.InferOutput<
  typeof GetSecurityConfigurationsRequestSchema
>

export const GetSessionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Session: v.intersect([
        SessionSchema,
        v.pipe(v.any(), v.description('The session object is returned in the response.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSessionResponse' }),
)

export type GetSessionResponse = v.InferOutput<typeof GetSessionResponseSchema>

export const GetSessionRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([NameStringSchema, v.pipe(v.any(), v.description('The ID of the session. '))]),
    RequestOrigin: v.optional(
      v.intersect([
        OrchestrationNameStringSchema,
        v.pipe(v.any(), v.description('The origin of the request. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetSessionRequest' }),
)

export type GetSessionRequest = v.InferOutput<typeof GetSessionRequestSchema>

export const StatementStateSchema = v.pipe(
  v.picklist(['WAITING', 'RUNNING', 'AVAILABLE', 'CANCELLING', 'CANCELLED', 'ERROR']),
  v.metadata({ ref: 'StatementState' }),
)

export type StatementState = v.InferOutput<typeof StatementStateSchema>

export const StatementOutputDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TextPlain: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The code execution output in text format.')),
        ]),
      }),
    ),
    v.description('The code execution output in JSON format.'),
  ),
  v.metadata({ ref: 'StatementOutputData' }),
)

export type StatementOutputData = v.InferOutput<typeof StatementOutputDataSchema>

export const StatementOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Data: v.intersect([
          StatementOutputDataSchema,
          v.pipe(v.any(), v.description('The code execution output.')),
        ]),
        ExecutionCount: v.intersect([
          IntegerValueSchema,
          v.pipe(v.any(), v.description('The execution count of the output.')),
        ]),
        Status: v.intersect([
          StatementStateSchema,
          v.pipe(v.any(), v.description('The status of the code execution output.')),
        ]),
        ErrorName: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The name of the error in the output.')),
        ]),
        ErrorValue: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The error value of the output.')),
        ]),
        Traceback: v.intersect([
          OrchestrationStringListSchema,
          v.pipe(v.any(), v.description('The traceback of the output.')),
        ]),
      }),
    ),
    v.description('The code execution output in JSON format.'),
  ),
  v.metadata({ ref: 'StatementOutput' }),
)

export type StatementOutput = v.InferOutput<typeof StatementOutputSchema>

export const LongValueSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LongValue' }),
)

export type LongValue = v.InferOutput<typeof LongValueSchema>

export const StatementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          IntegerValueSchema,
          v.pipe(v.any(), v.description('The ID of the statement.')),
        ]),
        Code: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The execution code of the statement.')),
        ]),
        State: v.intersect([
          StatementStateSchema,
          v.pipe(v.any(), v.description('The state while request is actioned.')),
        ]),
        Output: v.intersect([
          StatementOutputSchema,
          v.pipe(v.any(), v.description('The output in JSON.')),
        ]),
        Progress: v.intersect([
          DoubleValueSchema,
          v.pipe(v.any(), v.description('The code execution progress.')),
        ]),
        StartedOn: v.intersect([
          LongValueSchema,
          v.pipe(
            v.any(),
            v.description('The unix time and date that the job definition was started.'),
          ),
        ]),
        CompletedOn: v.intersect([
          LongValueSchema,
          v.pipe(
            v.any(),
            v.description('The unix time and date that the job definition was completed.'),
          ),
        ]),
      }),
    ),
    v.description('The statement or request for a particular action to occur in a session.'),
  ),
  v.metadata({ ref: 'Statement' }),
)

export type Statement = v.InferOutput<typeof StatementSchema>

export const GetStatementResponseSchema = v.pipe(
  v.partial(
    v.object({
      Statement: v.intersect([
        StatementSchema,
        v.pipe(v.any(), v.description('Returns the statement.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetStatementResponse' }),
)

export type GetStatementResponse = v.InferOutput<typeof GetStatementResponseSchema>

export const GetStatementRequestSchema = v.pipe(
  v.object({
    SessionId: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The Session ID of the statement.')),
    ]),
    Id: v.intersect([
      IntegerValueSchema,
      v.pipe(v.any(), v.description('The Id of the statement.')),
    ]),
    RequestOrigin: v.optional(
      v.intersect([
        OrchestrationNameStringSchema,
        v.pipe(v.any(), v.description('The origin of the request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetStatementRequest' }),
)

export type GetStatementRequest = v.InferOutput<typeof GetStatementRequestSchema>

export const FederatedTableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Identifier: v.intersect([
          FederationIdentifierSchema,
          v.pipe(v.any(), v.description('A unique identifier for the federated table.')),
        ]),
        DatabaseIdentifier: v.intersect([
          FederationIdentifierSchema,
          v.pipe(v.any(), v.description('A unique identifier for the federated database.')),
        ]),
        ConnectionName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the connection to the external metastore.')),
        ]),
      }),
    ),
    v.description('A table that points to an entity outside the Glue Data Catalog.'),
  ),
  v.metadata({ ref: 'FederatedTable' }),
)

export type FederatedTable = v.InferOutput<typeof FederatedTableSchema>

export const TableSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The table name. For Hive compatibility, this must be entirely lowercase.'),
        ),
      ]),
      DatabaseName: v.optional(
        v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the database where the table metadata resides. For Hive compatibility, this must be all lowercase.',
            ),
          ),
        ]),
      ),
      Description: v.optional(
        v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A description of the table.')),
        ]),
      ),
      Owner: v.optional(
        v.intersect([NameStringSchema, v.pipe(v.any(), v.description('The owner of the table.'))]),
      ),
      CreateTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time when the table definition was created in the Data Catalog.'),
          ),
        ]),
      ),
      UpdateTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The last time that the table was updated.')),
        ]),
      ),
      LastAccessTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The last time that the table was accessed. This is usually taken from HDFS, and might not be reliable.',
            ),
          ),
        ]),
      ),
      LastAnalyzedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The last time that column statistics were computed for this table.'),
          ),
        ]),
      ),
      Retention: v.optional(
        v.intersect([
          NonNegativeIntegerSchema,
          v.pipe(v.any(), v.description('The retention time for this table.')),
        ]),
      ),
      StorageDescriptor: v.optional(
        v.intersect([
          StorageDescriptorSchema,
          v.pipe(
            v.any(),
            v.description(
              'A storage descriptor containing information about the physical storage of this table.',
            ),
          ),
        ]),
      ),
      PartitionKeys: v.optional(
        v.intersect([
          ColumnListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of columns by which the table is partitioned. Only primitive types are supported as partition keys.</p> <p>When you create a table used by Amazon Athena, and you do not specify any <code>partitionKeys</code>, you must at least set the value of <code>partitionKeys</code> to an empty list. For example:</p> <p> <code>"PartitionKeys": []</code> </p>',
            ),
          ),
        ]),
      ),
      ViewOriginalText: v.optional(
        v.intersect([
          ViewTextStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Included for Apache Hive compatibility. Not used in the normal course of Glue operations. If the table is a <code>VIRTUAL_VIEW</code>, certain Athena configuration encoded in base64.',
            ),
          ),
        ]),
      ),
      ViewExpandedText: v.optional(
        v.intersect([
          ViewTextStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Included for Apache Hive compatibility. Not used in the normal course of Glue operations.',
            ),
          ),
        ]),
      ),
      TableType: v.optional(
        v.intersect([
          TableTypeStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of this table. Glue will create tables with the <code>EXTERNAL_TABLE</code> type. Other services, such as Athena, may create tables with additional table types. </p> <p>Glue related table types:</p> <dl> <dt>EXTERNAL_TABLE</dt> <dd> <p>Hive compatible attribute - indicates a non-Hive managed table.</p> </dd> <dt>GOVERNED</dt> <dd> <p>Used by Lake Formation. The Glue Data Catalog understands <code>GOVERNED</code>.</p> </dd> </dl>',
            ),
          ),
        ]),
      ),
      Parameters: v.optional(
        v.intersect([
          ParametersMapSchema,
          v.pipe(
            v.any(),
            v.description('These key-value pairs define properties associated with the table.'),
          ),
        ]),
      ),
      CreatedBy: v.optional(
        v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The person or entity who created the table.')),
        ]),
      ),
      IsRegisteredWithLakeFormation: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether the table has been registered with Lake Formation.'),
          ),
        ]),
      ),
      TargetTable: v.optional(
        v.intersect([
          TableIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>TableIdentifier</code> structure that describes a target table for resource linking.',
            ),
          ),
        ]),
      ),
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(v.any(), v.description('The ID of the Data Catalog in which the table resides.')),
        ]),
      ),
      VersionId: v.optional(
        v.intersect([
          VersionStringSchema,
          v.pipe(v.any(), v.description('The ID of the table version.')),
        ]),
      ),
      FederatedTable: v.optional(
        v.intersect([
          FederatedTableSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>FederatedTable</code> structure that references an entity outside the Glue Data Catalog.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents a collection of related data organized in columns and rows.'),
  ),
  v.metadata({ ref: 'Table' }),
)

export type Table = v.InferOutput<typeof TableSchema>

export const GetTableResponseSchema = v.pipe(
  v.partial(
    v.object({
      Table: v.intersect([
        TableSchema,
        v.pipe(
          v.any(),
          v.description('The <code>Table</code> object that defines the specified table.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTableResponse' }),
)

export type GetTableResponse = v.InferOutput<typeof GetTableResponseSchema>

export const GetTableRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    Name: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the table for which to retrieve the definition. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    TransactionId: v.optional(
      v.intersect([
        TransactionIdStringSchema,
        v.pipe(v.any(), v.description('The transaction ID at which to read the table contents. ')),
      ]),
    ),
    QueryAsOfTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetTableRequest' }),
)

export type GetTableRequest = v.InferOutput<typeof GetTableRequestSchema>

export const TableVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Table: v.intersect([TableSchema, v.pipe(v.any(), v.description('The table in question.'))]),
        VersionId: v.intersect([
          VersionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID value that identifies this table version. A <code>VersionId</code> is a string representation of an integer. Each version is incremented by 1.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies a version of a table.'),
  ),
  v.metadata({ ref: 'TableVersion' }),
)

export type TableVersion = v.InferOutput<typeof TableVersionSchema>

export const GetTableVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      TableVersion: v.intersect([
        TableVersionSchema,
        v.pipe(v.any(), v.description('The requested table version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTableVersionResponse' }),
)

export type GetTableVersionResponse = v.InferOutput<typeof GetTableVersionResponseSchema>

export const GetTableVersionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the table. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    VersionId: v.optional(
      v.intersect([
        VersionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID value of the table version to be retrieved. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetTableVersionRequest' }),
)

export type GetTableVersionRequest = v.InferOutput<typeof GetTableVersionRequestSchema>

export const GetTableVersionsListSchema = v.pipe(
  v.array(TableVersionSchema),
  v.metadata({ ref: 'GetTableVersionsList' }),
)

export type GetTableVersionsList = v.InferOutput<typeof GetTableVersionsListSchema>

export const GetTableVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      TableVersions: v.intersect([
        GetTableVersionsListSchema,
        v.pipe(
          v.any(),
          v.description('A list of strings identifying available versions of the specified table.'),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if the list of available versions does not include the last one.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTableVersionsResponse' }),
)

export type GetTableVersionsResponse = v.InferOutput<typeof GetTableVersionsResponseSchema>

export const GetTableVersionsRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the table. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is not the first call.')),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        CatalogGetterPageSizeSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of table versions to return in one response.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetTableVersionsRequest' }),
)

export type GetTableVersionsRequest = v.InferOutput<typeof GetTableVersionsRequestSchema>

export const TableListSchema = v.pipe(v.array(TableSchema), v.metadata({ ref: 'TableList' }))

export type TableList = v.InferOutput<typeof TableListSchema>

export const GetTablesResponseSchema = v.pipe(
  v.partial(
    v.object({
      TableList: v.intersect([
        TableListSchema,
        v.pipe(v.any(), v.description('A list of the requested <code>Table</code> objects.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, present if the current list segment is not the last.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTablesResponse' }),
)

export type GetTablesResponse = v.InferOutput<typeof GetTablesResponseSchema>

export const FilterStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'FilterString' }),
)

export type FilterString = v.InferOutput<typeof FilterStringSchema>

export const GetTablesRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The database in the catalog whose tables to list. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    Expression: v.optional(
      v.intersect([
        FilterStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A regular expression pattern. If present, only those tables whose names match the pattern are returned.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description('A continuation token, included if this is a continuation call.'),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        CatalogGetterPageSizeSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of tables to return in a single response.'),
        ),
      ]),
    ),
    TransactionId: v.optional(
      v.intersect([
        TransactionIdStringSchema,
        v.pipe(v.any(), v.description('The transaction ID at which to read the table contents.')),
      ]),
    ),
    QueryAsOfTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetTablesRequest' }),
)

export type GetTablesRequest = v.InferOutput<typeof GetTablesRequestSchema>

export const GetTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('The requested tags.'))]),
    }),
  ),
  v.metadata({ ref: 'GetTagsResponse' }),
)

export type GetTagsResponse = v.InferOutput<typeof GetTagsResponseSchema>

export const GetTagsRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      GlueResourceArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the resource for which to retrieve tags.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetTagsRequest' }),
)

export type GetTagsRequest = v.InferOutput<typeof GetTagsRequestSchema>

export const GetTriggerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Trigger: v.intersect([
        TriggerSchema,
        v.pipe(v.any(), v.description('The requested trigger definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTriggerResponse' }),
)

export type GetTriggerResponse = v.InferOutput<typeof GetTriggerResponseSchema>

export const GetTriggerRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the trigger to retrieve.')),
    ]),
  }),
  v.metadata({ ref: 'GetTriggerRequest' }),
)

export type GetTriggerRequest = v.InferOutput<typeof GetTriggerRequestSchema>

export const GetTriggersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Triggers: v.intersect([
        TriggerListSchema,
        v.pipe(v.any(), v.description('A list of triggers for the specified job.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if not all the requested triggers have yet been returned.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTriggersResponse' }),
)

export type GetTriggersResponse = v.InferOutput<typeof GetTriggersResponseSchema>

export const GetTriggersRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
      DependentJobName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the job to retrieve triggers for. The trigger that can start this job is returned, and if there is no such trigger, all triggers are returned.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of the response.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTriggersRequest' }),
)

export type GetTriggersRequest = v.InferOutput<typeof GetTriggersRequestSchema>

export const GetUnfilteredPartitionMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      Partition: v.intersect([
        PartitionSchema,
        v.pipe(v.any(), v.description('A Partition object containing the partition metadata.')),
      ]),
      AuthorizedColumns: v.intersect([
        NameStringListSchema,
        v.pipe(
          v.any(),
          v.description('A list of column names that the user has been granted access to.'),
        ),
      ]),
      IsRegisteredWithLakeFormation: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value that indicates whether the partition location is registered with Lake Formation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetUnfilteredPartitionMetadataResponse' }),
)

export type GetUnfilteredPartitionMetadataResponse = v.InferOutput<
  typeof GetUnfilteredPartitionMetadataResponseSchema
>

export const AuditContextStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'AuditContextString' }),
)

export type AuditContextString = v.InferOutput<typeof AuditContextStringSchema>

export const AuditColumnNamesListSchema = v.pipe(
  v.array(ColumnNameStringSchema),
  v.metadata({ ref: 'AuditColumnNamesList' }),
)

export type AuditColumnNamesList = v.InferOutput<typeof AuditColumnNamesListSchema>

export const AuditContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AdditionalAuditContext: v.intersect([
          AuditContextStringSchema,
          v.pipe(
            v.any(),
            v.description('A string containing the additional audit context information.'),
          ),
        ]),
        RequestedColumns: v.intersect([
          AuditColumnNamesListSchema,
          v.pipe(v.any(), v.description('The requested columns for audit.')),
        ]),
        AllColumnsRequested: v.intersect([
          NullableBooleanSchema,
          v.pipe(v.any(), v.description('All columns request for audit.')),
        ]),
      }),
    ),
    v.description('A structure containing the Lake Formation audit context.'),
  ),
  v.metadata({ ref: 'AuditContext' }),
)

export type AuditContext = v.InferOutput<typeof AuditContextSchema>

export const PermissionTypeSchema = v.pipe(
  v.picklist([
    'COLUMN_PERMISSION',
    'CELL_FILTER_PERMISSION',
    'NESTED_PERMISSION',
    'NESTED_CELL_PERMISSION',
  ]),
  v.metadata({ ref: 'PermissionType' }),
)

export type PermissionType = v.InferOutput<typeof PermissionTypeSchema>

export const PermissionTypeListSchema = v.pipe(
  v.pipe(v.array(PermissionTypeSchema), v.minLength(1), v.maxLength(255)),
  v.metadata({ ref: 'PermissionTypeList' }),
)

export type PermissionTypeList = v.InferOutput<typeof PermissionTypeListSchema>

export const GetUnfilteredPartitionMetadataRequestSchema = v.pipe(
  v.object({
    CatalogId: v.intersect([
      CatalogIdStringSchema,
      v.pipe(v.any(), v.description('The catalog ID where the partition resides.')),
    ]),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('(Required) Specifies the name of a database that contains the partition.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('(Required) Specifies the name of a table that contains the partition.'),
      ),
    ]),
    PartitionValues: v.intersect([
      ValueStringListSchema,
      v.pipe(v.any(), v.description('(Required) A list of partition key values.')),
    ]),
    AuditContext: v.optional(
      v.intersect([
        AuditContextSchema,
        v.pipe(
          v.any(),
          v.description('A structure containing Lake Formation audit context information.'),
        ),
      ]),
    ),
    SupportedPermissionTypes: v.intersect([
      PermissionTypeListSchema,
      v.pipe(v.any(), v.description('(Required) A list of supported permission types. ')),
    ]),
  }),
  v.metadata({ ref: 'GetUnfilteredPartitionMetadataRequest' }),
)

export type GetUnfilteredPartitionMetadataRequest = v.InferOutput<
  typeof GetUnfilteredPartitionMetadataRequestSchema
>

export const PermissionTypeMismatchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PermissionTypeMismatchException' }),
)

export type PermissionTypeMismatchException = v.InferOutput<
  typeof PermissionTypeMismatchExceptionSchema
>

export const UnfilteredPartitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Partition: v.intersect([
          PartitionSchema,
          v.pipe(v.any(), v.description('The partition object.')),
        ]),
        AuthorizedColumns: v.intersect([
          NameStringListSchema,
          v.pipe(v.any(), v.description('The list of columns the user has permissions to access.')),
        ]),
        IsRegisteredWithLakeFormation: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value indicating that the partition location is registered with Lake Formation.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A partition that contains unfiltered metadata.'),
  ),
  v.metadata({ ref: 'UnfilteredPartition' }),
)

export type UnfilteredPartition = v.InferOutput<typeof UnfilteredPartitionSchema>

export const UnfilteredPartitionListSchema = v.pipe(
  v.array(UnfilteredPartitionSchema),
  v.metadata({ ref: 'UnfilteredPartitionList' }),
)

export type UnfilteredPartitionList = v.InferOutput<typeof UnfilteredPartitionListSchema>

export const GetUnfilteredPartitionsMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      UnfilteredPartitions: v.intersect([
        UnfilteredPartitionListSchema,
        v.pipe(v.any(), v.description('A list of requested partitions.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if the returned list of partitions does not include the last one.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetUnfilteredPartitionsMetadataResponse' }),
)

export type GetUnfilteredPartitionsMetadataResponse = v.InferOutput<
  typeof GetUnfilteredPartitionsMetadataResponseSchema
>

export const GetUnfilteredPartitionsMetadataRequestSchema = v.pipe(
  v.object({
    CatalogId: v.intersect([
      CatalogIdStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the Data Catalog where the partitions in question reside. If none is provided, the AWS account ID is used by default. ',
        ),
      ),
    ]),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database where the partitions reside.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the table that contains the partition.')),
    ]),
    Expression: v.optional(
      v.intersect([
        PredicateStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An expression that filters the partitions to be returned.</p> <p>The expression uses SQL syntax similar to the SQL <code>WHERE</code> filter clause. The SQL statement parser <a href=\"http://jsqlparser.sourceforge.net/home.php\">JSQLParser</a> parses the expression. </p> <p> <i>Operators</i>: The following are the operators that you can use in the <code>Expression</code> API call:</p> <dl> <dt>=</dt> <dd> <p>Checks whether the values of the two operands are equal; if yes, then the condition becomes true.</p> <p>Example: Assume 'variable a' holds 10 and 'variable b' holds 20. </p> <p>(a = b) is not true.</p> </dd> <dt>&lt; &gt;</dt> <dd> <p>Checks whether the values of two operands are equal; if the values are not equal, then the condition becomes true.</p> <p>Example: (a &lt; &gt; b) is true.</p> </dd> <dt>&gt;</dt> <dd> <p>Checks whether the value of the left operand is greater than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt; b) is not true.</p> </dd> <dt>&lt;</dt> <dd> <p>Checks whether the value of the left operand is less than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt; b) is true.</p> </dd> <dt>&gt;=</dt> <dd> <p>Checks whether the value of the left operand is greater than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt;= b) is not true.</p> </dd> <dt>&lt;=</dt> <dd> <p>Checks whether the value of the left operand is less than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt;= b) is true.</p> </dd> <dt>AND, OR, IN, BETWEEN, LIKE, NOT, IS NULL</dt> <dd> <p>Logical operators.</p> </dd> </dl> <p> <i>Supported Partition Key Types</i>: The following are the supported partition keys.</p> <ul> <li> <p> <code>string</code> </p> </li> <li> <p> <code>date</code> </p> </li> <li> <p> <code>timestamp</code> </p> </li> <li> <p> <code>int</code> </p> </li> <li> <p> <code>bigint</code> </p> </li> <li> <p> <code>long</code> </p> </li> <li> <p> <code>tinyint</code> </p> </li> <li> <p> <code>smallint</code> </p> </li> <li> <p> <code>decimal</code> </p> </li> </ul> <p>If an type is encountered that is not valid, an exception is thrown. </p>",
          ),
        ),
      ]),
    ),
    AuditContext: v.optional(
      v.intersect([
        AuditContextSchema,
        v.pipe(
          v.any(),
          v.description('A structure containing Lake Formation audit context information.'),
        ),
      ]),
    ),
    SupportedPermissionTypes: v.intersect([
      PermissionTypeListSchema,
      v.pipe(v.any(), v.description('A list of supported permission types. ')),
    ]),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if this is not the first call to retrieve these partitions.',
          ),
        ),
      ]),
    ),
    Segment: v.optional(
      v.intersect([
        SegmentSchema,
        v.pipe(
          v.any(),
          v.description("The segment of the table's partitions to scan in this request."),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of partitions to return in a single response.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetUnfilteredPartitionsMetadataRequest' }),
)

export type GetUnfilteredPartitionsMetadataRequest = v.InferOutput<
  typeof GetUnfilteredPartitionsMetadataRequestSchema
>

export const ColumnRowFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ColumnName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('A string containing the name of the column.')),
        ]),
        RowFilterExpression: v.intersect([
          PredicateStringSchema,
          v.pipe(v.any(), v.description('A string containing the row-level filter expression.')),
        ]),
      }),
    ),
    v.description('A filter that uses both column-level and row-level filtering.'),
  ),
  v.metadata({ ref: 'ColumnRowFilter' }),
)

export type ColumnRowFilter = v.InferOutput<typeof ColumnRowFilterSchema>

export const ColumnRowFilterListSchema = v.pipe(
  v.array(ColumnRowFilterSchema),
  v.metadata({ ref: 'ColumnRowFilterList' }),
)

export type ColumnRowFilterList = v.InferOutput<typeof ColumnRowFilterListSchema>

export const GetUnfilteredTableMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      Table: v.intersect([
        TableSchema,
        v.pipe(v.any(), v.description('A Table object containing the table metadata.')),
      ]),
      AuthorizedColumns: v.intersect([
        NameStringListSchema,
        v.pipe(
          v.any(),
          v.description('A list of column names that the user has been granted access to.'),
        ),
      ]),
      IsRegisteredWithLakeFormation: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value that indicates whether the partition location is registered with Lake Formation.',
          ),
        ),
      ]),
      CellFilters: v.intersect([
        ColumnRowFilterListSchema,
        v.pipe(v.any(), v.description('A list of column row filters.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetUnfilteredTableMetadataResponse' }),
)

export type GetUnfilteredTableMetadataResponse = v.InferOutput<
  typeof GetUnfilteredTableMetadataResponseSchema
>

export const GetUnfilteredTableMetadataRequestSchema = v.pipe(
  v.object({
    CatalogId: v.intersect([
      CatalogIdStringSchema,
      v.pipe(v.any(), v.description('The catalog ID where the table resides.')),
    ]),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('(Required) Specifies the name of a database that contains the table.'),
      ),
    ]),
    Name: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Required) Specifies the name of a table for which you are requesting metadata.',
        ),
      ),
    ]),
    AuditContext: v.optional(
      v.intersect([
        AuditContextSchema,
        v.pipe(
          v.any(),
          v.description('A structure containing Lake Formation audit context information.'),
        ),
      ]),
    ),
    SupportedPermissionTypes: v.intersect([
      PermissionTypeListSchema,
      v.pipe(v.any(), v.description('(Required) A list of supported permission types. ')),
    ]),
  }),
  v.metadata({ ref: 'GetUnfilteredTableMetadataRequest' }),
)

export type GetUnfilteredTableMetadataRequest = v.InferOutput<
  typeof GetUnfilteredTableMetadataRequestSchema
>

export const UserDefinedFunctionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FunctionName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the function.')),
        ]),
        DatabaseName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the catalog database that contains the function.'),
          ),
        ]),
        ClassName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The Java class that contains the function code.')),
        ]),
        OwnerName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The owner of the function.')),
        ]),
        OwnerType: v.intersect([
          PrincipalTypeSchema,
          v.pipe(v.any(), v.description('The owner type.')),
        ]),
        CreateTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which the function was created.')),
        ]),
        ResourceUris: v.intersect([
          ResourceUriListSchema,
          v.pipe(v.any(), v.description('The resource URIs for the function.')),
        ]),
        CatalogId: v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the Data Catalog in which the function resides.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the equivalent of a Hive user-defined function (<code>UDF</code>) definition.',
    ),
  ),
  v.metadata({ ref: 'UserDefinedFunction' }),
)

export type UserDefinedFunction = v.InferOutput<typeof UserDefinedFunctionSchema>

export const GetUserDefinedFunctionResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserDefinedFunction: v.intersect([
        UserDefinedFunctionSchema,
        v.pipe(v.any(), v.description('The requested function definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetUserDefinedFunctionResponse' }),
)

export type GetUserDefinedFunctionResponse = v.InferOutput<
  typeof GetUserDefinedFunctionResponseSchema
>

export const GetUserDefinedFunctionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the function to be retrieved is located. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database where the function is located.'),
      ),
    ]),
    FunctionName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the function.')),
    ]),
  }),
  v.metadata({ ref: 'GetUserDefinedFunctionRequest' }),
)

export type GetUserDefinedFunctionRequest = v.InferOutput<
  typeof GetUserDefinedFunctionRequestSchema
>

export const UserDefinedFunctionListSchema = v.pipe(
  v.array(UserDefinedFunctionSchema),
  v.metadata({ ref: 'UserDefinedFunctionList' }),
)

export type UserDefinedFunctionList = v.InferOutput<typeof UserDefinedFunctionListSchema>

export const GetUserDefinedFunctionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserDefinedFunctions: v.intersect([
        UserDefinedFunctionListSchema,
        v.pipe(v.any(), v.description('A list of requested function definitions.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if the list of functions returned does not include the last requested function.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetUserDefinedFunctionsResponse' }),
)

export type GetUserDefinedFunctionsResponse = v.InferOutput<
  typeof GetUserDefinedFunctionsResponseSchema
>

export const GetUserDefinedFunctionsRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the functions to be retrieved are located. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.optional(
      v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the catalog database where the functions are located. If none is provided, functions from all the databases across the catalog will be returned.',
          ),
        ),
      ]),
    ),
    Pattern: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional function-name pattern string that filters the function definitions returned.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        CatalogGetterPageSizeSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of functions to return in one response.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetUserDefinedFunctionsRequest' }),
)

export type GetUserDefinedFunctionsRequest = v.InferOutput<
  typeof GetUserDefinedFunctionsRequestSchema
>

export const GetWorkflowResponseSchema = v.pipe(
  v.partial(
    v.object({
      Workflow: v.intersect([
        WorkflowSchema,
        v.pipe(v.any(), v.description('The resource metadata for the workflow.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWorkflowResponse' }),
)

export type GetWorkflowResponse = v.InferOutput<typeof GetWorkflowResponseSchema>

export const GetWorkflowRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the workflow to retrieve.')),
    ]),
    IncludeGraph: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to include a graph when returning the workflow resource metadata.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetWorkflowRequest' }),
)

export type GetWorkflowRequest = v.InferOutput<typeof GetWorkflowRequestSchema>

export const GetWorkflowRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      Run: v.intersect([
        WorkflowRunSchema,
        v.pipe(v.any(), v.description('The requested workflow run metadata.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWorkflowRunResponse' }),
)

export type GetWorkflowRunResponse = v.InferOutput<typeof GetWorkflowRunResponseSchema>

export const GetWorkflowRunRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the workflow being run.')),
    ]),
    RunId: v.intersect([
      IdStringSchema,
      v.pipe(v.any(), v.description('The ID of the workflow run.')),
    ]),
    IncludeGraph: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether to include the workflow graph in response or not.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetWorkflowRunRequest' }),
)

export type GetWorkflowRunRequest = v.InferOutput<typeof GetWorkflowRunRequestSchema>

export const GetWorkflowRunPropertiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      RunProperties: v.intersect([
        WorkflowRunPropertiesSchema,
        v.pipe(
          v.any(),
          v.description('The workflow run properties which were set during the specified run.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWorkflowRunPropertiesResponse' }),
)

export type GetWorkflowRunPropertiesResponse = v.InferOutput<
  typeof GetWorkflowRunPropertiesResponseSchema
>

export const GetWorkflowRunPropertiesRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the workflow which was run.')),
    ]),
    RunId: v.intersect([
      IdStringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the workflow run whose run properties should be returned.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetWorkflowRunPropertiesRequest' }),
)

export type GetWorkflowRunPropertiesRequest = v.InferOutput<
  typeof GetWorkflowRunPropertiesRequestSchema
>

export const WorkflowRunsSchema = v.pipe(
  v.pipe(v.array(WorkflowRunSchema), v.minLength(1), v.maxLength(1000)),
  v.metadata({ ref: 'WorkflowRuns' }),
)

export type WorkflowRuns = v.InferOutput<typeof WorkflowRunsSchema>

export const GetWorkflowRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Runs: v.intersect([
        WorkflowRunsSchema,
        v.pipe(v.any(), v.description('A list of workflow run metadata objects.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if not all requested workflow runs have been returned.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWorkflowRunsResponse' }),
)

export type GetWorkflowRunsResponse = v.InferOutput<typeof GetWorkflowRunsResponseSchema>

export const GetWorkflowRunsRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('Name of the workflow whose metadata of runs should be returned.'),
      ),
    ]),
    IncludeGraph: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether to include the workflow graph in response or not.'),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The maximum size of the response.')),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of workflow runs to be included in the response.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetWorkflowRunsRequest' }),
)

export type GetWorkflowRunsRequest = v.InferOutput<typeof GetWorkflowRunsRequestSchema>

export const ImportCatalogToGlueResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ImportCatalogToGlueResponse' }),
)

export type ImportCatalogToGlueResponse = v.InferOutput<typeof ImportCatalogToGlueResponseSchema>

export const ImportCatalogToGlueRequestSchema = v.pipe(
  v.partial(
    v.object({
      CatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the catalog to import. Currently, this should be the Amazon Web Services account ID.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ImportCatalogToGlueRequest' }),
)

export type ImportCatalogToGlueRequest = v.InferOutput<typeof ImportCatalogToGlueRequestSchema>

export const ListBlueprintsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Blueprints: v.intersect([
        BlueprintNamesSchema,
        v.pipe(v.any(), v.description('List of names of blueprints in the account.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('A continuation token, if not all blueprint names have been returned.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBlueprintsResponse' }),
)

export type ListBlueprintsResponse = v.InferOutput<typeof ListBlueprintsResponseSchema>

export const ListBlueprintsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation request.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of a list to return.')),
      ]),
      Tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Filters the list by an Amazon Web Services resource tag.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBlueprintsRequest' }),
)

export type ListBlueprintsRequest = v.InferOutput<typeof ListBlueprintsRequestSchema>

export const ListCrawlersResponseSchema = v.pipe(
  v.partial(
    v.object({
      CrawlerNames: v.intersect([
        CrawlerNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of all crawlers in the account, or the crawlers with the specified tags.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if the returned list does not contain the last metric available.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCrawlersResponse' }),
)

export type ListCrawlersResponse = v.InferOutput<typeof ListCrawlersResponseSchema>

export const ListCrawlersRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of a list to return.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation request.')),
      ]),
      Tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Specifies to return only these tagged resources.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCrawlersRequest' }),
)

export type ListCrawlersRequest = v.InferOutput<typeof ListCrawlersRequestSchema>

export const CrawlIdSchema = v.pipe(v.string(), v.metadata({ ref: 'CrawlId' }))

export type CrawlId = v.InferOutput<typeof CrawlIdSchema>

export const CrawlerHistoryStateSchema = v.pipe(
  v.picklist(['RUNNING', 'COMPLETED', 'FAILED', 'STOPPED']),
  v.metadata({ ref: 'CrawlerHistoryState' }),
)

export type CrawlerHistoryState = v.InferOutput<typeof CrawlerHistoryStateSchema>

export const CrawlerHistorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CrawlId: v.intersect([
          CrawlIdSchema,
          v.pipe(v.any(), v.description('A UUID identifier for each crawl.')),
        ]),
        State: v.intersect([
          CrawlerHistoryStateSchema,
          v.pipe(v.any(), v.description('The state of the crawl.')),
        ]),
        StartTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time on which the crawl started.')),
        ]),
        EndTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time on which the crawl ended.')),
        ]),
        Summary: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A run summary for the specific crawl in JSON. Contains the catalog tables and partitions that were added, updated, or deleted.',
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          DescriptionStringSchema,
          v.pipe(
            v.any(),
            v.description('If an error occurred, the error message associated with the crawl.'),
          ),
        ]),
        LogGroup: v.intersect([
          LogGroupSchema,
          v.pipe(v.any(), v.description('The log group associated with the crawl.')),
        ]),
        LogStream: v.intersect([
          LogStreamSchema,
          v.pipe(v.any(), v.description('The log stream associated with the crawl.')),
        ]),
        MessagePrefix: v.intersect([
          MessagePrefixSchema,
          v.pipe(v.any(), v.description('The prefix for a CloudWatch message about this crawl.')),
        ]),
        DPUHour: v.intersect([
          NonNegativeDoubleSchema,
          v.pipe(
            v.any(),
            v.description('The number of data processing units (DPU) used in hours for the crawl.'),
          ),
        ]),
      }),
    ),
    v.description('Contains the information for a run of a crawler.'),
  ),
  v.metadata({ ref: 'CrawlerHistory' }),
)

export type CrawlerHistory = v.InferOutput<typeof CrawlerHistorySchema>

export const CrawlerHistoryListSchema = v.pipe(
  v.array(CrawlerHistorySchema),
  v.metadata({ ref: 'CrawlerHistoryList' }),
)

export type CrawlerHistoryList = v.InferOutput<typeof CrawlerHistoryListSchema>

export const ListCrawlsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Crawls: v.intersect([
        CrawlerHistoryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>CrawlerHistory</code> objects representing the crawl runs that meet your criteria.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCrawlsResponse' }),
)

export type ListCrawlsResponse = v.InferOutput<typeof ListCrawlsResponseSchema>

export const FieldNameSchema = v.pipe(
  v.picklist(['CRAWL_ID', 'STATE', 'START_TIME', 'END_TIME', 'DPU_HOUR']),
  v.metadata({ ref: 'FieldName' }),
)

export type FieldName = v.InferOutput<typeof FieldNameSchema>

export const FilterOperatorSchema = v.pipe(
  v.picklist(['GT', 'GE', 'LT', 'LE', 'EQ', 'NE']),
  v.metadata({ ref: 'FilterOperator' }),
)

export type FilterOperator = v.InferOutput<typeof FilterOperatorSchema>

export const CrawlsFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FieldName: v.intersect([
          FieldNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A key used to filter the crawler runs for a specified crawler. Valid values for each of the field names are:</p> <ul> <li> <p> <code>CRAWL_ID</code>: A string representing the UUID identifier for a crawl.</p> </li> <li> <p> <code>STATE</code>: A string representing the state of the crawl.</p> </li> <li> <p> <code>START_TIME</code> and <code>END_TIME</code>: The epoch timestamp in milliseconds.</p> </li> <li> <p> <code>DPU_HOUR</code>: The number of data processing unit (DPU) hours used for the crawl.</p> </li> </ul>',
            ),
          ),
        ]),
        FilterOperator: v.intersect([
          FilterOperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A defined comparator that operates on the value. The available operators are:</p> <ul> <li> <p> <code>GT</code>: Greater than.</p> </li> <li> <p> <code>GE</code>: Greater than or equal to.</p> </li> <li> <p> <code>LT</code>: Less than.</p> </li> <li> <p> <code>LE</code>: Less than or equal to.</p> </li> <li> <p> <code>EQ</code>: Equal to.</p> </li> <li> <p> <code>NE</code>: Not equal to.</p> </li> </ul>',
            ),
          ),
        ]),
        FieldValue: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The value provided for comparison on the crawl field. ')),
        ]),
      }),
    ),
    v.description(
      'A list of fields, comparators and value that you can use to filter the crawler runs for a specified crawler.',
    ),
  ),
  v.metadata({ ref: 'CrawlsFilter' }),
)

export type CrawlsFilter = v.InferOutput<typeof CrawlsFilterSchema>

export const CrawlsFilterListSchema = v.pipe(
  v.array(CrawlsFilterSchema),
  v.metadata({ ref: 'CrawlsFilterList' }),
)

export type CrawlsFilterList = v.InferOutput<typeof CrawlsFilterListSchema>

export const ListCrawlsRequestSchema = v.pipe(
  v.object({
    CrawlerName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the crawler whose runs you want to retrieve.')),
    ]),
    MaxResults: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return. The default is 20, and maximum is 100.',
          ),
        ),
      ]),
    ),
    Filters: v.optional(
      v.intersect([
        CrawlsFilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the crawls by the criteria you specify in a list of <code>CrawlsFilter</code> objects.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListCrawlsRequest' }),
)

export type ListCrawlsRequest = v.InferOutput<typeof ListCrawlsRequestSchema>

export const ListCustomEntityTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      CustomEntityTypes: v.intersect([
        CustomEntityTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>CustomEntityType</code> objects representing custom patterns.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A pagination token, if more results are available.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCustomEntityTypesResponse' }),
)

export type ListCustomEntityTypesResponse = v.InferOutput<
  typeof ListCustomEntityTypesResponseSchema
>

export const ListCustomEntityTypesRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A paginated token to offset the results.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
      Tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('A list of key-value pair tags.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCustomEntityTypesRequest' }),
)

export type ListCustomEntityTypesRequest = v.InferOutput<typeof ListCustomEntityTypesRequestSchema>

export const DataQualityResultDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResultId: v.intersect([
          HashStringSchema,
          v.pipe(v.any(), v.description('The unique result ID for this data quality result.')),
        ]),
        DataSource: v.intersect([
          DataSourceSchema,
          v.pipe(v.any(), v.description('The table name associated with the data quality result.')),
        ]),
        JobName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The job name associated with the data quality result.')),
        ]),
        JobRunId: v.intersect([
          HashStringSchema,
          v.pipe(v.any(), v.description('The job run ID associated with the data quality result.')),
        ]),
        StartedOn: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time that the run started for this data quality result.'),
          ),
        ]),
      }),
    ),
    v.description('Describes a data quality result.'),
  ),
  v.metadata({ ref: 'DataQualityResultDescription' }),
)

export type DataQualityResultDescription = v.InferOutput<typeof DataQualityResultDescriptionSchema>

export const DataQualityResultDescriptionListSchema = v.pipe(
  v.array(DataQualityResultDescriptionSchema),
  v.metadata({ ref: 'DataQualityResultDescriptionList' }),
)

export type DataQualityResultDescriptionList = v.InferOutput<
  typeof DataQualityResultDescriptionListSchema
>

export const ListDataQualityResultsResponseSchema = v.pipe(
  v.object({
    Results: v.intersect([
      DataQualityResultDescriptionListSchema,
      v.pipe(
        v.any(),
        v.description('A list of <code>DataQualityResultDescription</code> objects.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A pagination token, if more results are available.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListDataQualityResultsResponse' }),
)

export type ListDataQualityResultsResponse = v.InferOutput<
  typeof ListDataQualityResultsResponseSchema
>

export const DataQualityResultFilterCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DataSource: v.intersect([
          DataSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filter results by the specified data source. For example, retrieving all results for an Glue table.',
            ),
          ),
        ]),
        JobName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('Filter results by the specified job name.')),
        ]),
        JobRunId: v.intersect([
          HashStringSchema,
          v.pipe(v.any(), v.description('Filter results by the specified job run ID.')),
        ]),
        StartedAfter: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter results by runs that started after this time.')),
        ]),
        StartedBefore: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter results by runs that started before this time.')),
        ]),
      }),
    ),
    v.description('Criteria used to return data quality results.'),
  ),
  v.metadata({ ref: 'DataQualityResultFilterCriteria' }),
)

export type DataQualityResultFilterCriteria = v.InferOutput<
  typeof DataQualityResultFilterCriteriaSchema
>

export const ListDataQualityResultsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filter: v.intersect([
        DataQualityResultFilterCriteriaSchema,
        v.pipe(v.any(), v.description('The filter criteria.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A paginated token to offset the results.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDataQualityResultsRequest' }),
)

export type ListDataQualityResultsRequest = v.InferOutput<
  typeof ListDataQualityResultsRequestSchema
>

export const DataQualityRuleRecommendationRunDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RunId: v.intersect([
          HashStringSchema,
          v.pipe(v.any(), v.description('The unique run identifier associated with this run.')),
        ]),
        Status: v.intersect([
          TaskStatusTypeSchema,
          v.pipe(v.any(), v.description('The status for this run.')),
        ]),
        StartedOn: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time when this run started.')),
        ]),
        DataSource: v.intersect([
          DataSourceSchema,
          v.pipe(
            v.any(),
            v.description('The data source (Glue table) associated with the recommendation run.'),
          ),
        ]),
      }),
    ),
    v.description('Describes the result of a data quality rule recommendation run.'),
  ),
  v.metadata({ ref: 'DataQualityRuleRecommendationRunDescription' }),
)

export type DataQualityRuleRecommendationRunDescription = v.InferOutput<
  typeof DataQualityRuleRecommendationRunDescriptionSchema
>

export const DataQualityRuleRecommendationRunListSchema = v.pipe(
  v.array(DataQualityRuleRecommendationRunDescriptionSchema),
  v.metadata({ ref: 'DataQualityRuleRecommendationRunList' }),
)

export type DataQualityRuleRecommendationRunList = v.InferOutput<
  typeof DataQualityRuleRecommendationRunListSchema
>

export const ListDataQualityRuleRecommendationRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Runs: v.intersect([
        DataQualityRuleRecommendationRunListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>DataQualityRuleRecommendationRunDescription</code> objects.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A pagination token, if more results are available.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDataQualityRuleRecommendationRunsResponse' }),
)

export type ListDataQualityRuleRecommendationRunsResponse = v.InferOutput<
  typeof ListDataQualityRuleRecommendationRunsResponseSchema
>

export const DataQualityRuleRecommendationRunFilterSchema = v.pipe(
  v.pipe(
    v.object({
      DataSource: v.intersect([
        DataSourceSchema,
        v.pipe(v.any(), v.description('Filter based on a specified data source (Glue table).')),
      ]),
      StartedBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('Filter based on time for results started before provided time.'),
          ),
        ]),
      ),
      StartedAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('Filter based on time for results started after provided time.'),
          ),
        ]),
      ),
    }),
    v.description('A filter for listing data quality recommendation runs.'),
  ),
  v.metadata({ ref: 'DataQualityRuleRecommendationRunFilter' }),
)

export type DataQualityRuleRecommendationRunFilter = v.InferOutput<
  typeof DataQualityRuleRecommendationRunFilterSchema
>

export const ListDataQualityRuleRecommendationRunsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filter: v.intersect([
        DataQualityRuleRecommendationRunFilterSchema,
        v.pipe(v.any(), v.description('The filter criteria.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A paginated token to offset the results.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDataQualityRuleRecommendationRunsRequest' }),
)

export type ListDataQualityRuleRecommendationRunsRequest = v.InferOutput<
  typeof ListDataQualityRuleRecommendationRunsRequestSchema
>

export const DataQualityRulesetEvaluationRunDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RunId: v.intersect([
          HashStringSchema,
          v.pipe(v.any(), v.description('The unique run identifier associated with this run.')),
        ]),
        Status: v.intersect([
          TaskStatusTypeSchema,
          v.pipe(v.any(), v.description('The status for this run.')),
        ]),
        StartedOn: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time when the run started.')),
        ]),
        DataSource: v.intersect([
          DataSourceSchema,
          v.pipe(
            v.any(),
            v.description('The data source (an Glue table) associated with the run.'),
          ),
        ]),
      }),
    ),
    v.description('Describes the result of a data quality ruleset evaluation run.'),
  ),
  v.metadata({ ref: 'DataQualityRulesetEvaluationRunDescription' }),
)

export type DataQualityRulesetEvaluationRunDescription = v.InferOutput<
  typeof DataQualityRulesetEvaluationRunDescriptionSchema
>

export const DataQualityRulesetEvaluationRunListSchema = v.pipe(
  v.array(DataQualityRulesetEvaluationRunDescriptionSchema),
  v.metadata({ ref: 'DataQualityRulesetEvaluationRunList' }),
)

export type DataQualityRulesetEvaluationRunList = v.InferOutput<
  typeof DataQualityRulesetEvaluationRunListSchema
>

export const ListDataQualityRulesetEvaluationRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Runs: v.intersect([
        DataQualityRulesetEvaluationRunListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>DataQualityRulesetEvaluationRunDescription</code> objects representing data quality ruleset runs.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A pagination token, if more results are available.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDataQualityRulesetEvaluationRunsResponse' }),
)

export type ListDataQualityRulesetEvaluationRunsResponse = v.InferOutput<
  typeof ListDataQualityRulesetEvaluationRunsResponseSchema
>

export const DataQualityRulesetEvaluationRunFilterSchema = v.pipe(
  v.pipe(
    v.object({
      DataSource: v.intersect([
        DataSourceSchema,
        v.pipe(
          v.any(),
          v.description('Filter based on a data source (an Glue table) associated with the run.'),
        ),
      ]),
      StartedBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter results by runs that started before this time.')),
        ]),
      ),
      StartedAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter results by runs that started after this time.')),
        ]),
      ),
    }),
    v.description('The filter criteria.'),
  ),
  v.metadata({ ref: 'DataQualityRulesetEvaluationRunFilter' }),
)

export type DataQualityRulesetEvaluationRunFilter = v.InferOutput<
  typeof DataQualityRulesetEvaluationRunFilterSchema
>

export const ListDataQualityRulesetEvaluationRunsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filter: v.intersect([
        DataQualityRulesetEvaluationRunFilterSchema,
        v.pipe(v.any(), v.description('The filter criteria.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A paginated token to offset the results.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDataQualityRulesetEvaluationRunsRequest' }),
)

export type ListDataQualityRulesetEvaluationRunsRequest = v.InferOutput<
  typeof ListDataQualityRulesetEvaluationRunsRequestSchema
>

export const DataQualityRulesetListDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the data quality ruleset.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A description of the data quality ruleset.')),
        ]),
        CreatedOn: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time the data quality ruleset was created.')),
        ]),
        LastModifiedOn: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The date and time the data quality ruleset was last modified.'),
          ),
        ]),
        TargetTable: v.intersect([
          DataQualityTargetTableSchema,
          v.pipe(v.any(), v.description('An object representing an Glue table.')),
        ]),
        RecommendationRunId: v.intersect([
          HashStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'When a ruleset was created from a recommendation run, this run ID is generated to link the two together.',
            ),
          ),
        ]),
        RuleCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(v.any(), v.description('The number of rules in the ruleset.')),
        ]),
      }),
    ),
    v.description(
      'Describes a data quality ruleset returned by <code>GetDataQualityRuleset</code>.',
    ),
  ),
  v.metadata({ ref: 'DataQualityRulesetListDetails' }),
)

export type DataQualityRulesetListDetails = v.InferOutput<
  typeof DataQualityRulesetListDetailsSchema
>

export const DataQualityRulesetListSchema = v.pipe(
  v.array(DataQualityRulesetListDetailsSchema),
  v.metadata({ ref: 'DataQualityRulesetList' }),
)

export type DataQualityRulesetList = v.InferOutput<typeof DataQualityRulesetListSchema>

export const ListDataQualityRulesetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Rulesets: v.intersect([
        DataQualityRulesetListSchema,
        v.pipe(
          v.any(),
          v.description('A paginated list of rulesets for the specified list of Glue tables.'),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A pagination token, if more results are available.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDataQualityRulesetsResponse' }),
)

export type ListDataQualityRulesetsResponse = v.InferOutput<
  typeof ListDataQualityRulesetsResponseSchema
>

export const DataQualityRulesetFilterCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the ruleset filter criteria.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('The description of the ruleset filter criteria.')),
        ]),
        CreatedBefore: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter on rulesets created before this date.')),
        ]),
        CreatedAfter: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter on rulesets created after this date.')),
        ]),
        LastModifiedBefore: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter on rulesets last modified before this date.')),
        ]),
        LastModifiedAfter: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter on rulesets last modified after this date.')),
        ]),
        TargetTable: v.intersect([
          DataQualityTargetTableSchema,
          v.pipe(v.any(), v.description('The name and database name of the target table.')),
        ]),
      }),
    ),
    v.description('The criteria used to filter data quality rulesets.'),
  ),
  v.metadata({ ref: 'DataQualityRulesetFilterCriteria' }),
)

export type DataQualityRulesetFilterCriteria = v.InferOutput<
  typeof DataQualityRulesetFilterCriteriaSchema
>

export const ListDataQualityRulesetsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A paginated token to offset the results.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
      Filter: v.intersect([
        DataQualityRulesetFilterCriteriaSchema,
        v.pipe(v.any(), v.description('The filter criteria. ')),
      ]),
      Tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('A list of key-value pair tags.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDataQualityRulesetsRequest' }),
)

export type ListDataQualityRulesetsRequest = v.InferOutput<
  typeof ListDataQualityRulesetsRequestSchema
>

export const DevEndpointNameListSchema = v.pipe(
  v.array(NameStringSchema),
  v.metadata({ ref: 'DevEndpointNameList' }),
)

export type DevEndpointNameList = v.InferOutput<typeof DevEndpointNameListSchema>

export const ListDevEndpointsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DevEndpointNames: v.intersect([
        DevEndpointNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of all the <code>DevEndpoint</code>s in the account, or the <code>DevEndpoint</code>s with the specified tags.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if the returned list does not contain the last metric available.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDevEndpointsResponse' }),
)

export type ListDevEndpointsResponse = v.InferOutput<typeof ListDevEndpointsResponseSchema>

export const ListDevEndpointsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation request.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of a list to return.')),
      ]),
      Tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Specifies to return only these tagged resources.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDevEndpointsRequest' }),
)

export type ListDevEndpointsRequest = v.InferOutput<typeof ListDevEndpointsRequestSchema>

export const ListJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobNames: v.intersect([
        JobNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of all jobs in the account, or the jobs with the specified tags.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if the returned list does not contain the last metric available.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListJobsResponse' }),
)

export type ListJobsResponse = v.InferOutput<typeof ListJobsResponseSchema>

export const ListJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation request.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of a list to return.')),
      ]),
      Tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Specifies to return only these tagged resources.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListJobsRequest' }),
)

export type ListJobsRequest = v.InferOutput<typeof ListJobsRequestSchema>

export const TransformIdListSchema = v.pipe(
  v.array(HashStringSchema),
  v.metadata({ ref: 'TransformIdList' }),
)

export type TransformIdList = v.InferOutput<typeof TransformIdListSchema>

export const ListMLTransformsResponseSchema = v.pipe(
  v.object({
    TransformIds: v.intersect([
      TransformIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifiers of all the machine learning transforms in the account, or the machine learning transforms with the specified tags.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if the returned list does not contain the last metric available.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListMLTransformsResponse' }),
)

export type ListMLTransformsResponse = v.InferOutput<typeof ListMLTransformsResponseSchema>

export const ListMLTransformsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation request.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of a list to return.')),
      ]),
      Filter: v.intersect([
        TransformFilterCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>TransformFilterCriteria</code> used to filter the machine learning transforms.',
          ),
        ),
      ]),
      Sort: v.intersect([
        TransformSortCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>TransformSortCriteria</code> used to sort the machine learning transforms.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Specifies to return only these tagged resources.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMLTransformsRequest' }),
)

export type ListMLTransformsRequest = v.InferOutput<typeof ListMLTransformsRequestSchema>

export const RegistryListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RegistryName: v.intersect([
          SchemaRegistryNameStringSchema,
          v.pipe(v.any(), v.description('The name of the registry.')),
        ]),
        RegistryArn: v.intersect([
          GlueResourceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the registry.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A description of the registry.')),
        ]),
        Status: v.intersect([
          RegistryStatusSchema,
          v.pipe(v.any(), v.description('The status of the registry.')),
        ]),
        CreatedTime: v.intersect([
          CreatedTimestampSchema,
          v.pipe(v.any(), v.description('The data the registry was created.')),
        ]),
        UpdatedTime: v.intersect([
          UpdatedTimestampSchema,
          v.pipe(v.any(), v.description('The date the registry was updated.')),
        ]),
      }),
    ),
    v.description('A structure containing the details for a registry.'),
  ),
  v.metadata({ ref: 'RegistryListItem' }),
)

export type RegistryListItem = v.InferOutput<typeof RegistryListItemSchema>

export const RegistryListDefinitionSchema = v.pipe(
  v.array(RegistryListItemSchema),
  v.metadata({ ref: 'RegistryListDefinition' }),
)

export type RegistryListDefinition = v.InferOutput<typeof RegistryListDefinitionSchema>

export const SchemaRegistryTokenStringSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'SchemaRegistryTokenString' }),
)

export type SchemaRegistryTokenString = v.InferOutput<typeof SchemaRegistryTokenStringSchema>

export const ListRegistriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Registries: v.intersect([
        RegistryListDefinitionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>RegistryDetailedListItem</code> objects containing minimal details of each registry.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        SchemaRegistryTokenStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRegistriesResponse' }),
)

export type ListRegistriesResponse = v.InferOutput<typeof ListRegistriesResponseSchema>

export const MaxResultsNumberSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResultsNumber' }),
)

export type MaxResultsNumber = v.InferOutput<typeof MaxResultsNumberSchema>

export const ListRegistriesInputSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        MaxResultsNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        SchemaRegistryTokenStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRegistriesInput' }),
)

export type ListRegistriesInput = v.InferOutput<typeof ListRegistriesInputSchema>

export const SchemaVersionListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SchemaArn: v.intersect([
          GlueResourceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the schema.')),
        ]),
        SchemaVersionId: v.intersect([
          SchemaVersionIdStringSchema,
          v.pipe(v.any(), v.description('The unique identifier of the schema version.')),
        ]),
        VersionNumber: v.intersect([
          VersionLongNumberSchema,
          v.pipe(v.any(), v.description('The version number of the schema.')),
        ]),
        Status: v.intersect([
          SchemaVersionStatusSchema,
          v.pipe(v.any(), v.description('The status of the schema version.')),
        ]),
        CreatedTime: v.intersect([
          CreatedTimestampSchema,
          v.pipe(v.any(), v.description('The date and time the schema version was created.')),
        ]),
      }),
    ),
    v.description('An object containing the details about a schema version.'),
  ),
  v.metadata({ ref: 'SchemaVersionListItem' }),
)

export type SchemaVersionListItem = v.InferOutput<typeof SchemaVersionListItemSchema>

export const SchemaVersionListSchema = v.pipe(
  v.array(SchemaVersionListItemSchema),
  v.metadata({ ref: 'SchemaVersionList' }),
)

export type SchemaVersionList = v.InferOutput<typeof SchemaVersionListSchema>

export const ListSchemaVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Schemas: v.intersect([
        SchemaVersionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>SchemaVersionList</code> objects containing details of each schema version.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        SchemaRegistryTokenStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSchemaVersionsResponse' }),
)

export type ListSchemaVersionsResponse = v.InferOutput<typeof ListSchemaVersionsResponseSchema>

export const ListSchemaVersionsInputSchema = v.pipe(
  v.object({
    SchemaId: v.intersect([
      SchemaIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        SchemaRegistryTokenStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListSchemaVersionsInput' }),
)

export type ListSchemaVersionsInput = v.InferOutput<typeof ListSchemaVersionsInputSchema>

export const SchemaListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RegistryName: v.intersect([
          SchemaRegistryNameStringSchema,
          v.pipe(v.any(), v.description('the name of the registry where the schema resides.')),
        ]),
        SchemaName: v.intersect([
          SchemaRegistryNameStringSchema,
          v.pipe(v.any(), v.description('The name of the schema.')),
        ]),
        SchemaArn: v.intersect([
          GlueResourceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the schema.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A description for the schema.')),
        ]),
        SchemaStatus: v.intersect([
          SchemaStatusSchema,
          v.pipe(v.any(), v.description('The status of the schema.')),
        ]),
        CreatedTime: v.intersect([
          CreatedTimestampSchema,
          v.pipe(v.any(), v.description('The date and time that a schema was created.')),
        ]),
        UpdatedTime: v.intersect([
          UpdatedTimestampSchema,
          v.pipe(v.any(), v.description('The date and time that a schema was updated.')),
        ]),
      }),
    ),
    v.description('An object that contains minimal details for a schema.'),
  ),
  v.metadata({ ref: 'SchemaListItem' }),
)

export type SchemaListItem = v.InferOutput<typeof SchemaListItemSchema>

export const SchemaListDefinitionSchema = v.pipe(
  v.array(SchemaListItemSchema),
  v.metadata({ ref: 'SchemaListDefinition' }),
)

export type SchemaListDefinition = v.InferOutput<typeof SchemaListDefinitionSchema>

export const ListSchemasResponseSchema = v.pipe(
  v.partial(
    v.object({
      Schemas: v.intersect([
        SchemaListDefinitionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>SchemaListItem</code> objects containing details of each schema.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        SchemaRegistryTokenStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSchemasResponse' }),
)

export type ListSchemasResponse = v.InferOutput<typeof ListSchemasResponseSchema>

export const ListSchemasInputSchema = v.pipe(
  v.partial(
    v.object({
      RegistryId: v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        SchemaRegistryTokenStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSchemasInput' }),
)

export type ListSchemasInput = v.InferOutput<typeof ListSchemasInputSchema>

export const SessionIdListSchema = v.pipe(
  v.array(NameStringSchema),
  v.metadata({ ref: 'SessionIdList' }),
)

export type SessionIdList = v.InferOutput<typeof SessionIdListSchema>

export const SessionListSchema = v.pipe(v.array(SessionSchema), v.metadata({ ref: 'SessionList' }))

export type SessionList = v.InferOutput<typeof SessionListSchema>

export const OrchestrationTokenSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(400000)),
  v.metadata({ ref: 'OrchestrationToken' }),
)

export type OrchestrationToken = v.InferOutput<typeof OrchestrationTokenSchema>

export const ListSessionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Ids: v.intersect([
        SessionIdListSchema,
        v.pipe(v.any(), v.description('Returns the ID of the session. ')),
      ]),
      Sessions: v.intersect([
        SessionListSchema,
        v.pipe(v.any(), v.description('Returns the session object. ')),
      ]),
      NextToken: v.intersect([
        OrchestrationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results, or null if there are no more result. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSessionsResponse' }),
)

export type ListSessionsResponse = v.InferOutput<typeof ListSessionsResponseSchema>

export const ListSessionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        OrchestrationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results, or null if there are no more result. ',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results. ')),
      ]),
      Tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags belonging to the session. ')),
      ]),
      RequestOrigin: v.intersect([
        OrchestrationNameStringSchema,
        v.pipe(v.any(), v.description('The origin of the request. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSessionsRequest' }),
)

export type ListSessionsRequest = v.InferOutput<typeof ListSessionsRequestSchema>

export const StatementListSchema = v.pipe(
  v.array(StatementSchema),
  v.metadata({ ref: 'StatementList' }),
)

export type StatementList = v.InferOutput<typeof StatementListSchema>

export const ListStatementsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Statements: v.intersect([
        StatementListSchema,
        v.pipe(v.any(), v.description('Returns the list of statements.')),
      ]),
      NextToken: v.intersect([
        OrchestrationTokenSchema,
        v.pipe(
          v.any(),
          v.description('A continuation token, if not all statements have yet been returned.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListStatementsResponse' }),
)

export type ListStatementsResponse = v.InferOutput<typeof ListStatementsResponseSchema>

export const ListStatementsRequestSchema = v.pipe(
  v.object({
    SessionId: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The Session ID of the statements.')),
    ]),
    RequestOrigin: v.optional(
      v.intersect([
        OrchestrationNameStringSchema,
        v.pipe(v.any(), v.description('The origin of the request to list statements.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        OrchestrationTokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListStatementsRequest' }),
)

export type ListStatementsRequest = v.InferOutput<typeof ListStatementsRequestSchema>

export const ListTriggersResponseSchema = v.pipe(
  v.partial(
    v.object({
      TriggerNames: v.intersect([
        TriggerNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of all triggers in the account, or the triggers with the specified tags.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if the returned list does not contain the last metric available.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTriggersResponse' }),
)

export type ListTriggersResponse = v.InferOutput<typeof ListTriggersResponseSchema>

export const ListTriggersRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation request.')),
      ]),
      DependentJobName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the job for which to retrieve triggers. The trigger that can start this job is returned. If there is no such trigger, all triggers are returned.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of a list to return.')),
      ]),
      Tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Specifies to return only these tagged resources.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTriggersRequest' }),
)

export type ListTriggersRequest = v.InferOutput<typeof ListTriggersRequestSchema>

export const ListWorkflowsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Workflows: v.intersect([
        WorkflowNamesSchema,
        v.pipe(v.any(), v.description('List of names of workflows in the account.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('A continuation token, if not all workflow names have been returned.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWorkflowsResponse' }),
)

export type ListWorkflowsResponse = v.InferOutput<typeof ListWorkflowsResponseSchema>

export const ListWorkflowsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation request.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of a list to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWorkflowsRequest' }),
)

export type ListWorkflowsRequest = v.InferOutput<typeof ListWorkflowsRequestSchema>

export const PutDataCatalogEncryptionSettingsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutDataCatalogEncryptionSettingsResponse' }),
)

export type PutDataCatalogEncryptionSettingsResponse = v.InferOutput<
  typeof PutDataCatalogEncryptionSettingsResponseSchema
>

export const PutDataCatalogEncryptionSettingsRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog to set the security configuration for. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DataCatalogEncryptionSettings: v.intersect([
      DataCatalogEncryptionSettingsSchema,
      v.pipe(v.any(), v.description('The security configuration to set.')),
    ]),
  }),
  v.metadata({ ref: 'PutDataCatalogEncryptionSettingsRequest' }),
)

export type PutDataCatalogEncryptionSettingsRequest = v.InferOutput<
  typeof PutDataCatalogEncryptionSettingsRequestSchema
>

export const PutResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      PolicyHash: v.intersect([
        HashStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A hash of the policy that has just been set. This must be included in a subsequent call that overwrites or updates this policy.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutResourcePolicyResponse' }),
)

export type PutResourcePolicyResponse = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const ExistConditionSchema = v.pipe(
  v.picklist(['MUST_EXIST', 'NOT_EXIST', 'NONE']),
  v.metadata({ ref: 'ExistCondition' }),
)

export type ExistCondition = v.InferOutput<typeof ExistConditionSchema>

export const EnableHybridValuesSchema = v.pipe(
  v.picklist(['TRUE', 'FALSE']),
  v.metadata({ ref: 'EnableHybridValues' }),
)

export type EnableHybridValues = v.InferOutput<typeof EnableHybridValuesSchema>

export const PutResourcePolicyRequestSchema = v.pipe(
  v.object({
    PolicyInJson: v.intersect([
      PolicyJsonStringSchema,
      v.pipe(v.any(), v.description('Contains the policy document to set, in JSON format.')),
    ]),
    ResourceArn: v.optional(
      v.intersect([
        GlueResourceArnSchema,
        v.pipe(v.any(), v.description('Do not use. For internal use only.')),
      ]),
    ),
    PolicyHashCondition: v.optional(
      v.intersect([
        HashStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The hash value returned when the previous policy was set using <code>PutResourcePolicy</code>. Its purpose is to prevent concurrent modifications of a policy. Do not use this parameter if no previous policy has been set.',
          ),
        ),
      ]),
    ),
    PolicyExistsCondition: v.optional(
      v.intersect([
        ExistConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value of <code>MUST_EXIST</code> is used to update a policy. A value of <code>NOT_EXIST</code> is used to create a new policy. If a value of <code>NONE</code> or a null value is used, the call does not depend on the existence of a policy.',
          ),
        ),
      ]),
    ),
    EnableHybrid: v.optional(
      v.intersect([
        EnableHybridValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>If <code>'TRUE'</code>, indicates that you are using both methods to grant cross-account access to Data Catalog resources:</p> <ul> <li> <p>By directly updating the resource policy with <code>PutResourePolicy</code> </p> </li> <li> <p>By using the <b>Grant permissions</b> command on the Amazon Web Services Management Console.</p> </li> </ul> <p>Must be set to <code>'TRUE'</code> if you have already used the Management Console to grant cross-account access, otherwise the call fails. Default is 'FALSE'.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutResourcePolicyRequest' }),
)

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const MetadataKeyStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9+-=._.\/@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'MetadataKeyString' }),
)

export type MetadataKeyString = v.InferOutput<typeof MetadataKeyStringSchema>

export const MetadataValueStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9+-=._.\/@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'MetadataValueString' }),
)

export type MetadataValueString = v.InferOutput<typeof MetadataValueStringSchema>

export const PutSchemaVersionMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      SchemaArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the schema.')),
      ]),
      SchemaName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name for the schema.')),
      ]),
      RegistryName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name for the registry.')),
      ]),
      LatestVersion: v.intersect([
        LatestSchemaVersionBooleanSchema,
        v.pipe(v.any(), v.description('The latest version of the schema.')),
      ]),
      VersionNumber: v.intersect([
        VersionLongNumberSchema,
        v.pipe(v.any(), v.description('The version number of the schema.')),
      ]),
      SchemaVersionId: v.intersect([
        SchemaVersionIdStringSchema,
        v.pipe(v.any(), v.description('The unique version ID of the schema version.')),
      ]),
      MetadataKey: v.intersect([
        MetadataKeyStringSchema,
        v.pipe(v.any(), v.description('The metadata key.')),
      ]),
      MetadataValue: v.intersect([
        MetadataValueStringSchema,
        v.pipe(v.any(), v.description('The value of the metadata key.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutSchemaVersionMetadataResponse' }),
)

export type PutSchemaVersionMetadataResponse = v.InferOutput<
  typeof PutSchemaVersionMetadataResponseSchema
>

export const MetadataKeyValuePairSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MetadataKey: v.intersect([
          MetadataKeyStringSchema,
          v.pipe(v.any(), v.description('A metadata key.')),
        ]),
        MetadataValue: v.intersect([
          MetadataValueStringSchema,
          v.pipe(v.any(), v.description('A metadata key’s corresponding value.')),
        ]),
      }),
    ),
    v.description('A structure containing a key value pair for metadata.'),
  ),
  v.metadata({ ref: 'MetadataKeyValuePair' }),
)

export type MetadataKeyValuePair = v.InferOutput<typeof MetadataKeyValuePairSchema>

export const PutSchemaVersionMetadataInputSchema = v.pipe(
  v.object({
    SchemaId: v.optional(
      v.intersect([
        SchemaIdSchema,
        v.pipe(v.any(), v.description('The unique ID for the schema.')),
      ]),
    ),
    SchemaVersionNumber: v.optional(
      v.intersect([
        SchemaVersionNumberSchema,
        v.pipe(v.any(), v.description('The version number of the schema.')),
      ]),
    ),
    SchemaVersionId: v.optional(
      v.intersect([
        SchemaVersionIdStringSchema,
        v.pipe(v.any(), v.description('The unique version ID of the schema version.')),
      ]),
    ),
    MetadataKeyValue: v.intersect([
      MetadataKeyValuePairSchema,
      v.pipe(v.any(), v.description("The metadata key's corresponding value.")),
    ]),
  }),
  v.metadata({ ref: 'PutSchemaVersionMetadataInput' }),
)

export type PutSchemaVersionMetadataInput = v.InferOutput<
  typeof PutSchemaVersionMetadataInputSchema
>

export const PutWorkflowRunPropertiesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutWorkflowRunPropertiesResponse' }),
)

export type PutWorkflowRunPropertiesResponse = v.InferOutput<
  typeof PutWorkflowRunPropertiesResponseSchema
>

export const PutWorkflowRunPropertiesRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the workflow which was run.')),
    ]),
    RunId: v.intersect([
      IdStringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the workflow run for which the run properties should be updated.'),
      ),
    ]),
    RunProperties: v.intersect([
      WorkflowRunPropertiesSchema,
      v.pipe(v.any(), v.description('The properties to put for the specified run.')),
    ]),
  }),
  v.metadata({ ref: 'PutWorkflowRunPropertiesRequest' }),
)

export type PutWorkflowRunPropertiesRequest = v.InferOutput<
  typeof PutWorkflowRunPropertiesRequestSchema
>

export const OtherMetadataValueListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MetadataValue: v.intersect([
          MetadataValueStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The metadata key’s corresponding value for the other metadata belonging to the same metadata key.',
            ),
          ),
        ]),
        CreatedTime: v.intersect([
          CreatedTimestampSchema,
          v.pipe(v.any(), v.description('The time at which the entry was created.')),
        ]),
      }),
    ),
    v.description(
      'A structure containing other metadata for a schema version belonging to the same metadata key.',
    ),
  ),
  v.metadata({ ref: 'OtherMetadataValueListItem' }),
)

export type OtherMetadataValueListItem = v.InferOutput<typeof OtherMetadataValueListItemSchema>

export const OtherMetadataValueListSchema = v.pipe(
  v.array(OtherMetadataValueListItemSchema),
  v.metadata({ ref: 'OtherMetadataValueList' }),
)

export type OtherMetadataValueList = v.InferOutput<typeof OtherMetadataValueListSchema>

export const MetadataInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MetadataValue: v.intersect([
          MetadataValueStringSchema,
          v.pipe(v.any(), v.description('The metadata key’s corresponding value.')),
        ]),
        CreatedTime: v.intersect([
          CreatedTimestampSchema,
          v.pipe(v.any(), v.description('The time at which the entry was created.')),
        ]),
        OtherMetadataValueList: v.intersect([
          OtherMetadataValueListSchema,
          v.pipe(v.any(), v.description('Other metadata belonging to the same metadata key.')),
        ]),
      }),
    ),
    v.description('A structure containing metadata information for a schema version.'),
  ),
  v.metadata({ ref: 'MetadataInfo' }),
)

export type MetadataInfo = v.InferOutput<typeof MetadataInfoSchema>

export const MetadataInfoMapSchema = v.pipe(
  v.record(v.string(), MetadataInfoSchema),
  v.metadata({ ref: 'MetadataInfoMap' }),
)

export type MetadataInfoMap = v.InferOutput<typeof MetadataInfoMapSchema>

export const QuerySchemaVersionMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      MetadataInfoMap: v.intersect([
        MetadataInfoMapSchema,
        v.pipe(v.any(), v.description('A map of a metadata key and associated values.')),
      ]),
      SchemaVersionId: v.intersect([
        SchemaVersionIdStringSchema,
        v.pipe(v.any(), v.description('The unique version ID of the schema version.')),
      ]),
      NextToken: v.intersect([
        SchemaRegistryTokenStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'QuerySchemaVersionMetadataResponse' }),
)

export type QuerySchemaVersionMetadataResponse = v.InferOutput<
  typeof QuerySchemaVersionMetadataResponseSchema
>

export const MetadataListSchema = v.pipe(
  v.array(MetadataKeyValuePairSchema),
  v.metadata({ ref: 'MetadataList' }),
)

export type MetadataList = v.InferOutput<typeof MetadataListSchema>

export const QuerySchemaVersionMetadataMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'QuerySchemaVersionMetadataMaxResults' }),
)

export type QuerySchemaVersionMetadataMaxResults = v.InferOutput<
  typeof QuerySchemaVersionMetadataMaxResultsSchema
>

export const QuerySchemaVersionMetadataInputSchema = v.pipe(
  v.partial(
    v.object({
      SchemaId: v.intersect([
        SchemaIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
          ),
        ),
      ]),
      SchemaVersionNumber: v.intersect([
        SchemaVersionNumberSchema,
        v.pipe(v.any(), v.description('The version number of the schema.')),
      ]),
      SchemaVersionId: v.intersect([
        SchemaVersionIdStringSchema,
        v.pipe(v.any(), v.description('The unique version ID of the schema version.')),
      ]),
      MetadataList: v.intersect([
        MetadataListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Search key-value pairs for metadata, if they are not provided all the metadata information will be fetched.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        QuerySchemaVersionMetadataMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        SchemaRegistryTokenStringSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'QuerySchemaVersionMetadataInput' }),
)

export type QuerySchemaVersionMetadataInput = v.InferOutput<
  typeof QuerySchemaVersionMetadataInputSchema
>

export const RegisterSchemaVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      SchemaVersionId: v.intersect([
        SchemaVersionIdStringSchema,
        v.pipe(v.any(), v.description('The unique ID that represents the version of this schema.')),
      ]),
      VersionNumber: v.intersect([
        VersionLongNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of this schema (for sync flow only, in case this is the first version).',
          ),
        ),
      ]),
      Status: v.intersect([
        SchemaVersionStatusSchema,
        v.pipe(v.any(), v.description('The status of the schema version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RegisterSchemaVersionResponse' }),
)

export type RegisterSchemaVersionResponse = v.InferOutput<
  typeof RegisterSchemaVersionResponseSchema
>

export const RegisterSchemaVersionInputSchema = v.pipe(
  v.object({
    SchemaId: v.intersect([
      SchemaIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
        ),
      ),
    ]),
    SchemaDefinition: v.intersect([
      SchemaDefinitionStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The schema definition using the <code>DataFormat</code> setting for the <code>SchemaName</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'RegisterSchemaVersionInput' }),
)

export type RegisterSchemaVersionInput = v.InferOutput<typeof RegisterSchemaVersionInputSchema>

export const RemoveSchemaVersionMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      SchemaArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the schema.')),
      ]),
      SchemaName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name of the schema.')),
      ]),
      RegistryName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name of the registry.')),
      ]),
      LatestVersion: v.intersect([
        LatestSchemaVersionBooleanSchema,
        v.pipe(v.any(), v.description('The latest version of the schema.')),
      ]),
      VersionNumber: v.intersect([
        VersionLongNumberSchema,
        v.pipe(v.any(), v.description('The version number of the schema.')),
      ]),
      SchemaVersionId: v.intersect([
        SchemaVersionIdStringSchema,
        v.pipe(v.any(), v.description('The version ID for the schema version.')),
      ]),
      MetadataKey: v.intersect([
        MetadataKeyStringSchema,
        v.pipe(v.any(), v.description('The metadata key.')),
      ]),
      MetadataValue: v.intersect([
        MetadataValueStringSchema,
        v.pipe(v.any(), v.description('The value of the metadata key.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RemoveSchemaVersionMetadataResponse' }),
)

export type RemoveSchemaVersionMetadataResponse = v.InferOutput<
  typeof RemoveSchemaVersionMetadataResponseSchema
>

export const RemoveSchemaVersionMetadataInputSchema = v.pipe(
  v.object({
    SchemaId: v.optional(
      v.intersect([
        SchemaIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
          ),
        ),
      ]),
    ),
    SchemaVersionNumber: v.optional(
      v.intersect([
        SchemaVersionNumberSchema,
        v.pipe(v.any(), v.description('The version number of the schema.')),
      ]),
    ),
    SchemaVersionId: v.optional(
      v.intersect([
        SchemaVersionIdStringSchema,
        v.pipe(v.any(), v.description('The unique version ID of the schema version.')),
      ]),
    ),
    MetadataKeyValue: v.intersect([
      MetadataKeyValuePairSchema,
      v.pipe(v.any(), v.description('The value of the metadata key.')),
    ]),
  }),
  v.metadata({ ref: 'RemoveSchemaVersionMetadataInput' }),
)

export type RemoveSchemaVersionMetadataInput = v.InferOutput<
  typeof RemoveSchemaVersionMetadataInputSchema
>

export const ResetJobBookmarkResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobBookmarkEntry: v.intersect([
        JobBookmarkEntrySchema,
        v.pipe(v.any(), v.description('The reset bookmark entry.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ResetJobBookmarkResponse' }),
)

export type ResetJobBookmarkResponse = v.InferOutput<typeof ResetJobBookmarkResponseSchema>

export const ResetJobBookmarkRequestSchema = v.pipe(
  v.object({
    JobName: v.intersect([
      JobNameSchema,
      v.pipe(v.any(), v.description('The name of the job in question.')),
    ]),
    RunId: v.optional(
      v.intersect([
        RunIdSchema,
        v.pipe(v.any(), v.description('The unique run identifier associated with this job run.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ResetJobBookmarkRequest' }),
)

export type ResetJobBookmarkRequest = v.InferOutput<typeof ResetJobBookmarkRequestSchema>

export const NodeIdListSchema = v.pipe(v.array(NameStringSchema), v.metadata({ ref: 'NodeIdList' }))

export type NodeIdList = v.InferOutput<typeof NodeIdListSchema>

export const ResumeWorkflowRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      RunId: v.intersect([
        IdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new ID assigned to the resumed workflow run. Each resume of a workflow run will have a new run ID.',
          ),
        ),
      ]),
      NodeIds: v.intersect([
        NodeIdListSchema,
        v.pipe(
          v.any(),
          v.description('A list of the node IDs for the nodes that were actually restarted.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ResumeWorkflowRunResponse' }),
)

export type ResumeWorkflowRunResponse = v.InferOutput<typeof ResumeWorkflowRunResponseSchema>

export const ResumeWorkflowRunRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the workflow to resume.')),
    ]),
    RunId: v.intersect([
      IdStringSchema,
      v.pipe(v.any(), v.description('The ID of the workflow run to resume.')),
    ]),
    NodeIds: v.intersect([
      NodeIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the node IDs for the nodes you want to restart. The nodes that are to be restarted must have a run attempt in the original run.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ResumeWorkflowRunRequest' }),
)

export type ResumeWorkflowRunRequest = v.InferOutput<typeof ResumeWorkflowRunRequestSchema>

export const ConcurrentRunsExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentRunsExceededException' }),
)

export type ConcurrentRunsExceededException = v.InferOutput<
  typeof ConcurrentRunsExceededExceptionSchema
>

export const IllegalWorkflowStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IllegalWorkflowStateException' }),
)

export type IllegalWorkflowStateException = v.InferOutput<
  typeof IllegalWorkflowStateExceptionSchema
>

export const RunStatementResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        IntegerValueSchema,
        v.pipe(v.any(), v.description('Returns the Id of the statement that was run.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RunStatementResponse' }),
)

export type RunStatementResponse = v.InferOutput<typeof RunStatementResponseSchema>

export const OrchestrationStatementCodeStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(68000)),
  v.metadata({ ref: 'OrchestrationStatementCodeString' }),
)

export type OrchestrationStatementCodeString = v.InferOutput<
  typeof OrchestrationStatementCodeStringSchema
>

export const RunStatementRequestSchema = v.pipe(
  v.object({
    SessionId: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The Session Id of the statement to be run.')),
    ]),
    Code: v.intersect([
      OrchestrationStatementCodeStringSchema,
      v.pipe(v.any(), v.description('The statement code to be run.')),
    ]),
    RequestOrigin: v.optional(
      v.intersect([
        OrchestrationNameStringSchema,
        v.pipe(v.any(), v.description('The origin of the request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'RunStatementRequest' }),
)

export type RunStatementRequest = v.InferOutput<typeof RunStatementRequestSchema>

export const SearchTablesResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, present if the current list segment is not the last.',
          ),
        ),
      ]),
      TableList: v.intersect([
        TableListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the requested <code>Table</code> objects. The <code>SearchTables</code> response returns only the tables that you have access to.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchTablesResponse' }),
)

export type SearchTablesResponse = v.InferOutput<typeof SearchTablesResponseSchema>

export const ComparatorSchema = v.pipe(
  v.picklist(['EQUALS', 'GREATER_THAN', 'LESS_THAN', 'GREATER_THAN_EQUALS', 'LESS_THAN_EQUALS']),
  v.metadata({ ref: 'Comparator' }),
)

export type Comparator = v.InferOutput<typeof ComparatorSchema>

export const PropertyPredicateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          ValueStringSchema,
          v.pipe(v.any(), v.description('The key of the property.')),
        ]),
        Value: v.intersect([
          ValueStringSchema,
          v.pipe(v.any(), v.description('The value of the property.')),
        ]),
        Comparator: v.intersect([
          ComparatorSchema,
          v.pipe(v.any(), v.description('The comparator used to compare this property to others.')),
        ]),
      }),
    ),
    v.description('Defines a property predicate.'),
  ),
  v.metadata({ ref: 'PropertyPredicate' }),
)

export type PropertyPredicate = v.InferOutput<typeof PropertyPredicateSchema>

export const SearchPropertyPredicatesSchema = v.pipe(
  v.array(PropertyPredicateSchema),
  v.metadata({ ref: 'SearchPropertyPredicates' }),
)

export type SearchPropertyPredicates = v.InferOutput<typeof SearchPropertyPredicatesSchema>

export const SortSchema = v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ ref: 'Sort' }))

export type Sort = v.InferOutput<typeof SortSchema>

export const SortCriterionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FieldName: v.intersect([
          ValueStringSchema,
          v.pipe(v.any(), v.description('The name of the field on which to sort.')),
        ]),
        Sort: v.intersect([
          SortSchema,
          v.pipe(v.any(), v.description('An ascending or descending sort.')),
        ]),
      }),
    ),
    v.description('Specifies a field to sort by and a sort order.'),
  ),
  v.metadata({ ref: 'SortCriterion' }),
)

export type SortCriterion = v.InferOutput<typeof SortCriterionSchema>

export const SortCriteriaSchema = v.pipe(
  v.pipe(v.array(SortCriterionSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'SortCriteria' }),
)

export type SortCriteria = v.InferOutput<typeof SortCriteriaSchema>

export const SearchTablesRequestSchema = v.pipe(
  v.partial(
    v.object({
      CatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier, consisting of <code> <i>account_id</i> </code>.'),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description('A continuation token, included if this is a continuation call.'),
        ),
      ]),
      Filters: v.intersect([
        SearchPropertyPredicatesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of key-value pairs, and a comparator used to filter the search results. Returns all entities matching the predicate.</p> <p>The <code>Comparator</code> member of the <code>PropertyPredicate</code> struct is used only for time fields, and can be omitted for other field types. Also, when comparing string values, such as when <code>Key=Name</code>, a fuzzy match algorithm is used. The <code>Key</code> field (for example, the value of the <code>Name</code> field) is split on certain punctuation characters, for example, -, :, #, etc. into tokens. Then each token is exact-match compared with the <code>Value</code> member of <code>PropertyPredicate</code>. For example, if <code>Key=Name</code> and <code>Value=link</code>, tables named <code>customer-link</code> and <code>xx-link-yy</code> are returned, but <code>xxlinkyy</code> is not returned.</p>',
          ),
        ),
      ]),
      SearchText: v.intersect([
        ValueStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A string used for a text search.</p> <p>Specifying a value in quotes filters based on an exact match to the value.</p>',
          ),
        ),
      ]),
      SortCriteria: v.intersect([
        SortCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of criteria for sorting the results by a field name, in an ascending or descending order.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of tables to return in a single response.'),
        ),
      ]),
      ResourceShareType: v.intersect([
        ResourceShareTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Allows you to specify that you want to search the tables shared with your account. The allowable values are <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FOREIGN</code>, will search the tables shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will search the tables shared with your account, as well as the tables in yor local account. </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchTablesRequest' }),
)

export type SearchTablesRequest = v.InferOutput<typeof SearchTablesRequestSchema>

export const StartBlueprintRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      RunId: v.intersect([
        IdStringSchema,
        v.pipe(v.any(), v.description('The run ID for this blueprint run.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartBlueprintRunResponse' }),
)

export type StartBlueprintRunResponse = v.InferOutput<typeof StartBlueprintRunResponseSchema>

export const StartBlueprintRunRequestSchema = v.pipe(
  v.object({
    BlueprintName: v.intersect([
      OrchestrationNameStringSchema,
      v.pipe(v.any(), v.description('The name of the blueprint.')),
    ]),
    Parameters: v.optional(
      v.intersect([
        BlueprintParametersSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the parameters as a <code>BlueprintParameters</code> object.'),
        ),
      ]),
    ),
    RoleArn: v.intersect([
      OrchestrationIAMRoleArnSchema,
      v.pipe(v.any(), v.description('Specifies the IAM role used to create the workflow.')),
    ]),
  }),
  v.metadata({ ref: 'StartBlueprintRunRequest' }),
)

export type StartBlueprintRunRequest = v.InferOutput<typeof StartBlueprintRunRequestSchema>

export const IllegalBlueprintStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IllegalBlueprintStateException' }),
)

export type IllegalBlueprintStateException = v.InferOutput<
  typeof IllegalBlueprintStateExceptionSchema
>

export const StartCrawlerResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartCrawlerResponse' }),
)

export type StartCrawlerResponse = v.InferOutput<typeof StartCrawlerResponseSchema>

export const StartCrawlerRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the crawler to start.')),
    ]),
  }),
  v.metadata({ ref: 'StartCrawlerRequest' }),
)

export type StartCrawlerRequest = v.InferOutput<typeof StartCrawlerRequestSchema>

export const StartCrawlerScheduleResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartCrawlerScheduleResponse' }),
)

export type StartCrawlerScheduleResponse = v.InferOutput<typeof StartCrawlerScheduleResponseSchema>

export const StartCrawlerScheduleRequestSchema = v.pipe(
  v.object({
    CrawlerName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the crawler to schedule.')),
    ]),
  }),
  v.metadata({ ref: 'StartCrawlerScheduleRequest' }),
)

export type StartCrawlerScheduleRequest = v.InferOutput<typeof StartCrawlerScheduleRequestSchema>

export const SchedulerRunningExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SchedulerRunningException' }),
)

export type SchedulerRunningException = v.InferOutput<typeof SchedulerRunningExceptionSchema>

export const NoScheduleExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NoScheduleException' }))

export type NoScheduleException = v.InferOutput<typeof NoScheduleExceptionSchema>

export const StartDataQualityRuleRecommendationRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      RunId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique run identifier associated with this run.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartDataQualityRuleRecommendationRunResponse' }),
)

export type StartDataQualityRuleRecommendationRunResponse = v.InferOutput<
  typeof StartDataQualityRuleRecommendationRunResponseSchema
>

export const StartDataQualityRuleRecommendationRunRequestSchema = v.pipe(
  v.object({
    DataSource: v.intersect([
      DataSourceSchema,
      v.pipe(v.any(), v.description('The data source (Glue table) associated with this run.')),
    ]),
    Role: v.intersect([
      RoleStringSchema,
      v.pipe(v.any(), v.description('An IAM role supplied to encrypt the results of the run.')),
    ]),
    NumberOfWorkers: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
          ),
        ),
      ]),
    ),
    Timeout: v.optional(
      v.intersect([
        TimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
          ),
        ),
      ]),
    ),
    CreatedRulesetName: v.optional(
      v.intersect([NameStringSchema, v.pipe(v.any(), v.description('A name for the ruleset.'))]),
    ),
    ClientToken: v.optional(
      v.intersect([
        HashStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartDataQualityRuleRecommendationRunRequest' }),
)

export type StartDataQualityRuleRecommendationRunRequest = v.InferOutput<
  typeof StartDataQualityRuleRecommendationRunRequestSchema
>

export const StartDataQualityRulesetEvaluationRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      RunId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique run identifier associated with this run.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartDataQualityRulesetEvaluationRunResponse' }),
)

export type StartDataQualityRulesetEvaluationRunResponse = v.InferOutput<
  typeof StartDataQualityRulesetEvaluationRunResponseSchema
>

export const StartDataQualityRulesetEvaluationRunRequestSchema = v.pipe(
  v.object({
    DataSource: v.intersect([
      DataSourceSchema,
      v.pipe(v.any(), v.description('The data source (Glue table) associated with this run.')),
    ]),
    Role: v.intersect([
      RoleStringSchema,
      v.pipe(v.any(), v.description('An IAM role supplied to encrypt the results of the run.')),
    ]),
    NumberOfWorkers: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
          ),
        ),
      ]),
    ),
    Timeout: v.optional(
      v.intersect([
        TimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
          ),
        ),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        HashStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.',
          ),
        ),
      ]),
    ),
    AdditionalRunOptions: v.optional(
      v.intersect([
        DataQualityEvaluationRunAdditionalRunOptionsSchema,
        v.pipe(
          v.any(),
          v.description('Additional run options you can specify for an evaluation run.'),
        ),
      ]),
    ),
    RulesetNames: v.intersect([
      RulesetNamesSchema,
      v.pipe(v.any(), v.description('A list of ruleset names.')),
    ]),
    AdditionalDataSources: v.optional(
      v.intersect([
        DataSourceMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of reference strings to additional data sources you can specify for an evaluation run.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartDataQualityRulesetEvaluationRunRequest' }),
)

export type StartDataQualityRulesetEvaluationRunRequest = v.InferOutput<
  typeof StartDataQualityRulesetEvaluationRunRequestSchema
>

export const StartExportLabelsTaskRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      TaskRunId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the task run.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartExportLabelsTaskRunResponse' }),
)

export type StartExportLabelsTaskRunResponse = v.InferOutput<
  typeof StartExportLabelsTaskRunResponseSchema
>

export const StartExportLabelsTaskRunRequestSchema = v.pipe(
  v.object({
    TransformId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the machine learning transform.')),
    ]),
    OutputS3Path: v.intersect([
      UriStringSchema,
      v.pipe(v.any(), v.description('The Amazon S3 path where you export the labels.')),
    ]),
  }),
  v.metadata({ ref: 'StartExportLabelsTaskRunRequest' }),
)

export type StartExportLabelsTaskRunRequest = v.InferOutput<
  typeof StartExportLabelsTaskRunRequestSchema
>

export const StartImportLabelsTaskRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      TaskRunId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the task run.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartImportLabelsTaskRunResponse' }),
)

export type StartImportLabelsTaskRunResponse = v.InferOutput<
  typeof StartImportLabelsTaskRunResponseSchema
>

export const StartImportLabelsTaskRunRequestSchema = v.pipe(
  v.object({
    TransformId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the machine learning transform.')),
    ]),
    InputS3Path: v.intersect([
      UriStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Simple Storage Service (Amazon S3) path from where you import the labels.',
        ),
      ),
    ]),
    ReplaceAllLabels: v.optional(
      v.intersect([
        ReplaceBooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether to overwrite your existing labels.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartImportLabelsTaskRunRequest' }),
)

export type StartImportLabelsTaskRunRequest = v.InferOutput<
  typeof StartImportLabelsTaskRunRequestSchema
>

export const StartJobRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobRunId: v.intersect([
        IdStringSchema,
        v.pipe(v.any(), v.description('The ID assigned to this job run.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartJobRunResponse' }),
)

export type StartJobRunResponse = v.InferOutput<typeof StartJobRunResponseSchema>

export const StartJobRunRequestSchema = v.pipe(
  v.object({
    JobName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the job definition to use.')),
    ]),
    JobRunId: v.optional(
      v.intersect([
        IdStringSchema,
        v.pipe(v.any(), v.description('The ID of a previous <code>JobRun</code> to retry.')),
      ]),
    ),
    Arguments: v.optional(
      v.intersect([
        GenericMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The job arguments associated with this run. For this job run, they replace the default arguments set in the job definition itself.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
          ),
        ),
      ]),
    ),
    AllocatedCapacity: v.optional(
      v.intersect([
        IntegerValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this JobRun. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    Timeout: v.optional(
      v.intersect([
        TimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The <code>JobRun</code> timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. This value overrides the timeout value set in the parent job.</p> <p>Streaming jobs do not have a timeout. The default for non-streaming jobs is 2,880 minutes (48 hours).</p>',
          ),
        ),
      ]),
    ),
    MaxCapacity: v.optional(
      v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    SecurityConfiguration: v.optional(
      v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the <code>SecurityConfiguration</code> structure to be used with this job run.',
          ),
        ),
      ]),
    ),
    NotificationProperty: v.optional(
      v.intersect([
        NotificationPropertySchema,
        v.pipe(
          v.any(),
          v.description('Specifies configuration properties of a job run notification.'),
        ),
      ]),
    ),
    WorkerType: v.optional(
      v.intersect([
        WorkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    NumberOfWorkers: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
          ),
        ),
      ]),
    ),
    ExecutionClass: v.optional(
      v.intersect([
        ExecutionClassSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartJobRunRequest' }),
)

export type StartJobRunRequest = v.InferOutput<typeof StartJobRunRequestSchema>

export const StartMLEvaluationTaskRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      TaskRunId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique identifier associated with this run.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartMLEvaluationTaskRunResponse' }),
)

export type StartMLEvaluationTaskRunResponse = v.InferOutput<
  typeof StartMLEvaluationTaskRunResponseSchema
>

export const StartMLEvaluationTaskRunRequestSchema = v.pipe(
  v.object({
    TransformId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the machine learning transform.')),
    ]),
  }),
  v.metadata({ ref: 'StartMLEvaluationTaskRunRequest' }),
)

export type StartMLEvaluationTaskRunRequest = v.InferOutput<
  typeof StartMLEvaluationTaskRunRequestSchema
>

export const MLTransformNotReadyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MLTransformNotReadyException' }),
)

export type MLTransformNotReadyException = v.InferOutput<typeof MLTransformNotReadyExceptionSchema>

export const StartMLLabelingSetGenerationTaskRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      TaskRunId: v.intersect([
        HashStringSchema,
        v.pipe(
          v.any(),
          v.description('The unique run identifier that is associated with this task run.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartMLLabelingSetGenerationTaskRunResponse' }),
)

export type StartMLLabelingSetGenerationTaskRunResponse = v.InferOutput<
  typeof StartMLLabelingSetGenerationTaskRunResponseSchema
>

export const StartMLLabelingSetGenerationTaskRunRequestSchema = v.pipe(
  v.object({
    TransformId: v.intersect([
      HashStringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the machine learning transform.')),
    ]),
    OutputS3Path: v.intersect([
      UriStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Simple Storage Service (Amazon S3) path where you generate the labeling set.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartMLLabelingSetGenerationTaskRunRequest' }),
)

export type StartMLLabelingSetGenerationTaskRunRequest = v.InferOutput<
  typeof StartMLLabelingSetGenerationTaskRunRequestSchema
>

export const StartTriggerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the trigger that was started.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartTriggerResponse' }),
)

export type StartTriggerResponse = v.InferOutput<typeof StartTriggerResponseSchema>

export const StartTriggerRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the trigger to start.')),
    ]),
  }),
  v.metadata({ ref: 'StartTriggerRequest' }),
)

export type StartTriggerRequest = v.InferOutput<typeof StartTriggerRequestSchema>

export const StartWorkflowRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      RunId: v.intersect([
        IdStringSchema,
        v.pipe(v.any(), v.description('An Id for the new run.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartWorkflowRunResponse' }),
)

export type StartWorkflowRunResponse = v.InferOutput<typeof StartWorkflowRunResponseSchema>

export const StartWorkflowRunRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the workflow to start.')),
    ]),
    RunProperties: v.optional(
      v.intersect([
        WorkflowRunPropertiesSchema,
        v.pipe(v.any(), v.description('The workflow run properties for the new workflow run.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartWorkflowRunRequest' }),
)

export type StartWorkflowRunRequest = v.InferOutput<typeof StartWorkflowRunRequestSchema>

export const StopCrawlerResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopCrawlerResponse' }),
)

export type StopCrawlerResponse = v.InferOutput<typeof StopCrawlerResponseSchema>

export const StopCrawlerRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the crawler to stop.')),
    ]),
  }),
  v.metadata({ ref: 'StopCrawlerRequest' }),
)

export type StopCrawlerRequest = v.InferOutput<typeof StopCrawlerRequestSchema>

export const CrawlerNotRunningExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CrawlerNotRunningException' }),
)

export type CrawlerNotRunningException = v.InferOutput<typeof CrawlerNotRunningExceptionSchema>

export const CrawlerStoppingExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CrawlerStoppingException' }),
)

export type CrawlerStoppingException = v.InferOutput<typeof CrawlerStoppingExceptionSchema>

export const StopCrawlerScheduleResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopCrawlerScheduleResponse' }),
)

export type StopCrawlerScheduleResponse = v.InferOutput<typeof StopCrawlerScheduleResponseSchema>

export const StopCrawlerScheduleRequestSchema = v.pipe(
  v.object({
    CrawlerName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the crawler whose schedule state to set.')),
    ]),
  }),
  v.metadata({ ref: 'StopCrawlerScheduleRequest' }),
)

export type StopCrawlerScheduleRequest = v.InferOutput<typeof StopCrawlerScheduleRequestSchema>

export const SchedulerNotRunningExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SchedulerNotRunningException' }),
)

export type SchedulerNotRunningException = v.InferOutput<typeof SchedulerNotRunningExceptionSchema>

export const StopSessionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('Returns the Id of the stopped session.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StopSessionResponse' }),
)

export type StopSessionResponse = v.InferOutput<typeof StopSessionResponseSchema>

export const StopSessionRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The ID of the session to be stopped.')),
    ]),
    RequestOrigin: v.optional(
      v.intersect([
        OrchestrationNameStringSchema,
        v.pipe(v.any(), v.description('The origin of the request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'StopSessionRequest' }),
)

export type StopSessionRequest = v.InferOutput<typeof StopSessionRequestSchema>

export const StopTriggerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the trigger that was stopped.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StopTriggerResponse' }),
)

export type StopTriggerResponse = v.InferOutput<typeof StopTriggerResponseSchema>

export const StopTriggerRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the trigger to stop.')),
    ]),
  }),
  v.metadata({ ref: 'StopTriggerRequest' }),
)

export type StopTriggerRequest = v.InferOutput<typeof StopTriggerRequestSchema>

export const StopWorkflowRunResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopWorkflowRunResponse' }),
)

export type StopWorkflowRunResponse = v.InferOutput<typeof StopWorkflowRunResponseSchema>

export const StopWorkflowRunRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the workflow to stop.')),
    ]),
    RunId: v.intersect([
      IdStringSchema,
      v.pipe(v.any(), v.description('The ID of the workflow run to stop.')),
    ]),
  }),
  v.metadata({ ref: 'StopWorkflowRunRequest' }),
)

export type StopWorkflowRunRequest = v.InferOutput<typeof StopWorkflowRunRequestSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      GlueResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Glue resource to which to add the tags. For more information about Glue resource ARNs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-common.html#aws-glue-api-regex-aws-glue-arn-id">Glue ARN string pattern</a>.',
        ),
      ),
    ]),
    TagsToAdd: v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('Tags to add to this resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagKeysListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'TagKeysList' }),
)

export type TagKeysList = v.InferOutput<typeof TagKeysListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      GlueResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource from which to remove the tags.',
        ),
      ),
    ]),
    TagsToRemove: v.intersect([
      TagKeysListSchema,
      v.pipe(v.any(), v.description('Tags to remove from this resource.')),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateBlueprintResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('Returns the name of the blueprint that was updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBlueprintResponse' }),
)

export type UpdateBlueprintResponse = v.InferOutput<typeof UpdateBlueprintResponseSchema>

export const UpdateBlueprintRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      OrchestrationNameStringSchema,
      v.pipe(v.any(), v.description('The name of the blueprint.')),
    ]),
    Description: v.optional(
      v.intersect([
        Generic512CharStringSchema,
        v.pipe(v.any(), v.description('A description of the blueprint.')),
      ]),
    ),
    BlueprintLocation: v.intersect([
      OrchestrationS3LocationSchema,
      v.pipe(
        v.any(),
        v.description('Specifies a path in Amazon S3 where the blueprint is published.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateBlueprintRequest' }),
)

export type UpdateBlueprintRequest = v.InferOutput<typeof UpdateBlueprintRequestSchema>

export const UpdateClassifierResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateClassifierResponse' }),
)

export type UpdateClassifierResponse = v.InferOutput<typeof UpdateClassifierResponseSchema>

export const UpdateGrokClassifierRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the <code>GrokClassifier</code>.')),
      ]),
      Classification: v.optional(
        v.intersect([
          ClassificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier of the data format that the classifier matches, such as Twitter, JSON, Omniture logs, Amazon CloudWatch Logs, and so on.',
            ),
          ),
        ]),
      ),
      GrokPattern: v.optional(
        v.intersect([
          GrokPatternSchema,
          v.pipe(v.any(), v.description('The grok pattern used by this classifier.')),
        ]),
      ),
      CustomPatterns: v.optional(
        v.intersect([
          CustomPatternsSchema,
          v.pipe(v.any(), v.description('Optional custom grok patterns used by this classifier.')),
        ]),
      ),
    }),
    v.description(
      'Specifies a grok classifier to update when passed to <code>UpdateClassifier</code>.',
    ),
  ),
  v.metadata({ ref: 'UpdateGrokClassifierRequest' }),
)

export type UpdateGrokClassifierRequest = v.InferOutput<typeof UpdateGrokClassifierRequestSchema>

export const UpdateXMLClassifierRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the classifier.')),
      ]),
      Classification: v.optional(
        v.intersect([
          ClassificationSchema,
          v.pipe(
            v.any(),
            v.description('An identifier of the data format that the classifier matches.'),
          ),
        ]),
      ),
      RowTag: v.optional(
        v.intersect([
          RowTagSchema,
          v.pipe(
            v.any(),
            v.description(
              'The XML tag designating the element that contains each record in an XML document being parsed. This cannot identify a self-closing element (closed by <code>/&gt;</code>). An empty row element that contains only attributes can be parsed as long as it ends with a closing tag (for example, <code>&lt;row item_a="A" item_b="B"&gt;&lt;/row&gt;</code> is okay, but <code>&lt;row item_a="A" item_b="B" /&gt;</code> is not).',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies an XML classifier to be updated.'),
  ),
  v.metadata({ ref: 'UpdateXMLClassifierRequest' }),
)

export type UpdateXMLClassifierRequest = v.InferOutput<typeof UpdateXMLClassifierRequestSchema>

export const UpdateJsonClassifierRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the classifier.')),
      ]),
      JsonPath: v.optional(
        v.intersect([
          JsonPathSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>JsonPath</code> string defining the JSON data for the classifier to classify. Glue supports a subset of JsonPath, as described in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html#custom-classifier-json">Writing JsonPath Custom Classifiers</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies a JSON classifier to be updated.'),
  ),
  v.metadata({ ref: 'UpdateJsonClassifierRequest' }),
)

export type UpdateJsonClassifierRequest = v.InferOutput<typeof UpdateJsonClassifierRequestSchema>

export const UpdateCsvClassifierRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the classifier.')),
      ]),
      Delimiter: v.optional(
        v.intersect([
          CsvColumnDelimiterSchema,
          v.pipe(
            v.any(),
            v.description('A custom symbol to denote what separates each column entry in the row.'),
          ),
        ]),
      ),
      QuoteSymbol: v.optional(
        v.intersect([
          CsvQuoteSymbolSchema,
          v.pipe(
            v.any(),
            v.description(
              'A custom symbol to denote what combines content into a single column value. It must be different from the column delimiter.',
            ),
          ),
        ]),
      ),
      ContainsHeader: v.optional(
        v.intersect([
          CsvHeaderOptionSchema,
          v.pipe(v.any(), v.description('Indicates whether the CSV file contains a header.')),
        ]),
      ),
      Header: v.optional(
        v.intersect([
          CsvHeaderSchema,
          v.pipe(v.any(), v.description('A list of strings representing column names.')),
        ]),
      ),
      DisableValueTrimming: v.optional(
        v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies not to trim values before identifying the type of column values. The default value is true.',
            ),
          ),
        ]),
      ),
      AllowSingleColumn: v.optional(
        v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Enables the processing of files that contain only one column.'),
          ),
        ]),
      ),
      CustomDatatypeConfigured: v.optional(
        v.intersect([
          NullableBooleanSchema,
          v.pipe(v.any(), v.description('Specifies the configuration of custom datatypes.')),
        ]),
      ),
      CustomDatatypes: v.optional(
        v.intersect([
          CustomDatatypesSchema,
          v.pipe(v.any(), v.description('Specifies a list of supported custom datatypes.')),
        ]),
      ),
    }),
    v.description('Specifies a custom CSV classifier to be updated.'),
  ),
  v.metadata({ ref: 'UpdateCsvClassifierRequest' }),
)

export type UpdateCsvClassifierRequest = v.InferOutput<typeof UpdateCsvClassifierRequestSchema>

export const UpdateClassifierRequestSchema = v.pipe(
  v.partial(
    v.object({
      GrokClassifier: v.intersect([
        UpdateGrokClassifierRequestSchema,
        v.pipe(v.any(), v.description('A <code>GrokClassifier</code> object with updated fields.')),
      ]),
      XMLClassifier: v.intersect([
        UpdateXMLClassifierRequestSchema,
        v.pipe(v.any(), v.description('An <code>XMLClassifier</code> object with updated fields.')),
      ]),
      JsonClassifier: v.intersect([
        UpdateJsonClassifierRequestSchema,
        v.pipe(v.any(), v.description('A <code>JsonClassifier</code> object with updated fields.')),
      ]),
      CsvClassifier: v.intersect([
        UpdateCsvClassifierRequestSchema,
        v.pipe(v.any(), v.description('A <code>CsvClassifier</code> object with updated fields.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateClassifierRequest' }),
)

export type UpdateClassifierRequest = v.InferOutput<typeof UpdateClassifierRequestSchema>

export const VersionMismatchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'VersionMismatchException' }),
)

export type VersionMismatchException = v.InferOutput<typeof VersionMismatchExceptionSchema>

export const ColumnStatisticsErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ColumnStatistics: v.intersect([
          ColumnStatisticsSchema,
          v.pipe(v.any(), v.description('The <code>ColumnStatistics</code> of the column.')),
        ]),
        Error: v.intersect([
          ErrorDetailSchema,
          v.pipe(
            v.any(),
            v.description('An error message with the reason for the failure of an operation.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Encapsulates a <code>ColumnStatistics</code> object that failed and the reason for failure.',
    ),
  ),
  v.metadata({ ref: 'ColumnStatisticsError' }),
)

export type ColumnStatisticsError = v.InferOutput<typeof ColumnStatisticsErrorSchema>

export const ColumnStatisticsErrorsSchema = v.pipe(
  v.array(ColumnStatisticsErrorSchema),
  v.metadata({ ref: 'ColumnStatisticsErrors' }),
)

export type ColumnStatisticsErrors = v.InferOutput<typeof ColumnStatisticsErrorsSchema>

export const UpdateColumnStatisticsForPartitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Errors: v.intersect([
        ColumnStatisticsErrorsSchema,
        v.pipe(v.any(), v.description('Error occurred during updating column statistics data.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateColumnStatisticsForPartitionResponse' }),
)

export type UpdateColumnStatisticsForPartitionResponse = v.InferOutput<
  typeof UpdateColumnStatisticsForPartitionResponseSchema
>

export const UpdateColumnStatisticsListSchema = v.pipe(
  v.pipe(v.array(ColumnStatisticsSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'UpdateColumnStatisticsList' }),
)

export type UpdateColumnStatisticsList = v.InferOutput<typeof UpdateColumnStatisticsListSchema>

export const UpdateColumnStatisticsForPartitionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database where the partitions reside.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description("The name of the partitions' table.")),
    ]),
    PartitionValues: v.intersect([
      ValueStringListSchema,
      v.pipe(v.any(), v.description('A list of partition values identifying the partition.')),
    ]),
    ColumnStatisticsList: v.intersect([
      UpdateColumnStatisticsListSchema,
      v.pipe(v.any(), v.description('A list of the column statistics.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateColumnStatisticsForPartitionRequest' }),
)

export type UpdateColumnStatisticsForPartitionRequest = v.InferOutput<
  typeof UpdateColumnStatisticsForPartitionRequestSchema
>

export const UpdateColumnStatisticsForTableResponseSchema = v.pipe(
  v.partial(
    v.object({
      Errors: v.intersect([
        ColumnStatisticsErrorsSchema,
        v.pipe(v.any(), v.description('List of ColumnStatisticsErrors.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateColumnStatisticsForTableResponse' }),
)

export type UpdateColumnStatisticsForTableResponse = v.InferOutput<
  typeof UpdateColumnStatisticsForTableResponseSchema
>

export const UpdateColumnStatisticsForTableRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database where the partitions reside.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description("The name of the partitions' table.")),
    ]),
    ColumnStatisticsList: v.intersect([
      UpdateColumnStatisticsListSchema,
      v.pipe(v.any(), v.description('A list of the column statistics.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateColumnStatisticsForTableRequest' }),
)

export type UpdateColumnStatisticsForTableRequest = v.InferOutput<
  typeof UpdateColumnStatisticsForTableRequestSchema
>

export const UpdateConnectionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateConnectionResponse' }),
)

export type UpdateConnectionResponse = v.InferOutput<typeof UpdateConnectionResponseSchema>

export const UpdateConnectionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the connection definition to update.')),
    ]),
    ConnectionInput: v.intersect([
      ConnectionInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>ConnectionInput</code> object that redefines the connection in question.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateConnectionRequest' }),
)

export type UpdateConnectionRequest = v.InferOutput<typeof UpdateConnectionRequestSchema>

export const UpdateCrawlerResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateCrawlerResponse' }),
)

export type UpdateCrawlerResponse = v.InferOutput<typeof UpdateCrawlerResponseSchema>

export const DescriptionStringRemovableSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'DescriptionStringRemovable' }),
)

export type DescriptionStringRemovable = v.InferOutput<typeof DescriptionStringRemovableSchema>

export const UpdateCrawlerRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the new crawler.')),
    ]),
    Role: v.optional(
      v.intersect([
        RoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM role or Amazon Resource Name (ARN) of an IAM role that is used by the new crawler to access customer resources.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.optional(
      v.intersect([
        DatabaseNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Glue database where results are stored, such as: <code>arn:aws:daylight:us-east-1::database/sometable/*</code>.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionStringRemovableSchema,
        v.pipe(v.any(), v.description('A description of the new crawler.')),
      ]),
    ),
    Targets: v.optional(
      v.intersect([
        CrawlerTargetsSchema,
        v.pipe(v.any(), v.description('A list of targets to crawl.')),
      ]),
    ),
    Schedule: v.optional(
      v.intersect([
        CronExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
          ),
        ),
      ]),
    ),
    Classifiers: v.optional(
      v.intersect([
        ClassifierNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of custom classifiers that the user has registered. By default, all built-in classifiers are included in a crawl, but these custom classifiers always override the default classifiers for a given classification.',
          ),
        ),
      ]),
    ),
    TablePrefix: v.optional(
      v.intersect([
        TablePrefixSchema,
        v.pipe(
          v.any(),
          v.description('The table prefix used for catalog tables that are created.'),
        ),
      ]),
    ),
    SchemaChangePolicy: v.optional(
      v.intersect([
        SchemaChangePolicySchema,
        v.pipe(
          v.any(),
          v.description("The policy for the crawler's update and deletion behavior."),
        ),
      ]),
    ),
    RecrawlPolicy: v.optional(
      v.intersect([
        RecrawlPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.',
          ),
        ),
      ]),
    ),
    LineageConfiguration: v.optional(
      v.intersect([
        LineageConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Specifies data lineage configuration settings for the crawler.'),
        ),
      ]),
    ),
    LakeFormationConfiguration: v.optional(
      v.intersect([
        LakeFormationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Specifies Lake Formation configuration settings for the crawler.'),
        ),
      ]),
    ),
    Configuration: v.optional(
      v.intersect([
        CrawlerConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler\'s behavior. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html">Setting crawler configuration options</a>.',
          ),
        ),
      ]),
    ),
    CrawlerSecurityConfiguration: v.optional(
      v.intersect([
        CrawlerSecurityConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateCrawlerRequest' }),
)

export type UpdateCrawlerRequest = v.InferOutput<typeof UpdateCrawlerRequestSchema>

export const UpdateCrawlerScheduleResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateCrawlerScheduleResponse' }),
)

export type UpdateCrawlerScheduleResponse = v.InferOutput<
  typeof UpdateCrawlerScheduleResponseSchema
>

export const UpdateCrawlerScheduleRequestSchema = v.pipe(
  v.object({
    CrawlerName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the crawler whose schedule to update.')),
    ]),
    Schedule: v.optional(
      v.intersect([
        CronExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateCrawlerScheduleRequest' }),
)

export type UpdateCrawlerScheduleRequest = v.InferOutput<typeof UpdateCrawlerScheduleRequestSchema>

export const UpdateDataQualityRulesetResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the data quality ruleset.')),
      ]),
      Description: v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('A description of the ruleset.')),
      ]),
      Ruleset: v.intersect([
        DataQualityRulesetStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDataQualityRulesetResponse' }),
)

export type UpdateDataQualityRulesetResponse = v.InferOutput<
  typeof UpdateDataQualityRulesetResponseSchema
>

export const UpdateDataQualityRulesetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the data quality ruleset.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('A description of the ruleset.')),
      ]),
    ),
    Ruleset: v.optional(
      v.intersect([
        DataQualityRulesetStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateDataQualityRulesetRequest' }),
)

export type UpdateDataQualityRulesetRequest = v.InferOutput<
  typeof UpdateDataQualityRulesetRequestSchema
>

export const UpdateDatabaseResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDatabaseResponse' }),
)

export type UpdateDatabaseResponse = v.InferOutput<typeof UpdateDatabaseResponseSchema>

export const UpdateDatabaseRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog in which the metadata database resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the database to update in the catalog. For Hive compatibility, this is folded to lowercase.',
        ),
      ),
    ]),
    DatabaseInput: v.intersect([
      DatabaseInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>DatabaseInput</code> object specifying the new definition of the metadata database in the catalog.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateDatabaseRequest' }),
)

export type UpdateDatabaseRequest = v.InferOutput<typeof UpdateDatabaseRequestSchema>

export const UpdateDevEndpointResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDevEndpointResponse' }),
)

export type UpdateDevEndpointResponse = v.InferOutput<typeof UpdateDevEndpointResponseSchema>

export const DevEndpointCustomLibrariesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExtraPythonLibsS3Path: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The paths to one or more Python libraries in an Amazon Simple Storage Service (Amazon S3) bucket that should be loaded in your <code>DevEndpoint</code>. Multiple values must be complete paths separated by a comma.</p> <note> <p>You can only use pure Python libraries with a <code>DevEndpoint</code>. Libraries that rely on C extensions, such as the <a href="http://pandas.pydata.org/">pandas</a> Python data analysis library, are not currently supported.</p> </note>',
            ),
          ),
        ]),
        ExtraJarsS3Path: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The path to one or more Java <code>.jar</code> files in an S3 bucket that should be loaded in your <code>DevEndpoint</code>.</p> <note> <p>You can only use pure Java/Scala libraries with a <code>DevEndpoint</code>.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Custom libraries to be loaded into a development endpoint.'),
  ),
  v.metadata({ ref: 'DevEndpointCustomLibraries' }),
)

export type DevEndpointCustomLibraries = v.InferOutput<typeof DevEndpointCustomLibrariesSchema>

export const UpdateDevEndpointRequestSchema = v.pipe(
  v.object({
    EndpointName: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The name of the <code>DevEndpoint</code> to be updated.')),
    ]),
    PublicKey: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The public key for the <code>DevEndpoint</code> to use.')),
      ]),
    ),
    AddPublicKeys: v.optional(
      v.intersect([
        PublicKeysListSchema,
        v.pipe(
          v.any(),
          v.description('The list of public keys for the <code>DevEndpoint</code> to use.'),
        ),
      ]),
    ),
    DeletePublicKeys: v.optional(
      v.intersect([
        PublicKeysListSchema,
        v.pipe(
          v.any(),
          v.description('The list of public keys to be deleted from the <code>DevEndpoint</code>.'),
        ),
      ]),
    ),
    CustomLibraries: v.optional(
      v.intersect([
        DevEndpointCustomLibrariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Custom Python or Java libraries to be loaded in the <code>DevEndpoint</code>.',
          ),
        ),
      ]),
    ),
    UpdateEtlLibraries: v.optional(
      v.intersect([
        BooleanValueSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <code>True</code> if the list of custom libraries to be loaded in the development endpoint needs to be updated, or <code>False</code> if otherwise.',
          ),
        ),
      ]),
    ),
    DeleteArguments: v.optional(
      v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of argument keys to be deleted from the map of arguments used to configure the <code>DevEndpoint</code>.',
          ),
        ),
      ]),
    ),
    AddArguments: v.optional(
      v.intersect([
        MapValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The map of arguments to add the map of arguments used to configure the <code>DevEndpoint</code>.</p> <p>Valid arguments are:</p> <ul> <li> <p> <code>"--enable-glue-datacatalog": ""</code> </p> </li> </ul> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateDevEndpointRequest' }),
)

export type UpdateDevEndpointRequest = v.InferOutput<typeof UpdateDevEndpointRequestSchema>

export const UpdateJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('Returns the name of the updated job definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateJobResponse' }),
)

export type UpdateJobResponse = v.InferOutput<typeof UpdateJobResponseSchema>

export const JobUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('Description of the job being defined.')),
        ]),
        LogUri: v.intersect([
          UriStringSchema,
          v.pipe(v.any(), v.description('This field is reserved for future use.')),
        ]),
        Role: v.intersect([
          RoleStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name or Amazon Resource Name (ARN) of the IAM role associated with this job (required).',
            ),
          ),
        ]),
        ExecutionProperty: v.intersect([
          ExecutionPropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'An <code>ExecutionProperty</code> specifying the maximum number of concurrent runs allowed for this job.',
            ),
          ),
        ]),
        Command: v.intersect([
          JobCommandSchema,
          v.pipe(
            v.any(),
            v.description('The <code>JobCommand</code> that runs this job (required).'),
          ),
        ]),
        DefaultArguments: v.intersect([
          GenericMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The default arguments for every run of this job, specified as name-value pairs.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
            ),
          ),
        ]),
        NonOverridableArguments: v.intersect([
          GenericMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'Arguments for this job that are not overridden when providing job arguments in a job run, specified as name-value pairs.',
            ),
          ),
        ]),
        Connections: v.intersect([
          ConnectionsListSchema,
          v.pipe(v.any(), v.description('The connections used for this job.')),
        ]),
        MaxRetries: v.intersect([
          MaxRetriesSchema,
          v.pipe(
            v.any(),
            v.description('The maximum number of times to retry this job if it fails.'),
          ),
        ]),
        AllocatedCapacity: v.intersect([
          IntegerValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this job. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        Timeout: v.intersect([
          TimeoutSchema,
          v.pipe(
            v.any(),
            v.description(
              'The job timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
            ),
          ),
        ]),
        MaxCapacity: v.intersect([
          NullableDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
            ),
          ),
        ]),
        WorkerType: v.intersect([
          WorkerTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
            ),
          ),
        ]),
        NumberOfWorkers: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
            ),
          ),
        ]),
        SecurityConfiguration: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the <code>SecurityConfiguration</code> structure to be used with this job.',
            ),
          ),
        ]),
        NotificationProperty: v.intersect([
          NotificationPropertySchema,
          v.pipe(
            v.any(),
            v.description('Specifies the configuration properties of a job notification.'),
          ),
        ]),
        GlueVersion: v.intersect([
          GlueVersionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
            ),
          ),
        ]),
        CodeGenConfigurationNodes: v.intersect([
          CodeGenConfigurationNodesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The representation of a directed acyclic graph on which both the Glue Studio visual component and Glue Studio code generation is based.',
            ),
          ),
        ]),
        ExecutionClass: v.intersect([
          ExecutionClassSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
            ),
          ),
        ]),
        SourceControlDetails: v.intersect([
          SourceControlDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies information used to update an existing job definition. The previous job definition is completely overwritten by this information.',
    ),
  ),
  v.metadata({ ref: 'JobUpdate' }),
)

export type JobUpdate = v.InferOutput<typeof JobUpdateSchema>

export const UpdateJobRequestSchema = v.pipe(
  v.object({
    JobName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the job definition to update.')),
    ]),
    JobUpdate: v.intersect([
      JobUpdateSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the values with which to update the job definition. Unspecified configuration is removed or reset to default values.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateJobRequest' }),
)

export type UpdateJobRequest = v.InferOutput<typeof UpdateJobRequestSchema>

export const UpdateJobFromSourceControlResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the Glue job.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateJobFromSourceControlResponse' }),
)

export type UpdateJobFromSourceControlResponse = v.InferOutput<
  typeof UpdateJobFromSourceControlResponseSchema
>

export const CommitIdStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
  v.metadata({ ref: 'CommitIdString' }),
)

export type CommitIdString = v.InferOutput<typeof CommitIdStringSchema>

export const AuthTokenStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'AuthTokenString' }),
)

export type AuthTokenString = v.InferOutput<typeof AuthTokenStringSchema>

export const UpdateJobFromSourceControlRequestSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Glue job to be synchronized to or from the remote repository.',
          ),
        ),
      ]),
      Provider: v.intersect([
        SourceControlProviderSchema,
        v.pipe(v.any(), v.description('The provider for the remote repository.')),
      ]),
      RepositoryName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the remote repository that contains the job artifacts.'),
        ),
      ]),
      RepositoryOwner: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The owner of the remote repository that contains the job artifacts.'),
        ),
      ]),
      BranchName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('An optional branch in the remote repository.')),
      ]),
      Folder: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('An optional folder in the remote repository.')),
      ]),
      CommitId: v.intersect([
        CommitIdStringSchema,
        v.pipe(v.any(), v.description('A commit ID for a commit in the remote repository.')),
      ]),
      AuthStrategy: v.intersect([
        SourceControlAuthStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.',
          ),
        ),
      ]),
      AuthToken: v.intersect([
        AuthTokenStringSchema,
        v.pipe(v.any(), v.description('The value of the authorization token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateJobFromSourceControlRequest' }),
)

export type UpdateJobFromSourceControlRequest = v.InferOutput<
  typeof UpdateJobFromSourceControlRequestSchema
>

export const UpdateMLTransformResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransformId: v.intersect([
        HashStringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the transform that was updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateMLTransformResponse' }),
)

export type UpdateMLTransformResponse = v.InferOutput<typeof UpdateMLTransformResponseSchema>

export const UpdateMLTransformRequestSchema = v.pipe(
  v.object({
    TransformId: v.intersect([
      HashStringSchema,
      v.pipe(
        v.any(),
        v.description('A unique identifier that was generated when the transform was created.'),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The unique name that you gave the transform when you created it.'),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(
          v.any(),
          v.description('A description of the transform. The default is an empty string.'),
        ),
      ]),
    ),
    Parameters: v.optional(
      v.intersect([
        TransformParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration parameters that are specific to the transform type (algorithm) used. Conditionally dependent on the transform type.',
          ),
        ),
      ]),
    ),
    Role: v.optional(
      v.intersect([
        RoleStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or Amazon Resource Name (ARN) of the IAM role with the required permissions.',
          ),
        ),
      ]),
    ),
    GlueVersion: v.optional(
      v.intersect([
        GlueVersionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
          ),
        ),
      ]),
    ),
    MaxCapacity: v.optional(
      v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
          ),
        ),
      ]),
    ),
    WorkerType: v.optional(
      v.intersect([
        WorkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    NumberOfWorkers: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of workers of a defined <code>workerType</code> that are allocated when this task runs.',
          ),
        ),
      ]),
    ),
    Timeout: v.optional(
      v.intersect([
        TimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timeout for a task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
          ),
        ),
      ]),
    ),
    MaxRetries: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of times to retry a task for this transform after a task run fails.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateMLTransformRequest' }),
)

export type UpdateMLTransformRequest = v.InferOutput<typeof UpdateMLTransformRequestSchema>

export const UpdatePartitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdatePartitionResponse' }),
)

export type UpdatePartitionResponse = v.InferOutput<typeof UpdatePartitionResponseSchema>

export const UpdatePartitionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the partition to be updated resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the catalog database in which the table in question resides.'),
      ),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the table in which the partition to be updated is located.'),
      ),
    ]),
    PartitionValueList: v.intersect([
      BoundedPartitionValueListSchema,
      v.pipe(
        v.any(),
        v.description('List of partition key values that define the partition to update.'),
      ),
    ]),
    PartitionInput: v.intersect([
      PartitionInputSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The new partition object to update the partition to.</p> <p>The <code>Values</code> property can't be changed. If you want to change the partition key values for a partition, delete and recreate the partition.</p>",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdatePartitionRequest' }),
)

export type UpdatePartitionRequest = v.InferOutput<typeof UpdatePartitionRequestSchema>

export const UpdateRegistryResponseSchema = v.pipe(
  v.partial(
    v.object({
      RegistryName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name of the updated registry.')),
      ]),
      RegistryArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource name (ARN) of the updated registry.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateRegistryResponse' }),
)

export type UpdateRegistryResponse = v.InferOutput<typeof UpdateRegistryResponseSchema>

export const UpdateRegistryInputSchema = v.pipe(
  v.object({
    RegistryId: v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
        ),
      ),
    ]),
    Description: v.intersect([
      DescriptionStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A description of the registry. If description is not provided, this field will not be updated.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateRegistryInput' }),
)

export type UpdateRegistryInput = v.InferOutput<typeof UpdateRegistryInputSchema>

export const UpdateSchemaResponseSchema = v.pipe(
  v.partial(
    v.object({
      SchemaArn: v.intersect([
        GlueResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the schema.')),
      ]),
      SchemaName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name of the schema.')),
      ]),
      RegistryName: v.intersect([
        SchemaRegistryNameStringSchema,
        v.pipe(v.any(), v.description('The name of the registry that contains the schema.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSchemaResponse' }),
)

export type UpdateSchemaResponse = v.InferOutput<typeof UpdateSchemaResponseSchema>

export const UpdateSchemaInputSchema = v.pipe(
  v.object({
    SchemaId: v.intersect([
      SchemaIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>',
        ),
      ),
    ]),
    SchemaVersionNumber: v.optional(
      v.intersect([
        SchemaVersionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'Version number required for check pointing. One of <code>VersionNumber</code> or <code>Compatibility</code> has to be provided.',
          ),
        ),
      ]),
    ),
    Compatibility: v.optional(
      v.intersect([
        CompatibilitySchema,
        v.pipe(v.any(), v.description('The new compatibility setting for the schema.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('The new description for the schema.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateSchemaInput' }),
)

export type UpdateSchemaInput = v.InferOutput<typeof UpdateSchemaInputSchema>

export const UpdateSourceControlFromJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the Glue job.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSourceControlFromJobResponse' }),
)

export type UpdateSourceControlFromJobResponse = v.InferOutput<
  typeof UpdateSourceControlFromJobResponseSchema
>

export const UpdateSourceControlFromJobRequestSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Glue job to be synchronized to or from the remote repository.',
          ),
        ),
      ]),
      Provider: v.intersect([
        SourceControlProviderSchema,
        v.pipe(v.any(), v.description('The provider for the remote repository.')),
      ]),
      RepositoryName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the remote repository that contains the job artifacts.'),
        ),
      ]),
      RepositoryOwner: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The owner of the remote repository that contains the job artifacts.'),
        ),
      ]),
      BranchName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('An optional branch in the remote repository.')),
      ]),
      Folder: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('An optional folder in the remote repository.')),
      ]),
      CommitId: v.intersect([
        CommitIdStringSchema,
        v.pipe(v.any(), v.description('A commit ID for a commit in the remote repository.')),
      ]),
      AuthStrategy: v.intersect([
        SourceControlAuthStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.',
          ),
        ),
      ]),
      AuthToken: v.intersect([
        AuthTokenStringSchema,
        v.pipe(v.any(), v.description('The value of the authorization token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSourceControlFromJobRequest' }),
)

export type UpdateSourceControlFromJobRequest = v.InferOutput<
  typeof UpdateSourceControlFromJobRequestSchema
>

export const UpdateTableResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateTableResponse' }),
)

export type UpdateTableResponse = v.InferOutput<typeof UpdateTableResponseSchema>

export const UpdateTableRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the catalog database in which the table resides. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    ]),
    TableInput: v.intersect([
      TableInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'An updated <code>TableInput</code> object to define the metadata table in the catalog.',
        ),
      ),
    ]),
    SkipArchive: v.optional(
      v.intersect([
        BooleanNullableSchema,
        v.pipe(
          v.any(),
          v.description(
            'By default, <code>UpdateTable</code> always creates an archived version of the table before updating it. However, if <code>skipArchive</code> is set to true, <code>UpdateTable</code> does not create the archived version.',
          ),
        ),
      ]),
    ),
    TransactionId: v.optional(
      v.intersect([
        TransactionIdStringSchema,
        v.pipe(
          v.any(),
          v.description('The transaction ID at which to update the table contents. '),
        ),
      ]),
    ),
    VersionId: v.optional(
      v.intersect([
        VersionStringSchema,
        v.pipe(v.any(), v.description('The version ID at which to update the table contents. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateTableRequest' }),
)

export type UpdateTableRequest = v.InferOutput<typeof UpdateTableRequestSchema>

export const UpdateTriggerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Trigger: v.intersect([
        TriggerSchema,
        v.pipe(v.any(), v.description('The resulting trigger definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateTriggerResponse' }),
)

export type UpdateTriggerResponse = v.InferOutput<typeof UpdateTriggerResponseSchema>

export const TriggerUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('Reserved for future use.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A description of this trigger.')),
        ]),
        Schedule: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
            ),
          ),
        ]),
        Actions: v.intersect([
          ActionListSchema,
          v.pipe(v.any(), v.description('The actions initiated by this trigger.')),
        ]),
        Predicate: v.intersect([
          PredicateSchema,
          v.pipe(
            v.any(),
            v.description('The predicate of this trigger, which defines when it will fire.'),
          ),
        ]),
        EventBatchingCondition: v.intersect([
          EventBatchingConditionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A structure used to provide information used to update a trigger. This object updates the previous trigger definition by overwriting it completely.',
    ),
  ),
  v.metadata({ ref: 'TriggerUpdate' }),
)

export type TriggerUpdate = v.InferOutput<typeof TriggerUpdateSchema>

export const UpdateTriggerRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the trigger to update.')),
    ]),
    TriggerUpdate: v.intersect([
      TriggerUpdateSchema,
      v.pipe(v.any(), v.description('The new values with which to update the trigger.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateTriggerRequest' }),
)

export type UpdateTriggerRequest = v.InferOutput<typeof UpdateTriggerRequestSchema>

export const UpdateUserDefinedFunctionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateUserDefinedFunctionResponse' }),
)

export type UpdateUserDefinedFunctionResponse = v.InferOutput<
  typeof UpdateUserDefinedFunctionResponseSchema
>

export const UpdateUserDefinedFunctionRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the function to be updated is located. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the catalog database where the function to be updated is located.',
        ),
      ),
    ]),
    FunctionName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the function.')),
    ]),
    FunctionInput: v.intersect([
      UserDefinedFunctionInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>FunctionInput</code> object that redefines the function in the Data Catalog.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateUserDefinedFunctionRequest' }),
)

export type UpdateUserDefinedFunctionRequest = v.InferOutput<
  typeof UpdateUserDefinedFunctionRequestSchema
>

export const UpdateWorkflowResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the workflow which was specified in input.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateWorkflowResponse' }),
)

export type UpdateWorkflowResponse = v.InferOutput<typeof UpdateWorkflowResponseSchema>

export const UpdateWorkflowRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the workflow to be updated.')),
    ]),
    Description: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The description of the workflow.')),
      ]),
    ),
    DefaultRunProperties: v.optional(
      v.intersect([
        WorkflowRunPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of properties to be used as part of each execution of the workflow.',
          ),
        ),
      ]),
    ),
    MaxConcurrentRuns: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateWorkflowRequest' }),
)

export type UpdateWorkflowRequest = v.InferOutput<typeof UpdateWorkflowRequestSchema>

export const AdditionalOptionKeysSchema = v.pipe(
  v.literal('performanceTuning.caching'),
  v.metadata({ ref: 'AdditionalOptionKeys' }),
)

export type AdditionalOptionKeys = v.InferOutput<typeof AdditionalOptionKeysSchema>

export const ConnectionPropertyKeySchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ConnectionPropertyKey' }),
)

export type ConnectionPropertyKey = v.InferOutput<typeof ConnectionPropertyKeySchema>

export const JDBCDataTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'JDBCDataType' }),
)

export type JDBCDataType = v.InferOutput<typeof JDBCDataTypeSchema>

export const KeyStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'KeyString' }),
)

export type KeyString = v.InferOutput<typeof KeyStringSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

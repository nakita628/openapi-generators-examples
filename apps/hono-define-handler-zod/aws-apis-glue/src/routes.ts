import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ValueStringSchema = z.string().max(1024)

export type ValueString = z.infer<typeof ValueStringSchema>

export const ValueStringListSchema = z.array(ValueStringSchema)

export type ValueStringList = z.infer<typeof ValueStringListSchema>

export const NameStringSchema = z.string().min(1).max(255)

export type NameString = z.infer<typeof NameStringSchema>

export const DescriptionStringSchema = z.string().min(0).max(2048)

export type DescriptionString = z.infer<typeof DescriptionStringSchema>

export const ErrorDetailSchema = z
  .object({
    ErrorCode: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The code associated with this error.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A message describing the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about an error.' })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const PartitionErrorSchema = z
  .object({
    PartitionValues: z
      .intersection(
        ValueStringListSchema,
        z.any().meta({ description: 'The values that define the partition.' }),
      )
      .exactOptional(),
    ErrorDetail: z
      .intersection(
        ErrorDetailSchema,
        z.any().meta({ description: 'The details about the partition error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a partition error.' })

export type PartitionError = z.infer<typeof PartitionErrorSchema>

export const PartitionErrorsSchema = z.array(PartitionErrorSchema)

export type PartitionErrors = z.infer<typeof PartitionErrorsSchema>

export const BatchCreatePartitionResponseSchema = z.object({
  Errors: z
    .intersection(
      PartitionErrorsSchema,
      z
        .any()
        .meta({
          description: 'The errors encountered when trying to create the requested partitions.',
        }),
    )
    .exactOptional(),
})

export type BatchCreatePartitionResponse = z.infer<typeof BatchCreatePartitionResponseSchema>

export const CatalogIdStringSchema = z.string().min(1).max(255)

export type CatalogIdString = z.infer<typeof CatalogIdStringSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ColumnTypeStringSchema = z.string().min(0).max(131072)

export type ColumnTypeString = z.infer<typeof ColumnTypeStringSchema>

export const CommentStringSchema = z.string().min(0).max(255)

export type CommentString = z.infer<typeof CommentStringSchema>

export const ParametersMapValueSchema = z.string().max(512000)

export type ParametersMapValue = z.infer<typeof ParametersMapValueSchema>

export const ParametersMapSchema = z.record(z.string(), ParametersMapValueSchema)

export type ParametersMap = z.infer<typeof ParametersMapSchema>

export const ColumnSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the <code>Column</code>.' }),
    ),
    Type: z
      .intersection(
        ColumnTypeStringSchema,
        z.any().meta({ description: 'The data type of the <code>Column</code>.' }),
      )
      .exactOptional(),
    Comment: z
      .intersection(CommentStringSchema, z.any().meta({ description: 'A free-form text comment.' }))
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z
          .any()
          .meta({
            description: 'These key-value pairs define properties associated with the column.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A column in a <code>Table</code>.' })

export type Column = z.infer<typeof ColumnSchema>

export const ColumnListSchema = z.array(ColumnSchema)

export type ColumnList = z.infer<typeof ColumnListSchema>

export const LocationStringSchema = z.string().max(2056)

export type LocationString = z.infer<typeof LocationStringSchema>

export const LocationStringListSchema = z.array(LocationStringSchema)

export type LocationStringList = z.infer<typeof LocationStringListSchema>

export const FormatStringSchema = z.string().max(128)

export type FormatString = z.infer<typeof FormatStringSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const SerDeInfoSchema = z
  .object({
    Name: z
      .intersection(NameStringSchema, z.any().meta({ description: 'Name of the SerDe.' }))
      .exactOptional(),
    SerializationLibrary: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'Usually the class that implements the SerDe. An example is <code>org.apache.hadoop.hive.serde2.columnar.ColumnarSerDe</code>.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z
          .any()
          .meta({
            description: 'These key-value pairs define initialization parameters for the SerDe.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a serialization/deserialization program (SerDe) that serves as an extractor and loader.',
  })

export type SerDeInfo = z.infer<typeof SerDeInfoSchema>

export const NameStringListSchema = z.array(NameStringSchema)

export type NameStringList = z.infer<typeof NameStringListSchema>

export const IntegerFlagSchema = z.int().min(0).max(1)

export type IntegerFlag = z.infer<typeof IntegerFlagSchema>

export const OrderSchema = z
  .object({
    Column: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the column.' }),
    ),
    SortOrder: z.intersection(
      IntegerFlagSchema,
      z
        .any()
        .meta({
          description:
            'Indicates that the column is sorted in ascending order (<code>== 1</code>), or in descending order (<code>==0</code>).',
        }),
    ),
  })
  .meta({ description: 'Specifies the sort order of a sorted column.' })

export type Order = z.infer<typeof OrderSchema>

export const OrderListSchema = z.array(OrderSchema)

export type OrderList = z.infer<typeof OrderListSchema>

export const ColumnValuesStringSchema = z.string()

export type ColumnValuesString = z.infer<typeof ColumnValuesStringSchema>

export const ColumnValueStringListSchema = z.array(ColumnValuesStringSchema)

export type ColumnValueStringList = z.infer<typeof ColumnValueStringListSchema>

export const LocationMapSchema = z.record(z.string(), ColumnValuesStringSchema)

export type LocationMap = z.infer<typeof LocationMapSchema>

export const SkewedInfoSchema = z
  .object({
    SkewedColumnNames: z
      .intersection(
        NameStringListSchema,
        z.any().meta({ description: 'A list of names of columns that contain skewed values.' }),
      )
      .exactOptional(),
    SkewedColumnValues: z
      .intersection(
        ColumnValueStringListSchema,
        z
          .any()
          .meta({
            description: 'A list of values that appear so frequently as to be considered skewed.',
          }),
      )
      .exactOptional(),
    SkewedColumnValueLocationMaps: z
      .intersection(
        LocationMapSchema,
        z
          .any()
          .meta({ description: 'A mapping of skewed values to the columns that contain them.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies skewed values in a table. Skewed values are those that occur with very high frequency.',
  })

export type SkewedInfo = z.infer<typeof SkewedInfoSchema>

export const GlueResourceArnSchema = z
  .string()
  .regex(/arn:(aws|aws-us-gov|aws-cn):glue:.*/)
  .min(1)
  .max(10240)

export type GlueResourceArn = z.infer<typeof GlueResourceArnSchema>

export const SchemaRegistryNameStringSchema = z
  .string()
  .regex(/[a-zA-Z0-9-_$#.]+/)
  .min(1)
  .max(255)

export type SchemaRegistryNameString = z.infer<typeof SchemaRegistryNameStringSchema>

export const SchemaIdSchema = z
  .object({
    SchemaArn: z
      .intersection(
        GlueResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.',
          }),
      )
      .exactOptional(),
    SchemaName: z
      .intersection(
        SchemaRegistryNameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.',
          }),
      )
      .exactOptional(),
    RegistryName: z
      .intersection(
        SchemaRegistryNameStringSchema,
        z.any().meta({ description: 'The name of the schema registry that contains the schema.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The unique ID of the schema in the Glue schema registry.' })

export type SchemaId = z.infer<typeof SchemaIdSchema>

export const SchemaVersionIdStringSchema = z
  .string()
  .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
  .length(36)

export type SchemaVersionIdString = z.infer<typeof SchemaVersionIdStringSchema>

export const VersionLongNumberSchema = z.int().min(1).max(100000)

export type VersionLongNumber = z.infer<typeof VersionLongNumberSchema>

export const SchemaReferenceSchema = z
  .object({
    SchemaId: z
      .intersection(
        SchemaIdSchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains schema identity fields. Either this or the <code>SchemaVersionId</code> has to be provided.',
          }),
      )
      .exactOptional(),
    SchemaVersionId: z
      .intersection(
        SchemaVersionIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The unique ID assigned to a version of the schema. Either this or the <code>SchemaId</code> has to be provided.',
          }),
      )
      .exactOptional(),
    SchemaVersionNumber: z
      .intersection(
        VersionLongNumberSchema,
        z.any().meta({ description: 'The version number of the schema.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that references a schema stored in the Glue Schema Registry.' })

export type SchemaReference = z.infer<typeof SchemaReferenceSchema>

export const StorageDescriptorSchema = z
  .object({
    Columns: z
      .intersection(
        ColumnListSchema,
        z.any().meta({ description: 'A list of the <code>Columns</code> in the table.' }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        LocationStringSchema,
        z
          .any()
          .meta({
            description:
              'The physical location of the table. By default, this takes the form of the warehouse location, followed by the database location in the warehouse, followed by the table name.',
          }),
      )
      .exactOptional(),
    AdditionalLocations: z
      .intersection(
        LocationStringListSchema,
        z
          .any()
          .meta({
            description:
              'A list of locations that point to the path where a Delta table is located.',
          }),
      )
      .exactOptional(),
    InputFormat: z
      .intersection(
        FormatStringSchema,
        z
          .any()
          .meta({
            description:
              'The input format: <code>SequenceFileInputFormat</code> (binary), or <code>TextInputFormat</code>, or a custom format.',
          }),
      )
      .exactOptional(),
    OutputFormat: z
      .intersection(
        FormatStringSchema,
        z
          .any()
          .meta({
            description:
              'The output format: <code>SequenceFileOutputFormat</code> (binary), or <code>IgnoreKeyTextOutputFormat</code>, or a custom format.',
          }),
      )
      .exactOptional(),
    Compressed: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>True</code> if the data in the table is compressed, or <code>False</code> if not.',
          }),
      )
      .exactOptional(),
    NumberOfBuckets: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'Must be specified if the table contains any dimension columns.' }),
      )
      .exactOptional(),
    SerdeInfo: z
      .intersection(
        SerDeInfoSchema,
        z.any().meta({ description: 'The serialization/deserialization (SerDe) information.' }),
      )
      .exactOptional(),
    BucketColumns: z
      .intersection(
        NameStringListSchema,
        z
          .any()
          .meta({
            description:
              'A list of reducer grouping columns, clustering columns, and bucketing columns in the table.',
          }),
      )
      .exactOptional(),
    SortColumns: z
      .intersection(
        OrderListSchema,
        z
          .any()
          .meta({ description: 'A list specifying the sort order of each bucket in the table.' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z.any().meta({ description: 'The user-supplied properties in key-value form.' }),
      )
      .exactOptional(),
    SkewedInfo: z
      .intersection(
        SkewedInfoSchema,
        z
          .any()
          .meta({
            description:
              'The information about values that appear frequently in a column (skewed values).',
          }),
      )
      .exactOptional(),
    StoredAsSubDirectories: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>True</code> if the table data is stored in subdirectories, or <code>False</code> if not.',
          }),
      )
      .exactOptional(),
    SchemaReference: z
      .intersection(
        SchemaReferenceSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object that references a schema stored in the Glue Schema Registry.</p> <p>When creating a table, you can pass an empty list of columns for the schema, and instead use a schema reference.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the physical storage of table data.' })

export type StorageDescriptor = z.infer<typeof StorageDescriptorSchema>

export const PartitionInputSchema = z
  .object({
    Values: z
      .intersection(
        ValueStringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The values of the partition. Although this parameter is not required by the SDK, you must specify this parameter for a valid input.</p> <p>The values for the keys for the new partition must be passed as an array of String objects that must be ordered in the same order as the partition keys appearing in the Amazon S3 prefix. Otherwise Glue will add the values to the wrong keys.</p>',
          }),
      )
      .exactOptional(),
    LastAccessTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time at which the partition was accessed.' }),
      )
      .exactOptional(),
    StorageDescriptor: z
      .intersection(
        StorageDescriptorSchema,
        z
          .any()
          .meta({
            description:
              'Provides information about the physical location where the partition is stored.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z.any().meta({ description: 'These key-value pairs define partition parameters.' }),
      )
      .exactOptional(),
    LastAnalyzedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The last time at which column statistics were computed for this partition.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure used to create and update a partition.' })

export type PartitionInput = z.infer<typeof PartitionInputSchema>

export const PartitionInputListSchema = z.array(PartitionInputSchema).min(0).max(100)

export type PartitionInputList = z.infer<typeof PartitionInputListSchema>

export const BatchCreatePartitionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the catalog in which the partition is to be created. Currently, this should be the Amazon Web Services account ID.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the metadata database in which the partition is to be created.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the metadata table in which the partition is to be created.',
      }),
  ),
  PartitionInputList: z.intersection(
    PartitionInputListSchema,
    z
      .any()
      .meta({
        description:
          'A list of <code>PartitionInput</code> structures that define the partitions to be created.',
      }),
  ),
})

export type BatchCreatePartitionRequest = z.infer<typeof BatchCreatePartitionRequestSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const AlreadyExistsExceptionSchema = z.any()

export type AlreadyExistsException = z.infer<typeof AlreadyExistsExceptionSchema>

export const ResourceNumberLimitExceededExceptionSchema = z.any()

export type ResourceNumberLimitExceededException = z.infer<
  typeof ResourceNumberLimitExceededExceptionSchema
>

export const InternalServiceExceptionSchema = z.any()

export type InternalServiceException = z.infer<typeof InternalServiceExceptionSchema>

export const EntityNotFoundExceptionSchema = z.any()

export type EntityNotFoundException = z.infer<typeof EntityNotFoundExceptionSchema>

export const OperationTimeoutExceptionSchema = z.any()

export type OperationTimeoutException = z.infer<typeof OperationTimeoutExceptionSchema>

export const GlueEncryptionExceptionSchema = z.any()

export type GlueEncryptionException = z.infer<typeof GlueEncryptionExceptionSchema>

export const ErrorByNameSchema = z.record(z.string(), ErrorDetailSchema)

export type ErrorByName = z.infer<typeof ErrorByNameSchema>

export const BatchDeleteConnectionResponseSchema = z.object({
  Succeeded: z
    .intersection(
      NameStringListSchema,
      z
        .any()
        .meta({
          description:
            'A list of names of the connection definitions that were successfully deleted.',
        }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      ErrorByNameSchema,
      z
        .any()
        .meta({
          description:
            'A map of the names of connections that were not successfully deleted to error details.',
        }),
    )
    .exactOptional(),
})

export type BatchDeleteConnectionResponse = z.infer<typeof BatchDeleteConnectionResponseSchema>

export const DeleteConnectionNameListSchema = z.array(NameStringSchema).min(0).max(25)

export type DeleteConnectionNameList = z.infer<typeof DeleteConnectionNameListSchema>

export const BatchDeleteConnectionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  ConnectionNameList: z.intersection(
    DeleteConnectionNameListSchema,
    z.any().meta({ description: 'A list of names of the connections to delete.' }),
  ),
})

export type BatchDeleteConnectionRequest = z.infer<typeof BatchDeleteConnectionRequestSchema>

export const BatchDeletePartitionResponseSchema = z.object({
  Errors: z
    .intersection(
      PartitionErrorsSchema,
      z
        .any()
        .meta({
          description: 'The errors encountered when trying to delete the requested partitions.',
        }),
    )
    .exactOptional(),
})

export type BatchDeletePartitionResponse = z.infer<typeof BatchDeletePartitionResponseSchema>

export const PartitionValueListSchema = z
  .object({
    Values: z.intersection(
      ValueStringListSchema,
      z.any().meta({ description: 'The list of values.' }),
    ),
  })
  .meta({ description: 'Contains a list of values defining partitions.' })

export type PartitionValueList = z.infer<typeof PartitionValueListSchema>

export const BatchDeletePartitionValueListSchema = z.array(PartitionValueListSchema).min(0).max(25)

export type BatchDeletePartitionValueList = z.infer<typeof BatchDeletePartitionValueListSchema>

export const BatchDeletePartitionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the partition to be deleted resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the catalog database in which the table in question resides.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({ description: 'The name of the table that contains the partitions to be deleted.' }),
  ),
  PartitionsToDelete: z.intersection(
    BatchDeletePartitionValueListSchema,
    z
      .any()
      .meta({
        description:
          'A list of <code>PartitionInput</code> structures that define the partitions to be deleted.',
      }),
  ),
})

export type BatchDeletePartitionRequest = z.infer<typeof BatchDeletePartitionRequestSchema>

export const TableErrorSchema = z
  .object({
    TableName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the table. For Hive compatibility, this must be entirely lowercase.',
          }),
      )
      .exactOptional(),
    ErrorDetail: z
      .intersection(
        ErrorDetailSchema,
        z.any().meta({ description: 'The details about the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An error record for table operations.' })

export type TableError = z.infer<typeof TableErrorSchema>

export const TableErrorsSchema = z.array(TableErrorSchema)

export type TableErrors = z.infer<typeof TableErrorsSchema>

export const BatchDeleteTableResponseSchema = z.object({
  Errors: z
    .intersection(
      TableErrorsSchema,
      z
        .any()
        .meta({
          description: 'A list of errors encountered in attempting to delete the specified tables.',
        }),
    )
    .exactOptional(),
})

export type BatchDeleteTableResponse = z.infer<typeof BatchDeleteTableResponseSchema>

export const BatchDeleteTableNameListSchema = z.array(NameStringSchema).min(0).max(100)

export type BatchDeleteTableNameList = z.infer<typeof BatchDeleteTableNameListSchema>

export const TransactionIdStringSchema = z
  .string()
  .regex(/[\p{L}\p{N}\p{P}]*/u)
  .min(1)
  .max(255)

export type TransactionIdString = z.infer<typeof TransactionIdStringSchema>

export const BatchDeleteTableRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the catalog database in which the tables to delete reside. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  TablesToDelete: z.intersection(
    BatchDeleteTableNameListSchema,
    z.any().meta({ description: 'A list of the table to delete.' }),
  ),
  TransactionId: z
    .intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'The transaction ID at which to delete the table contents.' }),
    )
    .exactOptional(),
})

export type BatchDeleteTableRequest = z.infer<typeof BatchDeleteTableRequestSchema>

export const ResourceNotReadyExceptionSchema = z.any()

export type ResourceNotReadyException = z.infer<typeof ResourceNotReadyExceptionSchema>

export const VersionStringSchema = z.string().min(1).max(255)

export type VersionString = z.infer<typeof VersionStringSchema>

export const TableVersionErrorSchema = z
  .object({
    TableName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the table in question.' }),
      )
      .exactOptional(),
    VersionId: z
      .intersection(
        VersionStringSchema,
        z
          .any()
          .meta({
            description:
              'The ID value of the version in question. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1.',
          }),
      )
      .exactOptional(),
    ErrorDetail: z
      .intersection(
        ErrorDetailSchema,
        z.any().meta({ description: 'The details about the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An error record for table-version operations.' })

export type TableVersionError = z.infer<typeof TableVersionErrorSchema>

export const TableVersionErrorsSchema = z.array(TableVersionErrorSchema)

export type TableVersionErrors = z.infer<typeof TableVersionErrorsSchema>

export const BatchDeleteTableVersionResponseSchema = z.object({
  Errors: z
    .intersection(
      TableVersionErrorsSchema,
      z
        .any()
        .meta({
          description:
            'A list of errors encountered while trying to delete the specified table versions.',
        }),
    )
    .exactOptional(),
})

export type BatchDeleteTableVersionResponse = z.infer<typeof BatchDeleteTableVersionResponseSchema>

export const BatchDeleteTableVersionListSchema = z.array(VersionStringSchema).min(0).max(100)

export type BatchDeleteTableVersionList = z.infer<typeof BatchDeleteTableVersionListSchema>

export const BatchDeleteTableVersionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the table. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  VersionIds: z.intersection(
    BatchDeleteTableVersionListSchema,
    z
      .any()
      .meta({
        description:
          'A list of the IDs of versions to be deleted. A <code>VersionId</code> is a string representation of an integer. Each version is incremented by 1.',
      }),
  ),
})

export type BatchDeleteTableVersionRequest = z.infer<typeof BatchDeleteTableVersionRequestSchema>

export const OrchestrationNameStringSchema = z
  .string()
  .regex(/[\.\-_A-Za-z0-9]+/)
  .min(1)
  .max(128)

export type OrchestrationNameString = z.infer<typeof OrchestrationNameStringSchema>

export const Generic512CharStringSchema = z.string().min(1).max(512)

export type Generic512CharString = z.infer<typeof Generic512CharStringSchema>

export const TimestampValueSchema = z.iso.datetime({ offset: true })

export type TimestampValue = z.infer<typeof TimestampValueSchema>

export const BlueprintParameterSpecSchema = z.string().min(1).max(131072)

export type BlueprintParameterSpec = z.infer<typeof BlueprintParameterSpecSchema>

export const GenericStringSchema = z.string()

export type GenericString = z.infer<typeof GenericStringSchema>

export const BlueprintStatusSchema = z.enum(['CREATING', 'ACTIVE', 'UPDATING', 'FAILED'])

export type BlueprintStatus = z.infer<typeof BlueprintStatusSchema>

export const ErrorStringSchema = z.string()

export type ErrorString = z.infer<typeof ErrorStringSchema>

export const LastActiveDefinitionSchema = z
  .object({
    Description: z
      .intersection(
        Generic512CharStringSchema,
        z.any().meta({ description: 'The description of the blueprint.' }),
      )
      .exactOptional(),
    LastModifiedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The date and time the blueprint was last modified.' }),
      )
      .exactOptional(),
    ParameterSpec: z
      .intersection(
        BlueprintParameterSpecSchema,
        z.any().meta({ description: 'A JSON string specifying the parameters for the blueprint.' }),
      )
      .exactOptional(),
    BlueprintLocation: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a path in Amazon S3 where the blueprint is published by the Glue developer.',
          }),
      )
      .exactOptional(),
    BlueprintServiceLocation: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a path in Amazon S3 where the blueprint is copied when you create or update the blueprint.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'When there are multiple versions of a blueprint and the latest version has some errors, this attribute indicates the last successful blueprint definition that is available with the service.',
  })

export type LastActiveDefinition = z.infer<typeof LastActiveDefinitionSchema>

export const BlueprintSchema = z
  .object({
    Name: z
      .intersection(
        OrchestrationNameStringSchema,
        z.any().meta({ description: 'The name of the blueprint.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        Generic512CharStringSchema,
        z.any().meta({ description: 'The description of the blueprint.' }),
      )
      .exactOptional(),
    CreatedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The date and time the blueprint was registered.' }),
      )
      .exactOptional(),
    LastModifiedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The date and time the blueprint was last modified.' }),
      )
      .exactOptional(),
    ParameterSpec: z
      .intersection(
        BlueprintParameterSpecSchema,
        z
          .any()
          .meta({
            description:
              'A JSON string that indicates the list of parameter specifications for the blueprint.',
          }),
      )
      .exactOptional(),
    BlueprintLocation: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'Specifies the path in Amazon S3 where the blueprint is published.',
          }),
      )
      .exactOptional(),
    BlueprintServiceLocation: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a path in Amazon S3 where the blueprint is copied when you call <code>CreateBlueprint/UpdateBlueprint</code> to register the blueprint in Glue.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        BlueprintStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the blueprint registration.</p> <ul> <li> <p>Creating — The blueprint registration is in progress.</p> </li> <li> <p>Active — The blueprint has been successfully registered.</p> </li> <li> <p>Updating — An update to the blueprint registration is in progress.</p> </li> <li> <p>Failed — The blueprint registration failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(ErrorStringSchema, z.any().meta({ description: 'An error message.' }))
      .exactOptional(),
    LastActiveDefinition: z
      .intersection(
        LastActiveDefinitionSchema,
        z
          .any()
          .meta({
            description:
              'When there are multiple versions of a blueprint and the latest version has some errors, this attribute indicates the last successful blueprint definition that is available with the service.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a blueprint.' })

export type Blueprint = z.infer<typeof BlueprintSchema>

export const BlueprintsSchema = z.array(BlueprintSchema)

export type Blueprints = z.infer<typeof BlueprintsSchema>

export const BlueprintNamesSchema = z.array(OrchestrationNameStringSchema)

export type BlueprintNames = z.infer<typeof BlueprintNamesSchema>

export const BatchGetBlueprintsResponseSchema = z.object({
  Blueprints: z
    .intersection(
      BlueprintsSchema,
      z
        .any()
        .meta({ description: 'Returns a list of blueprint as a <code>Blueprints</code> object.' }),
    )
    .exactOptional(),
  MissingBlueprints: z
    .intersection(
      BlueprintNamesSchema,
      z
        .any()
        .meta({
          description: 'Returns a list of <code>BlueprintNames</code> that were not found.',
        }),
    )
    .exactOptional(),
})

export type BatchGetBlueprintsResponse = z.infer<typeof BatchGetBlueprintsResponseSchema>

export const BatchGetBlueprintNamesSchema = z.array(OrchestrationNameStringSchema).min(1).max(25)

export type BatchGetBlueprintNames = z.infer<typeof BatchGetBlueprintNamesSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const BatchGetBlueprintsRequestSchema = z.object({
  Names: z.intersection(
    BatchGetBlueprintNamesSchema,
    z.any().meta({ description: 'A list of blueprint names.' }),
  ),
  IncludeBlueprint: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description: 'Specifies whether or not to include the blueprint in the response.',
        }),
    )
    .exactOptional(),
  IncludeParameterSpec: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether or not to include the parameters, as a JSON string, for the blueprint in the response.',
        }),
    )
    .exactOptional(),
})

export type BatchGetBlueprintsRequest = z.infer<typeof BatchGetBlueprintsRequestSchema>

export const RoleSchema = z.string()

export type Role = z.infer<typeof RoleSchema>

export const PathSchema = z.string()

export type Path = z.infer<typeof PathSchema>

export const PathListSchema = z.array(PathSchema)

export type PathList = z.infer<typeof PathListSchema>

export const ConnectionNameSchema = z.string()

export type ConnectionName = z.infer<typeof ConnectionNameSchema>

export const NullableIntegerSchema = z.int()

export type NullableInteger = z.infer<typeof NullableIntegerSchema>

export const EventQueueArnSchema = z.string()

export type EventQueueArn = z.infer<typeof EventQueueArnSchema>

export const S3TargetSchema = z
  .object({
    Path: z
      .intersection(PathSchema, z.any().meta({ description: 'The path to the Amazon S3 target.' }))
      .exactOptional(),
    Exclusions: z
      .intersection(
        PathListSchema,
        z
          .any()
          .meta({
            description:
              'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
          }),
      )
      .exactOptional(),
    ConnectionName: z
      .intersection(
        ConnectionNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of a connection which allows a job or crawler to access data in Amazon S3 within an Amazon Virtual Private Cloud environment (Amazon VPC).',
          }),
      )
      .exactOptional(),
    SampleSize: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'Sets the number of files in each leaf folder to be crawled when crawling sample files in a dataset. If not set, all the files are crawled. A valid value is an integer between 1 and 249.',
          }),
      )
      .exactOptional(),
    EventQueueArn: z
      .intersection(
        EventQueueArnSchema,
        z
          .any()
          .meta({
            description:
              'A valid Amazon SQS ARN. For example, <code>arn:aws:sqs:region:account:sqs</code>.',
          }),
      )
      .exactOptional(),
    DlqEventQueueArn: z
      .intersection(
        EventQueueArnSchema,
        z
          .any()
          .meta({
            description:
              'A valid Amazon dead-letter SQS ARN. For example, <code>arn:aws:sqs:region:account:deadLetterQueue</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a data store in Amazon Simple Storage Service (Amazon S3).' })

export type S3Target = z.infer<typeof S3TargetSchema>

export const S3TargetListSchema = z.array(S3TargetSchema)

export type S3TargetList = z.infer<typeof S3TargetListSchema>

export const JdbcMetadataEntrySchema = z.enum(['COMMENTS', 'RAWTYPES'])

export type JdbcMetadataEntry = z.infer<typeof JdbcMetadataEntrySchema>

export const EnableAdditionalMetadataSchema = z.array(JdbcMetadataEntrySchema)

export type EnableAdditionalMetadata = z.infer<typeof EnableAdditionalMetadataSchema>

export const JdbcTargetSchema = z
  .object({
    ConnectionName: z
      .intersection(
        ConnectionNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the connection to use to connect to the JDBC target.',
          }),
      )
      .exactOptional(),
    Path: z
      .intersection(PathSchema, z.any().meta({ description: 'The path of the JDBC target.' }))
      .exactOptional(),
    Exclusions: z
      .intersection(
        PathListSchema,
        z
          .any()
          .meta({
            description:
              'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
          }),
      )
      .exactOptional(),
    EnableAdditionalMetadata: z
      .intersection(
        EnableAdditionalMetadataSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify a value of <code>RAWTYPES</code> or <code>COMMENTS</code> to enable additional metadata in table responses. <code>RAWTYPES</code> provides the native-level datatype. <code>COMMENTS</code> provides comments associated with a column or table in the database.</p> <p>If you do not need additional metadata, keep the field empty.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a JDBC data store to crawl.' })

export type JdbcTarget = z.infer<typeof JdbcTargetSchema>

export const JdbcTargetListSchema = z.array(JdbcTargetSchema)

export type JdbcTargetList = z.infer<typeof JdbcTargetListSchema>

export const MongoDBTargetSchema = z
  .object({
    ConnectionName: z
      .intersection(
        ConnectionNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the connection to use to connect to the Amazon DocumentDB or MongoDB target.',
          }),
      )
      .exactOptional(),
    Path: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              'The path of the Amazon DocumentDB or MongoDB target (database/collection).',
          }),
      )
      .exactOptional(),
    ScanAll: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether to scan all the records, or to sample rows from the table. Scanning all the records can take a long time when the table is not a high throughput table.</p> <p>A value of <code>true</code> means to scan all records, while a value of <code>false</code> means to sample the records. If no value is specified, the value defaults to <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an Amazon DocumentDB or MongoDB data store to crawl.' })

export type MongoDBTarget = z.infer<typeof MongoDBTargetSchema>

export const MongoDBTargetListSchema = z.array(MongoDBTargetSchema)

export type MongoDBTargetList = z.infer<typeof MongoDBTargetListSchema>

export const NullableDoubleSchema = z.number()

export type NullableDouble = z.infer<typeof NullableDoubleSchema>

export const DynamoDBTargetSchema = z
  .object({
    Path: z
      .intersection(
        PathSchema,
        z.any().meta({ description: 'The name of the DynamoDB table to crawl.' }),
      )
      .exactOptional(),
    scanAll: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether to scan all the records, or to sample rows from the table. Scanning all the records can take a long time when the table is not a high throughput table.</p> <p>A value of <code>true</code> means to scan all records, while a value of <code>false</code> means to sample the records. If no value is specified, the value defaults to <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    scanRate: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The percentage of the configured read capacity units to use by the Glue crawler. Read capacity units is a term defined by DynamoDB, and is a numeric value that acts as rate limiter for the number of reads that can be performed on that table per second.</p> <p>The valid values are null or a value between 0.1 to 1.5. A null value is used when user does not provide a value, and defaults to 0.5 of the configured Read Capacity Unit (for provisioned tables), or 0.25 of the max configured Read Capacity Unit (for tables using on-demand mode).</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an Amazon DynamoDB table to crawl.' })

export type DynamoDBTarget = z.infer<typeof DynamoDBTargetSchema>

export const DynamoDBTargetListSchema = z.array(DynamoDBTargetSchema)

export type DynamoDBTargetList = z.infer<typeof DynamoDBTargetListSchema>

export const CatalogTablesListSchema = z.array(NameStringSchema).min(1)

export type CatalogTablesList = z.infer<typeof CatalogTablesListSchema>

export const CatalogTargetSchema = z
  .object({
    DatabaseName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the database to be synchronized.' }),
    ),
    Tables: z.intersection(
      CatalogTablesListSchema,
      z.any().meta({ description: 'A list of the tables to be synchronized.' }),
    ),
    ConnectionName: z
      .intersection(
        ConnectionNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the connection for an Amazon S3-backed Data Catalog table to be a target of the crawl when using a <code>Catalog</code> connection type paired with a <code>NETWORK</code> Connection type.',
          }),
      )
      .exactOptional(),
    EventQueueArn: z
      .intersection(
        EventQueueArnSchema,
        z
          .any()
          .meta({
            description:
              'A valid Amazon SQS ARN. For example, <code>arn:aws:sqs:region:account:sqs</code>.',
          }),
      )
      .exactOptional(),
    DlqEventQueueArn: z
      .intersection(
        EventQueueArnSchema,
        z
          .any()
          .meta({
            description:
              'A valid Amazon dead-letter SQS ARN. For example, <code>arn:aws:sqs:region:account:deadLetterQueue</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an Glue Data Catalog target.' })

export type CatalogTarget = z.infer<typeof CatalogTargetSchema>

export const CatalogTargetListSchema = z.array(CatalogTargetSchema)

export type CatalogTargetList = z.infer<typeof CatalogTargetListSchema>

export const DeltaTargetSchema = z
  .object({
    DeltaTables: z
      .intersection(
        PathListSchema,
        z.any().meta({ description: 'A list of the Amazon S3 paths to the Delta tables.' }),
      )
      .exactOptional(),
    ConnectionName: z
      .intersection(
        ConnectionNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the connection to use to connect to the Delta table target.',
          }),
      )
      .exactOptional(),
    WriteManifest: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether to write the manifest files to the Delta table path.',
          }),
      )
      .exactOptional(),
    CreateNativeDeltaTable: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the crawler will create native tables, to allow integration with query engines that support querying of the Delta transaction log directly.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a Delta data store to crawl one or more Delta tables.' })

export type DeltaTarget = z.infer<typeof DeltaTargetSchema>

export const DeltaTargetListSchema = z.array(DeltaTargetSchema)

export type DeltaTargetList = z.infer<typeof DeltaTargetListSchema>

export const IcebergTargetSchema = z
  .object({
    Paths: z
      .intersection(
        PathListSchema,
        z
          .any()
          .meta({
            description:
              'One or more Amazon S3 paths that contains Iceberg metadata folders as <code>s3://bucket/prefix</code>.',
          }),
      )
      .exactOptional(),
    ConnectionName: z
      .intersection(
        ConnectionNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the connection to use to connect to the Iceberg target.',
          }),
      )
      .exactOptional(),
    Exclusions: z
      .intersection(
        PathListSchema,
        z
          .any()
          .meta({
            description:
              'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
          }),
      )
      .exactOptional(),
    MaximumTraversalDepth: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum depth of Amazon S3 paths that the crawler can traverse to discover the Iceberg metadata folder in your Amazon S3 path. Used to limit the crawler run time.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies an Apache Iceberg data source where Iceberg tables are stored in Amazon S3.',
  })

export type IcebergTarget = z.infer<typeof IcebergTargetSchema>

export const IcebergTargetListSchema = z.array(IcebergTargetSchema)

export type IcebergTargetList = z.infer<typeof IcebergTargetListSchema>

export const HudiTargetSchema = z
  .object({
    Paths: z
      .intersection(
        PathListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of Amazon S3 location strings for Hudi, each indicating the root folder with which the metadata files for a Hudi table resides. The Hudi folder may be located in a child folder of the root folder.</p> <p>The crawler will scan all folders underneath a path for a Hudi folder.</p>',
          }),
      )
      .exactOptional(),
    ConnectionName: z
      .intersection(
        ConnectionNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the connection to use to connect to the Hudi target. If your Hudi files are stored in buckets that require VPC authorization, you can set their connection properties here.',
          }),
      )
      .exactOptional(),
    Exclusions: z
      .intersection(
        PathListSchema,
        z
          .any()
          .meta({
            description:
              'A list of glob patterns used to exclude from the crawl. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html">Catalog Tables with a Crawler</a>.',
          }),
      )
      .exactOptional(),
    MaximumTraversalDepth: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum depth of Amazon S3 paths that the crawler can traverse to discover the Hudi metadata folder in your Amazon S3 path. Used to limit the crawler run time.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an Apache Hudi data source.' })

export type HudiTarget = z.infer<typeof HudiTargetSchema>

export const HudiTargetListSchema = z.array(HudiTargetSchema)

export type HudiTargetList = z.infer<typeof HudiTargetListSchema>

export const CrawlerTargetsSchema = z
  .object({
    S3Targets: z
      .intersection(
        S3TargetListSchema,
        z
          .any()
          .meta({ description: 'Specifies Amazon Simple Storage Service (Amazon S3) targets.' }),
      )
      .exactOptional(),
    JdbcTargets: z
      .intersection(JdbcTargetListSchema, z.any().meta({ description: 'Specifies JDBC targets.' }))
      .exactOptional(),
    MongoDBTargets: z
      .intersection(
        MongoDBTargetListSchema,
        z.any().meta({ description: 'Specifies Amazon DocumentDB or MongoDB targets.' }),
      )
      .exactOptional(),
    DynamoDBTargets: z
      .intersection(
        DynamoDBTargetListSchema,
        z.any().meta({ description: 'Specifies Amazon DynamoDB targets.' }),
      )
      .exactOptional(),
    CatalogTargets: z
      .intersection(
        CatalogTargetListSchema,
        z.any().meta({ description: 'Specifies Glue Data Catalog targets.' }),
      )
      .exactOptional(),
    DeltaTargets: z
      .intersection(
        DeltaTargetListSchema,
        z.any().meta({ description: 'Specifies Delta data store targets.' }),
      )
      .exactOptional(),
    IcebergTargets: z
      .intersection(
        IcebergTargetListSchema,
        z.any().meta({ description: 'Specifies Apache Iceberg data store targets.' }),
      )
      .exactOptional(),
    HudiTargets: z
      .intersection(
        HudiTargetListSchema,
        z.any().meta({ description: 'Specifies Apache Hudi data store targets.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies data stores to crawl.' })

export type CrawlerTargets = z.infer<typeof CrawlerTargetsSchema>

export const DatabaseNameSchema = z.string()

export type DatabaseName = z.infer<typeof DatabaseNameSchema>

export const ClassifierNameListSchema = z.array(NameStringSchema)

export type ClassifierNameList = z.infer<typeof ClassifierNameListSchema>

export const RecrawlBehaviorSchema = z.enum([
  'CRAWL_EVERYTHING',
  'CRAWL_NEW_FOLDERS_ONLY',
  'CRAWL_EVENT_MODE',
])

export type RecrawlBehavior = z.infer<typeof RecrawlBehaviorSchema>

export const RecrawlPolicySchema = z
  .object({
    RecrawlBehavior: z
      .intersection(
        RecrawlBehaviorSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to crawl the entire dataset again or to crawl only folders that were added since the last crawler run.</p> <p>A value of <code>CRAWL_EVERYTHING</code> specifies crawling the entire dataset again.</p> <p>A value of <code>CRAWL_NEW_FOLDERS_ONLY</code> specifies crawling only folders that were added since the last crawler run.</p> <p>A value of <code>CRAWL_EVENT_MODE</code> specifies crawling only the changes identified by Amazon S3 events.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'When crawling an Amazon S3 data source after the first crawl is complete, specifies whether to crawl the entire dataset again or to crawl only folders that were added since the last crawler run. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/incremental-crawls.html">Incremental Crawls in Glue</a> in the developer guide.',
  })

export type RecrawlPolicy = z.infer<typeof RecrawlPolicySchema>

export const UpdateBehaviorSchema = z.enum(['LOG', 'UPDATE_IN_DATABASE'])

export type UpdateBehavior = z.infer<typeof UpdateBehaviorSchema>

export const DeleteBehaviorSchema = z.enum(['LOG', 'DELETE_FROM_DATABASE', 'DEPRECATE_IN_DATABASE'])

export type DeleteBehavior = z.infer<typeof DeleteBehaviorSchema>

export const SchemaChangePolicySchema = z
  .object({
    UpdateBehavior: z
      .intersection(
        UpdateBehaviorSchema,
        z
          .any()
          .meta({ description: 'The update behavior when the crawler finds a changed schema.' }),
      )
      .exactOptional(),
    DeleteBehavior: z
      .intersection(
        DeleteBehaviorSchema,
        z
          .any()
          .meta({ description: 'The deletion behavior when the crawler finds a deleted object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A policy that specifies update and deletion behaviors for the crawler.' })

export type SchemaChangePolicy = z.infer<typeof SchemaChangePolicySchema>

export const CrawlerLineageSettingsSchema = z.enum(['ENABLE', 'DISABLE'])

export type CrawlerLineageSettings = z.infer<typeof CrawlerLineageSettingsSchema>

export const LineageConfigurationSchema = z
  .object({
    CrawlerLineageSettings: z
      .intersection(
        CrawlerLineageSettingsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether data lineage is enabled for the crawler. Valid values are:</p> <ul> <li> <p>ENABLE: enables data lineage for the crawler</p> </li> <li> <p>DISABLE: disables data lineage for the crawler</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies data lineage configuration settings for the crawler.' })

export type LineageConfiguration = z.infer<typeof LineageConfigurationSchema>

export const CrawlerStateSchema = z.enum(['READY', 'RUNNING', 'STOPPING'])

export type CrawlerState = z.infer<typeof CrawlerStateSchema>

export const TablePrefixSchema = z.string().min(0).max(128)

export type TablePrefix = z.infer<typeof TablePrefixSchema>

export const CronExpressionSchema = z.string()

export type CronExpression = z.infer<typeof CronExpressionSchema>

export const ScheduleStateSchema = z.enum(['SCHEDULED', 'NOT_SCHEDULED', 'TRANSITIONING'])

export type ScheduleState = z.infer<typeof ScheduleStateSchema>

export const ScheduleSchema = z
  .object({
    ScheduleExpression: z
      .intersection(
        CronExpressionSchema,
        z
          .any()
          .meta({
            description:
              'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ScheduleStateSchema,
        z.any().meta({ description: 'The state of the schedule.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A scheduling object using a <code>cron</code> statement to schedule an event.',
  })

export type Schedule = z.infer<typeof ScheduleSchema>

export const MillisecondsCountSchema = z.int()

export type MillisecondsCount = z.infer<typeof MillisecondsCountSchema>

export const LastCrawlStatusSchema = z.enum(['SUCCEEDED', 'CANCELLED', 'FAILED'])

export type LastCrawlStatus = z.infer<typeof LastCrawlStatusSchema>

export const LogGroupSchema = z
  .string()
  .regex(/[\.\-_\/#A-Za-z0-9]+/)
  .min(1)
  .max(512)

export type LogGroup = z.infer<typeof LogGroupSchema>

export const LogStreamSchema = z
  .string()
  .regex(/[^:*]*/)
  .min(1)
  .max(512)

export type LogStream = z.infer<typeof LogStreamSchema>

export const MessagePrefixSchema = z.string().min(1).max(255)

export type MessagePrefix = z.infer<typeof MessagePrefixSchema>

export const LastCrawlInfoSchema = z
  .object({
    Status: z
      .intersection(
        LastCrawlStatusSchema,
        z.any().meta({ description: 'Status of the last crawl.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionStringSchema,
        z
          .any()
          .meta({
            description: 'If an error occurred, the error information about the last crawl.',
          }),
      )
      .exactOptional(),
    LogGroup: z
      .intersection(
        LogGroupSchema,
        z.any().meta({ description: 'The log group for the last crawl.' }),
      )
      .exactOptional(),
    LogStream: z
      .intersection(
        LogStreamSchema,
        z.any().meta({ description: 'The log stream for the last crawl.' }),
      )
      .exactOptional(),
    MessagePrefix: z
      .intersection(
        MessagePrefixSchema,
        z.any().meta({ description: 'The prefix for a message about this crawl.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the crawl started.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Status and error information about the most recent crawl.' })

export type LastCrawlInfo = z.infer<typeof LastCrawlInfoSchema>

export const VersionIdSchema = z.int()

export type VersionId = z.infer<typeof VersionIdSchema>

export const CrawlerConfigurationSchema = z.string()

export type CrawlerConfiguration = z.infer<typeof CrawlerConfigurationSchema>

export const CrawlerSecurityConfigurationSchema = z.string().min(0).max(128)

export type CrawlerSecurityConfiguration = z.infer<typeof CrawlerSecurityConfigurationSchema>

export const AccountIdSchema = z.string().min(0).max(12)

export type AccountId = z.infer<typeof AccountIdSchema>

export const LakeFormationConfigurationSchema = z
  .object({
    UseLakeFormationCredentials: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to use Lake Formation credentials for the crawler instead of the IAM role credentials.',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'Required for cross account crawls. For same account crawls as the target data, this can be left as null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies Lake Formation configuration settings for the crawler.' })

export type LakeFormationConfiguration = z.infer<typeof LakeFormationConfigurationSchema>

export const CrawlerSchema = z
  .object({
    Name: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of the crawler.' }))
      .exactOptional(),
    Role: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of an IAM role that's used to access customer resources, such as Amazon Simple Storage Service (Amazon S3) data.",
          }),
      )
      .exactOptional(),
    Targets: z
      .intersection(
        CrawlerTargetsSchema,
        z.any().meta({ description: 'A collection of targets to crawl.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        DatabaseNameSchema,
        z
          .any()
          .meta({
            description: "The name of the database in which the crawler's output is stored.",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A description of the crawler.' }),
      )
      .exactOptional(),
    Classifiers: z
      .intersection(
        ClassifierNameListSchema,
        z
          .any()
          .meta({
            description:
              'A list of UTF-8 strings that specify the custom classifiers that are associated with the crawler.',
          }),
      )
      .exactOptional(),
    RecrawlPolicy: z
      .intersection(
        RecrawlPolicySchema,
        z
          .any()
          .meta({
            description:
              'A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.',
          }),
      )
      .exactOptional(),
    SchemaChangePolicy: z
      .intersection(
        SchemaChangePolicySchema,
        z
          .any()
          .meta({
            description: 'The policy that specifies update and delete behaviors for the crawler.',
          }),
      )
      .exactOptional(),
    LineageConfiguration: z
      .intersection(
        LineageConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A configuration that specifies whether data lineage is enabled for the crawler.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        CrawlerStateSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the crawler is running, or whether a run is pending.',
          }),
      )
      .exactOptional(),
    TablePrefix: z
      .intersection(
        TablePrefixSchema,
        z.any().meta({ description: 'The prefix added to the names of tables that are created.' }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        ScheduleSchema,
        z
          .any()
          .meta({ description: 'For scheduled crawlers, the schedule when the crawler runs.' }),
      )
      .exactOptional(),
    CrawlElapsedTime: z
      .intersection(
        MillisecondsCountSchema,
        z
          .any()
          .meta({
            description:
              'If the crawler is running, contains the total time elapsed since the last crawl began.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the crawler was created.' }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the crawler was last updated.' }),
      )
      .exactOptional(),
    LastCrawl: z
      .intersection(
        LastCrawlInfoSchema,
        z
          .any()
          .meta({
            description:
              'The status of the last crawl, and potentially error information if an error occurred.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(VersionIdSchema, z.any().meta({ description: 'The version of the crawler.' }))
      .exactOptional(),
    Configuration: z
      .intersection(
        CrawlerConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler\'s behavior. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html">Setting crawler configuration options</a>.',
          }),
      )
      .exactOptional(),
    CrawlerSecurityConfiguration: z
      .intersection(
        CrawlerSecurityConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.',
          }),
      )
      .exactOptional(),
    LakeFormationConfiguration: z
      .intersection(
        LakeFormationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the crawler should use Lake Formation credentials for the crawler instead of the IAM role credentials.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a crawler program that examines a data source and uses classifiers to try to determine its schema. If successful, the crawler records metadata concerning the data source in the Glue Data Catalog.',
  })

export type Crawler = z.infer<typeof CrawlerSchema>

export const CrawlerListSchema = z.array(CrawlerSchema)

export type CrawlerList = z.infer<typeof CrawlerListSchema>

export const CrawlerNameListSchema = z.array(NameStringSchema).min(0).max(100)

export type CrawlerNameList = z.infer<typeof CrawlerNameListSchema>

export const BatchGetCrawlersResponseSchema = z.object({
  Crawlers: z
    .intersection(
      CrawlerListSchema,
      z.any().meta({ description: 'A list of crawler definitions.' }),
    )
    .exactOptional(),
  CrawlersNotFound: z
    .intersection(
      CrawlerNameListSchema,
      z.any().meta({ description: 'A list of names of crawlers that were not found.' }),
    )
    .exactOptional(),
})

export type BatchGetCrawlersResponse = z.infer<typeof BatchGetCrawlersResponseSchema>

export const BatchGetCrawlersRequestSchema = z.object({
  CrawlerNames: z.intersection(
    CrawlerNameListSchema,
    z
      .any()
      .meta({
        description:
          'A list of crawler names, which might be the names returned from the <code>ListCrawlers</code> operation.',
      }),
  ),
})

export type BatchGetCrawlersRequest = z.infer<typeof BatchGetCrawlersRequestSchema>

export const ContextWordsSchema = z.array(NameStringSchema).min(1).max(20)

export type ContextWords = z.infer<typeof ContextWordsSchema>

export const CustomEntityTypeSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'A name for the custom pattern that allows it to be retrieved or deleted later. This name must be unique per Amazon Web Services account.',
        }),
    ),
    RegexString: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'A regular expression string that is used for detecting sensitive data in a custom pattern.',
        }),
    ),
    ContextWords: z
      .intersection(
        ContextWordsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of context words. If none of these context words are found within the vicinity of the regular expression the data will not be detected as sensitive data.</p> <p>If no context words are passed only a regular expression is checked.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing a custom pattern for detecting sensitive data across the columns and rows of your structured data.',
  })

export type CustomEntityType = z.infer<typeof CustomEntityTypeSchema>

export const CustomEntityTypesSchema = z.array(CustomEntityTypeSchema)

export type CustomEntityTypes = z.infer<typeof CustomEntityTypesSchema>

export const CustomEntityTypeNamesSchema = z.array(NameStringSchema).min(1).max(50)

export type CustomEntityTypeNames = z.infer<typeof CustomEntityTypeNamesSchema>

export const BatchGetCustomEntityTypesResponseSchema = z.object({
  CustomEntityTypes: z
    .intersection(
      CustomEntityTypesSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>CustomEntityType</code> objects representing the custom patterns that have been created.',
        }),
    )
    .exactOptional(),
  CustomEntityTypesNotFound: z
    .intersection(
      CustomEntityTypeNamesSchema,
      z.any().meta({ description: 'A list of the names of custom patterns that were not found.' }),
    )
    .exactOptional(),
})

export type BatchGetCustomEntityTypesResponse = z.infer<
  typeof BatchGetCustomEntityTypesResponseSchema
>

export const BatchGetCustomEntityTypesRequestSchema = z.object({
  Names: z.intersection(
    CustomEntityTypeNamesSchema,
    z
      .any()
      .meta({ description: 'A list of names of the custom patterns that you want to retrieve.' }),
  ),
})

export type BatchGetCustomEntityTypesRequest = z.infer<
  typeof BatchGetCustomEntityTypesRequestSchema
>

export const HashStringSchema = z.string().min(1).max(255)

export type HashString = z.infer<typeof HashStringSchema>

export const GenericBoundedDoubleSchema = z.number().min(0).max(1)

export type GenericBoundedDouble = z.infer<typeof GenericBoundedDoubleSchema>

export const GlueTableAdditionalOptionsSchema = z.record(z.string(), DescriptionStringSchema)

export type GlueTableAdditionalOptions = z.infer<typeof GlueTableAdditionalOptionsSchema>

export const GlueTableSchema = z
  .object({
    DatabaseName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'A database name in the Glue Data Catalog.' }),
    ),
    TableName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'A table name in the Glue Data Catalog.' }),
    ),
    CatalogId: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'A unique identifier for the Glue Data Catalog.' }),
      )
      .exactOptional(),
    ConnectionName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the connection to the Glue Data Catalog.' }),
      )
      .exactOptional(),
    AdditionalOptions: z
      .intersection(
        GlueTableAdditionalOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Additional options for the table. Currently there are two keys supported:</p> <ul> <li> <p> <code>pushDownPredicate</code>: to filter on partitions without having to list and read all the files in your dataset.</p> </li> <li> <p> <code>catalogPartitionPredicate</code>: to use server-side partition pruning using partition indexes in the Glue Data Catalog.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The database and table in the Glue Data Catalog that is used for input or output data.',
  })

export type GlueTable = z.infer<typeof GlueTableSchema>

export const DataSourceSchema = z
  .object({
    GlueTable: z.intersection(GlueTableSchema, z.any().meta({ description: 'An Glue table.' })),
  })
  .meta({ description: 'A data source (an Glue table) for which you want data quality results.' })

export type DataSource = z.infer<typeof DataSourceSchema>

export const DataQualityRuleResultStatusSchema = z.enum(['PASS', 'FAIL', 'ERROR'])

export type DataQualityRuleResultStatus = z.infer<typeof DataQualityRuleResultStatusSchema>

export const EvaluatedMetricsMapSchema = z.record(z.string(), NullableDoubleSchema)

export type EvaluatedMetricsMap = z.infer<typeof EvaluatedMetricsMapSchema>

export const DataQualityRuleResultSchema = z
  .object({
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the data quality rule.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A description of the data quality rule.' }),
      )
      .exactOptional(),
    EvaluationMessage: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'An evaluation message.' }),
      )
      .exactOptional(),
    Result: z
      .intersection(
        DataQualityRuleResultStatusSchema,
        z.any().meta({ description: 'A pass or fail status for the rule.' }),
      )
      .exactOptional(),
    EvaluatedMetrics: z
      .intersection(
        EvaluatedMetricsMapSchema,
        z
          .any()
          .meta({ description: 'A map of metrics associated with the evaluation of the rule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the result of the evaluation of a data quality rule.' })

export type DataQualityRuleResult = z.infer<typeof DataQualityRuleResultSchema>

export const DataQualityRuleResultsSchema = z.array(DataQualityRuleResultSchema).min(1).max(2000)

export type DataQualityRuleResults = z.infer<typeof DataQualityRuleResultsSchema>

export const DataQualityResultSchema = z
  .object({
    ResultId: z
      .intersection(
        HashStringSchema,
        z.any().meta({ description: 'A unique result ID for the data quality result.' }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        GenericBoundedDoubleSchema,
        z
          .any()
          .meta({
            description:
              'An aggregate data quality score. Represents the ratio of rules that passed to the total number of rules.',
          }),
      )
      .exactOptional(),
    DataSource: z
      .intersection(
        DataSourceSchema,
        z.any().meta({ description: 'The table associated with the data quality result, if any.' }),
      )
      .exactOptional(),
    RulesetName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description: 'The name of the ruleset associated with the data quality result.',
          }),
      )
      .exactOptional(),
    EvaluationContext: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'In the context of a job in Glue Studio, each node in the canvas is typically assigned some sort of name and data quality nodes will have names. In the case of multiple nodes, the <code>evaluationContext</code> can differentiate the nodes.',
          }),
      )
      .exactOptional(),
    StartedOn: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time when this data quality run started.' }),
      )
      .exactOptional(),
    CompletedOn: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time when this data quality run completed.' }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({ description: 'The job name associated with the data quality result, if any.' }),
      )
      .exactOptional(),
    JobRunId: z
      .intersection(
        HashStringSchema,
        z
          .any()
          .meta({ description: 'The job run ID associated with the data quality result, if any.' }),
      )
      .exactOptional(),
    RulesetEvaluationRunId: z
      .intersection(
        HashStringSchema,
        z
          .any()
          .meta({
            description:
              'The unique run ID for the ruleset evaluation for this data quality result.',
          }),
      )
      .exactOptional(),
    RuleResults: z
      .intersection(
        DataQualityRuleResultsSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataQualityRuleResult</code> objects representing the results for each rule. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a data quality result.' })

export type DataQualityResult = z.infer<typeof DataQualityResultSchema>

export const DataQualityResultsListSchema = z.array(DataQualityResultSchema)

export type DataQualityResultsList = z.infer<typeof DataQualityResultsListSchema>

export const DataQualityResultIdsSchema = z.array(HashStringSchema).min(1).max(100)

export type DataQualityResultIds = z.infer<typeof DataQualityResultIdsSchema>

export const BatchGetDataQualityResultResponseSchema = z.object({
  Results: z.intersection(
    DataQualityResultsListSchema,
    z
      .any()
      .meta({
        description:
          'A list of <code>DataQualityResult</code> objects representing the data quality results.',
      }),
  ),
  ResultsNotFound: z
    .intersection(
      DataQualityResultIdsSchema,
      z.any().meta({ description: 'A list of result IDs for which results were not found.' }),
    )
    .exactOptional(),
})

export type BatchGetDataQualityResultResponse = z.infer<
  typeof BatchGetDataQualityResultResponseSchema
>

export const BatchGetDataQualityResultRequestSchema = z.object({
  ResultIds: z.intersection(
    DataQualityResultIdsSchema,
    z.any().meta({ description: 'A list of unique result IDs for the data quality results.' }),
  ),
})

export type BatchGetDataQualityResultRequest = z.infer<
  typeof BatchGetDataQualityResultRequestSchema
>

export const RoleArnSchema = z.string().regex(/arn:aws:iam::\d{12}:role\/.*/)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const StringListSchema = z.array(GenericStringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const IntegerValueSchema = z.int()

export type IntegerValue = z.infer<typeof IntegerValueSchema>

export const WorkerTypeSchema = z.enum([
  'Standard',
  'G.1X',
  'G.2X',
  'G.025X',
  'G.4X',
  'G.8X',
  'Z.2X',
])

export type WorkerType = z.infer<typeof WorkerTypeSchema>

export const GlueVersionStringSchema = z
  .string()
  .regex(/^\w+\.\w+$/)
  .min(1)
  .max(255)

export type GlueVersionString = z.infer<typeof GlueVersionStringSchema>

export const PublicKeysListSchema = z.array(GenericStringSchema).max(5)

export type PublicKeysList = z.infer<typeof PublicKeysListSchema>

export const MapValueSchema = z.record(z.string(), GenericStringSchema)

export type MapValue = z.infer<typeof MapValueSchema>

export const DevEndpointSchema = z
  .object({
    EndpointName: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The name of the <code>DevEndpoint</code>.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role used in this <code>DevEndpoint</code>.',
          }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'A list of security group identifiers used in this <code>DevEndpoint</code>.',
          }),
      )
      .exactOptional(),
    SubnetId: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The subnet ID for this <code>DevEndpoint</code>.' }),
      )
      .exactOptional(),
    YarnEndpointAddress: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The YARN endpoint address used by this <code>DevEndpoint</code>.',
          }),
      )
      .exactOptional(),
    PrivateAddress: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'A private IP address to access the <code>DevEndpoint</code> within a VPC if the <code>DevEndpoint</code> is created within one. The <code>PrivateAddress</code> field is present only when you create the <code>DevEndpoint</code> within your VPC.',
          }),
      )
      .exactOptional(),
    ZeppelinRemoteSparkInterpreterPort: z
      .intersection(
        IntegerValueSchema,
        z
          .any()
          .meta({
            description: 'The Apache Zeppelin port for the remote Apache Spark interpreter.',
          }),
      )
      .exactOptional(),
    PublicAddress: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The public IP address used by this <code>DevEndpoint</code>. The <code>PublicAddress</code> field is present only when you create a non-virtual private cloud (VPC) <code>DevEndpoint</code>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The current status of this <code>DevEndpoint</code>.' }),
      )
      .exactOptional(),
    WorkerType: z
      .intersection(
        WorkerTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of predefined worker that is allocated to the development endpoint. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPU, 16 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPU, 32 GB of memory, 128 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> </ul> <p>Known issue: when a development endpoint is created with the <code>G.2X</code> <code>WorkerType</code> configuration, the Spark drivers for the development endpoint will run on 4 vCPU, 16 GB of memory, and a 64 GB disk. </p>',
          }),
      )
      .exactOptional(),
    GlueVersion: z
      .intersection(
        GlueVersionStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for running your ETL scripts on development endpoints. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Development endpoints that are created without specifying a Glue version default to Glue 0.9.</p> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
          }),
      )
      .exactOptional(),
    NumberOfWorkers: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of workers of a defined <code>workerType</code> that are allocated to the development endpoint.</p> <p>The maximum number of workers you can define are 299 for <code>G.1X</code>, and 149 for <code>G.2X</code>. </p>',
          }),
      )
      .exactOptional(),
    NumberOfNodes: z
      .intersection(
        IntegerValueSchema,
        z
          .any()
          .meta({
            description:
              'The number of Glue Data Processing Units (DPUs) allocated to this <code>DevEndpoint</code>.',
          }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Availability Zone where this <code>DevEndpoint</code> is located.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the virtual private cloud (VPC) used by this <code>DevEndpoint</code>.',
          }),
      )
      .exactOptional(),
    ExtraPythonLibsS3Path: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The paths to one or more Python libraries in an Amazon S3 bucket that should be loaded in your <code>DevEndpoint</code>. Multiple values must be complete paths separated by a comma.</p> <note> <p>You can only use pure Python libraries with a <code>DevEndpoint</code>. Libraries that rely on C extensions, such as the <a href="http://pandas.pydata.org/">pandas</a> Python data analysis library, are not currently supported.</p> </note>',
          }),
      )
      .exactOptional(),
    ExtraJarsS3Path: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The path to one or more Java <code>.jar</code> files in an S3 bucket that should be loaded in your <code>DevEndpoint</code>.</p> <note> <p>You can only use pure Java/Scala libraries with a <code>DevEndpoint</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The reason for a current failure in this <code>DevEndpoint</code>.',
          }),
      )
      .exactOptional(),
    LastUpdateStatus: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The status of the last update.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The point in time at which this DevEndpoint was created.' }),
      )
      .exactOptional(),
    LastModifiedTimestamp: z
      .intersection(
        TimestampValueSchema,
        z
          .any()
          .meta({
            description:
              'The point in time at which this <code>DevEndpoint</code> was last modified.',
          }),
      )
      .exactOptional(),
    PublicKey: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The public key to be used by this <code>DevEndpoint</code> for authentication. This attribute is provided for backward compatibility because the recommended attribute to use is public keys.',
          }),
      )
      .exactOptional(),
    PublicKeys: z
      .intersection(
        PublicKeysListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of public keys to be used by the <code>DevEndpoints</code> for authentication. Using this attribute is preferred over a single public key because the public keys allow you to have a different private key per client.</p> <note> <p>If you previously created an endpoint with a public key, you must remove that key to be able to set a list of public keys. Call the <code>UpdateDevEndpoint</code> API operation with the public key content in the <code>deletePublicKeys</code> attribute, and the list of new keys in the <code>addPublicKeys</code> attribute.</p> </note>',
          }),
      )
      .exactOptional(),
    SecurityConfiguration: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the <code>SecurityConfiguration</code> structure to be used with this <code>DevEndpoint</code>.',
          }),
      )
      .exactOptional(),
    Arguments: z
      .intersection(
        MapValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>A map of arguments used to configure the <code>DevEndpoint</code>.</p> <p>Valid arguments are:</p> <ul> <li> <p> <code>"--enable-glue-datacatalog": ""</code> </p> </li> </ul> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A development endpoint where a developer can remotely debug extract, transform, and load (ETL) scripts.',
  })

export type DevEndpoint = z.infer<typeof DevEndpointSchema>

export const DevEndpointListSchema = z.array(DevEndpointSchema)

export type DevEndpointList = z.infer<typeof DevEndpointListSchema>

export const DevEndpointNamesSchema = z.array(GenericStringSchema).min(1).max(25)

export type DevEndpointNames = z.infer<typeof DevEndpointNamesSchema>

export const BatchGetDevEndpointsResponseSchema = z.object({
  DevEndpoints: z
    .intersection(
      DevEndpointListSchema,
      z.any().meta({ description: 'A list of <code>DevEndpoint</code> definitions.' }),
    )
    .exactOptional(),
  DevEndpointsNotFound: z
    .intersection(
      DevEndpointNamesSchema,
      z.any().meta({ description: 'A list of <code>DevEndpoints</code> not found.' }),
    )
    .exactOptional(),
})

export type BatchGetDevEndpointsResponse = z.infer<typeof BatchGetDevEndpointsResponseSchema>

export const BatchGetDevEndpointsRequestSchema = z.object({
  DevEndpointNames: z.intersection(
    DevEndpointNamesSchema,
    z
      .any()
      .meta({
        description:
          'The list of <code>DevEndpoint</code> names, which might be the names returned from the <code>ListDevEndpoint</code> operation.',
      }),
  ),
})

export type BatchGetDevEndpointsRequest = z.infer<typeof BatchGetDevEndpointsRequestSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const UriStringSchema = z.string()

export type UriString = z.infer<typeof UriStringSchema>

export const RoleStringSchema = z.string()

export type RoleString = z.infer<typeof RoleStringSchema>

export const MaxConcurrentRunsSchema = z.int()

export type MaxConcurrentRuns = z.infer<typeof MaxConcurrentRunsSchema>

export const ExecutionPropertySchema = z
  .object({
    MaxConcurrentRuns: z
      .intersection(
        MaxConcurrentRunsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of concurrent runs allowed for the job. The default is 1. An error is returned when this threshold is reached. The maximum value you can specify is controlled by a service limit.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An execution property of a job.' })

export type ExecutionProperty = z.infer<typeof ExecutionPropertySchema>

export const ScriptLocationStringSchema = z.string().max(400000)

export type ScriptLocationString = z.infer<typeof ScriptLocationStringSchema>

export const PythonVersionStringSchema = z.string().regex(/^([2-3]|3[.]9)$/)

export type PythonVersionString = z.infer<typeof PythonVersionStringSchema>

export const RuntimeNameStringSchema = z.string().regex(/.*/).max(64)

export type RuntimeNameString = z.infer<typeof RuntimeNameStringSchema>

export const JobCommandSchema = z
  .object({
    Name: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the job command. For an Apache Spark ETL job, this must be <code>glueetl</code>. For a Python shell job, it must be <code>pythonshell</code>. For an Apache Spark streaming ETL job, this must be <code>gluestreaming</code>. For a Ray job, this must be <code>glueray</code>.',
          }),
      )
      .exactOptional(),
    ScriptLocation: z
      .intersection(
        ScriptLocationStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon Simple Storage Service (Amazon S3) path to a script that runs a job.',
          }),
      )
      .exactOptional(),
    PythonVersion: z
      .intersection(
        PythonVersionStringSchema,
        z
          .any()
          .meta({
            description:
              'The Python version being used to run a Python shell job. Allowed values are 2 or 3.',
          }),
      )
      .exactOptional(),
    Runtime: z
      .intersection(
        RuntimeNameStringSchema,
        z
          .any()
          .meta({
            description:
              'In Ray jobs, Runtime is used to specify the versions of Ray, Python and additional libraries available in your environment. This field is not used in other job types. For supported runtime environment values, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-runtimes.html">Working with Ray jobs</a> in the Glue Developer Guide.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies code that runs when a job is run.' })

export type JobCommand = z.infer<typeof JobCommandSchema>

export const GenericMapSchema = z.record(z.string(), GenericStringSchema)

export type GenericMap = z.infer<typeof GenericMapSchema>

export const OrchestrationStringListSchema = z.array(GenericStringSchema)

export type OrchestrationStringList = z.infer<typeof OrchestrationStringListSchema>

export const ConnectionsListSchema = z
  .object({
    Connections: z
      .intersection(
        OrchestrationStringListSchema,
        z.any().meta({ description: 'A list of connections used by the job.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the connections used by a job.' })

export type ConnectionsList = z.infer<typeof ConnectionsListSchema>

export const MaxRetriesSchema = z.int()

export type MaxRetries = z.infer<typeof MaxRetriesSchema>

export const TimeoutSchema = z.int().min(1)

export type Timeout = z.infer<typeof TimeoutSchema>

export const NotifyDelayAfterSchema = z.int().min(1)

export type NotifyDelayAfter = z.infer<typeof NotifyDelayAfterSchema>

export const NotificationPropertySchema = z
  .object({
    NotifyDelayAfter: z
      .intersection(
        NotifyDelayAfterSchema,
        z
          .any()
          .meta({
            description:
              'After a job run starts, the number of minutes to wait before sending a job run delay notification.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies configuration properties of a notification.' })

export type NotificationProperty = z.infer<typeof NotificationPropertySchema>

export const NodeNameSchema = z.string()

export type NodeName = z.infer<typeof NodeNameSchema>

export const EnclosedInStringPropertySchema = z.string()

export type EnclosedInStringProperty = z.infer<typeof EnclosedInStringPropertySchema>

export const EnclosedInStringPropertyWithQuoteSchema = z.string()

export type EnclosedInStringPropertyWithQuote = z.infer<
  typeof EnclosedInStringPropertyWithQuoteSchema
>

export const GlueStudioColumnNameStringSchema = z.string().min(0).max(1024)

export type GlueStudioColumnNameString = z.infer<typeof GlueStudioColumnNameStringSchema>

export const GlueStudioSchemaColumnSchema = z
  .object({
    Name: z.intersection(
      GlueStudioColumnNameStringSchema,
      z.any().meta({ description: 'The name of the column in the Glue Studio schema.' }),
    ),
    Type: z
      .intersection(
        ColumnTypeStringSchema,
        z.any().meta({ description: 'The hive type for this column in the Glue Studio schema.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a single column in a Glue schema definition.' })

export type GlueStudioSchemaColumn = z.infer<typeof GlueStudioSchemaColumnSchema>

export const GlueStudioSchemaColumnListSchema = z.array(GlueStudioSchemaColumnSchema)

export type GlueStudioSchemaColumnList = z.infer<typeof GlueStudioSchemaColumnListSchema>

export const GlueSchemaSchema = z
  .object({
    Columns: z
      .intersection(
        GlueStudioSchemaColumnListSchema,
        z
          .any()
          .meta({ description: 'Specifies the column definitions that make up a Glue schema.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies a user-defined schema when a schema cannot be determined by Glue.',
  })

export type GlueSchema = z.infer<typeof GlueSchemaSchema>

export const GlueSchemasSchema = z.array(GlueSchemaSchema)

export type GlueSchemas = z.infer<typeof GlueSchemasSchema>

export const AthenaConnectorSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data source.' }),
    ),
    ConnectionName: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({ description: 'The name of the connection that is associated with the connector.' }),
    ),
    ConnectorName: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'The name of a connector that assists with accessing the data store in Glue Studio.',
        }),
    ),
    ConnectionType: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'The type of connection, such as marketplace.athena or custom.athena, designating a connection to an Amazon Athena data store.',
        }),
    ),
    ConnectionTable: z
      .intersection(
        EnclosedInStringPropertyWithQuoteSchema,
        z.any().meta({ description: 'The name of the table in the data source.' }),
      )
      .exactOptional(),
    SchemaName: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'The name of the Cloudwatch log group to read from. For example, <code>/aws-glue/jobs/output</code>.',
        }),
    ),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the custom Athena source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a connector to an Amazon Athena data source.' })

export type AthenaConnectorSource = z.infer<typeof AthenaConnectorSourceSchema>

export const BoxedNonNegativeLongSchema = z.int().min(0)

export type BoxedNonNegativeLong = z.infer<typeof BoxedNonNegativeLongSchema>

export const EnclosedInStringPropertiesSchema = z.array(EnclosedInStringPropertySchema)

export type EnclosedInStringProperties = z.infer<typeof EnclosedInStringPropertiesSchema>

export const GlueRecordTypeSchema = z.enum([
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
])

export type GlueRecordType = z.infer<typeof GlueRecordTypeSchema>

export const JDBCDataTypeMappingSchema = z.record(z.string(), GlueRecordTypeSchema)

export type JDBCDataTypeMapping = z.infer<typeof JDBCDataTypeMappingSchema>

export const JDBCConnectorOptionsSchema = z
  .object({
    FilterPredicate: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              "<p>Extra condition clause to filter data from source. For example:</p> <p> <code>BillingCity='Mountain View'</code> </p> <p>When using a query instead of a table name, you should validate that the query works with the specified <code>filterPredicate</code>.</p>",
          }),
      )
      .exactOptional(),
    PartitionColumn: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              "The name of an integer column that is used for partitioning. This option works only when it's included with <code>lowerBound</code>, <code>upperBound</code>, and <code>numPartitions</code>. This option works the same way as in the Spark SQL JDBC reader.",
          }),
      )
      .exactOptional(),
    LowerBound: z
      .intersection(
        BoxedNonNegativeLongSchema,
        z
          .any()
          .meta({
            description:
              'The minimum value of <code>partitionColumn</code> that is used to decide partition stride.',
          }),
      )
      .exactOptional(),
    UpperBound: z
      .intersection(
        BoxedNonNegativeLongSchema,
        z
          .any()
          .meta({
            description:
              'The maximum value of <code>partitionColumn</code> that is used to decide partition stride.',
          }),
      )
      .exactOptional(),
    NumPartitions: z
      .intersection(
        BoxedNonNegativeLongSchema,
        z
          .any()
          .meta({
            description:
              'The number of partitions. This value, along with <code>lowerBound</code> (inclusive) and <code>upperBound</code> (exclusive), form partition strides for generated <code>WHERE</code> clause expressions that are used to split the <code>partitionColumn</code>.',
          }),
      )
      .exactOptional(),
    JobBookmarkKeys: z
      .intersection(
        EnclosedInStringPropertiesSchema,
        z.any().meta({ description: 'The name of the job bookmark keys on which to sort.' }),
      )
      .exactOptional(),
    JobBookmarkKeysSortOrder: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'Specifies an ascending or descending sort order.' }),
      )
      .exactOptional(),
    DataTypeMapping: z
      .intersection(
        JDBCDataTypeMappingSchema,
        z
          .any()
          .meta({
            description:
              'Custom data type mapping that builds a mapping from a JDBC data type to an Glue data type. For example, the option <code>"dataTypeMapping":{"FLOAT":"STRING"}</code> maps data fields of JDBC type <code>FLOAT</code> into the Java <code>String</code> type by calling the <code>ResultSet.getString()</code> method of the driver, and uses it to build the Glue record. The <code>ResultSet</code> object is implemented by each driver, so the behavior is specific to the driver you use. Refer to the documentation for your JDBC driver to understand how the driver performs the conversions.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Additional connection options for the connector.' })

export type JDBCConnectorOptions = z.infer<typeof JDBCConnectorOptionsSchema>

export const SqlQuerySchema = z.string()

export type SqlQuery = z.infer<typeof SqlQuerySchema>

export const JDBCConnectorSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data source.' }),
    ),
    ConnectionName: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({ description: 'The name of the connection that is associated with the connector.' }),
    ),
    ConnectorName: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'The name of a connector that assists with accessing the data store in Glue Studio.',
        }),
    ),
    ConnectionType: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'The type of connection, such as marketplace.jdbc or custom.jdbc, designating a connection to a JDBC data store.',
        }),
    ),
    AdditionalOptions: z
      .intersection(
        JDBCConnectorOptionsSchema,
        z.any().meta({ description: 'Additional connection options for the connector.' }),
      )
      .exactOptional(),
    ConnectionTable: z
      .intersection(
        EnclosedInStringPropertyWithQuoteSchema,
        z.any().meta({ description: 'The name of the table in the data source.' }),
      )
      .exactOptional(),
    Query: z
      .intersection(
        SqlQuerySchema,
        z
          .any()
          .meta({
            description:
              'The table or SQL query to get the data from. You can specify either <code>ConnectionTable</code> or <code>query</code>, but not both.',
          }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the custom JDBC source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a connector to a JDBC data source.' })

export type JDBCConnectorSource = z.infer<typeof JDBCConnectorSourceSchema>

export const AdditionalOptionsSchema = z.record(z.string(), EnclosedInStringPropertySchema)

export type AdditionalOptions = z.infer<typeof AdditionalOptionsSchema>

export const SparkConnectorSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data source.' }),
    ),
    ConnectionName: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({ description: 'The name of the connection that is associated with the connector.' }),
    ),
    ConnectorName: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'The name of a connector that assists with accessing the data store in Glue Studio.',
        }),
    ),
    ConnectionType: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'The type of connection, such as marketplace.spark or custom.spark, designating a connection to an Apache Spark data store.',
        }),
    ),
    AdditionalOptions: z
      .intersection(
        AdditionalOptionsSchema,
        z.any().meta({ description: 'Additional connection options for the connector.' }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies data schema for the custom spark source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a connector to an Apache Spark data source.' })

export type SparkConnectorSource = z.infer<typeof SparkConnectorSourceSchema>

export const CatalogSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data store.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to read from.' }),
    ),
  })
  .meta({ description: 'Specifies a data store in the Glue Data Catalog.' })

export type CatalogSource = z.infer<typeof CatalogSourceSchema>

export const RedshiftSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the Amazon Redshift data store.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The database table to read from.' }),
    ),
    RedshiftTmpDir: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 path where temporary data can be staged when copying out of the database.',
          }),
      )
      .exactOptional(),
    TmpDirIAMRole: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'The IAM role with permissions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an Amazon Redshift data store.' })

export type RedshiftSource = z.infer<typeof RedshiftSourceSchema>

export const BoxedLongSchema = z.int()

export type BoxedLong = z.infer<typeof BoxedLongSchema>

export const S3SourceAdditionalOptionsSchema = z
  .object({
    BoundedSize: z
      .intersection(
        BoxedLongSchema,
        z
          .any()
          .meta({
            description:
              'Sets the upper limit for the target size of the dataset in bytes that will be processed.',
          }),
      )
      .exactOptional(),
    BoundedFiles: z
      .intersection(
        BoxedLongSchema,
        z
          .any()
          .meta({
            description:
              'Sets the upper limit for the target number of files that will be processed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies additional connection options for the Amazon S3 data store.' })

export type S3SourceAdditionalOptions = z.infer<typeof S3SourceAdditionalOptionsSchema>

export const S3CatalogSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data store.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The database table to read from.' }),
    ),
    PartitionPredicate: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'Partitions satisfying this predicate are deleted. Files within the retention period in these partitions are not deleted. Set to <code>""</code> – empty by default.',
          }),
      )
      .exactOptional(),
    AdditionalOptions: z
      .intersection(
        S3SourceAdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional connection options.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an Amazon S3 data store in the Glue Data Catalog.' })

export type S3CatalogSource = z.infer<typeof S3CatalogSourceSchema>

export const CompressionTypeSchema = z.enum(['gzip', 'bzip2'])

export type CompressionType = z.infer<typeof CompressionTypeSchema>

export const BoxedBooleanSchema = z.boolean()

export type BoxedBoolean = z.infer<typeof BoxedBooleanSchema>

export const BoxedNonNegativeIntSchema = z.int().min(0)

export type BoxedNonNegativeInt = z.infer<typeof BoxedNonNegativeIntSchema>

export const S3DirectSourceAdditionalOptionsSchema = z
  .object({
    BoundedSize: z
      .intersection(
        BoxedLongSchema,
        z
          .any()
          .meta({
            description:
              'Sets the upper limit for the target size of the dataset in bytes that will be processed.',
          }),
      )
      .exactOptional(),
    BoundedFiles: z
      .intersection(
        BoxedLongSchema,
        z
          .any()
          .meta({
            description:
              'Sets the upper limit for the target number of files that will be processed.',
          }),
      )
      .exactOptional(),
    EnableSamplePath: z
      .intersection(
        BoxedBooleanSchema,
        z.any().meta({ description: 'Sets option to enable a sample path.' }),
      )
      .exactOptional(),
    SamplePath: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'If enabled, specifies the sample path.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies additional connection options for the Amazon S3 data store.' })

export type S3DirectSourceAdditionalOptions = z.infer<typeof S3DirectSourceAdditionalOptionsSchema>

export const SeparatorSchema = z.enum(['comma', 'ctrla', 'pipe', 'semicolon', 'tab'])

export type Separator = z.infer<typeof SeparatorSchema>

export const QuoteCharSchema = z.enum(['quote', 'quillemet', 'single_quote', 'disabled'])

export type QuoteChar = z.infer<typeof QuoteCharSchema>

export const BooleanValueSchema = z.boolean()

export type BooleanValue = z.infer<typeof BooleanValueSchema>

export const S3CsvSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data store.' }),
    ),
    Paths: z.intersection(
      EnclosedInStringPropertiesSchema,
      z.any().meta({ description: 'A list of the Amazon S3 paths to read from.' }),
    ),
    CompressionType: z
      .intersection(
        CompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
          }),
      )
      .exactOptional(),
    Exclusions: z
      .intersection(
        EnclosedInStringPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'A string containing a JSON list of Unix-style glob patterns to exclude. For example, "[\\"**.pdf\\"]" excludes all PDF files. ',
          }),
      )
      .exactOptional(),
    GroupSize: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'The target group size in bytes. The default is computed based on the input data size and the size of your cluster. When there are fewer than 50,000 input files, <code>"groupFiles"</code> must be set to <code>"inPartition"</code> for this to take effect.',
          }),
      )
      .exactOptional(),
    GroupFiles: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'Grouping files is turned on by default when the input contains more than 50,000 files. To turn on grouping with fewer than 50,000 files, set this parameter to "inPartition". To disable grouping when there are more than 50,000 files, set this parameter to <code>"none"</code>.',
          }),
      )
      .exactOptional(),
    Recurse: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'If set to true, recursively reads files in all subdirectories under the specified paths.',
          }),
      )
      .exactOptional(),
    MaxBand: z
      .intersection(
        BoxedNonNegativeIntSchema,
        z
          .any()
          .meta({
            description:
              "This option controls the duration in milliseconds after which the s3 listing is likely to be consistent. Files with modification timestamps falling within the last maxBand milliseconds are tracked specially when using JobBookmarks to account for Amazon S3 eventual consistency. Most users don't need to set this option. The default is 900000 milliseconds, or 15 minutes.",
          }),
      )
      .exactOptional(),
    MaxFilesInBand: z
      .intersection(
        BoxedNonNegativeIntSchema,
        z
          .any()
          .meta({
            description:
              'This option specifies the maximum number of files to save from the last maxBand seconds. If this number is exceeded, extra files are skipped and only processed in the next job run.',
          }),
      )
      .exactOptional(),
    AdditionalOptions: z
      .intersection(
        S3DirectSourceAdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional connection options.' }),
      )
      .exactOptional(),
    Separator: z.intersection(
      SeparatorSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the delimiter character. The default is a comma: ",", but any other character can be specified.',
        }),
    ),
    Escaper: z
      .intersection(
        EnclosedInStringPropertyWithQuoteSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a character to use for escaping. This option is used only when reading CSV files. The default value is <code>none</code>. If enabled, the character which immediately follows is used as-is, except for a small set of well-known escapes (<code>\\n</code>, <code>\\r</code>, <code>\\t</code>, and <code>\\0</code>).',
          }),
      )
      .exactOptional(),
    QuoteChar: z.intersection(
      QuoteCharSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the character to use for quoting. The default is a double quote: <code>'\"'</code>. Set this to <code>-1</code> to turn off quoting entirely.",
        }),
    ),
    Multiline: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that specifies whether a single record can span multiple lines. This can occur when a field contains a quoted new-line character. You must set this option to True if any record spans multiple lines. The default value is <code>False</code>, which allows for more aggressive file-splitting during parsing.',
          }),
      )
      .exactOptional(),
    WithHeader: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that specifies whether to treat the first line as a header. The default value is <code>False</code>.',
          }),
      )
      .exactOptional(),
    WriteHeader: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that specifies whether to write the header to output. The default value is <code>True</code>. ',
          }),
      )
      .exactOptional(),
    SkipFirst: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that specifies whether to skip the first data line. The default value is <code>False</code>.',
          }),
      )
      .exactOptional(),
    OptimizePerformance: z
      .intersection(
        BooleanValueSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that specifies whether to use the advanced SIMD CSV reader along with Apache Arrow based columnar memory formats. Only available in Glue version 3.0.',
          }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the S3 CSV source.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies a command-separated value (CSV) data store stored in Amazon S3.',
  })

export type S3CsvSource = z.infer<typeof S3CsvSourceSchema>

export const S3JsonSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data store.' }),
    ),
    Paths: z.intersection(
      EnclosedInStringPropertiesSchema,
      z.any().meta({ description: 'A list of the Amazon S3 paths to read from.' }),
    ),
    CompressionType: z
      .intersection(
        CompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
          }),
      )
      .exactOptional(),
    Exclusions: z
      .intersection(
        EnclosedInStringPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'A string containing a JSON list of Unix-style glob patterns to exclude. For example, "[\\"**.pdf\\"]" excludes all PDF files. ',
          }),
      )
      .exactOptional(),
    GroupSize: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'The target group size in bytes. The default is computed based on the input data size and the size of your cluster. When there are fewer than 50,000 input files, <code>"groupFiles"</code> must be set to <code>"inPartition"</code> for this to take effect.',
          }),
      )
      .exactOptional(),
    GroupFiles: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'Grouping files is turned on by default when the input contains more than 50,000 files. To turn on grouping with fewer than 50,000 files, set this parameter to "inPartition". To disable grouping when there are more than 50,000 files, set this parameter to <code>"none"</code>.',
          }),
      )
      .exactOptional(),
    Recurse: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'If set to true, recursively reads files in all subdirectories under the specified paths.',
          }),
      )
      .exactOptional(),
    MaxBand: z
      .intersection(
        BoxedNonNegativeIntSchema,
        z
          .any()
          .meta({
            description:
              "This option controls the duration in milliseconds after which the s3 listing is likely to be consistent. Files with modification timestamps falling within the last maxBand milliseconds are tracked specially when using JobBookmarks to account for Amazon S3 eventual consistency. Most users don't need to set this option. The default is 900000 milliseconds, or 15 minutes.",
          }),
      )
      .exactOptional(),
    MaxFilesInBand: z
      .intersection(
        BoxedNonNegativeIntSchema,
        z
          .any()
          .meta({
            description:
              'This option specifies the maximum number of files to save from the last maxBand seconds. If this number is exceeded, extra files are skipped and only processed in the next job run.',
          }),
      )
      .exactOptional(),
    AdditionalOptions: z
      .intersection(
        S3DirectSourceAdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional connection options.' }),
      )
      .exactOptional(),
    JsonPath: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'A JsonPath string defining the JSON data.' }),
      )
      .exactOptional(),
    Multiline: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that specifies whether a single record can span multiple lines. This can occur when a field contains a quoted new-line character. You must set this option to True if any record spans multiple lines. The default value is <code>False</code>, which allows for more aggressive file-splitting during parsing.',
          }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the S3 JSON source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a JSON data store stored in Amazon S3.' })

export type S3JsonSource = z.infer<typeof S3JsonSourceSchema>

export const ParquetCompressionTypeSchema = z.enum([
  'snappy',
  'lzo',
  'gzip',
  'uncompressed',
  'none',
])

export type ParquetCompressionType = z.infer<typeof ParquetCompressionTypeSchema>

export const S3ParquetSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data store.' }),
    ),
    Paths: z.intersection(
      EnclosedInStringPropertiesSchema,
      z.any().meta({ description: 'A list of the Amazon S3 paths to read from.' }),
    ),
    CompressionType: z
      .intersection(
        ParquetCompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
          }),
      )
      .exactOptional(),
    Exclusions: z
      .intersection(
        EnclosedInStringPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'A string containing a JSON list of Unix-style glob patterns to exclude. For example, "[\\"**.pdf\\"]" excludes all PDF files. ',
          }),
      )
      .exactOptional(),
    GroupSize: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'The target group size in bytes. The default is computed based on the input data size and the size of your cluster. When there are fewer than 50,000 input files, <code>"groupFiles"</code> must be set to <code>"inPartition"</code> for this to take effect.',
          }),
      )
      .exactOptional(),
    GroupFiles: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'Grouping files is turned on by default when the input contains more than 50,000 files. To turn on grouping with fewer than 50,000 files, set this parameter to "inPartition". To disable grouping when there are more than 50,000 files, set this parameter to <code>"none"</code>.',
          }),
      )
      .exactOptional(),
    Recurse: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'If set to true, recursively reads files in all subdirectories under the specified paths.',
          }),
      )
      .exactOptional(),
    MaxBand: z
      .intersection(
        BoxedNonNegativeIntSchema,
        z
          .any()
          .meta({
            description:
              "This option controls the duration in milliseconds after which the s3 listing is likely to be consistent. Files with modification timestamps falling within the last maxBand milliseconds are tracked specially when using JobBookmarks to account for Amazon S3 eventual consistency. Most users don't need to set this option. The default is 900000 milliseconds, or 15 minutes.",
          }),
      )
      .exactOptional(),
    MaxFilesInBand: z
      .intersection(
        BoxedNonNegativeIntSchema,
        z
          .any()
          .meta({
            description:
              'This option specifies the maximum number of files to save from the last maxBand seconds. If this number is exceeded, extra files are skipped and only processed in the next job run.',
          }),
      )
      .exactOptional(),
    AdditionalOptions: z
      .intersection(
        S3DirectSourceAdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional connection options.' }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the S3 Parquet source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an Apache Parquet data store stored in Amazon S3.' })

export type S3ParquetSource = z.infer<typeof S3ParquetSourceSchema>

export const RelationalCatalogSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data source.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to read from.' }),
    ),
  })
  .meta({ description: 'Specifies a Relational database data source in the Glue Data Catalog.' })

export type RelationalCatalogSource = z.infer<typeof RelationalCatalogSourceSchema>

export const DynamoDBCatalogSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data source.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to read from.' }),
    ),
  })
  .meta({ description: 'Specifies a DynamoDB data source in the Glue Data Catalog.' })

export type DynamoDBCatalogSource = z.infer<typeof DynamoDBCatalogSourceSchema>

export const NodeIdSchema = z.string().regex(/[A-Za-z0-9_-]*/)

export type NodeId = z.infer<typeof NodeIdSchema>

export const OneInputSchema = z.array(NodeIdSchema).length(1)

export type OneInput = z.infer<typeof OneInputSchema>

export const JDBCConnectorTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    ConnectionName: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({ description: 'The name of the connection that is associated with the connector.' }),
    ),
    ConnectionTable: z.intersection(
      EnclosedInStringPropertyWithQuoteSchema,
      z.any().meta({ description: 'The name of the table in the data target.' }),
    ),
    ConnectorName: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of a connector that will be used.' }),
    ),
    ConnectionType: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'The type of connection, such as marketplace.jdbc or custom.jdbc, designating a connection to a JDBC data target.',
        }),
    ),
    AdditionalOptions: z
      .intersection(
        AdditionalOptionsSchema,
        z.any().meta({ description: 'Additional connection options for the connector.' }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the JDBC target.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
  })

export type JDBCConnectorTarget = z.infer<typeof JDBCConnectorTargetSchema>

export const SparkConnectorTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    ConnectionName: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of a connection for an Apache Spark connector.' }),
    ),
    ConnectorName: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of an Apache Spark connector.' }),
    ),
    ConnectionType: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'The type of connection, such as marketplace.spark or custom.spark, designating a connection to an Apache Spark data store.',
        }),
    ),
    AdditionalOptions: z
      .intersection(
        AdditionalOptionsSchema,
        z.any().meta({ description: 'Additional connection options for the connector.' }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the custom spark target.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a target that uses an Apache Spark connector.' })

export type SparkConnectorTarget = z.infer<typeof SparkConnectorTargetSchema>

export const BasicCatalogTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of your data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'The database that contains the table you want to use as the target. This database must already exist in the Data Catalog.',
        }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'The table that defines the schema of your output data. This table must already exist in the Data Catalog.',
        }),
    ),
  })
  .meta({ description: 'Specifies a target that uses a Glue Data Catalog table.' })

export type BasicCatalogTarget = z.infer<typeof BasicCatalogTargetSchema>

export const EnclosedInStringPropertiesMinOneSchema = z.array(EnclosedInStringPropertySchema)

export type EnclosedInStringPropertiesMinOne = z.infer<
  typeof EnclosedInStringPropertiesMinOneSchema
>

export const UpsertRedshiftTargetOptionsSchema = z
  .object({
    TableLocation: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'The physical location of the Redshift table.' }),
      )
      .exactOptional(),
    ConnectionName: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'The name of the connection to use to write to Redshift.' }),
      )
      .exactOptional(),
    UpsertKeys: z
      .intersection(
        EnclosedInStringPropertiesMinOneSchema,
        z
          .any()
          .meta({
            description: 'The keys used to determine whether to perform an update or insert.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The options to configure an upsert operation when writing to a Redshift target .',
  })

export type UpsertRedshiftTargetOptions = z.infer<typeof UpsertRedshiftTargetOptionsSchema>

export const RedshiftTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to write to.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to write to.' }),
    ),
    RedshiftTmpDir: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 path where temporary data can be staged when copying out of the database.',
          }),
      )
      .exactOptional(),
    TmpDirIAMRole: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'The IAM role with permissions.' }),
      )
      .exactOptional(),
    UpsertRedshiftOptions: z
      .intersection(
        UpsertRedshiftTargetOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The set of options to configure an upsert operation when writing to a Redshift target.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a target that uses Amazon Redshift.' })

export type RedshiftTarget = z.infer<typeof RedshiftTargetSchema>

export const GlueStudioPathListSchema = z.array(EnclosedInStringPropertiesSchema)

export type GlueStudioPathList = z.infer<typeof GlueStudioPathListSchema>

export const UpdateCatalogBehaviorSchema = z.enum(['UPDATE_IN_DATABASE', 'LOG'])

export type UpdateCatalogBehavior = z.infer<typeof UpdateCatalogBehaviorSchema>

export const CatalogSchemaChangePolicySchema = z
  .object({
    EnableUpdateCatalog: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether to use the specified update behavior when the crawler finds a changed schema.',
          }),
      )
      .exactOptional(),
    UpdateBehavior: z
      .intersection(
        UpdateCatalogBehaviorSchema,
        z
          .any()
          .meta({ description: 'The update behavior when the crawler finds a changed schema.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A policy that specifies update behavior for the crawler.' })

export type CatalogSchemaChangePolicy = z.infer<typeof CatalogSchemaChangePolicySchema>

export const S3CatalogTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    PartitionKeys: z
      .intersection(
        GlueStudioPathListSchema,
        z.any().meta({ description: 'Specifies native partitioning using a sequence of keys.' }),
      )
      .exactOptional(),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to write to.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to write to.' }),
    ),
    SchemaChangePolicy: z
      .intersection(
        CatalogSchemaChangePolicySchema,
        z.any().meta({ description: 'A policy that specifies update behavior for the crawler.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.',
  })

export type S3CatalogTarget = z.infer<typeof S3CatalogTargetSchema>

export const DirectSchemaChangePolicySchema = z
  .object({
    EnableUpdateCatalog: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether to use the specified update behavior when the crawler finds a changed schema.',
          }),
      )
      .exactOptional(),
    UpdateBehavior: z
      .intersection(
        UpdateCatalogBehaviorSchema,
        z
          .any()
          .meta({ description: 'The update behavior when the crawler finds a changed schema.' }),
      )
      .exactOptional(),
    Table: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'Specifies the table in the database that the schema change policy applies to.',
          }),
      )
      .exactOptional(),
    Database: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description: 'Specifies the database that the schema change policy applies to.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A policy that specifies update behavior for the crawler.' })

export type DirectSchemaChangePolicy = z.infer<typeof DirectSchemaChangePolicySchema>

export const S3GlueParquetTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    PartitionKeys: z
      .intersection(
        GlueStudioPathListSchema,
        z.any().meta({ description: 'Specifies native partitioning using a sequence of keys.' }),
      )
      .exactOptional(),
    Path: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'A single Amazon S3 path to write to.' }),
    ),
    Compression: z
      .intersection(
        ParquetCompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
          }),
      )
      .exactOptional(),
    SchemaChangePolicy: z
      .intersection(
        DirectSchemaChangePolicySchema,
        z.any().meta({ description: 'A policy that specifies update behavior for the crawler.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
  })

export type S3GlueParquetTarget = z.infer<typeof S3GlueParquetTargetSchema>

export const TargetFormatSchema = z.enum(['json', 'csv', 'avro', 'orc', 'parquet', 'hudi', 'delta'])

export type TargetFormat = z.infer<typeof TargetFormatSchema>

export const S3DirectTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    PartitionKeys: z
      .intersection(
        GlueStudioPathListSchema,
        z.any().meta({ description: 'Specifies native partitioning using a sequence of keys.' }),
      )
      .exactOptional(),
    Path: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'A single Amazon S3 path to write to.' }),
    ),
    Compression: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
          }),
      )
      .exactOptional(),
    Format: z.intersection(
      TargetFormatSchema,
      z.any().meta({ description: 'Specifies the data output format for the target.' }),
    ),
    SchemaChangePolicy: z
      .intersection(
        DirectSchemaChangePolicySchema,
        z.any().meta({ description: 'A policy that specifies update behavior for the crawler.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a data target that writes to Amazon S3.' })

export type S3DirectTarget = z.infer<typeof S3DirectTargetSchema>

type MappingsType = z.infer<typeof MappingSchema>[]

export const MappingsSchema: z.ZodType<MappingsType> = z.array(z.lazy(() => MappingSchema))

export type Mappings = z.infer<typeof MappingsSchema>

type MappingType = {
  ToKey?: z.infer<typeof EnclosedInStringPropertySchema> & { [key: string]: unknown }
  FromPath?: z.infer<typeof EnclosedInStringPropertiesSchema> & { [key: string]: unknown }
  FromType?: z.infer<typeof EnclosedInStringPropertySchema> & { [key: string]: unknown }
  ToType?: z.infer<typeof EnclosedInStringPropertySchema> & { [key: string]: unknown }
  Dropped?: z.infer<typeof BoxedBooleanSchema> & { [key: string]: unknown }
  Children?: z.infer<typeof MappingsSchema> & { [key: string]: unknown }
}

export const MappingSchema: z.ZodType<MappingType> = z
  .object({
    ToKey: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'After the apply mapping, what the name of the column should be. Can be the same as <code>FromPath</code>.',
          }),
      )
      .exactOptional(),
    FromPath: z
      .intersection(
        EnclosedInStringPropertiesSchema,
        z.any().meta({ description: 'The table or column to be modified.' }),
      )
      .exactOptional(),
    FromType: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'The type of the data to be modified.' }),
      )
      .exactOptional(),
    ToType: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'The data type that the data is to be modified to.' }),
      )
      .exactOptional(),
    Dropped: z
      .intersection(
        BoxedBooleanSchema,
        z.any().meta({ description: 'If true, then the column is removed.' }),
      )
      .exactOptional(),
    Children: z
      .intersection(
        z.lazy(() => MappingsSchema),
        z
          .any()
          .meta({
            description:
              '<p>Only applicable to nested data structures. If you want to change the parent structure, but also one of its children, you can fill out this data strucutre. It is also <code>Mapping</code>, but its <code>FromPath</code> will be the parent\'s <code>FromPath</code> plus the <code>FromPath</code> from this structure.</p> <p>For the children part, suppose you have the structure:</p> <p> <code>{ "FromPath": "OuterStructure", "ToKey": "OuterStructure", "ToType": "Struct", "Dropped": false, "Chidlren": [{ "FromPath": "inner", "ToKey": "inner", "ToType": "Double", "Dropped": false, }] }</code> </p> <p>You can specify a <code>Mapping</code> that looks like:</p> <p> <code>{ "FromPath": "OuterStructure", "ToKey": "OuterStructure", "ToType": "Struct", "Dropped": false, "Chidlren": [{ "FromPath": "inner", "ToKey": "inner", "ToType": "Double", "Dropped": false, }] }</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the mapping of data property keys.' })

export type Mapping = z.infer<typeof MappingSchema>

export const ApplyMappingSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    Mapping: z.intersection(
      MappingsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the mapping of data property keys in the data source to data property keys in the data target.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies a transform that maps data property keys in the data source to data property keys in the data target. You can rename keys, modify the data types for keys, and choose which keys to drop from the dataset.',
  })

export type ApplyMapping = z.infer<typeof ApplyMappingSchema>

export const SelectFieldsSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    Paths: z.intersection(
      GlueStudioPathListSchema,
      z.any().meta({ description: 'A JSON path to a variable in the data structure.' }),
    ),
  })
  .meta({
    description: 'Specifies a transform that chooses the data property keys that you want to keep.',
  })

export type SelectFields = z.infer<typeof SelectFieldsSchema>

export const DropFieldsSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    Paths: z.intersection(
      GlueStudioPathListSchema,
      z.any().meta({ description: 'A JSON path to a variable in the data structure.' }),
    ),
  })
  .meta({
    description: 'Specifies a transform that chooses the data property keys that you want to drop.',
  })

export type DropFields = z.infer<typeof DropFieldsSchema>

export const RenameFieldSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    SourcePath: z.intersection(
      EnclosedInStringPropertiesSchema,
      z
        .any()
        .meta({
          description: 'A JSON path to a variable in the data structure for the source data.',
        }),
    ),
    TargetPath: z.intersection(
      EnclosedInStringPropertiesSchema,
      z
        .any()
        .meta({
          description: 'A JSON path to a variable in the data structure for the target data.',
        }),
    ),
  })
  .meta({ description: 'Specifies a transform that renames a single data property key.' })

export type RenameField = z.infer<typeof RenameFieldSchema>

export const TopkSchema = z.int().min(0).max(100)

export type Topk = z.infer<typeof TopkSchema>

export const ProbSchema = z.number().min(0).max(1)

export type Prob = z.infer<typeof ProbSchema>

export const SpigotSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    Path: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'A path in Amazon S3 where the transform will write a subset of records from the dataset to a JSON file in an Amazon S3 bucket.',
        }),
    ),
    Topk: z
      .intersection(
        TopkSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a number of records to write starting from the beginning of the dataset.',
          }),
      )
      .exactOptional(),
    Prob: z
      .intersection(
        ProbSchema,
        z
          .any()
          .meta({
            description:
              'The probability (a decimal value with a maximum value of 1) of picking any given record. A value of 1 indicates that each row read from the dataset should be included in the sample output.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies a transform that writes samples of the data to an Amazon S3 bucket.',
  })

export type Spigot = z.infer<typeof SpigotSchema>

export const TwoInputsSchema = z.array(NodeIdSchema).length(2)

export type TwoInputs = z.infer<typeof TwoInputsSchema>

export const JoinTypeSchema = z.enum(['equijoin', 'left', 'right', 'outer', 'leftsemi', 'leftanti'])

export type JoinType = z.infer<typeof JoinTypeSchema>

export const JoinColumnSchema = z
  .object({
    From: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The column to be joined.' }),
    ),
    Keys: z.intersection(
      GlueStudioPathListSchema,
      z.any().meta({ description: 'The key of the column to be joined.' }),
    ),
  })
  .meta({ description: 'Specifies a column to be joined.' })

export type JoinColumn = z.infer<typeof JoinColumnSchema>

export const JoinColumnsSchema = z.array(JoinColumnSchema).length(2)

export type JoinColumns = z.infer<typeof JoinColumnsSchema>

export const JoinSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      TwoInputsSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    JoinType: z.intersection(
      JoinTypeSchema,
      z.any().meta({ description: 'Specifies the type of join to be performed on the datasets.' }),
    ),
    Columns: z.intersection(
      JoinColumnsSchema,
      z.any().meta({ description: 'A list of the two columns to be joined.' }),
    ),
  })
  .meta({
    description:
      'Specifies a transform that joins two datasets into one dataset using a comparison phrase on the specified data property keys. You can use inner, outer, left, right, left semi, and left anti joins.',
  })

export type Join = z.infer<typeof JoinSchema>

export const SplitFieldsSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    Paths: z.intersection(
      GlueStudioPathListSchema,
      z.any().meta({ description: 'A JSON path to a variable in the data structure.' }),
    ),
  })
  .meta({
    description:
      'Specifies a transform that splits data property keys into two <code>DynamicFrames</code>. The output is a collection of <code>DynamicFrames</code>: one with selected data property keys, and one with the remaining data property keys.',
  })

export type SplitFields = z.infer<typeof SplitFieldsSchema>

export const NonNegativeIntSchema = z.int().min(0)

export type NonNegativeInt = z.infer<typeof NonNegativeIntSchema>

export const SelectFromCollectionSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    Index: z.intersection(
      NonNegativeIntSchema,
      z.any().meta({ description: 'The index for the DynamicFrame to be selected.' }),
    ),
  })
  .meta({
    description:
      'Specifies a transform that chooses one <code>DynamicFrame</code> from a collection of <code>DynamicFrames</code>. The output is the selected <code>DynamicFrame</code> ',
  })

export type SelectFromCollection = z.infer<typeof SelectFromCollectionSchema>

export const FillMissingValuesSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    ImputedPath: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'A JSON path to a variable in the data structure for the dataset that is imputed.',
        }),
    ),
    FilledPath: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'A JSON path to a variable in the data structure for the dataset that is filled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a transform that locates records in the dataset that have missing values and adds a new field with a value determined by imputation. The input data set is used to train the machine learning model that determines what the missing value should be.',
  })

export type FillMissingValues = z.infer<typeof FillMissingValuesSchema>

export const FilterLogicalOperatorSchema = z.enum(['AND', 'OR'])

export type FilterLogicalOperator = z.infer<typeof FilterLogicalOperatorSchema>

export const FilterOperationSchema = z.enum(['EQ', 'LT', 'GT', 'LTE', 'GTE', 'REGEX', 'ISNULL'])

export type FilterOperation = z.infer<typeof FilterOperationSchema>

export const FilterValueTypeSchema = z.enum(['COLUMNEXTRACTED', 'CONSTANT'])

export type FilterValueType = z.infer<typeof FilterValueTypeSchema>

export const FilterValueSchema = z
  .object({
    Type: z.intersection(
      FilterValueTypeSchema,
      z.any().meta({ description: 'The type of filter value.' }),
    ),
    Value: z.intersection(
      EnclosedInStringPropertiesSchema,
      z.any().meta({ description: 'The value to be associated.' }),
    ),
  })
  .meta({
    description:
      'Represents a single entry in the list of values for a <code>FilterExpression</code>. ',
  })

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterValuesSchema = z.array(FilterValueSchema)

export type FilterValues = z.infer<typeof FilterValuesSchema>

export const FilterExpressionSchema = z
  .object({
    Operation: z.intersection(
      FilterOperationSchema,
      z.any().meta({ description: 'The type of operation to perform in the expression.' }),
    ),
    Negated: z
      .intersection(
        BoxedBooleanSchema,
        z.any().meta({ description: 'Whether the expression is to be negated.' }),
      )
      .exactOptional(),
    Values: z.intersection(
      FilterValuesSchema,
      z.any().meta({ description: 'A list of filter values.' }),
    ),
  })
  .meta({ description: 'Specifies a filter expression.' })

export type FilterExpression = z.infer<typeof FilterExpressionSchema>

export const FilterExpressionsSchema = z.array(FilterExpressionSchema)

export type FilterExpressions = z.infer<typeof FilterExpressionsSchema>

export const FilterSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    LogicalOperator: z.intersection(
      FilterLogicalOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The operator used to filter rows by comparing the key value to a specified value.',
        }),
    ),
    Filters: z.intersection(
      FilterExpressionsSchema,
      z.any().meta({ description: 'Specifies a filter expression.' }),
    ),
  })
  .meta({
    description:
      'Specifies a transform that splits a dataset into two, based on a filter condition.',
  })

export type Filter = z.infer<typeof FilterSchema>

export const ManyInputsSchema = z.array(NodeIdSchema).min(1)

export type ManyInputs = z.infer<typeof ManyInputsSchema>

export const ExtendedStringSchema = z.string().regex(/[\s\S]*/)

export type ExtendedString = z.infer<typeof ExtendedStringSchema>

export const CustomCodeSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      ManyInputsSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    Code: z.intersection(
      ExtendedStringSchema,
      z
        .any()
        .meta({ description: 'The custom code that is used to perform the data transformation.' }),
    ),
    ClassName: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name defined for the custom code node class.' }),
    ),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the custom code transform.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a transform that uses custom code you provide to perform the data transformation. The output is a collection of DynamicFrames.',
  })

export type CustomCode = z.infer<typeof CustomCodeSchema>

export const SqlAliasSchema = z
  .object({
    From: z.intersection(
      NodeIdSchema,
      z.any().meta({ description: 'A table, or a column in a table.' }),
    ),
    Alias: z.intersection(
      EnclosedInStringPropertyWithQuoteSchema,
      z.any().meta({ description: 'A temporary name given to a table, or a column in a table.' }),
    ),
  })
  .meta({
    description: 'Represents a single entry in the list of values for <code>SqlAliases</code>. ',
  })

export type SqlAlias = z.infer<typeof SqlAliasSchema>

export const SqlAliasesSchema = z.array(SqlAliasSchema)

export type SqlAliases = z.infer<typeof SqlAliasesSchema>

export const SparkSQLSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      ManyInputsSchema,
      z
        .any()
        .meta({
          description:
            'The data inputs identified by their node names. You can associate a table name with each input node to use in the SQL query. The name you choose must meet the Spark SQL naming restrictions.',
        }),
    ),
    SqlQuery: z.intersection(
      SqlQuerySchema,
      z
        .any()
        .meta({
          description: 'A SQL query that must use Spark SQL syntax and return a single data set.',
        }),
    ),
    SqlAliases: z.intersection(
      SqlAliasesSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of aliases. An alias allows you to specify what name to use in the SQL for a given input. For example, you have a datasource named "MyDataSource". If you specify <code>From</code> as MyDataSource, and <code>Alias</code> as SqlName, then in your SQL you can do:</p> <p> <code>select * from SqlName</code> </p> <p>and that gets data from MyDataSource.</p>',
        }),
    ),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the SparkSQL transform.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a transform where you enter a SQL query using Spark SQL syntax to transform the data. The output is a single <code>DynamicFrame</code>.',
  })

export type SparkSQL = z.infer<typeof SparkSQLSchema>

export const BoxedPositiveIntSchema = z.int().min(0)

export type BoxedPositiveInt = z.infer<typeof BoxedPositiveIntSchema>

export const StartingPositionSchema = z.enum(['latest', 'trim_horizon', 'earliest', 'timestamp'])

export type StartingPosition = z.infer<typeof StartingPositionSchema>

export const Iso8601DateTimeSchema = z.iso.datetime({ offset: true })

export type Iso8601DateTime = z.infer<typeof Iso8601DateTimeSchema>

export const KinesisStreamingSourceOptionsSchema = z
  .object({
    EndpointUrl: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'The URL of the Kinesis endpoint.' }),
      )
      .exactOptional(),
    StreamName: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'The name of the Kinesis data stream.' }),
      )
      .exactOptional(),
    Classification: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'An optional classification.' }),
      )
      .exactOptional(),
    Delimiter: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'Specifies the delimiter character.' }),
      )
      .exactOptional(),
    StartingPosition: z
      .intersection(
        StartingPositionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The starting position in the Kinesis data stream to read data from. The possible values are <code>"latest"</code>, <code>"trim_horizon"</code>, <code>"earliest"</code>, or a timestamp string in UTC format in the pattern <code>yyyy-mm-ddTHH:MM:SSZ</code> (where <code>Z</code> represents a UTC timezone offset with a +/-. For example: "2023-04-04T08:00:00-04:00"). The default value is <code>"latest"</code>.</p> <p>Note: Using a value that is a timestamp string in UTC format for "startingPosition" is supported only for Glue version 4.0 or later.</p>',
          }),
      )
      .exactOptional(),
    MaxFetchTimeInMs: z
      .intersection(
        BoxedNonNegativeLongSchema,
        z
          .any()
          .meta({
            description:
              'The maximum time spent in the job executor to fetch a record from the Kinesis data stream per shard, specified in milliseconds (ms). The default value is <code>1000</code>.',
          }),
      )
      .exactOptional(),
    MaxFetchRecordsPerShard: z
      .intersection(
        BoxedNonNegativeLongSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of records to fetch per shard in the Kinesis data stream. The default value is <code>100000</code>.',
          }),
      )
      .exactOptional(),
    MaxRecordPerRead: z
      .intersection(
        BoxedNonNegativeLongSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of records to fetch from the Kinesis data stream in each getRecords operation. The default value is <code>10000</code>.',
          }),
      )
      .exactOptional(),
    AddIdleTimeBetweenReads: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Adds a time delay between two consecutive getRecords operations. The default value is <code>"False"</code>. This option is only configurable for Glue version 2.0 and above.',
          }),
      )
      .exactOptional(),
    IdleTimeBetweenReadsInMs: z
      .intersection(
        BoxedNonNegativeLongSchema,
        z
          .any()
          .meta({
            description:
              'The minimum time delay between two consecutive getRecords operations, specified in ms. The default value is <code>1000</code>. This option is only configurable for Glue version 2.0 and above.',
          }),
      )
      .exactOptional(),
    DescribeShardInterval: z
      .intersection(
        BoxedNonNegativeLongSchema,
        z
          .any()
          .meta({
            description:
              'The minimum time interval between two ListShards API calls for your script to consider resharding. The default value is <code>1s</code>.',
          }),
      )
      .exactOptional(),
    NumRetries: z
      .intersection(
        BoxedNonNegativeIntSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of retries for Kinesis Data Streams API requests. The default value is <code>3</code>.',
          }),
      )
      .exactOptional(),
    RetryIntervalMs: z
      .intersection(
        BoxedNonNegativeLongSchema,
        z
          .any()
          .meta({
            description:
              'The cool-off time period (specified in ms) before retrying the Kinesis Data Streams API call. The default value is <code>1000</code>.',
          }),
      )
      .exactOptional(),
    MaxRetryIntervalMs: z
      .intersection(
        BoxedNonNegativeLongSchema,
        z
          .any()
          .meta({
            description:
              'The maximum cool-off time period (specified in ms) between two retries of a Kinesis Data Streams API call. The default value is <code>10000</code>.',
          }),
      )
      .exactOptional(),
    AvoidEmptyBatches: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Avoids creating an empty microbatch job by checking for unread data in the Kinesis data stream before the batch is started. The default value is <code>"False"</code>.',
          }),
      )
      .exactOptional(),
    StreamArn: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Kinesis data stream.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role to assume using AWS Security Token Service (AWS STS). This role must have permissions for describe or read record operations for the Kinesis data stream. You must use this parameter when accessing a data stream in a different account. Used in conjunction with <code>"awsSTSSessionName"</code>.',
          }),
      )
      .exactOptional(),
    RoleSessionName: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'An identifier for the session assuming the role using AWS STS. You must use this parameter when accessing a data stream in a different account. Used in conjunction with <code>"awsSTSRoleARN"</code>.',
          }),
      )
      .exactOptional(),
    AddRecordTimestamp: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              "When this option is set to 'true', the data output will contain an additional column named \"__src_timestamp\" that indicates the time when the corresponding record received by the stream. The default value is 'false'. This option is supported in Glue version 4.0 or later.",
          }),
      )
      .exactOptional(),
    EmitConsumerLagMetrics: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              "When this option is set to 'true', for each batch, it will emit the metrics for the duration between the oldest record received by the stream and the time it arrives in Glue to CloudWatch. The metric's name is \"glue.driver.streaming.maxConsumerLagInMs\". The default value is 'false'. This option is supported in Glue version 4.0 or later.",
          }),
      )
      .exactOptional(),
    StartingTimestamp: z
      .intersection(
        Iso8601DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp of the record in the Kinesis data stream to start reading data from. The possible values are a timestamp string in UTC format of the pattern <code>yyyy-mm-ddTHH:MM:SSZ</code> (where Z represents a UTC timezone offset with a +/-. For example: "2023-04-04T08:00:00+08:00"). ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Additional options for the Amazon Kinesis streaming data source.' })

export type KinesisStreamingSourceOptions = z.infer<typeof KinesisStreamingSourceOptionsSchema>

export const PollingTimeSchema = z.int().min(10)

export type PollingTime = z.infer<typeof PollingTimeSchema>

export const PositiveLongSchema = z.int().min(1)

export type PositiveLong = z.infer<typeof PositiveLongSchema>

export const StreamingDataPreviewOptionsSchema = z
  .object({
    PollingTime: z
      .intersection(
        PollingTimeSchema,
        z.any().meta({ description: 'The polling time in milliseconds.' }),
      )
      .exactOptional(),
    RecordPollingLimit: z
      .intersection(
        PositiveLongSchema,
        z.any().meta({ description: 'The limit to the number of records polled.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies options related to data preview for viewing a sample of your data.',
  })

export type StreamingDataPreviewOptions = z.infer<typeof StreamingDataPreviewOptionsSchema>

export const DirectKinesisSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data source.' }),
    ),
    WindowSize: z
      .intersection(
        BoxedPositiveIntSchema,
        z.any().meta({ description: 'The amount of time to spend processing each micro batch.' }),
      )
      .exactOptional(),
    DetectSchema: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether to automatically determine the schema from the incoming data.',
          }),
      )
      .exactOptional(),
    StreamingOptions: z
      .intersection(
        KinesisStreamingSourceOptionsSchema,
        z.any().meta({ description: 'Additional options for the Kinesis streaming data source.' }),
      )
      .exactOptional(),
    DataPreviewOptions: z
      .intersection(
        StreamingDataPreviewOptionsSchema,
        z.any().meta({ description: 'Additional options for data preview.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a direct Amazon Kinesis data source.' })

export type DirectKinesisSource = z.infer<typeof DirectKinesisSourceSchema>

export const KafkaStreamingSourceOptionsSchema = z
  .object({
    BootstrapServers: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'A list of bootstrap server URLs, for example, as <code>b-1.vpc-test-2.o4q88o.c6.kafka.us-east-1.amazonaws.com:9094</code>. This option must be specified in the API call or defined in the table metadata in the Data Catalog.',
          }),
      )
      .exactOptional(),
    SecurityProtocol: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'The protocol used to communicate with brokers. The possible values are <code>"SSL"</code> or <code>"PLAINTEXT"</code>.',
          }),
      )
      .exactOptional(),
    ConnectionName: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'The name of the connection.' }),
      )
      .exactOptional(),
    TopicName: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'The topic name as specified in Apache Kafka. You must specify at least one of <code>"topicName"</code>, <code>"assign"</code> or <code>"subscribePattern"</code>.',
          }),
      )
      .exactOptional(),
    Assign: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'The specific <code>TopicPartitions</code> to consume. You must specify at least one of <code>"topicName"</code>, <code>"assign"</code> or <code>"subscribePattern"</code>.',
          }),
      )
      .exactOptional(),
    SubscribePattern: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'A Java regex string that identifies the topic list to subscribe to. You must specify at least one of <code>"topicName"</code>, <code>"assign"</code> or <code>"subscribePattern"</code>.',
          }),
      )
      .exactOptional(),
    Classification: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'An optional classification.' }),
      )
      .exactOptional(),
    Delimiter: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'Specifies the delimiter character.' }),
      )
      .exactOptional(),
    StartingOffsets: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'The starting position in the Kafka topic to read data from. The possible values are <code>"earliest"</code> or <code>"latest"</code>. The default value is <code>"latest"</code>.',
          }),
      )
      .exactOptional(),
    EndingOffsets: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'The end point when a batch query is ended. Possible values are either <code>"latest"</code> or a JSON string that specifies an ending offset for each <code>TopicPartition</code>.',
          }),
      )
      .exactOptional(),
    PollTimeoutMs: z
      .intersection(
        BoxedNonNegativeLongSchema,
        z
          .any()
          .meta({
            description:
              'The timeout in milliseconds to poll data from Kafka in Spark job executors. The default value is <code>512</code>.',
          }),
      )
      .exactOptional(),
    NumRetries: z
      .intersection(
        BoxedNonNegativeIntSchema,
        z
          .any()
          .meta({
            description:
              'The number of times to retry before failing to fetch Kafka offsets. The default value is <code>3</code>.',
          }),
      )
      .exactOptional(),
    RetryIntervalMs: z
      .intersection(
        BoxedNonNegativeLongSchema,
        z
          .any()
          .meta({
            description:
              'The time in milliseconds to wait before retrying to fetch Kafka offsets. The default value is <code>10</code>.',
          }),
      )
      .exactOptional(),
    MaxOffsetsPerTrigger: z
      .intersection(
        BoxedNonNegativeLongSchema,
        z
          .any()
          .meta({
            description:
              'The rate limit on the maximum number of offsets that are processed per trigger interval. The specified total number of offsets is proportionally split across <code>topicPartitions</code> of different volumes. The default value is null, which means that the consumer reads all offsets until the known latest offset.',
          }),
      )
      .exactOptional(),
    MinPartitions: z
      .intersection(
        BoxedNonNegativeIntSchema,
        z
          .any()
          .meta({
            description:
              'The desired minimum number of partitions to read from Kafka. The default value is null, which means that the number of spark partitions is equal to the number of Kafka partitions.',
          }),
      )
      .exactOptional(),
    IncludeHeaders: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether to include the Kafka headers. When the option is set to "true", the data output will contain an additional column named "glue_streaming_kafka_headers" with type <code>Array[Struct(key: String, value: String)]</code>. The default value is "false". This option is available in Glue version 3.0 or later only.',
          }),
      )
      .exactOptional(),
    AddRecordTimestamp: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              "When this option is set to 'true', the data output will contain an additional column named \"__src_timestamp\" that indicates the time when the corresponding record received by the topic. The default value is 'false'. This option is supported in Glue version 4.0 or later.",
          }),
      )
      .exactOptional(),
    EmitConsumerLagMetrics: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              "When this option is set to 'true', for each batch, it will emit the metrics for the duration between the oldest record received by the topic and the time it arrives in Glue to CloudWatch. The metric's name is \"glue.driver.streaming.maxConsumerLagInMs\". The default value is 'false'. This option is supported in Glue version 4.0 or later.",
          }),
      )
      .exactOptional(),
    StartingTimestamp: z
      .intersection(
        Iso8601DateTimeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The timestamp of the record in the Kafka topic to start reading data from. The possible values are a timestamp string in UTC format of the pattern <code>yyyy-mm-ddTHH:MM:SSZ</code> (where Z represents a UTC timezone offset with a +/-. For example: "2023-04-04T08:00:00+08:00"). </p> <p>Only one of <code>StartingTimestamp</code> or <code>StartingOffsets</code> must be set.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Additional options for streaming.' })

export type KafkaStreamingSourceOptions = z.infer<typeof KafkaStreamingSourceOptionsSchema>

export const DirectKafkaSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data store.' }),
    ),
    StreamingOptions: z
      .intersection(
        KafkaStreamingSourceOptionsSchema,
        z.any().meta({ description: 'Specifies the streaming options.' }),
      )
      .exactOptional(),
    WindowSize: z
      .intersection(
        BoxedPositiveIntSchema,
        z.any().meta({ description: 'The amount of time to spend processing each micro batch.' }),
      )
      .exactOptional(),
    DetectSchema: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether to automatically determine the schema from the incoming data.',
          }),
      )
      .exactOptional(),
    DataPreviewOptions: z
      .intersection(
        StreamingDataPreviewOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies options related to data preview for viewing a sample of your data.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an Apache Kafka data store.' })

export type DirectKafkaSource = z.infer<typeof DirectKafkaSourceSchema>

export const CatalogKinesisSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data source.' }),
    ),
    WindowSize: z
      .intersection(
        BoxedPositiveIntSchema,
        z.any().meta({ description: 'The amount of time to spend processing each micro batch.' }),
      )
      .exactOptional(),
    DetectSchema: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether to automatically determine the schema from the incoming data.',
          }),
      )
      .exactOptional(),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to read from.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to read from.' }),
    ),
    StreamingOptions: z
      .intersection(
        KinesisStreamingSourceOptionsSchema,
        z.any().meta({ description: 'Additional options for the Kinesis streaming data source.' }),
      )
      .exactOptional(),
    DataPreviewOptions: z
      .intersection(
        StreamingDataPreviewOptionsSchema,
        z.any().meta({ description: 'Additional options for data preview.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a Kinesis data source in the Glue Data Catalog.' })

export type CatalogKinesisSource = z.infer<typeof CatalogKinesisSourceSchema>

export const CatalogKafkaSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data store.' }),
    ),
    WindowSize: z
      .intersection(
        BoxedPositiveIntSchema,
        z.any().meta({ description: 'The amount of time to spend processing each micro batch.' }),
      )
      .exactOptional(),
    DetectSchema: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether to automatically determine the schema from the incoming data.',
          }),
      )
      .exactOptional(),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to read from.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to read from.' }),
    ),
    StreamingOptions: z
      .intersection(
        KafkaStreamingSourceOptionsSchema,
        z.any().meta({ description: 'Specifies the streaming options.' }),
      )
      .exactOptional(),
    DataPreviewOptions: z
      .intersection(
        StreamingDataPreviewOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies options related to data preview for viewing a sample of your data.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an Apache Kafka data store in the Data Catalog.' })

export type CatalogKafkaSource = z.infer<typeof CatalogKafkaSourceSchema>

export const NullCheckBoxListSchema = z
  .object({
    IsEmpty: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({ description: 'Specifies that an empty string is considered as a null value.' }),
      )
      .exactOptional(),
    IsNullString: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies that a value spelling out the word 'null' is considered as a null value.",
          }),
      )
      .exactOptional(),
    IsNegOne: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies that an integer value of -1 is considered as a null value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents whether certain values are recognized as null values for removal.',
  })

export type NullCheckBoxList = z.infer<typeof NullCheckBoxListSchema>

export const GenericLimitedStringSchema = z.string().regex(/[A-Za-z0-9_-]*/)

export type GenericLimitedString = z.infer<typeof GenericLimitedStringSchema>

export const DatatypeSchema = z
  .object({
    Id: z.intersection(
      GenericLimitedStringSchema,
      z.any().meta({ description: 'The datatype of the value.' }),
    ),
    Label: z.intersection(
      GenericLimitedStringSchema,
      z.any().meta({ description: 'A label assigned to the datatype.' }),
    ),
  })
  .meta({ description: 'A structure representing the datatype of the value.' })

export type Datatype = z.infer<typeof DatatypeSchema>

export const NullValueFieldSchema = z
  .object({
    Value: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The value of the null placeholder.' }),
    ),
    Datatype: z.intersection(
      DatatypeSchema,
      z.any().meta({ description: 'The datatype of the value.' }),
    ),
  })
  .meta({
    description:
      'Represents a custom null value such as a zeros or other value being used as a null placeholder unique to the dataset.',
  })

export type NullValueField = z.infer<typeof NullValueFieldSchema>

export const NullValueFieldsSchema = z.array(NullValueFieldSchema).min(0).max(50)

export type NullValueFields = z.infer<typeof NullValueFieldsSchema>

export const DropNullFieldsSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    NullCheckBoxList: z
      .intersection(
        NullCheckBoxListSchema,
        z
          .any()
          .meta({
            description:
              'A structure that represents whether certain values are recognized as null values for removal.',
          }),
      )
      .exactOptional(),
    NullTextList: z
      .intersection(
        NullValueFieldsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A structure that specifies a list of NullValueField structures that represent a custom null value such as zero or other value being used as a null placeholder unique to the dataset.</p> <p>The <code>DropNullFields</code> transform removes custom null values only if both the value of the null placeholder and the datatype match the data.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a transform that removes columns from the dataset if all values in the column are \'null\'. By default, Glue Studio will recognize null objects, but some values such as empty strings, strings that are "null", -1 integers or other placeholders such as zeros, are not automatically recognized as nulls.',
  })

export type DropNullFields = z.infer<typeof DropNullFieldsSchema>

export const MergeSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      TwoInputsSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    Source: z.intersection(
      NodeIdSchema,
      z
        .any()
        .meta({
          description:
            'The source <code>DynamicFrame</code> that will be merged with a staging <code>DynamicFrame</code>.',
        }),
    ),
    PrimaryKeys: z.intersection(
      GlueStudioPathListSchema,
      z
        .any()
        .meta({
          description:
            'The list of primary key fields to match records from the source and staging dynamic frames.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies a transform that merges a <code>DynamicFrame</code> with a staging <code>DynamicFrame</code> based on the specified primary keys to identify records. Duplicate records (records with the same primary keys) are not de-duplicated. ',
  })

export type Merge = z.infer<typeof MergeSchema>

export const UnionTypeSchema = z.enum(['ALL', 'DISTINCT'])

export type UnionType = z.infer<typeof UnionTypeSchema>

export const UnionSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      TwoInputsSchema,
      z.any().meta({ description: 'The node ID inputs to the transform.' }),
    ),
    UnionType: z.intersection(
      UnionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates the type of Union transform. </p> <p>Specify <code>ALL</code> to join all rows from data sources to the resulting DynamicFrame. The resulting union does not remove duplicate rows.</p> <p>Specify <code>DISTINCT</code> to remove duplicate rows in the resulting DynamicFrame.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Specifies a transform that combines the rows from two or more datasets into a single result.',
  })

export type Union = z.infer<typeof UnionSchema>

export const PiiTypeSchema = z.enum(['RowAudit', 'RowMasking', 'ColumnAudit', 'ColumnMasking'])

export type PiiType = z.infer<typeof PiiTypeSchema>

export const BoxedDoubleFractionSchema = z.number().min(0).max(1)

export type BoxedDoubleFraction = z.infer<typeof BoxedDoubleFractionSchema>

export const MaskValueSchema = z
  .string()
  .regex(/[*A-Za-z0-9_-]*/)
  .min(0)
  .max(256)

export type MaskValue = z.infer<typeof MaskValueSchema>

export const PIIDetectionSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The node ID inputs to the transform.' }),
    ),
    PiiType: z.intersection(
      PiiTypeSchema,
      z.any().meta({ description: 'Indicates the type of PIIDetection transform. ' }),
    ),
    EntityTypesToDetect: z.intersection(
      EnclosedInStringPropertiesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates the types of entities the PIIDetection transform will identify as PII data. </p> <p> PII type entities include: PERSON_NAME, DATE, USA_SNN, EMAIL, USA_ITIN, USA_PASSPORT_NUMBER, PHONE_NUMBER, BANK_ACCOUNT, IP_ADDRESS, MAC_ADDRESS, USA_CPT_CODE, USA_HCPCS_CODE, USA_NATIONAL_DRUG_CODE, USA_MEDICARE_BENEFICIARY_IDENTIFIER, USA_HEALTH_INSURANCE_CLAIM_NUMBER,CREDIT_CARD,USA_NATIONAL_PROVIDER_IDENTIFIER,USA_DEA_NUMBER,USA_DRIVING_LICENSE </p>',
        }),
    ),
    OutputColumnName: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'Indicates the output column name that will contain any entity type detected in that row. ',
          }),
      )
      .exactOptional(),
    SampleFraction: z
      .intersection(
        BoxedDoubleFractionSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the fraction of the data to sample when scanning for PII entities. ',
          }),
      )
      .exactOptional(),
    ThresholdFraction: z
      .intersection(
        BoxedDoubleFractionSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the fraction of the data that must be met in order for a column to be identified as PII data. ',
          }),
      )
      .exactOptional(),
    MaskValue: z
      .intersection(
        MaskValueSchema,
        z
          .any()
          .meta({ description: 'Indicates the value that will replace the detected entity. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a transform that identifies, removes or masks PII data.' })

export type PIIDetection = z.infer<typeof PIIDetectionSchema>

export const AggFunctionSchema = z.enum([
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
])

export type AggFunction = z.infer<typeof AggFunctionSchema>

export const AggregateOperationSchema = z
  .object({
    Column: z.intersection(
      EnclosedInStringPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the column on the data set on which the aggregation function will be applied.',
        }),
    ),
    AggFunc: z.intersection(
      AggFunctionSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the aggregation function to apply.</p> <p>Possible aggregation functions include: avg countDistinct, count, first, last, kurtosis, max, min, skewness, stddev_samp, stddev_pop, sum, sumDistinct, var_samp, var_pop</p>',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the set of parameters needed to perform aggregation in the aggregate transform.',
  })

export type AggregateOperation = z.infer<typeof AggregateOperationSchema>

export const AggregateOperationsSchema = z.array(AggregateOperationSchema).min(1).max(30)

export type AggregateOperations = z.infer<typeof AggregateOperationsSchema>

export const AggregateSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the fields and rows to use as inputs for the aggregate transform.',
        }),
    ),
    Groups: z.intersection(
      GlueStudioPathListSchema,
      z.any().meta({ description: 'Specifies the fields to group by.' }),
    ),
    Aggs: z.intersection(
      AggregateOperationsSchema,
      z
        .any()
        .meta({
          description: 'Specifies the aggregate functions to be performed on specified fields. ',
        }),
    ),
  })
  .meta({
    description:
      'Specifies a transform that groups rows by chosen fields and computes the aggregated value by specified function.',
  })

export type Aggregate = z.infer<typeof AggregateSchema>

export const LimitedStringListSchema = z.array(GenericLimitedStringSchema)

export type LimitedStringList = z.infer<typeof LimitedStringListSchema>

export const LimitedPathListSchema = z.array(LimitedStringListSchema)

export type LimitedPathList = z.infer<typeof LimitedPathListSchema>

export const DropDuplicatesSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the transform node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The data inputs identified by their node names.' }),
    ),
    Columns: z
      .intersection(
        LimitedPathListSchema,
        z
          .any()
          .meta({ description: 'The name of the columns to be merged or removed if repeating.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies a transform that removes rows of repeating data from a data set. ',
  })

export type DropDuplicates = z.infer<typeof DropDuplicatesSchema>

export const GovernedCatalogTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    PartitionKeys: z
      .intersection(
        GlueStudioPathListSchema,
        z.any().meta({ description: 'Specifies native partitioning using a sequence of keys.' }),
      )
      .exactOptional(),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to write to.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to write to.' }),
    ),
    SchemaChangePolicy: z
      .intersection(
        CatalogSchemaChangePolicySchema,
        z
          .any()
          .meta({
            description: 'A policy that specifies update behavior for the governed catalog.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.',
  })

export type GovernedCatalogTarget = z.infer<typeof GovernedCatalogTargetSchema>

export const GovernedCatalogSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data store.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The database table to read from.' }),
    ),
    PartitionPredicate: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'Partitions satisfying this predicate are deleted. Files within the retention period in these partitions are not deleted. Set to <code>""</code> – empty by default.',
          }),
      )
      .exactOptional(),
    AdditionalOptions: z
      .intersection(
        S3SourceAdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional connection options.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the data store in the governed Glue Data Catalog.' })

export type GovernedCatalogSource = z.infer<typeof GovernedCatalogSourceSchema>

export const MicrosoftSQLServerCatalogSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data source.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to read from.' }),
    ),
  })
  .meta({ description: 'Specifies a Microsoft SQL server data source in the Glue Data Catalog.' })

export type MicrosoftSQLServerCatalogSource = z.infer<typeof MicrosoftSQLServerCatalogSourceSchema>

export const MySQLCatalogSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data source.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to read from.' }),
    ),
  })
  .meta({ description: 'Specifies a MySQL data source in the Glue Data Catalog.' })

export type MySQLCatalogSource = z.infer<typeof MySQLCatalogSourceSchema>

export const OracleSQLCatalogSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data source.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to read from.' }),
    ),
  })
  .meta({ description: 'Specifies an Oracle data source in the Glue Data Catalog.' })

export type OracleSQLCatalogSource = z.infer<typeof OracleSQLCatalogSourceSchema>

export const PostgreSQLCatalogSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data source.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to read from.' }),
    ),
  })
  .meta({ description: 'Specifies a PostgresSQL data source in the Glue Data Catalog.' })

export type PostgreSQLCatalogSource = z.infer<typeof PostgreSQLCatalogSourceSchema>

export const MicrosoftSQLServerCatalogTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to write to.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to write to.' }),
    ),
  })
  .meta({ description: 'Specifies a target that uses Microsoft SQL.' })

export type MicrosoftSQLServerCatalogTarget = z.infer<typeof MicrosoftSQLServerCatalogTargetSchema>

export const MySQLCatalogTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to write to.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to write to.' }),
    ),
  })
  .meta({ description: 'Specifies a target that uses MySQL.' })

export type MySQLCatalogTarget = z.infer<typeof MySQLCatalogTargetSchema>

export const OracleSQLCatalogTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to write to.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to write to.' }),
    ),
  })
  .meta({ description: 'Specifies a target that uses Oracle SQL.' })

export type OracleSQLCatalogTarget = z.infer<typeof OracleSQLCatalogTargetSchema>

export const PostgreSQLCatalogTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to write to.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to write to.' }),
    ),
  })
  .meta({ description: 'Specifies a target that uses Postgres SQL.' })

export type PostgreSQLCatalogTarget = z.infer<typeof PostgreSQLCatalogTargetSchema>

export const ParamTypeSchema = z.enum(['str', 'int', 'float', 'complex', 'bool', 'list', 'null'])

export type ParamType = z.infer<typeof ParamTypeSchema>

export const TransformConfigParameterSchema = z
  .object({
    Name: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'Specifies the name of the parameter in the config file of the dynamic transform.',
        }),
    ),
    Type: z.intersection(
      ParamTypeSchema,
      z
        .any()
        .meta({
          description: 'Specifies the parameter type in the config file of the dynamic transform.',
        }),
    ),
    ValidationRule: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'Specifies the validation rule in the config file of the dynamic transform.',
          }),
      )
      .exactOptional(),
    ValidationMessage: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'Specifies the validation message in the config file of the dynamic transform.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        EnclosedInStringPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the value of the parameter in the config file of the dynamic transform.',
          }),
      )
      .exactOptional(),
    ListType: z
      .intersection(
        ParamTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the list type of the parameter in the config file of the dynamic transform.',
          }),
      )
      .exactOptional(),
    IsOptional: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the parameter is optional or not in the config file of the dynamic transform.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the parameters in the config file of the dynamic transform.' })

export type TransformConfigParameter = z.infer<typeof TransformConfigParameterSchema>

export const TransformConfigParameterListSchema = z.array(TransformConfigParameterSchema)

export type TransformConfigParameterList = z.infer<typeof TransformConfigParameterListSchema>

export const DynamicTransformSchema = z
  .object({
    Name: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'Specifies the name of the dynamic transform.' }),
    ),
    TransformName: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description:
            'Specifies the name of the dynamic transform as it appears in the Glue Studio visual editor.',
        }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z
        .any()
        .meta({ description: 'Specifies the inputs for the dynamic transform that are required.' }),
    ),
    Parameters: z
      .intersection(
        TransformConfigParameterListSchema,
        z.any().meta({ description: 'Specifies the parameters of the dynamic transform.' }),
      )
      .exactOptional(),
    FunctionName: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'Specifies the name of the function of the dynamic transform.' }),
    ),
    Path: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({
          description: 'Specifies the path of the dynamic transform source and config files.',
        }),
    ),
    Version: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description: 'This field is not used and will be deprecated in future release.',
          }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the dynamic transform.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the set of parameters needed to perform the dynamic transform.' })

export type DynamicTransform = z.infer<typeof DynamicTransformSchema>

export const DQDLStringSchema = z
  .string()
  .regex(/([\u0020-\u007E\r\s\n])*/)
  .min(1)
  .max(65536)

export type DQDLString = z.infer<typeof DQDLStringSchema>

export const DQTransformOutputSchema = z.enum(['PrimaryInput', 'EvaluationResults'])

export type DQTransformOutput = z.infer<typeof DQTransformOutputSchema>

export const DQResultsPublishingOptionsSchema = z
  .object({
    EvaluationContext: z
      .intersection(
        GenericLimitedStringSchema,
        z.any().meta({ description: 'The context of the evaluation.' }),
      )
      .exactOptional(),
    ResultsS3Prefix: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'The Amazon S3 prefix prepended to the results.' }),
      )
      .exactOptional(),
    CloudWatchMetricsEnabled: z
      .intersection(
        BoxedBooleanSchema,
        z.any().meta({ description: 'Enable metrics for your data quality results.' }),
      )
      .exactOptional(),
    ResultsPublishingEnabled: z
      .intersection(
        BoxedBooleanSchema,
        z.any().meta({ description: 'Enable publishing for your data quality results.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Options to configure how your data quality evaluation results are published.',
  })

export type DQResultsPublishingOptions = z.infer<typeof DQResultsPublishingOptionsSchema>

export const DQStopJobOnFailureTimingSchema = z.enum(['Immediate', 'AfterDataLoad'])

export type DQStopJobOnFailureTiming = z.infer<typeof DQStopJobOnFailureTimingSchema>

export const DQStopJobOnFailureOptionsSchema = z
  .object({
    StopJobOnFailureTiming: z
      .intersection(
        DQStopJobOnFailureTimingSchema,
        z
          .any()
          .meta({
            description:
              'When to stop job if your data quality evaluation fails. Options are Immediate or AfterDataLoad.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options to configure how your job will stop if your data quality evaluation fails.',
  })

export type DQStopJobOnFailureOptions = z.infer<typeof DQStopJobOnFailureOptionsSchema>

export const EvaluateDataQualitySchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data quality evaluation.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The inputs of your data quality evaluation.' }),
    ),
    Ruleset: z.intersection(
      DQDLStringSchema,
      z.any().meta({ description: 'The ruleset for your data quality evaluation.' }),
    ),
    Output: z
      .intersection(
        DQTransformOutputSchema,
        z.any().meta({ description: 'The output of your data quality evaluation.' }),
      )
      .exactOptional(),
    PublishingOptions: z
      .intersection(
        DQResultsPublishingOptionsSchema,
        z.any().meta({ description: 'Options to configure how your results are published.' }),
      )
      .exactOptional(),
    StopJobOnFailureOptions: z
      .intersection(
        DQStopJobOnFailureOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Options to configure how your job will stop if your data quality evaluation fails.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies your data quality evaluation criteria.' })

export type EvaluateDataQuality = z.infer<typeof EvaluateDataQualitySchema>

export const S3CatalogHudiSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the Hudi data source.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to read from.' }),
    ),
    AdditionalHudiOptions: z
      .intersection(
        AdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional connection options.' }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the Hudi source.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a Hudi data source that is registered in the Glue Data Catalog. The Hudi data source must be stored in Amazon S3.',
  })

export type S3CatalogHudiSource = z.infer<typeof S3CatalogHudiSourceSchema>

export const CatalogHudiSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the Hudi data source.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to read from.' }),
    ),
    AdditionalHudiOptions: z
      .intersection(
        AdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional connection options.' }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the Hudi source.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies a Hudi data source that is registered in the Glue Data Catalog.',
  })

export type CatalogHudiSource = z.infer<typeof CatalogHudiSourceSchema>

export const S3HudiSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the Hudi source.' }),
    ),
    Paths: z.intersection(
      EnclosedInStringPropertiesSchema,
      z.any().meta({ description: 'A list of the Amazon S3 paths to read from.' }),
    ),
    AdditionalHudiOptions: z
      .intersection(
        AdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional connection options.' }),
      )
      .exactOptional(),
    AdditionalOptions: z
      .intersection(
        S3DirectSourceAdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional options for the connector.' }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the Hudi source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a Hudi data source stored in Amazon S3.' })

export type S3HudiSource = z.infer<typeof S3HudiSourceSchema>

export const S3HudiCatalogTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    PartitionKeys: z
      .intersection(
        GlueStudioPathListSchema,
        z.any().meta({ description: 'Specifies native partitioning using a sequence of keys.' }),
      )
      .exactOptional(),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to write to.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to write to.' }),
    ),
    AdditionalOptions: z.intersection(
      AdditionalOptionsSchema,
      z.any().meta({ description: 'Specifies additional connection options for the connector.' }),
    ),
    SchemaChangePolicy: z
      .intersection(
        CatalogSchemaChangePolicySchema,
        z.any().meta({ description: 'A policy that specifies update behavior for the crawler.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies a target that writes to a Hudi data source in the Glue Data Catalog.',
  })

export type S3HudiCatalogTarget = z.infer<typeof S3HudiCatalogTargetSchema>

export const HudiTargetCompressionTypeSchema = z.enum(['gzip', 'lzo', 'uncompressed', 'snappy'])

export type HudiTargetCompressionType = z.infer<typeof HudiTargetCompressionTypeSchema>

export const S3HudiDirectTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    Path: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The Amazon S3 path of your Hudi data source to write to.' }),
    ),
    Compression: z.intersection(
      HudiTargetCompressionTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
        }),
    ),
    PartitionKeys: z
      .intersection(
        GlueStudioPathListSchema,
        z.any().meta({ description: 'Specifies native partitioning using a sequence of keys.' }),
      )
      .exactOptional(),
    Format: z.intersection(
      TargetFormatSchema,
      z.any().meta({ description: 'Specifies the data output format for the target.' }),
    ),
    AdditionalOptions: z.intersection(
      AdditionalOptionsSchema,
      z.any().meta({ description: 'Specifies additional connection options for the connector.' }),
    ),
    SchemaChangePolicy: z
      .intersection(
        DirectSchemaChangePolicySchema,
        z.any().meta({ description: 'A policy that specifies update behavior for the crawler.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a target that writes to a Hudi data source in Amazon S3.' })

export type S3HudiDirectTarget = z.infer<typeof S3HudiDirectTargetSchema>

export const JDBCConnectionTypeSchema = z.enum([
  'sqlserver',
  'mysql',
  'oracle',
  'postgresql',
  'redshift',
])

export type JDBCConnectionType = z.infer<typeof JDBCConnectionTypeSchema>

export const DirectJDBCSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the JDBC source connection.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The database of the JDBC source connection.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The table of the JDBC source connection.' }),
    ),
    ConnectionName: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The connection name of the JDBC source.' }),
    ),
    ConnectionType: z.intersection(
      JDBCConnectionTypeSchema,
      z.any().meta({ description: 'The connection type of the JDBC source.' }),
    ),
    RedshiftTmpDir: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'The temp directory of the JDBC Redshift source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the direct JDBC source connection.' })

export type DirectJDBCSource = z.infer<typeof DirectJDBCSourceSchema>

export const S3CatalogDeltaSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the Delta Lake data source.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to read from.' }),
    ),
    AdditionalDeltaOptions: z
      .intersection(
        AdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional connection options.' }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the Delta Lake source.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a Delta Lake data source that is registered in the Glue Data Catalog. The data source must be stored in Amazon S3.',
  })

export type S3CatalogDeltaSource = z.infer<typeof S3CatalogDeltaSourceSchema>

export const CatalogDeltaSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the Delta Lake data source.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to read from.' }),
    ),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to read from.' }),
    ),
    AdditionalDeltaOptions: z
      .intersection(
        AdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional connection options.' }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the Delta Lake source.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies a Delta Lake data source that is registered in the Glue Data Catalog.',
  })

export type CatalogDeltaSource = z.infer<typeof CatalogDeltaSourceSchema>

export const S3DeltaSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the Delta Lake source.' }),
    ),
    Paths: z.intersection(
      EnclosedInStringPropertiesSchema,
      z.any().meta({ description: 'A list of the Amazon S3 paths to read from.' }),
    ),
    AdditionalDeltaOptions: z
      .intersection(
        AdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional connection options.' }),
      )
      .exactOptional(),
    AdditionalOptions: z
      .intersection(
        S3DirectSourceAdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional options for the connector.' }),
      )
      .exactOptional(),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies the data schema for the Delta Lake source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a Delta Lake data source stored in Amazon S3.' })

export type S3DeltaSource = z.infer<typeof S3DeltaSourceSchema>

export const S3DeltaCatalogTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    PartitionKeys: z
      .intersection(
        GlueStudioPathListSchema,
        z.any().meta({ description: 'Specifies native partitioning using a sequence of keys.' }),
      )
      .exactOptional(),
    Table: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the table in the database to write to.' }),
    ),
    Database: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The name of the database to write to.' }),
    ),
    AdditionalOptions: z
      .intersection(
        AdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional connection options for the connector.' }),
      )
      .exactOptional(),
    SchemaChangePolicy: z
      .intersection(
        CatalogSchemaChangePolicySchema,
        z.any().meta({ description: 'A policy that specifies update behavior for the crawler.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a target that writes to a Delta Lake data source in the Glue Data Catalog.',
  })

export type S3DeltaCatalogTarget = z.infer<typeof S3DeltaCatalogTargetSchema>

export const DeltaTargetCompressionTypeSchema = z.enum(['uncompressed', 'snappy'])

export type DeltaTargetCompressionType = z.infer<typeof DeltaTargetCompressionTypeSchema>

export const S3DeltaDirectTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data target.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
    ),
    PartitionKeys: z
      .intersection(
        GlueStudioPathListSchema,
        z.any().meta({ description: 'Specifies native partitioning using a sequence of keys.' }),
      )
      .exactOptional(),
    Path: z.intersection(
      EnclosedInStringPropertySchema,
      z
        .any()
        .meta({ description: 'The Amazon S3 path of your Delta Lake data source to write to.' }),
    ),
    Compression: z.intersection(
      DeltaTargetCompressionTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies how the data is compressed. This is generally not necessary if the data has a standard file extension. Possible values are <code>"gzip"</code> and <code>"bzip"</code>).',
        }),
    ),
    Format: z.intersection(
      TargetFormatSchema,
      z.any().meta({ description: 'Specifies the data output format for the target.' }),
    ),
    AdditionalOptions: z
      .intersection(
        AdditionalOptionsSchema,
        z.any().meta({ description: 'Specifies additional connection options for the connector.' }),
      )
      .exactOptional(),
    SchemaChangePolicy: z
      .intersection(
        DirectSchemaChangePolicySchema,
        z.any().meta({ description: 'A policy that specifies update behavior for the crawler.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a target that writes to a Delta Lake data source in Amazon S3.' })

export type S3DeltaDirectTarget = z.infer<typeof S3DeltaDirectTargetSchema>

export const OptionSchema = z
  .object({
    Value: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'Specifies the value of the option.' }),
      )
      .exactOptional(),
    Label: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'Specifies the label of the option.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'Specifies the description of the option.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an option value.' })

export type Option = z.infer<typeof OptionSchema>

export const AmazonRedshiftAdvancedOptionSchema = z
  .object({
    Key: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The key for the additional connection option.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The value for the additional connection option.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an optional value when connecting to the Redshift cluster.' })

export type AmazonRedshiftAdvancedOption = z.infer<typeof AmazonRedshiftAdvancedOptionSchema>

export const AmazonRedshiftAdvancedOptionsSchema = z.array(AmazonRedshiftAdvancedOptionSchema)

export type AmazonRedshiftAdvancedOptions = z.infer<typeof AmazonRedshiftAdvancedOptionsSchema>

export const OptionListSchema = z.array(OptionSchema)

export type OptionList = z.infer<typeof OptionListSchema>

export const AmazonRedshiftNodeDataSchema = z
  .object({
    AccessType: z
      .intersection(
        GenericLimitedStringSchema,
        z
          .any()
          .meta({
            description:
              'The access type for the Redshift connection. Can be a direct connection or catalog connections.',
          }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        GenericLimitedStringSchema,
        z
          .any()
          .meta({
            description:
              'The source type to specify whether a specific table is the source or a custom query.',
          }),
      )
      .exactOptional(),
    Connection: z
      .intersection(
        OptionSchema,
        z.any().meta({ description: 'The Glue connection to the Redshift cluster.' }),
      )
      .exactOptional(),
    Schema: z
      .intersection(
        OptionSchema,
        z
          .any()
          .meta({ description: 'The Redshift schema name when working with a direct connection.' }),
      )
      .exactOptional(),
    Table: z
      .intersection(
        OptionSchema,
        z
          .any()
          .meta({ description: 'The Redshift table name when working with a direct connection.' }),
      )
      .exactOptional(),
    CatalogDatabase: z
      .intersection(
        OptionSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Glue Data Catalog database when working with a data catalog.',
          }),
      )
      .exactOptional(),
    CatalogTable: z
      .intersection(
        OptionSchema,
        z
          .any()
          .meta({
            description: 'The Glue Data Catalog table name when working with a data catalog.',
          }),
      )
      .exactOptional(),
    CatalogRedshiftSchema: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Redshift schema name when working with a data catalog.' }),
      )
      .exactOptional(),
    CatalogRedshiftTable: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The database table to read from.' }),
      )
      .exactOptional(),
    TempDir: z
      .intersection(
        EnclosedInStringPropertySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 path where temporary data can be staged when copying out of the database.',
          }),
      )
      .exactOptional(),
    IamRole: z
      .intersection(
        OptionSchema,
        z
          .any()
          .meta({
            description:
              'Optional. The role name use when connection to S3. The IAM role ill default to the role on the job when left blank.',
          }),
      )
      .exactOptional(),
    AdvancedOptions: z
      .intersection(
        AmazonRedshiftAdvancedOptionsSchema,
        z.any().meta({ description: 'Optional values when connecting to the Redshift cluster.' }),
      )
      .exactOptional(),
    SampleQuery: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The SQL used to fetch the data from a Redshift sources when the SourceType is 'query'.",
          }),
      )
      .exactOptional(),
    PreAction: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The SQL used before a MERGE or APPEND with upsert is run.' }),
      )
      .exactOptional(),
    PostAction: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The SQL used before a MERGE or APPEND with upsert is run.' }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'Specifies how writing to a Redshift cluser will occur.' }),
      )
      .exactOptional(),
    TablePrefix: z
      .intersection(
        GenericLimitedStringSchema,
        z.any().meta({ description: 'Specifies the prefix to a table.' }),
      )
      .exactOptional(),
    Upsert: z
      .intersection(
        BooleanValueSchema,
        z.any().meta({ description: 'The action used on Redshift sinks when doing an APPEND.' }),
      )
      .exactOptional(),
    MergeAction: z
      .intersection(
        GenericLimitedStringSchema,
        z
          .any()
          .meta({
            description:
              'The action used when to detemine how a MERGE in a Redshift sink will be handled.',
          }),
      )
      .exactOptional(),
    MergeWhenMatched: z
      .intersection(
        GenericLimitedStringSchema,
        z
          .any()
          .meta({
            description:
              'The action used when to detemine how a MERGE in a Redshift sink will be handled when an existing record matches a new record.',
          }),
      )
      .exactOptional(),
    MergeWhenNotMatched: z
      .intersection(
        GenericLimitedStringSchema,
        z
          .any()
          .meta({
            description:
              "The action used when to detemine how a MERGE in a Redshift sink will be handled when an existing record doesn't match a new record.",
          }),
      )
      .exactOptional(),
    MergeClause: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'The SQL used in a custom merge to deal with matching records.' }),
      )
      .exactOptional(),
    CrawlerConnection: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the connection that is associated with the catalog table used.',
          }),
      )
      .exactOptional(),
    TableSchema: z
      .intersection(
        OptionListSchema,
        z.any().meta({ description: 'The array of schema output for a given node.' }),
      )
      .exactOptional(),
    StagingTable: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the temporary staging table that is used when doing a MERGE or APPEND with upsert.',
          }),
      )
      .exactOptional(),
    SelectedColumns: z
      .intersection(
        OptionListSchema,
        z
          .any()
          .meta({
            description:
              'The list of column names used to determine a matching record when doing a MERGE or APPEND with upsert.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an Amazon Redshift node.' })

export type AmazonRedshiftNodeData = z.infer<typeof AmazonRedshiftNodeDataSchema>

export const AmazonRedshiftSourceSchema = z
  .object({
    Name: z
      .intersection(
        NodeNameSchema,
        z.any().meta({ description: 'The name of the Amazon Redshift source.' }),
      )
      .exactOptional(),
    Data: z
      .intersection(
        AmazonRedshiftNodeDataSchema,
        z.any().meta({ description: 'Specifies the data of the Amazon Reshift source node.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an Amazon Redshift source.' })

export type AmazonRedshiftSource = z.infer<typeof AmazonRedshiftSourceSchema>

export const AmazonRedshiftTargetSchema = z
  .object({
    Name: z
      .intersection(
        NodeNameSchema,
        z.any().meta({ description: 'The name of the Amazon Redshift target.' }),
      )
      .exactOptional(),
    Data: z
      .intersection(
        AmazonRedshiftNodeDataSchema,
        z.any().meta({ description: 'Specifies the data of the Amazon Redshift target node.' }),
      )
      .exactOptional(),
    Inputs: z
      .intersection(
        OneInputSchema,
        z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an Amazon Redshift target.' })

export type AmazonRedshiftTarget = z.infer<typeof AmazonRedshiftTargetSchema>

export const DQDLAliasesSchema = z.record(z.string(), EnclosedInStringPropertySchema)

export type DQDLAliases = z.infer<typeof DQDLAliasesSchema>

export const DQAdditionalOptionsSchema = z.record(z.string(), GenericStringSchema)

export type DQAdditionalOptions = z.infer<typeof DQAdditionalOptionsSchema>

export const EvaluateDataQualityMultiFrameSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the data quality evaluation.' }),
    ),
    Inputs: z.intersection(
      ManyInputsSchema,
      z
        .any()
        .meta({
          description:
            'The inputs of your data quality evaluation. The first input in this list is the primary data source.',
        }),
    ),
    AdditionalDataSources: z
      .intersection(
        DQDLAliasesSchema,
        z.any().meta({ description: 'The aliases of all data sources except primary.' }),
      )
      .exactOptional(),
    Ruleset: z.intersection(
      DQDLStringSchema,
      z.any().meta({ description: 'The ruleset for your data quality evaluation.' }),
    ),
    PublishingOptions: z
      .intersection(
        DQResultsPublishingOptionsSchema,
        z.any().meta({ description: 'Options to configure how your results are published.' }),
      )
      .exactOptional(),
    AdditionalOptions: z
      .intersection(
        DQAdditionalOptionsSchema,
        z.any().meta({ description: 'Options to configure runtime behavior of the transform.' }),
      )
      .exactOptional(),
    StopJobOnFailureOptions: z
      .intersection(
        DQStopJobOnFailureOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Options to configure how your job will stop if your data quality evaluation fails.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies your data quality evaluation criteria.' })

export type EvaluateDataQualityMultiFrame = z.infer<typeof EvaluateDataQualityMultiFrameSchema>

export const RecipeVersionSchema = z.string().min(1).max(16)

export type RecipeVersion = z.infer<typeof RecipeVersionSchema>

export const RecipeReferenceSchema = z
  .object({
    RecipeArn: z.intersection(
      EnclosedInStringPropertySchema,
      z.any().meta({ description: 'The ARN of the DataBrew recipe.' }),
    ),
    RecipeVersion: z.intersection(
      RecipeVersionSchema,
      z.any().meta({ description: 'The RecipeVersion of the DataBrew recipe.' }),
    ),
  })
  .meta({ description: 'A reference to a Glue DataBrew recipe.' })

export type RecipeReference = z.infer<typeof RecipeReferenceSchema>

export const RecipeSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the Glue Studio node.' }),
    ),
    Inputs: z.intersection(
      OneInputSchema,
      z
        .any()
        .meta({ description: 'The nodes that are inputs to the recipe node, identified by id.' }),
    ),
    RecipeReference: z.intersection(
      RecipeReferenceSchema,
      z.any().meta({ description: 'A reference to the DataBrew recipe used by the node.' }),
    ),
  })
  .meta({ description: 'A Glue Studio node that uses a Glue DataBrew recipe in Glue jobs.' })

export type Recipe = z.infer<typeof RecipeSchema>

export const SnowflakeNodeDataSchema = z
  .object({
    SourceType: z
      .intersection(
        GenericLimitedStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how retrieved data is specified. Valid values: <code>"table"</code>, <code> "query"</code>.',
          }),
      )
      .exactOptional(),
    Connection: z
      .intersection(
        OptionSchema,
        z
          .any()
          .meta({
            description: 'Specifies a Glue Data Catalog Connection to a Snowflake endpoint.',
          }),
      )
      .exactOptional(),
    Schema: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'Specifies a Snowflake database schema for your node to use.' }),
      )
      .exactOptional(),
    Table: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'Specifies a Snowflake table for your node to use.' }),
      )
      .exactOptional(),
    Database: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'Specifies a Snowflake database for your node to use.' }),
      )
      .exactOptional(),
    TempDir: z
      .intersection(
        EnclosedInStringPropertySchema,
        z.any().meta({ description: 'Not currently used.' }),
      )
      .exactOptional(),
    IamRole: z
      .intersection(OptionSchema, z.any().meta({ description: 'Not currently used.' }))
      .exactOptional(),
    AdditionalOptions: z
      .intersection(
        AdditionalOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies additional options passed to the Snowflake connector. If options are specified elsewhere in this node, this will take precedence.',
          }),
      )
      .exactOptional(),
    SampleQuery: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'A SQL string used to retrieve data with the <code>query</code> sourcetype.',
          }),
      )
      .exactOptional(),
    PreAction: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'A SQL string run before the Snowflake connector performs its standard actions.',
          }),
      )
      .exactOptional(),
    PostAction: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'A SQL string run after the Snowflake connector performs its standard actions.',
          }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies what action to take when writing to a table with preexisting data. Valid values: <code> append</code>, <code>merge</code>, <code>truncate</code>, <code>drop</code>.',
          }),
      )
      .exactOptional(),
    Upsert: z
      .intersection(
        BooleanValueSchema,
        z
          .any()
          .meta({
            description:
              'Used when Action is <code>append</code>. Specifies the resolution behavior when a row already exists. If true, preexisting rows will be updated. If false, those rows will be inserted.',
          }),
      )
      .exactOptional(),
    MergeAction: z
      .intersection(
        GenericLimitedStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a merge action. Valid values: <code>simple</code>, <code>custom</code>. If simple, merge behavior is defined by <code>MergeWhenMatched</code> and <code> MergeWhenNotMatched</code>. If custom, defined by <code>MergeClause</code>.',
          }),
      )
      .exactOptional(),
    MergeWhenMatched: z
      .intersection(
        GenericLimitedStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how to resolve records that match preexisting data when merging. Valid values: <code> update</code>, <code>delete</code>.',
          }),
      )
      .exactOptional(),
    MergeWhenNotMatched: z
      .intersection(
        GenericLimitedStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how to process records that do not match preexisting data when merging. Valid values: <code>insert</code>, <code>none</code>.',
          }),
      )
      .exactOptional(),
    MergeClause: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'A SQL statement that specifies a custom merge behavior.' }),
      )
      .exactOptional(),
    StagingTable: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of a staging table used when performing <code>merge</code> or upsert <code>append</code> actions. Data is written to this table, then moved to <code>table</code> by a generated postaction.',
          }),
      )
      .exactOptional(),
    SelectedColumns: z
      .intersection(
        OptionListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the columns combined to identify a record when detecting matches for merges and upserts. A list of structures with <code>value</code>, <code>label</code> and <code> description</code> keys. Each structure describes a column.',
          }),
      )
      .exactOptional(),
    AutoPushdown: z
      .intersection(
        BooleanValueSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether automatic query pushdown is enabled. If pushdown is enabled, then when a query is run on Spark, if part of the query can be "pushed down" to the Snowflake server, it is pushed down. This improves performance of some queries.',
          }),
      )
      .exactOptional(),
    TableSchema: z
      .intersection(
        OptionListSchema,
        z
          .any()
          .meta({
            description:
              'Manually defines the target schema for the node. A list of structures with <code>value</code> , <code>label</code> and <code>description</code> keys. Each structure defines a column.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies configuration for Snowflake nodes in Glue Studio.' })

export type SnowflakeNodeData = z.infer<typeof SnowflakeNodeDataSchema>

export const SnowflakeSourceSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the Snowflake data source.' }),
    ),
    Data: z.intersection(
      SnowflakeNodeDataSchema,
      z.any().meta({ description: 'Configuration for the Snowflake data source.' }),
    ),
    OutputSchemas: z
      .intersection(
        GlueSchemasSchema,
        z.any().meta({ description: 'Specifies user-defined schemas for your output data.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a Snowflake data source.' })

export type SnowflakeSource = z.infer<typeof SnowflakeSourceSchema>

export const SnowflakeTargetSchema = z
  .object({
    Name: z.intersection(
      NodeNameSchema,
      z.any().meta({ description: 'The name of the Snowflake target.' }),
    ),
    Data: z.intersection(
      SnowflakeNodeDataSchema,
      z.any().meta({ description: 'Specifies the data of the Snowflake target node.' }),
    ),
    Inputs: z
      .intersection(
        OneInputSchema,
        z.any().meta({ description: 'The nodes that are inputs to the data target.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a Snowflake target.' })

export type SnowflakeTarget = z.infer<typeof SnowflakeTargetSchema>

export const CodeGenConfigurationNodeSchema = z
  .object({
    AthenaConnectorSource: z
      .intersection(
        AthenaConnectorSourceSchema,
        z.any().meta({ description: 'Specifies a connector to an Amazon Athena data source.' }),
      )
      .exactOptional(),
    JDBCConnectorSource: z
      .intersection(
        JDBCConnectorSourceSchema,
        z.any().meta({ description: 'Specifies a connector to a JDBC data source.' }),
      )
      .exactOptional(),
    SparkConnectorSource: z
      .intersection(
        SparkConnectorSourceSchema,
        z.any().meta({ description: 'Specifies a connector to an Apache Spark data source.' }),
      )
      .exactOptional(),
    CatalogSource: z
      .intersection(
        CatalogSourceSchema,
        z.any().meta({ description: 'Specifies a data store in the Glue Data Catalog.' }),
      )
      .exactOptional(),
    RedshiftSource: z
      .intersection(
        RedshiftSourceSchema,
        z.any().meta({ description: 'Specifies an Amazon Redshift data store.' }),
      )
      .exactOptional(),
    S3CatalogSource: z
      .intersection(
        S3CatalogSourceSchema,
        z
          .any()
          .meta({ description: 'Specifies an Amazon S3 data store in the Glue Data Catalog.' }),
      )
      .exactOptional(),
    S3CsvSource: z
      .intersection(
        S3CsvSourceSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a command-separated value (CSV) data store stored in Amazon S3.',
          }),
      )
      .exactOptional(),
    S3JsonSource: z
      .intersection(
        S3JsonSourceSchema,
        z.any().meta({ description: 'Specifies a JSON data store stored in Amazon S3.' }),
      )
      .exactOptional(),
    S3ParquetSource: z
      .intersection(
        S3ParquetSourceSchema,
        z
          .any()
          .meta({ description: 'Specifies an Apache Parquet data store stored in Amazon S3.' }),
      )
      .exactOptional(),
    RelationalCatalogSource: z
      .intersection(
        RelationalCatalogSourceSchema,
        z
          .any()
          .meta({
            description: 'Specifies a relational catalog data store in the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
    DynamoDBCatalogSource: z
      .intersection(
        DynamoDBCatalogSourceSchema,
        z
          .any()
          .meta({
            description: 'Specifies a DynamoDBC Catalog data store in the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
    JDBCConnectorTarget: z
      .intersection(
        JDBCConnectorTargetSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
          }),
      )
      .exactOptional(),
    SparkConnectorTarget: z
      .intersection(
        SparkConnectorTargetSchema,
        z.any().meta({ description: 'Specifies a target that uses an Apache Spark connector.' }),
      )
      .exactOptional(),
    CatalogTarget: z
      .intersection(
        BasicCatalogTargetSchema,
        z.any().meta({ description: 'Specifies a target that uses a Glue Data Catalog table.' }),
      )
      .exactOptional(),
    RedshiftTarget: z
      .intersection(
        RedshiftTargetSchema,
        z.any().meta({ description: 'Specifies a target that uses Amazon Redshift.' }),
      )
      .exactOptional(),
    S3CatalogTarget: z
      .intersection(
        S3CatalogTargetSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
    S3GlueParquetTarget: z
      .intersection(
        S3GlueParquetTargetSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
          }),
      )
      .exactOptional(),
    S3DirectTarget: z
      .intersection(
        S3DirectTargetSchema,
        z.any().meta({ description: 'Specifies a data target that writes to Amazon S3.' }),
      )
      .exactOptional(),
    ApplyMapping: z
      .intersection(
        ApplyMappingSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that maps data property keys in the data source to data property keys in the data target. You can rename keys, modify the data types for keys, and choose which keys to drop from the dataset.',
          }),
      )
      .exactOptional(),
    SelectFields: z
      .intersection(
        SelectFieldsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that chooses the data property keys that you want to keep.',
          }),
      )
      .exactOptional(),
    DropFields: z
      .intersection(
        DropFieldsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that chooses the data property keys that you want to drop.',
          }),
      )
      .exactOptional(),
    RenameField: z
      .intersection(
        RenameFieldSchema,
        z
          .any()
          .meta({ description: 'Specifies a transform that renames a single data property key.' }),
      )
      .exactOptional(),
    Spigot: z
      .intersection(
        SpigotSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that writes samples of the data to an Amazon S3 bucket.',
          }),
      )
      .exactOptional(),
    Join: z
      .intersection(
        JoinSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that joins two datasets into one dataset using a comparison phrase on the specified data property keys. You can use inner, outer, left, right, left semi, and left anti joins.',
          }),
      )
      .exactOptional(),
    SplitFields: z
      .intersection(
        SplitFieldsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that splits data property keys into two <code>DynamicFrames</code>. The output is a collection of <code>DynamicFrames</code>: one with selected data property keys, and one with the remaining data property keys.',
          }),
      )
      .exactOptional(),
    SelectFromCollection: z
      .intersection(
        SelectFromCollectionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that chooses one <code>DynamicFrame</code> from a collection of <code>DynamicFrames</code>. The output is the selected <code>DynamicFrame</code> ',
          }),
      )
      .exactOptional(),
    FillMissingValues: z
      .intersection(
        FillMissingValuesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that locates records in the dataset that have missing values and adds a new field with a value determined by imputation. The input data set is used to train the machine learning model that determines what the missing value should be.',
          }),
      )
      .exactOptional(),
    Filter: z
      .intersection(
        FilterSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that splits a dataset into two, based on a filter condition.',
          }),
      )
      .exactOptional(),
    CustomCode: z
      .intersection(
        CustomCodeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that uses custom code you provide to perform the data transformation. The output is a collection of DynamicFrames.',
          }),
      )
      .exactOptional(),
    SparkSQL: z
      .intersection(
        SparkSQLSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform where you enter a SQL query using Spark SQL syntax to transform the data. The output is a single <code>DynamicFrame</code>.',
          }),
      )
      .exactOptional(),
    DirectKinesisSource: z
      .intersection(
        DirectKinesisSourceSchema,
        z.any().meta({ description: 'Specifies a direct Amazon Kinesis data source.' }),
      )
      .exactOptional(),
    DirectKafkaSource: z
      .intersection(
        DirectKafkaSourceSchema,
        z.any().meta({ description: 'Specifies an Apache Kafka data store.' }),
      )
      .exactOptional(),
    CatalogKinesisSource: z
      .intersection(
        CatalogKinesisSourceSchema,
        z.any().meta({ description: 'Specifies a Kinesis data source in the Glue Data Catalog.' }),
      )
      .exactOptional(),
    CatalogKafkaSource: z
      .intersection(
        CatalogKafkaSourceSchema,
        z.any().meta({ description: 'Specifies an Apache Kafka data store in the Data Catalog.' }),
      )
      .exactOptional(),
    DropNullFields: z
      .intersection(
        DropNullFieldsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that removes columns from the dataset if all values in the column are \'null\'. By default, Glue Studio will recognize null objects, but some values such as empty strings, strings that are "null", -1 integers or other placeholders such as zeros, are not automatically recognized as nulls.',
          }),
      )
      .exactOptional(),
    Merge: z
      .intersection(
        MergeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that merges a <code>DynamicFrame</code> with a staging <code>DynamicFrame</code> based on the specified primary keys to identify records. Duplicate records (records with the same primary keys) are not de-duplicated. ',
          }),
      )
      .exactOptional(),
    Union: z
      .intersection(
        UnionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that combines the rows from two or more datasets into a single result.',
          }),
      )
      .exactOptional(),
    PIIDetection: z
      .intersection(
        PIIDetectionSchema,
        z
          .any()
          .meta({
            description: 'Specifies a transform that identifies, removes or masks PII data.',
          }),
      )
      .exactOptional(),
    Aggregate: z
      .intersection(
        AggregateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that groups rows by chosen fields and computes the aggregated value by specified function.',
          }),
      )
      .exactOptional(),
    DropDuplicates: z
      .intersection(
        DropDuplicatesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a transform that removes rows of repeating data from a data set.',
          }),
      )
      .exactOptional(),
    GovernedCatalogTarget: z
      .intersection(
        GovernedCatalogTargetSchema,
        z
          .any()
          .meta({ description: 'Specifies a data target that writes to a goverened catalog.' }),
      )
      .exactOptional(),
    GovernedCatalogSource: z
      .intersection(
        GovernedCatalogSourceSchema,
        z.any().meta({ description: 'Specifies a data source in a goverened Data Catalog.' }),
      )
      .exactOptional(),
    MicrosoftSQLServerCatalogSource: z
      .intersection(
        MicrosoftSQLServerCatalogSourceSchema,
        z
          .any()
          .meta({
            description: 'Specifies a Microsoft SQL server data source in the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
    MySQLCatalogSource: z
      .intersection(
        MySQLCatalogSourceSchema,
        z.any().meta({ description: 'Specifies a MySQL data source in the Glue Data Catalog.' }),
      )
      .exactOptional(),
    OracleSQLCatalogSource: z
      .intersection(
        OracleSQLCatalogSourceSchema,
        z.any().meta({ description: 'Specifies an Oracle data source in the Glue Data Catalog.' }),
      )
      .exactOptional(),
    PostgreSQLCatalogSource: z
      .intersection(
        PostgreSQLCatalogSourceSchema,
        z
          .any()
          .meta({ description: 'Specifies a PostgresSQL data source in the Glue Data Catalog.' }),
      )
      .exactOptional(),
    MicrosoftSQLServerCatalogTarget: z
      .intersection(
        MicrosoftSQLServerCatalogTargetSchema,
        z.any().meta({ description: 'Specifies a target that uses Microsoft SQL.' }),
      )
      .exactOptional(),
    MySQLCatalogTarget: z
      .intersection(
        MySQLCatalogTargetSchema,
        z.any().meta({ description: 'Specifies a target that uses MySQL.' }),
      )
      .exactOptional(),
    OracleSQLCatalogTarget: z
      .intersection(
        OracleSQLCatalogTargetSchema,
        z.any().meta({ description: 'Specifies a target that uses Oracle SQL.' }),
      )
      .exactOptional(),
    PostgreSQLCatalogTarget: z
      .intersection(
        PostgreSQLCatalogTargetSchema,
        z.any().meta({ description: 'Specifies a target that uses Postgres SQL.' }),
      )
      .exactOptional(),
    DynamicTransform: z
      .intersection(
        DynamicTransformSchema,
        z.any().meta({ description: 'Specifies a custom visual transform created by a user.' }),
      )
      .exactOptional(),
    EvaluateDataQuality: z
      .intersection(
        EvaluateDataQualitySchema,
        z.any().meta({ description: 'Specifies your data quality evaluation criteria.' }),
      )
      .exactOptional(),
    S3CatalogHudiSource: z
      .intersection(
        S3CatalogHudiSourceSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a Hudi data source that is registered in the Glue Data Catalog. The data source must be stored in Amazon S3.',
          }),
      )
      .exactOptional(),
    CatalogHudiSource: z
      .intersection(
        CatalogHudiSourceSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a Hudi data source that is registered in the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
    S3HudiSource: z
      .intersection(
        S3HudiSourceSchema,
        z.any().meta({ description: 'Specifies a Hudi data source stored in Amazon S3.' }),
      )
      .exactOptional(),
    S3HudiCatalogTarget: z
      .intersection(
        S3HudiCatalogTargetSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a target that writes to a Hudi data source in the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
    S3HudiDirectTarget: z
      .intersection(
        S3HudiDirectTargetSchema,
        z
          .any()
          .meta({
            description: 'Specifies a target that writes to a Hudi data source in Amazon S3.',
          }),
      )
      .exactOptional(),
    DirectJDBCSource: DirectJDBCSourceSchema.exactOptional(),
    S3CatalogDeltaSource: z
      .intersection(
        S3CatalogDeltaSourceSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a Delta Lake data source that is registered in the Glue Data Catalog. The data source must be stored in Amazon S3.',
          }),
      )
      .exactOptional(),
    CatalogDeltaSource: z
      .intersection(
        CatalogDeltaSourceSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a Delta Lake data source that is registered in the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
    S3DeltaSource: z
      .intersection(
        S3DeltaSourceSchema,
        z.any().meta({ description: 'Specifies a Delta Lake data source stored in Amazon S3.' }),
      )
      .exactOptional(),
    S3DeltaCatalogTarget: z
      .intersection(
        S3DeltaCatalogTargetSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a target that writes to a Delta Lake data source in the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
    S3DeltaDirectTarget: z
      .intersection(
        S3DeltaDirectTargetSchema,
        z
          .any()
          .meta({
            description: 'Specifies a target that writes to a Delta Lake data source in Amazon S3.',
          }),
      )
      .exactOptional(),
    AmazonRedshiftSource: z
      .intersection(
        AmazonRedshiftSourceSchema,
        z
          .any()
          .meta({
            description: 'Specifies a target that writes to a data source in Amazon Redshift.',
          }),
      )
      .exactOptional(),
    AmazonRedshiftTarget: z
      .intersection(
        AmazonRedshiftTargetSchema,
        z
          .any()
          .meta({
            description: 'Specifies a target that writes to a data target in Amazon Redshift.',
          }),
      )
      .exactOptional(),
    EvaluateDataQualityMultiFrame: z
      .intersection(
        EvaluateDataQualityMultiFrameSchema,
        z
          .any()
          .meta({
            description:
              'Specifies your data quality evaluation criteria. Allows multiple input data and returns a collection of Dynamic Frames.',
          }),
      )
      .exactOptional(),
    Recipe: z
      .intersection(
        RecipeSchema,
        z.any().meta({ description: 'Specifies a Glue DataBrew recipe node.' }),
      )
      .exactOptional(),
    SnowflakeSource: z
      .intersection(
        SnowflakeSourceSchema,
        z.any().meta({ description: 'Specifies a Snowflake data source.' }),
      )
      .exactOptional(),
    SnowflakeTarget: z
      .intersection(
        SnowflakeTargetSchema,
        z.any().meta({ description: 'Specifies a target that writes to a Snowflake data source.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' <code>CodeGenConfigurationNode</code> enumerates all valid Node types. One and only one of its member variables can be populated.',
  })

export type CodeGenConfigurationNode = z.infer<typeof CodeGenConfigurationNodeSchema>

export const CodeGenConfigurationNodesSchema = z.record(z.string(), CodeGenConfigurationNodeSchema)

export type CodeGenConfigurationNodes = z.infer<typeof CodeGenConfigurationNodesSchema>

export const ExecutionClassSchema = z.enum(['FLEX', 'STANDARD'])

export type ExecutionClass = z.infer<typeof ExecutionClassSchema>

export const SourceControlProviderSchema = z.enum(['GITHUB', 'AWS_CODE_COMMIT'])

export type SourceControlProvider = z.infer<typeof SourceControlProviderSchema>

export const SourceControlAuthStrategySchema = z.enum([
  'PERSONAL_ACCESS_TOKEN',
  'AWS_SECRETS_MANAGER',
])

export type SourceControlAuthStrategy = z.infer<typeof SourceControlAuthStrategySchema>

export const SourceControlDetailsSchema = z
  .object({
    Provider: z
      .intersection(
        SourceControlProviderSchema,
        z.any().meta({ description: 'The provider for the remote repository.' }),
      )
      .exactOptional(),
    Repository: z
      .intersection(
        Generic512CharStringSchema,
        z
          .any()
          .meta({
            description: 'The name of the remote repository that contains the job artifacts.',
          }),
      )
      .exactOptional(),
    Owner: z
      .intersection(
        Generic512CharStringSchema,
        z
          .any()
          .meta({
            description: 'The owner of the remote repository that contains the job artifacts.',
          }),
      )
      .exactOptional(),
    Branch: z
      .intersection(
        Generic512CharStringSchema,
        z.any().meta({ description: 'An optional branch in the remote repository.' }),
      )
      .exactOptional(),
    Folder: z
      .intersection(
        Generic512CharStringSchema,
        z.any().meta({ description: 'An optional folder in the remote repository.' }),
      )
      .exactOptional(),
    LastCommitId: z
      .intersection(
        Generic512CharStringSchema,
        z.any().meta({ description: 'The last commit ID for a commit in the remote repository.' }),
      )
      .exactOptional(),
    AuthStrategy: z
      .intersection(
        SourceControlAuthStrategySchema,
        z
          .any()
          .meta({
            description:
              'The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.',
          }),
      )
      .exactOptional(),
    AuthToken: z
      .intersection(
        Generic512CharStringSchema,
        z.any().meta({ description: 'The value of an authorization token.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
  })

export type SourceControlDetails = z.infer<typeof SourceControlDetailsSchema>

export const JobSchema = z
  .object({
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name you assign to this job definition.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A description of the job.' }),
      )
      .exactOptional(),
    LogUri: z
      .intersection(
        UriStringSchema,
        z.any().meta({ description: 'This field is reserved for future use.' }),
      )
      .exactOptional(),
    Role: z
      .intersection(
        RoleStringSchema,
        z
          .any()
          .meta({
            description:
              'The name or Amazon Resource Name (ARN) of the IAM role associated with this job.',
          }),
      )
      .exactOptional(),
    CreatedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The time and date that this job definition was created.' }),
      )
      .exactOptional(),
    LastModifiedOn: z
      .intersection(
        TimestampValueSchema,
        z
          .any()
          .meta({ description: 'The last point in time when this job definition was modified.' }),
      )
      .exactOptional(),
    ExecutionProperty: z
      .intersection(
        ExecutionPropertySchema,
        z
          .any()
          .meta({
            description:
              'An <code>ExecutionProperty</code> specifying the maximum number of concurrent runs allowed for this job.',
          }),
      )
      .exactOptional(),
    Command: z
      .intersection(
        JobCommandSchema,
        z.any().meta({ description: 'The <code>JobCommand</code> that runs this job.' }),
      )
      .exactOptional(),
    DefaultArguments: z
      .intersection(
        GenericMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default arguments for every run of this job, specified as name-value pairs.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
          }),
      )
      .exactOptional(),
    NonOverridableArguments: z
      .intersection(
        GenericMapSchema,
        z
          .any()
          .meta({
            description:
              'Arguments for this job that are not overridden when providing job arguments in a job run, specified as name-value pairs.',
          }),
      )
      .exactOptional(),
    Connections: z
      .intersection(
        ConnectionsListSchema,
        z.any().meta({ description: 'The connections used for this job.' }),
      )
      .exactOptional(),
    MaxRetries: z
      .intersection(
        MaxRetriesSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of times to retry this job after a JobRun fails.',
          }),
      )
      .exactOptional(),
    AllocatedCapacity: z
      .intersection(
        IntegerValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) allocated to runs of this job. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p> <p/>This property is deprecated, use MaxCapacity instead.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Timeout: z
      .intersection(
        TimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The job timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
          }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0 or later jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    WorkerType: z
      .intersection(
        WorkerTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NumberOfWorkers: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
          }),
      )
      .exactOptional(),
    SecurityConfiguration: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the <code>SecurityConfiguration</code> structure to be used with this job.',
          }),
      )
      .exactOptional(),
    NotificationProperty: z
      .intersection(
        NotificationPropertySchema,
        z.any().meta({ description: 'Specifies configuration properties of a job notification.' }),
      )
      .exactOptional(),
    GlueVersion: z
      .intersection(
        GlueVersionStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
          }),
      )
      .exactOptional(),
    CodeGenConfigurationNodes: z
      .intersection(
        CodeGenConfigurationNodesSchema,
        z
          .any()
          .meta({
            description:
              'The representation of a directed acyclic graph on which both the Glue Studio visual component and Glue Studio code generation is based.',
          }),
      )
      .exactOptional(),
    ExecutionClass: z
      .intersection(
        ExecutionClassSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
          }),
      )
      .exactOptional(),
    SourceControlDetails: z
      .intersection(
        SourceControlDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a job definition.' })

export type Job = z.infer<typeof JobSchema>

export const JobListSchema = z.array(JobSchema)

export type JobList = z.infer<typeof JobListSchema>

export const JobNameListSchema = z.array(NameStringSchema)

export type JobNameList = z.infer<typeof JobNameListSchema>

export const BatchGetJobsResponseSchema = z.object({
  Jobs: z
    .intersection(JobListSchema, z.any().meta({ description: 'A list of job definitions.' }))
    .exactOptional(),
  JobsNotFound: z
    .intersection(
      JobNameListSchema,
      z.any().meta({ description: 'A list of names of jobs not found.' }),
    )
    .exactOptional(),
})

export type BatchGetJobsResponse = z.infer<typeof BatchGetJobsResponseSchema>

export const BatchGetJobsRequestSchema = z.object({
  JobNames: z.intersection(
    JobNameListSchema,
    z
      .any()
      .meta({
        description:
          'A list of job names, which might be the names returned from the <code>ListJobs</code> operation.',
      }),
  ),
})

export type BatchGetJobsRequest = z.infer<typeof BatchGetJobsRequestSchema>

export const PartitionSchema = z
  .object({
    Values: z
      .intersection(
        ValueStringListSchema,
        z.any().meta({ description: 'The values of the partition.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description: 'The name of the catalog database in which to create the partition.',
          }),
      )
      .exactOptional(),
    TableName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description: 'The name of the database table in which to create the partition.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the partition was created.' }),
      )
      .exactOptional(),
    LastAccessTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time at which the partition was accessed.' }),
      )
      .exactOptional(),
    StorageDescriptor: z
      .intersection(
        StorageDescriptorSchema,
        z
          .any()
          .meta({
            description:
              'Provides information about the physical location where the partition is stored.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z.any().meta({ description: 'These key-value pairs define partition parameters.' }),
      )
      .exactOptional(),
    LastAnalyzedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The last time at which column statistics were computed for this partition.',
          }),
      )
      .exactOptional(),
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z.any().meta({ description: 'The ID of the Data Catalog in which the partition resides.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a slice of table data.' })

export type Partition = z.infer<typeof PartitionSchema>

export const PartitionListSchema = z.array(PartitionSchema)

export type PartitionList = z.infer<typeof PartitionListSchema>

export const BatchGetPartitionValueListSchema = z.array(PartitionValueListSchema).min(0).max(1000)

export type BatchGetPartitionValueList = z.infer<typeof BatchGetPartitionValueListSchema>

export const BatchGetPartitionResponseSchema = z.object({
  Partitions: z
    .intersection(
      PartitionListSchema,
      z.any().meta({ description: 'A list of the requested partitions.' }),
    )
    .exactOptional(),
  UnprocessedKeys: z
    .intersection(
      BatchGetPartitionValueListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the partition values in the request for which partitions were not returned.',
        }),
    )
    .exactOptional(),
})

export type BatchGetPartitionResponse = z.infer<typeof BatchGetPartitionResponseSchema>

export const BatchGetPartitionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the catalog database where the partitions reside.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: "The name of the partitions' table." }),
  ),
  PartitionsToGet: z.intersection(
    BatchGetPartitionValueListSchema,
    z
      .any()
      .meta({ description: 'A list of partition values identifying the partitions to retrieve.' }),
  ),
})

export type BatchGetPartitionRequest = z.infer<typeof BatchGetPartitionRequestSchema>

export const InvalidStateExceptionSchema = z.any()

export type InvalidStateException = z.infer<typeof InvalidStateExceptionSchema>

export const FederationSourceExceptionSchema = z.any()

export type FederationSourceException = z.infer<typeof FederationSourceExceptionSchema>

export const FederationSourceRetryableExceptionSchema = z.any()

export type FederationSourceRetryableException = z.infer<
  typeof FederationSourceRetryableExceptionSchema
>

export const IdStringSchema = z.string().min(1).max(255)

export type IdString = z.infer<typeof IdStringSchema>

export const TriggerTypeSchema = z.enum(['SCHEDULED', 'CONDITIONAL', 'ON_DEMAND', 'EVENT'])

export type TriggerType = z.infer<typeof TriggerTypeSchema>

export const TriggerStateSchema = z.enum([
  'CREATING',
  'CREATED',
  'ACTIVATING',
  'ACTIVATED',
  'DEACTIVATING',
  'DEACTIVATED',
  'DELETING',
  'UPDATING',
])

export type TriggerState = z.infer<typeof TriggerStateSchema>

export const ActionSchema = z
  .object({
    JobName: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of a job to be run.' }))
      .exactOptional(),
    Arguments: z
      .intersection(
        GenericMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>The job arguments used when this trigger fires. For this job run, they replace the default arguments set in the job definition itself.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the key-value pairs that Glue consumes to set up your job, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p>',
          }),
      )
      .exactOptional(),
    Timeout: z
      .intersection(
        TimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The <code>JobRun</code> timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours). This overrides the timeout value set in the parent job.',
          }),
      )
      .exactOptional(),
    SecurityConfiguration: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the <code>SecurityConfiguration</code> structure to be used with this action.',
          }),
      )
      .exactOptional(),
    NotificationProperty: z
      .intersection(
        NotificationPropertySchema,
        z
          .any()
          .meta({ description: 'Specifies configuration properties of a job run notification.' }),
      )
      .exactOptional(),
    CrawlerName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the crawler to be used with this action.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines an action to be initiated by a trigger.' })

export type Action = z.infer<typeof ActionSchema>

export const ActionListSchema = z.array(ActionSchema)

export type ActionList = z.infer<typeof ActionListSchema>

export const LogicalSchema = z.enum(['AND', 'ANY'])

export type Logical = z.infer<typeof LogicalSchema>

export const LogicalOperatorSchema = z.literal('EQUALS')

export type LogicalOperator = z.infer<typeof LogicalOperatorSchema>

export const JobRunStateSchema = z.enum([
  'STARTING',
  'RUNNING',
  'STOPPING',
  'STOPPED',
  'SUCCEEDED',
  'FAILED',
  'TIMEOUT',
  'ERROR',
  'WAITING',
])

export type JobRunState = z.infer<typeof JobRunStateSchema>

export const CrawlStateSchema = z.enum([
  'RUNNING',
  'CANCELLING',
  'CANCELLED',
  'SUCCEEDED',
  'FAILED',
  'ERROR',
])

export type CrawlState = z.infer<typeof CrawlStateSchema>

export const ConditionSchema = z
  .object({
    LogicalOperator: z
      .intersection(LogicalOperatorSchema, z.any().meta({ description: 'A logical operator.' }))
      .exactOptional(),
    JobName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the job whose <code>JobRuns</code> this condition applies to, and on which this trigger waits.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        JobRunStateSchema,
        z
          .any()
          .meta({
            description:
              'The condition state. Currently, the only job states that a trigger can listen for are <code>SUCCEEDED</code>, <code>STOPPED</code>, <code>FAILED</code>, and <code>TIMEOUT</code>. The only crawler states that a trigger can listen for are <code>SUCCEEDED</code>, <code>FAILED</code>, and <code>CANCELLED</code>.',
          }),
      )
      .exactOptional(),
    CrawlerName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the crawler to which this condition applies.' }),
      )
      .exactOptional(),
    CrawlState: z
      .intersection(
        CrawlStateSchema,
        z.any().meta({ description: 'The state of the crawler to which this condition applies.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines a condition under which a trigger fires.' })

export type Condition = z.infer<typeof ConditionSchema>

export const ConditionListSchema = z.array(ConditionSchema)

export type ConditionList = z.infer<typeof ConditionListSchema>

export const PredicateSchema = z
  .object({
    Logical: z
      .intersection(
        LogicalSchema,
        z
          .any()
          .meta({
            description:
              'An optional field if only one condition is listed. If multiple conditions are listed, then this field is required.',
          }),
      )
      .exactOptional(),
    Conditions: z
      .intersection(
        ConditionListSchema,
        z
          .any()
          .meta({
            description: 'A list of the conditions that determine when the trigger will fire.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines the predicate of the trigger, which determines when it fires.' })

export type Predicate = z.infer<typeof PredicateSchema>

export const BatchSizeSchema = z.int().min(1).max(100)

export type BatchSize = z.infer<typeof BatchSizeSchema>

export const BatchWindowSchema = z.int().min(1).max(900)

export type BatchWindow = z.infer<typeof BatchWindowSchema>

export const EventBatchingConditionSchema = z
  .object({
    BatchSize: z.intersection(
      BatchSizeSchema,
      z
        .any()
        .meta({
          description:
            'Number of events that must be received from Amazon EventBridge before EventBridge event trigger fires.',
        }),
    ),
    BatchWindow: z
      .intersection(
        BatchWindowSchema,
        z
          .any()
          .meta({
            description:
              'Window of time in seconds after which EventBridge event trigger fires. Window starts when first event is received.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
  })

export type EventBatchingCondition = z.infer<typeof EventBatchingConditionSchema>

export const TriggerSchema = z
  .object({
    Name: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of the trigger.' }))
      .exactOptional(),
    WorkflowName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the workflow associated with the trigger.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(IdStringSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
    Type: z
      .intersection(
        TriggerTypeSchema,
        z.any().meta({ description: 'The type of trigger that this is.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        TriggerStateSchema,
        z.any().meta({ description: 'The current state of the trigger.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A description of this trigger.' }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
          }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        ActionListSchema,
        z.any().meta({ description: 'The actions initiated by this trigger.' }),
      )
      .exactOptional(),
    Predicate: z
      .intersection(
        PredicateSchema,
        z
          .any()
          .meta({ description: 'The predicate of this trigger, which defines when it will fire.' }),
      )
      .exactOptional(),
    EventBatchingCondition: z
      .intersection(
        EventBatchingConditionSchema,
        z
          .any()
          .meta({
            description:
              'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a specific trigger.' })

export type Trigger = z.infer<typeof TriggerSchema>

export const TriggerListSchema = z.array(TriggerSchema)

export type TriggerList = z.infer<typeof TriggerListSchema>

export const TriggerNameListSchema = z.array(NameStringSchema)

export type TriggerNameList = z.infer<typeof TriggerNameListSchema>

export const BatchGetTriggersResponseSchema = z.object({
  Triggers: z
    .intersection(
      TriggerListSchema,
      z.any().meta({ description: 'A list of trigger definitions.' }),
    )
    .exactOptional(),
  TriggersNotFound: z
    .intersection(
      TriggerNameListSchema,
      z.any().meta({ description: 'A list of names of triggers not found.' }),
    )
    .exactOptional(),
})

export type BatchGetTriggersResponse = z.infer<typeof BatchGetTriggersResponseSchema>

export const BatchGetTriggersRequestSchema = z.object({
  TriggerNames: z.intersection(
    TriggerNameListSchema,
    z
      .any()
      .meta({
        description:
          'A list of trigger names, which may be the names returned from the <code>ListTriggers</code> operation.',
      }),
  ),
})

export type BatchGetTriggersRequest = z.infer<typeof BatchGetTriggersRequestSchema>

export const WorkflowRunPropertiesSchema = z.record(z.string(), GenericStringSchema)

export type WorkflowRunProperties = z.infer<typeof WorkflowRunPropertiesSchema>

export const WorkflowRunStatusSchema = z.enum([
  'RUNNING',
  'COMPLETED',
  'STOPPING',
  'STOPPED',
  'ERROR',
])

export type WorkflowRunStatus = z.infer<typeof WorkflowRunStatusSchema>

export const WorkflowRunStatisticsSchema = z
  .object({
    TotalActions: z
      .intersection(
        IntegerValueSchema,
        z.any().meta({ description: 'Total number of Actions in the workflow run.' }),
      )
      .exactOptional(),
    TimeoutActions: z
      .intersection(
        IntegerValueSchema,
        z.any().meta({ description: 'Total number of Actions that timed out.' }),
      )
      .exactOptional(),
    FailedActions: z
      .intersection(
        IntegerValueSchema,
        z.any().meta({ description: 'Total number of Actions that have failed.' }),
      )
      .exactOptional(),
    StoppedActions: z
      .intersection(
        IntegerValueSchema,
        z.any().meta({ description: 'Total number of Actions that have stopped.' }),
      )
      .exactOptional(),
    SucceededActions: z
      .intersection(
        IntegerValueSchema,
        z.any().meta({ description: 'Total number of Actions that have succeeded.' }),
      )
      .exactOptional(),
    RunningActions: z
      .intersection(
        IntegerValueSchema,
        z.any().meta({ description: 'Total number Actions in running state.' }),
      )
      .exactOptional(),
    ErroredActions: z
      .intersection(
        IntegerValueSchema,
        z
          .any()
          .meta({
            description: 'Indicates the count of job runs in the ERROR state in the workflow run.',
          }),
      )
      .exactOptional(),
    WaitingActions: z
      .intersection(
        IntegerValueSchema,
        z
          .any()
          .meta({
            description: 'Indicates the count of job runs in WAITING state in the workflow run.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Workflow run statistics provides statistics about the workflow run.' })

export type WorkflowRunStatistics = z.infer<typeof WorkflowRunStatisticsSchema>

export const NodeTypeSchema = z.enum(['CRAWLER', 'JOB', 'TRIGGER'])

export type NodeType = z.infer<typeof NodeTypeSchema>

export const TriggerNodeDetailsSchema = z
  .object({
    Trigger: z
      .intersection(
        TriggerSchema,
        z
          .any()
          .meta({ description: 'The information of the trigger represented by the trigger node.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a Trigger node present in the workflow.' })

export type TriggerNodeDetails = z.infer<typeof TriggerNodeDetailsSchema>

export const AttemptCountSchema = z.int()

export type AttemptCount = z.infer<typeof AttemptCountSchema>

export const PredecessorSchema = z
  .object({
    JobName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({ description: 'The name of the job definition used by the predecessor job run.' }),
      )
      .exactOptional(),
    RunId: z
      .intersection(
        IdStringSchema,
        z.any().meta({ description: 'The job-run ID of the predecessor job run.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A job run that was used in the predicate of a conditional trigger that triggered this job run.',
  })

export type Predecessor = z.infer<typeof PredecessorSchema>

export const PredecessorListSchema = z.array(PredecessorSchema)

export type PredecessorList = z.infer<typeof PredecessorListSchema>

export const ExecutionTimeSchema = z.int()

export type ExecutionTime = z.infer<typeof ExecutionTimeSchema>

export const JobRunSchema = z
  .object({
    Id: z
      .intersection(IdStringSchema, z.any().meta({ description: 'The ID of this job run.' }))
      .exactOptional(),
    Attempt: z
      .intersection(
        AttemptCountSchema,
        z.any().meta({ description: 'The number of the attempt to run this job.' }),
      )
      .exactOptional(),
    PreviousRunId: z
      .intersection(
        IdStringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the previous run of this job. For example, the <code>JobRunId</code> specified in the <code>StartJobRun</code> action.',
          }),
      )
      .exactOptional(),
    TriggerName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the trigger that started this job run.' }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the job definition being used in this run.' }),
      )
      .exactOptional(),
    StartedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The date and time at which this job run was started.' }),
      )
      .exactOptional(),
    LastModifiedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The last time that this job run was modified.' }),
      )
      .exactOptional(),
    CompletedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The date and time that this job run completed.' }),
      )
      .exactOptional(),
    JobRunState: z
      .intersection(
        JobRunStateSchema,
        z
          .any()
          .meta({
            description:
              'The current state of the job run. For more information about the statuses of jobs that have terminated abnormally, see <a href="https://docs.aws.amazon.com/glue/latest/dg/job-run-statuses.html">Glue Job Run Statuses</a>.',
          }),
      )
      .exactOptional(),
    Arguments: z
      .intersection(
        GenericMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>The job arguments associated with this run. For this job run, they replace the default arguments set in the job definition itself.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorStringSchema,
        z.any().meta({ description: 'An error message associated with this job run.' }),
      )
      .exactOptional(),
    PredecessorRuns: z
      .intersection(
        PredecessorListSchema,
        z.any().meta({ description: 'A list of predecessors to this job run.' }),
      )
      .exactOptional(),
    AllocatedCapacity: z
      .intersection(
        IntegerValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) allocated to this JobRun. From 2 to 100 DPUs can be allocated; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    ExecutionTime: z
      .intersection(
        ExecutionTimeSchema,
        z
          .any()
          .meta({
            description: 'The amount of time (in seconds) that the job run consumed resources.',
          }),
      )
      .exactOptional(),
    Timeout: z
      .intersection(
        TimeoutSchema,
        z
          .any()
          .meta({
            description:
              '<p>The <code>JobRun</code> timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. This value overrides the timeout value set in the parent job.</p> <p>Streaming jobs do not have a timeout. The default for non-streaming jobs is 2,880 minutes (48 hours).</p>',
          }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    WorkerType: z
      .intersection(
        WorkerTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NumberOfWorkers: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
          }),
      )
      .exactOptional(),
    SecurityConfiguration: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the <code>SecurityConfiguration</code> structure to be used with this job run.',
          }),
      )
      .exactOptional(),
    LogGroupName: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the log group for secure logging that can be server-side encrypted in Amazon CloudWatch using KMS. This name can be <code>/aws-glue/jobs/</code>, in which case the default encryption is <code>NONE</code>. If you add a role name and <code>SecurityConfiguration</code> name (in other words, <code>/aws-glue/jobs-yourRoleName-yourSecurityConfigurationName/</code>), then that security configuration is used to encrypt the log group.',
          }),
      )
      .exactOptional(),
    NotificationProperty: z
      .intersection(
        NotificationPropertySchema,
        z
          .any()
          .meta({ description: 'Specifies configuration properties of a job run notification.' }),
      )
      .exactOptional(),
    GlueVersion: z
      .intersection(
        GlueVersionStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
          }),
      )
      .exactOptional(),
    DPUSeconds: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'This field populates only for Auto Scaling job runs, and represents the total time each executor ran during the lifecycle of a job run in seconds, multiplied by a DPU factor (1 for <code>G.1X</code>, 2 for <code>G.2X</code>, or 0.25 for <code>G.025X</code> workers). This value may be different than the <code>executionEngineRuntime</code> * <code>MaxCapacity</code> as in the case of Auto Scaling jobs, as the number of executors running at a given time may be less than the <code>MaxCapacity</code>. Therefore, it is possible that the value of <code>DPUSeconds</code> is less than <code>executionEngineRuntime</code> * <code>MaxCapacity</code>.',
          }),
      )
      .exactOptional(),
    ExecutionClass: z
      .intersection(
        ExecutionClassSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a job run.' })

export type JobRun = z.infer<typeof JobRunSchema>

export const JobRunListSchema = z.array(JobRunSchema)

export type JobRunList = z.infer<typeof JobRunListSchema>

export const JobNodeDetailsSchema = z
  .object({
    JobRuns: z
      .intersection(
        JobRunListSchema,
        z
          .any()
          .meta({ description: 'The information for the job runs represented by the job node.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a Job node present in the workflow.' })

export type JobNodeDetails = z.infer<typeof JobNodeDetailsSchema>

export const CrawlSchema = z
  .object({
    State: z
      .intersection(CrawlStateSchema, z.any().meta({ description: 'The state of the crawler.' }))
      .exactOptional(),
    StartedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The date and time on which the crawl started.' }),
      )
      .exactOptional(),
    CompletedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The date and time on which the crawl completed.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'The error message associated with the crawl.' }),
      )
      .exactOptional(),
    LogGroup: z
      .intersection(
        LogGroupSchema,
        z.any().meta({ description: 'The log group associated with the crawl.' }),
      )
      .exactOptional(),
    LogStream: z
      .intersection(
        LogStreamSchema,
        z.any().meta({ description: 'The log stream associated with the crawl.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a crawl in the workflow.' })

export type Crawl = z.infer<typeof CrawlSchema>

export const CrawlListSchema = z.array(CrawlSchema)

export type CrawlList = z.infer<typeof CrawlListSchema>

export const CrawlerNodeDetailsSchema = z
  .object({
    Crawls: z
      .intersection(
        CrawlListSchema,
        z.any().meta({ description: 'A list of crawls represented by the crawl node.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a Crawler node present in the workflow.' })

export type CrawlerNodeDetails = z.infer<typeof CrawlerNodeDetailsSchema>

export const NodeSchema = z
  .object({
    Type: z
      .intersection(
        NodeTypeSchema,
        z.any().meta({ description: 'The type of Glue component represented by the node.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the Glue component represented by the node.' }),
      )
      .exactOptional(),
    UniqueId: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The unique Id assigned to the node within the workflow.' }),
      )
      .exactOptional(),
    TriggerDetails: z
      .intersection(
        TriggerNodeDetailsSchema,
        z.any().meta({ description: 'Details of the Trigger when the node represents a Trigger.' }),
      )
      .exactOptional(),
    JobDetails: z
      .intersection(
        JobNodeDetailsSchema,
        z.any().meta({ description: 'Details of the Job when the node represents a Job.' }),
      )
      .exactOptional(),
    CrawlerDetails: z
      .intersection(
        CrawlerNodeDetailsSchema,
        z.any().meta({ description: 'Details of the crawler when the node represents a crawler.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A node represents an Glue component (trigger, crawler, or job) on a workflow graph.',
  })

export type Node = z.infer<typeof NodeSchema>

export const NodeListSchema = z.array(NodeSchema)

export type NodeList = z.infer<typeof NodeListSchema>

export const EdgeSchema = z
  .object({
    SourceId: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description: 'The unique of the node within the workflow where the edge starts.',
          }),
      )
      .exactOptional(),
    DestinationId: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({ description: 'The unique of the node within the workflow where the edge ends.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An edge represents a directed connection between two Glue components that are part of the workflow the edge belongs to.',
  })

export type Edge = z.infer<typeof EdgeSchema>

export const EdgeListSchema = z.array(EdgeSchema)

export type EdgeList = z.infer<typeof EdgeListSchema>

export const WorkflowGraphSchema = z
  .object({
    Nodes: z
      .intersection(
        NodeListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the the Glue components belong to the workflow represented as nodes.',
          }),
      )
      .exactOptional(),
    Edges: z
      .intersection(
        EdgeListSchema,
        z
          .any()
          .meta({
            description:
              'A list of all the directed connections between the nodes belonging to the workflow.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A workflow graph represents the complete workflow containing all the Glue components present in the workflow and all the directed connections between them.',
  })

export type WorkflowGraph = z.infer<typeof WorkflowGraphSchema>

export const StartingEventBatchConditionSchema = z
  .object({
    BatchSize: z
      .intersection(
        NullableIntegerSchema,
        z.any().meta({ description: 'Number of events in the batch.' }),
      )
      .exactOptional(),
    BatchWindow: z
      .intersection(
        NullableIntegerSchema,
        z.any().meta({ description: 'Duration of the batch window in seconds.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The batch condition that started the workflow run. Either the number of events in the batch size arrived, in which case the BatchSize member is non-zero, or the batch window expired, in which case the BatchWindow member is non-zero.',
  })

export type StartingEventBatchCondition = z.infer<typeof StartingEventBatchConditionSchema>

export const WorkflowRunSchema = z
  .object({
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'Name of the workflow that was run.' }),
      )
      .exactOptional(),
    WorkflowRunId: z
      .intersection(IdStringSchema, z.any().meta({ description: 'The ID of this workflow run.' }))
      .exactOptional(),
    PreviousRunId: z
      .intersection(
        IdStringSchema,
        z.any().meta({ description: 'The ID of the previous workflow run.' }),
      )
      .exactOptional(),
    WorkflowRunProperties: z
      .intersection(
        WorkflowRunPropertiesSchema,
        z.any().meta({ description: 'The workflow run properties which were set during the run.' }),
      )
      .exactOptional(),
    StartedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The date and time when the workflow run was started.' }),
      )
      .exactOptional(),
    CompletedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The date and time when the workflow run completed.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        WorkflowRunStatusSchema,
        z.any().meta({ description: 'The status of the workflow run.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorStringSchema,
        z
          .any()
          .meta({
            description:
              'This error message describes any error that may have occurred in starting the workflow run. Currently the only error message is "Concurrent runs exceeded for workflow: <code>foo</code>."',
          }),
      )
      .exactOptional(),
    Statistics: z
      .intersection(
        WorkflowRunStatisticsSchema,
        z.any().meta({ description: 'The statistics of the run.' }),
      )
      .exactOptional(),
    Graph: z
      .intersection(
        WorkflowGraphSchema,
        z
          .any()
          .meta({
            description:
              'The graph representing all the Glue components that belong to the workflow as nodes and directed connections between them as edges.',
          }),
      )
      .exactOptional(),
    StartingEventBatchCondition: z
      .intersection(
        StartingEventBatchConditionSchema,
        z.any().meta({ description: 'The batch condition that started the workflow run.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A workflow run is an execution of a workflow providing all the runtime information.',
  })

export type WorkflowRun = z.infer<typeof WorkflowRunSchema>

export const BlueprintDetailsSchema = z
  .object({
    BlueprintName: z
      .intersection(
        OrchestrationNameStringSchema,
        z.any().meta({ description: 'The name of the blueprint.' }),
      )
      .exactOptional(),
    RunId: z
      .intersection(IdStringSchema, z.any().meta({ description: 'The run ID for this blueprint.' }))
      .exactOptional(),
  })
  .meta({ description: 'The details of a blueprint.' })

export type BlueprintDetails = z.infer<typeof BlueprintDetailsSchema>

export const WorkflowSchema = z
  .object({
    Name: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of the workflow.' }))
      .exactOptional(),
    Description: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'A description of the workflow.' }),
      )
      .exactOptional(),
    DefaultRunProperties: z
      .intersection(
        WorkflowRunPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'A collection of properties to be used as part of each execution of the workflow. The run properties are made available to each job in the workflow. A job can modify the properties for the next jobs in the flow.',
          }),
      )
      .exactOptional(),
    CreatedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The date and time when the workflow was created.' }),
      )
      .exactOptional(),
    LastModifiedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The date and time when the workflow was last modified.' }),
      )
      .exactOptional(),
    LastRun: z
      .intersection(
        WorkflowRunSchema,
        z.any().meta({ description: 'The information about the last execution of the workflow.' }),
      )
      .exactOptional(),
    Graph: z
      .intersection(
        WorkflowGraphSchema,
        z
          .any()
          .meta({
            description:
              'The graph representing all the Glue components that belong to the workflow as nodes and directed connections between them as edges.',
          }),
      )
      .exactOptional(),
    MaxConcurrentRuns: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.',
          }),
      )
      .exactOptional(),
    BlueprintDetails: z
      .intersection(
        BlueprintDetailsSchema,
        z
          .any()
          .meta({
            description:
              'This structure indicates the details of the blueprint that this particular workflow is created from.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A workflow is a collection of multiple dependent Glue jobs and crawlers that are run to complete a complex ETL task. A workflow manages the execution and monitoring of all its jobs and crawlers.',
  })

export type Workflow = z.infer<typeof WorkflowSchema>

export const WorkflowsSchema = z.array(WorkflowSchema).min(1).max(25)

export type Workflows = z.infer<typeof WorkflowsSchema>

export const WorkflowNamesSchema = z.array(NameStringSchema).min(1).max(25)

export type WorkflowNames = z.infer<typeof WorkflowNamesSchema>

export const BatchGetWorkflowsResponseSchema = z.object({
  Workflows: z
    .intersection(
      WorkflowsSchema,
      z.any().meta({ description: 'A list of workflow resource metadata.' }),
    )
    .exactOptional(),
  MissingWorkflows: z
    .intersection(
      WorkflowNamesSchema,
      z.any().meta({ description: 'A list of names of workflows not found.' }),
    )
    .exactOptional(),
})

export type BatchGetWorkflowsResponse = z.infer<typeof BatchGetWorkflowsResponseSchema>

export const BatchGetWorkflowsRequestSchema = z.object({
  Names: z.intersection(
    WorkflowNamesSchema,
    z
      .any()
      .meta({
        description:
          'A list of workflow names, which may be the names returned from the <code>ListWorkflows</code> operation.',
      }),
  ),
  IncludeGraph: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether to include a graph when returning the workflow resource metadata.',
        }),
    )
    .exactOptional(),
})

export type BatchGetWorkflowsRequest = z.infer<typeof BatchGetWorkflowsRequestSchema>

export const BatchStopJobRunSuccessfulSubmissionSchema = z
  .object({
    JobName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description: 'The name of the job definition used in the job run that was stopped.',
          }),
      )
      .exactOptional(),
    JobRunId: z
      .intersection(
        IdStringSchema,
        z.any().meta({ description: 'The <code>JobRunId</code> of the job run that was stopped.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Records a successful request to stop a specified <code>JobRun</code>.' })

export type BatchStopJobRunSuccessfulSubmission = z.infer<
  typeof BatchStopJobRunSuccessfulSubmissionSchema
>

export const BatchStopJobRunSuccessfulSubmissionListSchema = z.array(
  BatchStopJobRunSuccessfulSubmissionSchema,
)

export type BatchStopJobRunSuccessfulSubmissionList = z.infer<
  typeof BatchStopJobRunSuccessfulSubmissionListSchema
>

export const BatchStopJobRunErrorSchema = z
  .object({
    JobName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description: 'The name of the job definition that is used in the job run in question.',
          }),
      )
      .exactOptional(),
    JobRunId: z
      .intersection(
        IdStringSchema,
        z.any().meta({ description: 'The <code>JobRunId</code> of the job run in question.' }),
      )
      .exactOptional(),
    ErrorDetail: z
      .intersection(
        ErrorDetailSchema,
        z.any().meta({ description: 'Specifies details about the error that was encountered.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Records an error that occurred when attempting to stop a specified job run.',
  })

export type BatchStopJobRunError = z.infer<typeof BatchStopJobRunErrorSchema>

export const BatchStopJobRunErrorListSchema = z.array(BatchStopJobRunErrorSchema)

export type BatchStopJobRunErrorList = z.infer<typeof BatchStopJobRunErrorListSchema>

export const BatchStopJobRunResponseSchema = z.object({
  SuccessfulSubmissions: z
    .intersection(
      BatchStopJobRunSuccessfulSubmissionListSchema,
      z
        .any()
        .meta({
          description: 'A list of the JobRuns that were successfully submitted for stopping.',
        }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      BatchStopJobRunErrorListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the errors that were encountered in trying to stop <code>JobRuns</code>, including the <code>JobRunId</code> for which each error was encountered and details about the error.',
        }),
    )
    .exactOptional(),
})

export type BatchStopJobRunResponse = z.infer<typeof BatchStopJobRunResponseSchema>

export const BatchStopJobRunJobRunIdListSchema = z.array(IdStringSchema).min(1).max(25)

export type BatchStopJobRunJobRunIdList = z.infer<typeof BatchStopJobRunJobRunIdListSchema>

export const BatchStopJobRunRequestSchema = z.object({
  JobName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the job definition for which to stop job runs.' }),
  ),
  JobRunIds: z.intersection(
    BatchStopJobRunJobRunIdListSchema,
    z
      .any()
      .meta({
        description:
          'A list of the <code>JobRunIds</code> that should be stopped for that job definition.',
      }),
  ),
})

export type BatchStopJobRunRequest = z.infer<typeof BatchStopJobRunRequestSchema>

export const BoundedPartitionValueListSchema = z.array(ValueStringSchema).min(0).max(100)

export type BoundedPartitionValueList = z.infer<typeof BoundedPartitionValueListSchema>

export const BatchUpdatePartitionFailureEntrySchema = z
  .object({
    PartitionValueList: z
      .intersection(
        BoundedPartitionValueListSchema,
        z.any().meta({ description: 'A list of values defining the partitions.' }),
      )
      .exactOptional(),
    ErrorDetail: z
      .intersection(
        ErrorDetailSchema,
        z.any().meta({ description: 'The details about the batch update partition error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a batch update partition error.' })

export type BatchUpdatePartitionFailureEntry = z.infer<
  typeof BatchUpdatePartitionFailureEntrySchema
>

export const BatchUpdatePartitionFailureListSchema = z.array(BatchUpdatePartitionFailureEntrySchema)

export type BatchUpdatePartitionFailureList = z.infer<typeof BatchUpdatePartitionFailureListSchema>

export const BatchUpdatePartitionResponseSchema = z.object({
  Errors: z
    .intersection(
      BatchUpdatePartitionFailureListSchema,
      z
        .any()
        .meta({
          description:
            'The errors encountered when trying to update the requested partitions. A list of <code>BatchUpdatePartitionFailureEntry</code> objects.',
        }),
    )
    .exactOptional(),
})

export type BatchUpdatePartitionResponse = z.infer<typeof BatchUpdatePartitionResponseSchema>

export const BatchUpdatePartitionRequestEntrySchema = z
  .object({
    PartitionValueList: z.intersection(
      BoundedPartitionValueListSchema,
      z.any().meta({ description: 'A list of values defining the partitions.' }),
    ),
    PartitionInput: z.intersection(
      PartitionInputSchema,
      z.any().meta({ description: 'The structure used to update a partition.' }),
    ),
  })
  .meta({
    description: 'A structure that contains the values and structure used to update a partition.',
  })

export type BatchUpdatePartitionRequestEntry = z.infer<
  typeof BatchUpdatePartitionRequestEntrySchema
>

export const BatchUpdatePartitionRequestEntryListSchema = z
  .array(BatchUpdatePartitionRequestEntrySchema)
  .min(1)
  .max(100)

export type BatchUpdatePartitionRequestEntryList = z.infer<
  typeof BatchUpdatePartitionRequestEntryListSchema
>

export const BatchUpdatePartitionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the catalog in which the partition is to be updated. Currently, this should be the Amazon Web Services account ID.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the metadata database in which the partition is to be updated.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the metadata table in which the partition is to be updated.',
      }),
  ),
  Entries: z.intersection(
    BatchUpdatePartitionRequestEntryListSchema,
    z
      .any()
      .meta({
        description:
          'A list of up to 100 <code>BatchUpdatePartitionRequestEntry</code> objects to update.',
      }),
  ),
})

export type BatchUpdatePartitionRequest = z.infer<typeof BatchUpdatePartitionRequestSchema>

export const CancelDataQualityRuleRecommendationRunResponseSchema = z.object({})

export type CancelDataQualityRuleRecommendationRunResponse = z.infer<
  typeof CancelDataQualityRuleRecommendationRunResponseSchema
>

export const CancelDataQualityRuleRecommendationRunRequestSchema = z.object({
  RunId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'The unique run identifier associated with this run.' }),
  ),
})

export type CancelDataQualityRuleRecommendationRunRequest = z.infer<
  typeof CancelDataQualityRuleRecommendationRunRequestSchema
>

export const CancelDataQualityRulesetEvaluationRunResponseSchema = z.object({})

export type CancelDataQualityRulesetEvaluationRunResponse = z.infer<
  typeof CancelDataQualityRulesetEvaluationRunResponseSchema
>

export const CancelDataQualityRulesetEvaluationRunRequestSchema = z.object({
  RunId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'The unique run identifier associated with this run.' }),
  ),
})

export type CancelDataQualityRulesetEvaluationRunRequest = z.infer<
  typeof CancelDataQualityRulesetEvaluationRunRequestSchema
>

export const TaskStatusTypeSchema = z.enum([
  'STARTING',
  'RUNNING',
  'STOPPING',
  'STOPPED',
  'SUCCEEDED',
  'FAILED',
  'TIMEOUT',
])

export type TaskStatusType = z.infer<typeof TaskStatusTypeSchema>

export const CancelMLTaskRunResponseSchema = z.object({
  TransformId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique identifier of the machine learning transform.' }),
    )
    .exactOptional(),
  TaskRunId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique identifier for the task run.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(TaskStatusTypeSchema, z.any().meta({ description: 'The status for this run.' }))
    .exactOptional(),
})

export type CancelMLTaskRunResponse = z.infer<typeof CancelMLTaskRunResponseSchema>

export const CancelMLTaskRunRequestSchema = z.object({
  TransformId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'The unique identifier of the machine learning transform.' }),
  ),
  TaskRunId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'A unique identifier for the task run.' }),
  ),
})

export type CancelMLTaskRunRequest = z.infer<typeof CancelMLTaskRunRequestSchema>

export const CancelStatementResponseSchema = z.object({})

export type CancelStatementResponse = z.infer<typeof CancelStatementResponseSchema>

export const CancelStatementRequestSchema = z.object({
  SessionId: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The Session ID of the statement to be cancelled.' }),
  ),
  Id: z.intersection(
    IntegerValueSchema,
    z.any().meta({ description: 'The ID of the statement to be cancelled.' }),
  ),
  RequestOrigin: z
    .intersection(
      OrchestrationNameStringSchema,
      z.any().meta({ description: 'The origin of the request to cancel the statement.' }),
    )
    .exactOptional(),
})

export type CancelStatementRequest = z.infer<typeof CancelStatementRequestSchema>

export const IllegalSessionStateExceptionSchema = z.any()

export type IllegalSessionStateException = z.infer<typeof IllegalSessionStateExceptionSchema>

export const IsVersionValidSchema = z.boolean()

export type IsVersionValid = z.infer<typeof IsVersionValidSchema>

export const SchemaValidationErrorSchema = z.string().min(1).max(5000)

export type SchemaValidationError = z.infer<typeof SchemaValidationErrorSchema>

export const CheckSchemaVersionValidityResponseSchema = z.object({
  Valid: z
    .intersection(
      IsVersionValidSchema,
      z.any().meta({ description: 'Return true, if the schema is valid and false otherwise.' }),
    )
    .exactOptional(),
  Error: z
    .intersection(
      SchemaValidationErrorSchema,
      z.any().meta({ description: 'A validation failure error message.' }),
    )
    .exactOptional(),
})

export type CheckSchemaVersionValidityResponse = z.infer<
  typeof CheckSchemaVersionValidityResponseSchema
>

export const DataFormatSchema = z.enum(['AVRO', 'JSON', 'PROTOBUF'])

export type DataFormat = z.infer<typeof DataFormatSchema>

export const SchemaDefinitionStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(170000)

export type SchemaDefinitionString = z.infer<typeof SchemaDefinitionStringSchema>

export const CheckSchemaVersionValidityInputSchema = z.object({
  DataFormat: z.intersection(
    DataFormatSchema,
    z
      .any()
      .meta({
        description:
          'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
      }),
  ),
  SchemaDefinition: z.intersection(
    SchemaDefinitionStringSchema,
    z.any().meta({ description: 'The definition of the schema that has to be validated.' }),
  ),
})

export type CheckSchemaVersionValidityInput = z.infer<typeof CheckSchemaVersionValidityInputSchema>

export const CreateBlueprintResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'Returns the name of the blueprint that was registered.' }),
    )
    .exactOptional(),
})

export type CreateBlueprintResponse = z.infer<typeof CreateBlueprintResponseSchema>

export const OrchestrationS3LocationSchema = z
  .string()
  .regex(/^s3:\/\/([^\/]+)\/([^\/]+\/)*([^\/]+)$/)
  .min(1)
  .max(8192)

export type OrchestrationS3Location = z.infer<typeof OrchestrationS3LocationSchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagsMapSchema = z.record(z.string(), TagValueSchema)

export type TagsMap = z.infer<typeof TagsMapSchema>

export const CreateBlueprintRequestSchema = z.object({
  Name: z.intersection(
    OrchestrationNameStringSchema,
    z.any().meta({ description: 'The name of the blueprint.' }),
  ),
  Description: z
    .intersection(
      Generic512CharStringSchema,
      z.any().meta({ description: 'A description of the blueprint.' }),
    )
    .exactOptional(),
  BlueprintLocation: z.intersection(
    OrchestrationS3LocationSchema,
    z
      .any()
      .meta({ description: 'Specifies a path in Amazon S3 where the blueprint is published.' }),
  ),
  Tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: 'The tags to be applied to this blueprint.' }),
    )
    .exactOptional(),
})

export type CreateBlueprintRequest = z.infer<typeof CreateBlueprintRequestSchema>

export const CreateClassifierResponseSchema = z.object({})

export type CreateClassifierResponse = z.infer<typeof CreateClassifierResponseSchema>

export const ClassificationSchema = z.string()

export type Classification = z.infer<typeof ClassificationSchema>

export const GrokPatternSchema = z.string().min(1).max(2048)

export type GrokPattern = z.infer<typeof GrokPatternSchema>

export const CustomPatternsSchema = z.string().min(0).max(16000)

export type CustomPatterns = z.infer<typeof CustomPatternsSchema>

export const CreateGrokClassifierRequestSchema = z
  .object({
    Classification: z.intersection(
      ClassificationSchema,
      z
        .any()
        .meta({
          description:
            'An identifier of the data format that the classifier matches, such as Twitter, JSON, Omniture logs, Amazon CloudWatch Logs, and so on.',
        }),
    ),
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the new classifier.' }),
    ),
    GrokPattern: z.intersection(
      GrokPatternSchema,
      z.any().meta({ description: 'The grok pattern used by this classifier.' }),
    ),
    CustomPatterns: z
      .intersection(
        CustomPatternsSchema,
        z.any().meta({ description: 'Optional custom grok patterns used by this classifier.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a <code>grok</code> classifier for <code>CreateClassifier</code> to create.',
  })

export type CreateGrokClassifierRequest = z.infer<typeof CreateGrokClassifierRequestSchema>

export const RowTagSchema = z.string()

export type RowTag = z.infer<typeof RowTagSchema>

export const CreateXMLClassifierRequestSchema = z
  .object({
    Classification: z.intersection(
      ClassificationSchema,
      z
        .any()
        .meta({ description: 'An identifier of the data format that the classifier matches.' }),
    ),
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the classifier.' }),
    ),
    RowTag: z
      .intersection(
        RowTagSchema,
        z
          .any()
          .meta({
            description:
              'The XML tag designating the element that contains each record in an XML document being parsed. This can\'t identify a self-closing element (closed by <code>/&gt;</code>). An empty row element that contains only attributes can be parsed as long as it ends with a closing tag (for example, <code>&lt;row item_a="A" item_b="B"&gt;&lt;/row&gt;</code> is okay, but <code>&lt;row item_a="A" item_b="B" /&gt;</code> is not).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an XML classifier for <code>CreateClassifier</code> to create.' })

export type CreateXMLClassifierRequest = z.infer<typeof CreateXMLClassifierRequestSchema>

export const JsonPathSchema = z.string()

export type JsonPath = z.infer<typeof JsonPathSchema>

export const CreateJsonClassifierRequestSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the classifier.' }),
    ),
    JsonPath: z.intersection(
      JsonPathSchema,
      z
        .any()
        .meta({
          description:
            'A <code>JsonPath</code> string defining the JSON data for the classifier to classify. Glue supports a subset of JsonPath, as described in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html#custom-classifier-json">Writing JsonPath Custom Classifiers</a>.',
        }),
    ),
  })
  .meta({ description: 'Specifies a JSON classifier for <code>CreateClassifier</code> to create.' })

export type CreateJsonClassifierRequest = z.infer<typeof CreateJsonClassifierRequestSchema>

export const CsvColumnDelimiterSchema = z
  .string()
  .regex(/[^\r\n]/)
  .length(1)

export type CsvColumnDelimiter = z.infer<typeof CsvColumnDelimiterSchema>

export const CsvQuoteSymbolSchema = z
  .string()
  .regex(/[^\r\n]/)
  .length(1)

export type CsvQuoteSymbol = z.infer<typeof CsvQuoteSymbolSchema>

export const CsvHeaderOptionSchema = z.enum(['UNKNOWN', 'PRESENT', 'ABSENT'])

export type CsvHeaderOption = z.infer<typeof CsvHeaderOptionSchema>

export const CsvHeaderSchema = z.array(NameStringSchema)

export type CsvHeader = z.infer<typeof CsvHeaderSchema>

export const CustomDatatypesSchema = z.array(NameStringSchema)

export type CustomDatatypes = z.infer<typeof CustomDatatypesSchema>

export const CreateCsvClassifierRequestSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the classifier.' }),
    ),
    Delimiter: z
      .intersection(
        CsvColumnDelimiterSchema,
        z
          .any()
          .meta({
            description: 'A custom symbol to denote what separates each column entry in the row.',
          }),
      )
      .exactOptional(),
    QuoteSymbol: z
      .intersection(
        CsvQuoteSymbolSchema,
        z
          .any()
          .meta({
            description:
              'A custom symbol to denote what combines content into a single column value. Must be different from the column delimiter.',
          }),
      )
      .exactOptional(),
    ContainsHeader: z
      .intersection(
        CsvHeaderOptionSchema,
        z.any().meta({ description: 'Indicates whether the CSV file contains a header.' }),
      )
      .exactOptional(),
    Header: z
      .intersection(
        CsvHeaderSchema,
        z.any().meta({ description: 'A list of strings representing column names.' }),
      )
      .exactOptional(),
    DisableValueTrimming: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies not to trim values before identifying the type of column values. The default value is true.',
          }),
      )
      .exactOptional(),
    AllowSingleColumn: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({ description: 'Enables the processing of files that contain only one column.' }),
      )
      .exactOptional(),
    CustomDatatypeConfigured: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'Enables the configuration of custom datatypes.' }),
      )
      .exactOptional(),
    CustomDatatypes: z
      .intersection(
        CustomDatatypesSchema,
        z.any().meta({ description: 'Creates a list of supported custom datatypes.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies a custom CSV classifier for <code>CreateClassifier</code> to create.',
  })

export type CreateCsvClassifierRequest = z.infer<typeof CreateCsvClassifierRequestSchema>

export const CreateClassifierRequestSchema = z.object({
  GrokClassifier: z
    .intersection(
      CreateGrokClassifierRequestSchema,
      z
        .any()
        .meta({
          description: 'A <code>GrokClassifier</code> object specifying the classifier to create.',
        }),
    )
    .exactOptional(),
  XMLClassifier: z
    .intersection(
      CreateXMLClassifierRequestSchema,
      z
        .any()
        .meta({
          description: 'An <code>XMLClassifier</code> object specifying the classifier to create.',
        }),
    )
    .exactOptional(),
  JsonClassifier: z
    .intersection(
      CreateJsonClassifierRequestSchema,
      z
        .any()
        .meta({
          description: 'A <code>JsonClassifier</code> object specifying the classifier to create.',
        }),
    )
    .exactOptional(),
  CsvClassifier: z
    .intersection(
      CreateCsvClassifierRequestSchema,
      z
        .any()
        .meta({
          description: 'A <code>CsvClassifier</code> object specifying the classifier to create.',
        }),
    )
    .exactOptional(),
})

export type CreateClassifierRequest = z.infer<typeof CreateClassifierRequestSchema>

export const CreateConnectionResponseSchema = z.object({})

export type CreateConnectionResponse = z.infer<typeof CreateConnectionResponseSchema>

export const ConnectionTypeSchema = z.enum([
  'JDBC',
  'SFTP',
  'MONGODB',
  'KAFKA',
  'NETWORK',
  'MARKETPLACE',
  'CUSTOM',
])

export type ConnectionType = z.infer<typeof ConnectionTypeSchema>

export const MatchCriteriaSchema = z.array(NameStringSchema).min(0).max(10)

export type MatchCriteria = z.infer<typeof MatchCriteriaSchema>

export const ConnectionPropertiesSchema = z.record(z.string(), ValueStringSchema)

export type ConnectionProperties = z.infer<typeof ConnectionPropertiesSchema>

export const SecurityGroupIdListSchema = z.array(NameStringSchema).min(0).max(50)

export type SecurityGroupIdList = z.infer<typeof SecurityGroupIdListSchema>

export const PhysicalConnectionRequirementsSchema = z
  .object({
    SubnetId: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The subnet ID used by the connection.' }),
      )
      .exactOptional(),
    SecurityGroupIdList: z
      .intersection(
        SecurityGroupIdListSchema,
        z.any().meta({ description: 'The security group ID list used by the connection.' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              "The connection's Availability Zone. This field is redundant because the specified subnet implies the Availability Zone to be used. Currently the field must be populated, but it will be deprecated in the future.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the physical requirements for a connection.' })

export type PhysicalConnectionRequirements = z.infer<typeof PhysicalConnectionRequirementsSchema>

export const ConnectionInputSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the connection. Connection will not function as expected without a name.',
        }),
    ),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'The description of the connection.' }),
      )
      .exactOptional(),
    ConnectionType: z.intersection(
      ConnectionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of the connection. Currently, these types are supported:</p> <ul> <li> <p> <code>JDBC</code> - Designates a connection to a database through Java Database Connectivity (JDBC).</p> <p> <code>JDBC</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: All of (<code>HOST</code>, <code>PORT</code>, <code>JDBC_ENGINE</code>) or <code>JDBC_CONNECTION_URL</code>.</p> </li> <li> <p>Required: All of (<code>USERNAME</code>, <code>PASSWORD</code>) or <code>SECRET_ID</code>.</p> </li> <li> <p>Optional: <code>JDBC_ENFORCE_SSL</code>, <code>CUSTOM_JDBC_CERT</code>, <code>CUSTOM_JDBC_CERT_STRING</code>, <code>SKIP_CUSTOM_JDBC_CERT_VALIDATION</code>. These parameters are used to configure SSL with JDBC.</p> </li> </ul> </li> <li> <p> <code>KAFKA</code> - Designates a connection to an Apache Kafka streaming platform.</p> <p> <code>KAFKA</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: <code>KAFKA_BOOTSTRAP_SERVERS</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SSL_ENABLED</code>, <code>KAFKA_CUSTOM_CERT</code>, <code>KAFKA_SKIP_CUSTOM_CERT_VALIDATION</code>. These parameters are used to configure SSL with <code>KAFKA</code>.</p> </li> <li> <p>Optional: <code>KAFKA_CLIENT_KEYSTORE</code>, <code>KAFKA_CLIENT_KEYSTORE_PASSWORD</code>, <code>KAFKA_CLIENT_KEY_PASSWORD</code>, <code>ENCRYPTED_KAFKA_CLIENT_KEYSTORE_PASSWORD</code>, <code>ENCRYPTED_KAFKA_CLIENT_KEY_PASSWORD</code>. These parameters are used to configure TLS client configuration with SSL in <code>KAFKA</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SASL_MECHANISM</code>. Can be specified as <code>SCRAM-SHA-512</code>, <code>GSSAPI</code>, or <code>AWS_MSK_IAM</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SASL_SCRAM_USERNAME</code>, <code>KAFKA_SASL_SCRAM_PASSWORD</code>, <code>ENCRYPTED_KAFKA_SASL_SCRAM_PASSWORD</code>. These parameters are used to configure SASL/SCRAM-SHA-512 authentication with <code>KAFKA</code>.</p> </li> <li> <p>Optional: <code>KAFKA_SASL_GSSAPI_KEYTAB</code>, <code>KAFKA_SASL_GSSAPI_KRB5_CONF</code>, <code>KAFKA_SASL_GSSAPI_SERVICE</code>, <code>KAFKA_SASL_GSSAPI_PRINCIPAL</code>. These parameters are used to configure SASL/GSSAPI authentication with <code>KAFKA</code>.</p> </li> </ul> </li> <li> <p> <code>MONGODB</code> - Designates a connection to a MongoDB document database.</p> <p> <code>MONGODB</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: <code>CONNECTION_URL</code>.</p> </li> <li> <p>Required: All of (<code>USERNAME</code>, <code>PASSWORD</code>) or <code>SECRET_ID</code>.</p> </li> </ul> </li> <li> <p> <code>NETWORK</code> - Designates a network connection to a data source within an Amazon Virtual Private Cloud environment (Amazon VPC).</p> <p> <code>NETWORK</code> Connections do not require ConnectionParameters. Instead, provide a PhysicalConnectionRequirements.</p> </li> <li> <p> <code>MARKETPLACE</code> - Uses configuration settings contained in a connector purchased from Amazon Web Services Marketplace to read from and write to data stores that are not natively supported by Glue.</p> <p> <code>MARKETPLACE</code> Connections use the following ConnectionParameters.</p> <ul> <li> <p>Required: <code>CONNECTOR_TYPE</code>, <code>CONNECTOR_URL</code>, <code>CONNECTOR_CLASS_NAME</code>, <code>CONNECTION_URL</code>.</p> </li> <li> <p>Required for <code>JDBC</code> <code>CONNECTOR_TYPE</code> connections: All of (<code>USERNAME</code>, <code>PASSWORD</code>) or <code>SECRET_ID</code>.</p> </li> </ul> </li> <li> <p> <code>CUSTOM</code> - Uses configuration settings contained in a custom connector to read from and write to data stores that are not natively supported by Glue.</p> </li> </ul> <p> <code>SFTP</code> is not supported.</p> <p>For more information about how optional ConnectionProperties are used to configure features in Glue, consult <a href="https://docs.aws.amazon.com/glue/latest/dg/connection-defining.html">Glue connection properties</a>.</p> <p>For more information about how optional ConnectionProperties are used to configure features in Glue Studio, consult <a href="https://docs.aws.amazon.com/glue/latest/ug/connectors-chapter.html">Using connectors and connections</a>.</p>',
        }),
    ),
    MatchCriteria: z
      .intersection(
        MatchCriteriaSchema,
        z
          .any()
          .meta({
            description: 'A list of criteria that can be used in selecting this connection.',
          }),
      )
      .exactOptional(),
    ConnectionProperties: z.intersection(
      ConnectionPropertiesSchema,
      z.any().meta({ description: 'These key-value pairs define parameters for the connection.' }),
    ),
    PhysicalConnectionRequirements: z
      .intersection(
        PhysicalConnectionRequirementsSchema,
        z
          .any()
          .meta({
            description:
              'A map of physical connection requirements, such as virtual private cloud (VPC) and <code>SecurityGroup</code>, that are needed to successfully make this connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that is used to specify a connection to create or update.' })

export type ConnectionInput = z.infer<typeof ConnectionInputSchema>

export const CreateConnectionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog in which to create the connection. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  ConnectionInput: z.intersection(
    ConnectionInputSchema,
    z
      .any()
      .meta({
        description: 'A <code>ConnectionInput</code> object defining the connection to create.',
      }),
  ),
  Tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: 'The tags you assign to the connection.' }),
    )
    .exactOptional(),
})

export type CreateConnectionRequest = z.infer<typeof CreateConnectionRequestSchema>

export const CreateCrawlerResponseSchema = z.object({})

export type CreateCrawlerResponse = z.infer<typeof CreateCrawlerResponseSchema>

export const CreateCrawlerRequestSchema = z.object({
  Name: z.intersection(NameStringSchema, z.any().meta({ description: 'Name of the new crawler.' })),
  Role: z.intersection(
    RoleSchema,
    z
      .any()
      .meta({
        description:
          'The IAM role or Amazon Resource Name (ARN) of an IAM role used by the new crawler to access customer resources.',
      }),
  ),
  DatabaseName: z
    .intersection(
      DatabaseNameSchema,
      z
        .any()
        .meta({
          description:
            'The Glue database where results are written, such as: <code>arn:aws:daylight:us-east-1::database/sometable/*</code>.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'A description of the new crawler.' }),
    )
    .exactOptional(),
  Targets: z.intersection(
    CrawlerTargetsSchema,
    z.any().meta({ description: 'A list of collection of targets to crawl.' }),
  ),
  Schedule: z
    .intersection(
      CronExpressionSchema,
      z
        .any()
        .meta({
          description:
            'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
        }),
    )
    .exactOptional(),
  Classifiers: z
    .intersection(
      ClassifierNameListSchema,
      z
        .any()
        .meta({
          description:
            'A list of custom classifiers that the user has registered. By default, all built-in classifiers are included in a crawl, but these custom classifiers always override the default classifiers for a given classification.',
        }),
    )
    .exactOptional(),
  TablePrefix: z
    .intersection(
      TablePrefixSchema,
      z.any().meta({ description: 'The table prefix used for catalog tables that are created.' }),
    )
    .exactOptional(),
  SchemaChangePolicy: z
    .intersection(
      SchemaChangePolicySchema,
      z.any().meta({ description: "The policy for the crawler's update and deletion behavior." }),
    )
    .exactOptional(),
  RecrawlPolicy: z
    .intersection(
      RecrawlPolicySchema,
      z
        .any()
        .meta({
          description:
            'A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.',
        }),
    )
    .exactOptional(),
  LineageConfiguration: z
    .intersection(
      LineageConfigurationSchema,
      z
        .any()
        .meta({ description: 'Specifies data lineage configuration settings for the crawler.' }),
    )
    .exactOptional(),
  LakeFormationConfiguration: z
    .intersection(
      LakeFormationConfigurationSchema,
      z
        .any()
        .meta({ description: 'Specifies Lake Formation configuration settings for the crawler.' }),
    )
    .exactOptional(),
  Configuration: z
    .intersection(
      CrawlerConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler\'s behavior. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html">Setting crawler configuration options</a>.',
        }),
    )
    .exactOptional(),
  CrawlerSecurityConfiguration: z
    .intersection(
      CrawlerSecurityConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z
        .any()
        .meta({
          description:
            'The tags to use with this crawler request. You may use tags to limit access to the crawler. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
        }),
    )
    .exactOptional(),
})

export type CreateCrawlerRequest = z.infer<typeof CreateCrawlerRequestSchema>

export const CreateCustomEntityTypeResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the custom pattern you created.' }),
    )
    .exactOptional(),
})

export type CreateCustomEntityTypeResponse = z.infer<typeof CreateCustomEntityTypeResponseSchema>

export const CreateCustomEntityTypeRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'A name for the custom pattern that allows it to be retrieved or deleted later. This name must be unique per Amazon Web Services account.',
      }),
  ),
  RegexString: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'A regular expression string that is used for detecting sensitive data in a custom pattern.',
      }),
  ),
  ContextWords: z
    .intersection(
      ContextWordsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of context words. If none of these context words are found within the vicinity of the regular expression the data will not be detected as sensitive data.</p> <p>If no context words are passed only a regular expression is checked.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: 'A list of tags applied to the custom entity type.' }),
    )
    .exactOptional(),
})

export type CreateCustomEntityTypeRequest = z.infer<typeof CreateCustomEntityTypeRequestSchema>

export const IdempotentParameterMismatchExceptionSchema = z.any()

export type IdempotentParameterMismatchException = z.infer<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const CreateDataQualityRulesetResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'A unique name for the data quality ruleset.' }),
    )
    .exactOptional(),
})

export type CreateDataQualityRulesetResponse = z.infer<
  typeof CreateDataQualityRulesetResponseSchema
>

export const DataQualityRulesetStringSchema = z.string().min(1).max(65536)

export type DataQualityRulesetString = z.infer<typeof DataQualityRulesetStringSchema>

export const DataQualityTargetTableSchema = z
  .object({
    TableName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the Glue table.' }),
    ),
    DatabaseName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the database where the Glue table exists.' }),
    ),
    CatalogId: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The catalog id where the Glue table exists.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an Glue table.' })

export type DataQualityTargetTable = z.infer<typeof DataQualityTargetTableSchema>

export const CreateDataQualityRulesetRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'A unique name for the data quality ruleset.' }),
  ),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'A description of the data quality ruleset.' }),
    )
    .exactOptional(),
  Ruleset: z.intersection(
    DataQualityRulesetStringSchema,
    z
      .any()
      .meta({
        description:
          'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
      }),
  ),
  Tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: 'A list of tags applied to the data quality ruleset.' }),
    )
    .exactOptional(),
  TargetTable: z
    .intersection(
      DataQualityTargetTableSchema,
      z.any().meta({ description: 'A target table associated with the data quality ruleset.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      HashStringSchema,
      z
        .any()
        .meta({
          description:
            'Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.',
        }),
    )
    .exactOptional(),
})

export type CreateDataQualityRulesetRequest = z.infer<typeof CreateDataQualityRulesetRequestSchema>

export const CreateDatabaseResponseSchema = z.object({})

export type CreateDatabaseResponse = z.infer<typeof CreateDatabaseResponseSchema>

export const URISchema = z.string().min(1).max(1024)

export type URI = z.infer<typeof URISchema>

export const DataLakePrincipalStringSchema = z.string().min(1).max(255)

export type DataLakePrincipalString = z.infer<typeof DataLakePrincipalStringSchema>

export const DataLakePrincipalSchema = z
  .object({
    DataLakePrincipalIdentifier: z
      .intersection(
        DataLakePrincipalStringSchema,
        z.any().meta({ description: 'An identifier for the Lake Formation principal.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Lake Formation principal.' })

export type DataLakePrincipal = z.infer<typeof DataLakePrincipalSchema>

export const PermissionSchema = z.enum([
  'ALL',
  'SELECT',
  'ALTER',
  'DROP',
  'DELETE',
  'INSERT',
  'CREATE_DATABASE',
  'CREATE_TABLE',
  'DATA_LOCATION_ACCESS',
])

export type Permission = z.infer<typeof PermissionSchema>

export const PermissionListSchema = z.array(PermissionSchema)

export type PermissionList = z.infer<typeof PermissionListSchema>

export const PrincipalPermissionsSchema = z
  .object({
    Principal: z
      .intersection(
        DataLakePrincipalSchema,
        z.any().meta({ description: 'The principal who is granted permissions.' }),
      )
      .exactOptional(),
    Permissions: z
      .intersection(
        PermissionListSchema,
        z.any().meta({ description: 'The permissions that are granted to the principal.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Permissions granted to a principal.' })

export type PrincipalPermissions = z.infer<typeof PrincipalPermissionsSchema>

export const PrincipalPermissionsListSchema = z.array(PrincipalPermissionsSchema)

export type PrincipalPermissionsList = z.infer<typeof PrincipalPermissionsListSchema>

export const DatabaseIdentifierSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z.any().meta({ description: 'The ID of the Data Catalog in which the database resides.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the catalog database.' }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'Region of the target database.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that describes a target database for resource linking.' })

export type DatabaseIdentifier = z.infer<typeof DatabaseIdentifierSchema>

export const FederationIdentifierSchema = z.string().min(1).max(512)

export type FederationIdentifier = z.infer<typeof FederationIdentifierSchema>

export const FederatedDatabaseSchema = z
  .object({
    Identifier: z
      .intersection(
        FederationIdentifierSchema,
        z.any().meta({ description: 'A unique identifier for the federated database.' }),
      )
      .exactOptional(),
    ConnectionName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the connection to the external metastore.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A database that points to an entity outside the Glue Data Catalog.' })

export type FederatedDatabase = z.infer<typeof FederatedDatabaseSchema>

export const DatabaseInputSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the database. For Hive compatibility, this is folded to lowercase when it is stored.',
        }),
    ),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A description of the database.' }),
      )
      .exactOptional(),
    LocationUri: z
      .intersection(
        URISchema,
        z.any().meta({ description: 'The location of the database (for example, an HDFS path). ' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>These key-value pairs define parameters and properties of the database.</p> <p>These key-value pairs define parameters and properties of the database.</p>',
          }),
      )
      .exactOptional(),
    CreateTableDefaultPermissions: z
      .intersection(
        PrincipalPermissionsListSchema,
        z
          .any()
          .meta({
            description:
              'Creates a set of default permissions on the table for principals. Used by Lake Formation. Not used in the normal course of Glue operations.',
          }),
      )
      .exactOptional(),
    TargetDatabase: z
      .intersection(
        DatabaseIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'A <code>DatabaseIdentifier</code> structure that describes a target database for resource linking.',
          }),
      )
      .exactOptional(),
    FederatedDatabase: z
      .intersection(
        FederatedDatabaseSchema,
        z
          .any()
          .meta({
            description:
              'A <code>FederatedDatabase</code> structure that references an entity outside the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure used to create or update a database.' })

export type DatabaseInput = z.infer<typeof DatabaseInputSchema>

export const CreateDatabaseRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog in which to create the database. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseInput: z.intersection(
    DatabaseInputSchema,
    z.any().meta({ description: 'The metadata for the database.' }),
  ),
  Tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: 'The tags you assign to the database.' }),
    )
    .exactOptional(),
})

export type CreateDatabaseRequest = z.infer<typeof CreateDatabaseRequestSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const FederatedResourceAlreadyExistsExceptionSchema = z.any()

export type FederatedResourceAlreadyExistsException = z.infer<
  typeof FederatedResourceAlreadyExistsExceptionSchema
>

export const CreateDevEndpointResponseSchema = z.object({
  EndpointName: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The name assigned to the new <code>DevEndpoint</code>.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The current status of the new <code>DevEndpoint</code>.' }),
    )
    .exactOptional(),
  SecurityGroupIds: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({ description: 'The security groups assigned to the new <code>DevEndpoint</code>.' }),
    )
    .exactOptional(),
  SubnetId: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The subnet ID assigned to the new <code>DevEndpoint</code>.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the role assigned to the new <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  YarnEndpointAddress: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description: 'The address of the YARN endpoint used by this <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  ZeppelinRemoteSparkInterpreterPort: z
    .intersection(
      IntegerValueSchema,
      z
        .any()
        .meta({ description: 'The Apache Zeppelin port for the remote Apache Spark interpreter.' }),
    )
    .exactOptional(),
  NumberOfNodes: z
    .intersection(
      IntegerValueSchema,
      z
        .any()
        .meta({
          description:
            'The number of Glue Data Processing Units (DPUs) allocated to this DevEndpoint.',
        }),
    )
    .exactOptional(),
  WorkerType: z
    .intersection(
      WorkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of predefined worker that is allocated to the development endpoint. May be a value of Standard, G.1X, or G.2X.',
        }),
    )
    .exactOptional(),
  GlueVersion: z
    .intersection(
      GlueVersionStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for running your ETL scripts on development endpoints. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p>',
        }),
    )
    .exactOptional(),
  NumberOfWorkers: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of workers of a defined <code>workerType</code> that are allocated to the development endpoint.',
        }),
    )
    .exactOptional(),
  AvailabilityZone: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services Availability Zone where this <code>DevEndpoint</code> is located.',
        }),
    )
    .exactOptional(),
  VpcId: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the virtual private cloud (VPC) used by this <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  ExtraPythonLibsS3Path: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The paths to one or more Python libraries in an S3 bucket that will be loaded in your <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  ExtraJarsS3Path: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'Path to one or more Java <code>.jar</code> files in an S3 bucket that will be loaded in your <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  FailureReason: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description: 'The reason for a current failure in this <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  SecurityConfiguration: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the <code>SecurityConfiguration</code> structure being used with this <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  CreatedTimestamp: z
    .intersection(
      TimestampValueSchema,
      z
        .any()
        .meta({
          description: 'The point in time at which this <code>DevEndpoint</code> was created.',
        }),
    )
    .exactOptional(),
  Arguments: z
    .intersection(
      MapValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>The map of arguments used to configure this <code>DevEndpoint</code>.</p> <p>Valid arguments are:</p> <ul> <li> <p> <code>"--enable-glue-datacatalog": ""</code> </p> </li> </ul> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateDevEndpointResponse = z.infer<typeof CreateDevEndpointResponseSchema>

export const CreateDevEndpointRequestSchema = z.object({
  EndpointName: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The name to be assigned to the new <code>DevEndpoint</code>.' }),
  ),
  RoleArn: z.intersection(
    RoleArnSchema,
    z.any().meta({ description: 'The IAM role for the <code>DevEndpoint</code>.' }),
  ),
  SecurityGroupIds: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'Security group IDs for the security groups to be used by the new <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  SubnetId: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The subnet ID for the new <code>DevEndpoint</code> to use.' }),
    )
    .exactOptional(),
  PublicKey: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The public key to be used by this <code>DevEndpoint</code> for authentication. This attribute is provided for backward compatibility because the recommended attribute to use is public keys.',
        }),
    )
    .exactOptional(),
  PublicKeys: z
    .intersection(
      PublicKeysListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of public keys to be used by the development endpoints for authentication. The use of this attribute is preferred over a single public key because the public keys allow you to have a different private key per client.</p> <note> <p>If you previously created an endpoint with a public key, you must remove that key to be able to set a list of public keys. Call the <code>UpdateDevEndpoint</code> API with the public key content in the <code>deletePublicKeys</code> attribute, and the list of new keys in the <code>addPublicKeys</code> attribute.</p> </note>',
        }),
    )
    .exactOptional(),
  NumberOfNodes: z
    .intersection(
      IntegerValueSchema,
      z
        .any()
        .meta({
          description:
            'The number of Glue Data Processing Units (DPUs) to allocate to this <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  WorkerType: z
    .intersection(
      WorkerTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of predefined worker that is allocated to the development endpoint. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPU, 16 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPU, 32 GB of memory, 128 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> </ul> <p>Known issue: when a development endpoint is created with the <code>G.2X</code> <code>WorkerType</code> configuration, the Spark drivers for the development endpoint will run on 4 vCPU, 16 GB of memory, and a 64 GB disk. </p>',
        }),
    )
    .exactOptional(),
  GlueVersion: z
    .intersection(
      GlueVersionStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for running your ETL scripts on development endpoints. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Development endpoints that are created without specifying a Glue version default to Glue 0.9.</p> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
        }),
    )
    .exactOptional(),
  NumberOfWorkers: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of workers of a defined <code>workerType</code> that are allocated to the development endpoint.</p> <p>The maximum number of workers you can define are 299 for <code>G.1X</code>, and 149 for <code>G.2X</code>. </p>',
        }),
    )
    .exactOptional(),
  ExtraPythonLibsS3Path: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The paths to one or more Python libraries in an Amazon S3 bucket that should be loaded in your <code>DevEndpoint</code>. Multiple values must be complete paths separated by a comma.</p> <note> <p>You can only use pure Python libraries with a <code>DevEndpoint</code>. Libraries that rely on C extensions, such as the <a href="http://pandas.pydata.org/">pandas</a> Python data analysis library, are not yet supported.</p> </note>',
        }),
    )
    .exactOptional(),
  ExtraJarsS3Path: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The path to one or more Java <code>.jar</code> files in an S3 bucket that should be loaded in your <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  SecurityConfiguration: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used with this <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z
        .any()
        .meta({
          description:
            'The tags to use with this DevEndpoint. You may use tags to limit access to the DevEndpoint. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
        }),
    )
    .exactOptional(),
  Arguments: z
    .intersection(
      MapValueSchema,
      z
        .any()
        .meta({
          description: 'A map of arguments used to configure the <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
})

export type CreateDevEndpointRequest = z.infer<typeof CreateDevEndpointRequestSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const CreateJobResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The unique name that was provided for this job definition.' }),
    )
    .exactOptional(),
})

export type CreateJobResponse = z.infer<typeof CreateJobResponseSchema>

export const CreateJobRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name you assign to this job definition. It must be unique in your account.',
      }),
  ),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'Description of the job being defined.' }),
    )
    .exactOptional(),
  LogUri: z
    .intersection(
      UriStringSchema,
      z.any().meta({ description: 'This field is reserved for future use.' }),
    )
    .exactOptional(),
  Role: z.intersection(
    RoleStringSchema,
    z
      .any()
      .meta({
        description:
          'The name or Amazon Resource Name (ARN) of the IAM role associated with this job.',
      }),
  ),
  ExecutionProperty: z
    .intersection(
      ExecutionPropertySchema,
      z
        .any()
        .meta({
          description:
            'An <code>ExecutionProperty</code> specifying the maximum number of concurrent runs allowed for this job.',
        }),
    )
    .exactOptional(),
  Command: z.intersection(
    JobCommandSchema,
    z.any().meta({ description: 'The <code>JobCommand</code> that runs this job.' }),
  ),
  DefaultArguments: z
    .intersection(
      GenericMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>The default arguments for every run of this job, specified as name-value pairs.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
        }),
    )
    .exactOptional(),
  NonOverridableArguments: z
    .intersection(
      GenericMapSchema,
      z
        .any()
        .meta({
          description:
            'Arguments for this job that are not overridden when providing job arguments in a job run, specified as name-value pairs.',
        }),
    )
    .exactOptional(),
  Connections: z
    .intersection(
      ConnectionsListSchema,
      z.any().meta({ description: 'The connections used for this job.' }),
    )
    .exactOptional(),
  MaxRetries: z
    .intersection(
      MaxRetriesSchema,
      z.any().meta({ description: 'The maximum number of times to retry this job if it fails.' }),
    )
    .exactOptional(),
  AllocatedCapacity: z
    .intersection(
      IntegerValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>This parameter is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this Job. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Timeout: z
    .intersection(
      TimeoutSchema,
      z
        .any()
        .meta({
          description:
            'The job timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
    )
    .exactOptional(),
  MaxCapacity: z
    .intersection(
      NullableDoubleSchema,
      z
        .any()
        .meta({
          description:
            '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  SecurityConfiguration: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used with this job.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z
        .any()
        .meta({
          description:
            'The tags to use with this job. You may use tags to limit access to the job. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
        }),
    )
    .exactOptional(),
  NotificationProperty: z
    .intersection(
      NotificationPropertySchema,
      z.any().meta({ description: 'Specifies configuration properties of a job notification.' }),
    )
    .exactOptional(),
  GlueVersion: z
    .intersection(
      GlueVersionStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
        }),
    )
    .exactOptional(),
  NumberOfWorkers: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
        }),
    )
    .exactOptional(),
  WorkerType: z
    .intersection(
      WorkerTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  CodeGenConfigurationNodes: z
    .intersection(
      CodeGenConfigurationNodesSchema,
      z
        .any()
        .meta({
          description:
            'The representation of a directed acyclic graph on which both the Glue Studio visual component and Glue Studio code generation is based.',
        }),
    )
    .exactOptional(),
  ExecutionClass: z
    .intersection(
      ExecutionClassSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
        }),
    )
    .exactOptional(),
  SourceControlDetails: z
    .intersection(
      SourceControlDetailsSchema,
      z
        .any()
        .meta({
          description:
            'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
        }),
    )
    .exactOptional(),
})

export type CreateJobRequest = z.infer<typeof CreateJobRequestSchema>

export const CreateMLTransformResponseSchema = z.object({
  TransformId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'A unique identifier that is generated for the transform.' }),
    )
    .exactOptional(),
})

export type CreateMLTransformResponse = z.infer<typeof CreateMLTransformResponseSchema>

export const GlueTablesSchema = z.array(GlueTableSchema).min(0).max(10)

export type GlueTables = z.infer<typeof GlueTablesSchema>

export const TransformTypeSchema = z.literal('FIND_MATCHES')

export type TransformType = z.infer<typeof TransformTypeSchema>

export const ColumnNameStringSchema = z.string().min(1).max(1024)

export type ColumnNameString = z.infer<typeof ColumnNameStringSchema>

export const FindMatchesParametersSchema = z
  .object({
    PrimaryKeyColumnName: z
      .intersection(
        ColumnNameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of a column that uniquely identifies rows in the source table. Used to help identify matching records.',
          }),
      )
      .exactOptional(),
    PrecisionRecallTradeoff: z
      .intersection(
        GenericBoundedDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value selected when tuning your transform for a balance between precision and recall. A value of 0.5 means no preference; a value of 1.0 means a bias purely for precision, and a value of 0.0 means a bias for recall. Because this is a tradeoff, choosing values close to 1.0 means very low recall, and choosing values close to 0.0 results in very low precision.</p> <p>The precision metric indicates how often your model is correct when it predicts a match. </p> <p>The recall metric indicates that for an actual match, how often your model predicts the match.</p>',
          }),
      )
      .exactOptional(),
    AccuracyCostTradeoff: z
      .intersection(
        GenericBoundedDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value that is selected when tuning your transform for a balance between accuracy and cost. A value of 0.5 means that the system balances accuracy and cost concerns. A value of 1.0 means a bias purely for accuracy, which typically results in a higher cost, sometimes substantially higher. A value of 0.0 means a bias purely for cost, which results in a less accurate <code>FindMatches</code> transform, sometimes with unacceptable accuracy.</p> <p>Accuracy measures how well the transform finds true positives and true negatives. Increasing accuracy requires more machine resources and cost. But it also results in increased recall. </p> <p>Cost measures how many compute resources, and thus money, are consumed to run the transform.</p>',
          }),
      )
      .exactOptional(),
    EnforceProvidedLabels: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value to switch on or off to force the output to match the provided labels from users. If the value is <code>True</code>, the <code>find matches</code> transform forces the output to match the provided labels. The results override the normal conflation results. If the value is <code>False</code>, the <code>find matches</code> transform does not ensure all the labels provided are respected, and the results rely on the trained model.</p> <p>Note that setting this value to true may increase the conflation execution time.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The parameters to configure the find matches transform.' })

export type FindMatchesParameters = z.infer<typeof FindMatchesParametersSchema>

export const TransformParametersSchema = z
  .object({
    TransformType: z.intersection(
      TransformTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of machine learning transform.</p> <p>For information about the types of machine learning transforms, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job-machine-learning-transform.html">Creating Machine Learning Transforms</a>.</p>',
        }),
    ),
    FindMatchesParameters: z
      .intersection(
        FindMatchesParametersSchema,
        z.any().meta({ description: 'The parameters for the find matches algorithm.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The algorithm-specific parameters that are associated with the machine learning transform.',
  })

export type TransformParameters = z.infer<typeof TransformParametersSchema>

export const MLUserDataEncryptionModeStringSchema = z.enum(['DISABLED', 'SSE-KMS'])

export type MLUserDataEncryptionModeString = z.infer<typeof MLUserDataEncryptionModeStringSchema>

export const MLUserDataEncryptionSchema = z
  .object({
    MlUserDataEncryptionMode: z.intersection(
      MLUserDataEncryptionModeStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The encryption mode applied to user data. Valid values are:</p> <ul> <li> <p>DISABLED: encryption is disabled</p> </li> <li> <p>SSEKMS: use of server-side encryption with Key Management Service (SSE-KMS) for user data stored in Amazon S3.</p> </li> </ul>',
        }),
    ),
    KmsKeyId: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The ID for the customer-provided KMS key.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The encryption-at-rest settings of the transform that apply to accessing user data.',
  })

export type MLUserDataEncryption = z.infer<typeof MLUserDataEncryptionSchema>

export const TransformEncryptionSchema = z
  .object({
    MlUserDataEncryption: z
      .intersection(
        MLUserDataEncryptionSchema,
        z
          .any()
          .meta({
            description:
              'An <code>MLUserDataEncryption</code> object containing the encryption mode and customer-provided KMS key ID.',
          }),
      )
      .exactOptional(),
    TaskRunSecurityConfigurationName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the security configuration.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.</p> <p>Additionally, imported labels and trained transforms can now be encrypted using a customer provided KMS key.</p>',
  })

export type TransformEncryption = z.infer<typeof TransformEncryptionSchema>

export const CreateMLTransformRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({ description: 'The unique name that you give the transform when you create it.' }),
  ),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z
        .any()
        .meta({
          description:
            'A description of the machine learning transform that is being defined. The default is an empty string.',
        }),
    )
    .exactOptional(),
  InputRecordTables: z.intersection(
    GlueTablesSchema,
    z.any().meta({ description: 'A list of Glue table definitions used by the transform.' }),
  ),
  Parameters: z.intersection(
    TransformParametersSchema,
    z
      .any()
      .meta({
        description:
          'The algorithmic parameters that are specific to the transform type used. Conditionally dependent on the transform type.',
      }),
  ),
  Role: z.intersection(
    RoleStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name or Amazon Resource Name (ARN) of the IAM role with the required permissions. The required permissions include both Glue service role permissions to Glue resources, and Amazon S3 permissions required by the transform. </p> <ul> <li> <p>This role needs Glue service role permissions to allow access to resources in Glue. See <a href="https://docs.aws.amazon.com/glue/latest/dg/attach-policy-iam-user.html">Attach a Policy to IAM Users That Access Glue</a>.</p> </li> <li> <p>This role needs permission to your Amazon Simple Storage Service (Amazon S3) sources, targets, temporary directory, scripts, and any libraries used by the task run for this transform.</p> </li> </ul>',
      }),
  ),
  GlueVersion: z
    .intersection(
      GlueVersionStringSchema,
      z
        .any()
        .meta({
          description:
            'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
        }),
    )
    .exactOptional(),
  MaxCapacity: z
    .intersection(
      NullableDoubleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
        }),
    )
    .exactOptional(),
  WorkerType: z
    .intersection(
      WorkerTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NumberOfWorkers: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of workers of a defined <code>workerType</code> that are allocated when this task runs.</p> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p>',
        }),
    )
    .exactOptional(),
  Timeout: z
    .intersection(
      TimeoutSchema,
      z
        .any()
        .meta({
          description:
            'The timeout of the task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
    )
    .exactOptional(),
  MaxRetries: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of times to retry a task for this transform after a task run fails.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z
        .any()
        .meta({
          description:
            'The tags to use with this machine learning transform. You may use tags to limit access to the machine learning transform. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide.',
        }),
    )
    .exactOptional(),
  TransformEncryption: z
    .intersection(
      TransformEncryptionSchema,
      z
        .any()
        .meta({
          description:
            'The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.',
        }),
    )
    .exactOptional(),
})

export type CreateMLTransformRequest = z.infer<typeof CreateMLTransformRequestSchema>

export const CreatePartitionResponseSchema = z.object({})

export type CreatePartitionResponse = z.infer<typeof CreatePartitionResponseSchema>

export const CreatePartitionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID of the catalog in which the partition is to be created.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the metadata database in which the partition is to be created.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the metadata table in which the partition is to be created.',
      }),
  ),
  PartitionInput: z.intersection(
    PartitionInputSchema,
    z
      .any()
      .meta({
        description:
          'A <code>PartitionInput</code> structure defining the partition to be created.',
      }),
  ),
})

export type CreatePartitionRequest = z.infer<typeof CreatePartitionRequestSchema>

export const CreatePartitionIndexResponseSchema = z.object({})

export type CreatePartitionIndexResponse = z.infer<typeof CreatePartitionIndexResponseSchema>

export const KeyListSchema = z.array(NameStringSchema).min(1)

export type KeyList = z.infer<typeof KeyListSchema>

export const PartitionIndexSchema = z
  .object({
    Keys: z.intersection(
      KeyListSchema,
      z.any().meta({ description: 'The keys for the partition index.' }),
    ),
    IndexName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the partition index.' }),
    ),
  })
  .meta({ description: 'A structure for a partition index.' })

export type PartitionIndex = z.infer<typeof PartitionIndexSchema>

export const CreatePartitionIndexRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z.any().meta({ description: 'The catalog ID where the table resides.' }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the name of a database in which you want to create a partition index.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: 'Specifies the name of a table in which you want to create a partition index.',
      }),
  ),
  PartitionIndex: z.intersection(
    PartitionIndexSchema,
    z
      .any()
      .meta({
        description:
          'Specifies a <code>PartitionIndex</code> structure to create a partition index in an existing table.',
      }),
  ),
})

export type CreatePartitionIndexRequest = z.infer<typeof CreatePartitionIndexRequestSchema>

export const CreateRegistryResponseSchema = z.object({
  RegistryArn: z
    .intersection(
      GlueResourceArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the newly created registry.' }),
    )
    .exactOptional(),
  RegistryName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name of the registry.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'A description of the registry.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsMapSchema, z.any().meta({ description: 'The tags for the registry.' }))
    .exactOptional(),
})

export type CreateRegistryResponse = z.infer<typeof CreateRegistryResponseSchema>

export const CreateRegistryInputSchema = z.object({
  RegistryName: z.intersection(
    SchemaRegistryNameStringSchema,
    z
      .any()
      .meta({
        description:
          'Name of the registry to be created of max length of 255, and may only contain letters, numbers, hyphen, underscore, dollar sign, or hash mark. No whitespace.',
      }),
  ),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z
        .any()
        .meta({
          description:
            'A description of the registry. If description is not provided, there will not be any default value for this.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Web Services tags that contain a key value pair and may be searched by console, command line, or API.',
        }),
    )
    .exactOptional(),
})

export type CreateRegistryInput = z.infer<typeof CreateRegistryInputSchema>

export const CompatibilitySchema = z.enum([
  'NONE',
  'DISABLED',
  'BACKWARD',
  'BACKWARD_ALL',
  'FORWARD',
  'FORWARD_ALL',
  'FULL',
  'FULL_ALL',
])

export type Compatibility = z.infer<typeof CompatibilitySchema>

export const SchemaCheckpointNumberSchema = z.int().min(1).max(100000)

export type SchemaCheckpointNumber = z.infer<typeof SchemaCheckpointNumberSchema>

export const SchemaStatusSchema = z.enum(['AVAILABLE', 'PENDING', 'DELETING'])

export type SchemaStatus = z.infer<typeof SchemaStatusSchema>

export const SchemaVersionStatusSchema = z.enum(['AVAILABLE', 'PENDING', 'FAILURE', 'DELETING'])

export type SchemaVersionStatus = z.infer<typeof SchemaVersionStatusSchema>

export const CreateSchemaResponseSchema = z.object({
  RegistryName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name of the registry.' }),
    )
    .exactOptional(),
  RegistryArn: z
    .intersection(
      GlueResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the registry.' }),
    )
    .exactOptional(),
  SchemaName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name of the schema.' }),
    )
    .exactOptional(),
  SchemaArn: z
    .intersection(
      GlueResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'A description of the schema if specified when created.' }),
    )
    .exactOptional(),
  DataFormat: z
    .intersection(
      DataFormatSchema,
      z
        .any()
        .meta({
          description:
            'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
        }),
    )
    .exactOptional(),
  Compatibility: z
    .intersection(
      CompatibilitySchema,
      z.any().meta({ description: 'The schema compatibility mode.' }),
    )
    .exactOptional(),
  SchemaCheckpoint: z
    .intersection(
      SchemaCheckpointNumberSchema,
      z
        .any()
        .meta({
          description:
            'The version number of the checkpoint (the last time the compatibility mode was changed).',
        }),
    )
    .exactOptional(),
  LatestSchemaVersion: z
    .intersection(
      VersionLongNumberSchema,
      z
        .any()
        .meta({
          description:
            'The latest version of the schema associated with the returned schema definition.',
        }),
    )
    .exactOptional(),
  NextSchemaVersion: z
    .intersection(
      VersionLongNumberSchema,
      z
        .any()
        .meta({
          description:
            'The next version of the schema associated with the returned schema definition.',
        }),
    )
    .exactOptional(),
  SchemaStatus: z
    .intersection(SchemaStatusSchema, z.any().meta({ description: 'The status of the schema. ' }))
    .exactOptional(),
  Tags: z
    .intersection(TagsMapSchema, z.any().meta({ description: 'The tags for the schema.' }))
    .exactOptional(),
  SchemaVersionId: z
    .intersection(
      SchemaVersionIdStringSchema,
      z.any().meta({ description: 'The unique identifier of the first schema version.' }),
    )
    .exactOptional(),
  SchemaVersionStatus: z
    .intersection(
      SchemaVersionStatusSchema,
      z.any().meta({ description: 'The status of the first schema version created.' }),
    )
    .exactOptional(),
})

export type CreateSchemaResponse = z.infer<typeof CreateSchemaResponseSchema>

export const RegistryIdSchema = z
  .object({
    RegistryName: z
      .intersection(
        SchemaRegistryNameStringSchema,
        z
          .any()
          .meta({
            description:
              'Name of the registry. Used only for lookup. One of <code>RegistryArn</code> or <code>RegistryName</code> has to be provided. ',
          }),
      )
      .exactOptional(),
    RegistryArn: z
      .intersection(
        GlueResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'Arn of the registry to be updated. One of <code>RegistryArn</code> or <code>RegistryName</code> has to be provided.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
  })

export type RegistryId = z.infer<typeof RegistryIdSchema>

export const CreateSchemaInputSchema = z.object({
  RegistryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            ' This is a wrapper shape to contain the registry identity fields. If this is not provided, the default registry will be used. The ARN format for the same will be: <code>arn:aws:glue:us-east-2:&lt;customer id&gt;:registry/default-registry:random-5-letter-id</code>.',
        }),
    )
    .exactOptional(),
  SchemaName: z.intersection(
    SchemaRegistryNameStringSchema,
    z
      .any()
      .meta({
        description:
          'Name of the schema to be created of max length of 255, and may only contain letters, numbers, hyphen, underscore, dollar sign, or hash mark. No whitespace.',
      }),
  ),
  DataFormat: z.intersection(
    DataFormatSchema,
    z
      .any()
      .meta({
        description:
          'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
      }),
  ),
  Compatibility: z
    .intersection(
      CompatibilitySchema,
      z
        .any()
        .meta({
          description:
            "<p>The compatibility mode of the schema. The possible values are:</p> <ul> <li> <p> <i>NONE</i>: No compatibility mode applies. You can use this choice in development scenarios or if you do not know the compatibility mode that you want to apply to schemas. Any new version added will be accepted without undergoing a compatibility check.</p> </li> <li> <p> <i>DISABLED</i>: This compatibility choice prevents versioning for a particular schema. You can use this choice to prevent future versioning of a schema.</p> </li> <li> <p> <i>BACKWARD</i>: This compatibility choice is recommended as it allows data receivers to read both the current and one previous schema version. This means that for instance, a new schema version cannot drop data fields or change the type of these fields, so they can't be read by readers using the previous version.</p> </li> <li> <p> <i>BACKWARD_ALL</i>: This compatibility choice allows data receivers to read both the current and all previous schema versions. You can use this choice when you need to delete fields or add optional fields, and check compatibility against all previous schema versions. </p> </li> <li> <p> <i>FORWARD</i>: This compatibility choice allows data receivers to read both the current and one next schema version, but not necessarily later versions. You can use this choice when you need to add fields or delete optional fields, but only check compatibility against the last schema version.</p> </li> <li> <p> <i>FORWARD_ALL</i>: This compatibility choice allows data receivers to read written by producers of any new registered schema. You can use this choice when you need to add fields or delete optional fields, and check compatibility against all previous schema versions.</p> </li> <li> <p> <i>FULL</i>: This compatibility choice allows data receivers to read data written by producers using the previous or next version of the schema, but not necessarily earlier or later versions. You can use this choice when you need to add or remove optional fields, but only check compatibility against the last schema version.</p> </li> <li> <p> <i>FULL_ALL</i>: This compatibility choice allows data receivers to read data written by producers using all previous schema versions. You can use this choice when you need to add or remove optional fields, and check compatibility against all previous schema versions.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z
        .any()
        .meta({
          description:
            'An optional description of the schema. If description is not provided, there will not be any automatic default value for this.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Web Services tags that contain a key value pair and may be searched by console, command line, or API. If specified, follows the Amazon Web Services tags-on-create pattern.',
        }),
    )
    .exactOptional(),
  SchemaDefinition: z
    .intersection(
      SchemaDefinitionStringSchema,
      z
        .any()
        .meta({
          description:
            'The schema definition using the <code>DataFormat</code> setting for <code>SchemaName</code>.',
        }),
    )
    .exactOptional(),
})

export type CreateSchemaInput = z.infer<typeof CreateSchemaInputSchema>

export const PythonScriptSchema = z.string()

export type PythonScript = z.infer<typeof PythonScriptSchema>

export const ScalaCodeSchema = z.string()

export type ScalaCode = z.infer<typeof ScalaCodeSchema>

export const CreateScriptResponseSchema = z.object({
  PythonScript: z
    .intersection(
      PythonScriptSchema,
      z.any().meta({ description: 'The Python script generated from the DAG.' }),
    )
    .exactOptional(),
  ScalaCode: z
    .intersection(
      ScalaCodeSchema,
      z.any().meta({ description: 'The Scala code generated from the DAG.' }),
    )
    .exactOptional(),
})

export type CreateScriptResponse = z.infer<typeof CreateScriptResponseSchema>

export const CodeGenIdentifierSchema = z
  .string()
  .regex(/[A-Za-z_][A-Za-z0-9_]*/)
  .min(1)
  .max(255)

export type CodeGenIdentifier = z.infer<typeof CodeGenIdentifierSchema>

export const CodeGenNodeTypeSchema = z.string()

export type CodeGenNodeType = z.infer<typeof CodeGenNodeTypeSchema>

export const CodeGenArgNameSchema = z.string()

export type CodeGenArgName = z.infer<typeof CodeGenArgNameSchema>

export const CodeGenArgValueSchema = z.string()

export type CodeGenArgValue = z.infer<typeof CodeGenArgValueSchema>

export const CodeGenNodeArgSchema = z
  .object({
    Name: z.intersection(
      CodeGenArgNameSchema,
      z.any().meta({ description: 'The name of the argument or property.' }),
    ),
    Value: z.intersection(
      CodeGenArgValueSchema,
      z.any().meta({ description: 'The value of the argument or property.' }),
    ),
    Param: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'True if the value is used as a parameter.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An argument or property of a node.' })

export type CodeGenNodeArg = z.infer<typeof CodeGenNodeArgSchema>

export const CodeGenNodeArgsSchema = z.array(CodeGenNodeArgSchema).min(0).max(50)

export type CodeGenNodeArgs = z.infer<typeof CodeGenNodeArgsSchema>

export const CodeGenNodeSchema = z
  .object({
    Id: z.intersection(
      CodeGenIdentifierSchema,
      z.any().meta({ description: "A node identifier that is unique within the node's graph." }),
    ),
    NodeType: z.intersection(
      CodeGenNodeTypeSchema,
      z.any().meta({ description: 'The type of node that this is.' }),
    ),
    Args: z.intersection(
      CodeGenNodeArgsSchema,
      z.any().meta({ description: 'Properties of the node, in the form of name-value pairs.' }),
    ),
    LineNumber: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The line number of the node.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents a node in a directed acyclic graph (DAG)' })

export type CodeGenNode = z.infer<typeof CodeGenNodeSchema>

export const DagNodesSchema = z.array(CodeGenNodeSchema)

export type DagNodes = z.infer<typeof DagNodesSchema>

export const CodeGenEdgeSchema = z
  .object({
    Source: z.intersection(
      CodeGenIdentifierSchema,
      z.any().meta({ description: 'The ID of the node at which the edge starts.' }),
    ),
    Target: z.intersection(
      CodeGenIdentifierSchema,
      z.any().meta({ description: 'The ID of the node at which the edge ends.' }),
    ),
    TargetParameter: z
      .intersection(CodeGenArgNameSchema, z.any().meta({ description: 'The target of the edge.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents a directional edge in a directed acyclic graph (DAG).' })

export type CodeGenEdge = z.infer<typeof CodeGenEdgeSchema>

export const DagEdgesSchema = z.array(CodeGenEdgeSchema)

export type DagEdges = z.infer<typeof DagEdgesSchema>

export const LanguageSchema = z.enum(['PYTHON', 'SCALA'])

export type Language = z.infer<typeof LanguageSchema>

export const CreateScriptRequestSchema = z.object({
  DagNodes: z
    .intersection(DagNodesSchema, z.any().meta({ description: 'A list of the nodes in the DAG.' }))
    .exactOptional(),
  DagEdges: z
    .intersection(DagEdgesSchema, z.any().meta({ description: 'A list of the edges in the DAG.' }))
    .exactOptional(),
  Language: z
    .intersection(
      LanguageSchema,
      z.any().meta({ description: 'The programming language of the resulting code from the DAG.' }),
    )
    .exactOptional(),
})

export type CreateScriptRequest = z.infer<typeof CreateScriptRequestSchema>

export const CreateSecurityConfigurationResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name assigned to the new security configuration.' }),
    )
    .exactOptional(),
  CreatedTimestamp: z
    .intersection(
      TimestampValueSchema,
      z
        .any()
        .meta({ description: 'The time at which the new security configuration was created.' }),
    )
    .exactOptional(),
})

export type CreateSecurityConfigurationResponse = z.infer<
  typeof CreateSecurityConfigurationResponseSchema
>

export const S3EncryptionModeSchema = z.enum(['DISABLED', 'SSE-KMS', 'SSE-S3'])

export type S3EncryptionMode = z.infer<typeof S3EncryptionModeSchema>

export const KmsKeyArnSchema = z.string().regex(/arn:aws:kms:.*/)

export type KmsKeyArn = z.infer<typeof KmsKeyArnSchema>

export const S3EncryptionSchema = z
  .object({
    S3EncryptionMode: z
      .intersection(
        S3EncryptionModeSchema,
        z.any().meta({ description: 'The encryption mode to use for Amazon S3 data.' }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the KMS key to be used to encrypt the data.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies how Amazon Simple Storage Service (Amazon S3) data should be encrypted.',
  })

export type S3Encryption = z.infer<typeof S3EncryptionSchema>

export const S3EncryptionListSchema = z.array(S3EncryptionSchema)

export type S3EncryptionList = z.infer<typeof S3EncryptionListSchema>

export const CloudWatchEncryptionModeSchema = z.enum(['DISABLED', 'SSE-KMS'])

export type CloudWatchEncryptionMode = z.infer<typeof CloudWatchEncryptionModeSchema>

export const CloudWatchEncryptionSchema = z
  .object({
    CloudWatchEncryptionMode: z
      .intersection(
        CloudWatchEncryptionModeSchema,
        z.any().meta({ description: 'The encryption mode to use for CloudWatch data.' }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the KMS key to be used to encrypt the data.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies how Amazon CloudWatch data should be encrypted.' })

export type CloudWatchEncryption = z.infer<typeof CloudWatchEncryptionSchema>

export const JobBookmarksEncryptionModeSchema = z.enum(['DISABLED', 'CSE-KMS'])

export type JobBookmarksEncryptionMode = z.infer<typeof JobBookmarksEncryptionModeSchema>

export const JobBookmarksEncryptionSchema = z
  .object({
    JobBookmarksEncryptionMode: z
      .intersection(
        JobBookmarksEncryptionModeSchema,
        z.any().meta({ description: 'The encryption mode to use for job bookmarks data.' }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the KMS key to be used to encrypt the data.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies how job bookmark data should be encrypted.' })

export type JobBookmarksEncryption = z.infer<typeof JobBookmarksEncryptionSchema>

export const EncryptionConfigurationSchema = z
  .object({
    S3Encryption: z
      .intersection(
        S3EncryptionListSchema,
        z
          .any()
          .meta({
            description:
              'The encryption configuration for Amazon Simple Storage Service (Amazon S3) data.',
          }),
      )
      .exactOptional(),
    CloudWatchEncryption: z
      .intersection(
        CloudWatchEncryptionSchema,
        z.any().meta({ description: 'The encryption configuration for Amazon CloudWatch.' }),
      )
      .exactOptional(),
    JobBookmarksEncryption: z
      .intersection(
        JobBookmarksEncryptionSchema,
        z.any().meta({ description: 'The encryption configuration for job bookmarks.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an encryption configuration.' })

export type EncryptionConfiguration = z.infer<typeof EncryptionConfigurationSchema>

export const CreateSecurityConfigurationRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name for the new security configuration.' }),
  ),
  EncryptionConfiguration: z.intersection(
    EncryptionConfigurationSchema,
    z
      .any()
      .meta({ description: 'The encryption configuration for the new security configuration.' }),
  ),
})

export type CreateSecurityConfigurationRequest = z.infer<
  typeof CreateSecurityConfigurationRequestSchema
>

export const SessionStatusSchema = z.enum([
  'PROVISIONING',
  'READY',
  'FAILED',
  'TIMEOUT',
  'STOPPING',
  'STOPPED',
])

export type SessionStatus = z.infer<typeof SessionStatusSchema>

export const OrchestrationRoleArnSchema = z
  .string()
  .regex(/arn:aws[^:]*:iam::[0-9]*:role\/.+/)
  .min(20)
  .max(2048)

export type OrchestrationRoleArn = z.infer<typeof OrchestrationRoleArnSchema>

export const SessionCommandSchema = z
  .object({
    Name: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the name of the SessionCommand. Can be 'glueetl' or 'gluestreaming'.",
          }),
      )
      .exactOptional(),
    PythonVersion: z
      .intersection(
        PythonVersionStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Python version. The Python version indicates the version supported for jobs of type Spark.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The <code>SessionCommand</code> that runs the job.' })

export type SessionCommand = z.infer<typeof SessionCommandSchema>

export const OrchestrationArgumentsValueSchema = z.string().min(0).max(4096)

export type OrchestrationArgumentsValue = z.infer<typeof OrchestrationArgumentsValueSchema>

export const OrchestrationArgumentsMapSchema = z.record(
  z.string(),
  OrchestrationArgumentsValueSchema,
)

export type OrchestrationArgumentsMap = z.infer<typeof OrchestrationArgumentsMapSchema>

export const DoubleValueSchema = z.number()

export type DoubleValue = z.infer<typeof DoubleValueSchema>

export const SessionSchema = z
  .object({
    Id: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The ID of the session.' }))
      .exactOptional(),
    CreatedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The time and date when the session was created.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(SessionStatusSchema, z.any().meta({ description: 'The session status. ' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'The error message displayed during the session.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'The description of the session.' }),
      )
      .exactOptional(),
    Role: z
      .intersection(
        OrchestrationRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The name or Amazon Resource Name (ARN) of the IAM role associated with the Session.',
          }),
      )
      .exactOptional(),
    Command: z
      .intersection(
        SessionCommandSchema,
        z.any().meta({ description: 'The command object.See SessionCommand.' }),
      )
      .exactOptional(),
    DefaultArguments: z
      .intersection(
        OrchestrationArgumentsMapSchema,
        z.any().meta({ description: 'A map array of key-value pairs. Max is 75 pairs. ' }),
      )
      .exactOptional(),
    Connections: z
      .intersection(
        ConnectionsListSchema,
        z.any().meta({ description: 'The number of connections used for the session.' }),
      )
      .exactOptional(),
    Progress: z
      .intersection(
        DoubleValueSchema,
        z.any().meta({ description: 'The code execution progress of the session.' }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The number of Glue data processing units (DPUs) that can be allocated when the job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB memory. ',
          }),
      )
      .exactOptional(),
    SecurityConfiguration: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the SecurityConfiguration structure to be used with the session.',
          }),
      )
      .exactOptional(),
    GlueVersion: z
      .intersection(
        GlueVersionStringSchema,
        z
          .any()
          .meta({
            description:
              'The Glue version determines the versions of Apache Spark and Python that Glue supports. The GlueVersion must be greater than 2.0.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The period in which a remote Spark runtime environment is running.' })

export type Session = z.infer<typeof SessionSchema>

export const CreateSessionResponseSchema = z.object({
  Session: z
    .intersection(
      SessionSchema,
      z.any().meta({ description: 'Returns the session object in the response.' }),
    )
    .exactOptional(),
})

export type CreateSessionResponse = z.infer<typeof CreateSessionResponseSchema>

export const CreateSessionRequestSchema = z
  .object({
    Id: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The ID of the session request. ' }),
    ),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'The description of the session. ' }),
      )
      .exactOptional(),
    Role: z.intersection(
      OrchestrationRoleArnSchema,
      z.any().meta({ description: 'The IAM Role ARN ' }),
    ),
    Command: z.intersection(
      SessionCommandSchema,
      z.any().meta({ description: 'The <code>SessionCommand</code> that runs the job. ' }),
    ),
    Timeout: z
      .intersection(
        TimeoutSchema,
        z
          .any()
          .meta({
            description:
              ' The number of minutes before session times out. Default for Spark ETL jobs is 48 hours (2880 minutes), the maximum session lifetime for this job type. Consult the documentation for other job types. ',
          }),
      )
      .exactOptional(),
    IdleTimeout: z
      .intersection(
        TimeoutSchema,
        z
          .any()
          .meta({
            description:
              ' The number of minutes when idle before session times out. Default for Spark ETL jobs is value of Timeout. Consult the documentation for other job types. ',
          }),
      )
      .exactOptional(),
    DefaultArguments: z
      .intersection(
        OrchestrationArgumentsMapSchema,
        z.any().meta({ description: 'A map array of key-value pairs. Max is 75 pairs. ' }),
      )
      .exactOptional(),
    Connections: z
      .intersection(
        ConnectionsListSchema,
        z.any().meta({ description: 'The number of connections to use for the session. ' }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The number of Glue data processing units (DPUs) that can be allocated when the job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB memory. ',
          }),
      )
      .exactOptional(),
    NumberOfWorkers: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of workers of a defined <code>WorkerType</code> to use for the session. ',
          }),
      )
      .exactOptional(),
    WorkerType: z
      .intersection(
        WorkerTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, or G.8X for Spark jobs. Accepts the value Z.2X for Ray notebooks.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SecurityConfiguration: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the SecurityConfiguration structure to be used with the session ',
          }),
      )
      .exactOptional(),
    GlueVersion: z
      .intersection(
        GlueVersionStringSchema,
        z
          .any()
          .meta({
            description:
              'The Glue version determines the versions of Apache Spark and Python that Glue supports. The GlueVersion must be greater than 2.0. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsMapSchema,
        z
          .any()
          .meta({ description: 'The map of key value pairs (tags) belonging to the session.' }),
      )
      .exactOptional(),
    RequestOrigin: z
      .intersection(
        OrchestrationNameStringSchema,
        z.any().meta({ description: 'The origin of the request. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to create a new session.' })

export type CreateSessionRequest = z.infer<typeof CreateSessionRequestSchema>

export const CreateTableResponseSchema = z.object({})

export type CreateTableResponse = z.infer<typeof CreateTableResponseSchema>

export const NonNegativeIntegerSchema = z.int().min(0)

export type NonNegativeInteger = z.infer<typeof NonNegativeIntegerSchema>

export const ViewTextStringSchema = z.string().max(409600)

export type ViewTextString = z.infer<typeof ViewTextStringSchema>

export const TableTypeStringSchema = z.string().max(255)

export type TableTypeString = z.infer<typeof TableTypeStringSchema>

export const TableIdentifierSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z.any().meta({ description: 'The ID of the Data Catalog in which the table resides.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description: 'The name of the catalog database that contains the target table.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the target table.' }),
      )
      .exactOptional(),
    Region: z
      .intersection(NameStringSchema, z.any().meta({ description: 'Region of the target table.' }))
      .exactOptional(),
  })
  .meta({ description: 'A structure that describes a target table for resource linking.' })

export type TableIdentifier = z.infer<typeof TableIdentifierSchema>

export const TableInputSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The table name. For Hive compatibility, this is folded to lowercase when it is stored.',
        }),
    ),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A description of the table.' }),
      )
      .exactOptional(),
    Owner: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The table owner. Included for Apache Hive compatibility. Not used in the normal course of Glue operations.',
          }),
      )
      .exactOptional(),
    LastAccessTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that the table was accessed.' }),
      )
      .exactOptional(),
    LastAnalyzedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The last time that column statistics were computed for this table.',
          }),
      )
      .exactOptional(),
    Retention: z
      .intersection(
        NonNegativeIntegerSchema,
        z.any().meta({ description: 'The retention time for this table.' }),
      )
      .exactOptional(),
    StorageDescriptor: z
      .intersection(
        StorageDescriptorSchema,
        z
          .any()
          .meta({
            description:
              'A storage descriptor containing information about the physical storage of this table.',
          }),
      )
      .exactOptional(),
    PartitionKeys: z
      .intersection(
        ColumnListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of columns by which the table is partitioned. Only primitive types are supported as partition keys.</p> <p>When you create a table used by Amazon Athena, and you do not specify any <code>partitionKeys</code>, you must at least set the value of <code>partitionKeys</code> to an empty list. For example:</p> <p> <code>"PartitionKeys": []</code> </p>',
          }),
      )
      .exactOptional(),
    ViewOriginalText: z
      .intersection(
        ViewTextStringSchema,
        z
          .any()
          .meta({
            description:
              'Included for Apache Hive compatibility. Not used in the normal course of Glue operations. If the table is a <code>VIRTUAL_VIEW</code>, certain Athena configuration encoded in base64.',
          }),
      )
      .exactOptional(),
    ViewExpandedText: z
      .intersection(
        ViewTextStringSchema,
        z
          .any()
          .meta({
            description:
              'Included for Apache Hive compatibility. Not used in the normal course of Glue operations.',
          }),
      )
      .exactOptional(),
    TableType: z
      .intersection(
        TableTypeStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of this table. Glue will create tables with the <code>EXTERNAL_TABLE</code> type. Other services, such as Athena, may create tables with additional table types. </p> <p>Glue related table types:</p> <dl> <dt>EXTERNAL_TABLE</dt> <dd> <p>Hive compatible attribute - indicates a non-Hive managed table.</p> </dd> <dt>GOVERNED</dt> <dd> <p>Used by Lake Formation. The Glue Data Catalog understands <code>GOVERNED</code>.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z
          .any()
          .meta({
            description: 'These key-value pairs define properties associated with the table.',
          }),
      )
      .exactOptional(),
    TargetTable: z
      .intersection(
        TableIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'A <code>TableIdentifier</code> structure that describes a target table for resource linking.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure used to define a table.' })

export type TableInput = z.infer<typeof TableInputSchema>

export const PartitionIndexListSchema = z.array(PartitionIndexSchema).max(3)

export type PartitionIndexList = z.infer<typeof PartitionIndexListSchema>

export const MetadataOperationSchema = z.literal('CREATE')

export type MetadataOperation = z.infer<typeof MetadataOperationSchema>

export const IcebergInputSchema = z
  .object({
    MetadataOperation: z.intersection(
      MetadataOperationSchema,
      z
        .any()
        .meta({
          description: 'A required metadata operation. Can only be set to <code>CREATE</code>.',
        }),
    ),
    Version: z
      .intersection(
        VersionStringSchema,
        z.any().meta({ description: 'The table version for the Iceberg table. Defaults to 2.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure that defines an Apache Iceberg metadata table to create in the catalog.',
  })

export type IcebergInput = z.infer<typeof IcebergInputSchema>

export const OpenTableFormatInputSchema = z
  .object({
    IcebergInput: z
      .intersection(
        IcebergInputSchema,
        z
          .any()
          .meta({
            description:
              'Specifies an <code>IcebergInput</code> structure that defines an Apache Iceberg metadata table.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure representing an open format table.' })

export type OpenTableFormatInput = z.infer<typeof OpenTableFormatInputSchema>

export const CreateTableRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog in which to create the <code>Table</code>. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The catalog database in which to create the new table. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  TableInput: z.intersection(
    TableInputSchema,
    z
      .any()
      .meta({
        description:
          'The <code>TableInput</code> object that defines the metadata table to create in the catalog.',
      }),
  ),
  PartitionIndexes: z
    .intersection(
      PartitionIndexListSchema,
      z
        .any()
        .meta({
          description:
            'A list of partition indexes, <code>PartitionIndex</code> structures, to create in the table.',
        }),
    )
    .exactOptional(),
  TransactionId: z
    .intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'The ID of the transaction.' }),
    )
    .exactOptional(),
  OpenTableFormatInput: z
    .intersection(
      OpenTableFormatInputSchema,
      z
        .any()
        .meta({
          description:
            'Specifies an <code>OpenTableFormatInput</code> structure when creating an open format table.',
        }),
    )
    .exactOptional(),
})

export type CreateTableRequest = z.infer<typeof CreateTableRequestSchema>

export const CreateTriggerResponseSchema = z.object({
  Name: z
    .intersection(NameStringSchema, z.any().meta({ description: 'The name of the trigger.' }))
    .exactOptional(),
})

export type CreateTriggerResponse = z.infer<typeof CreateTriggerResponseSchema>

export const CreateTriggerRequestSchema = z.object({
  Name: z.intersection(NameStringSchema, z.any().meta({ description: 'The name of the trigger.' })),
  WorkflowName: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the workflow associated with the trigger.' }),
    )
    .exactOptional(),
  Type: z.intersection(
    TriggerTypeSchema,
    z.any().meta({ description: 'The type of the new trigger.' }),
  ),
  Schedule: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.</p> <p>This field is required when the trigger type is SCHEDULED.</p>',
        }),
    )
    .exactOptional(),
  Predicate: z
    .intersection(
      PredicateSchema,
      z
        .any()
        .meta({
          description:
            '<p>A predicate to specify when the new trigger should fire.</p> <p>This field is required when the trigger type is <code>CONDITIONAL</code>.</p>',
        }),
    )
    .exactOptional(),
  Actions: z.intersection(
    ActionListSchema,
    z.any().meta({ description: 'The actions initiated by this trigger when it fires.' }),
  ),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'A description of the new trigger.' }),
    )
    .exactOptional(),
  StartOnCreation: z
    .intersection(
      BooleanValueSchema,
      z
        .any()
        .meta({
          description:
            'Set to <code>true</code> to start <code>SCHEDULED</code> and <code>CONDITIONAL</code> triggers when created. True is not supported for <code>ON_DEMAND</code> triggers.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z
        .any()
        .meta({
          description:
            'The tags to use with this trigger. You may use tags to limit access to the trigger. For more information about tags in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a> in the developer guide. ',
        }),
    )
    .exactOptional(),
  EventBatchingCondition: z
    .intersection(
      EventBatchingConditionSchema,
      z
        .any()
        .meta({
          description:
            'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
        }),
    )
    .exactOptional(),
})

export type CreateTriggerRequest = z.infer<typeof CreateTriggerRequestSchema>

export const CreateUserDefinedFunctionResponseSchema = z.object({})

export type CreateUserDefinedFunctionResponse = z.infer<
  typeof CreateUserDefinedFunctionResponseSchema
>

export const PrincipalTypeSchema = z.enum(['USER', 'ROLE', 'GROUP'])

export type PrincipalType = z.infer<typeof PrincipalTypeSchema>

export const ResourceTypeSchema = z.enum(['JAR', 'FILE', 'ARCHIVE'])

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ResourceUriSchema = z
  .object({
    ResourceType: z
      .intersection(ResourceTypeSchema, z.any().meta({ description: 'The type of the resource.' }))
      .exactOptional(),
    Uri: z
      .intersection(URISchema, z.any().meta({ description: 'The URI for accessing the resource.' }))
      .exactOptional(),
  })
  .meta({ description: 'The URIs for function resources.' })

export type ResourceUri = z.infer<typeof ResourceUriSchema>

export const ResourceUriListSchema = z.array(ResourceUriSchema).min(0).max(1000)

export type ResourceUriList = z.infer<typeof ResourceUriListSchema>

export const UserDefinedFunctionInputSchema = z
  .object({
    FunctionName: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of the function.' }))
      .exactOptional(),
    ClassName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The Java class that contains the function code.' }),
      )
      .exactOptional(),
    OwnerName: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The owner of the function.' }))
      .exactOptional(),
    OwnerType: z
      .intersection(PrincipalTypeSchema, z.any().meta({ description: 'The owner type.' }))
      .exactOptional(),
    ResourceUris: z
      .intersection(
        ResourceUriListSchema,
        z.any().meta({ description: 'The resource URIs for the function.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure used to create or update a user-defined function.' })

export type UserDefinedFunctionInput = z.infer<typeof UserDefinedFunctionInputSchema>

export const CreateUserDefinedFunctionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog in which to create the function. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({ description: 'The name of the catalog database in which to create the function.' }),
  ),
  FunctionInput: z.intersection(
    UserDefinedFunctionInputSchema,
    z
      .any()
      .meta({
        description:
          'A <code>FunctionInput</code> object that defines the function to create in the Data Catalog.',
      }),
  ),
})

export type CreateUserDefinedFunctionRequest = z.infer<
  typeof CreateUserDefinedFunctionRequestSchema
>

export const CreateWorkflowResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description: 'The name of the workflow which was provided as part of the request.',
        }),
    )
    .exactOptional(),
})

export type CreateWorkflowResponse = z.infer<typeof CreateWorkflowResponseSchema>

export const CreateWorkflowRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name to be assigned to the workflow. It should be unique within your account.',
      }),
  ),
  Description: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'A description of the workflow.' }),
    )
    .exactOptional(),
  DefaultRunProperties: z
    .intersection(
      WorkflowRunPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'A collection of properties to be used as part of each execution of the workflow.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: 'The tags to be used with this workflow.' }),
    )
    .exactOptional(),
  MaxConcurrentRuns: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.',
        }),
    )
    .exactOptional(),
})

export type CreateWorkflowRequest = z.infer<typeof CreateWorkflowRequestSchema>

export const DeleteBlueprintResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'Returns the name of the blueprint that was deleted.' }),
    )
    .exactOptional(),
})

export type DeleteBlueprintResponse = z.infer<typeof DeleteBlueprintResponseSchema>

export const DeleteBlueprintRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the blueprint to delete.' }),
  ),
})

export type DeleteBlueprintRequest = z.infer<typeof DeleteBlueprintRequestSchema>

export const DeleteClassifierResponseSchema = z.object({})

export type DeleteClassifierResponse = z.infer<typeof DeleteClassifierResponseSchema>

export const DeleteClassifierRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the classifier to remove.' }),
  ),
})

export type DeleteClassifierRequest = z.infer<typeof DeleteClassifierRequestSchema>

export const DeleteColumnStatisticsForPartitionResponseSchema = z.object({})

export type DeleteColumnStatisticsForPartitionResponse = z.infer<
  typeof DeleteColumnStatisticsForPartitionResponseSchema
>

export const DeleteColumnStatisticsForPartitionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the catalog database where the partitions reside.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: "The name of the partitions' table." }),
  ),
  PartitionValues: z.intersection(
    ValueStringListSchema,
    z.any().meta({ description: 'A list of partition values identifying the partition.' }),
  ),
  ColumnName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the column.' }),
  ),
})

export type DeleteColumnStatisticsForPartitionRequest = z.infer<
  typeof DeleteColumnStatisticsForPartitionRequestSchema
>

export const DeleteColumnStatisticsForTableResponseSchema = z.object({})

export type DeleteColumnStatisticsForTableResponse = z.infer<
  typeof DeleteColumnStatisticsForTableResponseSchema
>

export const DeleteColumnStatisticsForTableRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the catalog database where the partitions reside.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: "The name of the partitions' table." }),
  ),
  ColumnName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the column.' }),
  ),
})

export type DeleteColumnStatisticsForTableRequest = z.infer<
  typeof DeleteColumnStatisticsForTableRequestSchema
>

export const DeleteConnectionResponseSchema = z.object({})

export type DeleteConnectionResponse = z.infer<typeof DeleteConnectionResponseSchema>

export const DeleteConnectionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  ConnectionName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the connection to delete.' }),
  ),
})

export type DeleteConnectionRequest = z.infer<typeof DeleteConnectionRequestSchema>

export const DeleteCrawlerResponseSchema = z.object({})

export type DeleteCrawlerResponse = z.infer<typeof DeleteCrawlerResponseSchema>

export const DeleteCrawlerRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the crawler to remove.' }),
  ),
})

export type DeleteCrawlerRequest = z.infer<typeof DeleteCrawlerRequestSchema>

export const CrawlerRunningExceptionSchema = z.any()

export type CrawlerRunningException = z.infer<typeof CrawlerRunningExceptionSchema>

export const SchedulerTransitioningExceptionSchema = z.any()

export type SchedulerTransitioningException = z.infer<typeof SchedulerTransitioningExceptionSchema>

export const DeleteCustomEntityTypeResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the custom pattern you deleted.' }),
    )
    .exactOptional(),
})

export type DeleteCustomEntityTypeResponse = z.infer<typeof DeleteCustomEntityTypeResponseSchema>

export const DeleteCustomEntityTypeRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the custom pattern that you want to delete.' }),
  ),
})

export type DeleteCustomEntityTypeRequest = z.infer<typeof DeleteCustomEntityTypeRequestSchema>

export const DeleteDataQualityRulesetResponseSchema = z.object({})

export type DeleteDataQualityRulesetResponse = z.infer<
  typeof DeleteDataQualityRulesetResponseSchema
>

export const DeleteDataQualityRulesetRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'A name for the data quality ruleset.' }),
  ),
})

export type DeleteDataQualityRulesetRequest = z.infer<typeof DeleteDataQualityRulesetRequestSchema>

export const DeleteDatabaseResponseSchema = z.object({})

export type DeleteDatabaseResponse = z.infer<typeof DeleteDatabaseResponseSchema>

export const DeleteDatabaseRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog in which the database resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  Name: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the database to delete. For Hive compatibility, this must be all lowercase.',
      }),
  ),
})

export type DeleteDatabaseRequest = z.infer<typeof DeleteDatabaseRequestSchema>

export const DeleteDevEndpointResponseSchema = z.object({})

export type DeleteDevEndpointResponse = z.infer<typeof DeleteDevEndpointResponseSchema>

export const DeleteDevEndpointRequestSchema = z.object({
  EndpointName: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The name of the <code>DevEndpoint</code>.' }),
  ),
})

export type DeleteDevEndpointRequest = z.infer<typeof DeleteDevEndpointRequestSchema>

export const DeleteJobResponseSchema = z.object({
  JobName: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the job definition that was deleted.' }),
    )
    .exactOptional(),
})

export type DeleteJobResponse = z.infer<typeof DeleteJobResponseSchema>

export const DeleteJobRequestSchema = z.object({
  JobName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the job definition to delete.' }),
  ),
})

export type DeleteJobRequest = z.infer<typeof DeleteJobRequestSchema>

export const DeleteMLTransformResponseSchema = z.object({
  TransformId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique identifier of the transform that was deleted.' }),
    )
    .exactOptional(),
})

export type DeleteMLTransformResponse = z.infer<typeof DeleteMLTransformResponseSchema>

export const DeleteMLTransformRequestSchema = z.object({
  TransformId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'The unique identifier of the transform to delete.' }),
  ),
})

export type DeleteMLTransformRequest = z.infer<typeof DeleteMLTransformRequestSchema>

export const DeletePartitionResponseSchema = z.object({})

export type DeletePartitionResponse = z.infer<typeof DeletePartitionResponseSchema>

export const DeletePartitionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the partition to be deleted resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the catalog database in which the table in question resides.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({ description: 'The name of the table that contains the partition to be deleted.' }),
  ),
  PartitionValues: z.intersection(
    ValueStringListSchema,
    z.any().meta({ description: 'The values that define the partition.' }),
  ),
})

export type DeletePartitionRequest = z.infer<typeof DeletePartitionRequestSchema>

export const DeletePartitionIndexResponseSchema = z.object({})

export type DeletePartitionIndexResponse = z.infer<typeof DeletePartitionIndexResponseSchema>

export const DeletePartitionIndexRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z.any().meta({ description: 'The catalog ID where the table resides.' }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the name of a database from which you want to delete a partition index.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the name of a table from which you want to delete a partition index.',
      }),
  ),
  IndexName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the partition index to be deleted.' }),
  ),
})

export type DeletePartitionIndexRequest = z.infer<typeof DeletePartitionIndexRequestSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const RegistryStatusSchema = z.enum(['AVAILABLE', 'DELETING'])

export type RegistryStatus = z.infer<typeof RegistryStatusSchema>

export const DeleteRegistryResponseSchema = z.object({
  RegistryName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name of the registry being deleted.' }),
    )
    .exactOptional(),
  RegistryArn: z
    .intersection(
      GlueResourceArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the registry being deleted.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      RegistryStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the registry. A successful operation will return the <code>Deleting</code> status.',
        }),
    )
    .exactOptional(),
})

export type DeleteRegistryResponse = z.infer<typeof DeleteRegistryResponseSchema>

export const DeleteRegistryInputSchema = z.object({
  RegistryId: z.intersection(
    RegistryIdSchema,
    z
      .any()
      .meta({
        description:
          'This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
      }),
  ),
})

export type DeleteRegistryInput = z.infer<typeof DeleteRegistryInputSchema>

export const DeleteResourcePolicyResponseSchema = z.object({})

export type DeleteResourcePolicyResponse = z.infer<typeof DeleteResourcePolicyResponseSchema>

export const DeleteResourcePolicyRequestSchema = z.object({
  PolicyHashCondition: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The hash value returned when this policy was set.' }),
    )
    .exactOptional(),
  ResourceArn: z
    .intersection(
      GlueResourceArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the Glue resource for the resource policy to be deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteResourcePolicyRequest = z.infer<typeof DeleteResourcePolicyRequestSchema>

export const ConditionCheckFailureExceptionSchema = z.any()

export type ConditionCheckFailureException = z.infer<typeof ConditionCheckFailureExceptionSchema>

export const DeleteSchemaResponseSchema = z.object({
  SchemaArn: z
    .intersection(
      GlueResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schema being deleted.' }),
    )
    .exactOptional(),
  SchemaName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name of the schema being deleted.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(SchemaStatusSchema, z.any().meta({ description: 'The status of the schema.' }))
    .exactOptional(),
})

export type DeleteSchemaResponse = z.infer<typeof DeleteSchemaResponseSchema>

export const DeleteSchemaInputSchema = z.object({
  SchemaId: z.intersection(
    SchemaIdSchema,
    z
      .any()
      .meta({
        description:
          'This is a wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
      }),
  ),
})

export type DeleteSchemaInput = z.infer<typeof DeleteSchemaInputSchema>

export const ErrorCodeStringSchema = z.string()

export type ErrorCodeString = z.infer<typeof ErrorCodeStringSchema>

export const ErrorMessageStringSchema = z.string()

export type ErrorMessageString = z.infer<typeof ErrorMessageStringSchema>

export const ErrorDetailsSchema = z
  .object({
    ErrorCode: z
      .intersection(
        ErrorCodeStringSchema,
        z.any().meta({ description: 'The error code for an error.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageStringSchema,
        z.any().meta({ description: 'The error message for an error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object containing error details.' })

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const SchemaVersionErrorItemSchema = z
  .object({
    VersionNumber: z
      .intersection(
        VersionLongNumberSchema,
        z.any().meta({ description: 'The version number of the schema.' }),
      )
      .exactOptional(),
    ErrorDetails: z
      .intersection(
        ErrorDetailsSchema,
        z.any().meta({ description: 'The details of the error for the schema version.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object that contains the error details for an operation on a schema version.',
  })

export type SchemaVersionErrorItem = z.infer<typeof SchemaVersionErrorItemSchema>

export const SchemaVersionErrorListSchema = z.array(SchemaVersionErrorItemSchema)

export type SchemaVersionErrorList = z.infer<typeof SchemaVersionErrorListSchema>

export const DeleteSchemaVersionsResponseSchema = z.object({
  SchemaVersionErrors: z
    .intersection(
      SchemaVersionErrorListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>SchemaVersionErrorItem</code> objects, each containing an error and schema version.',
        }),
    )
    .exactOptional(),
})

export type DeleteSchemaVersionsResponse = z.infer<typeof DeleteSchemaVersionsResponseSchema>

export const VersionsStringSchema = z
  .string()
  .regex(/[1-9][0-9]*|[1-9][0-9]*-[1-9][0-9]*/)
  .min(1)
  .max(100000)

export type VersionsString = z.infer<typeof VersionsStringSchema>

export const DeleteSchemaVersionsInputSchema = z.object({
  SchemaId: z.intersection(
    SchemaIdSchema,
    z
      .any()
      .meta({
        description:
          'This is a wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
      }),
  ),
  Versions: z.intersection(
    VersionsStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>A version range may be supplied which may be of the format:</p> <ul> <li> <p>a single version number, 5</p> </li> <li> <p>a range, 5-8 : deletes versions 5, 6, 7, 8</p> </li> </ul>',
      }),
  ),
})

export type DeleteSchemaVersionsInput = z.infer<typeof DeleteSchemaVersionsInputSchema>

export const DeleteSecurityConfigurationResponseSchema = z.object({})

export type DeleteSecurityConfigurationResponse = z.infer<
  typeof DeleteSecurityConfigurationResponseSchema
>

export const DeleteSecurityConfigurationRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the security configuration to delete.' }),
  ),
})

export type DeleteSecurityConfigurationRequest = z.infer<
  typeof DeleteSecurityConfigurationRequestSchema
>

export const DeleteSessionResponseSchema = z.object({
  Id: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'Returns the ID of the deleted session.' }),
    )
    .exactOptional(),
})

export type DeleteSessionResponse = z.infer<typeof DeleteSessionResponseSchema>

export const DeleteSessionRequestSchema = z.object({
  Id: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The ID of the session to be deleted.' }),
  ),
  RequestOrigin: z
    .intersection(
      OrchestrationNameStringSchema,
      z.any().meta({ description: 'The name of the origin of the delete session request.' }),
    )
    .exactOptional(),
})

export type DeleteSessionRequest = z.infer<typeof DeleteSessionRequestSchema>

export const DeleteTableResponseSchema = z.object({})

export type DeleteTableResponse = z.infer<typeof DeleteTableResponseSchema>

export const DeleteTableRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the catalog database in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  Name: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the table to be deleted. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  TransactionId: z
    .intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'The transaction ID at which to delete the table contents.' }),
    )
    .exactOptional(),
})

export type DeleteTableRequest = z.infer<typeof DeleteTableRequestSchema>

export const DeleteTableVersionResponseSchema = z.object({})

export type DeleteTableVersionResponse = z.infer<typeof DeleteTableVersionResponseSchema>

export const DeleteTableVersionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the table. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  VersionId: z.intersection(
    VersionStringSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the table version to be deleted. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1.',
      }),
  ),
})

export type DeleteTableVersionRequest = z.infer<typeof DeleteTableVersionRequestSchema>

export const DeleteTriggerResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the trigger that was deleted.' }),
    )
    .exactOptional(),
})

export type DeleteTriggerResponse = z.infer<typeof DeleteTriggerResponseSchema>

export const DeleteTriggerRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the trigger to delete.' }),
  ),
})

export type DeleteTriggerRequest = z.infer<typeof DeleteTriggerRequestSchema>

export const DeleteUserDefinedFunctionResponseSchema = z.object({})

export type DeleteUserDefinedFunctionResponse = z.infer<
  typeof DeleteUserDefinedFunctionResponseSchema
>

export const DeleteUserDefinedFunctionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the function to be deleted is located. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({ description: 'The name of the catalog database where the function is located.' }),
  ),
  FunctionName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the function definition to be deleted.' }),
  ),
})

export type DeleteUserDefinedFunctionRequest = z.infer<
  typeof DeleteUserDefinedFunctionRequestSchema
>

export const DeleteWorkflowResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'Name of the workflow specified in input.' }),
    )
    .exactOptional(),
})

export type DeleteWorkflowResponse = z.infer<typeof DeleteWorkflowResponseSchema>

export const DeleteWorkflowRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the workflow to be deleted.' }),
  ),
})

export type DeleteWorkflowRequest = z.infer<typeof DeleteWorkflowRequestSchema>

export const GetBlueprintResponseSchema = z.object({
  Blueprint: z
    .intersection(
      BlueprintSchema,
      z.any().meta({ description: 'Returns a <code>Blueprint</code> object.' }),
    )
    .exactOptional(),
})

export type GetBlueprintResponse = z.infer<typeof GetBlueprintResponseSchema>

export const GetBlueprintRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the blueprint.' }),
  ),
  IncludeBlueprint: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description: 'Specifies whether or not to include the blueprint in the response.',
        }),
    )
    .exactOptional(),
  IncludeParameterSpec: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({ description: 'Specifies whether or not to include the parameter specification.' }),
    )
    .exactOptional(),
})

export type GetBlueprintRequest = z.infer<typeof GetBlueprintRequestSchema>

export const BlueprintRunStateSchema = z.enum(['RUNNING', 'SUCCEEDED', 'FAILED', 'ROLLING_BACK'])

export type BlueprintRunState = z.infer<typeof BlueprintRunStateSchema>

export const MessageStringSchema = z.string()

export type MessageString = z.infer<typeof MessageStringSchema>

export const BlueprintParametersSchema = z.string().min(1).max(131072)

export type BlueprintParameters = z.infer<typeof BlueprintParametersSchema>

export const OrchestrationIAMRoleArnSchema = z
  .string()
  .regex(/arn:aws[^:]*:iam::[0-9]*:role\/.+/)
  .min(1)
  .max(1024)

export type OrchestrationIAMRoleArn = z.infer<typeof OrchestrationIAMRoleArnSchema>

export const BlueprintRunSchema = z
  .object({
    BlueprintName: z
      .intersection(
        OrchestrationNameStringSchema,
        z.any().meta({ description: 'The name of the blueprint.' }),
      )
      .exactOptional(),
    RunId: z
      .intersection(
        IdStringSchema,
        z.any().meta({ description: 'The run ID for this blueprint run.' }),
      )
      .exactOptional(),
    WorkflowName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of a workflow that is created as a result of a successful blueprint run. If a blueprint run has an error, there will not be a workflow created.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        BlueprintRunStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the blueprint run. Possible values are:</p> <ul> <li> <p>Running — The blueprint run is in progress.</p> </li> <li> <p>Succeeded — The blueprint run completed successfully.</p> </li> <li> <p>Failed — The blueprint run failed and rollback is complete.</p> </li> <li> <p>Rolling Back — The blueprint run failed and rollback is in progress.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    StartedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The date and time that the blueprint run started.' }),
      )
      .exactOptional(),
    CompletedOn: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The date and time that the blueprint run completed.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        MessageStringSchema,
        z
          .any()
          .meta({ description: 'Indicates any errors that are seen while running the blueprint.' }),
      )
      .exactOptional(),
    RollbackErrorMessage: z
      .intersection(
        MessageStringSchema,
        z
          .any()
          .meta({
            description:
              'If there are any errors while creating the entities of a workflow, we try to roll back the created entities until that point and delete them. This attribute indicates the errors seen while trying to delete the entities that are created.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        BlueprintParametersSchema,
        z
          .any()
          .meta({
            description:
              'The blueprint parameters as a string. You will have to provide a value for each key that is required from the parameter spec that is defined in the <code>Blueprint$ParameterSpec</code>.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        OrchestrationIAMRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The role ARN. This role will be assumed by the Glue service and will be used to create the workflow and other entities of a workflow.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a blueprint run.' })

export type BlueprintRun = z.infer<typeof BlueprintRunSchema>

export const GetBlueprintRunResponseSchema = z.object({
  BlueprintRun: z
    .intersection(
      BlueprintRunSchema,
      z.any().meta({ description: 'Returns a <code>BlueprintRun</code> object.' }),
    )
    .exactOptional(),
})

export type GetBlueprintRunResponse = z.infer<typeof GetBlueprintRunResponseSchema>

export const GetBlueprintRunRequestSchema = z.object({
  BlueprintName: z.intersection(
    OrchestrationNameStringSchema,
    z.any().meta({ description: 'The name of the blueprint.' }),
  ),
  RunId: z.intersection(
    IdStringSchema,
    z.any().meta({ description: 'The run ID for the blueprint run you want to retrieve.' }),
  ),
})

export type GetBlueprintRunRequest = z.infer<typeof GetBlueprintRunRequestSchema>

export const BlueprintRunsSchema = z.array(BlueprintRunSchema)

export type BlueprintRuns = z.infer<typeof BlueprintRunsSchema>

export const GetBlueprintRunsResponseSchema = z.object({
  BlueprintRuns: z
    .intersection(
      BlueprintRunsSchema,
      z.any().meta({ description: 'Returns a list of <code>BlueprintRun</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if not all blueprint runs have been returned.',
        }),
    )
    .exactOptional(),
})

export type GetBlueprintRunsResponse = z.infer<typeof GetBlueprintRunsResponseSchema>

export const PageSizeSchema = z.int().min(1).max(1000)

export type PageSize = z.infer<typeof PageSizeSchema>

export const GetBlueprintRunsRequestSchema = z.object({
  BlueprintName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the blueprint.' }),
  ),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation request.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of a list to return.' }),
    )
    .exactOptional(),
})

export type GetBlueprintRunsRequest = z.infer<typeof GetBlueprintRunsRequestSchema>

export const CatalogImportStatusSchema = z
  .object({
    ImportCompleted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>True</code> if the migration has completed, or <code>False</code> otherwise.',
          }),
      )
      .exactOptional(),
    ImportTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the migration was started.' }),
      )
      .exactOptional(),
    ImportedBy: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the person who initiated the migration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure containing migration status information.' })

export type CatalogImportStatus = z.infer<typeof CatalogImportStatusSchema>

export const GetCatalogImportStatusResponseSchema = z.object({
  ImportStatus: z
    .intersection(
      CatalogImportStatusSchema,
      z.any().meta({ description: 'The status of the specified catalog migration.' }),
    )
    .exactOptional(),
})

export type GetCatalogImportStatusResponse = z.infer<typeof GetCatalogImportStatusResponseSchema>

export const GetCatalogImportStatusRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the catalog to migrate. Currently, this should be the Amazon Web Services account ID.',
        }),
    )
    .exactOptional(),
})

export type GetCatalogImportStatusRequest = z.infer<typeof GetCatalogImportStatusRequestSchema>

export const GrokClassifierSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the classifier.' }),
    ),
    Classification: z.intersection(
      ClassificationSchema,
      z
        .any()
        .meta({
          description:
            'An identifier of the data format that the classifier matches, such as Twitter, JSON, Omniture logs, and so on.',
        }),
    ),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this classifier was registered.' }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this classifier was last updated.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        VersionIdSchema,
        z.any().meta({ description: 'The version of this classifier.' }),
      )
      .exactOptional(),
    GrokPattern: z.intersection(
      GrokPatternSchema,
      z
        .any()
        .meta({
          description:
            'The grok pattern applied to a data store by this classifier. For more information, see built-in patterns in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html">Writing Custom Classifiers</a>.',
        }),
    ),
    CustomPatterns: z
      .intersection(
        CustomPatternsSchema,
        z
          .any()
          .meta({
            description:
              'Optional custom grok patterns defined by this classifier. For more information, see custom patterns in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html">Writing Custom Classifiers</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A classifier that uses <code>grok</code> patterns.' })

export type GrokClassifier = z.infer<typeof GrokClassifierSchema>

export const XMLClassifierSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the classifier.' }),
    ),
    Classification: z.intersection(
      ClassificationSchema,
      z
        .any()
        .meta({ description: 'An identifier of the data format that the classifier matches.' }),
    ),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this classifier was registered.' }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this classifier was last updated.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        VersionIdSchema,
        z.any().meta({ description: 'The version of this classifier.' }),
      )
      .exactOptional(),
    RowTag: z
      .intersection(
        RowTagSchema,
        z
          .any()
          .meta({
            description:
              'The XML tag designating the element that contains each record in an XML document being parsed. This can\'t identify a self-closing element (closed by <code>/&gt;</code>). An empty row element that contains only attributes can be parsed as long as it ends with a closing tag (for example, <code>&lt;row item_a="A" item_b="B"&gt;&lt;/row&gt;</code> is okay, but <code>&lt;row item_a="A" item_b="B" /&gt;</code> is not).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A classifier for <code>XML</code> content.' })

export type XMLClassifier = z.infer<typeof XMLClassifierSchema>

export const JsonClassifierSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the classifier.' }),
    ),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this classifier was registered.' }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this classifier was last updated.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        VersionIdSchema,
        z.any().meta({ description: 'The version of this classifier.' }),
      )
      .exactOptional(),
    JsonPath: z.intersection(
      JsonPathSchema,
      z
        .any()
        .meta({
          description:
            'A <code>JsonPath</code> string defining the JSON data for the classifier to classify. Glue supports a subset of JsonPath, as described in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html#custom-classifier-json">Writing JsonPath Custom Classifiers</a>.',
        }),
    ),
  })
  .meta({ description: 'A classifier for <code>JSON</code> content.' })

export type JsonClassifier = z.infer<typeof JsonClassifierSchema>

export const CsvClassifierSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the classifier.' }),
    ),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this classifier was registered.' }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this classifier was last updated.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        VersionIdSchema,
        z.any().meta({ description: 'The version of this classifier.' }),
      )
      .exactOptional(),
    Delimiter: z
      .intersection(
        CsvColumnDelimiterSchema,
        z
          .any()
          .meta({
            description: 'A custom symbol to denote what separates each column entry in the row.',
          }),
      )
      .exactOptional(),
    QuoteSymbol: z
      .intersection(
        CsvQuoteSymbolSchema,
        z
          .any()
          .meta({
            description:
              'A custom symbol to denote what combines content into a single column value. It must be different from the column delimiter.',
          }),
      )
      .exactOptional(),
    ContainsHeader: z
      .intersection(
        CsvHeaderOptionSchema,
        z.any().meta({ description: 'Indicates whether the CSV file contains a header.' }),
      )
      .exactOptional(),
    Header: z
      .intersection(
        CsvHeaderSchema,
        z.any().meta({ description: 'A list of strings representing column names.' }),
      )
      .exactOptional(),
    DisableValueTrimming: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies not to trim values before identifying the type of column values. The default value is <code>true</code>.',
          }),
      )
      .exactOptional(),
    AllowSingleColumn: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({ description: 'Enables the processing of files that contain only one column.' }),
      )
      .exactOptional(),
    CustomDatatypeConfigured: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'Enables the custom datatype to be configured.' }),
      )
      .exactOptional(),
    CustomDatatypes: z
      .intersection(
        CustomDatatypesSchema,
        z
          .any()
          .meta({
            description:
              'A list of custom datatypes including "BINARY", "BOOLEAN", "DATE", "DECIMAL", "DOUBLE", "FLOAT", "INT", "LONG", "SHORT", "STRING", "TIMESTAMP".',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A classifier for custom <code>CSV</code> content.' })

export type CsvClassifier = z.infer<typeof CsvClassifierSchema>

export const ClassifierSchema = z
  .object({
    GrokClassifier: z
      .intersection(
        GrokClassifierSchema,
        z.any().meta({ description: 'A classifier that uses <code>grok</code>.' }),
      )
      .exactOptional(),
    XMLClassifier: z
      .intersection(
        XMLClassifierSchema,
        z.any().meta({ description: 'A classifier for XML content.' }),
      )
      .exactOptional(),
    JsonClassifier: z
      .intersection(
        JsonClassifierSchema,
        z.any().meta({ description: 'A classifier for JSON content.' }),
      )
      .exactOptional(),
    CsvClassifier: z
      .intersection(
        CsvClassifierSchema,
        z.any().meta({ description: 'A classifier for comma-separated values (CSV).' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Classifiers are triggered during a crawl task. A classifier checks whether a given file is in a format it can handle. If it is, the classifier creates a schema in the form of a <code>StructType</code> object that matches that data format.</p> <p>You can use the standard classifiers that Glue provides, or you can write your own classifiers to best categorize your data sources and specify the appropriate schemas to use for them. A classifier can be a <code>grok</code> classifier, an <code>XML</code> classifier, a <code>JSON</code> classifier, or a custom <code>CSV</code> classifier, as specified in one of the fields in the <code>Classifier</code> object.</p>',
  })

export type Classifier = z.infer<typeof ClassifierSchema>

export const GetClassifierResponseSchema = z.object({
  Classifier: z
    .intersection(ClassifierSchema, z.any().meta({ description: 'The requested classifier.' }))
    .exactOptional(),
})

export type GetClassifierResponse = z.infer<typeof GetClassifierResponseSchema>

export const GetClassifierRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the classifier to retrieve.' }),
  ),
})

export type GetClassifierRequest = z.infer<typeof GetClassifierRequestSchema>

export const ClassifierListSchema = z.array(ClassifierSchema)

export type ClassifierList = z.infer<typeof ClassifierListSchema>

export const TokenSchema = z.string()

export type Token = z.infer<typeof TokenSchema>

export const GetClassifiersResponseSchema = z.object({
  Classifiers: z
    .intersection(
      ClassifierListSchema,
      z.any().meta({ description: 'The requested list of classifier objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(TokenSchema, z.any().meta({ description: 'A continuation token.' }))
    .exactOptional(),
})

export type GetClassifiersResponse = z.infer<typeof GetClassifiersResponseSchema>

export const GetClassifiersRequestSchema = z.object({
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The size of the list to return (optional).' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(TokenSchema, z.any().meta({ description: 'An optional continuation token.' }))
    .exactOptional(),
})

export type GetClassifiersRequest = z.infer<typeof GetClassifiersRequestSchema>

export const TypeStringSchema = z.string().min(0).max(20000)

export type TypeString = z.infer<typeof TypeStringSchema>

export const ColumnStatisticsTypeSchema = z.enum([
  'BOOLEAN',
  'DATE',
  'DECIMAL',
  'DOUBLE',
  'LONG',
  'STRING',
  'BINARY',
])

export type ColumnStatisticsType = z.infer<typeof ColumnStatisticsTypeSchema>

export const NonNegativeLongSchema = z.int().min(0)

export type NonNegativeLong = z.infer<typeof NonNegativeLongSchema>

export const BooleanColumnStatisticsDataSchema = z
  .object({
    NumberOfTrues: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of true values in the column.' }),
    ),
    NumberOfFalses: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of false values in the column.' }),
    ),
    NumberOfNulls: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of null values in the column.' }),
    ),
  })
  .meta({ description: 'Defines column statistics supported for Boolean data columns.' })

export type BooleanColumnStatisticsData = z.infer<typeof BooleanColumnStatisticsDataSchema>

export const DateColumnStatisticsDataSchema = z
  .object({
    MinimumValue: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The lowest value in the column.' }),
      )
      .exactOptional(),
    MaximumValue: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The highest value in the column.' }),
      )
      .exactOptional(),
    NumberOfNulls: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of null values in the column.' }),
    ),
    NumberOfDistinctValues: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of distinct values in a column.' }),
    ),
  })
  .meta({ description: 'Defines column statistics supported for timestamp data columns.' })

export type DateColumnStatisticsData = z.infer<typeof DateColumnStatisticsDataSchema>

export const BlobSchema = z.string()

export type Blob = z.infer<typeof BlobSchema>

export const DecimalNumberSchema = z
  .object({
    UnscaledValue: z.intersection(
      BlobSchema,
      z.any().meta({ description: 'The unscaled numeric value.' }),
    ),
    Scale: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The scale that determines where the decimal point falls in the unscaled value.',
        }),
    ),
  })
  .meta({ description: 'Contains a numeric value in decimal format.' })

export type DecimalNumber = z.infer<typeof DecimalNumberSchema>

export const DecimalColumnStatisticsDataSchema = z
  .object({
    MinimumValue: z
      .intersection(
        DecimalNumberSchema,
        z.any().meta({ description: 'The lowest value in the column.' }),
      )
      .exactOptional(),
    MaximumValue: z
      .intersection(
        DecimalNumberSchema,
        z.any().meta({ description: 'The highest value in the column.' }),
      )
      .exactOptional(),
    NumberOfNulls: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of null values in the column.' }),
    ),
    NumberOfDistinctValues: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of distinct values in a column.' }),
    ),
  })
  .meta({ description: 'Defines column statistics supported for fixed-point number data columns.' })

export type DecimalColumnStatisticsData = z.infer<typeof DecimalColumnStatisticsDataSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const DoubleColumnStatisticsDataSchema = z
  .object({
    MinimumValue: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The lowest value in the column.' }))
      .exactOptional(),
    MaximumValue: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The highest value in the column.' }))
      .exactOptional(),
    NumberOfNulls: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of null values in the column.' }),
    ),
    NumberOfDistinctValues: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of distinct values in a column.' }),
    ),
  })
  .meta({
    description: 'Defines column statistics supported for floating-point number data columns.',
  })

export type DoubleColumnStatisticsData = z.infer<typeof DoubleColumnStatisticsDataSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const LongColumnStatisticsDataSchema = z
  .object({
    MinimumValue: z
      .intersection(LongSchema, z.any().meta({ description: 'The lowest value in the column.' }))
      .exactOptional(),
    MaximumValue: z
      .intersection(LongSchema, z.any().meta({ description: 'The highest value in the column.' }))
      .exactOptional(),
    NumberOfNulls: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of null values in the column.' }),
    ),
    NumberOfDistinctValues: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of distinct values in a column.' }),
    ),
  })
  .meta({ description: 'Defines column statistics supported for integer data columns.' })

export type LongColumnStatisticsData = z.infer<typeof LongColumnStatisticsDataSchema>

export const NonNegativeDoubleSchema = z.number().min(0)

export type NonNegativeDouble = z.infer<typeof NonNegativeDoubleSchema>

export const StringColumnStatisticsDataSchema = z
  .object({
    MaximumLength: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The size of the longest string in the column.' }),
    ),
    AverageLength: z.intersection(
      NonNegativeDoubleSchema,
      z.any().meta({ description: 'The average string length in the column.' }),
    ),
    NumberOfNulls: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of null values in the column.' }),
    ),
    NumberOfDistinctValues: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of distinct values in a column.' }),
    ),
  })
  .meta({ description: 'Defines column statistics supported for character sequence data values.' })

export type StringColumnStatisticsData = z.infer<typeof StringColumnStatisticsDataSchema>

export const BinaryColumnStatisticsDataSchema = z
  .object({
    MaximumLength: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The size of the longest bit sequence in the column.' }),
    ),
    AverageLength: z.intersection(
      NonNegativeDoubleSchema,
      z.any().meta({ description: 'The average bit sequence length in the column.' }),
    ),
    NumberOfNulls: z.intersection(
      NonNegativeLongSchema,
      z.any().meta({ description: 'The number of null values in the column.' }),
    ),
  })
  .meta({ description: 'Defines column statistics supported for bit sequence data values.' })

export type BinaryColumnStatisticsData = z.infer<typeof BinaryColumnStatisticsDataSchema>

export const ColumnStatisticsDataSchema = z
  .object({
    Type: z.intersection(
      ColumnStatisticsTypeSchema,
      z.any().meta({ description: 'The type of column statistics data.' }),
    ),
    BooleanColumnStatisticsData: z
      .intersection(
        BooleanColumnStatisticsDataSchema,
        z.any().meta({ description: 'Boolean column statistics data.' }),
      )
      .exactOptional(),
    DateColumnStatisticsData: z
      .intersection(
        DateColumnStatisticsDataSchema,
        z.any().meta({ description: 'Date column statistics data.' }),
      )
      .exactOptional(),
    DecimalColumnStatisticsData: z
      .intersection(
        DecimalColumnStatisticsDataSchema,
        z
          .any()
          .meta({
            description:
              " Decimal column statistics data. UnscaledValues within are Base64-encoded binary objects storing big-endian, two's complement representations of the decimal's unscaled value. ",
          }),
      )
      .exactOptional(),
    DoubleColumnStatisticsData: z
      .intersection(
        DoubleColumnStatisticsDataSchema,
        z.any().meta({ description: 'Double column statistics data.' }),
      )
      .exactOptional(),
    LongColumnStatisticsData: z
      .intersection(
        LongColumnStatisticsDataSchema,
        z.any().meta({ description: 'Long column statistics data.' }),
      )
      .exactOptional(),
    StringColumnStatisticsData: z
      .intersection(
        StringColumnStatisticsDataSchema,
        z.any().meta({ description: 'String column statistics data.' }),
      )
      .exactOptional(),
    BinaryColumnStatisticsData: z
      .intersection(
        BinaryColumnStatisticsDataSchema,
        z.any().meta({ description: 'Binary column statistics data.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the individual types of column statistics data. Only one data object should be set and indicated by the <code>Type</code> attribute.',
  })

export type ColumnStatisticsData = z.infer<typeof ColumnStatisticsDataSchema>

export const ColumnStatisticsSchema = z
  .object({
    ColumnName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'Name of column which statistics belong to.' }),
    ),
    ColumnType: z.intersection(
      TypeStringSchema,
      z.any().meta({ description: 'The data type of the column.' }),
    ),
    AnalyzedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of when column statistics were generated.' }),
    ),
    StatisticsData: z.intersection(
      ColumnStatisticsDataSchema,
      z
        .any()
        .meta({
          description:
            'A <code>ColumnStatisticData</code> object that contains the statistics data values.',
        }),
    ),
  })
  .meta({
    description: 'Represents the generated column-level statistics for a table or partition.',
  })

export type ColumnStatistics = z.infer<typeof ColumnStatisticsSchema>

export const ColumnStatisticsListSchema = z.array(ColumnStatisticsSchema)

export type ColumnStatisticsList = z.infer<typeof ColumnStatisticsListSchema>

export const ColumnErrorSchema = z
  .object({
    ColumnName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the column that failed.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        ErrorDetailSchema,
        z
          .any()
          .meta({
            description: 'An error message with the reason for the failure of an operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates a column name that failed and the reason for failure.' })

export type ColumnError = z.infer<typeof ColumnErrorSchema>

export const ColumnErrorsSchema = z.array(ColumnErrorSchema)

export type ColumnErrors = z.infer<typeof ColumnErrorsSchema>

export const GetColumnStatisticsForPartitionResponseSchema = z.object({
  ColumnStatisticsList: z
    .intersection(
      ColumnStatisticsListSchema,
      z.any().meta({ description: 'List of ColumnStatistics that failed to be retrieved.' }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      ColumnErrorsSchema,
      z.any().meta({ description: 'Error occurred during retrieving column statistics data.' }),
    )
    .exactOptional(),
})

export type GetColumnStatisticsForPartitionResponse = z.infer<
  typeof GetColumnStatisticsForPartitionResponseSchema
>

export const GetColumnNamesListSchema = z.array(NameStringSchema).min(0).max(100)

export type GetColumnNamesList = z.infer<typeof GetColumnNamesListSchema>

export const GetColumnStatisticsForPartitionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the catalog database where the partitions reside.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: "The name of the partitions' table." }),
  ),
  PartitionValues: z.intersection(
    ValueStringListSchema,
    z.any().meta({ description: 'A list of partition values identifying the partition.' }),
  ),
  ColumnNames: z.intersection(
    GetColumnNamesListSchema,
    z.any().meta({ description: 'A list of the column names.' }),
  ),
})

export type GetColumnStatisticsForPartitionRequest = z.infer<
  typeof GetColumnStatisticsForPartitionRequestSchema
>

export const GetColumnStatisticsForTableResponseSchema = z.object({
  ColumnStatisticsList: z
    .intersection(
      ColumnStatisticsListSchema,
      z.any().meta({ description: 'List of ColumnStatistics.' }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      ColumnErrorsSchema,
      z.any().meta({ description: 'List of ColumnStatistics that failed to be retrieved.' }),
    )
    .exactOptional(),
})

export type GetColumnStatisticsForTableResponse = z.infer<
  typeof GetColumnStatisticsForTableResponseSchema
>

export const GetColumnStatisticsForTableRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the catalog database where the partitions reside.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: "The name of the partitions' table." }),
  ),
  ColumnNames: z.intersection(
    GetColumnNamesListSchema,
    z.any().meta({ description: 'A list of the column names.' }),
  ),
})

export type GetColumnStatisticsForTableRequest = z.infer<
  typeof GetColumnStatisticsForTableRequestSchema
>

export const ConnectionSchema = z
  .object({
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the connection definition.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'The description of the connection.' }),
      )
      .exactOptional(),
    ConnectionType: z
      .intersection(
        ConnectionTypeSchema,
        z
          .any()
          .meta({ description: 'The type of the connection. Currently, SFTP is not supported.' }),
      )
      .exactOptional(),
    MatchCriteria: z
      .intersection(
        MatchCriteriaSchema,
        z
          .any()
          .meta({
            description: 'A list of criteria that can be used in selecting this connection.',
          }),
      )
      .exactOptional(),
    ConnectionProperties: z
      .intersection(
        ConnectionPropertiesSchema,
        z
          .any()
          .meta({
            description:
              '<p>These key-value pairs define parameters for the connection:</p> <ul> <li> <p> <code>HOST</code> - The host URI: either the fully qualified domain name (FQDN) or the IPv4 address of the database host.</p> </li> <li> <p> <code>PORT</code> - The port number, between 1024 and 65535, of the port on which the database host is listening for database connections.</p> </li> <li> <p> <code>USER_NAME</code> - The name under which to log in to the database. The value string for <code>USER_NAME</code> is "<code>USERNAME</code>".</p> </li> <li> <p> <code>PASSWORD</code> - A password, if one is used, for the user name.</p> </li> <li> <p> <code>ENCRYPTED_PASSWORD</code> - When you enable connection password protection by setting <code>ConnectionPasswordEncryption</code> in the Data Catalog encryption settings, this field stores the encrypted password.</p> </li> <li> <p> <code>JDBC_DRIVER_JAR_URI</code> - The Amazon Simple Storage Service (Amazon S3) path of the JAR file that contains the JDBC driver to use.</p> </li> <li> <p> <code>JDBC_DRIVER_CLASS_NAME</code> - The class name of the JDBC driver to use.</p> </li> <li> <p> <code>JDBC_ENGINE</code> - The name of the JDBC engine to use.</p> </li> <li> <p> <code>JDBC_ENGINE_VERSION</code> - The version of the JDBC engine to use.</p> </li> <li> <p> <code>CONFIG_FILES</code> - (Reserved for future use.)</p> </li> <li> <p> <code>INSTANCE_ID</code> - The instance ID to use.</p> </li> <li> <p> <code>JDBC_CONNECTION_URL</code> - The URL for connecting to a JDBC data source.</p> </li> <li> <p> <code>JDBC_ENFORCE_SSL</code> - A Boolean string (true, false) specifying whether Secure Sockets Layer (SSL) with hostname matching is enforced for the JDBC connection on the client. The default is false.</p> </li> <li> <p> <code>CUSTOM_JDBC_CERT</code> - An Amazon S3 location specifying the customer\'s root certificate. Glue uses this root certificate to validate the customer’s certificate when connecting to the customer database. Glue only handles X.509 certificates. The certificate provided must be DER-encoded and supplied in Base64 encoding PEM format.</p> </li> <li> <p> <code>SKIP_CUSTOM_JDBC_CERT_VALIDATION</code> - By default, this is <code>false</code>. Glue validates the Signature algorithm and Subject Public Key Algorithm for the customer certificate. The only permitted algorithms for the Signature algorithm are SHA256withRSA, SHA384withRSA or SHA512withRSA. For the Subject Public Key Algorithm, the key length must be at least 2048. You can set the value of this property to <code>true</code> to skip Glue’s validation of the customer certificate.</p> </li> <li> <p> <code>CUSTOM_JDBC_CERT_STRING</code> - A custom JDBC certificate string which is used for domain match or distinguished name match to prevent a man-in-the-middle attack. In Oracle database, this is used as the <code>SSL_SERVER_CERT_DN</code>; in Microsoft SQL Server, this is used as the <code>hostNameInCertificate</code>.</p> </li> <li> <p> <code>CONNECTION_URL</code> - The URL for connecting to a general (non-JDBC) data source.</p> </li> <li> <p> <code>SECRET_ID</code> - The secret ID used for the secret manager of credentials.</p> </li> <li> <p> <code>CONNECTOR_URL</code> - The connector URL for a MARKETPLACE or CUSTOM connection.</p> </li> <li> <p> <code>CONNECTOR_TYPE</code> - The connector type for a MARKETPLACE or CUSTOM connection.</p> </li> <li> <p> <code>CONNECTOR_CLASS_NAME</code> - The connector class name for a MARKETPLACE or CUSTOM connection.</p> </li> <li> <p> <code>KAFKA_BOOTSTRAP_SERVERS</code> - A comma-separated list of host and port pairs that are the addresses of the Apache Kafka brokers in a Kafka cluster to which a Kafka client will connect to and bootstrap itself.</p> </li> <li> <p> <code>KAFKA_SSL_ENABLED</code> - Whether to enable or disable SSL on an Apache Kafka connection. Default value is "true".</p> </li> <li> <p> <code>KAFKA_CUSTOM_CERT</code> - The Amazon S3 URL for the private CA cert file (.pem format). The default is an empty string.</p> </li> <li> <p> <code>KAFKA_SKIP_CUSTOM_CERT_VALIDATION</code> - Whether to skip the validation of the CA cert file or not. Glue validates for three algorithms: SHA256withRSA, SHA384withRSA and SHA512withRSA. Default value is "false".</p> </li> <li> <p> <code>KAFKA_CLIENT_KEYSTORE</code> - The Amazon S3 location of the client keystore file for Kafka client side authentication (Optional).</p> </li> <li> <p> <code>KAFKA_CLIENT_KEYSTORE_PASSWORD</code> - The password to access the provided keystore (Optional).</p> </li> <li> <p> <code>KAFKA_CLIENT_KEY_PASSWORD</code> - A keystore can consist of multiple keys, so this is the password to access the client key to be used with the Kafka server side key (Optional).</p> </li> <li> <p> <code>ENCRYPTED_KAFKA_CLIENT_KEYSTORE_PASSWORD</code> - The encrypted version of the Kafka client keystore password (if the user has the Glue encrypt passwords setting selected).</p> </li> <li> <p> <code>ENCRYPTED_KAFKA_CLIENT_KEY_PASSWORD</code> - The encrypted version of the Kafka client key password (if the user has the Glue encrypt passwords setting selected).</p> </li> <li> <p> <code>KAFKA_SASL_MECHANISM</code> - <code>"SCRAM-SHA-512"</code>, <code>"GSSAPI"</code>, or <code>"AWS_MSK_IAM"</code>. These are the supported <a href="https://www.iana.org/assignments/sasl-mechanisms/sasl-mechanisms.xhtml">SASL Mechanisms</a>.</p> </li> <li> <p> <code>KAFKA_SASL_SCRAM_USERNAME</code> - A plaintext username used to authenticate with the "SCRAM-SHA-512" mechanism.</p> </li> <li> <p> <code>KAFKA_SASL_SCRAM_PASSWORD</code> - A plaintext password used to authenticate with the "SCRAM-SHA-512" mechanism.</p> </li> <li> <p> <code>ENCRYPTED_KAFKA_SASL_SCRAM_PASSWORD</code> - The encrypted version of the Kafka SASL SCRAM password (if the user has the Glue encrypt passwords setting selected).</p> </li> <li> <p> <code>KAFKA_SASL_SCRAM_SECRETS_ARN</code> - The Amazon Resource Name of a secret in Amazon Web Services Secrets Manager.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_KEYTAB</code> - The S3 location of a Kerberos <code>keytab</code> file. A keytab stores long-term keys for one or more principals. For more information, see <a href="https://web.mit.edu/kerberos/krb5-latest/doc/basic/keytab_def.html">MIT Kerberos Documentation: Keytab</a>.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_KRB5_CONF</code> - The S3 location of a Kerberos <code>krb5.conf</code> file. A krb5.conf stores Kerberos configuration information, such as the location of the KDC server. For more information, see <a href="https://web.mit.edu/kerberos/krb5-1.12/doc/admin/conf_files/krb5_conf.html">MIT Kerberos Documentation: krb5.conf</a>.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_SERVICE</code> - The Kerberos service name, as set with <code>sasl.kerberos.service.name</code> in your <a href="https://kafka.apache.org/documentation/#brokerconfigs_sasl.kerberos.service.name">Kafka Configuration</a>.</p> </li> <li> <p> <code>KAFKA_SASL_GSSAPI_PRINCIPAL</code> - The name of the Kerberos princial used by Glue. For more information, see <a href="https://kafka.apache.org/documentation/#security_sasl_kerberos_clientconfig">Kafka Documentation: Configuring Kafka Brokers</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PhysicalConnectionRequirements: z
      .intersection(
        PhysicalConnectionRequirementsSchema,
        z
          .any()
          .meta({
            description:
              'A map of physical connection requirements, such as virtual private cloud (VPC) and <code>SecurityGroup</code>, that are needed to make this connection successfully.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this connection definition was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that this connection definition was updated.' }),
      )
      .exactOptional(),
    LastUpdatedBy: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description: 'The user, group, or role that last updated this connection definition.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines a connection to a data source.' })

export type Connection = z.infer<typeof ConnectionSchema>

export const GetConnectionResponseSchema = z.object({
  Connection: z
    .intersection(
      ConnectionSchema,
      z.any().meta({ description: 'The requested connection definition.' }),
    )
    .exactOptional(),
})

export type GetConnectionResponse = z.infer<typeof GetConnectionResponseSchema>

export const GetConnectionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the connection definition to retrieve.' }),
  ),
  HidePassword: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.',
        }),
    )
    .exactOptional(),
})

export type GetConnectionRequest = z.infer<typeof GetConnectionRequestSchema>

export const ConnectionListSchema = z.array(ConnectionSchema)

export type ConnectionList = z.infer<typeof ConnectionListSchema>

export const GetConnectionsResponseSchema = z.object({
  ConnectionList: z
    .intersection(
      ConnectionListSchema,
      z.any().meta({ description: 'A list of requested connection definitions.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if the list of connections returned does not include the last of the filtered connections.',
        }),
    )
    .exactOptional(),
})

export type GetConnectionsResponse = z.infer<typeof GetConnectionsResponseSchema>

export const GetConnectionsFilterSchema = z
  .object({
    MatchCriteria: z
      .intersection(
        MatchCriteriaSchema,
        z
          .any()
          .meta({
            description:
              'A criteria string that must match the criteria recorded in the connection definition for that connection definition to be returned.',
          }),
      )
      .exactOptional(),
    ConnectionType: z
      .intersection(
        ConnectionTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of connections to return. Currently, SFTP is not supported.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Filters the connection definitions that are returned by the <code>GetConnections</code> API operation.',
  })

export type GetConnectionsFilter = z.infer<typeof GetConnectionsFilterSchema>

export const GetConnectionsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  Filter: z
    .intersection(
      GetConnectionsFilterSchema,
      z.any().meta({ description: 'A filter that controls which connections are returned.' }),
    )
    .exactOptional(),
  HidePassword: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of connections to return in one response.' }),
    )
    .exactOptional(),
})

export type GetConnectionsRequest = z.infer<typeof GetConnectionsRequestSchema>

export const GetCrawlerResponseSchema = z.object({
  Crawler: z
    .intersection(
      CrawlerSchema,
      z.any().meta({ description: 'The metadata for the specified crawler.' }),
    )
    .exactOptional(),
})

export type GetCrawlerResponse = z.infer<typeof GetCrawlerResponseSchema>

export const GetCrawlerRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the crawler to retrieve metadata for.' }),
  ),
})

export type GetCrawlerRequest = z.infer<typeof GetCrawlerRequestSchema>

export const CrawlerMetricsSchema = z
  .object({
    CrawlerName: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of the crawler.' }))
      .exactOptional(),
    TimeLeftSeconds: z
      .intersection(
        NonNegativeDoubleSchema,
        z.any().meta({ description: 'The estimated time left to complete a running crawl.' }),
      )
      .exactOptional(),
    StillEstimating: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if the crawler is still estimating how long it will take to complete this run.',
          }),
      )
      .exactOptional(),
    LastRuntimeSeconds: z
      .intersection(
        NonNegativeDoubleSchema,
        z.any().meta({ description: "The duration of the crawler's most recent run, in seconds." }),
      )
      .exactOptional(),
    MedianRuntimeSeconds: z
      .intersection(
        NonNegativeDoubleSchema,
        z.any().meta({ description: "The median duration of this crawler's runs, in seconds." }),
      )
      .exactOptional(),
    TablesCreated: z
      .intersection(
        NonNegativeIntegerSchema,
        z.any().meta({ description: 'The number of tables created by this crawler.' }),
      )
      .exactOptional(),
    TablesUpdated: z
      .intersection(
        NonNegativeIntegerSchema,
        z.any().meta({ description: 'The number of tables updated by this crawler.' }),
      )
      .exactOptional(),
    TablesDeleted: z
      .intersection(
        NonNegativeIntegerSchema,
        z.any().meta({ description: 'The number of tables deleted by this crawler.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Metrics for a specified crawler.' })

export type CrawlerMetrics = z.infer<typeof CrawlerMetricsSchema>

export const CrawlerMetricsListSchema = z.array(CrawlerMetricsSchema)

export type CrawlerMetricsList = z.infer<typeof CrawlerMetricsListSchema>

export const GetCrawlerMetricsResponseSchema = z.object({
  CrawlerMetricsList: z
    .intersection(
      CrawlerMetricsListSchema,
      z.any().meta({ description: 'A list of metrics for the specified crawler.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if the returned list does not contain the last metric available.',
        }),
    )
    .exactOptional(),
})

export type GetCrawlerMetricsResponse = z.infer<typeof GetCrawlerMetricsResponseSchema>

export const GetCrawlerMetricsRequestSchema = z.object({
  CrawlerNameList: z
    .intersection(
      CrawlerNameListSchema,
      z
        .any()
        .meta({ description: 'A list of the names of crawlers about which to retrieve metrics.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of a list to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
})

export type GetCrawlerMetricsRequest = z.infer<typeof GetCrawlerMetricsRequestSchema>

export const GetCrawlersResponseSchema = z.object({
  Crawlers: z
    .intersection(CrawlerListSchema, z.any().meta({ description: 'A list of crawler metadata.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if the returned list has not reached the end of those defined in this customer account.',
        }),
    )
    .exactOptional(),
})

export type GetCrawlersResponse = z.infer<typeof GetCrawlersResponseSchema>

export const GetCrawlersRequestSchema = z.object({
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The number of crawlers to return on each call.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation request.' }),
    )
    .exactOptional(),
})

export type GetCrawlersRequest = z.infer<typeof GetCrawlersRequestSchema>

export const GetCustomEntityTypeResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the custom pattern that you retrieved.' }),
    )
    .exactOptional(),
  RegexString: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'A regular expression string that is used for detecting sensitive data in a custom pattern.',
        }),
    )
    .exactOptional(),
  ContextWords: z
    .intersection(
      ContextWordsSchema,
      z
        .any()
        .meta({
          description:
            'A list of context words if specified when you created the custom pattern. If none of these context words are found within the vicinity of the regular expression the data will not be detected as sensitive data.',
        }),
    )
    .exactOptional(),
})

export type GetCustomEntityTypeResponse = z.infer<typeof GetCustomEntityTypeResponseSchema>

export const GetCustomEntityTypeRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the custom pattern that you want to retrieve.' }),
  ),
})

export type GetCustomEntityTypeRequest = z.infer<typeof GetCustomEntityTypeRequestSchema>

export const CatalogEncryptionModeSchema = z.enum(['DISABLED', 'SSE-KMS'])

export type CatalogEncryptionMode = z.infer<typeof CatalogEncryptionModeSchema>

export const EncryptionAtRestSchema = z
  .object({
    CatalogEncryptionMode: z.intersection(
      CatalogEncryptionModeSchema,
      z
        .any()
        .meta({ description: 'The encryption-at-rest mode for encrypting Data Catalog data.' }),
    ),
    SseAwsKmsKeyId: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The ID of the KMS key to use for encryption at rest.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the encryption-at-rest configuration for the Data Catalog.' })

export type EncryptionAtRest = z.infer<typeof EncryptionAtRestSchema>

export const ConnectionPasswordEncryptionSchema = z
  .object({
    ReturnConnectionPasswordEncrypted: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'When the <code>ReturnConnectionPasswordEncrypted</code> flag is set to "true", passwords remain encrypted in the responses of <code>GetConnection</code> and <code>GetConnections</code>. This encryption takes effect independently from catalog encryption. ',
        }),
    ),
    AwsKmsKeyId: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An KMS key that is used to encrypt the connection password. </p> <p>If connection password protection is enabled, the caller of <code>CreateConnection</code> and <code>UpdateConnection</code> needs at least <code>kms:Encrypt</code> permission on the specified KMS key, to encrypt passwords before storing them in the Data Catalog. </p> <p>You can set the decrypt permission to enable or restrict access on the password key according to your security requirements.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The data structure used by the Data Catalog to encrypt the password as part of <code>CreateConnection</code> or <code>UpdateConnection</code> and store it in the <code>ENCRYPTED_PASSWORD</code> field in the connection properties. You can enable catalog encryption or only password encryption.</p> <p>When a <code>CreationConnection</code> request arrives containing a password, the Data Catalog first encrypts the password using your KMS key. It then encrypts the whole connection object again if catalog encryption is also enabled.</p> <p>This encryption requires that you set KMS key permissions to enable or restrict access on the password key according to your security requirements. For example, you might want only administrators to have decrypt permission on the password key.</p>',
  })

export type ConnectionPasswordEncryption = z.infer<typeof ConnectionPasswordEncryptionSchema>

export const DataCatalogEncryptionSettingsSchema = z
  .object({
    EncryptionAtRest: z
      .intersection(
        EncryptionAtRestSchema,
        z
          .any()
          .meta({
            description: 'Specifies the encryption-at-rest configuration for the Data Catalog.',
          }),
      )
      .exactOptional(),
    ConnectionPasswordEncryption: z
      .intersection(
        ConnectionPasswordEncryptionSchema,
        z
          .any()
          .meta({
            description:
              'When connection password protection is enabled, the Data Catalog uses a customer-provided key to encrypt the password as part of <code>CreateConnection</code> or <code>UpdateConnection</code> and store it in the <code>ENCRYPTED_PASSWORD</code> field in the connection properties. You can enable catalog encryption or only password encryption.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains configuration information for maintaining Data Catalog security.',
  })

export type DataCatalogEncryptionSettings = z.infer<typeof DataCatalogEncryptionSettingsSchema>

export const GetDataCatalogEncryptionSettingsResponseSchema = z.object({
  DataCatalogEncryptionSettings: z
    .intersection(
      DataCatalogEncryptionSettingsSchema,
      z.any().meta({ description: 'The requested security configuration.' }),
    )
    .exactOptional(),
})

export type GetDataCatalogEncryptionSettingsResponse = z.infer<
  typeof GetDataCatalogEncryptionSettingsResponseSchema
>

export const GetDataCatalogEncryptionSettingsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog to retrieve the security configuration for. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
})

export type GetDataCatalogEncryptionSettingsRequest = z.infer<
  typeof GetDataCatalogEncryptionSettingsRequestSchema
>

export const GetDataQualityResultResponseSchema = z.object({
  ResultId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'A unique result ID for the data quality result.' }),
    )
    .exactOptional(),
  Score: z
    .intersection(
      GenericBoundedDoubleSchema,
      z
        .any()
        .meta({
          description:
            'An aggregate data quality score. Represents the ratio of rules that passed to the total number of rules.',
        }),
    )
    .exactOptional(),
  DataSource: z
    .intersection(
      DataSourceSchema,
      z.any().meta({ description: 'The table associated with the data quality result, if any.' }),
    )
    .exactOptional(),
  RulesetName: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({ description: 'The name of the ruleset associated with the data quality result.' }),
    )
    .exactOptional(),
  EvaluationContext: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'In the context of a job in Glue Studio, each node in the canvas is typically assigned some sort of name and data quality nodes will have names. In the case of multiple nodes, the <code>evaluationContext</code> can differentiate the nodes.',
        }),
    )
    .exactOptional(),
  StartedOn: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time when the run for this data quality result started.',
        }),
    )
    .exactOptional(),
  CompletedOn: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time when the run for this data quality result was completed.',
        }),
    )
    .exactOptional(),
  JobName: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({ description: 'The job name associated with the data quality result, if any.' }),
    )
    .exactOptional(),
  JobRunId: z
    .intersection(
      HashStringSchema,
      z
        .any()
        .meta({ description: 'The job run ID associated with the data quality result, if any.' }),
    )
    .exactOptional(),
  RulesetEvaluationRunId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique run ID associated with the ruleset evaluation.' }),
    )
    .exactOptional(),
  RuleResults: z
    .intersection(
      DataQualityRuleResultsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>DataQualityRuleResult</code> objects representing the results for each rule. ',
        }),
    )
    .exactOptional(),
})

export type GetDataQualityResultResponse = z.infer<typeof GetDataQualityResultResponseSchema>

export const GetDataQualityResultRequestSchema = z.object({
  ResultId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'A unique result ID for the data quality result.' }),
  ),
})

export type GetDataQualityResultRequest = z.infer<typeof GetDataQualityResultRequestSchema>

export const GetDataQualityRuleRecommendationRunResponseSchema = z.object({
  RunId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique run identifier associated with this run.' }),
    )
    .exactOptional(),
  DataSource: z
    .intersection(
      DataSourceSchema,
      z.any().meta({ description: 'The data source (an Glue table) associated with this run.' }),
    )
    .exactOptional(),
  Role: z
    .intersection(
      RoleStringSchema,
      z.any().meta({ description: 'An IAM role supplied to encrypt the results of the run.' }),
    )
    .exactOptional(),
  NumberOfWorkers: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
        }),
    )
    .exactOptional(),
  Timeout: z
    .intersection(
      TimeoutSchema,
      z
        .any()
        .meta({
          description:
            'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(TaskStatusTypeSchema, z.any().meta({ description: 'The status for this run.' }))
    .exactOptional(),
  ErrorString: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The error strings that are associated with the run.' }),
    )
    .exactOptional(),
  StartedOn: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when this run started.' }),
    )
    .exactOptional(),
  LastModifiedOn: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'A timestamp. The last point in time when this data quality rule recommendation run was modified.',
        }),
    )
    .exactOptional(),
  CompletedOn: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when this run was completed.' }),
    )
    .exactOptional(),
  ExecutionTime: z
    .intersection(
      ExecutionTimeSchema,
      z
        .any()
        .meta({ description: 'The amount of time (in seconds) that the run consumed resources.' }),
    )
    .exactOptional(),
  RecommendedRuleset: z
    .intersection(
      DataQualityRulesetStringSchema,
      z
        .any()
        .meta({
          description:
            'When a start rule recommendation run completes, it creates a recommended ruleset (a set of rules). This member has those rules in Data Quality Definition Language (DQDL) format.',
        }),
    )
    .exactOptional(),
  CreatedRulesetName: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the ruleset that was created by the run.' }),
    )
    .exactOptional(),
})

export type GetDataQualityRuleRecommendationRunResponse = z.infer<
  typeof GetDataQualityRuleRecommendationRunResponseSchema
>

export const GetDataQualityRuleRecommendationRunRequestSchema = z.object({
  RunId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'The unique run identifier associated with this run.' }),
  ),
})

export type GetDataQualityRuleRecommendationRunRequest = z.infer<
  typeof GetDataQualityRuleRecommendationRunRequestSchema
>

export const GetDataQualityRulesetResponseSchema = z.object({
  Name: z
    .intersection(NameStringSchema, z.any().meta({ description: 'The name of the ruleset.' }))
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'A description of the ruleset.' }),
    )
    .exactOptional(),
  Ruleset: z
    .intersection(
      DataQualityRulesetStringSchema,
      z
        .any()
        .meta({
          description:
            'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
        }),
    )
    .exactOptional(),
  TargetTable: z
    .intersection(
      DataQualityTargetTableSchema,
      z.any().meta({ description: 'The name and database name of the target table.' }),
    )
    .exactOptional(),
  CreatedOn: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A timestamp. The time and date that this data quality ruleset was created.',
        }),
    )
    .exactOptional(),
  LastModifiedOn: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'A timestamp. The last point in time when this data quality ruleset was modified.',
        }),
    )
    .exactOptional(),
  RecommendationRunId: z
    .intersection(
      HashStringSchema,
      z
        .any()
        .meta({
          description:
            'When a ruleset was created from a recommendation run, this run ID is generated to link the two together.',
        }),
    )
    .exactOptional(),
})

export type GetDataQualityRulesetResponse = z.infer<typeof GetDataQualityRulesetResponseSchema>

export const GetDataQualityRulesetRequestSchema = z.object({
  Name: z.intersection(NameStringSchema, z.any().meta({ description: 'The name of the ruleset.' })),
})

export type GetDataQualityRulesetRequest = z.infer<typeof GetDataQualityRulesetRequestSchema>

export const DataQualityEvaluationRunAdditionalRunOptionsSchema = z
  .object({
    CloudWatchMetricsEnabled: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'Whether or not to enable CloudWatch metrics.' }),
      )
      .exactOptional(),
    ResultsS3Prefix: z
      .intersection(
        UriStringSchema,
        z.any().meta({ description: 'Prefix for Amazon S3 to store results.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Additional run options you can specify for an evaluation run.' })

export type DataQualityEvaluationRunAdditionalRunOptions = z.infer<
  typeof DataQualityEvaluationRunAdditionalRunOptionsSchema
>

export const RulesetNamesSchema = z.array(NameStringSchema).min(1).max(10)

export type RulesetNames = z.infer<typeof RulesetNamesSchema>

export const DataQualityResultIdListSchema = z.array(HashStringSchema).min(1).max(10)

export type DataQualityResultIdList = z.infer<typeof DataQualityResultIdListSchema>

export const DataSourceMapSchema = z.record(z.string(), DataSourceSchema)

export type DataSourceMap = z.infer<typeof DataSourceMapSchema>

export const GetDataQualityRulesetEvaluationRunResponseSchema = z.object({
  RunId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique run identifier associated with this run.' }),
    )
    .exactOptional(),
  DataSource: z
    .intersection(
      DataSourceSchema,
      z
        .any()
        .meta({
          description: 'The data source (an Glue table) associated with this evaluation run.',
        }),
    )
    .exactOptional(),
  Role: z
    .intersection(
      RoleStringSchema,
      z.any().meta({ description: 'An IAM role supplied to encrypt the results of the run.' }),
    )
    .exactOptional(),
  NumberOfWorkers: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
        }),
    )
    .exactOptional(),
  Timeout: z
    .intersection(
      TimeoutSchema,
      z
        .any()
        .meta({
          description:
            'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
    )
    .exactOptional(),
  AdditionalRunOptions: z
    .intersection(
      DataQualityEvaluationRunAdditionalRunOptionsSchema,
      z
        .any()
        .meta({ description: 'Additional run options you can specify for an evaluation run.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(TaskStatusTypeSchema, z.any().meta({ description: 'The status for this run.' }))
    .exactOptional(),
  ErrorString: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The error strings that are associated with the run.' }),
    )
    .exactOptional(),
  StartedOn: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when this run started.' }),
    )
    .exactOptional(),
  LastModifiedOn: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'A timestamp. The last point in time when this data quality rule recommendation run was modified.',
        }),
    )
    .exactOptional(),
  CompletedOn: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when this run was completed.' }),
    )
    .exactOptional(),
  ExecutionTime: z
    .intersection(
      ExecutionTimeSchema,
      z
        .any()
        .meta({ description: 'The amount of time (in seconds) that the run consumed resources.' }),
    )
    .exactOptional(),
  RulesetNames: z
    .intersection(
      RulesetNamesSchema,
      z.any().meta({ description: 'A list of ruleset names for the run.' }),
    )
    .exactOptional(),
  ResultIds: z
    .intersection(
      DataQualityResultIdListSchema,
      z
        .any()
        .meta({ description: 'A list of result IDs for the data quality results for the run.' }),
    )
    .exactOptional(),
  AdditionalDataSources: z
    .intersection(
      DataSourceMapSchema,
      z
        .any()
        .meta({
          description:
            'A map of reference strings to additional data sources you can specify for an evaluation run.',
        }),
    )
    .exactOptional(),
})

export type GetDataQualityRulesetEvaluationRunResponse = z.infer<
  typeof GetDataQualityRulesetEvaluationRunResponseSchema
>

export const GetDataQualityRulesetEvaluationRunRequestSchema = z.object({
  RunId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'The unique run identifier associated with this run.' }),
  ),
})

export type GetDataQualityRulesetEvaluationRunRequest = z.infer<
  typeof GetDataQualityRulesetEvaluationRunRequestSchema
>

export const DatabaseSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the database. For Hive compatibility, this is folded to lowercase when it is stored.',
        }),
    ),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A description of the database.' }),
      )
      .exactOptional(),
    LocationUri: z
      .intersection(
        URISchema,
        z.any().meta({ description: 'The location of the database (for example, an HDFS path).' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z
          .any()
          .meta({
            description: 'These key-value pairs define parameters and properties of the database.',
          }),
      )
      .exactOptional(),
    CreateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time at which the metadata database was created in the catalog.',
          }),
      )
      .exactOptional(),
    CreateTableDefaultPermissions: z
      .intersection(
        PrincipalPermissionsListSchema,
        z
          .any()
          .meta({
            description:
              'Creates a set of default permissions on the table for principals. Used by Lake Formation. Not used in the normal course of Glue operations.',
          }),
      )
      .exactOptional(),
    TargetDatabase: z
      .intersection(
        DatabaseIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'A <code>DatabaseIdentifier</code> structure that describes a target database for resource linking.',
          }),
      )
      .exactOptional(),
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z.any().meta({ description: 'The ID of the Data Catalog in which the database resides.' }),
      )
      .exactOptional(),
    FederatedDatabase: z
      .intersection(
        FederatedDatabaseSchema,
        z
          .any()
          .meta({
            description:
              'A <code>FederatedDatabase</code> structure that references an entity outside the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <code>Database</code> object represents a logical grouping of tables that might reside in a Hive metastore or an RDBMS.',
  })

export type Database = z.infer<typeof DatabaseSchema>

export const GetDatabaseResponseSchema = z.object({
  Database: z
    .intersection(
      DatabaseSchema,
      z
        .any()
        .meta({ description: 'The definition of the specified database in the Data Catalog.' }),
    )
    .exactOptional(),
})

export type GetDatabaseResponse = z.infer<typeof GetDatabaseResponseSchema>

export const GetDatabaseRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog in which the database resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  Name: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the database to retrieve. For Hive compatibility, this should be all lowercase.',
      }),
  ),
})

export type GetDatabaseRequest = z.infer<typeof GetDatabaseRequestSchema>

export const DatabaseListSchema = z.array(DatabaseSchema)

export type DatabaseList = z.infer<typeof DatabaseListSchema>

export const GetDatabasesResponseSchema = z.object({
  DatabaseList: z.intersection(
    DatabaseListSchema,
    z
      .any()
      .meta({ description: 'A list of <code>Database</code> objects from the specified catalog.' }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
    )
    .exactOptional(),
})

export type GetDatabasesResponse = z.infer<typeof GetDatabasesResponseSchema>

export const CatalogGetterPageSizeSchema = z.int().min(1).max(100)

export type CatalogGetterPageSize = z.infer<typeof CatalogGetterPageSizeSchema>

export const ResourceShareTypeSchema = z.enum(['FOREIGN', 'ALL', 'FEDERATED'])

export type ResourceShareType = z.infer<typeof ResourceShareTypeSchema>

export const GetDatabasesRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog from which to retrieve <code>Databases</code>. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      CatalogGetterPageSizeSchema,
      z.any().meta({ description: 'The maximum number of databases to return in one response.' }),
    )
    .exactOptional(),
  ResourceShareType: z
    .intersection(
      ResourceShareTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Allows you to specify that you want to list the databases shared with your account. The allowable values are <code>FEDERATED</code>, <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FEDERATED</code>, will list the federated databases (referencing an external entity) shared with your account.</p> </li> <li> <p>If set to <code>FOREIGN</code>, will list the databases shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will list the databases shared with your account, as well as the databases in yor local account. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type GetDatabasesRequest = z.infer<typeof GetDatabasesRequestSchema>

export const GetDataflowGraphResponseSchema = z.object({
  DagNodes: z
    .intersection(
      DagNodesSchema,
      z.any().meta({ description: 'A list of the nodes in the resulting DAG.' }),
    )
    .exactOptional(),
  DagEdges: z
    .intersection(
      DagEdgesSchema,
      z.any().meta({ description: 'A list of the edges in the resulting DAG.' }),
    )
    .exactOptional(),
})

export type GetDataflowGraphResponse = z.infer<typeof GetDataflowGraphResponseSchema>

export const GetDataflowGraphRequestSchema = z.object({
  PythonScript: z
    .intersection(
      PythonScriptSchema,
      z.any().meta({ description: 'The Python script to transform.' }),
    )
    .exactOptional(),
})

export type GetDataflowGraphRequest = z.infer<typeof GetDataflowGraphRequestSchema>

export const GetDevEndpointResponseSchema = z.object({
  DevEndpoint: z
    .intersection(
      DevEndpointSchema,
      z.any().meta({ description: 'A <code>DevEndpoint</code> definition.' }),
    )
    .exactOptional(),
})

export type GetDevEndpointResponse = z.infer<typeof GetDevEndpointResponseSchema>

export const GetDevEndpointRequestSchema = z.object({
  EndpointName: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({ description: 'Name of the <code>DevEndpoint</code> to retrieve information for.' }),
  ),
})

export type GetDevEndpointRequest = z.infer<typeof GetDevEndpointRequestSchema>

export const GetDevEndpointsResponseSchema = z.object({
  DevEndpoints: z
    .intersection(
      DevEndpointListSchema,
      z.any().meta({ description: 'A list of <code>DevEndpoint</code> definitions.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if not all <code>DevEndpoint</code> definitions have yet been returned.',
        }),
    )
    .exactOptional(),
})

export type GetDevEndpointsResponse = z.infer<typeof GetDevEndpointsResponseSchema>

export const GetDevEndpointsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of information to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
})

export type GetDevEndpointsRequest = z.infer<typeof GetDevEndpointsRequestSchema>

export const GetJobResponseSchema = z.object({
  Job: z
    .intersection(JobSchema, z.any().meta({ description: 'The requested job definition.' }))
    .exactOptional(),
})

export type GetJobResponse = z.infer<typeof GetJobResponseSchema>

export const GetJobRequestSchema = z.object({
  JobName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the job definition to retrieve.' }),
  ),
})

export type GetJobRequest = z.infer<typeof GetJobRequestSchema>

export const JobNameSchema = z.string()

export type JobName = z.infer<typeof JobNameSchema>

export const RunIdSchema = z.string()

export type RunId = z.infer<typeof RunIdSchema>

export const JsonValueSchema = z.string()

export type JsonValue = z.infer<typeof JsonValueSchema>

export const JobBookmarkEntrySchema = z
  .object({
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'The name of the job in question.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(IntegerValueSchema, z.any().meta({ description: 'The version of the job.' }))
      .exactOptional(),
    Run: z
      .intersection(IntegerValueSchema, z.any().meta({ description: 'The run ID number.' }))
      .exactOptional(),
    Attempt: z
      .intersection(IntegerValueSchema, z.any().meta({ description: 'The attempt ID number.' }))
      .exactOptional(),
    PreviousRunId: z
      .intersection(
        RunIdSchema,
        z
          .any()
          .meta({ description: 'The unique run identifier associated with the previous job run.' }),
      )
      .exactOptional(),
    RunId: z
      .intersection(RunIdSchema, z.any().meta({ description: 'The run ID number.' }))
      .exactOptional(),
    JobBookmark: z
      .intersection(JsonValueSchema, z.any().meta({ description: 'The bookmark itself.' }))
      .exactOptional(),
  })
  .meta({ description: 'Defines a point that a job can resume processing.' })

export type JobBookmarkEntry = z.infer<typeof JobBookmarkEntrySchema>

export const GetJobBookmarkResponseSchema = z.object({
  JobBookmarkEntry: z
    .intersection(
      JobBookmarkEntrySchema,
      z
        .any()
        .meta({
          description: 'A structure that defines a point that a job can resume processing.',
        }),
    )
    .exactOptional(),
})

export type GetJobBookmarkResponse = z.infer<typeof GetJobBookmarkResponseSchema>

export const GetJobBookmarkRequestSchema = z.object({
  JobName: z.intersection(
    JobNameSchema,
    z.any().meta({ description: 'The name of the job in question.' }),
  ),
  RunId: z
    .intersection(
      RunIdSchema,
      z.any().meta({ description: 'The unique run identifier associated with this job run.' }),
    )
    .exactOptional(),
})

export type GetJobBookmarkRequest = z.infer<typeof GetJobBookmarkRequestSchema>

export const GetJobRunResponseSchema = z.object({
  JobRun: z
    .intersection(JobRunSchema, z.any().meta({ description: 'The requested job-run metadata.' }))
    .exactOptional(),
})

export type GetJobRunResponse = z.infer<typeof GetJobRunResponseSchema>

export const GetJobRunRequestSchema = z.object({
  JobName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the job definition being run.' }),
  ),
  RunId: z.intersection(IdStringSchema, z.any().meta({ description: 'The ID of the job run.' })),
  PredecessorsIncluded: z
    .intersection(
      BooleanValueSchema,
      z.any().meta({ description: 'True if a list of predecessor runs should be returned.' }),
    )
    .exactOptional(),
})

export type GetJobRunRequest = z.infer<typeof GetJobRunRequestSchema>

export const GetJobRunsResponseSchema = z.object({
  JobRuns: z
    .intersection(
      JobRunListSchema,
      z.any().meta({ description: 'A list of job-run metadata objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if not all requested job runs have been returned.',
        }),
    )
    .exactOptional(),
})

export type GetJobRunsResponse = z.infer<typeof GetJobRunsResponseSchema>

export const GetJobRunsRequestSchema = z.object({
  JobName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({ description: 'The name of the job definition for which to retrieve all job runs.' }),
  ),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of the response.' }),
    )
    .exactOptional(),
})

export type GetJobRunsRequest = z.infer<typeof GetJobRunsRequestSchema>

export const GetJobsResponseSchema = z.object({
  Jobs: z
    .intersection(JobListSchema, z.any().meta({ description: 'A list of job definitions.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if not all job definitions have yet been returned.',
        }),
    )
    .exactOptional(),
})

export type GetJobsResponse = z.infer<typeof GetJobsResponseSchema>

export const GetJobsRequestSchema = z.object({
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of the response.' }),
    )
    .exactOptional(),
})

export type GetJobsRequest = z.infer<typeof GetJobsRequestSchema>

export const TaskTypeSchema = z.enum([
  'EVALUATION',
  'LABELING_SET_GENERATION',
  'IMPORT_LABELS',
  'EXPORT_LABELS',
  'FIND_MATCHES',
])

export type TaskType = z.infer<typeof TaskTypeSchema>

export const ReplaceBooleanSchema = z.boolean()

export type ReplaceBoolean = z.infer<typeof ReplaceBooleanSchema>

export const ImportLabelsTaskRunPropertiesSchema = z
  .object({
    InputS3Path: z
      .intersection(
        UriStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Simple Storage Service (Amazon S3) path from where you will import the labels.',
          }),
      )
      .exactOptional(),
    Replace: z
      .intersection(
        ReplaceBooleanSchema,
        z.any().meta({ description: 'Indicates whether to overwrite your existing labels.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies configuration properties for an importing labels task run.' })

export type ImportLabelsTaskRunProperties = z.infer<typeof ImportLabelsTaskRunPropertiesSchema>

export const ExportLabelsTaskRunPropertiesSchema = z
  .object({
    OutputS3Path: z
      .intersection(
        UriStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Simple Storage Service (Amazon S3) path where you will export the labels.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies configuration properties for an exporting labels task run.' })

export type ExportLabelsTaskRunProperties = z.infer<typeof ExportLabelsTaskRunPropertiesSchema>

export const LabelingSetGenerationTaskRunPropertiesSchema = z
  .object({
    OutputS3Path: z
      .intersection(
        UriStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Simple Storage Service (Amazon S3) path where you will generate the labeling set.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies configuration properties for a labeling set generation task run.',
  })

export type LabelingSetGenerationTaskRunProperties = z.infer<
  typeof LabelingSetGenerationTaskRunPropertiesSchema
>

export const FindMatchesTaskRunPropertiesSchema = z
  .object({
    JobId: z
      .intersection(
        HashStringSchema,
        z.any().meta({ description: 'The job ID for the Find Matches task run.' }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({ description: 'The name assigned to the job for the Find Matches task run.' }),
      )
      .exactOptional(),
    JobRunId: z
      .intersection(
        HashStringSchema,
        z.any().meta({ description: 'The job run ID for the Find Matches task run.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies configuration properties for a Find Matches task run.' })

export type FindMatchesTaskRunProperties = z.infer<typeof FindMatchesTaskRunPropertiesSchema>

export const TaskRunPropertiesSchema = z
  .object({
    TaskType: z
      .intersection(TaskTypeSchema, z.any().meta({ description: 'The type of task run.' }))
      .exactOptional(),
    ImportLabelsTaskRunProperties: z
      .intersection(
        ImportLabelsTaskRunPropertiesSchema,
        z
          .any()
          .meta({ description: 'The configuration properties for an importing labels task run.' }),
      )
      .exactOptional(),
    ExportLabelsTaskRunProperties: z
      .intersection(
        ExportLabelsTaskRunPropertiesSchema,
        z
          .any()
          .meta({ description: 'The configuration properties for an exporting labels task run.' }),
      )
      .exactOptional(),
    LabelingSetGenerationTaskRunProperties: z
      .intersection(
        LabelingSetGenerationTaskRunPropertiesSchema,
        z
          .any()
          .meta({
            description: 'The configuration properties for a labeling set generation task run.',
          }),
      )
      .exactOptional(),
    FindMatchesTaskRunProperties: z
      .intersection(
        FindMatchesTaskRunPropertiesSchema,
        z.any().meta({ description: 'The configuration properties for a find matches task run.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration properties for the task run.' })

export type TaskRunProperties = z.infer<typeof TaskRunPropertiesSchema>

export const GetMLTaskRunResponseSchema = z.object({
  TransformId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique identifier of the task run.' }),
    )
    .exactOptional(),
  TaskRunId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique run identifier associated with this run.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      TaskStatusTypeSchema,
      z.any().meta({ description: 'The status for this task run.' }),
    )
    .exactOptional(),
  LogGroupName: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description: 'The names of the log groups that are associated with the task run.',
        }),
    )
    .exactOptional(),
  Properties: z
    .intersection(
      TaskRunPropertiesSchema,
      z
        .any()
        .meta({ description: 'The list of properties that are associated with the task run.' }),
    )
    .exactOptional(),
  ErrorString: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The error strings that are associated with the task run.' }),
    )
    .exactOptional(),
  StartedOn: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when this task run started.' }),
    )
    .exactOptional(),
  LastModifiedOn: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when this task run was last modified.' }),
    )
    .exactOptional(),
  CompletedOn: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when this task run was completed.' }),
    )
    .exactOptional(),
  ExecutionTime: z
    .intersection(
      ExecutionTimeSchema,
      z
        .any()
        .meta({
          description: 'The amount of time (in seconds) that the task run consumed resources.',
        }),
    )
    .exactOptional(),
})

export type GetMLTaskRunResponse = z.infer<typeof GetMLTaskRunResponseSchema>

export const GetMLTaskRunRequestSchema = z.object({
  TransformId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'The unique identifier of the machine learning transform.' }),
  ),
  TaskRunId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'The unique identifier of the task run.' }),
  ),
})

export type GetMLTaskRunRequest = z.infer<typeof GetMLTaskRunRequestSchema>

export const TaskRunSchema = z
  .object({
    TransformId: z
      .intersection(
        HashStringSchema,
        z.any().meta({ description: 'The unique identifier for the transform.' }),
      )
      .exactOptional(),
    TaskRunId: z
      .intersection(
        HashStringSchema,
        z.any().meta({ description: 'The unique identifier for this task run.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TaskStatusTypeSchema,
        z.any().meta({ description: 'The current status of the requested task run.' }),
      )
      .exactOptional(),
    LogGroupName: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The names of the log group for secure logging, associated with this task run.',
          }),
      )
      .exactOptional(),
    Properties: z
      .intersection(
        TaskRunPropertiesSchema,
        z
          .any()
          .meta({
            description: 'Specifies configuration properties associated with this task run.',
          }),
      )
      .exactOptional(),
    ErrorString: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The list of error strings associated with this task run.' }),
      )
      .exactOptional(),
    StartedOn: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that this task run started.' }),
      )
      .exactOptional(),
    LastModifiedOn: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The last point in time that the requested task run was updated.' }),
      )
      .exactOptional(),
    CompletedOn: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The last point in time that the requested task run was completed.',
          }),
      )
      .exactOptional(),
    ExecutionTime: z
      .intersection(
        ExecutionTimeSchema,
        z
          .any()
          .meta({
            description: 'The amount of time (in seconds) that the task run consumed resources.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The sampling parameters that are associated with the machine learning transform.',
  })

export type TaskRun = z.infer<typeof TaskRunSchema>

export const TaskRunListSchema = z.array(TaskRunSchema)

export type TaskRunList = z.infer<typeof TaskRunListSchema>

export const PaginationTokenSchema = z.string()

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const GetMLTaskRunsResponseSchema = z.object({
  TaskRuns: z
    .intersection(
      TaskRunListSchema,
      z.any().meta({ description: 'A list of task runs that are associated with the transform.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A pagination token, if more results are available.' }),
    )
    .exactOptional(),
})

export type GetMLTaskRunsResponse = z.infer<typeof GetMLTaskRunsResponseSchema>

export const TaskRunFilterCriteriaSchema = z
  .object({
    TaskRunType: z
      .intersection(TaskTypeSchema, z.any().meta({ description: 'The type of task run.' }))
      .exactOptional(),
    Status: z
      .intersection(
        TaskStatusTypeSchema,
        z.any().meta({ description: 'The current status of the task run.' }),
      )
      .exactOptional(),
    StartedBefore: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Filter on task runs started before this date.' }),
      )
      .exactOptional(),
    StartedAfter: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Filter on task runs started after this date.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The criteria that are used to filter the task runs for the machine learning transform.',
  })

export type TaskRunFilterCriteria = z.infer<typeof TaskRunFilterCriteriaSchema>

export const TaskRunSortColumnTypeSchema = z.enum(['TASK_RUN_TYPE', 'STATUS', 'STARTED'])

export type TaskRunSortColumnType = z.infer<typeof TaskRunSortColumnTypeSchema>

export const SortDirectionTypeSchema = z.enum(['DESCENDING', 'ASCENDING'])

export type SortDirectionType = z.infer<typeof SortDirectionTypeSchema>

export const TaskRunSortCriteriaSchema = z
  .object({
    Column: z.intersection(
      TaskRunSortColumnTypeSchema,
      z
        .any()
        .meta({
          description:
            'The column to be used to sort the list of task runs for the machine learning transform.',
        }),
    ),
    SortDirection: z.intersection(
      SortDirectionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The sort direction to be used to sort the list of task runs for the machine learning transform.',
        }),
    ),
  })
  .meta({
    description:
      'The sorting criteria that are used to sort the list of task runs for the machine learning transform.',
  })

export type TaskRunSortCriteria = z.infer<typeof TaskRunSortCriteriaSchema>

export const GetMLTaskRunsRequestSchema = z.object({
  TransformId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'The unique identifier of the machine learning transform.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A token for pagination of the results. The default is empty.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return. ' }),
    )
    .exactOptional(),
  Filter: z
    .intersection(
      TaskRunFilterCriteriaSchema,
      z
        .any()
        .meta({
          description:
            'The filter criteria, in the <code>TaskRunFilterCriteria</code> structure, for the task run.',
        }),
    )
    .exactOptional(),
  Sort: z
    .intersection(
      TaskRunSortCriteriaSchema,
      z
        .any()
        .meta({
          description:
            'The sorting criteria, in the <code>TaskRunSortCriteria</code> structure, for the task run.',
        }),
    )
    .exactOptional(),
})

export type GetMLTaskRunsRequest = z.infer<typeof GetMLTaskRunsRequestSchema>

export const TransformStatusTypeSchema = z.enum(['NOT_READY', 'READY', 'DELETING'])

export type TransformStatusType = z.infer<typeof TransformStatusTypeSchema>

export const RecordsCountSchema = z.int()

export type RecordsCount = z.infer<typeof RecordsCountSchema>

export const ConfusionMatrixSchema = z
  .object({
    NumTruePositives: z
      .intersection(
        RecordsCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of matches in the data that the transform correctly found, in the confusion matrix for your transform.',
          }),
      )
      .exactOptional(),
    NumFalsePositives: z
      .intersection(
        RecordsCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of nonmatches in the data that the transform incorrectly classified as a match, in the confusion matrix for your transform.',
          }),
      )
      .exactOptional(),
    NumTrueNegatives: z
      .intersection(
        RecordsCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of nonmatches in the data that the transform correctly rejected, in the confusion matrix for your transform.',
          }),
      )
      .exactOptional(),
    NumFalseNegatives: z
      .intersection(
        RecordsCountSchema,
        z
          .any()
          .meta({
            description:
              "The number of matches in the data that the transform didn't find, in the confusion matrix for your transform.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The confusion matrix shows you what your transform is predicting accurately and what types of errors it is making.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Confusion_matrix">Confusion matrix</a> in Wikipedia.</p>',
  })

export type ConfusionMatrix = z.infer<typeof ConfusionMatrixSchema>

export const ColumnImportanceSchema = z
  .object({
    ColumnName: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of a column.' }))
      .exactOptional(),
    Importance: z
      .intersection(
        GenericBoundedDoubleSchema,
        z.any().meta({ description: 'The column importance score for the column, as a decimal.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A structure containing the column name and column importance score for a column. </p> <p>Column importance helps you understand how columns contribute to your model, by identifying which columns in your records are more important than others.</p>',
  })

export type ColumnImportance = z.infer<typeof ColumnImportanceSchema>

export const ColumnImportanceListSchema = z.array(ColumnImportanceSchema).min(0).max(100)

export type ColumnImportanceList = z.infer<typeof ColumnImportanceListSchema>

export const FindMatchesMetricsSchema = z
  .object({
    AreaUnderPRCurve: z
      .intersection(
        GenericBoundedDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The area under the precision/recall curve (AUPRC) is a single number measuring the overall quality of the transform, that is independent of the choice made for precision vs. recall. Higher values indicate that you have a more attractive precision vs. recall tradeoff.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Precision_and_recall">Precision and recall</a> in Wikipedia.</p>',
          }),
      )
      .exactOptional(),
    Precision: z
      .intersection(
        GenericBoundedDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The precision metric indicates when often your transform is correct when it predicts a match. Specifically, it measures how well the transform finds true positives from the total true positives possible.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Precision_and_recall">Precision and recall</a> in Wikipedia.</p>',
          }),
      )
      .exactOptional(),
    Recall: z
      .intersection(
        GenericBoundedDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The recall metric indicates that for an actual match, how often your transform predicts the match. Specifically, it measures how well the transform finds true positives from the total records in the source data.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Precision_and_recall">Precision and recall</a> in Wikipedia.</p>',
          }),
      )
      .exactOptional(),
    F1: z
      .intersection(
        GenericBoundedDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum F1 metric indicates the transform\'s accuracy between 0 and 1, where 1 is the best accuracy.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/F1_score">F1 score</a> in Wikipedia.</p>',
          }),
      )
      .exactOptional(),
    ConfusionMatrix: z
      .intersection(
        ConfusionMatrixSchema,
        z
          .any()
          .meta({
            description:
              '<p>The confusion matrix shows you what your transform is predicting accurately and what types of errors it is making.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Confusion_matrix">Confusion matrix</a> in Wikipedia.</p>',
          }),
      )
      .exactOptional(),
    ColumnImportances: z
      .intersection(
        ColumnImportanceListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>ColumnImportance</code> structures containing column importance metrics, sorted in order of descending importance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The evaluation metrics for the find matches algorithm. The quality of your machine learning transform is measured by getting your transform to predict some matches and comparing the results to known matches from the same dataset. The quality metrics are based on a subset of your data, so they are not precise.',
  })

export type FindMatchesMetrics = z.infer<typeof FindMatchesMetricsSchema>

export const EvaluationMetricsSchema = z
  .object({
    TransformType: z.intersection(
      TransformTypeSchema,
      z.any().meta({ description: 'The type of machine learning transform.' }),
    ),
    FindMatchesMetrics: z
      .intersection(
        FindMatchesMetricsSchema,
        z.any().meta({ description: 'The evaluation metrics for the find matches algorithm.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Evaluation metrics provide an estimate of the quality of your machine learning transform.',
  })

export type EvaluationMetrics = z.infer<typeof EvaluationMetricsSchema>

export const LabelCountSchema = z.int()

export type LabelCount = z.infer<typeof LabelCountSchema>

export const SchemaColumnSchema = z
  .object({
    Name: z
      .intersection(
        ColumnNameStringSchema,
        z.any().meta({ description: 'The name of the column.' }),
      )
      .exactOptional(),
    DataType: z
      .intersection(
        ColumnTypeStringSchema,
        z.any().meta({ description: 'The type of data in the column.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A key-value pair representing a column and data type that this transform can run against. The <code>Schema</code> parameter of the <code>MLTransform</code> may contain up to 100 of these structures.',
  })

export type SchemaColumn = z.infer<typeof SchemaColumnSchema>

export const TransformSchemaSchema = z.array(SchemaColumnSchema).max(100)

export type TransformSchema = z.infer<typeof TransformSchemaSchema>

export const GetMLTransformResponseSchema = z.object({
  TransformId: z
    .intersection(
      HashStringSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the transform, generated at the time that the transform was created.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The unique name given to the transform when it was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'A description of the transform.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      TransformStatusTypeSchema,
      z
        .any()
        .meta({
          description:
            'The last known status of the transform (to indicate whether it can be used or not). One of "NOT_READY", "READY", or "DELETING".',
        }),
    )
    .exactOptional(),
  CreatedOn: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when the transform was created.' }),
    )
    .exactOptional(),
  LastModifiedOn: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when the transform was last modified.' }),
    )
    .exactOptional(),
  InputRecordTables: z
    .intersection(
      GlueTablesSchema,
      z.any().meta({ description: 'A list of Glue table definitions used by the transform.' }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      TransformParametersSchema,
      z
        .any()
        .meta({
          description: 'The configuration parameters that are specific to the algorithm used.',
        }),
    )
    .exactOptional(),
  EvaluationMetrics: z
    .intersection(
      EvaluationMetricsSchema,
      z.any().meta({ description: 'The latest evaluation metrics.' }),
    )
    .exactOptional(),
  LabelCount: z
    .intersection(
      LabelCountSchema,
      z.any().meta({ description: 'The number of labels available for this transform.' }),
    )
    .exactOptional(),
  Schema: z
    .intersection(
      TransformSchemaSchema,
      z
        .any()
        .meta({
          description:
            'The <code>Map&lt;Column, Type&gt;</code> object that represents the schema that this transform accepts. Has an upper bound of 100 columns.',
        }),
    )
    .exactOptional(),
  Role: z
    .intersection(
      RoleStringSchema,
      z
        .any()
        .meta({
          description:
            'The name or Amazon Resource Name (ARN) of the IAM role with the required permissions.',
        }),
    )
    .exactOptional(),
  GlueVersion: z
    .intersection(
      GlueVersionStringSchema,
      z
        .any()
        .meta({
          description:
            'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
        }),
    )
    .exactOptional(),
  MaxCapacity: z
    .intersection(
      NullableDoubleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
        }),
    )
    .exactOptional(),
  WorkerType: z
    .intersection(
      WorkerTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NumberOfWorkers: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of workers of a defined <code>workerType</code> that are allocated when this task runs.',
        }),
    )
    .exactOptional(),
  Timeout: z
    .intersection(
      TimeoutSchema,
      z
        .any()
        .meta({
          description:
            'The timeout for a task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
    )
    .exactOptional(),
  MaxRetries: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of times to retry a task for this transform after a task run fails.',
        }),
    )
    .exactOptional(),
  TransformEncryption: z
    .intersection(
      TransformEncryptionSchema,
      z
        .any()
        .meta({
          description:
            'The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.',
        }),
    )
    .exactOptional(),
})

export type GetMLTransformResponse = z.infer<typeof GetMLTransformResponseSchema>

export const GetMLTransformRequestSchema = z.object({
  TransformId: z.intersection(
    HashStringSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier of the transform, generated at the time that the transform was created.',
      }),
  ),
})

export type GetMLTransformRequest = z.infer<typeof GetMLTransformRequestSchema>

export const MLTransformSchema = z
  .object({
    TransformId: z
      .intersection(
        HashStringSchema,
        z
          .any()
          .meta({
            description:
              'The unique transform ID that is generated for the machine learning transform. The ID is guaranteed to be unique and does not change.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'A user-defined name for the machine learning transform. Names are not guaranteed unique and can be changed at any time.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z
          .any()
          .meta({
            description:
              'A user-defined, long-form description text for the machine learning transform. Descriptions are not guaranteed to be unique and can be changed at any time.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TransformStatusTypeSchema,
        z.any().meta({ description: 'The current status of the machine learning transform.' }),
      )
      .exactOptional(),
    CreatedOn: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp. The time and date that this machine learning transform was created.',
          }),
      )
      .exactOptional(),
    LastModifiedOn: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp. The last point in time when this machine learning transform was modified.',
          }),
      )
      .exactOptional(),
    InputRecordTables: z
      .intersection(
        GlueTablesSchema,
        z.any().meta({ description: 'A list of Glue table definitions used by the transform.' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        TransformParametersSchema,
        z
          .any()
          .meta({
            description:
              'A <code>TransformParameters</code> object. You can use parameters to tune (customize) the behavior of the machine learning transform by specifying what data it learns from and your preference on various tradeoffs (such as precious vs. recall, or accuracy vs. cost).',
          }),
      )
      .exactOptional(),
    EvaluationMetrics: z
      .intersection(
        EvaluationMetricsSchema,
        z
          .any()
          .meta({
            description:
              'An <code>EvaluationMetrics</code> object. Evaluation metrics provide an estimate of the quality of your machine learning transform.',
          }),
      )
      .exactOptional(),
    LabelCount: z
      .intersection(
        LabelCountSchema,
        z
          .any()
          .meta({
            description:
              'A count identifier for the labeling files generated by Glue for this transform. As you create a better transform, you can iteratively download, label, and upload the labeling file.',
          }),
      )
      .exactOptional(),
    Schema: z
      .intersection(
        TransformSchemaSchema,
        z
          .any()
          .meta({
            description:
              'A map of key-value pairs representing the columns and data types that this transform can run against. Has an upper bound of 100 columns.',
          }),
      )
      .exactOptional(),
    Role: z
      .intersection(
        RoleStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name or Amazon Resource Name (ARN) of the IAM role with the required permissions. The required permissions include both Glue service role permissions to Glue resources, and Amazon S3 permissions required by the transform. </p> <ul> <li> <p>This role needs Glue service role permissions to allow access to resources in Glue. See <a href="https://docs.aws.amazon.com/glue/latest/dg/attach-policy-iam-user.html">Attach a Policy to IAM Users That Access Glue</a>.</p> </li> <li> <p>This role needs permission to your Amazon Simple Storage Service (Amazon S3) sources, targets, temporary directory, scripts, and any libraries used by the task run for this transform.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    GlueVersion: z
      .intersection(
        GlueVersionStringSchema,
        z
          .any()
          .meta({
            description:
              'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
          }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="http://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
          }),
      )
      .exactOptional(),
    WorkerType: z
      .intersection(
        WorkerTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of predefined worker that is allocated when a task of this transform runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NumberOfWorkers: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of workers of a defined <code>workerType</code> that are allocated when a task of the transform runs.</p> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p>',
          }),
      )
      .exactOptional(),
    Timeout: z
      .intersection(
        TimeoutSchema,
        z.any().meta({ description: 'The timeout in minutes of the machine learning transform.' }),
      )
      .exactOptional(),
    MaxRetries: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of times to retry after an <code>MLTaskRun</code> of the machine learning transform fails.',
          }),
      )
      .exactOptional(),
    TransformEncryption: z
      .intersection(
        TransformEncryptionSchema,
        z
          .any()
          .meta({
            description:
              'The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure for a machine learning transform.' })

export type MLTransform = z.infer<typeof MLTransformSchema>

export const TransformListSchema = z.array(MLTransformSchema)

export type TransformList = z.infer<typeof TransformListSchema>

export const GetMLTransformsResponseSchema = z.object({
  Transforms: z.intersection(
    TransformListSchema,
    z.any().meta({ description: 'A list of machine learning transforms.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A pagination token, if more results are available.' }),
    )
    .exactOptional(),
})

export type GetMLTransformsResponse = z.infer<typeof GetMLTransformsResponseSchema>

export const TransformFilterCriteriaSchema = z
  .object({
    Name: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'A unique transform name that is used to filter the machine learning transforms.',
          }),
      )
      .exactOptional(),
    TransformType: z
      .intersection(
        TransformTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of machine learning transform that is used to filter the machine learning transforms.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TransformStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of machine learning transforms by the last known status of the transforms (to indicate whether a transform can be used or not). One of "NOT_READY", "READY", or "DELETING".',
          }),
      )
      .exactOptional(),
    GlueVersion: z
      .intersection(
        GlueVersionStringSchema,
        z
          .any()
          .meta({
            description:
              'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
          }),
      )
      .exactOptional(),
    CreatedBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time and date before which the transforms were created.' }),
      )
      .exactOptional(),
    CreatedAfter: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time and date after which the transforms were created.' }),
      )
      .exactOptional(),
    LastModifiedBefore: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Filter on transforms last modified before this date.' }),
      )
      .exactOptional(),
    LastModifiedAfter: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Filter on transforms last modified after this date.' }),
      )
      .exactOptional(),
    Schema: z
      .intersection(
        TransformSchemaSchema,
        z
          .any()
          .meta({
            description:
              'Filters on datasets with a specific schema. The <code>Map&lt;Column, Type&gt;</code> object is an array of key-value pairs representing the schema this transform accepts, where <code>Column</code> is the name of a column, and <code>Type</code> is the type of the data such as an integer or string. Has an upper bound of 100 columns.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The criteria used to filter the machine learning transforms.' })

export type TransformFilterCriteria = z.infer<typeof TransformFilterCriteriaSchema>

export const TransformSortColumnTypeSchema = z.enum([
  'NAME',
  'TRANSFORM_TYPE',
  'STATUS',
  'CREATED',
  'LAST_MODIFIED',
])

export type TransformSortColumnType = z.infer<typeof TransformSortColumnTypeSchema>

export const TransformSortCriteriaSchema = z
  .object({
    Column: z.intersection(
      TransformSortColumnTypeSchema,
      z
        .any()
        .meta({
          description:
            'The column to be used in the sorting criteria that are associated with the machine learning transform.',
        }),
    ),
    SortDirection: z.intersection(
      SortDirectionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The sort direction to be used in the sorting criteria that are associated with the machine learning transform.',
        }),
    ),
  })
  .meta({
    description: 'The sorting criteria that are associated with the machine learning transform.',
  })

export type TransformSortCriteria = z.infer<typeof TransformSortCriteriaSchema>

export const GetMLTransformsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A paginated token to offset the results.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  Filter: z
    .intersection(
      TransformFilterCriteriaSchema,
      z.any().meta({ description: 'The filter transformation criteria.' }),
    )
    .exactOptional(),
  Sort: z
    .intersection(
      TransformSortCriteriaSchema,
      z.any().meta({ description: 'The sorting criteria.' }),
    )
    .exactOptional(),
})

export type GetMLTransformsRequest = z.infer<typeof GetMLTransformsRequestSchema>

export const TableNameSchema = z.string()

export type TableName = z.infer<typeof TableNameSchema>

export const SchemaPathStringSchema = z.string()

export type SchemaPathString = z.infer<typeof SchemaPathStringSchema>

export const FieldTypeSchema = z.string()

export type FieldType = z.infer<typeof FieldTypeSchema>

export const MappingEntrySchema = z
  .object({
    SourceTable: z
      .intersection(TableNameSchema, z.any().meta({ description: 'The name of the source table.' }))
      .exactOptional(),
    SourcePath: z
      .intersection(SchemaPathStringSchema, z.any().meta({ description: 'The source path.' }))
      .exactOptional(),
    SourceType: z
      .intersection(FieldTypeSchema, z.any().meta({ description: 'The source type.' }))
      .exactOptional(),
    TargetTable: z
      .intersection(TableNameSchema, z.any().meta({ description: 'The target table.' }))
      .exactOptional(),
    TargetPath: z
      .intersection(SchemaPathStringSchema, z.any().meta({ description: 'The target path.' }))
      .exactOptional(),
    TargetType: z
      .intersection(FieldTypeSchema, z.any().meta({ description: 'The target type.' }))
      .exactOptional(),
  })
  .meta({ description: 'Defines a mapping.' })

export type MappingEntry = z.infer<typeof MappingEntrySchema>

export const MappingListSchema = z.array(MappingEntrySchema)

export type MappingList = z.infer<typeof MappingListSchema>

export const GetMappingResponseSchema = z.object({
  Mapping: z.intersection(
    MappingListSchema,
    z.any().meta({ description: 'A list of mappings to the specified targets.' }),
  ),
})

export type GetMappingResponse = z.infer<typeof GetMappingResponseSchema>

export const CatalogEntrySchema = z
  .object({
    DatabaseName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The database in which the table metadata resides.' }),
    ),
    TableName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the table in question.' }),
    ),
  })
  .meta({ description: 'Specifies a table definition in the Glue Data Catalog.' })

export type CatalogEntry = z.infer<typeof CatalogEntrySchema>

export const CatalogEntriesSchema = z.array(CatalogEntrySchema)

export type CatalogEntries = z.infer<typeof CatalogEntriesSchema>

export const LocationSchema = z
  .object({
    Jdbc: z
      .intersection(CodeGenNodeArgsSchema, z.any().meta({ description: 'A JDBC location.' }))
      .exactOptional(),
    S3: z
      .intersection(
        CodeGenNodeArgsSchema,
        z.any().meta({ description: 'An Amazon Simple Storage Service (Amazon S3) location.' }),
      )
      .exactOptional(),
    DynamoDB: z
      .intersection(
        CodeGenNodeArgsSchema,
        z.any().meta({ description: 'An Amazon DynamoDB table location.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The location of resources.' })

export type Location = z.infer<typeof LocationSchema>

export const GetMappingRequestSchema = z.object({
  Source: z.intersection(
    CatalogEntrySchema,
    z.any().meta({ description: 'Specifies the source table.' }),
  ),
  Sinks: z
    .intersection(CatalogEntriesSchema, z.any().meta({ description: 'A list of target tables.' }))
    .exactOptional(),
  Location: z
    .intersection(LocationSchema, z.any().meta({ description: 'Parameters for the mapping.' }))
    .exactOptional(),
})

export type GetMappingRequest = z.infer<typeof GetMappingRequestSchema>

export const GetPartitionResponseSchema = z.object({
  Partition: z
    .intersection(
      PartitionSchema,
      z
        .any()
        .meta({
          description: 'The requested information, in the form of a <code>Partition</code> object.',
        }),
    )
    .exactOptional(),
})

export type GetPartitionResponse = z.infer<typeof GetPartitionResponseSchema>

export const GetPartitionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the catalog database where the partition resides.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: "The name of the partition's table." }),
  ),
  PartitionValues: z.intersection(
    ValueStringListSchema,
    z.any().meta({ description: 'The values that define the partition.' }),
  ),
})

export type GetPartitionRequest = z.infer<typeof GetPartitionRequestSchema>

export const KeySchemaElementSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of a partition key.' }),
    ),
    Type: z.intersection(
      ColumnTypeStringSchema,
      z.any().meta({ description: 'The type of a partition key.' }),
    ),
  })
  .meta({ description: 'A partition key pair consisting of a name and a type.' })

export type KeySchemaElement = z.infer<typeof KeySchemaElementSchema>

export const KeySchemaElementListSchema = z.array(KeySchemaElementSchema).min(1)

export type KeySchemaElementList = z.infer<typeof KeySchemaElementListSchema>

export const PartitionIndexStatusSchema = z.enum(['CREATING', 'ACTIVE', 'DELETING', 'FAILED'])

export type PartitionIndexStatus = z.infer<typeof PartitionIndexStatusSchema>

export const BackfillErrorCodeSchema = z.enum([
  'ENCRYPTED_PARTITION_ERROR',
  'INTERNAL_ERROR',
  'INVALID_PARTITION_TYPE_DATA_ERROR',
  'MISSING_PARTITION_VALUE_ERROR',
  'UNSUPPORTED_PARTITION_CHARACTER_ERROR',
])

export type BackfillErrorCode = z.infer<typeof BackfillErrorCodeSchema>

export const BackfillErroredPartitionsListSchema = z.array(PartitionValueListSchema)

export type BackfillErroredPartitionsList = z.infer<typeof BackfillErroredPartitionsListSchema>

export const BackfillErrorSchema = z
  .object({
    Code: z
      .intersection(
        BackfillErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The error code for an error that occurred when registering partition indexes for an existing table.',
          }),
      )
      .exactOptional(),
    Partitions: z
      .intersection(
        BackfillErroredPartitionsListSchema,
        z.any().meta({ description: 'A list of a limited number of partitions in the response.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A list of errors that can occur when registering partition indexes for an existing table.</p> <p>These errors give the details about why an index registration failed and provide a limited number of partitions in the response, so that you can fix the partitions at fault and try registering the index again. The most common set of errors that can occur are categorized as follows:</p> <ul> <li> <p>EncryptedPartitionError: The partitions are encrypted.</p> </li> <li> <p>InvalidPartitionTypeDataError: The partition value doesn't match the data type for that partition column.</p> </li> <li> <p>MissingPartitionValueError: The partitions are encrypted.</p> </li> <li> <p>UnsupportedPartitionCharacterError: Characters inside the partition value are not supported. For example: U+0000 , U+0001, U+0002.</p> </li> <li> <p>InternalError: Any error which does not belong to other error codes.</p> </li> </ul>",
  })

export type BackfillError = z.infer<typeof BackfillErrorSchema>

export const BackfillErrorsSchema = z.array(BackfillErrorSchema)

export type BackfillErrors = z.infer<typeof BackfillErrorsSchema>

export const PartitionIndexDescriptorSchema = z
  .object({
    IndexName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the partition index.' }),
    ),
    Keys: z.intersection(
      KeySchemaElementListSchema,
      z
        .any()
        .meta({
          description:
            'A list of one or more keys, as <code>KeySchemaElement</code> structures, for the partition index.',
        }),
    ),
    IndexStatus: z.intersection(
      PartitionIndexStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the partition index. </p> <p>The possible statuses are:</p> <ul> <li> <p>CREATING: The index is being created. When an index is in a CREATING state, the index or its table cannot be deleted.</p> </li> <li> <p>ACTIVE: The index creation succeeds.</p> </li> <li> <p>FAILED: The index creation fails. </p> </li> <li> <p>DELETING: The index is deleted from the list of indexes.</p> </li> </ul>',
        }),
    ),
    BackfillErrors: z
      .intersection(
        BackfillErrorsSchema,
        z
          .any()
          .meta({
            description:
              'A list of errors that can occur when registering partition indexes for an existing table.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A descriptor for a partition index in a table.' })

export type PartitionIndexDescriptor = z.infer<typeof PartitionIndexDescriptorSchema>

export const PartitionIndexDescriptorListSchema = z.array(PartitionIndexDescriptorSchema)

export type PartitionIndexDescriptorList = z.infer<typeof PartitionIndexDescriptorListSchema>

export const GetPartitionIndexesResponseSchema = z.object({
  PartitionIndexDescriptorList: z
    .intersection(
      PartitionIndexDescriptorListSchema,
      z.any().meta({ description: 'A list of index descriptors.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, present if the current list segment is not the last.',
        }),
    )
    .exactOptional(),
})

export type GetPartitionIndexesResponse = z.infer<typeof GetPartitionIndexesResponseSchema>

export const GetPartitionIndexesRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z.any().meta({ description: 'The catalog ID where the table resides.' }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the name of a database from which you want to retrieve partition indexes.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the name of a table for which you want to retrieve the partition indexes.',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({ description: 'A continuation token, included if this is a continuation call.' }),
    )
    .exactOptional(),
})

export type GetPartitionIndexesRequest = z.infer<typeof GetPartitionIndexesRequestSchema>

export const GetPartitionsResponseSchema = z.object({
  Partitions: z
    .intersection(
      PartitionListSchema,
      z.any().meta({ description: 'A list of requested partitions.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if the returned list of partitions does not include the last one.',
        }),
    )
    .exactOptional(),
})

export type GetPartitionsResponse = z.infer<typeof GetPartitionsResponseSchema>

export const PredicateStringSchema = z.string().min(0).max(2048)

export type PredicateString = z.infer<typeof PredicateStringSchema>

export const TotalSegmentsIntegerSchema = z.int().min(1).max(10)

export type TotalSegmentsInteger = z.infer<typeof TotalSegmentsIntegerSchema>

export const SegmentSchema = z
  .object({
    SegmentNumber: z.intersection(
      NonNegativeIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The zero-based index number of the segment. For example, if the total number of segments is 4, <code>SegmentNumber</code> values range from 0 through 3.',
        }),
    ),
    TotalSegments: z.intersection(
      TotalSegmentsIntegerSchema,
      z.any().meta({ description: 'The total number of segments.' }),
    ),
  })
  .meta({
    description:
      "Defines a non-overlapping region of a table's partitions, allowing multiple requests to be run in parallel.",
  })

export type Segment = z.infer<typeof SegmentSchema>

export const BooleanNullableSchema = z.boolean()

export type BooleanNullable = z.infer<typeof BooleanNullableSchema>

export const GetPartitionsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the catalog database where the partitions reside.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: "The name of the partitions' table." }),
  ),
  Expression: z
    .intersection(
      PredicateStringSchema,
      z
        .any()
        .meta({
          description:
            "<p>An expression that filters the partitions to be returned.</p> <p>The expression uses SQL syntax similar to the SQL <code>WHERE</code> filter clause. The SQL statement parser <a href=\"http://jsqlparser.sourceforge.net/home.php\">JSQLParser</a> parses the expression. </p> <p> <i>Operators</i>: The following are the operators that you can use in the <code>Expression</code> API call:</p> <dl> <dt>=</dt> <dd> <p>Checks whether the values of the two operands are equal; if yes, then the condition becomes true.</p> <p>Example: Assume 'variable a' holds 10 and 'variable b' holds 20. </p> <p>(a = b) is not true.</p> </dd> <dt>&lt; &gt;</dt> <dd> <p>Checks whether the values of two operands are equal; if the values are not equal, then the condition becomes true.</p> <p>Example: (a &lt; &gt; b) is true.</p> </dd> <dt>&gt;</dt> <dd> <p>Checks whether the value of the left operand is greater than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt; b) is not true.</p> </dd> <dt>&lt;</dt> <dd> <p>Checks whether the value of the left operand is less than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt; b) is true.</p> </dd> <dt>&gt;=</dt> <dd> <p>Checks whether the value of the left operand is greater than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt;= b) is not true.</p> </dd> <dt>&lt;=</dt> <dd> <p>Checks whether the value of the left operand is less than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt;= b) is true.</p> </dd> <dt>AND, OR, IN, BETWEEN, LIKE, NOT, IS NULL</dt> <dd> <p>Logical operators.</p> </dd> </dl> <p> <i>Supported Partition Key Types</i>: The following are the supported partition keys.</p> <ul> <li> <p> <code>string</code> </p> </li> <li> <p> <code>date</code> </p> </li> <li> <p> <code>timestamp</code> </p> </li> <li> <p> <code>int</code> </p> </li> <li> <p> <code>bigint</code> </p> </li> <li> <p> <code>long</code> </p> </li> <li> <p> <code>tinyint</code> </p> </li> <li> <p> <code>smallint</code> </p> </li> <li> <p> <code>decimal</code> </p> </li> </ul> <p>If an type is encountered that is not valid, an exception is thrown. </p> <p>The following list shows the valid operators on each type. When you define a crawler, the <code>partitionKey</code> type is created as a <code>STRING</code>, to be compatible with the catalog partitions. </p> <p> <i>Sample API Call</i>: </p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if this is not the first call to retrieve these partitions.',
        }),
    )
    .exactOptional(),
  Segment: z
    .intersection(
      SegmentSchema,
      z
        .any()
        .meta({ description: "The segment of the table's partitions to scan in this request." }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({ description: 'The maximum number of partitions to return in a single response.' }),
    )
    .exactOptional(),
  ExcludeColumnSchema: z
    .intersection(
      BooleanNullableSchema,
      z
        .any()
        .meta({
          description:
            'When true, specifies not returning the partition column schema. Useful when you are interested only in other partition attributes such as partition values or location. This approach avoids the problem of a large response by not returning duplicate data.',
        }),
    )
    .exactOptional(),
  TransactionId: z
    .intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'The transaction ID at which to read the partition contents.' }),
    )
    .exactOptional(),
  QueryAsOfTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time as of when to read the partition contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
        }),
    )
    .exactOptional(),
})

export type GetPartitionsRequest = z.infer<typeof GetPartitionsRequestSchema>

export const GetPlanResponseSchema = z.object({
  PythonScript: z
    .intersection(
      PythonScriptSchema,
      z.any().meta({ description: 'A Python script to perform the mapping.' }),
    )
    .exactOptional(),
  ScalaCode: z
    .intersection(
      ScalaCodeSchema,
      z.any().meta({ description: 'The Scala code to perform the mapping.' }),
    )
    .exactOptional(),
})

export type GetPlanResponse = z.infer<typeof GetPlanResponseSchema>

export const AdditionalPlanOptionsMapSchema = z.record(z.string(), GenericStringSchema)

export type AdditionalPlanOptionsMap = z.infer<typeof AdditionalPlanOptionsMapSchema>

export const GetPlanRequestSchema = z.object({
  Mapping: z.intersection(
    MappingListSchema,
    z.any().meta({ description: 'The list of mappings from a source table to target tables.' }),
  ),
  Source: z.intersection(CatalogEntrySchema, z.any().meta({ description: 'The source table.' })),
  Sinks: z
    .intersection(CatalogEntriesSchema, z.any().meta({ description: 'The target tables.' }))
    .exactOptional(),
  Location: z
    .intersection(LocationSchema, z.any().meta({ description: 'The parameters for the mapping.' }))
    .exactOptional(),
  Language: z
    .intersection(
      LanguageSchema,
      z.any().meta({ description: 'The programming language of the code to perform the mapping.' }),
    )
    .exactOptional(),
  AdditionalPlanOptionsMap: z
    .intersection(
      AdditionalPlanOptionsMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map to hold additional optional key-value parameters.</p> <p>Currently, these key-value pairs are supported:</p> <ul> <li> <p> <code>inferSchema</code>  —  Specifies whether to set <code>inferSchema</code> to true or false for the default script generated by an Glue job. For example, to set <code>inferSchema</code> to true, pass the following key value pair:</p> <p> <code>--additional-plan-options-map \'{"inferSchema":"true"}\'</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type GetPlanRequest = z.infer<typeof GetPlanRequestSchema>

export const CreatedTimestampSchema = z.string()

export type CreatedTimestamp = z.infer<typeof CreatedTimestampSchema>

export const UpdatedTimestampSchema = z.string()

export type UpdatedTimestamp = z.infer<typeof UpdatedTimestampSchema>

export const GetRegistryResponseSchema = z.object({
  RegistryName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name of the registry.' }),
    )
    .exactOptional(),
  RegistryArn: z
    .intersection(
      GlueResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the registry.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'A description of the registry.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      RegistryStatusSchema,
      z.any().meta({ description: 'The status of the registry.' }),
    )
    .exactOptional(),
  CreatedTime: z
    .intersection(
      CreatedTimestampSchema,
      z.any().meta({ description: 'The date and time the registry was created.' }),
    )
    .exactOptional(),
  UpdatedTime: z
    .intersection(
      UpdatedTimestampSchema,
      z.any().meta({ description: 'The date and time the registry was updated.' }),
    )
    .exactOptional(),
})

export type GetRegistryResponse = z.infer<typeof GetRegistryResponseSchema>

export const GetRegistryInputSchema = z.object({
  RegistryId: z.intersection(
    RegistryIdSchema,
    z
      .any()
      .meta({
        description:
          'This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
      }),
  ),
})

export type GetRegistryInput = z.infer<typeof GetRegistryInputSchema>

export const PolicyJsonStringSchema = z.string().min(2)

export type PolicyJsonString = z.infer<typeof PolicyJsonStringSchema>

export const GluePolicySchema = z
  .object({
    PolicyInJson: z
      .intersection(
        PolicyJsonStringSchema,
        z.any().meta({ description: 'Contains the requested policy document, in JSON format.' }),
      )
      .exactOptional(),
    PolicyHash: z
      .intersection(
        HashStringSchema,
        z.any().meta({ description: 'Contains the hash value associated with this policy.' }),
      )
      .exactOptional(),
    CreateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time at which the policy was created.' }),
      )
      .exactOptional(),
    UpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time at which the policy was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure for returning a resource policy.' })

export type GluePolicy = z.infer<typeof GluePolicySchema>

export const GetResourcePoliciesResponseListSchema = z.array(GluePolicySchema)

export type GetResourcePoliciesResponseList = z.infer<typeof GetResourcePoliciesResponseListSchema>

export const GetResourcePoliciesResponseSchema = z.object({
  GetResourcePoliciesResponseList: z
    .intersection(
      GetResourcePoliciesResponseListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the individual resource policies and the account-level resource policy.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if the returned list does not contain the last resource policy available.',
        }),
    )
    .exactOptional(),
})

export type GetResourcePoliciesResponse = z.infer<typeof GetResourcePoliciesResponseSchema>

export const GetResourcePoliciesRequestSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation request.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of a list to return.' }),
    )
    .exactOptional(),
})

export type GetResourcePoliciesRequest = z.infer<typeof GetResourcePoliciesRequestSchema>

export const GetResourcePolicyResponseSchema = z.object({
  PolicyInJson: z
    .intersection(
      PolicyJsonStringSchema,
      z.any().meta({ description: 'Contains the requested policy document, in JSON format.' }),
    )
    .exactOptional(),
  PolicyHash: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'Contains the hash value associated with this policy.' }),
    )
    .exactOptional(),
  CreateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time at which the policy was created.' }),
    )
    .exactOptional(),
  UpdateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time at which the policy was last updated.' }),
    )
    .exactOptional(),
})

export type GetResourcePolicyResponse = z.infer<typeof GetResourcePolicyResponseSchema>

export const GetResourcePolicyRequestSchema = z.object({
  ResourceArn: z
    .intersection(
      GlueResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Glue resource for which to retrieve the resource policy. If not supplied, the Data Catalog resource policy is returned. Use <code>GetResourcePolicies</code> to view all existing resource policies. For more information see <a href="https://docs.aws.amazon.com/glue/latest/dg/glue-specifying-resource-arns.html">Specifying Glue Resource ARNs</a>. ',
        }),
    )
    .exactOptional(),
})

export type GetResourcePolicyRequest = z.infer<typeof GetResourcePolicyRequestSchema>

export const GetSchemaResponseSchema = z.object({
  RegistryName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name of the registry.' }),
    )
    .exactOptional(),
  RegistryArn: z
    .intersection(
      GlueResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the registry.' }),
    )
    .exactOptional(),
  SchemaName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name of the schema.' }),
    )
    .exactOptional(),
  SchemaArn: z
    .intersection(
      GlueResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'A description of schema if specified when created' }),
    )
    .exactOptional(),
  DataFormat: z
    .intersection(
      DataFormatSchema,
      z
        .any()
        .meta({
          description:
            'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
        }),
    )
    .exactOptional(),
  Compatibility: z
    .intersection(
      CompatibilitySchema,
      z.any().meta({ description: 'The compatibility mode of the schema.' }),
    )
    .exactOptional(),
  SchemaCheckpoint: z
    .intersection(
      SchemaCheckpointNumberSchema,
      z
        .any()
        .meta({
          description:
            'The version number of the checkpoint (the last time the compatibility mode was changed).',
        }),
    )
    .exactOptional(),
  LatestSchemaVersion: z
    .intersection(
      VersionLongNumberSchema,
      z
        .any()
        .meta({
          description:
            'The latest version of the schema associated with the returned schema definition.',
        }),
    )
    .exactOptional(),
  NextSchemaVersion: z
    .intersection(
      VersionLongNumberSchema,
      z
        .any()
        .meta({
          description:
            'The next version of the schema associated with the returned schema definition.',
        }),
    )
    .exactOptional(),
  SchemaStatus: z
    .intersection(SchemaStatusSchema, z.any().meta({ description: 'The status of the schema.' }))
    .exactOptional(),
  CreatedTime: z
    .intersection(
      CreatedTimestampSchema,
      z.any().meta({ description: 'The date and time the schema was created.' }),
    )
    .exactOptional(),
  UpdatedTime: z
    .intersection(
      UpdatedTimestampSchema,
      z.any().meta({ description: 'The date and time the schema was updated.' }),
    )
    .exactOptional(),
})

export type GetSchemaResponse = z.infer<typeof GetSchemaResponseSchema>

export const GetSchemaInputSchema = z.object({
  SchemaId: z.intersection(
    SchemaIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
      }),
  ),
})

export type GetSchemaInput = z.infer<typeof GetSchemaInputSchema>

export const GetSchemaByDefinitionResponseSchema = z.object({
  SchemaVersionId: z
    .intersection(
      SchemaVersionIdStringSchema,
      z.any().meta({ description: 'The schema ID of the schema version.' }),
    )
    .exactOptional(),
  SchemaArn: z
    .intersection(
      GlueResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
    )
    .exactOptional(),
  DataFormat: z
    .intersection(
      DataFormatSchema,
      z
        .any()
        .meta({
          description:
            'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      SchemaVersionStatusSchema,
      z.any().meta({ description: 'The status of the schema version.' }),
    )
    .exactOptional(),
  CreatedTime: z
    .intersection(
      CreatedTimestampSchema,
      z.any().meta({ description: 'The date and time the schema was created.' }),
    )
    .exactOptional(),
})

export type GetSchemaByDefinitionResponse = z.infer<typeof GetSchemaByDefinitionResponseSchema>

export const GetSchemaByDefinitionInputSchema = z.object({
  SchemaId: z.intersection(
    SchemaIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>',
      }),
  ),
  SchemaDefinition: z.intersection(
    SchemaDefinitionStringSchema,
    z
      .any()
      .meta({ description: 'The definition of the schema for which schema details are required.' }),
  ),
})

export type GetSchemaByDefinitionInput = z.infer<typeof GetSchemaByDefinitionInputSchema>

export const GetSchemaVersionResponseSchema = z.object({
  SchemaVersionId: z
    .intersection(
      SchemaVersionIdStringSchema,
      z.any().meta({ description: 'The <code>SchemaVersionId</code> of the schema version.' }),
    )
    .exactOptional(),
  SchemaDefinition: z
    .intersection(
      SchemaDefinitionStringSchema,
      z.any().meta({ description: 'The schema definition for the schema ID.' }),
    )
    .exactOptional(),
  DataFormat: z
    .intersection(
      DataFormatSchema,
      z
        .any()
        .meta({
          description:
            'The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.',
        }),
    )
    .exactOptional(),
  SchemaArn: z
    .intersection(
      GlueResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
    )
    .exactOptional(),
  VersionNumber: z
    .intersection(
      VersionLongNumberSchema,
      z.any().meta({ description: 'The version number of the schema.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      SchemaVersionStatusSchema,
      z.any().meta({ description: 'The status of the schema version. ' }),
    )
    .exactOptional(),
  CreatedTime: z
    .intersection(
      CreatedTimestampSchema,
      z.any().meta({ description: 'The date and time the schema version was created.' }),
    )
    .exactOptional(),
})

export type GetSchemaVersionResponse = z.infer<typeof GetSchemaVersionResponseSchema>

export const LatestSchemaVersionBooleanSchema = z.boolean()

export type LatestSchemaVersionBoolean = z.infer<typeof LatestSchemaVersionBooleanSchema>

export const SchemaVersionNumberSchema = z
  .object({
    LatestVersion: z
      .intersection(
        LatestSchemaVersionBooleanSchema,
        z.any().meta({ description: 'The latest version available for the schema.' }),
      )
      .exactOptional(),
    VersionNumber: z
      .intersection(
        VersionLongNumberSchema,
        z.any().meta({ description: 'The version number of the schema.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure containing the schema version information.' })

export type SchemaVersionNumber = z.infer<typeof SchemaVersionNumberSchema>

export const GetSchemaVersionInputSchema = z.object({
  SchemaId: z
    .intersection(
      SchemaIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  SchemaVersionId: z
    .intersection(
      SchemaVersionIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>SchemaVersionId</code> of the schema version. This field is required for fetching by schema ID. Either this or the <code>SchemaId</code> wrapper has to be provided.',
        }),
    )
    .exactOptional(),
  SchemaVersionNumber: z
    .intersection(
      SchemaVersionNumberSchema,
      z.any().meta({ description: 'The version number of the schema.' }),
    )
    .exactOptional(),
})

export type GetSchemaVersionInput = z.infer<typeof GetSchemaVersionInputSchema>

export const SchemaDefinitionDiffSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(340000)

export type SchemaDefinitionDiff = z.infer<typeof SchemaDefinitionDiffSchema>

export const GetSchemaVersionsDiffResponseSchema = z.object({
  Diff: z
    .intersection(
      SchemaDefinitionDiffSchema,
      z
        .any()
        .meta({ description: 'The difference between schemas as a string in JsonPatch format.' }),
    )
    .exactOptional(),
})

export type GetSchemaVersionsDiffResponse = z.infer<typeof GetSchemaVersionsDiffResponseSchema>

export const SchemaDiffTypeSchema = z.literal('SYNTAX_DIFF')

export type SchemaDiffType = z.infer<typeof SchemaDiffTypeSchema>

export const GetSchemaVersionsDiffInputSchema = z.object({
  SchemaId: z.intersection(
    SchemaIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>',
      }),
  ),
  FirstSchemaVersionNumber: z.intersection(
    SchemaVersionNumberSchema,
    z.any().meta({ description: 'The first of the two schema versions to be compared.' }),
  ),
  SecondSchemaVersionNumber: z.intersection(
    SchemaVersionNumberSchema,
    z.any().meta({ description: 'The second of the two schema versions to be compared.' }),
  ),
  SchemaDiffType: z.intersection(
    SchemaDiffTypeSchema,
    z
      .any()
      .meta({
        description:
          'Refers to <code>SYNTAX_DIFF</code>, which is the currently supported diff type.',
      }),
  ),
})

export type GetSchemaVersionsDiffInput = z.infer<typeof GetSchemaVersionsDiffInputSchema>

export const SecurityConfigurationSchema = z
  .object({
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the security configuration.' }),
      )
      .exactOptional(),
    CreatedTimeStamp: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The time at which this security configuration was created.' }),
      )
      .exactOptional(),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The encryption configuration associated with this security configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a security configuration.' })

export type SecurityConfiguration = z.infer<typeof SecurityConfigurationSchema>

export const GetSecurityConfigurationResponseSchema = z.object({
  SecurityConfiguration: z
    .intersection(
      SecurityConfigurationSchema,
      z.any().meta({ description: 'The requested security configuration.' }),
    )
    .exactOptional(),
})

export type GetSecurityConfigurationResponse = z.infer<
  typeof GetSecurityConfigurationResponseSchema
>

export const GetSecurityConfigurationRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the security configuration to retrieve.' }),
  ),
})

export type GetSecurityConfigurationRequest = z.infer<typeof GetSecurityConfigurationRequestSchema>

export const SecurityConfigurationListSchema = z.array(SecurityConfigurationSchema)

export type SecurityConfigurationList = z.infer<typeof SecurityConfigurationListSchema>

export const GetSecurityConfigurationsResponseSchema = z.object({
  SecurityConfigurations: z
    .intersection(
      SecurityConfigurationListSchema,
      z.any().meta({ description: 'A list of security configurations.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if there are more security configurations to return.',
        }),
    )
    .exactOptional(),
})

export type GetSecurityConfigurationsResponse = z.infer<
  typeof GetSecurityConfigurationsResponseSchema
>

export const GetSecurityConfigurationsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
})

export type GetSecurityConfigurationsRequest = z.infer<
  typeof GetSecurityConfigurationsRequestSchema
>

export const GetSessionResponseSchema = z.object({
  Session: z
    .intersection(
      SessionSchema,
      z.any().meta({ description: 'The session object is returned in the response.' }),
    )
    .exactOptional(),
})

export type GetSessionResponse = z.infer<typeof GetSessionResponseSchema>

export const GetSessionRequestSchema = z.object({
  Id: z.intersection(NameStringSchema, z.any().meta({ description: 'The ID of the session. ' })),
  RequestOrigin: z
    .intersection(
      OrchestrationNameStringSchema,
      z.any().meta({ description: 'The origin of the request. ' }),
    )
    .exactOptional(),
})

export type GetSessionRequest = z.infer<typeof GetSessionRequestSchema>

export const StatementStateSchema = z.enum([
  'WAITING',
  'RUNNING',
  'AVAILABLE',
  'CANCELLING',
  'CANCELLED',
  'ERROR',
])

export type StatementState = z.infer<typeof StatementStateSchema>

export const StatementOutputDataSchema = z
  .object({
    TextPlain: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The code execution output in text format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The code execution output in JSON format.' })

export type StatementOutputData = z.infer<typeof StatementOutputDataSchema>

export const StatementOutputSchema = z
  .object({
    Data: z
      .intersection(
        StatementOutputDataSchema,
        z.any().meta({ description: 'The code execution output.' }),
      )
      .exactOptional(),
    ExecutionCount: z
      .intersection(
        IntegerValueSchema,
        z.any().meta({ description: 'The execution count of the output.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatementStateSchema,
        z.any().meta({ description: 'The status of the code execution output.' }),
      )
      .exactOptional(),
    ErrorName: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The name of the error in the output.' }),
      )
      .exactOptional(),
    ErrorValue: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The error value of the output.' }),
      )
      .exactOptional(),
    Traceback: z
      .intersection(
        OrchestrationStringListSchema,
        z.any().meta({ description: 'The traceback of the output.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The code execution output in JSON format.' })

export type StatementOutput = z.infer<typeof StatementOutputSchema>

export const LongValueSchema = z.int()

export type LongValue = z.infer<typeof LongValueSchema>

export const StatementSchema = z
  .object({
    Id: z
      .intersection(IntegerValueSchema, z.any().meta({ description: 'The ID of the statement.' }))
      .exactOptional(),
    Code: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The execution code of the statement.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StatementStateSchema,
        z.any().meta({ description: 'The state while request is actioned.' }),
      )
      .exactOptional(),
    Output: z
      .intersection(StatementOutputSchema, z.any().meta({ description: 'The output in JSON.' }))
      .exactOptional(),
    Progress: z
      .intersection(
        DoubleValueSchema,
        z.any().meta({ description: 'The code execution progress.' }),
      )
      .exactOptional(),
    StartedOn: z
      .intersection(
        LongValueSchema,
        z
          .any()
          .meta({ description: 'The unix time and date that the job definition was started.' }),
      )
      .exactOptional(),
    CompletedOn: z
      .intersection(
        LongValueSchema,
        z
          .any()
          .meta({ description: 'The unix time and date that the job definition was completed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The statement or request for a particular action to occur in a session.' })

export type Statement = z.infer<typeof StatementSchema>

export const GetStatementResponseSchema = z.object({
  Statement: z
    .intersection(StatementSchema, z.any().meta({ description: 'Returns the statement.' }))
    .exactOptional(),
})

export type GetStatementResponse = z.infer<typeof GetStatementResponseSchema>

export const GetStatementRequestSchema = z.object({
  SessionId: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The Session ID of the statement.' }),
  ),
  Id: z.intersection(IntegerValueSchema, z.any().meta({ description: 'The Id of the statement.' })),
  RequestOrigin: z
    .intersection(
      OrchestrationNameStringSchema,
      z.any().meta({ description: 'The origin of the request.' }),
    )
    .exactOptional(),
})

export type GetStatementRequest = z.infer<typeof GetStatementRequestSchema>

export const FederatedTableSchema = z
  .object({
    Identifier: z
      .intersection(
        FederationIdentifierSchema,
        z.any().meta({ description: 'A unique identifier for the federated table.' }),
      )
      .exactOptional(),
    DatabaseIdentifier: z
      .intersection(
        FederationIdentifierSchema,
        z.any().meta({ description: 'A unique identifier for the federated database.' }),
      )
      .exactOptional(),
    ConnectionName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the connection to the external metastore.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A table that points to an entity outside the Glue Data Catalog.' })

export type FederatedTable = z.infer<typeof FederatedTableSchema>

export const TableSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description: 'The table name. For Hive compatibility, this must be entirely lowercase.',
        }),
    ),
    DatabaseName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the database where the table metadata resides. For Hive compatibility, this must be all lowercase.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A description of the table.' }),
      )
      .exactOptional(),
    Owner: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The owner of the table.' }))
      .exactOptional(),
    CreateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time when the table definition was created in the Data Catalog.',
          }),
      )
      .exactOptional(),
    UpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that the table was updated.' }),
      )
      .exactOptional(),
    LastAccessTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The last time that the table was accessed. This is usually taken from HDFS, and might not be reliable.',
          }),
      )
      .exactOptional(),
    LastAnalyzedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The last time that column statistics were computed for this table.',
          }),
      )
      .exactOptional(),
    Retention: z
      .intersection(
        NonNegativeIntegerSchema,
        z.any().meta({ description: 'The retention time for this table.' }),
      )
      .exactOptional(),
    StorageDescriptor: z
      .intersection(
        StorageDescriptorSchema,
        z
          .any()
          .meta({
            description:
              'A storage descriptor containing information about the physical storage of this table.',
          }),
      )
      .exactOptional(),
    PartitionKeys: z
      .intersection(
        ColumnListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of columns by which the table is partitioned. Only primitive types are supported as partition keys.</p> <p>When you create a table used by Amazon Athena, and you do not specify any <code>partitionKeys</code>, you must at least set the value of <code>partitionKeys</code> to an empty list. For example:</p> <p> <code>"PartitionKeys": []</code> </p>',
          }),
      )
      .exactOptional(),
    ViewOriginalText: z
      .intersection(
        ViewTextStringSchema,
        z
          .any()
          .meta({
            description:
              'Included for Apache Hive compatibility. Not used in the normal course of Glue operations. If the table is a <code>VIRTUAL_VIEW</code>, certain Athena configuration encoded in base64.',
          }),
      )
      .exactOptional(),
    ViewExpandedText: z
      .intersection(
        ViewTextStringSchema,
        z
          .any()
          .meta({
            description:
              'Included for Apache Hive compatibility. Not used in the normal course of Glue operations.',
          }),
      )
      .exactOptional(),
    TableType: z
      .intersection(
        TableTypeStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of this table. Glue will create tables with the <code>EXTERNAL_TABLE</code> type. Other services, such as Athena, may create tables with additional table types. </p> <p>Glue related table types:</p> <dl> <dt>EXTERNAL_TABLE</dt> <dd> <p>Hive compatible attribute - indicates a non-Hive managed table.</p> </dd> <dt>GOVERNED</dt> <dd> <p>Used by Lake Formation. The Glue Data Catalog understands <code>GOVERNED</code>.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z
          .any()
          .meta({
            description: 'These key-value pairs define properties associated with the table.',
          }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The person or entity who created the table.' }),
      )
      .exactOptional(),
    IsRegisteredWithLakeFormation: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the table has been registered with Lake Formation.',
          }),
      )
      .exactOptional(),
    TargetTable: z
      .intersection(
        TableIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'A <code>TableIdentifier</code> structure that describes a target table for resource linking.',
          }),
      )
      .exactOptional(),
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z.any().meta({ description: 'The ID of the Data Catalog in which the table resides.' }),
      )
      .exactOptional(),
    VersionId: z
      .intersection(
        VersionStringSchema,
        z.any().meta({ description: 'The ID of the table version.' }),
      )
      .exactOptional(),
    FederatedTable: z
      .intersection(
        FederatedTableSchema,
        z
          .any()
          .meta({
            description:
              'A <code>FederatedTable</code> structure that references an entity outside the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a collection of related data organized in columns and rows.' })

export type Table = z.infer<typeof TableSchema>

export const GetTableResponseSchema = z.object({
  Table: z
    .intersection(
      TableSchema,
      z
        .any()
        .meta({ description: 'The <code>Table</code> object that defines the specified table.' }),
    )
    .exactOptional(),
})

export type GetTableResponse = z.infer<typeof GetTableResponseSchema>

export const GetTableRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  Name: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the table for which to retrieve the definition. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  TransactionId: z
    .intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'The transaction ID at which to read the table contents. ' }),
    )
    .exactOptional(),
  QueryAsOfTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
        }),
    )
    .exactOptional(),
})

export type GetTableRequest = z.infer<typeof GetTableRequestSchema>

export const TableVersionSchema = z
  .object({
    Table: z
      .intersection(TableSchema, z.any().meta({ description: 'The table in question.' }))
      .exactOptional(),
    VersionId: z
      .intersection(
        VersionStringSchema,
        z
          .any()
          .meta({
            description:
              'The ID value that identifies this table version. A <code>VersionId</code> is a string representation of an integer. Each version is incremented by 1.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a version of a table.' })

export type TableVersion = z.infer<typeof TableVersionSchema>

export const GetTableVersionResponseSchema = z.object({
  TableVersion: z
    .intersection(TableVersionSchema, z.any().meta({ description: 'The requested table version.' }))
    .exactOptional(),
})

export type GetTableVersionResponse = z.infer<typeof GetTableVersionResponseSchema>

export const GetTableVersionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the table. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  VersionId: z
    .intersection(
      VersionStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID value of the table version to be retrieved. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1. ',
        }),
    )
    .exactOptional(),
})

export type GetTableVersionRequest = z.infer<typeof GetTableVersionRequestSchema>

export const GetTableVersionsListSchema = z.array(TableVersionSchema)

export type GetTableVersionsList = z.infer<typeof GetTableVersionsListSchema>

export const GetTableVersionsResponseSchema = z.object({
  TableVersions: z
    .intersection(
      GetTableVersionsListSchema,
      z
        .any()
        .meta({
          description: 'A list of strings identifying available versions of the specified table.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if the list of available versions does not include the last one.',
        }),
    )
    .exactOptional(),
})

export type GetTableVersionsResponse = z.infer<typeof GetTableVersionsResponseSchema>

export const GetTableVersionsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the table. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A continuation token, if this is not the first call.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      CatalogGetterPageSizeSchema,
      z
        .any()
        .meta({ description: 'The maximum number of table versions to return in one response.' }),
    )
    .exactOptional(),
})

export type GetTableVersionsRequest = z.infer<typeof GetTableVersionsRequestSchema>

export const TableListSchema = z.array(TableSchema)

export type TableList = z.infer<typeof TableListSchema>

export const GetTablesResponseSchema = z.object({
  TableList: z
    .intersection(
      TableListSchema,
      z.any().meta({ description: 'A list of the requested <code>Table</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, present if the current list segment is not the last.',
        }),
    )
    .exactOptional(),
})

export type GetTablesResponse = z.infer<typeof GetTablesResponseSchema>

export const FilterStringSchema = z.string().min(0).max(2048)

export type FilterString = z.infer<typeof FilterStringSchema>

export const GetTablesRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The database in the catalog whose tables to list. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  Expression: z
    .intersection(
      FilterStringSchema,
      z
        .any()
        .meta({
          description:
            'A regular expression pattern. If present, only those tables whose names match the pattern are returned.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({ description: 'A continuation token, included if this is a continuation call.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      CatalogGetterPageSizeSchema,
      z.any().meta({ description: 'The maximum number of tables to return in a single response.' }),
    )
    .exactOptional(),
  TransactionId: z
    .intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'The transaction ID at which to read the table contents.' }),
    )
    .exactOptional(),
  QueryAsOfTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
        }),
    )
    .exactOptional(),
})

export type GetTablesRequest = z.infer<typeof GetTablesRequestSchema>

export const GetTagsResponseSchema = z.object({
  Tags: z
    .intersection(TagsMapSchema, z.any().meta({ description: 'The requested tags.' }))
    .exactOptional(),
})

export type GetTagsResponse = z.infer<typeof GetTagsResponseSchema>

export const GetTagsRequestSchema = z.object({
  ResourceArn: z.intersection(
    GlueResourceArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the resource for which to retrieve tags.',
      }),
  ),
})

export type GetTagsRequest = z.infer<typeof GetTagsRequestSchema>

export const GetTriggerResponseSchema = z.object({
  Trigger: z
    .intersection(TriggerSchema, z.any().meta({ description: 'The requested trigger definition.' }))
    .exactOptional(),
})

export type GetTriggerResponse = z.infer<typeof GetTriggerResponseSchema>

export const GetTriggerRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the trigger to retrieve.' }),
  ),
})

export type GetTriggerRequest = z.infer<typeof GetTriggerRequestSchema>

export const GetTriggersResponseSchema = z.object({
  Triggers: z
    .intersection(
      TriggerListSchema,
      z.any().meta({ description: 'A list of triggers for the specified job.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if not all the requested triggers have yet been returned.',
        }),
    )
    .exactOptional(),
})

export type GetTriggersResponse = z.infer<typeof GetTriggersResponseSchema>

export const GetTriggersRequestSchema = z.object({
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
  DependentJobName: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the job to retrieve triggers for. The trigger that can start this job is returned, and if there is no such trigger, all triggers are returned.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of the response.' }),
    )
    .exactOptional(),
})

export type GetTriggersRequest = z.infer<typeof GetTriggersRequestSchema>

export const GetUnfilteredPartitionMetadataResponseSchema = z.object({
  Partition: z
    .intersection(
      PartitionSchema,
      z.any().meta({ description: 'A Partition object containing the partition metadata.' }),
    )
    .exactOptional(),
  AuthorizedColumns: z
    .intersection(
      NameStringListSchema,
      z
        .any()
        .meta({ description: 'A list of column names that the user has been granted access to.' }),
    )
    .exactOptional(),
  IsRegisteredWithLakeFormation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that indicates whether the partition location is registered with Lake Formation.',
        }),
    )
    .exactOptional(),
})

export type GetUnfilteredPartitionMetadataResponse = z.infer<
  typeof GetUnfilteredPartitionMetadataResponseSchema
>

export const AuditContextStringSchema = z.string().min(0).max(2048)

export type AuditContextString = z.infer<typeof AuditContextStringSchema>

export const AuditColumnNamesListSchema = z.array(ColumnNameStringSchema)

export type AuditColumnNamesList = z.infer<typeof AuditColumnNamesListSchema>

export const AuditContextSchema = z
  .object({
    AdditionalAuditContext: z
      .intersection(
        AuditContextStringSchema,
        z
          .any()
          .meta({ description: 'A string containing the additional audit context information.' }),
      )
      .exactOptional(),
    RequestedColumns: z
      .intersection(
        AuditColumnNamesListSchema,
        z.any().meta({ description: 'The requested columns for audit.' }),
      )
      .exactOptional(),
    AllColumnsRequested: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'All columns request for audit.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure containing the Lake Formation audit context.' })

export type AuditContext = z.infer<typeof AuditContextSchema>

export const PermissionTypeSchema = z.enum([
  'COLUMN_PERMISSION',
  'CELL_FILTER_PERMISSION',
  'NESTED_PERMISSION',
  'NESTED_CELL_PERMISSION',
])

export type PermissionType = z.infer<typeof PermissionTypeSchema>

export const PermissionTypeListSchema = z.array(PermissionTypeSchema).min(1).max(255)

export type PermissionTypeList = z.infer<typeof PermissionTypeListSchema>

export const GetUnfilteredPartitionMetadataRequestSchema = z.object({
  CatalogId: z.intersection(
    CatalogIdStringSchema,
    z.any().meta({ description: 'The catalog ID where the partition resides.' }),
  ),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: '(Required) Specifies the name of a database that contains the partition.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: '(Required) Specifies the name of a table that contains the partition.',
      }),
  ),
  PartitionValues: z.intersection(
    ValueStringListSchema,
    z.any().meta({ description: '(Required) A list of partition key values.' }),
  ),
  AuditContext: z
    .intersection(
      AuditContextSchema,
      z
        .any()
        .meta({ description: 'A structure containing Lake Formation audit context information.' }),
    )
    .exactOptional(),
  SupportedPermissionTypes: z.intersection(
    PermissionTypeListSchema,
    z.any().meta({ description: '(Required) A list of supported permission types. ' }),
  ),
})

export type GetUnfilteredPartitionMetadataRequest = z.infer<
  typeof GetUnfilteredPartitionMetadataRequestSchema
>

export const PermissionTypeMismatchExceptionSchema = z.any()

export type PermissionTypeMismatchException = z.infer<typeof PermissionTypeMismatchExceptionSchema>

export const UnfilteredPartitionSchema = z
  .object({
    Partition: z
      .intersection(PartitionSchema, z.any().meta({ description: 'The partition object.' }))
      .exactOptional(),
    AuthorizedColumns: z
      .intersection(
        NameStringListSchema,
        z.any().meta({ description: 'The list of columns the user has permissions to access.' }),
      )
      .exactOptional(),
    IsRegisteredWithLakeFormation: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating that the partition location is registered with Lake Formation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A partition that contains unfiltered metadata.' })

export type UnfilteredPartition = z.infer<typeof UnfilteredPartitionSchema>

export const UnfilteredPartitionListSchema = z.array(UnfilteredPartitionSchema)

export type UnfilteredPartitionList = z.infer<typeof UnfilteredPartitionListSchema>

export const GetUnfilteredPartitionsMetadataResponseSchema = z.object({
  UnfilteredPartitions: z
    .intersection(
      UnfilteredPartitionListSchema,
      z.any().meta({ description: 'A list of requested partitions.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if the returned list of partitions does not include the last one.',
        }),
    )
    .exactOptional(),
})

export type GetUnfilteredPartitionsMetadataResponse = z.infer<
  typeof GetUnfilteredPartitionsMetadataResponseSchema
>

export const GetUnfilteredPartitionsMetadataRequestSchema = z.object({
  CatalogId: z.intersection(
    CatalogIdStringSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Data Catalog where the partitions in question reside. If none is provided, the AWS account ID is used by default. ',
      }),
  ),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the catalog database where the partitions reside.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the table that contains the partition.' }),
  ),
  Expression: z
    .intersection(
      PredicateStringSchema,
      z
        .any()
        .meta({
          description:
            "<p>An expression that filters the partitions to be returned.</p> <p>The expression uses SQL syntax similar to the SQL <code>WHERE</code> filter clause. The SQL statement parser <a href=\"http://jsqlparser.sourceforge.net/home.php\">JSQLParser</a> parses the expression. </p> <p> <i>Operators</i>: The following are the operators that you can use in the <code>Expression</code> API call:</p> <dl> <dt>=</dt> <dd> <p>Checks whether the values of the two operands are equal; if yes, then the condition becomes true.</p> <p>Example: Assume 'variable a' holds 10 and 'variable b' holds 20. </p> <p>(a = b) is not true.</p> </dd> <dt>&lt; &gt;</dt> <dd> <p>Checks whether the values of two operands are equal; if the values are not equal, then the condition becomes true.</p> <p>Example: (a &lt; &gt; b) is true.</p> </dd> <dt>&gt;</dt> <dd> <p>Checks whether the value of the left operand is greater than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt; b) is not true.</p> </dd> <dt>&lt;</dt> <dd> <p>Checks whether the value of the left operand is less than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt; b) is true.</p> </dd> <dt>&gt;=</dt> <dd> <p>Checks whether the value of the left operand is greater than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt;= b) is not true.</p> </dd> <dt>&lt;=</dt> <dd> <p>Checks whether the value of the left operand is less than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt;= b) is true.</p> </dd> <dt>AND, OR, IN, BETWEEN, LIKE, NOT, IS NULL</dt> <dd> <p>Logical operators.</p> </dd> </dl> <p> <i>Supported Partition Key Types</i>: The following are the supported partition keys.</p> <ul> <li> <p> <code>string</code> </p> </li> <li> <p> <code>date</code> </p> </li> <li> <p> <code>timestamp</code> </p> </li> <li> <p> <code>int</code> </p> </li> <li> <p> <code>bigint</code> </p> </li> <li> <p> <code>long</code> </p> </li> <li> <p> <code>tinyint</code> </p> </li> <li> <p> <code>smallint</code> </p> </li> <li> <p> <code>decimal</code> </p> </li> </ul> <p>If an type is encountered that is not valid, an exception is thrown. </p>",
        }),
    )
    .exactOptional(),
  AuditContext: z
    .intersection(
      AuditContextSchema,
      z
        .any()
        .meta({ description: 'A structure containing Lake Formation audit context information.' }),
    )
    .exactOptional(),
  SupportedPermissionTypes: z.intersection(
    PermissionTypeListSchema,
    z.any().meta({ description: 'A list of supported permission types. ' }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if this is not the first call to retrieve these partitions.',
        }),
    )
    .exactOptional(),
  Segment: z
    .intersection(
      SegmentSchema,
      z
        .any()
        .meta({ description: "The segment of the table's partitions to scan in this request." }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({ description: 'The maximum number of partitions to return in a single response.' }),
    )
    .exactOptional(),
})

export type GetUnfilteredPartitionsMetadataRequest = z.infer<
  typeof GetUnfilteredPartitionsMetadataRequestSchema
>

export const ColumnRowFilterSchema = z
  .object({
    ColumnName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'A string containing the name of the column.' }),
      )
      .exactOptional(),
    RowFilterExpression: z
      .intersection(
        PredicateStringSchema,
        z.any().meta({ description: 'A string containing the row-level filter expression.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A filter that uses both column-level and row-level filtering.' })

export type ColumnRowFilter = z.infer<typeof ColumnRowFilterSchema>

export const ColumnRowFilterListSchema = z.array(ColumnRowFilterSchema)

export type ColumnRowFilterList = z.infer<typeof ColumnRowFilterListSchema>

export const GetUnfilteredTableMetadataResponseSchema = z.object({
  Table: z
    .intersection(
      TableSchema,
      z.any().meta({ description: 'A Table object containing the table metadata.' }),
    )
    .exactOptional(),
  AuthorizedColumns: z
    .intersection(
      NameStringListSchema,
      z
        .any()
        .meta({ description: 'A list of column names that the user has been granted access to.' }),
    )
    .exactOptional(),
  IsRegisteredWithLakeFormation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that indicates whether the partition location is registered with Lake Formation.',
        }),
    )
    .exactOptional(),
  CellFilters: z
    .intersection(
      ColumnRowFilterListSchema,
      z.any().meta({ description: 'A list of column row filters.' }),
    )
    .exactOptional(),
})

export type GetUnfilteredTableMetadataResponse = z.infer<
  typeof GetUnfilteredTableMetadataResponseSchema
>

export const GetUnfilteredTableMetadataRequestSchema = z.object({
  CatalogId: z.intersection(
    CatalogIdStringSchema,
    z.any().meta({ description: 'The catalog ID where the table resides.' }),
  ),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: '(Required) Specifies the name of a database that contains the table.',
      }),
  ),
  Name: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          '(Required) Specifies the name of a table for which you are requesting metadata.',
      }),
  ),
  AuditContext: z
    .intersection(
      AuditContextSchema,
      z
        .any()
        .meta({ description: 'A structure containing Lake Formation audit context information.' }),
    )
    .exactOptional(),
  SupportedPermissionTypes: z.intersection(
    PermissionTypeListSchema,
    z.any().meta({ description: '(Required) A list of supported permission types. ' }),
  ),
})

export type GetUnfilteredTableMetadataRequest = z.infer<
  typeof GetUnfilteredTableMetadataRequestSchema
>

export const UserDefinedFunctionSchema = z
  .object({
    FunctionName: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of the function.' }))
      .exactOptional(),
    DatabaseName: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({ description: 'The name of the catalog database that contains the function.' }),
      )
      .exactOptional(),
    ClassName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The Java class that contains the function code.' }),
      )
      .exactOptional(),
    OwnerName: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The owner of the function.' }))
      .exactOptional(),
    OwnerType: z
      .intersection(PrincipalTypeSchema, z.any().meta({ description: 'The owner type.' }))
      .exactOptional(),
    CreateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the function was created.' }),
      )
      .exactOptional(),
    ResourceUris: z
      .intersection(
        ResourceUriListSchema,
        z.any().meta({ description: 'The resource URIs for the function.' }),
      )
      .exactOptional(),
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z.any().meta({ description: 'The ID of the Data Catalog in which the function resides.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the equivalent of a Hive user-defined function (<code>UDF</code>) definition.',
  })

export type UserDefinedFunction = z.infer<typeof UserDefinedFunctionSchema>

export const GetUserDefinedFunctionResponseSchema = z.object({
  UserDefinedFunction: z
    .intersection(
      UserDefinedFunctionSchema,
      z.any().meta({ description: 'The requested function definition.' }),
    )
    .exactOptional(),
})

export type GetUserDefinedFunctionResponse = z.infer<typeof GetUserDefinedFunctionResponseSchema>

export const GetUserDefinedFunctionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the function to be retrieved is located. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({ description: 'The name of the catalog database where the function is located.' }),
  ),
  FunctionName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the function.' }),
  ),
})

export type GetUserDefinedFunctionRequest = z.infer<typeof GetUserDefinedFunctionRequestSchema>

export const UserDefinedFunctionListSchema = z.array(UserDefinedFunctionSchema)

export type UserDefinedFunctionList = z.infer<typeof UserDefinedFunctionListSchema>

export const GetUserDefinedFunctionsResponseSchema = z.object({
  UserDefinedFunctions: z
    .intersection(
      UserDefinedFunctionListSchema,
      z.any().meta({ description: 'A list of requested function definitions.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if the list of functions returned does not include the last requested function.',
        }),
    )
    .exactOptional(),
})

export type GetUserDefinedFunctionsResponse = z.infer<typeof GetUserDefinedFunctionsResponseSchema>

export const GetUserDefinedFunctionsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the functions to be retrieved are located. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the catalog database where the functions are located. If none is provided, functions from all the databases across the catalog will be returned.',
        }),
    )
    .exactOptional(),
  Pattern: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'An optional function-name pattern string that filters the function definitions returned.',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      CatalogGetterPageSizeSchema,
      z.any().meta({ description: 'The maximum number of functions to return in one response.' }),
    )
    .exactOptional(),
})

export type GetUserDefinedFunctionsRequest = z.infer<typeof GetUserDefinedFunctionsRequestSchema>

export const GetWorkflowResponseSchema = z.object({
  Workflow: z
    .intersection(
      WorkflowSchema,
      z.any().meta({ description: 'The resource metadata for the workflow.' }),
    )
    .exactOptional(),
})

export type GetWorkflowResponse = z.infer<typeof GetWorkflowResponseSchema>

export const GetWorkflowRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the workflow to retrieve.' }),
  ),
  IncludeGraph: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether to include a graph when returning the workflow resource metadata.',
        }),
    )
    .exactOptional(),
})

export type GetWorkflowRequest = z.infer<typeof GetWorkflowRequestSchema>

export const GetWorkflowRunResponseSchema = z.object({
  Run: z
    .intersection(
      WorkflowRunSchema,
      z.any().meta({ description: 'The requested workflow run metadata.' }),
    )
    .exactOptional(),
})

export type GetWorkflowRunResponse = z.infer<typeof GetWorkflowRunResponseSchema>

export const GetWorkflowRunRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the workflow being run.' }),
  ),
  RunId: z.intersection(
    IdStringSchema,
    z.any().meta({ description: 'The ID of the workflow run.' }),
  ),
  IncludeGraph: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description: 'Specifies whether to include the workflow graph in response or not.',
        }),
    )
    .exactOptional(),
})

export type GetWorkflowRunRequest = z.infer<typeof GetWorkflowRunRequestSchema>

export const GetWorkflowRunPropertiesResponseSchema = z.object({
  RunProperties: z
    .intersection(
      WorkflowRunPropertiesSchema,
      z
        .any()
        .meta({
          description: 'The workflow run properties which were set during the specified run.',
        }),
    )
    .exactOptional(),
})

export type GetWorkflowRunPropertiesResponse = z.infer<
  typeof GetWorkflowRunPropertiesResponseSchema
>

export const GetWorkflowRunPropertiesRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the workflow which was run.' }),
  ),
  RunId: z.intersection(
    IdStringSchema,
    z
      .any()
      .meta({ description: 'The ID of the workflow run whose run properties should be returned.' }),
  ),
})

export type GetWorkflowRunPropertiesRequest = z.infer<typeof GetWorkflowRunPropertiesRequestSchema>

export const WorkflowRunsSchema = z.array(WorkflowRunSchema).min(1).max(1000)

export type WorkflowRuns = z.infer<typeof WorkflowRunsSchema>

export const GetWorkflowRunsResponseSchema = z.object({
  Runs: z
    .intersection(
      WorkflowRunsSchema,
      z.any().meta({ description: 'A list of workflow run metadata objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if not all requested workflow runs have been returned.',
        }),
    )
    .exactOptional(),
})

export type GetWorkflowRunsResponse = z.infer<typeof GetWorkflowRunsResponseSchema>

export const GetWorkflowRunsRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({ description: 'Name of the workflow whose metadata of runs should be returned.' }),
  ),
  IncludeGraph: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description: 'Specifies whether to include the workflow graph in response or not.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The maximum size of the response.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of workflow runs to be included in the response.',
        }),
    )
    .exactOptional(),
})

export type GetWorkflowRunsRequest = z.infer<typeof GetWorkflowRunsRequestSchema>

export const ImportCatalogToGlueResponseSchema = z.object({})

export type ImportCatalogToGlueResponse = z.infer<typeof ImportCatalogToGlueResponseSchema>

export const ImportCatalogToGlueRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the catalog to import. Currently, this should be the Amazon Web Services account ID.',
        }),
    )
    .exactOptional(),
})

export type ImportCatalogToGlueRequest = z.infer<typeof ImportCatalogToGlueRequestSchema>

export const ListBlueprintsResponseSchema = z.object({
  Blueprints: z
    .intersection(
      BlueprintNamesSchema,
      z.any().meta({ description: 'List of names of blueprints in the account.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if not all blueprint names have been returned.',
        }),
    )
    .exactOptional(),
})

export type ListBlueprintsResponse = z.infer<typeof ListBlueprintsResponseSchema>

export const ListBlueprintsRequestSchema = z.object({
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation request.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of a list to return.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: 'Filters the list by an Amazon Web Services resource tag.' }),
    )
    .exactOptional(),
})

export type ListBlueprintsRequest = z.infer<typeof ListBlueprintsRequestSchema>

export const ListCrawlersResponseSchema = z.object({
  CrawlerNames: z
    .intersection(
      CrawlerNameListSchema,
      z
        .any()
        .meta({
          description:
            'The names of all crawlers in the account, or the crawlers with the specified tags.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if the returned list does not contain the last metric available.',
        }),
    )
    .exactOptional(),
})

export type ListCrawlersResponse = z.infer<typeof ListCrawlersResponseSchema>

export const ListCrawlersRequestSchema = z.object({
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of a list to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation request.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
    )
    .exactOptional(),
})

export type ListCrawlersRequest = z.infer<typeof ListCrawlersRequestSchema>

export const CrawlIdSchema = z.string()

export type CrawlId = z.infer<typeof CrawlIdSchema>

export const CrawlerHistoryStateSchema = z.enum(['RUNNING', 'COMPLETED', 'FAILED', 'STOPPED'])

export type CrawlerHistoryState = z.infer<typeof CrawlerHistoryStateSchema>

export const CrawlerHistorySchema = z
  .object({
    CrawlId: z
      .intersection(
        CrawlIdSchema,
        z.any().meta({ description: 'A UUID identifier for each crawl.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        CrawlerHistoryStateSchema,
        z.any().meta({ description: 'The state of the crawl.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time on which the crawl started.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time on which the crawl ended.' }),
      )
      .exactOptional(),
    Summary: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'A run summary for the specific crawl in JSON. Contains the catalog tables and partitions that were added, updated, or deleted.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionStringSchema,
        z
          .any()
          .meta({
            description: 'If an error occurred, the error message associated with the crawl.',
          }),
      )
      .exactOptional(),
    LogGroup: z
      .intersection(
        LogGroupSchema,
        z.any().meta({ description: 'The log group associated with the crawl.' }),
      )
      .exactOptional(),
    LogStream: z
      .intersection(
        LogStreamSchema,
        z.any().meta({ description: 'The log stream associated with the crawl.' }),
      )
      .exactOptional(),
    MessagePrefix: z
      .intersection(
        MessagePrefixSchema,
        z.any().meta({ description: 'The prefix for a CloudWatch message about this crawl.' }),
      )
      .exactOptional(),
    DPUHour: z
      .intersection(
        NonNegativeDoubleSchema,
        z
          .any()
          .meta({
            description: 'The number of data processing units (DPU) used in hours for the crawl.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the information for a run of a crawler.' })

export type CrawlerHistory = z.infer<typeof CrawlerHistorySchema>

export const CrawlerHistoryListSchema = z.array(CrawlerHistorySchema)

export type CrawlerHistoryList = z.infer<typeof CrawlerHistoryListSchema>

export const ListCrawlsResponseSchema = z.object({
  Crawls: z
    .intersection(
      CrawlerHistoryListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>CrawlerHistory</code> objects representing the crawl runs that meet your criteria.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
    )
    .exactOptional(),
})

export type ListCrawlsResponse = z.infer<typeof ListCrawlsResponseSchema>

export const FieldNameSchema = z.enum(['CRAWL_ID', 'STATE', 'START_TIME', 'END_TIME', 'DPU_HOUR'])

export type FieldName = z.infer<typeof FieldNameSchema>

export const FilterOperatorSchema = z.enum(['GT', 'GE', 'LT', 'LE', 'EQ', 'NE'])

export type FilterOperator = z.infer<typeof FilterOperatorSchema>

export const CrawlsFilterSchema = z
  .object({
    FieldName: z
      .intersection(
        FieldNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>A key used to filter the crawler runs for a specified crawler. Valid values for each of the field names are:</p> <ul> <li> <p> <code>CRAWL_ID</code>: A string representing the UUID identifier for a crawl.</p> </li> <li> <p> <code>STATE</code>: A string representing the state of the crawl.</p> </li> <li> <p> <code>START_TIME</code> and <code>END_TIME</code>: The epoch timestamp in milliseconds.</p> </li> <li> <p> <code>DPU_HOUR</code>: The number of data processing unit (DPU) hours used for the crawl.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FilterOperator: z
      .intersection(
        FilterOperatorSchema,
        z
          .any()
          .meta({
            description:
              '<p>A defined comparator that operates on the value. The available operators are:</p> <ul> <li> <p> <code>GT</code>: Greater than.</p> </li> <li> <p> <code>GE</code>: Greater than or equal to.</p> </li> <li> <p> <code>LT</code>: Less than.</p> </li> <li> <p> <code>LE</code>: Less than or equal to.</p> </li> <li> <p> <code>EQ</code>: Equal to.</p> </li> <li> <p> <code>NE</code>: Not equal to.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FieldValue: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The value provided for comparison on the crawl field. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of fields, comparators and value that you can use to filter the crawler runs for a specified crawler.',
  })

export type CrawlsFilter = z.infer<typeof CrawlsFilterSchema>

export const CrawlsFilterListSchema = z.array(CrawlsFilterSchema)

export type CrawlsFilterList = z.infer<typeof CrawlsFilterListSchema>

export const ListCrawlsRequestSchema = z.object({
  CrawlerName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the crawler whose runs you want to retrieve.' }),
  ),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. The default is 20, and maximum is 100.',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      CrawlsFilterListSchema,
      z
        .any()
        .meta({
          description:
            'Filters the crawls by the criteria you specify in a list of <code>CrawlsFilter</code> objects.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
})

export type ListCrawlsRequest = z.infer<typeof ListCrawlsRequestSchema>

export const ListCustomEntityTypesResponseSchema = z.object({
  CustomEntityTypes: z
    .intersection(
      CustomEntityTypesSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>CustomEntityType</code> objects representing custom patterns.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A pagination token, if more results are available.' }),
    )
    .exactOptional(),
})

export type ListCustomEntityTypesResponse = z.infer<typeof ListCustomEntityTypesResponseSchema>

export const ListCustomEntityTypesRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A paginated token to offset the results.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsMapSchema, z.any().meta({ description: 'A list of key-value pair tags.' }))
    .exactOptional(),
})

export type ListCustomEntityTypesRequest = z.infer<typeof ListCustomEntityTypesRequestSchema>

export const DataQualityResultDescriptionSchema = z
  .object({
    ResultId: z
      .intersection(
        HashStringSchema,
        z.any().meta({ description: 'The unique result ID for this data quality result.' }),
      )
      .exactOptional(),
    DataSource: z
      .intersection(
        DataSourceSchema,
        z.any().meta({ description: 'The table name associated with the data quality result.' }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The job name associated with the data quality result.' }),
      )
      .exactOptional(),
    JobRunId: z
      .intersection(
        HashStringSchema,
        z.any().meta({ description: 'The job run ID associated with the data quality result.' }),
      )
      .exactOptional(),
    StartedOn: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time that the run started for this data quality result.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a data quality result.' })

export type DataQualityResultDescription = z.infer<typeof DataQualityResultDescriptionSchema>

export const DataQualityResultDescriptionListSchema = z.array(DataQualityResultDescriptionSchema)

export type DataQualityResultDescriptionList = z.infer<
  typeof DataQualityResultDescriptionListSchema
>

export const ListDataQualityResultsResponseSchema = z.object({
  Results: z.intersection(
    DataQualityResultDescriptionListSchema,
    z.any().meta({ description: 'A list of <code>DataQualityResultDescription</code> objects.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A pagination token, if more results are available.' }),
    )
    .exactOptional(),
})

export type ListDataQualityResultsResponse = z.infer<typeof ListDataQualityResultsResponseSchema>

export const DataQualityResultFilterCriteriaSchema = z
  .object({
    DataSource: z
      .intersection(
        DataSourceSchema,
        z
          .any()
          .meta({
            description:
              'Filter results by the specified data source. For example, retrieving all results for an Glue table.',
          }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'Filter results by the specified job name.' }),
      )
      .exactOptional(),
    JobRunId: z
      .intersection(
        HashStringSchema,
        z.any().meta({ description: 'Filter results by the specified job run ID.' }),
      )
      .exactOptional(),
    StartedAfter: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Filter results by runs that started after this time.' }),
      )
      .exactOptional(),
    StartedBefore: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Filter results by runs that started before this time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Criteria used to return data quality results.' })

export type DataQualityResultFilterCriteria = z.infer<typeof DataQualityResultFilterCriteriaSchema>

export const ListDataQualityResultsRequestSchema = z.object({
  Filter: z
    .intersection(
      DataQualityResultFilterCriteriaSchema,
      z.any().meta({ description: 'The filter criteria.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A paginated token to offset the results.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type ListDataQualityResultsRequest = z.infer<typeof ListDataQualityResultsRequestSchema>

export const DataQualityRuleRecommendationRunDescriptionSchema = z
  .object({
    RunId: z
      .intersection(
        HashStringSchema,
        z.any().meta({ description: 'The unique run identifier associated with this run.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(TaskStatusTypeSchema, z.any().meta({ description: 'The status for this run.' }))
      .exactOptional(),
    StartedOn: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time when this run started.' }),
      )
      .exactOptional(),
    DataSource: z
      .intersection(
        DataSourceSchema,
        z
          .any()
          .meta({
            description: 'The data source (Glue table) associated with the recommendation run.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the result of a data quality rule recommendation run.' })

export type DataQualityRuleRecommendationRunDescription = z.infer<
  typeof DataQualityRuleRecommendationRunDescriptionSchema
>

export const DataQualityRuleRecommendationRunListSchema = z.array(
  DataQualityRuleRecommendationRunDescriptionSchema,
)

export type DataQualityRuleRecommendationRunList = z.infer<
  typeof DataQualityRuleRecommendationRunListSchema
>

export const ListDataQualityRuleRecommendationRunsResponseSchema = z.object({
  Runs: z
    .intersection(
      DataQualityRuleRecommendationRunListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>DataQualityRuleRecommendationRunDescription</code> objects.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A pagination token, if more results are available.' }),
    )
    .exactOptional(),
})

export type ListDataQualityRuleRecommendationRunsResponse = z.infer<
  typeof ListDataQualityRuleRecommendationRunsResponseSchema
>

export const DataQualityRuleRecommendationRunFilterSchema = z
  .object({
    DataSource: z.intersection(
      DataSourceSchema,
      z.any().meta({ description: 'Filter based on a specified data source (Glue table).' }),
    ),
    StartedBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'Filter based on time for results started before provided time.' }),
      )
      .exactOptional(),
    StartedAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'Filter based on time for results started after provided time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A filter for listing data quality recommendation runs.' })

export type DataQualityRuleRecommendationRunFilter = z.infer<
  typeof DataQualityRuleRecommendationRunFilterSchema
>

export const ListDataQualityRuleRecommendationRunsRequestSchema = z.object({
  Filter: z
    .intersection(
      DataQualityRuleRecommendationRunFilterSchema,
      z.any().meta({ description: 'The filter criteria.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A paginated token to offset the results.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type ListDataQualityRuleRecommendationRunsRequest = z.infer<
  typeof ListDataQualityRuleRecommendationRunsRequestSchema
>

export const DataQualityRulesetEvaluationRunDescriptionSchema = z
  .object({
    RunId: z
      .intersection(
        HashStringSchema,
        z.any().meta({ description: 'The unique run identifier associated with this run.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(TaskStatusTypeSchema, z.any().meta({ description: 'The status for this run.' }))
      .exactOptional(),
    StartedOn: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time when the run started.' }),
      )
      .exactOptional(),
    DataSource: z
      .intersection(
        DataSourceSchema,
        z.any().meta({ description: 'The data source (an Glue table) associated with the run.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the result of a data quality ruleset evaluation run.' })

export type DataQualityRulesetEvaluationRunDescription = z.infer<
  typeof DataQualityRulesetEvaluationRunDescriptionSchema
>

export const DataQualityRulesetEvaluationRunListSchema = z.array(
  DataQualityRulesetEvaluationRunDescriptionSchema,
)

export type DataQualityRulesetEvaluationRunList = z.infer<
  typeof DataQualityRulesetEvaluationRunListSchema
>

export const ListDataQualityRulesetEvaluationRunsResponseSchema = z.object({
  Runs: z
    .intersection(
      DataQualityRulesetEvaluationRunListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>DataQualityRulesetEvaluationRunDescription</code> objects representing data quality ruleset runs.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A pagination token, if more results are available.' }),
    )
    .exactOptional(),
})

export type ListDataQualityRulesetEvaluationRunsResponse = z.infer<
  typeof ListDataQualityRulesetEvaluationRunsResponseSchema
>

export const DataQualityRulesetEvaluationRunFilterSchema = z
  .object({
    DataSource: z.intersection(
      DataSourceSchema,
      z
        .any()
        .meta({
          description: 'Filter based on a data source (an Glue table) associated with the run.',
        }),
    ),
    StartedBefore: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Filter results by runs that started before this time.' }),
      )
      .exactOptional(),
    StartedAfter: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Filter results by runs that started after this time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The filter criteria.' })

export type DataQualityRulesetEvaluationRunFilter = z.infer<
  typeof DataQualityRulesetEvaluationRunFilterSchema
>

export const ListDataQualityRulesetEvaluationRunsRequestSchema = z.object({
  Filter: z
    .intersection(
      DataQualityRulesetEvaluationRunFilterSchema,
      z.any().meta({ description: 'The filter criteria.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A paginated token to offset the results.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type ListDataQualityRulesetEvaluationRunsRequest = z.infer<
  typeof ListDataQualityRulesetEvaluationRunsRequestSchema
>

export const DataQualityRulesetListDetailsSchema = z
  .object({
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the data quality ruleset.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A description of the data quality ruleset.' }),
      )
      .exactOptional(),
    CreatedOn: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time the data quality ruleset was created.' }),
      )
      .exactOptional(),
    LastModifiedOn: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date and time the data quality ruleset was last modified.' }),
      )
      .exactOptional(),
    TargetTable: z
      .intersection(
        DataQualityTargetTableSchema,
        z.any().meta({ description: 'An object representing an Glue table.' }),
      )
      .exactOptional(),
    RecommendationRunId: z
      .intersection(
        HashStringSchema,
        z
          .any()
          .meta({
            description:
              'When a ruleset was created from a recommendation run, this run ID is generated to link the two together.',
          }),
      )
      .exactOptional(),
    RuleCount: z
      .intersection(
        NullableIntegerSchema,
        z.any().meta({ description: 'The number of rules in the ruleset.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes a data quality ruleset returned by <code>GetDataQualityRuleset</code>.',
  })

export type DataQualityRulesetListDetails = z.infer<typeof DataQualityRulesetListDetailsSchema>

export const DataQualityRulesetListSchema = z.array(DataQualityRulesetListDetailsSchema)

export type DataQualityRulesetList = z.infer<typeof DataQualityRulesetListSchema>

export const ListDataQualityRulesetsResponseSchema = z.object({
  Rulesets: z
    .intersection(
      DataQualityRulesetListSchema,
      z
        .any()
        .meta({
          description: 'A paginated list of rulesets for the specified list of Glue tables.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A pagination token, if more results are available.' }),
    )
    .exactOptional(),
})

export type ListDataQualityRulesetsResponse = z.infer<typeof ListDataQualityRulesetsResponseSchema>

export const DataQualityRulesetFilterCriteriaSchema = z
  .object({
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the ruleset filter criteria.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'The description of the ruleset filter criteria.' }),
      )
      .exactOptional(),
    CreatedBefore: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Filter on rulesets created before this date.' }),
      )
      .exactOptional(),
    CreatedAfter: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Filter on rulesets created after this date.' }),
      )
      .exactOptional(),
    LastModifiedBefore: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Filter on rulesets last modified before this date.' }),
      )
      .exactOptional(),
    LastModifiedAfter: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Filter on rulesets last modified after this date.' }),
      )
      .exactOptional(),
    TargetTable: z
      .intersection(
        DataQualityTargetTableSchema,
        z.any().meta({ description: 'The name and database name of the target table.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The criteria used to filter data quality rulesets.' })

export type DataQualityRulesetFilterCriteria = z.infer<
  typeof DataQualityRulesetFilterCriteriaSchema
>

export const ListDataQualityRulesetsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A paginated token to offset the results.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  Filter: z
    .intersection(
      DataQualityRulesetFilterCriteriaSchema,
      z.any().meta({ description: 'The filter criteria. ' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsMapSchema, z.any().meta({ description: 'A list of key-value pair tags.' }))
    .exactOptional(),
})

export type ListDataQualityRulesetsRequest = z.infer<typeof ListDataQualityRulesetsRequestSchema>

export const DevEndpointNameListSchema = z.array(NameStringSchema)

export type DevEndpointNameList = z.infer<typeof DevEndpointNameListSchema>

export const ListDevEndpointsResponseSchema = z.object({
  DevEndpointNames: z
    .intersection(
      DevEndpointNameListSchema,
      z
        .any()
        .meta({
          description:
            'The names of all the <code>DevEndpoint</code>s in the account, or the <code>DevEndpoint</code>s with the specified tags.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if the returned list does not contain the last metric available.',
        }),
    )
    .exactOptional(),
})

export type ListDevEndpointsResponse = z.infer<typeof ListDevEndpointsResponseSchema>

export const ListDevEndpointsRequestSchema = z.object({
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation request.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of a list to return.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
    )
    .exactOptional(),
})

export type ListDevEndpointsRequest = z.infer<typeof ListDevEndpointsRequestSchema>

export const ListJobsResponseSchema = z.object({
  JobNames: z
    .intersection(
      JobNameListSchema,
      z
        .any()
        .meta({
          description: 'The names of all jobs in the account, or the jobs with the specified tags.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if the returned list does not contain the last metric available.',
        }),
    )
    .exactOptional(),
})

export type ListJobsResponse = z.infer<typeof ListJobsResponseSchema>

export const ListJobsRequestSchema = z.object({
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation request.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of a list to return.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
    )
    .exactOptional(),
})

export type ListJobsRequest = z.infer<typeof ListJobsRequestSchema>

export const TransformIdListSchema = z.array(HashStringSchema)

export type TransformIdList = z.infer<typeof TransformIdListSchema>

export const ListMLTransformsResponseSchema = z.object({
  TransformIds: z.intersection(
    TransformIdListSchema,
    z
      .any()
      .meta({
        description:
          'The identifiers of all the machine learning transforms in the account, or the machine learning transforms with the specified tags.',
      }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if the returned list does not contain the last metric available.',
        }),
    )
    .exactOptional(),
})

export type ListMLTransformsResponse = z.infer<typeof ListMLTransformsResponseSchema>

export const ListMLTransformsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation request.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of a list to return.' }),
    )
    .exactOptional(),
  Filter: z
    .intersection(
      TransformFilterCriteriaSchema,
      z
        .any()
        .meta({
          description:
            'A <code>TransformFilterCriteria</code> used to filter the machine learning transforms.',
        }),
    )
    .exactOptional(),
  Sort: z
    .intersection(
      TransformSortCriteriaSchema,
      z
        .any()
        .meta({
          description:
            'A <code>TransformSortCriteria</code> used to sort the machine learning transforms.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
    )
    .exactOptional(),
})

export type ListMLTransformsRequest = z.infer<typeof ListMLTransformsRequestSchema>

export const RegistryListItemSchema = z
  .object({
    RegistryName: z
      .intersection(
        SchemaRegistryNameStringSchema,
        z.any().meta({ description: 'The name of the registry.' }),
      )
      .exactOptional(),
    RegistryArn: z
      .intersection(
        GlueResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the registry.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A description of the registry.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        RegistryStatusSchema,
        z.any().meta({ description: 'The status of the registry.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        CreatedTimestampSchema,
        z.any().meta({ description: 'The data the registry was created.' }),
      )
      .exactOptional(),
    UpdatedTime: z
      .intersection(
        UpdatedTimestampSchema,
        z.any().meta({ description: 'The date the registry was updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure containing the details for a registry.' })

export type RegistryListItem = z.infer<typeof RegistryListItemSchema>

export const RegistryListDefinitionSchema = z.array(RegistryListItemSchema)

export type RegistryListDefinition = z.infer<typeof RegistryListDefinitionSchema>

export const SchemaRegistryTokenStringSchema = z.string()

export type SchemaRegistryTokenString = z.infer<typeof SchemaRegistryTokenStringSchema>

export const ListRegistriesResponseSchema = z.object({
  Registries: z
    .intersection(
      RegistryListDefinitionSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>RegistryDetailedListItem</code> objects containing minimal details of each registry.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      SchemaRegistryTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
    )
    .exactOptional(),
})

export type ListRegistriesResponse = z.infer<typeof ListRegistriesResponseSchema>

export const MaxResultsNumberSchema = z.int().min(1).max(100)

export type MaxResultsNumber = z.infer<typeof MaxResultsNumberSchema>

export const ListRegistriesInputSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsNumberSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      SchemaRegistryTokenStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
})

export type ListRegistriesInput = z.infer<typeof ListRegistriesInputSchema>

export const SchemaVersionListItemSchema = z
  .object({
    SchemaArn: z
      .intersection(
        GlueResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
      )
      .exactOptional(),
    SchemaVersionId: z
      .intersection(
        SchemaVersionIdStringSchema,
        z.any().meta({ description: 'The unique identifier of the schema version.' }),
      )
      .exactOptional(),
    VersionNumber: z
      .intersection(
        VersionLongNumberSchema,
        z.any().meta({ description: 'The version number of the schema.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        SchemaVersionStatusSchema,
        z.any().meta({ description: 'The status of the schema version.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        CreatedTimestampSchema,
        z.any().meta({ description: 'The date and time the schema version was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object containing the details about a schema version.' })

export type SchemaVersionListItem = z.infer<typeof SchemaVersionListItemSchema>

export const SchemaVersionListSchema = z.array(SchemaVersionListItemSchema)

export type SchemaVersionList = z.infer<typeof SchemaVersionListSchema>

export const ListSchemaVersionsResponseSchema = z.object({
  Schemas: z
    .intersection(
      SchemaVersionListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>SchemaVersionList</code> objects containing details of each schema version.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      SchemaRegistryTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
    )
    .exactOptional(),
})

export type ListSchemaVersionsResponse = z.infer<typeof ListSchemaVersionsResponseSchema>

export const ListSchemaVersionsInputSchema = z.object({
  SchemaId: z.intersection(
    SchemaIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsNumberSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      SchemaRegistryTokenStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
})

export type ListSchemaVersionsInput = z.infer<typeof ListSchemaVersionsInputSchema>

export const SchemaListItemSchema = z
  .object({
    RegistryName: z
      .intersection(
        SchemaRegistryNameStringSchema,
        z.any().meta({ description: 'the name of the registry where the schema resides.' }),
      )
      .exactOptional(),
    SchemaName: z
      .intersection(
        SchemaRegistryNameStringSchema,
        z.any().meta({ description: 'The name of the schema.' }),
      )
      .exactOptional(),
    SchemaArn: z
      .intersection(
        GlueResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the schema.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A description for the schema.' }),
      )
      .exactOptional(),
    SchemaStatus: z
      .intersection(SchemaStatusSchema, z.any().meta({ description: 'The status of the schema.' }))
      .exactOptional(),
    CreatedTime: z
      .intersection(
        CreatedTimestampSchema,
        z.any().meta({ description: 'The date and time that a schema was created.' }),
      )
      .exactOptional(),
    UpdatedTime: z
      .intersection(
        UpdatedTimestampSchema,
        z.any().meta({ description: 'The date and time that a schema was updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains minimal details for a schema.' })

export type SchemaListItem = z.infer<typeof SchemaListItemSchema>

export const SchemaListDefinitionSchema = z.array(SchemaListItemSchema)

export type SchemaListDefinition = z.infer<typeof SchemaListDefinitionSchema>

export const ListSchemasResponseSchema = z.object({
  Schemas: z
    .intersection(
      SchemaListDefinitionSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>SchemaListItem</code> objects containing details of each schema.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      SchemaRegistryTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
    )
    .exactOptional(),
})

export type ListSchemasResponse = z.infer<typeof ListSchemasResponseSchema>

export const ListSchemasInputSchema = z.object({
  RegistryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsNumberSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      SchemaRegistryTokenStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
})

export type ListSchemasInput = z.infer<typeof ListSchemasInputSchema>

export const SessionIdListSchema = z.array(NameStringSchema)

export type SessionIdList = z.infer<typeof SessionIdListSchema>

export const SessionListSchema = z.array(SessionSchema)

export type SessionList = z.infer<typeof SessionListSchema>

export const OrchestrationTokenSchema = z.string().max(400000)

export type OrchestrationToken = z.infer<typeof OrchestrationTokenSchema>

export const ListSessionsResponseSchema = z.object({
  Ids: z
    .intersection(
      SessionIdListSchema,
      z.any().meta({ description: 'Returns the ID of the session. ' }),
    )
    .exactOptional(),
  Sessions: z
    .intersection(SessionListSchema, z.any().meta({ description: 'Returns the session object. ' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      OrchestrationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more result. ',
        }),
    )
    .exactOptional(),
})

export type ListSessionsResponse = z.infer<typeof ListSessionsResponseSchema>

export const ListSessionsRequestSchema = z.object({
  NextToken: z
    .intersection(
      OrchestrationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more result. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(PageSizeSchema, z.any().meta({ description: 'The maximum number of results. ' }))
    .exactOptional(),
  Tags: z
    .intersection(TagsMapSchema, z.any().meta({ description: 'Tags belonging to the session. ' }))
    .exactOptional(),
  RequestOrigin: z
    .intersection(
      OrchestrationNameStringSchema,
      z.any().meta({ description: 'The origin of the request. ' }),
    )
    .exactOptional(),
})

export type ListSessionsRequest = z.infer<typeof ListSessionsRequestSchema>

export const StatementListSchema = z.array(StatementSchema)

export type StatementList = z.infer<typeof StatementListSchema>

export const ListStatementsResponseSchema = z.object({
  Statements: z
    .intersection(
      StatementListSchema,
      z.any().meta({ description: 'Returns the list of statements.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      OrchestrationTokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if not all statements have yet been returned.',
        }),
    )
    .exactOptional(),
})

export type ListStatementsResponse = z.infer<typeof ListStatementsResponseSchema>

export const ListStatementsRequestSchema = z.object({
  SessionId: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The Session ID of the statements.' }),
  ),
  RequestOrigin: z
    .intersection(
      OrchestrationNameStringSchema,
      z.any().meta({ description: 'The origin of the request to list statements.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      OrchestrationTokenSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
})

export type ListStatementsRequest = z.infer<typeof ListStatementsRequestSchema>

export const ListTriggersResponseSchema = z.object({
  TriggerNames: z
    .intersection(
      TriggerNameListSchema,
      z
        .any()
        .meta({
          description:
            'The names of all triggers in the account, or the triggers with the specified tags.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if the returned list does not contain the last metric available.',
        }),
    )
    .exactOptional(),
})

export type ListTriggersResponse = z.infer<typeof ListTriggersResponseSchema>

export const ListTriggersRequestSchema = z.object({
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation request.' }),
    )
    .exactOptional(),
  DependentJobName: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the job for which to retrieve triggers. The trigger that can start this job is returned. If there is no such trigger, all triggers are returned.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of a list to return.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
    )
    .exactOptional(),
})

export type ListTriggersRequest = z.infer<typeof ListTriggersRequestSchema>

export const ListWorkflowsResponseSchema = z.object({
  Workflows: z
    .intersection(
      WorkflowNamesSchema,
      z.any().meta({ description: 'List of names of workflows in the account.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if not all workflow names have been returned.',
        }),
    )
    .exactOptional(),
})

export type ListWorkflowsResponse = z.infer<typeof ListWorkflowsResponseSchema>

export const ListWorkflowsRequestSchema = z.object({
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation request.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of a list to return.' }),
    )
    .exactOptional(),
})

export type ListWorkflowsRequest = z.infer<typeof ListWorkflowsRequestSchema>

export const PutDataCatalogEncryptionSettingsResponseSchema = z.object({})

export type PutDataCatalogEncryptionSettingsResponse = z.infer<
  typeof PutDataCatalogEncryptionSettingsResponseSchema
>

export const PutDataCatalogEncryptionSettingsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog to set the security configuration for. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DataCatalogEncryptionSettings: z.intersection(
    DataCatalogEncryptionSettingsSchema,
    z.any().meta({ description: 'The security configuration to set.' }),
  ),
})

export type PutDataCatalogEncryptionSettingsRequest = z.infer<
  typeof PutDataCatalogEncryptionSettingsRequestSchema
>

export const PutResourcePolicyResponseSchema = z.object({
  PolicyHash: z
    .intersection(
      HashStringSchema,
      z
        .any()
        .meta({
          description:
            'A hash of the policy that has just been set. This must be included in a subsequent call that overwrites or updates this policy.',
        }),
    )
    .exactOptional(),
})

export type PutResourcePolicyResponse = z.infer<typeof PutResourcePolicyResponseSchema>

export const ExistConditionSchema = z.enum(['MUST_EXIST', 'NOT_EXIST', 'NONE'])

export type ExistCondition = z.infer<typeof ExistConditionSchema>

export const EnableHybridValuesSchema = z.enum(['TRUE', 'FALSE'])

export type EnableHybridValues = z.infer<typeof EnableHybridValuesSchema>

export const PutResourcePolicyRequestSchema = z.object({
  PolicyInJson: z.intersection(
    PolicyJsonStringSchema,
    z.any().meta({ description: 'Contains the policy document to set, in JSON format.' }),
  ),
  ResourceArn: z
    .intersection(
      GlueResourceArnSchema,
      z.any().meta({ description: 'Do not use. For internal use only.' }),
    )
    .exactOptional(),
  PolicyHashCondition: z
    .intersection(
      HashStringSchema,
      z
        .any()
        .meta({
          description:
            'The hash value returned when the previous policy was set using <code>PutResourcePolicy</code>. Its purpose is to prevent concurrent modifications of a policy. Do not use this parameter if no previous policy has been set.',
        }),
    )
    .exactOptional(),
  PolicyExistsCondition: z
    .intersection(
      ExistConditionSchema,
      z
        .any()
        .meta({
          description:
            'A value of <code>MUST_EXIST</code> is used to update a policy. A value of <code>NOT_EXIST</code> is used to create a new policy. If a value of <code>NONE</code> or a null value is used, the call does not depend on the existence of a policy.',
        }),
    )
    .exactOptional(),
  EnableHybrid: z
    .intersection(
      EnableHybridValuesSchema,
      z
        .any()
        .meta({
          description:
            "<p>If <code>'TRUE'</code>, indicates that you are using both methods to grant cross-account access to Data Catalog resources:</p> <ul> <li> <p>By directly updating the resource policy with <code>PutResourePolicy</code> </p> </li> <li> <p>By using the <b>Grant permissions</b> command on the Amazon Web Services Management Console.</p> </li> </ul> <p>Must be set to <code>'TRUE'</code> if you have already used the Management Console to grant cross-account access, otherwise the call fails. Default is 'FALSE'.</p>",
        }),
    )
    .exactOptional(),
})

export type PutResourcePolicyRequest = z.infer<typeof PutResourcePolicyRequestSchema>

export const MetadataKeyStringSchema = z
  .string()
  .regex(/[a-zA-Z0-9+-=._.\/@]+/)
  .min(1)
  .max(128)

export type MetadataKeyString = z.infer<typeof MetadataKeyStringSchema>

export const MetadataValueStringSchema = z
  .string()
  .regex(/[a-zA-Z0-9+-=._.\/@]+/)
  .min(1)
  .max(256)

export type MetadataValueString = z.infer<typeof MetadataValueStringSchema>

export const PutSchemaVersionMetadataResponseSchema = z.object({
  SchemaArn: z
    .intersection(
      GlueResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the schema.' }),
    )
    .exactOptional(),
  SchemaName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name for the schema.' }),
    )
    .exactOptional(),
  RegistryName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name for the registry.' }),
    )
    .exactOptional(),
  LatestVersion: z
    .intersection(
      LatestSchemaVersionBooleanSchema,
      z.any().meta({ description: 'The latest version of the schema.' }),
    )
    .exactOptional(),
  VersionNumber: z
    .intersection(
      VersionLongNumberSchema,
      z.any().meta({ description: 'The version number of the schema.' }),
    )
    .exactOptional(),
  SchemaVersionId: z
    .intersection(
      SchemaVersionIdStringSchema,
      z.any().meta({ description: 'The unique version ID of the schema version.' }),
    )
    .exactOptional(),
  MetadataKey: z
    .intersection(MetadataKeyStringSchema, z.any().meta({ description: 'The metadata key.' }))
    .exactOptional(),
  MetadataValue: z
    .intersection(
      MetadataValueStringSchema,
      z.any().meta({ description: 'The value of the metadata key.' }),
    )
    .exactOptional(),
})

export type PutSchemaVersionMetadataResponse = z.infer<
  typeof PutSchemaVersionMetadataResponseSchema
>

export const MetadataKeyValuePairSchema = z
  .object({
    MetadataKey: z
      .intersection(MetadataKeyStringSchema, z.any().meta({ description: 'A metadata key.' }))
      .exactOptional(),
    MetadataValue: z
      .intersection(
        MetadataValueStringSchema,
        z.any().meta({ description: 'A metadata key’s corresponding value.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure containing a key value pair for metadata.' })

export type MetadataKeyValuePair = z.infer<typeof MetadataKeyValuePairSchema>

export const PutSchemaVersionMetadataInputSchema = z.object({
  SchemaId: z
    .intersection(SchemaIdSchema, z.any().meta({ description: 'The unique ID for the schema.' }))
    .exactOptional(),
  SchemaVersionNumber: z
    .intersection(
      SchemaVersionNumberSchema,
      z.any().meta({ description: 'The version number of the schema.' }),
    )
    .exactOptional(),
  SchemaVersionId: z
    .intersection(
      SchemaVersionIdStringSchema,
      z.any().meta({ description: 'The unique version ID of the schema version.' }),
    )
    .exactOptional(),
  MetadataKeyValue: z.intersection(
    MetadataKeyValuePairSchema,
    z.any().meta({ description: "The metadata key's corresponding value." }),
  ),
})

export type PutSchemaVersionMetadataInput = z.infer<typeof PutSchemaVersionMetadataInputSchema>

export const PutWorkflowRunPropertiesResponseSchema = z.object({})

export type PutWorkflowRunPropertiesResponse = z.infer<
  typeof PutWorkflowRunPropertiesResponseSchema
>

export const PutWorkflowRunPropertiesRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the workflow which was run.' }),
  ),
  RunId: z.intersection(
    IdStringSchema,
    z
      .any()
      .meta({
        description: 'The ID of the workflow run for which the run properties should be updated.',
      }),
  ),
  RunProperties: z.intersection(
    WorkflowRunPropertiesSchema,
    z.any().meta({ description: 'The properties to put for the specified run.' }),
  ),
})

export type PutWorkflowRunPropertiesRequest = z.infer<typeof PutWorkflowRunPropertiesRequestSchema>

export const OtherMetadataValueListItemSchema = z
  .object({
    MetadataValue: z
      .intersection(
        MetadataValueStringSchema,
        z
          .any()
          .meta({
            description:
              'The metadata key’s corresponding value for the other metadata belonging to the same metadata key.',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        CreatedTimestampSchema,
        z.any().meta({ description: 'The time at which the entry was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure containing other metadata for a schema version belonging to the same metadata key.',
  })

export type OtherMetadataValueListItem = z.infer<typeof OtherMetadataValueListItemSchema>

export const OtherMetadataValueListSchema = z.array(OtherMetadataValueListItemSchema)

export type OtherMetadataValueList = z.infer<typeof OtherMetadataValueListSchema>

export const MetadataInfoSchema = z
  .object({
    MetadataValue: z
      .intersection(
        MetadataValueStringSchema,
        z.any().meta({ description: 'The metadata key’s corresponding value.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        CreatedTimestampSchema,
        z.any().meta({ description: 'The time at which the entry was created.' }),
      )
      .exactOptional(),
    OtherMetadataValueList: z
      .intersection(
        OtherMetadataValueListSchema,
        z.any().meta({ description: 'Other metadata belonging to the same metadata key.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure containing metadata information for a schema version.' })

export type MetadataInfo = z.infer<typeof MetadataInfoSchema>

export const MetadataInfoMapSchema = z.record(z.string(), MetadataInfoSchema)

export type MetadataInfoMap = z.infer<typeof MetadataInfoMapSchema>

export const QuerySchemaVersionMetadataResponseSchema = z.object({
  MetadataInfoMap: z
    .intersection(
      MetadataInfoMapSchema,
      z.any().meta({ description: 'A map of a metadata key and associated values.' }),
    )
    .exactOptional(),
  SchemaVersionId: z
    .intersection(
      SchemaVersionIdStringSchema,
      z.any().meta({ description: 'The unique version ID of the schema version.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      SchemaRegistryTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
    )
    .exactOptional(),
})

export type QuerySchemaVersionMetadataResponse = z.infer<
  typeof QuerySchemaVersionMetadataResponseSchema
>

export const MetadataListSchema = z.array(MetadataKeyValuePairSchema)

export type MetadataList = z.infer<typeof MetadataListSchema>

export const QuerySchemaVersionMetadataMaxResultsSchema = z.int().min(1).max(50)

export type QuerySchemaVersionMetadataMaxResults = z.infer<
  typeof QuerySchemaVersionMetadataMaxResultsSchema
>

export const QuerySchemaVersionMetadataInputSchema = z.object({
  SchemaId: z
    .intersection(
      SchemaIdSchema,
      z
        .any()
        .meta({
          description:
            'A wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
        }),
    )
    .exactOptional(),
  SchemaVersionNumber: z
    .intersection(
      SchemaVersionNumberSchema,
      z.any().meta({ description: 'The version number of the schema.' }),
    )
    .exactOptional(),
  SchemaVersionId: z
    .intersection(
      SchemaVersionIdStringSchema,
      z.any().meta({ description: 'The unique version ID of the schema version.' }),
    )
    .exactOptional(),
  MetadataList: z
    .intersection(
      MetadataListSchema,
      z
        .any()
        .meta({
          description:
            'Search key-value pairs for metadata, if they are not provided all the metadata information will be fetched.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      QuerySchemaVersionMetadataMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      SchemaRegistryTokenStringSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
})

export type QuerySchemaVersionMetadataInput = z.infer<typeof QuerySchemaVersionMetadataInputSchema>

export const RegisterSchemaVersionResponseSchema = z.object({
  SchemaVersionId: z
    .intersection(
      SchemaVersionIdStringSchema,
      z.any().meta({ description: 'The unique ID that represents the version of this schema.' }),
    )
    .exactOptional(),
  VersionNumber: z
    .intersection(
      VersionLongNumberSchema,
      z
        .any()
        .meta({
          description:
            'The version of this schema (for sync flow only, in case this is the first version).',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      SchemaVersionStatusSchema,
      z.any().meta({ description: 'The status of the schema version.' }),
    )
    .exactOptional(),
})

export type RegisterSchemaVersionResponse = z.infer<typeof RegisterSchemaVersionResponseSchema>

export const RegisterSchemaVersionInputSchema = z.object({
  SchemaId: z.intersection(
    SchemaIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
      }),
  ),
  SchemaDefinition: z.intersection(
    SchemaDefinitionStringSchema,
    z
      .any()
      .meta({
        description:
          'The schema definition using the <code>DataFormat</code> setting for the <code>SchemaName</code>.',
      }),
  ),
})

export type RegisterSchemaVersionInput = z.infer<typeof RegisterSchemaVersionInputSchema>

export const RemoveSchemaVersionMetadataResponseSchema = z.object({
  SchemaArn: z
    .intersection(
      GlueResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
    )
    .exactOptional(),
  SchemaName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name of the schema.' }),
    )
    .exactOptional(),
  RegistryName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name of the registry.' }),
    )
    .exactOptional(),
  LatestVersion: z
    .intersection(
      LatestSchemaVersionBooleanSchema,
      z.any().meta({ description: 'The latest version of the schema.' }),
    )
    .exactOptional(),
  VersionNumber: z
    .intersection(
      VersionLongNumberSchema,
      z.any().meta({ description: 'The version number of the schema.' }),
    )
    .exactOptional(),
  SchemaVersionId: z
    .intersection(
      SchemaVersionIdStringSchema,
      z.any().meta({ description: 'The version ID for the schema version.' }),
    )
    .exactOptional(),
  MetadataKey: z
    .intersection(MetadataKeyStringSchema, z.any().meta({ description: 'The metadata key.' }))
    .exactOptional(),
  MetadataValue: z
    .intersection(
      MetadataValueStringSchema,
      z.any().meta({ description: 'The value of the metadata key.' }),
    )
    .exactOptional(),
})

export type RemoveSchemaVersionMetadataResponse = z.infer<
  typeof RemoveSchemaVersionMetadataResponseSchema
>

export const RemoveSchemaVersionMetadataInputSchema = z.object({
  SchemaId: z
    .intersection(
      SchemaIdSchema,
      z
        .any()
        .meta({
          description:
            'A wrapper structure that may contain the schema name and Amazon Resource Name (ARN).',
        }),
    )
    .exactOptional(),
  SchemaVersionNumber: z
    .intersection(
      SchemaVersionNumberSchema,
      z.any().meta({ description: 'The version number of the schema.' }),
    )
    .exactOptional(),
  SchemaVersionId: z
    .intersection(
      SchemaVersionIdStringSchema,
      z.any().meta({ description: 'The unique version ID of the schema version.' }),
    )
    .exactOptional(),
  MetadataKeyValue: z.intersection(
    MetadataKeyValuePairSchema,
    z.any().meta({ description: 'The value of the metadata key.' }),
  ),
})

export type RemoveSchemaVersionMetadataInput = z.infer<
  typeof RemoveSchemaVersionMetadataInputSchema
>

export const ResetJobBookmarkResponseSchema = z.object({
  JobBookmarkEntry: z
    .intersection(
      JobBookmarkEntrySchema,
      z.any().meta({ description: 'The reset bookmark entry.' }),
    )
    .exactOptional(),
})

export type ResetJobBookmarkResponse = z.infer<typeof ResetJobBookmarkResponseSchema>

export const ResetJobBookmarkRequestSchema = z.object({
  JobName: z.intersection(
    JobNameSchema,
    z.any().meta({ description: 'The name of the job in question.' }),
  ),
  RunId: z
    .intersection(
      RunIdSchema,
      z.any().meta({ description: 'The unique run identifier associated with this job run.' }),
    )
    .exactOptional(),
})

export type ResetJobBookmarkRequest = z.infer<typeof ResetJobBookmarkRequestSchema>

export const NodeIdListSchema = z.array(NameStringSchema)

export type NodeIdList = z.infer<typeof NodeIdListSchema>

export const ResumeWorkflowRunResponseSchema = z.object({
  RunId: z
    .intersection(
      IdStringSchema,
      z
        .any()
        .meta({
          description:
            'The new ID assigned to the resumed workflow run. Each resume of a workflow run will have a new run ID.',
        }),
    )
    .exactOptional(),
  NodeIds: z
    .intersection(
      NodeIdListSchema,
      z
        .any()
        .meta({
          description: 'A list of the node IDs for the nodes that were actually restarted.',
        }),
    )
    .exactOptional(),
})

export type ResumeWorkflowRunResponse = z.infer<typeof ResumeWorkflowRunResponseSchema>

export const ResumeWorkflowRunRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the workflow to resume.' }),
  ),
  RunId: z.intersection(
    IdStringSchema,
    z.any().meta({ description: 'The ID of the workflow run to resume.' }),
  ),
  NodeIds: z.intersection(
    NodeIdListSchema,
    z
      .any()
      .meta({
        description:
          'A list of the node IDs for the nodes you want to restart. The nodes that are to be restarted must have a run attempt in the original run.',
      }),
  ),
})

export type ResumeWorkflowRunRequest = z.infer<typeof ResumeWorkflowRunRequestSchema>

export const ConcurrentRunsExceededExceptionSchema = z.any()

export type ConcurrentRunsExceededException = z.infer<typeof ConcurrentRunsExceededExceptionSchema>

export const IllegalWorkflowStateExceptionSchema = z.any()

export type IllegalWorkflowStateException = z.infer<typeof IllegalWorkflowStateExceptionSchema>

export const RunStatementResponseSchema = z.object({
  Id: z
    .intersection(
      IntegerValueSchema,
      z.any().meta({ description: 'Returns the Id of the statement that was run.' }),
    )
    .exactOptional(),
})

export type RunStatementResponse = z.infer<typeof RunStatementResponseSchema>

export const OrchestrationStatementCodeStringSchema = z.string().max(68000)

export type OrchestrationStatementCodeString = z.infer<
  typeof OrchestrationStatementCodeStringSchema
>

export const RunStatementRequestSchema = z.object({
  SessionId: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The Session Id of the statement to be run.' }),
  ),
  Code: z.intersection(
    OrchestrationStatementCodeStringSchema,
    z.any().meta({ description: 'The statement code to be run.' }),
  ),
  RequestOrigin: z
    .intersection(
      OrchestrationNameStringSchema,
      z.any().meta({ description: 'The origin of the request.' }),
    )
    .exactOptional(),
})

export type RunStatementRequest = z.infer<typeof RunStatementRequestSchema>

export const SearchTablesResponseSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, present if the current list segment is not the last.',
        }),
    )
    .exactOptional(),
  TableList: z
    .intersection(
      TableListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the requested <code>Table</code> objects. The <code>SearchTables</code> response returns only the tables that you have access to.',
        }),
    )
    .exactOptional(),
})

export type SearchTablesResponse = z.infer<typeof SearchTablesResponseSchema>

export const ComparatorSchema = z.enum([
  'EQUALS',
  'GREATER_THAN',
  'LESS_THAN',
  'GREATER_THAN_EQUALS',
  'LESS_THAN_EQUALS',
])

export type Comparator = z.infer<typeof ComparatorSchema>

export const PropertyPredicateSchema = z
  .object({
    Key: z
      .intersection(ValueStringSchema, z.any().meta({ description: 'The key of the property.' }))
      .exactOptional(),
    Value: z
      .intersection(ValueStringSchema, z.any().meta({ description: 'The value of the property.' }))
      .exactOptional(),
    Comparator: z
      .intersection(
        ComparatorSchema,
        z.any().meta({ description: 'The comparator used to compare this property to others.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines a property predicate.' })

export type PropertyPredicate = z.infer<typeof PropertyPredicateSchema>

export const SearchPropertyPredicatesSchema = z.array(PropertyPredicateSchema)

export type SearchPropertyPredicates = z.infer<typeof SearchPropertyPredicatesSchema>

export const SortSchema = z.enum(['ASC', 'DESC'])

export type Sort = z.infer<typeof SortSchema>

export const SortCriterionSchema = z
  .object({
    FieldName: z
      .intersection(
        ValueStringSchema,
        z.any().meta({ description: 'The name of the field on which to sort.' }),
      )
      .exactOptional(),
    Sort: z
      .intersection(SortSchema, z.any().meta({ description: 'An ascending or descending sort.' }))
      .exactOptional(),
  })
  .meta({ description: 'Specifies a field to sort by and a sort order.' })

export type SortCriterion = z.infer<typeof SortCriterionSchema>

export const SortCriteriaSchema = z.array(SortCriterionSchema).min(0).max(1)

export type SortCriteria = z.infer<typeof SortCriteriaSchema>

export const SearchTablesRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description: 'A unique identifier, consisting of <code> <i>account_id</i> </code>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({ description: 'A continuation token, included if this is a continuation call.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      SearchPropertyPredicatesSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of key-value pairs, and a comparator used to filter the search results. Returns all entities matching the predicate.</p> <p>The <code>Comparator</code> member of the <code>PropertyPredicate</code> struct is used only for time fields, and can be omitted for other field types. Also, when comparing string values, such as when <code>Key=Name</code>, a fuzzy match algorithm is used. The <code>Key</code> field (for example, the value of the <code>Name</code> field) is split on certain punctuation characters, for example, -, :, #, etc. into tokens. Then each token is exact-match compared with the <code>Value</code> member of <code>PropertyPredicate</code>. For example, if <code>Key=Name</code> and <code>Value=link</code>, tables named <code>customer-link</code> and <code>xx-link-yy</code> are returned, but <code>xxlinkyy</code> is not returned.</p>',
        }),
    )
    .exactOptional(),
  SearchText: z
    .intersection(
      ValueStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A string used for a text search.</p> <p>Specifying a value in quotes filters based on an exact match to the value.</p>',
        }),
    )
    .exactOptional(),
  SortCriteria: z
    .intersection(
      SortCriteriaSchema,
      z
        .any()
        .meta({
          description:
            'A list of criteria for sorting the results by a field name, in an ascending or descending order.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of tables to return in a single response.' }),
    )
    .exactOptional(),
  ResourceShareType: z
    .intersection(
      ResourceShareTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Allows you to specify that you want to search the tables shared with your account. The allowable values are <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FOREIGN</code>, will search the tables shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will search the tables shared with your account, as well as the tables in yor local account. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type SearchTablesRequest = z.infer<typeof SearchTablesRequestSchema>

export const StartBlueprintRunResponseSchema = z.object({
  RunId: z
    .intersection(
      IdStringSchema,
      z.any().meta({ description: 'The run ID for this blueprint run.' }),
    )
    .exactOptional(),
})

export type StartBlueprintRunResponse = z.infer<typeof StartBlueprintRunResponseSchema>

export const StartBlueprintRunRequestSchema = z.object({
  BlueprintName: z.intersection(
    OrchestrationNameStringSchema,
    z.any().meta({ description: 'The name of the blueprint.' }),
  ),
  Parameters: z
    .intersection(
      BlueprintParametersSchema,
      z
        .any()
        .meta({
          description: 'Specifies the parameters as a <code>BlueprintParameters</code> object.',
        }),
    )
    .exactOptional(),
  RoleArn: z.intersection(
    OrchestrationIAMRoleArnSchema,
    z.any().meta({ description: 'Specifies the IAM role used to create the workflow.' }),
  ),
})

export type StartBlueprintRunRequest = z.infer<typeof StartBlueprintRunRequestSchema>

export const IllegalBlueprintStateExceptionSchema = z.any()

export type IllegalBlueprintStateException = z.infer<typeof IllegalBlueprintStateExceptionSchema>

export const StartCrawlerResponseSchema = z.object({})

export type StartCrawlerResponse = z.infer<typeof StartCrawlerResponseSchema>

export const StartCrawlerRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the crawler to start.' }),
  ),
})

export type StartCrawlerRequest = z.infer<typeof StartCrawlerRequestSchema>

export const StartCrawlerScheduleResponseSchema = z.object({})

export type StartCrawlerScheduleResponse = z.infer<typeof StartCrawlerScheduleResponseSchema>

export const StartCrawlerScheduleRequestSchema = z.object({
  CrawlerName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the crawler to schedule.' }),
  ),
})

export type StartCrawlerScheduleRequest = z.infer<typeof StartCrawlerScheduleRequestSchema>

export const SchedulerRunningExceptionSchema = z.any()

export type SchedulerRunningException = z.infer<typeof SchedulerRunningExceptionSchema>

export const NoScheduleExceptionSchema = z.any()

export type NoScheduleException = z.infer<typeof NoScheduleExceptionSchema>

export const StartDataQualityRuleRecommendationRunResponseSchema = z.object({
  RunId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique run identifier associated with this run.' }),
    )
    .exactOptional(),
})

export type StartDataQualityRuleRecommendationRunResponse = z.infer<
  typeof StartDataQualityRuleRecommendationRunResponseSchema
>

export const StartDataQualityRuleRecommendationRunRequestSchema = z.object({
  DataSource: z.intersection(
    DataSourceSchema,
    z.any().meta({ description: 'The data source (Glue table) associated with this run.' }),
  ),
  Role: z.intersection(
    RoleStringSchema,
    z.any().meta({ description: 'An IAM role supplied to encrypt the results of the run.' }),
  ),
  NumberOfWorkers: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
        }),
    )
    .exactOptional(),
  Timeout: z
    .intersection(
      TimeoutSchema,
      z
        .any()
        .meta({
          description:
            'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
    )
    .exactOptional(),
  CreatedRulesetName: z
    .intersection(NameStringSchema, z.any().meta({ description: 'A name for the ruleset.' }))
    .exactOptional(),
  ClientToken: z
    .intersection(
      HashStringSchema,
      z
        .any()
        .meta({
          description:
            'Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.',
        }),
    )
    .exactOptional(),
})

export type StartDataQualityRuleRecommendationRunRequest = z.infer<
  typeof StartDataQualityRuleRecommendationRunRequestSchema
>

export const StartDataQualityRulesetEvaluationRunResponseSchema = z.object({
  RunId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique run identifier associated with this run.' }),
    )
    .exactOptional(),
})

export type StartDataQualityRulesetEvaluationRunResponse = z.infer<
  typeof StartDataQualityRulesetEvaluationRunResponseSchema
>

export const StartDataQualityRulesetEvaluationRunRequestSchema = z.object({
  DataSource: z.intersection(
    DataSourceSchema,
    z.any().meta({ description: 'The data source (Glue table) associated with this run.' }),
  ),
  Role: z.intersection(
    RoleStringSchema,
    z.any().meta({ description: 'An IAM role supplied to encrypt the results of the run.' }),
  ),
  NumberOfWorkers: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of <code>G.1X</code> workers to be used in the run. The default is 5.',
        }),
    )
    .exactOptional(),
  Timeout: z
    .intersection(
      TimeoutSchema,
      z
        .any()
        .meta({
          description:
            'The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      HashStringSchema,
      z
        .any()
        .meta({
          description:
            'Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.',
        }),
    )
    .exactOptional(),
  AdditionalRunOptions: z
    .intersection(
      DataQualityEvaluationRunAdditionalRunOptionsSchema,
      z
        .any()
        .meta({ description: 'Additional run options you can specify for an evaluation run.' }),
    )
    .exactOptional(),
  RulesetNames: z.intersection(
    RulesetNamesSchema,
    z.any().meta({ description: 'A list of ruleset names.' }),
  ),
  AdditionalDataSources: z
    .intersection(
      DataSourceMapSchema,
      z
        .any()
        .meta({
          description:
            'A map of reference strings to additional data sources you can specify for an evaluation run.',
        }),
    )
    .exactOptional(),
})

export type StartDataQualityRulesetEvaluationRunRequest = z.infer<
  typeof StartDataQualityRulesetEvaluationRunRequestSchema
>

export const StartExportLabelsTaskRunResponseSchema = z.object({
  TaskRunId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique identifier for the task run.' }),
    )
    .exactOptional(),
})

export type StartExportLabelsTaskRunResponse = z.infer<
  typeof StartExportLabelsTaskRunResponseSchema
>

export const StartExportLabelsTaskRunRequestSchema = z.object({
  TransformId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'The unique identifier of the machine learning transform.' }),
  ),
  OutputS3Path: z.intersection(
    UriStringSchema,
    z.any().meta({ description: 'The Amazon S3 path where you export the labels.' }),
  ),
})

export type StartExportLabelsTaskRunRequest = z.infer<typeof StartExportLabelsTaskRunRequestSchema>

export const StartImportLabelsTaskRunResponseSchema = z.object({
  TaskRunId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique identifier for the task run.' }),
    )
    .exactOptional(),
})

export type StartImportLabelsTaskRunResponse = z.infer<
  typeof StartImportLabelsTaskRunResponseSchema
>

export const StartImportLabelsTaskRunRequestSchema = z.object({
  TransformId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'The unique identifier of the machine learning transform.' }),
  ),
  InputS3Path: z.intersection(
    UriStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Simple Storage Service (Amazon S3) path from where you import the labels.',
      }),
  ),
  ReplaceAllLabels: z
    .intersection(
      ReplaceBooleanSchema,
      z.any().meta({ description: 'Indicates whether to overwrite your existing labels.' }),
    )
    .exactOptional(),
})

export type StartImportLabelsTaskRunRequest = z.infer<typeof StartImportLabelsTaskRunRequestSchema>

export const StartJobRunResponseSchema = z.object({
  JobRunId: z
    .intersection(IdStringSchema, z.any().meta({ description: 'The ID assigned to this job run.' }))
    .exactOptional(),
})

export type StartJobRunResponse = z.infer<typeof StartJobRunResponseSchema>

export const StartJobRunRequestSchema = z.object({
  JobName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the job definition to use.' }),
  ),
  JobRunId: z
    .intersection(
      IdStringSchema,
      z.any().meta({ description: 'The ID of a previous <code>JobRun</code> to retry.' }),
    )
    .exactOptional(),
  Arguments: z
    .intersection(
      GenericMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>The job arguments associated with this run. For this job run, they replace the default arguments set in the job definition itself.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
        }),
    )
    .exactOptional(),
  AllocatedCapacity: z
    .intersection(
      IntegerValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this JobRun. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Timeout: z
    .intersection(
      TimeoutSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>JobRun</code> timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. This value overrides the timeout value set in the parent job.</p> <p>Streaming jobs do not have a timeout. The default for non-streaming jobs is 2,880 minutes (48 hours).</p>',
        }),
    )
    .exactOptional(),
  MaxCapacity: z
    .intersection(
      NullableDoubleSchema,
      z
        .any()
        .meta({
          description:
            '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  SecurityConfiguration: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used with this job run.',
        }),
    )
    .exactOptional(),
  NotificationProperty: z
    .intersection(
      NotificationPropertySchema,
      z
        .any()
        .meta({ description: 'Specifies configuration properties of a job run notification.' }),
    )
    .exactOptional(),
  WorkerType: z
    .intersection(
      WorkerTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NumberOfWorkers: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
        }),
    )
    .exactOptional(),
  ExecutionClass: z
    .intersection(
      ExecutionClassSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
        }),
    )
    .exactOptional(),
})

export type StartJobRunRequest = z.infer<typeof StartJobRunRequestSchema>

export const StartMLEvaluationTaskRunResponseSchema = z.object({
  TaskRunId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique identifier associated with this run.' }),
    )
    .exactOptional(),
})

export type StartMLEvaluationTaskRunResponse = z.infer<
  typeof StartMLEvaluationTaskRunResponseSchema
>

export const StartMLEvaluationTaskRunRequestSchema = z.object({
  TransformId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'The unique identifier of the machine learning transform.' }),
  ),
})

export type StartMLEvaluationTaskRunRequest = z.infer<typeof StartMLEvaluationTaskRunRequestSchema>

export const MLTransformNotReadyExceptionSchema = z.any()

export type MLTransformNotReadyException = z.infer<typeof MLTransformNotReadyExceptionSchema>

export const StartMLLabelingSetGenerationTaskRunResponseSchema = z.object({
  TaskRunId: z
    .intersection(
      HashStringSchema,
      z
        .any()
        .meta({ description: 'The unique run identifier that is associated with this task run.' }),
    )
    .exactOptional(),
})

export type StartMLLabelingSetGenerationTaskRunResponse = z.infer<
  typeof StartMLLabelingSetGenerationTaskRunResponseSchema
>

export const StartMLLabelingSetGenerationTaskRunRequestSchema = z.object({
  TransformId: z.intersection(
    HashStringSchema,
    z.any().meta({ description: 'The unique identifier of the machine learning transform.' }),
  ),
  OutputS3Path: z.intersection(
    UriStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Simple Storage Service (Amazon S3) path where you generate the labeling set.',
      }),
  ),
})

export type StartMLLabelingSetGenerationTaskRunRequest = z.infer<
  typeof StartMLLabelingSetGenerationTaskRunRequestSchema
>

export const StartTriggerResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the trigger that was started.' }),
    )
    .exactOptional(),
})

export type StartTriggerResponse = z.infer<typeof StartTriggerResponseSchema>

export const StartTriggerRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the trigger to start.' }),
  ),
})

export type StartTriggerRequest = z.infer<typeof StartTriggerRequestSchema>

export const StartWorkflowRunResponseSchema = z.object({
  RunId: z
    .intersection(IdStringSchema, z.any().meta({ description: 'An Id for the new run.' }))
    .exactOptional(),
})

export type StartWorkflowRunResponse = z.infer<typeof StartWorkflowRunResponseSchema>

export const StartWorkflowRunRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the workflow to start.' }),
  ),
  RunProperties: z
    .intersection(
      WorkflowRunPropertiesSchema,
      z.any().meta({ description: 'The workflow run properties for the new workflow run.' }),
    )
    .exactOptional(),
})

export type StartWorkflowRunRequest = z.infer<typeof StartWorkflowRunRequestSchema>

export const StopCrawlerResponseSchema = z.object({})

export type StopCrawlerResponse = z.infer<typeof StopCrawlerResponseSchema>

export const StopCrawlerRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the crawler to stop.' }),
  ),
})

export type StopCrawlerRequest = z.infer<typeof StopCrawlerRequestSchema>

export const CrawlerNotRunningExceptionSchema = z.any()

export type CrawlerNotRunningException = z.infer<typeof CrawlerNotRunningExceptionSchema>

export const CrawlerStoppingExceptionSchema = z.any()

export type CrawlerStoppingException = z.infer<typeof CrawlerStoppingExceptionSchema>

export const StopCrawlerScheduleResponseSchema = z.object({})

export type StopCrawlerScheduleResponse = z.infer<typeof StopCrawlerScheduleResponseSchema>

export const StopCrawlerScheduleRequestSchema = z.object({
  CrawlerName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the crawler whose schedule state to set.' }),
  ),
})

export type StopCrawlerScheduleRequest = z.infer<typeof StopCrawlerScheduleRequestSchema>

export const SchedulerNotRunningExceptionSchema = z.any()

export type SchedulerNotRunningException = z.infer<typeof SchedulerNotRunningExceptionSchema>

export const StopSessionResponseSchema = z.object({
  Id: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'Returns the Id of the stopped session.' }),
    )
    .exactOptional(),
})

export type StopSessionResponse = z.infer<typeof StopSessionResponseSchema>

export const StopSessionRequestSchema = z.object({
  Id: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The ID of the session to be stopped.' }),
  ),
  RequestOrigin: z
    .intersection(
      OrchestrationNameStringSchema,
      z.any().meta({ description: 'The origin of the request.' }),
    )
    .exactOptional(),
})

export type StopSessionRequest = z.infer<typeof StopSessionRequestSchema>

export const StopTriggerResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the trigger that was stopped.' }),
    )
    .exactOptional(),
})

export type StopTriggerResponse = z.infer<typeof StopTriggerResponseSchema>

export const StopTriggerRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the trigger to stop.' }),
  ),
})

export type StopTriggerRequest = z.infer<typeof StopTriggerRequestSchema>

export const StopWorkflowRunResponseSchema = z.object({})

export type StopWorkflowRunResponse = z.infer<typeof StopWorkflowRunResponseSchema>

export const StopWorkflowRunRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the workflow to stop.' }),
  ),
  RunId: z.intersection(
    IdStringSchema,
    z.any().meta({ description: 'The ID of the workflow run to stop.' }),
  ),
})

export type StopWorkflowRunRequest = z.infer<typeof StopWorkflowRunRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    GlueResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the Glue resource to which to add the tags. For more information about Glue resource ARNs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-common.html#aws-glue-api-regex-aws-glue-arn-id">Glue ARN string pattern</a>.',
      }),
  ),
  TagsToAdd: z.intersection(
    TagsMapSchema,
    z.any().meta({ description: 'Tags to add to this resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagKeysListSchema = z.array(TagKeySchema).min(0).max(50)

export type TagKeysList = z.infer<typeof TagKeysListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    GlueResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource from which to remove the tags.',
      }),
  ),
  TagsToRemove: z.intersection(
    TagKeysListSchema,
    z.any().meta({ description: 'Tags to remove from this resource.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateBlueprintResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'Returns the name of the blueprint that was updated.' }),
    )
    .exactOptional(),
})

export type UpdateBlueprintResponse = z.infer<typeof UpdateBlueprintResponseSchema>

export const UpdateBlueprintRequestSchema = z.object({
  Name: z.intersection(
    OrchestrationNameStringSchema,
    z.any().meta({ description: 'The name of the blueprint.' }),
  ),
  Description: z
    .intersection(
      Generic512CharStringSchema,
      z.any().meta({ description: 'A description of the blueprint.' }),
    )
    .exactOptional(),
  BlueprintLocation: z.intersection(
    OrchestrationS3LocationSchema,
    z
      .any()
      .meta({ description: 'Specifies a path in Amazon S3 where the blueprint is published.' }),
  ),
})

export type UpdateBlueprintRequest = z.infer<typeof UpdateBlueprintRequestSchema>

export const UpdateClassifierResponseSchema = z.object({})

export type UpdateClassifierResponse = z.infer<typeof UpdateClassifierResponseSchema>

export const UpdateGrokClassifierRequestSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the <code>GrokClassifier</code>.' }),
    ),
    Classification: z
      .intersection(
        ClassificationSchema,
        z
          .any()
          .meta({
            description:
              'An identifier of the data format that the classifier matches, such as Twitter, JSON, Omniture logs, Amazon CloudWatch Logs, and so on.',
          }),
      )
      .exactOptional(),
    GrokPattern: z
      .intersection(
        GrokPatternSchema,
        z.any().meta({ description: 'The grok pattern used by this classifier.' }),
      )
      .exactOptional(),
    CustomPatterns: z
      .intersection(
        CustomPatternsSchema,
        z.any().meta({ description: 'Optional custom grok patterns used by this classifier.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a grok classifier to update when passed to <code>UpdateClassifier</code>.',
  })

export type UpdateGrokClassifierRequest = z.infer<typeof UpdateGrokClassifierRequestSchema>

export const UpdateXMLClassifierRequestSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the classifier.' }),
    ),
    Classification: z
      .intersection(
        ClassificationSchema,
        z
          .any()
          .meta({ description: 'An identifier of the data format that the classifier matches.' }),
      )
      .exactOptional(),
    RowTag: z
      .intersection(
        RowTagSchema,
        z
          .any()
          .meta({
            description:
              'The XML tag designating the element that contains each record in an XML document being parsed. This cannot identify a self-closing element (closed by <code>/&gt;</code>). An empty row element that contains only attributes can be parsed as long as it ends with a closing tag (for example, <code>&lt;row item_a="A" item_b="B"&gt;&lt;/row&gt;</code> is okay, but <code>&lt;row item_a="A" item_b="B" /&gt;</code> is not).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an XML classifier to be updated.' })

export type UpdateXMLClassifierRequest = z.infer<typeof UpdateXMLClassifierRequestSchema>

export const UpdateJsonClassifierRequestSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the classifier.' }),
    ),
    JsonPath: z
      .intersection(
        JsonPathSchema,
        z
          .any()
          .meta({
            description:
              'A <code>JsonPath</code> string defining the JSON data for the classifier to classify. Glue supports a subset of JsonPath, as described in <a href="https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html#custom-classifier-json">Writing JsonPath Custom Classifiers</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a JSON classifier to be updated.' })

export type UpdateJsonClassifierRequest = z.infer<typeof UpdateJsonClassifierRequestSchema>

export const UpdateCsvClassifierRequestSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the classifier.' }),
    ),
    Delimiter: z
      .intersection(
        CsvColumnDelimiterSchema,
        z
          .any()
          .meta({
            description: 'A custom symbol to denote what separates each column entry in the row.',
          }),
      )
      .exactOptional(),
    QuoteSymbol: z
      .intersection(
        CsvQuoteSymbolSchema,
        z
          .any()
          .meta({
            description:
              'A custom symbol to denote what combines content into a single column value. It must be different from the column delimiter.',
          }),
      )
      .exactOptional(),
    ContainsHeader: z
      .intersection(
        CsvHeaderOptionSchema,
        z.any().meta({ description: 'Indicates whether the CSV file contains a header.' }),
      )
      .exactOptional(),
    Header: z
      .intersection(
        CsvHeaderSchema,
        z.any().meta({ description: 'A list of strings representing column names.' }),
      )
      .exactOptional(),
    DisableValueTrimming: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies not to trim values before identifying the type of column values. The default value is true.',
          }),
      )
      .exactOptional(),
    AllowSingleColumn: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({ description: 'Enables the processing of files that contain only one column.' }),
      )
      .exactOptional(),
    CustomDatatypeConfigured: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'Specifies the configuration of custom datatypes.' }),
      )
      .exactOptional(),
    CustomDatatypes: z
      .intersection(
        CustomDatatypesSchema,
        z.any().meta({ description: 'Specifies a list of supported custom datatypes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a custom CSV classifier to be updated.' })

export type UpdateCsvClassifierRequest = z.infer<typeof UpdateCsvClassifierRequestSchema>

export const UpdateClassifierRequestSchema = z.object({
  GrokClassifier: z
    .intersection(
      UpdateGrokClassifierRequestSchema,
      z.any().meta({ description: 'A <code>GrokClassifier</code> object with updated fields.' }),
    )
    .exactOptional(),
  XMLClassifier: z
    .intersection(
      UpdateXMLClassifierRequestSchema,
      z.any().meta({ description: 'An <code>XMLClassifier</code> object with updated fields.' }),
    )
    .exactOptional(),
  JsonClassifier: z
    .intersection(
      UpdateJsonClassifierRequestSchema,
      z.any().meta({ description: 'A <code>JsonClassifier</code> object with updated fields.' }),
    )
    .exactOptional(),
  CsvClassifier: z
    .intersection(
      UpdateCsvClassifierRequestSchema,
      z.any().meta({ description: 'A <code>CsvClassifier</code> object with updated fields.' }),
    )
    .exactOptional(),
})

export type UpdateClassifierRequest = z.infer<typeof UpdateClassifierRequestSchema>

export const VersionMismatchExceptionSchema = z.any()

export type VersionMismatchException = z.infer<typeof VersionMismatchExceptionSchema>

export const ColumnStatisticsErrorSchema = z
  .object({
    ColumnStatistics: z
      .intersection(
        ColumnStatisticsSchema,
        z.any().meta({ description: 'The <code>ColumnStatistics</code> of the column.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        ErrorDetailSchema,
        z
          .any()
          .meta({
            description: 'An error message with the reason for the failure of an operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Encapsulates a <code>ColumnStatistics</code> object that failed and the reason for failure.',
  })

export type ColumnStatisticsError = z.infer<typeof ColumnStatisticsErrorSchema>

export const ColumnStatisticsErrorsSchema = z.array(ColumnStatisticsErrorSchema)

export type ColumnStatisticsErrors = z.infer<typeof ColumnStatisticsErrorsSchema>

export const UpdateColumnStatisticsForPartitionResponseSchema = z.object({
  Errors: z
    .intersection(
      ColumnStatisticsErrorsSchema,
      z.any().meta({ description: 'Error occurred during updating column statistics data.' }),
    )
    .exactOptional(),
})

export type UpdateColumnStatisticsForPartitionResponse = z.infer<
  typeof UpdateColumnStatisticsForPartitionResponseSchema
>

export const UpdateColumnStatisticsListSchema = z.array(ColumnStatisticsSchema).min(0).max(25)

export type UpdateColumnStatisticsList = z.infer<typeof UpdateColumnStatisticsListSchema>

export const UpdateColumnStatisticsForPartitionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the catalog database where the partitions reside.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: "The name of the partitions' table." }),
  ),
  PartitionValues: z.intersection(
    ValueStringListSchema,
    z.any().meta({ description: 'A list of partition values identifying the partition.' }),
  ),
  ColumnStatisticsList: z.intersection(
    UpdateColumnStatisticsListSchema,
    z.any().meta({ description: 'A list of the column statistics.' }),
  ),
})

export type UpdateColumnStatisticsForPartitionRequest = z.infer<
  typeof UpdateColumnStatisticsForPartitionRequestSchema
>

export const UpdateColumnStatisticsForTableResponseSchema = z.object({
  Errors: z
    .intersection(
      ColumnStatisticsErrorsSchema,
      z.any().meta({ description: 'List of ColumnStatisticsErrors.' }),
    )
    .exactOptional(),
})

export type UpdateColumnStatisticsForTableResponse = z.infer<
  typeof UpdateColumnStatisticsForTableResponseSchema
>

export const UpdateColumnStatisticsForTableRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the catalog database where the partitions reside.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: "The name of the partitions' table." }),
  ),
  ColumnStatisticsList: z.intersection(
    UpdateColumnStatisticsListSchema,
    z.any().meta({ description: 'A list of the column statistics.' }),
  ),
})

export type UpdateColumnStatisticsForTableRequest = z.infer<
  typeof UpdateColumnStatisticsForTableRequestSchema
>

export const UpdateConnectionResponseSchema = z.object({})

export type UpdateConnectionResponse = z.infer<typeof UpdateConnectionResponseSchema>

export const UpdateConnectionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the connection definition to update.' }),
  ),
  ConnectionInput: z.intersection(
    ConnectionInputSchema,
    z
      .any()
      .meta({
        description:
          'A <code>ConnectionInput</code> object that redefines the connection in question.',
      }),
  ),
})

export type UpdateConnectionRequest = z.infer<typeof UpdateConnectionRequestSchema>

export const UpdateCrawlerResponseSchema = z.object({})

export type UpdateCrawlerResponse = z.infer<typeof UpdateCrawlerResponseSchema>

export const DescriptionStringRemovableSchema = z.string().min(0).max(2048)

export type DescriptionStringRemovable = z.infer<typeof DescriptionStringRemovableSchema>

export const UpdateCrawlerRequestSchema = z.object({
  Name: z.intersection(NameStringSchema, z.any().meta({ description: 'Name of the new crawler.' })),
  Role: z
    .intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            'The IAM role or Amazon Resource Name (ARN) of an IAM role that is used by the new crawler to access customer resources.',
        }),
    )
    .exactOptional(),
  DatabaseName: z
    .intersection(
      DatabaseNameSchema,
      z
        .any()
        .meta({
          description:
            'The Glue database where results are stored, such as: <code>arn:aws:daylight:us-east-1::database/sometable/*</code>.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringRemovableSchema,
      z.any().meta({ description: 'A description of the new crawler.' }),
    )
    .exactOptional(),
  Targets: z
    .intersection(
      CrawlerTargetsSchema,
      z.any().meta({ description: 'A list of targets to crawl.' }),
    )
    .exactOptional(),
  Schedule: z
    .intersection(
      CronExpressionSchema,
      z
        .any()
        .meta({
          description:
            'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
        }),
    )
    .exactOptional(),
  Classifiers: z
    .intersection(
      ClassifierNameListSchema,
      z
        .any()
        .meta({
          description:
            'A list of custom classifiers that the user has registered. By default, all built-in classifiers are included in a crawl, but these custom classifiers always override the default classifiers for a given classification.',
        }),
    )
    .exactOptional(),
  TablePrefix: z
    .intersection(
      TablePrefixSchema,
      z.any().meta({ description: 'The table prefix used for catalog tables that are created.' }),
    )
    .exactOptional(),
  SchemaChangePolicy: z
    .intersection(
      SchemaChangePolicySchema,
      z.any().meta({ description: "The policy for the crawler's update and deletion behavior." }),
    )
    .exactOptional(),
  RecrawlPolicy: z
    .intersection(
      RecrawlPolicySchema,
      z
        .any()
        .meta({
          description:
            'A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.',
        }),
    )
    .exactOptional(),
  LineageConfiguration: z
    .intersection(
      LineageConfigurationSchema,
      z
        .any()
        .meta({ description: 'Specifies data lineage configuration settings for the crawler.' }),
    )
    .exactOptional(),
  LakeFormationConfiguration: z
    .intersection(
      LakeFormationConfigurationSchema,
      z
        .any()
        .meta({ description: 'Specifies Lake Formation configuration settings for the crawler.' }),
    )
    .exactOptional(),
  Configuration: z
    .intersection(
      CrawlerConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler\'s behavior. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html">Setting crawler configuration options</a>.',
        }),
    )
    .exactOptional(),
  CrawlerSecurityConfiguration: z
    .intersection(
      CrawlerSecurityConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.',
        }),
    )
    .exactOptional(),
})

export type UpdateCrawlerRequest = z.infer<typeof UpdateCrawlerRequestSchema>

export const UpdateCrawlerScheduleResponseSchema = z.object({})

export type UpdateCrawlerScheduleResponse = z.infer<typeof UpdateCrawlerScheduleResponseSchema>

export const UpdateCrawlerScheduleRequestSchema = z.object({
  CrawlerName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the crawler whose schedule to update.' }),
  ),
  Schedule: z
    .intersection(
      CronExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The updated <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
        }),
    )
    .exactOptional(),
})

export type UpdateCrawlerScheduleRequest = z.infer<typeof UpdateCrawlerScheduleRequestSchema>

export const UpdateDataQualityRulesetResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the data quality ruleset.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'A description of the ruleset.' }),
    )
    .exactOptional(),
  Ruleset: z
    .intersection(
      DataQualityRulesetStringSchema,
      z
        .any()
        .meta({
          description:
            'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
        }),
    )
    .exactOptional(),
})

export type UpdateDataQualityRulesetResponse = z.infer<
  typeof UpdateDataQualityRulesetResponseSchema
>

export const UpdateDataQualityRulesetRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the data quality ruleset.' }),
  ),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'A description of the ruleset.' }),
    )
    .exactOptional(),
  Ruleset: z
    .intersection(
      DataQualityRulesetStringSchema,
      z
        .any()
        .meta({
          description:
            'A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.',
        }),
    )
    .exactOptional(),
})

export type UpdateDataQualityRulesetRequest = z.infer<typeof UpdateDataQualityRulesetRequestSchema>

export const UpdateDatabaseResponseSchema = z.object({})

export type UpdateDatabaseResponse = z.infer<typeof UpdateDatabaseResponseSchema>

export const UpdateDatabaseRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog in which the metadata database resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  Name: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the database to update in the catalog. For Hive compatibility, this is folded to lowercase.',
      }),
  ),
  DatabaseInput: z.intersection(
    DatabaseInputSchema,
    z
      .any()
      .meta({
        description:
          'A <code>DatabaseInput</code> object specifying the new definition of the metadata database in the catalog.',
      }),
  ),
})

export type UpdateDatabaseRequest = z.infer<typeof UpdateDatabaseRequestSchema>

export const UpdateDevEndpointResponseSchema = z.object({})

export type UpdateDevEndpointResponse = z.infer<typeof UpdateDevEndpointResponseSchema>

export const DevEndpointCustomLibrariesSchema = z
  .object({
    ExtraPythonLibsS3Path: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The paths to one or more Python libraries in an Amazon Simple Storage Service (Amazon S3) bucket that should be loaded in your <code>DevEndpoint</code>. Multiple values must be complete paths separated by a comma.</p> <note> <p>You can only use pure Python libraries with a <code>DevEndpoint</code>. Libraries that rely on C extensions, such as the <a href="http://pandas.pydata.org/">pandas</a> Python data analysis library, are not currently supported.</p> </note>',
          }),
      )
      .exactOptional(),
    ExtraJarsS3Path: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The path to one or more Java <code>.jar</code> files in an S3 bucket that should be loaded in your <code>DevEndpoint</code>.</p> <note> <p>You can only use pure Java/Scala libraries with a <code>DevEndpoint</code>.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Custom libraries to be loaded into a development endpoint.' })

export type DevEndpointCustomLibraries = z.infer<typeof DevEndpointCustomLibrariesSchema>

export const UpdateDevEndpointRequestSchema = z.object({
  EndpointName: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The name of the <code>DevEndpoint</code> to be updated.' }),
  ),
  PublicKey: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The public key for the <code>DevEndpoint</code> to use.' }),
    )
    .exactOptional(),
  AddPublicKeys: z
    .intersection(
      PublicKeysListSchema,
      z
        .any()
        .meta({ description: 'The list of public keys for the <code>DevEndpoint</code> to use.' }),
    )
    .exactOptional(),
  DeletePublicKeys: z
    .intersection(
      PublicKeysListSchema,
      z
        .any()
        .meta({
          description: 'The list of public keys to be deleted from the <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  CustomLibraries: z
    .intersection(
      DevEndpointCustomLibrariesSchema,
      z
        .any()
        .meta({
          description:
            'Custom Python or Java libraries to be loaded in the <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  UpdateEtlLibraries: z
    .intersection(
      BooleanValueSchema,
      z
        .any()
        .meta({
          description:
            ' <code>True</code> if the list of custom libraries to be loaded in the development endpoint needs to be updated, or <code>False</code> if otherwise.',
        }),
    )
    .exactOptional(),
  DeleteArguments: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'The list of argument keys to be deleted from the map of arguments used to configure the <code>DevEndpoint</code>.',
        }),
    )
    .exactOptional(),
  AddArguments: z
    .intersection(
      MapValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>The map of arguments to add the map of arguments used to configure the <code>DevEndpoint</code>.</p> <p>Valid arguments are:</p> <ul> <li> <p> <code>"--enable-glue-datacatalog": ""</code> </p> </li> </ul> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateDevEndpointRequest = z.infer<typeof UpdateDevEndpointRequestSchema>

export const UpdateJobResponseSchema = z.object({
  JobName: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'Returns the name of the updated job definition.' }),
    )
    .exactOptional(),
})

export type UpdateJobResponse = z.infer<typeof UpdateJobResponseSchema>

export const JobUpdateSchema = z
  .object({
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'Description of the job being defined.' }),
      )
      .exactOptional(),
    LogUri: z
      .intersection(
        UriStringSchema,
        z.any().meta({ description: 'This field is reserved for future use.' }),
      )
      .exactOptional(),
    Role: z
      .intersection(
        RoleStringSchema,
        z
          .any()
          .meta({
            description:
              'The name or Amazon Resource Name (ARN) of the IAM role associated with this job (required).',
          }),
      )
      .exactOptional(),
    ExecutionProperty: z
      .intersection(
        ExecutionPropertySchema,
        z
          .any()
          .meta({
            description:
              'An <code>ExecutionProperty</code> specifying the maximum number of concurrent runs allowed for this job.',
          }),
      )
      .exactOptional(),
    Command: z
      .intersection(
        JobCommandSchema,
        z.any().meta({ description: 'The <code>JobCommand</code> that runs this job (required).' }),
      )
      .exactOptional(),
    DefaultArguments: z
      .intersection(
        GenericMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default arguments for every run of this job, specified as name-value pairs.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Spark jobs, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Special Parameters Used by Glue</a> topic in the developer guide.</p> <p>For information about the arguments you can provide to this field when configuring Ray jobs, see <a href="https://docs.aws.amazon.com/glue/latest/dg/author-job-ray-job-parameters.html">Using job parameters in Ray jobs</a> in the developer guide.</p>',
          }),
      )
      .exactOptional(),
    NonOverridableArguments: z
      .intersection(
        GenericMapSchema,
        z
          .any()
          .meta({
            description:
              'Arguments for this job that are not overridden when providing job arguments in a job run, specified as name-value pairs.',
          }),
      )
      .exactOptional(),
    Connections: z
      .intersection(
        ConnectionsListSchema,
        z.any().meta({ description: 'The connections used for this job.' }),
      )
      .exactOptional(),
    MaxRetries: z
      .intersection(
        MaxRetriesSchema,
        z.any().meta({ description: 'The maximum number of times to retry this job if it fails.' }),
      )
      .exactOptional(),
    AllocatedCapacity: z
      .intersection(
        IntegerValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this job. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Timeout: z
      .intersection(
        TimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The job timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
          }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/"> Glue pricing page</a>.</p> <p>For Glue version 2.0+ jobs, you cannot specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p> <p>Do not set <code>MaxCapacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, an Apache Spark ETL job, or an Apache Spark streaming ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>="pythonshell"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>="glueetl") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>="gluestreaming"), you can allocate from 2 to 100 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    WorkerType: z
      .intersection(
        WorkerTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of predefined worker that is allocated when a job runs. Accepts a value of G.1X, G.2X, G.4X, G.8X or G.025X for Spark jobs. Accepts the value Z.2X for Ray jobs.</p> <ul> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPUs, 16 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPUs, 32 GB of memory) with 128GB disk (approximately 77GB free), and provides 1 executor per worker. We recommend this worker type for workloads such as data transforms, joins, and queries, to offers a scalable and cost effective way to run most jobs.</p> </li> <li> <p>For the <code>G.4X</code> worker type, each worker maps to 4 DPU (16 vCPUs, 64 GB of memory) with 256GB disk (approximately 235GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs in the following Amazon Web Services Regions: US East (Ohio), US East (N. Virginia), US West (Oregon), Asia Pacific (Singapore), Asia Pacific (Sydney), Asia Pacific (Tokyo), Canada (Central), Europe (Frankfurt), Europe (Ireland), and Europe (Stockholm).</p> </li> <li> <p>For the <code>G.8X</code> worker type, each worker maps to 8 DPU (32 vCPUs, 128 GB of memory) with 512GB disk (approximately 487GB free), and provides 1 executor per worker. We recommend this worker type for jobs whose workloads contain your most demanding transforms, aggregations, joins, and queries. This worker type is available only for Glue version 3.0 or later Spark ETL jobs, in the same Amazon Web Services Regions as supported for the <code>G.4X</code> worker type.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPUs, 4 GB of memory) with 84GB disk (approximately 34GB free), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> <li> <p>For the <code>Z.2X</code> worker type, each worker maps to 2 M-DPU (8vCPUs, 64 GB of memory) with 128 GB disk (approximately 120GB free), and provides up to 8 Ray workers based on the autoscaler.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NumberOfWorkers: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of workers of a defined <code>workerType</code> that are allocated when a job runs.',
          }),
      )
      .exactOptional(),
    SecurityConfiguration: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the <code>SecurityConfiguration</code> structure to be used with this job.',
          }),
      )
      .exactOptional(),
    NotificationProperty: z
      .intersection(
        NotificationPropertySchema,
        z
          .any()
          .meta({ description: 'Specifies the configuration properties of a job notification.' }),
      )
      .exactOptional(),
    GlueVersion: z
      .intersection(
        GlueVersionStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>In Spark jobs, <code>GlueVersion</code> determines the versions of Apache Spark and Python that Glue available in a job. The Python version indicates the version supported for jobs of type Spark. </p> <p>Ray jobs should set <code>GlueVersion</code> to <code>4.0</code> or greater. However, the versions of Ray, Python and additional libraries available in your Ray job are determined by the <code>Runtime</code> parameter of the Job command.</p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href="https://docs.aws.amazon.com/glue/latest/dg/add-job.html">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>',
          }),
      )
      .exactOptional(),
    CodeGenConfigurationNodes: z
      .intersection(
        CodeGenConfigurationNodesSchema,
        z
          .any()
          .meta({
            description:
              'The representation of a directed acyclic graph on which both the Glue Studio visual component and Glue Studio code generation is based.',
          }),
      )
      .exactOptional(),
    ExecutionClass: z
      .intersection(
        ExecutionClassSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>',
          }),
      )
      .exactOptional(),
    SourceControlDetails: z
      .intersection(
        SourceControlDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies information used to update an existing job definition. The previous job definition is completely overwritten by this information.',
  })

export type JobUpdate = z.infer<typeof JobUpdateSchema>

export const UpdateJobRequestSchema = z.object({
  JobName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the job definition to update.' }),
  ),
  JobUpdate: z.intersection(
    JobUpdateSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the values with which to update the job definition. Unspecified configuration is removed or reset to default values.',
      }),
  ),
})

export type UpdateJobRequest = z.infer<typeof UpdateJobRequestSchema>

export const UpdateJobFromSourceControlResponseSchema = z.object({
  JobName: z
    .intersection(NameStringSchema, z.any().meta({ description: 'The name of the Glue job.' }))
    .exactOptional(),
})

export type UpdateJobFromSourceControlResponse = z.infer<
  typeof UpdateJobFromSourceControlResponseSchema
>

export const CommitIdStringSchema = z.string().min(1).max(40)

export type CommitIdString = z.infer<typeof CommitIdStringSchema>

export const AuthTokenStringSchema = z.string().min(1).max(255)

export type AuthTokenString = z.infer<typeof AuthTokenStringSchema>

export const UpdateJobFromSourceControlRequestSchema = z.object({
  JobName: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Glue job to be synchronized to or from the remote repository.',
        }),
    )
    .exactOptional(),
  Provider: z
    .intersection(
      SourceControlProviderSchema,
      z.any().meta({ description: 'The provider for the remote repository.' }),
    )
    .exactOptional(),
  RepositoryName: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description: 'The name of the remote repository that contains the job artifacts.',
        }),
    )
    .exactOptional(),
  RepositoryOwner: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description: 'The owner of the remote repository that contains the job artifacts.',
        }),
    )
    .exactOptional(),
  BranchName: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'An optional branch in the remote repository.' }),
    )
    .exactOptional(),
  Folder: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'An optional folder in the remote repository.' }),
    )
    .exactOptional(),
  CommitId: z
    .intersection(
      CommitIdStringSchema,
      z.any().meta({ description: 'A commit ID for a commit in the remote repository.' }),
    )
    .exactOptional(),
  AuthStrategy: z
    .intersection(
      SourceControlAuthStrategySchema,
      z
        .any()
        .meta({
          description:
            'The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.',
        }),
    )
    .exactOptional(),
  AuthToken: z
    .intersection(
      AuthTokenStringSchema,
      z.any().meta({ description: 'The value of the authorization token.' }),
    )
    .exactOptional(),
})

export type UpdateJobFromSourceControlRequest = z.infer<
  typeof UpdateJobFromSourceControlRequestSchema
>

export const UpdateMLTransformResponseSchema = z.object({
  TransformId: z
    .intersection(
      HashStringSchema,
      z.any().meta({ description: 'The unique identifier for the transform that was updated.' }),
    )
    .exactOptional(),
})

export type UpdateMLTransformResponse = z.infer<typeof UpdateMLTransformResponseSchema>

export const UpdateMLTransformRequestSchema = z.object({
  TransformId: z.intersection(
    HashStringSchema,
    z
      .any()
      .meta({
        description: 'A unique identifier that was generated when the transform was created.',
      }),
  ),
  Name: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({ description: 'The unique name that you gave the transform when you created it.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z
        .any()
        .meta({ description: 'A description of the transform. The default is an empty string.' }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      TransformParametersSchema,
      z
        .any()
        .meta({
          description:
            'The configuration parameters that are specific to the transform type (algorithm) used. Conditionally dependent on the transform type.',
        }),
    )
    .exactOptional(),
  Role: z
    .intersection(
      RoleStringSchema,
      z
        .any()
        .meta({
          description:
            'The name or Amazon Resource Name (ARN) of the IAM role with the required permissions.',
        }),
    )
    .exactOptional(),
  GlueVersion: z
    .intersection(
      GlueVersionStringSchema,
      z
        .any()
        .meta({
          description:
            'This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions">Glue Versions</a> in the developer guide.',
        }),
    )
    .exactOptional(),
  MaxCapacity: z
    .intersection(
      NullableDoubleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href="https://aws.amazon.com/glue/pricing/">Glue pricing page</a>. </p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>',
        }),
    )
    .exactOptional(),
  WorkerType: z
    .intersection(
      WorkerTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NumberOfWorkers: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of workers of a defined <code>workerType</code> that are allocated when this task runs.',
        }),
    )
    .exactOptional(),
  Timeout: z
    .intersection(
      TimeoutSchema,
      z
        .any()
        .meta({
          description:
            'The timeout for a task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).',
        }),
    )
    .exactOptional(),
  MaxRetries: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of times to retry a task for this transform after a task run fails.',
        }),
    )
    .exactOptional(),
})

export type UpdateMLTransformRequest = z.infer<typeof UpdateMLTransformRequestSchema>

export const UpdatePartitionResponseSchema = z.object({})

export type UpdatePartitionResponse = z.infer<typeof UpdatePartitionResponseSchema>

export const UpdatePartitionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the partition to be updated resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the catalog database in which the table in question resides.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the table in which the partition to be updated is located.',
      }),
  ),
  PartitionValueList: z.intersection(
    BoundedPartitionValueListSchema,
    z
      .any()
      .meta({ description: 'List of partition key values that define the partition to update.' }),
  ),
  PartitionInput: z.intersection(
    PartitionInputSchema,
    z
      .any()
      .meta({
        description:
          "<p>The new partition object to update the partition to.</p> <p>The <code>Values</code> property can't be changed. If you want to change the partition key values for a partition, delete and recreate the partition.</p>",
      }),
  ),
})

export type UpdatePartitionRequest = z.infer<typeof UpdatePartitionRequestSchema>

export const UpdateRegistryResponseSchema = z.object({
  RegistryName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name of the updated registry.' }),
    )
    .exactOptional(),
  RegistryArn: z
    .intersection(
      GlueResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource name (ARN) of the updated registry.' }),
    )
    .exactOptional(),
})

export type UpdateRegistryResponse = z.infer<typeof UpdateRegistryResponseSchema>

export const UpdateRegistryInputSchema = z.object({
  RegistryId: z.intersection(
    RegistryIdSchema,
    z
      .any()
      .meta({
        description:
          'This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
      }),
  ),
  Description: z.intersection(
    DescriptionStringSchema,
    z
      .any()
      .meta({
        description:
          'A description of the registry. If description is not provided, this field will not be updated.',
      }),
  ),
})

export type UpdateRegistryInput = z.infer<typeof UpdateRegistryInputSchema>

export const UpdateSchemaResponseSchema = z.object({
  SchemaArn: z
    .intersection(
      GlueResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
    )
    .exactOptional(),
  SchemaName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name of the schema.' }),
    )
    .exactOptional(),
  RegistryName: z
    .intersection(
      SchemaRegistryNameStringSchema,
      z.any().meta({ description: 'The name of the registry that contains the schema.' }),
    )
    .exactOptional(),
})

export type UpdateSchemaResponse = z.infer<typeof UpdateSchemaResponseSchema>

export const UpdateSchemaInputSchema = z.object({
  SchemaId: z.intersection(
    SchemaIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>',
      }),
  ),
  SchemaVersionNumber: z
    .intersection(
      SchemaVersionNumberSchema,
      z
        .any()
        .meta({
          description:
            'Version number required for check pointing. One of <code>VersionNumber</code> or <code>Compatibility</code> has to be provided.',
        }),
    )
    .exactOptional(),
  Compatibility: z
    .intersection(
      CompatibilitySchema,
      z.any().meta({ description: 'The new compatibility setting for the schema.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'The new description for the schema.' }),
    )
    .exactOptional(),
})

export type UpdateSchemaInput = z.infer<typeof UpdateSchemaInputSchema>

export const UpdateSourceControlFromJobResponseSchema = z.object({
  JobName: z
    .intersection(NameStringSchema, z.any().meta({ description: 'The name of the Glue job.' }))
    .exactOptional(),
})

export type UpdateSourceControlFromJobResponse = z.infer<
  typeof UpdateSourceControlFromJobResponseSchema
>

export const UpdateSourceControlFromJobRequestSchema = z.object({
  JobName: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Glue job to be synchronized to or from the remote repository.',
        }),
    )
    .exactOptional(),
  Provider: z
    .intersection(
      SourceControlProviderSchema,
      z.any().meta({ description: 'The provider for the remote repository.' }),
    )
    .exactOptional(),
  RepositoryName: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description: 'The name of the remote repository that contains the job artifacts.',
        }),
    )
    .exactOptional(),
  RepositoryOwner: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description: 'The owner of the remote repository that contains the job artifacts.',
        }),
    )
    .exactOptional(),
  BranchName: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'An optional branch in the remote repository.' }),
    )
    .exactOptional(),
  Folder: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'An optional folder in the remote repository.' }),
    )
    .exactOptional(),
  CommitId: z
    .intersection(
      CommitIdStringSchema,
      z.any().meta({ description: 'A commit ID for a commit in the remote repository.' }),
    )
    .exactOptional(),
  AuthStrategy: z
    .intersection(
      SourceControlAuthStrategySchema,
      z
        .any()
        .meta({
          description:
            'The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.',
        }),
    )
    .exactOptional(),
  AuthToken: z
    .intersection(
      AuthTokenStringSchema,
      z.any().meta({ description: 'The value of the authorization token.' }),
    )
    .exactOptional(),
})

export type UpdateSourceControlFromJobRequest = z.infer<
  typeof UpdateSourceControlFromJobRequestSchema
>

export const UpdateTableResponseSchema = z.object({})

export type UpdateTableResponse = z.infer<typeof UpdateTableResponseSchema>

export const UpdateTableRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the catalog database in which the table resides. For Hive compatibility, this name is entirely lowercase.',
      }),
  ),
  TableInput: z.intersection(
    TableInputSchema,
    z
      .any()
      .meta({
        description:
          'An updated <code>TableInput</code> object to define the metadata table in the catalog.',
      }),
  ),
  SkipArchive: z
    .intersection(
      BooleanNullableSchema,
      z
        .any()
        .meta({
          description:
            'By default, <code>UpdateTable</code> always creates an archived version of the table before updating it. However, if <code>skipArchive</code> is set to true, <code>UpdateTable</code> does not create the archived version.',
        }),
    )
    .exactOptional(),
  TransactionId: z
    .intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'The transaction ID at which to update the table contents. ' }),
    )
    .exactOptional(),
  VersionId: z
    .intersection(
      VersionStringSchema,
      z.any().meta({ description: 'The version ID at which to update the table contents. ' }),
    )
    .exactOptional(),
})

export type UpdateTableRequest = z.infer<typeof UpdateTableRequestSchema>

export const UpdateTriggerResponseSchema = z.object({
  Trigger: z
    .intersection(TriggerSchema, z.any().meta({ description: 'The resulting trigger definition.' }))
    .exactOptional(),
})

export type UpdateTriggerResponse = z.infer<typeof UpdateTriggerResponseSchema>

export const TriggerUpdateSchema = z
  .object({
    Name: z
      .intersection(NameStringSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A description of this trigger.' }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'A <code>cron</code> expression used to specify the schedule (see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.',
          }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        ActionListSchema,
        z.any().meta({ description: 'The actions initiated by this trigger.' }),
      )
      .exactOptional(),
    Predicate: z
      .intersection(
        PredicateSchema,
        z
          .any()
          .meta({ description: 'The predicate of this trigger, which defines when it will fire.' }),
      )
      .exactOptional(),
    EventBatchingCondition: z
      .intersection(
        EventBatchingConditionSchema,
        z
          .any()
          .meta({
            description:
              'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure used to provide information used to update a trigger. This object updates the previous trigger definition by overwriting it completely.',
  })

export type TriggerUpdate = z.infer<typeof TriggerUpdateSchema>

export const UpdateTriggerRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the trigger to update.' }),
  ),
  TriggerUpdate: z.intersection(
    TriggerUpdateSchema,
    z.any().meta({ description: 'The new values with which to update the trigger.' }),
  ),
})

export type UpdateTriggerRequest = z.infer<typeof UpdateTriggerRequestSchema>

export const UpdateUserDefinedFunctionResponseSchema = z.object({})

export type UpdateUserDefinedFunctionResponse = z.infer<
  typeof UpdateUserDefinedFunctionResponseSchema
>

export const UpdateUserDefinedFunctionRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Data Catalog where the function to be updated is located. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the catalog database where the function to be updated is located.',
      }),
  ),
  FunctionName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the function.' }),
  ),
  FunctionInput: z.intersection(
    UserDefinedFunctionInputSchema,
    z
      .any()
      .meta({
        description:
          'A <code>FunctionInput</code> object that redefines the function in the Data Catalog.',
      }),
  ),
})

export type UpdateUserDefinedFunctionRequest = z.infer<
  typeof UpdateUserDefinedFunctionRequestSchema
>

export const UpdateWorkflowResponseSchema = z.object({
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the workflow which was specified in input.' }),
    )
    .exactOptional(),
})

export type UpdateWorkflowResponse = z.infer<typeof UpdateWorkflowResponseSchema>

export const UpdateWorkflowRequestSchema = z.object({
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the workflow to be updated.' }),
  ),
  Description: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The description of the workflow.' }),
    )
    .exactOptional(),
  DefaultRunProperties: z
    .intersection(
      WorkflowRunPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'A collection of properties to be used as part of each execution of the workflow.',
        }),
    )
    .exactOptional(),
  MaxConcurrentRuns: z
    .intersection(
      NullableIntegerSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.',
        }),
    )
    .exactOptional(),
})

export type UpdateWorkflowRequest = z.infer<typeof UpdateWorkflowRequestSchema>

export const AdditionalOptionKeysSchema = z.literal('performanceTuning.caching')

export type AdditionalOptionKeys = z.infer<typeof AdditionalOptionKeysSchema>

export const ConnectionPropertyKeySchema = z.enum([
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
])

export type ConnectionPropertyKey = z.infer<typeof ConnectionPropertyKeySchema>

export const JDBCDataTypeSchema = z.enum([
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
])

export type JDBCDataType = z.infer<typeof JDBCDataTypeSchema>

export const KeyStringSchema = z.string().min(1).max(255)

export type KeyString = z.infer<typeof KeyStringSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSGlueBatchCreatePartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchCreatePartition'),
  }),
  json: BatchCreatePartitionRequestSchema,
  response: BatchCreatePartitionResponseSchema,
})

export const postXAmzTargetAWSGlueBatchDeleteConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchDeleteConnection'),
  }),
  json: BatchDeleteConnectionRequestSchema,
  response: BatchDeleteConnectionResponseSchema,
})

export const postXAmzTargetAWSGlueBatchDeletePartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchDeletePartition'),
  }),
  json: BatchDeletePartitionRequestSchema,
  response: BatchDeletePartitionResponseSchema,
})

export const postXAmzTargetAWSGlueBatchDeleteTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchDeleteTable'),
  }),
  json: BatchDeleteTableRequestSchema,
  response: BatchDeleteTableResponseSchema,
})

export const postXAmzTargetAWSGlueBatchDeleteTableVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchDeleteTableVersion'),
  }),
  json: BatchDeleteTableVersionRequestSchema,
  response: BatchDeleteTableVersionResponseSchema,
})

export const postXAmzTargetAWSGlueBatchGetBlueprintsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchGetBlueprints'),
  }),
  json: BatchGetBlueprintsRequestSchema,
  response: BatchGetBlueprintsResponseSchema,
})

export const postXAmzTargetAWSGlueBatchGetCrawlersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchGetCrawlers'),
  }),
  json: BatchGetCrawlersRequestSchema,
  response: BatchGetCrawlersResponseSchema,
})

export const postXAmzTargetAWSGlueBatchGetCustomEntityTypesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchGetCustomEntityTypes'),
  }),
  json: BatchGetCustomEntityTypesRequestSchema,
  response: BatchGetCustomEntityTypesResponseSchema,
})

export const postXAmzTargetAWSGlueBatchGetDataQualityResultHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchGetDataQualityResult'),
  }),
  json: BatchGetDataQualityResultRequestSchema,
  response: BatchGetDataQualityResultResponseSchema,
})

export const postXAmzTargetAWSGlueBatchGetDevEndpointsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchGetDevEndpoints'),
  }),
  json: BatchGetDevEndpointsRequestSchema,
  response: BatchGetDevEndpointsResponseSchema,
})

export const postXAmzTargetAWSGlueBatchGetJobsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchGetJobs'),
  }),
  json: BatchGetJobsRequestSchema,
  response: BatchGetJobsResponseSchema,
})

export const postXAmzTargetAWSGlueBatchGetPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchGetPartition'),
  }),
  json: BatchGetPartitionRequestSchema,
  response: BatchGetPartitionResponseSchema,
})

export const postXAmzTargetAWSGlueBatchGetTriggersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchGetTriggers'),
  }),
  json: BatchGetTriggersRequestSchema,
  response: BatchGetTriggersResponseSchema,
})

export const postXAmzTargetAWSGlueBatchGetWorkflowsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchGetWorkflows'),
  }),
  json: BatchGetWorkflowsRequestSchema,
  response: BatchGetWorkflowsResponseSchema,
})

export const postXAmzTargetAWSGlueBatchStopJobRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchStopJobRun'),
  }),
  json: BatchStopJobRunRequestSchema,
  response: BatchStopJobRunResponseSchema,
})

export const postXAmzTargetAWSGlueBatchUpdatePartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.BatchUpdatePartition'),
  }),
  json: BatchUpdatePartitionRequestSchema,
  response: BatchUpdatePartitionResponseSchema,
})

export const postXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CancelDataQualityRuleRecommendationRun'),
  }),
  json: CancelDataQualityRuleRecommendationRunRequestSchema,
  response: CancelDataQualityRuleRecommendationRunResponseSchema,
})

export const postXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CancelDataQualityRulesetEvaluationRun'),
  }),
  json: CancelDataQualityRulesetEvaluationRunRequestSchema,
  response: CancelDataQualityRulesetEvaluationRunResponseSchema,
})

export const postXAmzTargetAWSGlueCancelMLTaskRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CancelMLTaskRun'),
  }),
  json: CancelMLTaskRunRequestSchema,
  response: CancelMLTaskRunResponseSchema,
})

export const postXAmzTargetAWSGlueCancelStatementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CancelStatement'),
  }),
  json: CancelStatementRequestSchema,
  response: CancelStatementResponseSchema,
})

export const postXAmzTargetAWSGlueCheckSchemaVersionValidityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CheckSchemaVersionValidity'),
  }),
  json: CheckSchemaVersionValidityInputSchema,
  response: CheckSchemaVersionValidityResponseSchema,
})

export const postXAmzTargetAWSGlueCreateBlueprintHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateBlueprint'),
  }),
  json: CreateBlueprintRequestSchema,
  response: CreateBlueprintResponseSchema,
})

export const postXAmzTargetAWSGlueCreateClassifierHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateClassifier'),
  }),
  json: CreateClassifierRequestSchema,
  response: CreateClassifierResponseSchema,
})

export const postXAmzTargetAWSGlueCreateConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateConnection'),
  }),
  json: CreateConnectionRequestSchema,
  response: CreateConnectionResponseSchema,
})

export const postXAmzTargetAWSGlueCreateCrawlerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateCrawler'),
  }),
  json: CreateCrawlerRequestSchema,
  response: CreateCrawlerResponseSchema,
})

export const postXAmzTargetAWSGlueCreateCustomEntityTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateCustomEntityType'),
  }),
  json: CreateCustomEntityTypeRequestSchema,
  response: CreateCustomEntityTypeResponseSchema,
})

export const postXAmzTargetAWSGlueCreateDataQualityRulesetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateDataQualityRuleset'),
  }),
  json: CreateDataQualityRulesetRequestSchema,
  response: CreateDataQualityRulesetResponseSchema,
})

export const postXAmzTargetAWSGlueCreateDatabaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateDatabase'),
  }),
  json: CreateDatabaseRequestSchema,
  response: CreateDatabaseResponseSchema,
})

export const postXAmzTargetAWSGlueCreateDevEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateDevEndpoint'),
  }),
  json: CreateDevEndpointRequestSchema,
  response: CreateDevEndpointResponseSchema,
})

export const postXAmzTargetAWSGlueCreateJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateJob'),
  }),
  json: CreateJobRequestSchema,
  response: CreateJobResponseSchema,
})

export const postXAmzTargetAWSGlueCreateMLTransformHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateMLTransform'),
  }),
  json: CreateMLTransformRequestSchema,
  response: CreateMLTransformResponseSchema,
})

export const postXAmzTargetAWSGlueCreatePartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreatePartition'),
  }),
  json: CreatePartitionRequestSchema,
  response: CreatePartitionResponseSchema,
})

export const postXAmzTargetAWSGlueCreatePartitionIndexHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreatePartitionIndex'),
  }),
  json: CreatePartitionIndexRequestSchema,
  response: CreatePartitionIndexResponseSchema,
})

export const postXAmzTargetAWSGlueCreateRegistryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateRegistry'),
  }),
  json: CreateRegistryInputSchema,
  response: CreateRegistryResponseSchema,
})

export const postXAmzTargetAWSGlueCreateSchemaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateSchema'),
  }),
  json: CreateSchemaInputSchema,
  response: CreateSchemaResponseSchema,
})

export const postXAmzTargetAWSGlueCreateScriptHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateScript'),
  }),
  json: CreateScriptRequestSchema,
  response: CreateScriptResponseSchema,
})

export const postXAmzTargetAWSGlueCreateSecurityConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateSecurityConfiguration'),
  }),
  json: CreateSecurityConfigurationRequestSchema,
  response: CreateSecurityConfigurationResponseSchema,
})

export const postXAmzTargetAWSGlueCreateSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateSession'),
  }),
  json: CreateSessionRequestSchema,
  response: CreateSessionResponseSchema,
})

export const postXAmzTargetAWSGlueCreateTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateTable'),
  }),
  json: CreateTableRequestSchema,
  response: CreateTableResponseSchema,
})

export const postXAmzTargetAWSGlueCreateTriggerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateTrigger'),
  }),
  json: CreateTriggerRequestSchema,
  response: CreateTriggerResponseSchema,
})

export const postXAmzTargetAWSGlueCreateUserDefinedFunctionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateUserDefinedFunction'),
  }),
  json: CreateUserDefinedFunctionRequestSchema,
  response: CreateUserDefinedFunctionResponseSchema,
})

export const postXAmzTargetAWSGlueCreateWorkflowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.CreateWorkflow'),
  }),
  json: CreateWorkflowRequestSchema,
  response: CreateWorkflowResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteBlueprintHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteBlueprint'),
  }),
  json: DeleteBlueprintRequestSchema,
  response: DeleteBlueprintResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteClassifierHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteClassifier'),
  }),
  json: DeleteClassifierRequestSchema,
  response: DeleteClassifierResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteColumnStatisticsForPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteColumnStatisticsForPartition'),
  }),
  json: DeleteColumnStatisticsForPartitionRequestSchema,
  response: DeleteColumnStatisticsForPartitionResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteColumnStatisticsForTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteColumnStatisticsForTable'),
  }),
  json: DeleteColumnStatisticsForTableRequestSchema,
  response: DeleteColumnStatisticsForTableResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteConnection'),
  }),
  json: DeleteConnectionRequestSchema,
  response: DeleteConnectionResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteCrawlerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteCrawler'),
  }),
  json: DeleteCrawlerRequestSchema,
  response: DeleteCrawlerResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteCustomEntityTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteCustomEntityType'),
  }),
  json: DeleteCustomEntityTypeRequestSchema,
  response: DeleteCustomEntityTypeResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteDataQualityRulesetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteDataQualityRuleset'),
  }),
  json: DeleteDataQualityRulesetRequestSchema,
  response: DeleteDataQualityRulesetResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteDatabaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteDatabase'),
  }),
  json: DeleteDatabaseRequestSchema,
  response: DeleteDatabaseResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteDevEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteDevEndpoint'),
  }),
  json: DeleteDevEndpointRequestSchema,
  response: DeleteDevEndpointResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteJob'),
  }),
  json: DeleteJobRequestSchema,
  response: DeleteJobResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteMLTransformHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteMLTransform'),
  }),
  json: DeleteMLTransformRequestSchema,
  response: DeleteMLTransformResponseSchema,
})

export const postXAmzTargetAWSGlueDeletePartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeletePartition'),
  }),
  json: DeletePartitionRequestSchema,
  response: DeletePartitionResponseSchema,
})

export const postXAmzTargetAWSGlueDeletePartitionIndexHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeletePartitionIndex'),
  }),
  json: DeletePartitionIndexRequestSchema,
  response: DeletePartitionIndexResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteRegistryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteRegistry'),
  }),
  json: DeleteRegistryInputSchema,
  response: DeleteRegistryResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteResourcePolicy'),
  }),
  json: DeleteResourcePolicyRequestSchema,
  response: DeleteResourcePolicyResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteSchemaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteSchema'),
  }),
  json: DeleteSchemaInputSchema,
  response: DeleteSchemaResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteSchemaVersionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteSchemaVersions'),
  }),
  json: DeleteSchemaVersionsInputSchema,
  response: DeleteSchemaVersionsResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteSecurityConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteSecurityConfiguration'),
  }),
  json: DeleteSecurityConfigurationRequestSchema,
  response: DeleteSecurityConfigurationResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteSession'),
  }),
  json: DeleteSessionRequestSchema,
  response: DeleteSessionResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteTable'),
  }),
  json: DeleteTableRequestSchema,
  response: DeleteTableResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteTableVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteTableVersion'),
  }),
  json: DeleteTableVersionRequestSchema,
  response: DeleteTableVersionResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteTriggerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteTrigger'),
  }),
  json: DeleteTriggerRequestSchema,
  response: DeleteTriggerResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteUserDefinedFunctionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteUserDefinedFunction'),
  }),
  json: DeleteUserDefinedFunctionRequestSchema,
  response: DeleteUserDefinedFunctionResponseSchema,
})

export const postXAmzTargetAWSGlueDeleteWorkflowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.DeleteWorkflow'),
  }),
  json: DeleteWorkflowRequestSchema,
  response: DeleteWorkflowResponseSchema,
})

export const postXAmzTargetAWSGlueGetBlueprintHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetBlueprint'),
  }),
  json: GetBlueprintRequestSchema,
  response: GetBlueprintResponseSchema,
})

export const postXAmzTargetAWSGlueGetBlueprintRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetBlueprintRun'),
  }),
  json: GetBlueprintRunRequestSchema,
  response: GetBlueprintRunResponseSchema,
})

export const postXAmzTargetAWSGlueGetBlueprintRunsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetBlueprintRuns'),
  }),
  json: GetBlueprintRunsRequestSchema,
  response: GetBlueprintRunsResponseSchema,
})

export const postXAmzTargetAWSGlueGetCatalogImportStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetCatalogImportStatus'),
  }),
  json: GetCatalogImportStatusRequestSchema,
  response: GetCatalogImportStatusResponseSchema,
})

export const postXAmzTargetAWSGlueGetClassifierHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetClassifier'),
  }),
  json: GetClassifierRequestSchema,
  response: GetClassifierResponseSchema,
})

export const postXAmzTargetAWSGlueGetClassifiersHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetClassifiers'),
  }),
  json: GetClassifiersRequestSchema,
  response: GetClassifiersResponseSchema,
})

export const postXAmzTargetAWSGlueGetColumnStatisticsForPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetColumnStatisticsForPartition'),
  }),
  json: GetColumnStatisticsForPartitionRequestSchema,
  response: GetColumnStatisticsForPartitionResponseSchema,
})

export const postXAmzTargetAWSGlueGetColumnStatisticsForTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetColumnStatisticsForTable'),
  }),
  json: GetColumnStatisticsForTableRequestSchema,
  response: GetColumnStatisticsForTableResponseSchema,
})

export const postXAmzTargetAWSGlueGetConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetConnection'),
  }),
  json: GetConnectionRequestSchema,
  response: GetConnectionResponseSchema,
})

export const postXAmzTargetAWSGlueGetConnectionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetConnections'),
  }),
  json: GetConnectionsRequestSchema,
  response: GetConnectionsResponseSchema,
})

export const postXAmzTargetAWSGlueGetCrawlerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetCrawler'),
  }),
  json: GetCrawlerRequestSchema,
  response: GetCrawlerResponseSchema,
})

export const postXAmzTargetAWSGlueGetCrawlerMetricsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetCrawlerMetrics'),
  }),
  json: GetCrawlerMetricsRequestSchema,
  response: GetCrawlerMetricsResponseSchema,
})

export const postXAmzTargetAWSGlueGetCrawlersHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetCrawlers'),
  }),
  json: GetCrawlersRequestSchema,
  response: GetCrawlersResponseSchema,
})

export const postXAmzTargetAWSGlueGetCustomEntityTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetCustomEntityType'),
  }),
  json: GetCustomEntityTypeRequestSchema,
  response: GetCustomEntityTypeResponseSchema,
})

export const postXAmzTargetAWSGlueGetDataCatalogEncryptionSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetDataCatalogEncryptionSettings'),
  }),
  json: GetDataCatalogEncryptionSettingsRequestSchema,
  response: GetDataCatalogEncryptionSettingsResponseSchema,
})

export const postXAmzTargetAWSGlueGetDataQualityResultHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetDataQualityResult'),
  }),
  json: GetDataQualityResultRequestSchema,
  response: GetDataQualityResultResponseSchema,
})

export const postXAmzTargetAWSGlueGetDataQualityRuleRecommendationRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetDataQualityRuleRecommendationRun'),
  }),
  json: GetDataQualityRuleRecommendationRunRequestSchema,
  response: GetDataQualityRuleRecommendationRunResponseSchema,
})

export const postXAmzTargetAWSGlueGetDataQualityRulesetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetDataQualityRuleset'),
  }),
  json: GetDataQualityRulesetRequestSchema,
  response: GetDataQualityRulesetResponseSchema,
})

export const postXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetDataQualityRulesetEvaluationRun'),
  }),
  json: GetDataQualityRulesetEvaluationRunRequestSchema,
  response: GetDataQualityRulesetEvaluationRunResponseSchema,
})

export const postXAmzTargetAWSGlueGetDatabaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetDatabase'),
  }),
  json: GetDatabaseRequestSchema,
  response: GetDatabaseResponseSchema,
})

export const postXAmzTargetAWSGlueGetDatabasesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetDatabases'),
  }),
  json: GetDatabasesRequestSchema,
  response: GetDatabasesResponseSchema,
})

export const postXAmzTargetAWSGlueGetDataflowGraphHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetDataflowGraph'),
  }),
  json: GetDataflowGraphRequestSchema,
  response: GetDataflowGraphResponseSchema,
})

export const postXAmzTargetAWSGlueGetDevEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetDevEndpoint'),
  }),
  json: GetDevEndpointRequestSchema,
  response: GetDevEndpointResponseSchema,
})

export const postXAmzTargetAWSGlueGetDevEndpointsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetDevEndpoints'),
  }),
  json: GetDevEndpointsRequestSchema,
  response: GetDevEndpointsResponseSchema,
})

export const postXAmzTargetAWSGlueGetJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetJob'),
  }),
  json: GetJobRequestSchema,
  response: GetJobResponseSchema,
})

export const postXAmzTargetAWSGlueGetJobBookmarkHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetJobBookmark'),
  }),
  json: GetJobBookmarkRequestSchema,
  response: GetJobBookmarkResponseSchema,
})

export const postXAmzTargetAWSGlueGetJobRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetJobRun'),
  }),
  json: GetJobRunRequestSchema,
  response: GetJobRunResponseSchema,
})

export const postXAmzTargetAWSGlueGetJobRunsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetJobRuns'),
  }),
  json: GetJobRunsRequestSchema,
  response: GetJobRunsResponseSchema,
})

export const postXAmzTargetAWSGlueGetJobsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetJobs'),
  }),
  json: GetJobsRequestSchema,
  response: GetJobsResponseSchema,
})

export const postXAmzTargetAWSGlueGetMLTaskRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetMLTaskRun'),
  }),
  json: GetMLTaskRunRequestSchema,
  response: GetMLTaskRunResponseSchema,
})

export const postXAmzTargetAWSGlueGetMLTaskRunsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetMLTaskRuns'),
  }),
  json: GetMLTaskRunsRequestSchema,
  response: GetMLTaskRunsResponseSchema,
})

export const postXAmzTargetAWSGlueGetMLTransformHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetMLTransform'),
  }),
  json: GetMLTransformRequestSchema,
  response: GetMLTransformResponseSchema,
})

export const postXAmzTargetAWSGlueGetMLTransformsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetMLTransforms'),
  }),
  json: GetMLTransformsRequestSchema,
  response: GetMLTransformsResponseSchema,
})

export const postXAmzTargetAWSGlueGetMappingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetMapping'),
  }),
  json: GetMappingRequestSchema,
  response: GetMappingResponseSchema,
})

export const postXAmzTargetAWSGlueGetPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetPartition'),
  }),
  json: GetPartitionRequestSchema,
  response: GetPartitionResponseSchema,
})

export const postXAmzTargetAWSGlueGetPartitionIndexesHandler = defineHandler({
  query: z.object({ NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetPartitionIndexes'),
  }),
  json: GetPartitionIndexesRequestSchema,
  response: GetPartitionIndexesResponseSchema,
})

export const postXAmzTargetAWSGlueGetPartitionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetPartitions'),
  }),
  json: GetPartitionsRequestSchema,
  response: GetPartitionsResponseSchema,
})

export const postXAmzTargetAWSGlueGetPlanHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetPlan'),
  }),
  json: GetPlanRequestSchema,
  response: GetPlanResponseSchema,
})

export const postXAmzTargetAWSGlueGetRegistryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetRegistry'),
  }),
  json: GetRegistryInputSchema,
  response: GetRegistryResponseSchema,
})

export const postXAmzTargetAWSGlueGetResourcePoliciesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetResourcePolicies'),
  }),
  json: GetResourcePoliciesRequestSchema,
  response: GetResourcePoliciesResponseSchema,
})

export const postXAmzTargetAWSGlueGetResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetResourcePolicy'),
  }),
  json: GetResourcePolicyRequestSchema,
  response: GetResourcePolicyResponseSchema,
})

export const postXAmzTargetAWSGlueGetSchemaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetSchema'),
  }),
  json: GetSchemaInputSchema,
  response: GetSchemaResponseSchema,
})

export const postXAmzTargetAWSGlueGetSchemaByDefinitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetSchemaByDefinition'),
  }),
  json: GetSchemaByDefinitionInputSchema,
  response: GetSchemaByDefinitionResponseSchema,
})

export const postXAmzTargetAWSGlueGetSchemaVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetSchemaVersion'),
  }),
  json: GetSchemaVersionInputSchema,
  response: GetSchemaVersionResponseSchema,
})

export const postXAmzTargetAWSGlueGetSchemaVersionsDiffHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetSchemaVersionsDiff'),
  }),
  json: GetSchemaVersionsDiffInputSchema,
  response: GetSchemaVersionsDiffResponseSchema,
})

export const postXAmzTargetAWSGlueGetSecurityConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetSecurityConfiguration'),
  }),
  json: GetSecurityConfigurationRequestSchema,
  response: GetSecurityConfigurationResponseSchema,
})

export const postXAmzTargetAWSGlueGetSecurityConfigurationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetSecurityConfigurations'),
  }),
  json: GetSecurityConfigurationsRequestSchema,
  response: GetSecurityConfigurationsResponseSchema,
})

export const postXAmzTargetAWSGlueGetSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetSession'),
  }),
  json: GetSessionRequestSchema,
  response: GetSessionResponseSchema,
})

export const postXAmzTargetAWSGlueGetStatementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetStatement'),
  }),
  json: GetStatementRequestSchema,
  response: GetStatementResponseSchema,
})

export const postXAmzTargetAWSGlueGetTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetTable'),
  }),
  json: GetTableRequestSchema,
  response: GetTableResponseSchema,
})

export const postXAmzTargetAWSGlueGetTableVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetTableVersion'),
  }),
  json: GetTableVersionRequestSchema,
  response: GetTableVersionResponseSchema,
})

export const postXAmzTargetAWSGlueGetTableVersionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetTableVersions'),
  }),
  json: GetTableVersionsRequestSchema,
  response: GetTableVersionsResponseSchema,
})

export const postXAmzTargetAWSGlueGetTablesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetTables'),
  }),
  json: GetTablesRequestSchema,
  response: GetTablesResponseSchema,
})

export const postXAmzTargetAWSGlueGetTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetTags'),
  }),
  json: GetTagsRequestSchema,
  response: GetTagsResponseSchema,
})

export const postXAmzTargetAWSGlueGetTriggerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetTrigger'),
  }),
  json: GetTriggerRequestSchema,
  response: GetTriggerResponseSchema,
})

export const postXAmzTargetAWSGlueGetTriggersHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetTriggers'),
  }),
  json: GetTriggersRequestSchema,
  response: GetTriggersResponseSchema,
})

export const postXAmzTargetAWSGlueGetUnfilteredPartitionMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetUnfilteredPartitionMetadata'),
  }),
  json: GetUnfilteredPartitionMetadataRequestSchema,
  response: GetUnfilteredPartitionMetadataResponseSchema,
})

export const postXAmzTargetAWSGlueGetUnfilteredPartitionsMetadataHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetUnfilteredPartitionsMetadata'),
  }),
  json: GetUnfilteredPartitionsMetadataRequestSchema,
  response: GetUnfilteredPartitionsMetadataResponseSchema,
})

export const postXAmzTargetAWSGlueGetUnfilteredTableMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetUnfilteredTableMetadata'),
  }),
  json: GetUnfilteredTableMetadataRequestSchema,
  response: GetUnfilteredTableMetadataResponseSchema,
})

export const postXAmzTargetAWSGlueGetUserDefinedFunctionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetUserDefinedFunction'),
  }),
  json: GetUserDefinedFunctionRequestSchema,
  response: GetUserDefinedFunctionResponseSchema,
})

export const postXAmzTargetAWSGlueGetUserDefinedFunctionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetUserDefinedFunctions'),
  }),
  json: GetUserDefinedFunctionsRequestSchema,
  response: GetUserDefinedFunctionsResponseSchema,
})

export const postXAmzTargetAWSGlueGetWorkflowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetWorkflow'),
  }),
  json: GetWorkflowRequestSchema,
  response: GetWorkflowResponseSchema,
})

export const postXAmzTargetAWSGlueGetWorkflowRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetWorkflowRun'),
  }),
  json: GetWorkflowRunRequestSchema,
  response: GetWorkflowRunResponseSchema,
})

export const postXAmzTargetAWSGlueGetWorkflowRunPropertiesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetWorkflowRunProperties'),
  }),
  json: GetWorkflowRunPropertiesRequestSchema,
  response: GetWorkflowRunPropertiesResponseSchema,
})

export const postXAmzTargetAWSGlueGetWorkflowRunsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.GetWorkflowRuns'),
  }),
  json: GetWorkflowRunsRequestSchema,
  response: GetWorkflowRunsResponseSchema,
})

export const postXAmzTargetAWSGlueImportCatalogToGlueHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ImportCatalogToGlue'),
  }),
  json: ImportCatalogToGlueRequestSchema,
  response: ImportCatalogToGlueResponseSchema,
})

export const postXAmzTargetAWSGlueListBlueprintsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListBlueprints'),
  }),
  json: ListBlueprintsRequestSchema,
  response: ListBlueprintsResponseSchema,
})

export const postXAmzTargetAWSGlueListCrawlersHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListCrawlers'),
  }),
  json: ListCrawlersRequestSchema,
  response: ListCrawlersResponseSchema,
})

export const postXAmzTargetAWSGlueListCrawlsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListCrawls'),
  }),
  json: ListCrawlsRequestSchema,
  response: ListCrawlsResponseSchema,
})

export const postXAmzTargetAWSGlueListCustomEntityTypesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListCustomEntityTypes'),
  }),
  json: ListCustomEntityTypesRequestSchema,
  response: ListCustomEntityTypesResponseSchema,
})

export const postXAmzTargetAWSGlueListDataQualityResultsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListDataQualityResults'),
  }),
  json: ListDataQualityResultsRequestSchema,
  response: ListDataQualityResultsResponseSchema,
})

export const postXAmzTargetAWSGlueListDataQualityRuleRecommendationRunsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListDataQualityRuleRecommendationRuns'),
  }),
  json: ListDataQualityRuleRecommendationRunsRequestSchema,
  response: ListDataQualityRuleRecommendationRunsResponseSchema,
})

export const postXAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListDataQualityRulesetEvaluationRuns'),
  }),
  json: ListDataQualityRulesetEvaluationRunsRequestSchema,
  response: ListDataQualityRulesetEvaluationRunsResponseSchema,
})

export const postXAmzTargetAWSGlueListDataQualityRulesetsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListDataQualityRulesets'),
  }),
  json: ListDataQualityRulesetsRequestSchema,
  response: ListDataQualityRulesetsResponseSchema,
})

export const postXAmzTargetAWSGlueListDevEndpointsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListDevEndpoints'),
  }),
  json: ListDevEndpointsRequestSchema,
  response: ListDevEndpointsResponseSchema,
})

export const postXAmzTargetAWSGlueListJobsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListJobs'),
  }),
  json: ListJobsRequestSchema,
  response: ListJobsResponseSchema,
})

export const postXAmzTargetAWSGlueListMLTransformsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListMLTransforms'),
  }),
  json: ListMLTransformsRequestSchema,
  response: ListMLTransformsResponseSchema,
})

export const postXAmzTargetAWSGlueListRegistriesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListRegistries'),
  }),
  json: ListRegistriesInputSchema,
  response: ListRegistriesResponseSchema,
})

export const postXAmzTargetAWSGlueListSchemaVersionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListSchemaVersions'),
  }),
  json: ListSchemaVersionsInputSchema,
  response: ListSchemaVersionsResponseSchema,
})

export const postXAmzTargetAWSGlueListSchemasHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListSchemas'),
  }),
  json: ListSchemasInputSchema,
  response: ListSchemasResponseSchema,
})

export const postXAmzTargetAWSGlueListSessionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListSessions'),
  }),
  json: ListSessionsRequestSchema,
  response: ListSessionsResponseSchema,
})

export const postXAmzTargetAWSGlueListStatementsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListStatements'),
  }),
  json: ListStatementsRequestSchema,
  response: ListStatementsResponseSchema,
})

export const postXAmzTargetAWSGlueListTriggersHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListTriggers'),
  }),
  json: ListTriggersRequestSchema,
  response: ListTriggersResponseSchema,
})

export const postXAmzTargetAWSGlueListWorkflowsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ListWorkflows'),
  }),
  json: ListWorkflowsRequestSchema,
  response: ListWorkflowsResponseSchema,
})

export const postXAmzTargetAWSGluePutDataCatalogEncryptionSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.PutDataCatalogEncryptionSettings'),
  }),
  json: PutDataCatalogEncryptionSettingsRequestSchema,
  response: PutDataCatalogEncryptionSettingsResponseSchema,
})

export const postXAmzTargetAWSGluePutResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.PutResourcePolicy'),
  }),
  json: PutResourcePolicyRequestSchema,
  response: PutResourcePolicyResponseSchema,
})

export const postXAmzTargetAWSGluePutSchemaVersionMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.PutSchemaVersionMetadata'),
  }),
  json: PutSchemaVersionMetadataInputSchema,
  response: PutSchemaVersionMetadataResponseSchema,
})

export const postXAmzTargetAWSGluePutWorkflowRunPropertiesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.PutWorkflowRunProperties'),
  }),
  json: PutWorkflowRunPropertiesRequestSchema,
  response: PutWorkflowRunPropertiesResponseSchema,
})

export const postXAmzTargetAWSGlueQuerySchemaVersionMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.QuerySchemaVersionMetadata'),
  }),
  json: QuerySchemaVersionMetadataInputSchema,
  response: QuerySchemaVersionMetadataResponseSchema,
})

export const postXAmzTargetAWSGlueRegisterSchemaVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.RegisterSchemaVersion'),
  }),
  json: RegisterSchemaVersionInputSchema,
  response: RegisterSchemaVersionResponseSchema,
})

export const postXAmzTargetAWSGlueRemoveSchemaVersionMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.RemoveSchemaVersionMetadata'),
  }),
  json: RemoveSchemaVersionMetadataInputSchema,
  response: RemoveSchemaVersionMetadataResponseSchema,
})

export const postXAmzTargetAWSGlueResetJobBookmarkHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ResetJobBookmark'),
  }),
  json: ResetJobBookmarkRequestSchema,
  response: ResetJobBookmarkResponseSchema,
})

export const postXAmzTargetAWSGlueResumeWorkflowRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.ResumeWorkflowRun'),
  }),
  json: ResumeWorkflowRunRequestSchema,
  response: ResumeWorkflowRunResponseSchema,
})

export const postXAmzTargetAWSGlueRunStatementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.RunStatement'),
  }),
  json: RunStatementRequestSchema,
  response: RunStatementResponseSchema,
})

export const postXAmzTargetAWSGlueSearchTablesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.SearchTables'),
  }),
  json: SearchTablesRequestSchema,
  response: SearchTablesResponseSchema,
})

export const postXAmzTargetAWSGlueStartBlueprintRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StartBlueprintRun'),
  }),
  json: StartBlueprintRunRequestSchema,
  response: StartBlueprintRunResponseSchema,
})

export const postXAmzTargetAWSGlueStartCrawlerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StartCrawler'),
  }),
  json: StartCrawlerRequestSchema,
  response: StartCrawlerResponseSchema,
})

export const postXAmzTargetAWSGlueStartCrawlerScheduleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StartCrawlerSchedule'),
  }),
  json: StartCrawlerScheduleRequestSchema,
  response: StartCrawlerScheduleResponseSchema,
})

export const postXAmzTargetAWSGlueStartDataQualityRuleRecommendationRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StartDataQualityRuleRecommendationRun'),
  }),
  json: StartDataQualityRuleRecommendationRunRequestSchema,
  response: StartDataQualityRuleRecommendationRunResponseSchema,
})

export const postXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StartDataQualityRulesetEvaluationRun'),
  }),
  json: StartDataQualityRulesetEvaluationRunRequestSchema,
  response: StartDataQualityRulesetEvaluationRunResponseSchema,
})

export const postXAmzTargetAWSGlueStartExportLabelsTaskRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StartExportLabelsTaskRun'),
  }),
  json: StartExportLabelsTaskRunRequestSchema,
  response: StartExportLabelsTaskRunResponseSchema,
})

export const postXAmzTargetAWSGlueStartImportLabelsTaskRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StartImportLabelsTaskRun'),
  }),
  json: StartImportLabelsTaskRunRequestSchema,
  response: StartImportLabelsTaskRunResponseSchema,
})

export const postXAmzTargetAWSGlueStartJobRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StartJobRun'),
  }),
  json: StartJobRunRequestSchema,
  response: StartJobRunResponseSchema,
})

export const postXAmzTargetAWSGlueStartMLEvaluationTaskRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StartMLEvaluationTaskRun'),
  }),
  json: StartMLEvaluationTaskRunRequestSchema,
  response: StartMLEvaluationTaskRunResponseSchema,
})

export const postXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StartMLLabelingSetGenerationTaskRun'),
  }),
  json: StartMLLabelingSetGenerationTaskRunRequestSchema,
  response: StartMLLabelingSetGenerationTaskRunResponseSchema,
})

export const postXAmzTargetAWSGlueStartTriggerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StartTrigger'),
  }),
  json: StartTriggerRequestSchema,
  response: StartTriggerResponseSchema,
})

export const postXAmzTargetAWSGlueStartWorkflowRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StartWorkflowRun'),
  }),
  json: StartWorkflowRunRequestSchema,
  response: StartWorkflowRunResponseSchema,
})

export const postXAmzTargetAWSGlueStopCrawlerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StopCrawler'),
  }),
  json: StopCrawlerRequestSchema,
  response: StopCrawlerResponseSchema,
})

export const postXAmzTargetAWSGlueStopCrawlerScheduleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StopCrawlerSchedule'),
  }),
  json: StopCrawlerScheduleRequestSchema,
  response: StopCrawlerScheduleResponseSchema,
})

export const postXAmzTargetAWSGlueStopSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StopSession'),
  }),
  json: StopSessionRequestSchema,
  response: StopSessionResponseSchema,
})

export const postXAmzTargetAWSGlueStopTriggerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StopTrigger'),
  }),
  json: StopTriggerRequestSchema,
  response: StopTriggerResponseSchema,
})

export const postXAmzTargetAWSGlueStopWorkflowRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.StopWorkflowRun'),
  }),
  json: StopWorkflowRunRequestSchema,
  response: StopWorkflowRunResponseSchema,
})

export const postXAmzTargetAWSGlueTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSGlueUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateBlueprintHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateBlueprint'),
  }),
  json: UpdateBlueprintRequestSchema,
  response: UpdateBlueprintResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateClassifierHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateClassifier'),
  }),
  json: UpdateClassifierRequestSchema,
  response: UpdateClassifierResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateColumnStatisticsForPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateColumnStatisticsForPartition'),
  }),
  json: UpdateColumnStatisticsForPartitionRequestSchema,
  response: UpdateColumnStatisticsForPartitionResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateColumnStatisticsForTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateColumnStatisticsForTable'),
  }),
  json: UpdateColumnStatisticsForTableRequestSchema,
  response: UpdateColumnStatisticsForTableResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateConnection'),
  }),
  json: UpdateConnectionRequestSchema,
  response: UpdateConnectionResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateCrawlerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateCrawler'),
  }),
  json: UpdateCrawlerRequestSchema,
  response: UpdateCrawlerResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateCrawlerScheduleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateCrawlerSchedule'),
  }),
  json: UpdateCrawlerScheduleRequestSchema,
  response: UpdateCrawlerScheduleResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateDataQualityRulesetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateDataQualityRuleset'),
  }),
  json: UpdateDataQualityRulesetRequestSchema,
  response: UpdateDataQualityRulesetResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateDatabaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateDatabase'),
  }),
  json: UpdateDatabaseRequestSchema,
  response: UpdateDatabaseResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateDevEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateDevEndpoint'),
  }),
  json: UpdateDevEndpointRequestSchema,
  response: UpdateDevEndpointResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateJob'),
  }),
  json: UpdateJobRequestSchema,
  response: UpdateJobResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateJobFromSourceControlHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateJobFromSourceControl'),
  }),
  json: UpdateJobFromSourceControlRequestSchema,
  response: UpdateJobFromSourceControlResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateMLTransformHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateMLTransform'),
  }),
  json: UpdateMLTransformRequestSchema,
  response: UpdateMLTransformResponseSchema,
})

export const postXAmzTargetAWSGlueUpdatePartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdatePartition'),
  }),
  json: UpdatePartitionRequestSchema,
  response: UpdatePartitionResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateRegistryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateRegistry'),
  }),
  json: UpdateRegistryInputSchema,
  response: UpdateRegistryResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateSchemaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateSchema'),
  }),
  json: UpdateSchemaInputSchema,
  response: UpdateSchemaResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateSourceControlFromJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateSourceControlFromJob'),
  }),
  json: UpdateSourceControlFromJobRequestSchema,
  response: UpdateSourceControlFromJobResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateTable'),
  }),
  json: UpdateTableRequestSchema,
  response: UpdateTableResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateTriggerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateTrigger'),
  }),
  json: UpdateTriggerRequestSchema,
  response: UpdateTriggerResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateUserDefinedFunctionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateUserDefinedFunction'),
  }),
  json: UpdateUserDefinedFunctionRequestSchema,
  response: UpdateUserDefinedFunctionResponseSchema,
})

export const postXAmzTargetAWSGlueUpdateWorkflowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSGlue.UpdateWorkflow'),
  }),
  json: UpdateWorkflowRequestSchema,
  response: UpdateWorkflowResponseSchema,
})

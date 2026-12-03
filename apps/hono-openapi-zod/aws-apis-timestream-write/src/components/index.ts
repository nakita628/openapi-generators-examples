import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const BatchLoadTaskIdSchema = z
  .string()
  .regex(/[A-Z0-9]+/)
  .min(3)
  .max(32)
  .meta({ ref: 'BatchLoadTaskId' })

export type BatchLoadTaskId = z.infer<typeof BatchLoadTaskIdSchema>

export const CreateBatchLoadTaskResponseSchema = z
  .object({
    TaskId: z.intersection(
      BatchLoadTaskIdSchema,
      z.any().meta({ description: 'The ID of the batch load task.' }),
    ),
  })
  .meta({ ref: 'CreateBatchLoadTaskResponse' })

export type CreateBatchLoadTaskResponse = z.infer<typeof CreateBatchLoadTaskResponseSchema>

export const ClientRequestTokenSchema = z
  .string()
  .min(1)
  .max(64)
  .meta({ ref: 'ClientRequestToken' })

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const StringValue256Schema = z.string().min(1).max(256).meta({ ref: 'StringValue256' })

export type StringValue256 = z.infer<typeof StringValue256Schema>

export const TimeUnitSchema = z
  .enum(['MILLISECONDS', 'SECONDS', 'MICROSECONDS', 'NANOSECONDS'])
  .meta({ ref: 'TimeUnit' })

export type TimeUnit = z.infer<typeof TimeUnitSchema>

export const SchemaNameSchema = z.string().min(1).meta({ ref: 'SchemaName' })

export type SchemaName = z.infer<typeof SchemaNameSchema>

export const DimensionMappingSchema = z
  .object({
    SourceColumn: z
      .intersection(SchemaNameSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    DestinationColumn: z
      .intersection(SchemaNameSchema, z.any().meta({ description: ' ' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DimensionMapping' })

export type DimensionMapping = z.infer<typeof DimensionMappingSchema>

export const DimensionMappingsSchema = z
  .array(DimensionMappingSchema)
  .min(1)
  .meta({ ref: 'DimensionMappings' })

export type DimensionMappings = z.infer<typeof DimensionMappingsSchema>

export const ScalarMeasureValueTypeSchema = z
  .enum(['DOUBLE', 'BIGINT', 'BOOLEAN', 'VARCHAR', 'TIMESTAMP'])
  .meta({ ref: 'ScalarMeasureValueType' })

export type ScalarMeasureValueType = z.infer<typeof ScalarMeasureValueTypeSchema>

export const MultiMeasureAttributeMappingSchema = z
  .object({
    SourceColumn: z.intersection(SchemaNameSchema, z.any().meta({ description: '<p/>' })),
    TargetMultiMeasureAttributeName: z
      .intersection(SchemaNameSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    MeasureValueType: z
      .intersection(ScalarMeasureValueTypeSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'MultiMeasureAttributeMapping' })

export type MultiMeasureAttributeMapping = z.infer<typeof MultiMeasureAttributeMappingSchema>

export const MultiMeasureAttributeMappingListSchema = z
  .array(MultiMeasureAttributeMappingSchema)
  .min(1)
  .meta({ ref: 'MultiMeasureAttributeMappingList' })

export type MultiMeasureAttributeMappingList = z.infer<
  typeof MultiMeasureAttributeMappingListSchema
>

export const MultiMeasureMappingsSchema = z
  .object({
    TargetMultiMeasureName: z
      .intersection(SchemaNameSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    MultiMeasureAttributeMappings: z.intersection(
      MultiMeasureAttributeMappingListSchema,
      z.any().meta({ description: '<p/>' }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'MultiMeasureMappings' })

export type MultiMeasureMappings = z.infer<typeof MultiMeasureMappingsSchema>

export const MeasureValueTypeSchema = z
  .enum(['DOUBLE', 'BIGINT', 'VARCHAR', 'BOOLEAN', 'TIMESTAMP', 'MULTI'])
  .meta({ ref: 'MeasureValueType' })

export type MeasureValueType = z.infer<typeof MeasureValueTypeSchema>

export const MixedMeasureMappingSchema = z
  .object({
    MeasureName: z
      .intersection(SchemaNameSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    SourceColumn: z
      .intersection(SchemaNameSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    TargetMeasureName: z
      .intersection(SchemaNameSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    MeasureValueType: z.intersection(MeasureValueTypeSchema, z.any().meta({ description: '<p/>' })),
    MultiMeasureAttributeMappings: z
      .intersection(MultiMeasureAttributeMappingListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'MixedMeasureMapping' })

export type MixedMeasureMapping = z.infer<typeof MixedMeasureMappingSchema>

export const MixedMeasureMappingListSchema = z
  .array(MixedMeasureMappingSchema)
  .min(1)
  .meta({ ref: 'MixedMeasureMappingList' })

export type MixedMeasureMappingList = z.infer<typeof MixedMeasureMappingListSchema>

export const DataModelSchema = z
  .object({
    TimeColumn: z
      .intersection(
        StringValue256Schema,
        z.any().meta({ description: 'Source column to be mapped to time.' }),
      )
      .exactOptional(),
    TimeUnit: z
      .intersection(
        TimeUnitSchema,
        z
          .any()
          .meta({
            description:
              ' The granularity of the timestamp unit. It indicates if the time value is in seconds, milliseconds, nanoseconds, or other supported values. Default is <code>MILLISECONDS</code>. ',
          }),
      )
      .exactOptional(),
    DimensionMappings: z.intersection(
      DimensionMappingsSchema,
      z.any().meta({ description: 'Source to target mappings for dimensions.' }),
    ),
    MultiMeasureMappings: z
      .intersection(
        MultiMeasureMappingsSchema,
        z.any().meta({ description: 'Source to target mappings for multi-measure records.' }),
      )
      .exactOptional(),
    MixedMeasureMappings: z
      .intersection(
        MixedMeasureMappingListSchema,
        z.any().meta({ description: 'Source to target mappings for measures.' }),
      )
      .exactOptional(),
    MeasureNameColumn: z
      .intersection(StringValue256Schema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: 'Data model for a batch load task.' })
  .meta({ ref: 'DataModel' })

export type DataModel = z.infer<typeof DataModelSchema>

export const S3BucketNameSchema = z
  .string()
  .regex(/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]/)
  .min(3)
  .max(63)
  .meta({ ref: 'S3BucketName' })

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = z
  .string()
  .regex(/[a-zA-Z0-9|!\-_*'\(\)]([a-zA-Z0-9]|[!\-_*'\(\)\/.])+/)
  .min(1)
  .max(1024)
  .meta({ ref: 'S3ObjectKey' })

export type S3ObjectKey = z.infer<typeof S3ObjectKeySchema>

export const DataModelS3ConfigurationSchema = z
  .object({
    BucketName: z
      .intersection(S3BucketNameSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    ObjectKey: z
      .intersection(S3ObjectKeySchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DataModelS3Configuration' })

export type DataModelS3Configuration = z.infer<typeof DataModelS3ConfigurationSchema>

export const DataModelConfigurationSchema = z
  .object({
    DataModel: z
      .intersection(DataModelSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    DataModelS3Configuration: z
      .intersection(DataModelS3ConfigurationSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DataModelConfiguration' })

export type DataModelConfiguration = z.infer<typeof DataModelConfigurationSchema>

export const DataSourceS3ConfigurationSchema = z
  .object({
    BucketName: z.intersection(
      S3BucketNameSchema,
      z.any().meta({ description: 'The bucket name of the customer S3 bucket.' }),
    ),
    ObjectKeyPrefix: z
      .intersection(S3ObjectKeySchema, z.any().meta({ description: ' ' }))
      .exactOptional(),
  })
  .meta({ description: ' ' })
  .meta({ ref: 'DataSourceS3Configuration' })

export type DataSourceS3Configuration = z.infer<typeof DataSourceS3ConfigurationSchema>

export const StringValue1Schema = z.string().length(1).meta({ ref: 'StringValue1' })

export type StringValue1 = z.infer<typeof StringValue1Schema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const CsvConfigurationSchema = z
  .object({
    ColumnSeparator: z
      .intersection(
        StringValue1Schema,
        z
          .any()
          .meta({
            description:
              "Column separator can be one of comma (','), pipe ('|), semicolon (';'), tab('/t'), or blank space (' '). ",
          }),
      )
      .exactOptional(),
    EscapeChar: z
      .intersection(
        StringValue1Schema,
        z.any().meta({ description: 'Escape character can be one of ' }),
      )
      .exactOptional(),
    QuoteChar: z
      .intersection(
        StringValue1Schema,
        z.any().meta({ description: 'Can be single quote (\') or double quote (").' }),
      )
      .exactOptional(),
    NullValue: z
      .intersection(
        StringValue256Schema,
        z.any().meta({ description: "Can be blank space (' ')." }),
      )
      .exactOptional(),
    TrimWhiteSpace: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies to trim leading and trailing white space.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A delimited data format where the column separator can be a comma and the record separator is a newline character.',
  })
  .meta({ ref: 'CsvConfiguration' })

export type CsvConfiguration = z.infer<typeof CsvConfigurationSchema>

export const BatchLoadDataFormatSchema = z.literal('CSV').meta({ ref: 'BatchLoadDataFormat' })

export type BatchLoadDataFormat = z.infer<typeof BatchLoadDataFormatSchema>

export const DataSourceConfigurationSchema = z
  .object({
    DataSourceS3Configuration: z.intersection(
      DataSourceS3ConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Configuration of an S3 location for a file which contains data to load.',
        }),
    ),
    CsvConfiguration: CsvConfigurationSchema.exactOptional(),
    DataFormat: z.intersection(
      BatchLoadDataFormatSchema,
      z.any().meta({ description: 'This is currently CSV.' }),
    ),
  })
  .meta({ description: 'Defines configuration details about the data source.' })
  .meta({ ref: 'DataSourceConfiguration' })

export type DataSourceConfiguration = z.infer<typeof DataSourceConfigurationSchema>

export const S3ObjectKeyPrefixSchema = z
  .string()
  .regex(/[a-zA-Z0-9|!\-_*'\(\)]([a-zA-Z0-9]|[!\-_*'\(\)\/.])+/)
  .min(1)
  .max(928)
  .meta({ ref: 'S3ObjectKeyPrefix' })

export type S3ObjectKeyPrefix = z.infer<typeof S3ObjectKeyPrefixSchema>

export const S3EncryptionOptionSchema = z
  .enum(['SSE_S3', 'SSE_KMS'])
  .meta({ ref: 'S3EncryptionOption' })

export type S3EncryptionOption = z.infer<typeof S3EncryptionOptionSchema>

export const StringValue2048Schema = z.string().min(1).max(2048).meta({ ref: 'StringValue2048' })

export type StringValue2048 = z.infer<typeof StringValue2048Schema>

export const ReportS3ConfigurationSchema = z
  .object({
    BucketName: z.intersection(S3BucketNameSchema, z.any().meta({ description: '<p/>' })),
    ObjectKeyPrefix: z
      .intersection(S3ObjectKeyPrefixSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    EncryptionOption: z
      .intersection(S3EncryptionOptionSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    KmsKeyId: z
      .intersection(StringValue2048Schema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ReportS3Configuration' })

export type ReportS3Configuration = z.infer<typeof ReportS3ConfigurationSchema>

export const ReportConfigurationSchema = z
  .object({
    ReportS3Configuration: z
      .intersection(
        ReportS3ConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration of an S3 location to write error reports and events for a batch load.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Report configuration for a batch load task. This contains details about where error reports are stored.',
  })
  .meta({ ref: 'ReportConfiguration' })

export type ReportConfiguration = z.infer<typeof ReportConfigurationSchema>

export const ResourceCreateAPINameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .meta({ ref: 'ResourceCreateAPIName' })

export type ResourceCreateAPIName = z.infer<typeof ResourceCreateAPINameSchema>

export const RecordVersionSchema = z.int().meta({ ref: 'RecordVersion' })

export type RecordVersion = z.infer<typeof RecordVersionSchema>

export const CreateBatchLoadTaskRequestSchema = z
  .object({
    ClientToken: z
      .intersection(ClientRequestTokenSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    DataModelConfiguration: DataModelConfigurationSchema.exactOptional(),
    DataSourceConfiguration: z.intersection(
      DataSourceConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Defines configuration details about the data source for a batch load task.',
        }),
    ),
    ReportConfiguration: ReportConfigurationSchema,
    TargetDatabaseName: z.intersection(
      ResourceCreateAPINameSchema,
      z.any().meta({ description: 'Target Timestream database for a batch load task.' }),
    ),
    TargetTableName: z.intersection(
      ResourceCreateAPINameSchema,
      z.any().meta({ description: 'Target Timestream table for a batch load task.' }),
    ),
    RecordVersion: z
      .intersection(RecordVersionSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateBatchLoadTaskRequest' })

export type CreateBatchLoadTaskRequest = z.infer<typeof CreateBatchLoadTaskRequestSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const InvalidEndpointExceptionSchema = z.any().meta({ ref: 'InvalidEndpointException' })

export type InvalidEndpointException = z.infer<typeof InvalidEndpointExceptionSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const ResourceNameSchema = z.string().meta({ ref: 'ResourceName' })

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const LongSchema = z.int().meta({ ref: 'Long' })

export type Long = z.infer<typeof LongSchema>

export const DateSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Date' })

export type Date = z.infer<typeof DateSchema>

export const DatabaseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name that uniquely identifies this database.',
          }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the Timestream database.' }),
      )
      .exactOptional(),
    TableCount: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({ description: 'The total number of tables found within a Timestream database. ' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringValue2048Schema,
        z
          .any()
          .meta({
            description:
              'The identifier of the KMS key used to encrypt the data stored in the database.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time when the database was created, calculated from the Unix epoch time.',
          }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: ' The last time that this database was updated. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A top-level container for a table. Databases and tables are the fundamental management concepts in Amazon Timestream. All tables in a database are encrypted with the same KMS key.',
  })
  .meta({ ref: 'Database' })

export type Database = z.infer<typeof DatabaseSchema>

export const CreateDatabaseResponseSchema = z
  .object({
    Database: z
      .intersection(
        DatabaseSchema,
        z.any().meta({ description: 'The newly created Timestream database.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDatabaseResponse' })

export type CreateDatabaseResponse = z.infer<typeof CreateDatabaseResponseSchema>

export const TagKeySchema = z.string().min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: ' The key of the tag. Tag keys are case sensitive. ' }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description: ' The value of the tag. Tag values are case-sensitive and can be null. ',
        }),
    ),
  })
  .meta({
    description:
      ' A tag is a label that you assign to a Timestream database and/or table. Each tag consists of a key and an optional value, both of which you define. With tags, you can categorize databases and/or tables, for example, by purpose, owner, or environment. ',
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const CreateDatabaseRequestSchema = z
  .object({
    DatabaseName: z.intersection(
      ResourceCreateAPINameSchema,
      z.any().meta({ description: 'The name of the Timestream database.' }),
    ),
    KmsKeyId: z
      .intersection(
        StringValue2048Schema,
        z
          .any()
          .meta({
            description:
              'The KMS key for the database. If the KMS key is not specified, the database will be encrypted with a Timestream managed KMS key located in your account. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk">Amazon Web Services managed keys</a>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: ' A list of key-value pairs to label the table. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDatabaseRequest' })

export type CreateDatabaseRequest = z.infer<typeof CreateDatabaseRequestSchema>

export const TableStatusSchema = z
  .enum(['ACTIVE', 'DELETING', 'RESTORING'])
  .meta({ ref: 'TableStatus' })

export type TableStatus = z.infer<typeof TableStatusSchema>

export const MemoryStoreRetentionPeriodInHoursSchema = z
  .int()
  .min(1)
  .max(8766)
  .meta({ ref: 'MemoryStoreRetentionPeriodInHours' })

export type MemoryStoreRetentionPeriodInHours = z.infer<
  typeof MemoryStoreRetentionPeriodInHoursSchema
>

export const MagneticStoreRetentionPeriodInDaysSchema = z
  .int()
  .min(1)
  .max(73000)
  .meta({ ref: 'MagneticStoreRetentionPeriodInDays' })

export type MagneticStoreRetentionPeriodInDays = z.infer<
  typeof MagneticStoreRetentionPeriodInDaysSchema
>

export const RetentionPropertiesSchema = z
  .object({
    MemoryStoreRetentionPeriodInHours: z.intersection(
      MemoryStoreRetentionPeriodInHoursSchema,
      z
        .any()
        .meta({ description: 'The duration for which data must be stored in the memory store. ' }),
    ),
    MagneticStoreRetentionPeriodInDays: z.intersection(
      MagneticStoreRetentionPeriodInDaysSchema,
      z
        .any()
        .meta({
          description: 'The duration for which data must be stored in the magnetic store. ',
        }),
    ),
  })
  .meta({
    description:
      'Retention properties contain the duration for which your time-series data must be stored in the magnetic store and the memory store. ',
  })
  .meta({ ref: 'RetentionProperties' })

export type RetentionProperties = z.infer<typeof RetentionPropertiesSchema>

export const S3ConfigurationSchema = z
  .object({
    BucketName: z
      .intersection(
        S3BucketNameSchema,
        z.any().meta({ description: 'The bucket name of the customer S3 bucket.' }),
      )
      .exactOptional(),
    ObjectKeyPrefix: z
      .intersection(
        S3ObjectKeyPrefixSchema,
        z.any().meta({ description: 'The object key preview for the customer S3 location.' }),
      )
      .exactOptional(),
    EncryptionOption: z
      .intersection(
        S3EncryptionOptionSchema,
        z
          .any()
          .meta({
            description:
              'The encryption option for the customer S3 location. Options are S3 server-side encryption with an S3 managed key or Amazon Web Services managed key.',
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringValue2048Schema,
        z
          .any()
          .meta({
            description:
              'The KMS key ID for the customer S3 location when encrypting with an Amazon Web Services managed key.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration that specifies an S3 location.' })
  .meta({ ref: 'S3Configuration' })

export type S3Configuration = z.infer<typeof S3ConfigurationSchema>

export const MagneticStoreRejectedDataLocationSchema = z
  .object({
    S3Configuration: z
      .intersection(
        S3ConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration of an S3 location to write error reports for records rejected, asynchronously, during magnetic store writes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The location to write error reports for records rejected, asynchronously, during magnetic store writes.',
  })
  .meta({ ref: 'MagneticStoreRejectedDataLocation' })

export type MagneticStoreRejectedDataLocation = z.infer<
  typeof MagneticStoreRejectedDataLocationSchema
>

export const MagneticStoreWritePropertiesSchema = z
  .object({
    EnableMagneticStoreWrites: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'A flag to enable magnetic store writes.' }),
    ),
    MagneticStoreRejectedDataLocation: z
      .intersection(
        MagneticStoreRejectedDataLocationSchema,
        z
          .any()
          .meta({
            description:
              'The location to write error reports for records rejected asynchronously during magnetic store writes.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The set of properties on a table for configuring magnetic store writes.' })
  .meta({ ref: 'MagneticStoreWriteProperties' })

export type MagneticStoreWriteProperties = z.infer<typeof MagneticStoreWritePropertiesSchema>

export const TableSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name that uniquely identifies this table.' }),
      )
      .exactOptional(),
    TableName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the Timestream table.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({ description: 'The name of the Timestream database that contains this table.' }),
      )
      .exactOptional(),
    TableStatus: z
      .intersection(
        TableStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of the table:</p> <ul> <li> <p> <code>DELETING</code> - The table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The table is ready for use.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    RetentionProperties: z
      .intersection(
        RetentionPropertiesSchema,
        z
          .any()
          .meta({ description: 'The retention duration for the memory store and magnetic store.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time when the Timestream table was created. ' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time when the Timestream table was last updated.' }),
      )
      .exactOptional(),
    MagneticStoreWriteProperties: z
      .intersection(
        MagneticStoreWritePropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Contains properties to set on the table when enabling magnetic store writes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a database table in Timestream. Tables contain one or more related time series. You can modify the retention duration of the memory store and the magnetic store for a table. ',
  })
  .meta({ ref: 'Table' })

export type Table = z.infer<typeof TableSchema>

export const CreateTableResponseSchema = z
  .object({
    Table: z
      .intersection(
        TableSchema,
        z.any().meta({ description: 'The newly created Timestream table.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateTableResponse' })

export type CreateTableResponse = z.infer<typeof CreateTableResponseSchema>

export const CreateTableRequestSchema = z
  .object({
    DatabaseName: z.intersection(
      ResourceCreateAPINameSchema,
      z.any().meta({ description: 'The name of the Timestream database.' }),
    ),
    TableName: z.intersection(
      ResourceCreateAPINameSchema,
      z.any().meta({ description: 'The name of the Timestream table.' }),
    ),
    RetentionProperties: z
      .intersection(
        RetentionPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The duration for which your time-series data must be stored in the memory store and the magnetic store.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: ' A list of key-value pairs to label the table. ' }),
      )
      .exactOptional(),
    MagneticStoreWriteProperties: z
      .intersection(
        MagneticStoreWritePropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Contains properties to set on the table when enabling magnetic store writes.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateTableRequest' })

export type CreateTableRequest = z.infer<typeof CreateTableRequestSchema>

export const DeleteDatabaseRequestSchema = z
  .object({
    DatabaseName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the Timestream database to be deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteDatabaseRequest' })

export type DeleteDatabaseRequest = z.infer<typeof DeleteDatabaseRequestSchema>

export const DeleteTableRequestSchema = z
  .object({
    DatabaseName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the database where the Timestream database is to be deleted.',
        }),
    ),
    TableName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the Timestream table to be deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteTableRequest' })

export type DeleteTableRequest = z.infer<typeof DeleteTableRequestSchema>

export const BatchLoadProgressReportSchema = z
  .object({
    RecordsProcessed: z
      .intersection(LongSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    RecordsIngested: z
      .intersection(LongSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    ParseFailures: z
      .intersection(LongSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    RecordIngestionFailures: z
      .intersection(LongSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    FileFailures: z.intersection(LongSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
    BytesMetered: z.intersection(LongSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  })
  .meta({ description: 'Details about the progress of a batch load task.' })
  .meta({ ref: 'BatchLoadProgressReport' })

export type BatchLoadProgressReport = z.infer<typeof BatchLoadProgressReportSchema>

export const BatchLoadStatusSchema = z
  .enum(['CREATED', 'IN_PROGRESS', 'FAILED', 'SUCCEEDED', 'PROGRESS_STOPPED', 'PENDING_RESUME'])
  .meta({ ref: 'BatchLoadStatus' })

export type BatchLoadStatus = z.infer<typeof BatchLoadStatusSchema>

export const BatchLoadTaskDescriptionSchema = z
  .object({
    TaskId: z
      .intersection(
        BatchLoadTaskIdSchema,
        z.any().meta({ description: 'The ID of the batch load task.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringValue2048Schema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    DataSourceConfiguration: z
      .intersection(
        DataSourceConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Configuration details about the data source for a batch load task.',
          }),
      )
      .exactOptional(),
    ProgressReport: z
      .intersection(BatchLoadProgressReportSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    ReportConfiguration: z
      .intersection(
        ReportConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Report configuration for a batch load task. This contains details about where error reports are stored.',
          }),
      )
      .exactOptional(),
    DataModelConfiguration: z
      .intersection(
        DataModelConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Data model configuration for a batch load task. This contains details about where a data model for a batch load task is stored.',
          }),
      )
      .exactOptional(),
    TargetDatabaseName: z
      .intersection(ResourceNameSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    TargetTableName: z
      .intersection(ResourceNameSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    TaskStatus: z
      .intersection(
        BatchLoadStatusSchema,
        z.any().meta({ description: 'Status of the batch load task.' }),
      )
      .exactOptional(),
    RecordVersion: z
      .intersection(RecordVersionSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time when the Timestream batch load task was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The time when the Timestream batch load task was last updated.' }),
      )
      .exactOptional(),
    ResumableUntil: z.intersection(DateSchema, z.any().meta({ description: ' ' })).exactOptional(),
  })
  .meta({ description: 'Details about a batch load task.' })
  .meta({ ref: 'BatchLoadTaskDescription' })

export type BatchLoadTaskDescription = z.infer<typeof BatchLoadTaskDescriptionSchema>

export const DescribeBatchLoadTaskResponseSchema = z
  .object({
    BatchLoadTaskDescription: z.intersection(
      BatchLoadTaskDescriptionSchema,
      z.any().meta({ description: 'Description of the batch load task.' }),
    ),
  })
  .meta({ ref: 'DescribeBatchLoadTaskResponse' })

export type DescribeBatchLoadTaskResponse = z.infer<typeof DescribeBatchLoadTaskResponseSchema>

export const DescribeBatchLoadTaskRequestSchema = z
  .object({
    TaskId: z.intersection(
      BatchLoadTaskIdSchema,
      z.any().meta({ description: 'The ID of the batch load task.' }),
    ),
  })
  .meta({ ref: 'DescribeBatchLoadTaskRequest' })

export type DescribeBatchLoadTaskRequest = z.infer<typeof DescribeBatchLoadTaskRequestSchema>

export const DescribeDatabaseResponseSchema = z
  .object({
    Database: z
      .intersection(
        DatabaseSchema,
        z.any().meta({ description: 'The name of the Timestream table.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDatabaseResponse' })

export type DescribeDatabaseResponse = z.infer<typeof DescribeDatabaseResponseSchema>

export const DescribeDatabaseRequestSchema = z
  .object({
    DatabaseName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the Timestream database.' }),
    ),
  })
  .meta({ ref: 'DescribeDatabaseRequest' })

export type DescribeDatabaseRequest = z.infer<typeof DescribeDatabaseRequestSchema>

export const EndpointSchema = z
  .object({
    Address: z.intersection(StringSchema, z.any().meta({ description: 'An endpoint address.' })),
    CachePeriodInMinutes: z.intersection(
      LongSchema,
      z.any().meta({ description: 'The TTL for the endpoint, in minutes.' }),
    ),
  })
  .meta({
    description:
      'Represents an available endpoint against which to make API calls against, as well as the TTL for that endpoint.',
  })
  .meta({ ref: 'Endpoint' })

export type Endpoint = z.infer<typeof EndpointSchema>

export const EndpointsSchema = z.array(EndpointSchema).meta({ ref: 'Endpoints' })

export type Endpoints = z.infer<typeof EndpointsSchema>

export const DescribeEndpointsResponseSchema = z
  .object({
    Endpoints: z.intersection(
      EndpointsSchema,
      z
        .any()
        .meta({
          description:
            'An <code>Endpoints</code> object is returned when a <code>DescribeEndpoints</code> request is made.',
        }),
    ),
  })
  .meta({ ref: 'DescribeEndpointsResponse' })

export type DescribeEndpointsResponse = z.infer<typeof DescribeEndpointsResponseSchema>

export const DescribeEndpointsRequestSchema = z.object({}).meta({ ref: 'DescribeEndpointsRequest' })

export type DescribeEndpointsRequest = z.infer<typeof DescribeEndpointsRequestSchema>

export const DescribeTableResponseSchema = z
  .object({
    Table: z
      .intersection(TableSchema, z.any().meta({ description: 'The Timestream table.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeTableResponse' })

export type DescribeTableResponse = z.infer<typeof DescribeTableResponseSchema>

export const DescribeTableRequestSchema = z
  .object({
    DatabaseName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the Timestream database.' }),
    ),
    TableName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the Timestream table.' }),
    ),
  })
  .meta({ ref: 'DescribeTableRequest' })

export type DescribeTableRequest = z.infer<typeof DescribeTableRequestSchema>

export const BatchLoadTaskSchema = z
  .object({
    TaskId: z
      .intersection(
        BatchLoadTaskIdSchema,
        z.any().meta({ description: 'The ID of the batch load task.' }),
      )
      .exactOptional(),
    TaskStatus: z
      .intersection(
        BatchLoadStatusSchema,
        z.any().meta({ description: 'Status of the batch load task.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description: 'Database name for the database into which a batch load task loads data.',
          }),
      )
      .exactOptional(),
    TableName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description: 'Table name for the table into which a batch load task loads data.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time when the Timestream batch load task was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The time when the Timestream batch load task was last updated.' }),
      )
      .exactOptional(),
    ResumableUntil: z.intersection(DateSchema, z.any().meta({ description: ' ' })).exactOptional(),
  })
  .meta({ description: 'Details about a batch load task.' })
  .meta({ ref: 'BatchLoadTask' })

export type BatchLoadTask = z.infer<typeof BatchLoadTaskSchema>

export const BatchLoadTaskListSchema = z
  .array(BatchLoadTaskSchema)
  .meta({ ref: 'BatchLoadTaskList' })

export type BatchLoadTaskList = z.infer<typeof BatchLoadTaskListSchema>

export const ListBatchLoadTasksResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A token to specify where to start paginating. Provide the next ListBatchLoadTasksRequest.',
          }),
      )
      .exactOptional(),
    BatchLoadTasks: z
      .intersection(
        BatchLoadTaskListSchema,
        z.any().meta({ description: 'A list of batch load task details.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListBatchLoadTasksResponse' })

export type ListBatchLoadTasksResponse = z.infer<typeof ListBatchLoadTasksResponseSchema>

export const PageLimitSchema = z.int().min(1).max(100).meta({ ref: 'PageLimit' })

export type PageLimit = z.infer<typeof PageLimitSchema>

export const ListBatchLoadTasksRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        PageLimitSchema,
        z
          .any()
          .meta({
            description:
              'The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
          }),
      )
      .exactOptional(),
    TaskStatus: z
      .intersection(
        BatchLoadStatusSchema,
        z.any().meta({ description: 'Status of the batch load task.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListBatchLoadTasksRequest' })

export type ListBatchLoadTasksRequest = z.infer<typeof ListBatchLoadTasksRequestSchema>

export const DatabaseListSchema = z.array(DatabaseSchema).meta({ ref: 'DatabaseList' })

export type DatabaseList = z.infer<typeof DatabaseListSchema>

export const ListDatabasesResponseSchema = z
  .object({
    Databases: z
      .intersection(DatabaseListSchema, z.any().meta({ description: 'A list of database names.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token. This parameter is returned when the response is truncated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDatabasesResponse' })

export type ListDatabasesResponse = z.infer<typeof ListDatabasesResponseSchema>

export const PaginationLimitSchema = z.int().min(1).max(20).meta({ ref: 'PaginationLimit' })

export type PaginationLimit = z.infer<typeof PaginationLimitSchema>

export const ListDatabasesRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        PaginationLimitSchema,
        z
          .any()
          .meta({
            description:
              'The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDatabasesRequest' })

export type ListDatabasesRequest = z.infer<typeof ListDatabasesRequestSchema>

export const TableListSchema = z.array(TableSchema).meta({ ref: 'TableList' })

export type TableList = z.infer<typeof TableListSchema>

export const ListTablesResponseSchema = z
  .object({
    Tables: z
      .intersection(TableListSchema, z.any().meta({ description: 'A list of tables.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTablesResponse' })

export type ListTablesResponse = z.infer<typeof ListTablesResponseSchema>

export const ListTablesRequestSchema = z
  .object({
    DatabaseName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the Timestream database.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        PaginationLimitSchema,
        z
          .any()
          .meta({
            description:
              'The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTablesRequest' })

export type ListTablesRequest = z.infer<typeof ListTablesRequestSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({ description: ' The tags currently associated with the Timestream resource. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = z
  .string()
  .min(1)
  .max(1011)
  .meta({ ref: 'AmazonResourceName' })

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            ' The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN). ',
        }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ResumeBatchLoadTaskResponseSchema = z
  .object({})
  .meta({ ref: 'ResumeBatchLoadTaskResponse' })

export type ResumeBatchLoadTaskResponse = z.infer<typeof ResumeBatchLoadTaskResponseSchema>

export const ResumeBatchLoadTaskRequestSchema = z
  .object({
    TaskId: z.intersection(
      BatchLoadTaskIdSchema,
      z.any().meta({ description: 'The ID of the batch load task to resume.' }),
    ),
  })
  .meta({ ref: 'ResumeBatchLoadTaskRequest' })

export type ResumeBatchLoadTaskRequest = z.infer<typeof ResumeBatchLoadTaskRequestSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            ' Identifies the Timestream resource to which tags should be added. This value is an Amazon Resource Name (ARN). ',
        }),
    ),
    Tags: z.intersection(
      TagListSchema,
      z.any().meta({ description: ' The tags to be assigned to the Timestream resource. ' }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            ' The Timestream resource that the tags will be removed from. This value is an Amazon Resource Name (ARN). ',
        }),
    ),
    TagKeys: z.intersection(
      TagKeyListSchema,
      z
        .any()
        .meta({
          description:
            ' A list of tags keys. Existing tags of the resource whose keys are members of this list will be removed from the Timestream resource. ',
        }),
    ),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDatabaseResponseSchema = z
  .object({ Database: DatabaseSchema.exactOptional() })
  .meta({ ref: 'UpdateDatabaseResponse' })

export type UpdateDatabaseResponse = z.infer<typeof UpdateDatabaseResponseSchema>

export const UpdateDatabaseRequestSchema = z
  .object({
    DatabaseName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: ' The name of the database. ' }),
    ),
    KmsKeyId: z.intersection(
      StringValue2048Schema,
      z
        .any()
        .meta({
          description:
            '<p> The identifier of the new KMS key (<code>KmsKeyId</code>) to be used to encrypt the data stored in the database. If the <code>KmsKeyId</code> currently registered with the database is the same as the <code>KmsKeyId</code> in the request, there will not be any update. </p> <p>You can specify the <code>KmsKeyId</code> using any of the following:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-1:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-1:111122223333:alias/ExampleAlias</code> </p> </li> </ul>',
        }),
    ),
  })
  .meta({ ref: 'UpdateDatabaseRequest' })

export type UpdateDatabaseRequest = z.infer<typeof UpdateDatabaseRequestSchema>

export const UpdateTableResponseSchema = z
  .object({
    Table: z
      .intersection(TableSchema, z.any().meta({ description: 'The updated Timestream table.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateTableResponse' })

export type UpdateTableResponse = z.infer<typeof UpdateTableResponseSchema>

export const UpdateTableRequestSchema = z
  .object({
    DatabaseName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the Timestream database.' }),
    ),
    TableName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the Timestream table.' }),
    ),
    RetentionProperties: z
      .intersection(
        RetentionPropertiesSchema,
        z
          .any()
          .meta({
            description: 'The retention duration of the memory store and the magnetic store.',
          }),
      )
      .exactOptional(),
    MagneticStoreWriteProperties: z
      .intersection(
        MagneticStoreWritePropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Contains properties to set on the table when enabling magnetic store writes.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateTableRequest' })

export type UpdateTableRequest = z.infer<typeof UpdateTableRequestSchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const RecordsIngestedSchema = z
  .object({
    Total: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Total count of successfully ingested records.' }),
      )
      .exactOptional(),
    MemoryStore: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Count of records ingested into the memory store.' }),
      )
      .exactOptional(),
    MagneticStore: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Count of records ingested into the magnetic store.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information on the records ingested by this request.' })
  .meta({ ref: 'RecordsIngested' })

export type RecordsIngested = z.infer<typeof RecordsIngestedSchema>

export const WriteRecordsResponseSchema = z
  .object({
    RecordsIngested: z
      .intersection(
        RecordsIngestedSchema,
        z.any().meta({ description: 'Information on the records ingested by this request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'WriteRecordsResponse' })

export type WriteRecordsResponse = z.infer<typeof WriteRecordsResponseSchema>

export const SchemaValueSchema = z.string().meta({ ref: 'SchemaValue' })

export type SchemaValue = z.infer<typeof SchemaValueSchema>

export const DimensionValueTypeSchema = z.literal('VARCHAR').meta({ ref: 'DimensionValueType' })

export type DimensionValueType = z.infer<typeof DimensionValueTypeSchema>

export const DimensionSchema = z
  .object({
    Name: z.intersection(
      SchemaNameSchema,
      z
        .any()
        .meta({
          description:
            '<p> Dimension represents the metadata attributes of the time series. For example, the name and Availability Zone of an EC2 instance or the name of the manufacturer of a wind turbine are dimensions. </p> <p>For constraints on dimension names, see <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html#limits.naming">Naming Constraints</a>.</p>',
        }),
    ),
    Value: z.intersection(
      SchemaValueSchema,
      z.any().meta({ description: 'The value of the dimension.' }),
    ),
    DimensionValueType: z
      .intersection(
        DimensionValueTypeSchema,
        z
          .any()
          .meta({ description: 'The data type of the dimension for the time-series data point.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the metadata attributes of the time series. For example, the name and Availability Zone of an EC2 instance or the name of the manufacturer of a wind turbine are dimensions. ',
  })
  .meta({ ref: 'Dimension' })

export type Dimension = z.infer<typeof DimensionSchema>

export const DimensionsSchema = z.array(DimensionSchema).max(128).meta({ ref: 'Dimensions' })

export type Dimensions = z.infer<typeof DimensionsSchema>

export const MeasureValueSchema = z
  .object({
    Name: z.intersection(
      SchemaNameSchema,
      z
        .any()
        .meta({
          description:
            '<p> The name of the MeasureValue. </p> <p> For constraints on MeasureValue names, see <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html#limits.naming"> Naming Constraints</a> in the Amazon Timestream Developer Guide.</p>',
        }),
    ),
    Value: z.intersection(
      StringValue2048Schema,
      z.any().meta({ description: ' The value for the MeasureValue. ' }),
    ),
    Type: z.intersection(
      MeasureValueTypeSchema,
      z
        .any()
        .meta({
          description: 'Contains the data type of the MeasureValue for the time-series data point.',
        }),
    ),
  })
  .meta({
    description:
      '<p> Represents the data attribute of the time series. For example, the CPU utilization of an EC2 instance or the RPM of a wind turbine are measures. MeasureValue has both name and value. </p> <p> MeasureValue is only allowed for type <code>MULTI</code>. Using <code>MULTI</code> type, you can pass multiple data attributes associated with the same time series in a single record </p>',
  })
  .meta({ ref: 'MeasureValue' })

export type MeasureValue = z.infer<typeof MeasureValueSchema>

export const MeasureValuesSchema = z.array(MeasureValueSchema).meta({ ref: 'MeasureValues' })

export type MeasureValues = z.infer<typeof MeasureValuesSchema>

export const RecordSchema = z
  .object({
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z
          .any()
          .meta({ description: 'Contains the list of dimensions for time-series data points.' }),
      )
      .exactOptional(),
    MeasureName: z
      .intersection(
        SchemaNameSchema,
        z
          .any()
          .meta({
            description:
              'Measure represents the data attribute of the time series. For example, the CPU utilization of an EC2 instance or the RPM of a wind turbine are measures. ',
          }),
      )
      .exactOptional(),
    MeasureValue: z
      .intersection(
        StringValue2048Schema,
        z
          .any()
          .meta({ description: ' Contains the measure value for the time-series data point. ' }),
      )
      .exactOptional(),
    MeasureValueType: z
      .intersection(
        MeasureValueTypeSchema,
        z
          .any()
          .meta({
            description:
              ' Contains the data type of the measure value for the time-series data point. Default type is <code>DOUBLE</code>. ',
          }),
      )
      .exactOptional(),
    Time: z
      .intersection(
        StringValue256Schema,
        z
          .any()
          .meta({
            description:
              ' Contains the time at which the measure value for the data point was collected. The time value plus the unit provides the time elapsed since the epoch. For example, if the time value is <code>12345</code> and the unit is <code>ms</code>, then <code>12345 ms</code> have elapsed since the epoch. ',
          }),
      )
      .exactOptional(),
    TimeUnit: z
      .intersection(
        TimeUnitSchema,
        z
          .any()
          .meta({
            description:
              ' The granularity of the timestamp unit. It indicates if the time value is in seconds, milliseconds, nanoseconds, or other supported values. Default is <code>MILLISECONDS</code>. ',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        RecordVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>64-bit attribute used for record updates. Write requests for duplicate data with a higher version number will update the existing measure value and version. In cases where the measure value is the same, <code>Version</code> will still be updated. Default value is <code>1</code>.</p> <note> <p> <code>Version</code> must be <code>1</code> or greater, or you will receive a <code>ValidationException</code> error.</p> </note>',
          }),
      )
      .exactOptional(),
    MeasureValues: z
      .intersection(
        MeasureValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p> Contains the list of MeasureValue for time-series data points. </p> <p> This is only allowed for type <code>MULTI</code>. For scalar values, use <code>MeasureValue</code> attribute of the record directly. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents a time-series data point being written into Timestream. Each record contains an array of dimensions. Dimensions represent the metadata attributes of a time-series data point, such as the instance name or Availability Zone of an EC2 instance. A record also contains the measure name, which is the name of the measure being collected (for example, the CPU utilization of an EC2 instance). Additionally, a record contains the measure value and the value type, which is the data type of the measure value. Also, the record contains the timestamp of when the measure was collected and the timestamp unit, which represents the granularity of the timestamp. </p> <p> Records have a <code>Version</code> field, which is a 64-bit <code>long</code> that you can use for updating data points. Writes of a duplicate record with the same dimension, timestamp, and measure name but different measure value will only succeed if the <code>Version</code> attribute of the record in the write request is higher than that of the existing record. Timestream defaults to a <code>Version</code> of <code>1</code> for records without the <code>Version</code> field. </p>',
  })
  .meta({ ref: 'Record' })

export type Record = z.infer<typeof RecordSchema>

export const RecordsSchema = z.array(RecordSchema).min(1).max(100).meta({ ref: 'Records' })

export type Records = z.infer<typeof RecordsSchema>

export const WriteRecordsRequestSchema = z
  .object({
    DatabaseName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the Timestream database.' }),
    ),
    TableName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the Timestream table.' }),
    ),
    CommonAttributes: z
      .intersection(
        RecordSchema,
        z
          .any()
          .meta({
            description:
              'A record that contains the common measure, dimension, time, and version attributes shared across all the records in the request. The measure and dimension attributes specified will be merged with the measure and dimension attributes in the records object when the data is written into Timestream. Dimensions may not overlap, or a <code>ValidationException</code> will be thrown. In other words, a record must contain dimensions with unique names. ',
          }),
      )
      .exactOptional(),
    Records: z.intersection(
      RecordsSchema,
      z
        .any()
        .meta({
          description:
            'An array of records that contain the unique measure, dimension, time, and version attributes for each time-series data point. ',
        }),
    ),
  })
  .meta({ ref: 'WriteRecordsRequest' })

export type WriteRecordsRequest = z.infer<typeof WriteRecordsRequestSchema>

export const RejectedRecordsExceptionSchema = z.any().meta({ ref: 'RejectedRecordsException' })

export type RejectedRecordsException = z.infer<typeof RejectedRecordsExceptionSchema>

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

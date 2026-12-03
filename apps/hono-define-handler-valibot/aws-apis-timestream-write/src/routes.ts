import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BatchLoadTaskIdSchema = v.pipe(
  v.string(),
  v.regex(/[A-Z0-9]+/),
  v.minCodePoints(3),
  v.maxCodePoints(32),
)

export type BatchLoadTaskId = v.InferOutput<typeof BatchLoadTaskIdSchema>

export const CreateBatchLoadTaskResponseSchema = v.object({
  TaskId: v.intersect([
    BatchLoadTaskIdSchema,
    v.pipe(v.any(), v.description('The ID of the batch load task.')),
  ]),
})

export type CreateBatchLoadTaskResponse = v.InferOutput<typeof CreateBatchLoadTaskResponseSchema>

export const ClientRequestTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const StringValue256Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type StringValue256 = v.InferOutput<typeof StringValue256Schema>

export const TimeUnitSchema = v.picklist(['MILLISECONDS', 'SECONDS', 'MICROSECONDS', 'NANOSECONDS'])

export type TimeUnit = v.InferOutput<typeof TimeUnitSchema>

export const SchemaNameSchema = v.pipe(v.string(), v.minCodePoints(1))

export type SchemaName = v.InferOutput<typeof SchemaNameSchema>

export const DimensionMappingSchema = v.pipe(
  v.partial(
    v.object({
      SourceColumn: v.intersect([SchemaNameSchema, v.pipe(v.any(), v.description('<p/>'))]),
      DestinationColumn: v.intersect([SchemaNameSchema, v.pipe(v.any(), v.description(' '))]),
    }),
  ),
  v.description('<p/>'),
)

export type DimensionMapping = v.InferOutput<typeof DimensionMappingSchema>

export const DimensionMappingsSchema = v.pipe(v.array(DimensionMappingSchema), v.minLength(1))

export type DimensionMappings = v.InferOutput<typeof DimensionMappingsSchema>

export const ScalarMeasureValueTypeSchema = v.picklist([
  'DOUBLE',
  'BIGINT',
  'BOOLEAN',
  'VARCHAR',
  'TIMESTAMP',
])

export type ScalarMeasureValueType = v.InferOutput<typeof ScalarMeasureValueTypeSchema>

export const MultiMeasureAttributeMappingSchema = v.pipe(
  v.object({
    SourceColumn: v.intersect([SchemaNameSchema, v.pipe(v.any(), v.description('<p/>'))]),
    TargetMultiMeasureAttributeName: v.optional(
      v.intersect([SchemaNameSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
    MeasureValueType: v.optional(
      v.intersect([ScalarMeasureValueTypeSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
  }),
  v.description('<p/>'),
)

export type MultiMeasureAttributeMapping = v.InferOutput<typeof MultiMeasureAttributeMappingSchema>

export const MultiMeasureAttributeMappingListSchema = v.pipe(
  v.array(MultiMeasureAttributeMappingSchema),
  v.minLength(1),
)

export type MultiMeasureAttributeMappingList = v.InferOutput<
  typeof MultiMeasureAttributeMappingListSchema
>

export const MultiMeasureMappingsSchema = v.pipe(
  v.object({
    TargetMultiMeasureName: v.optional(
      v.intersect([SchemaNameSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
    MultiMeasureAttributeMappings: v.intersect([
      MultiMeasureAttributeMappingListSchema,
      v.pipe(v.any(), v.description('<p/>')),
    ]),
  }),
  v.description('<p/>'),
)

export type MultiMeasureMappings = v.InferOutput<typeof MultiMeasureMappingsSchema>

export const MeasureValueTypeSchema = v.picklist([
  'DOUBLE',
  'BIGINT',
  'VARCHAR',
  'BOOLEAN',
  'TIMESTAMP',
  'MULTI',
])

export type MeasureValueType = v.InferOutput<typeof MeasureValueTypeSchema>

export const MixedMeasureMappingSchema = v.pipe(
  v.object({
    MeasureName: v.optional(
      v.intersect([SchemaNameSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
    SourceColumn: v.optional(
      v.intersect([SchemaNameSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
    TargetMeasureName: v.optional(
      v.intersect([SchemaNameSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
    MeasureValueType: v.intersect([MeasureValueTypeSchema, v.pipe(v.any(), v.description('<p/>'))]),
    MultiMeasureAttributeMappings: v.optional(
      v.intersect([MultiMeasureAttributeMappingListSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
  }),
  v.description('<p/>'),
)

export type MixedMeasureMapping = v.InferOutput<typeof MixedMeasureMappingSchema>

export const MixedMeasureMappingListSchema = v.pipe(
  v.array(MixedMeasureMappingSchema),
  v.minLength(1),
)

export type MixedMeasureMappingList = v.InferOutput<typeof MixedMeasureMappingListSchema>

export const DataModelSchema = v.pipe(
  v.object({
    TimeColumn: v.optional(
      v.intersect([
        StringValue256Schema,
        v.pipe(v.any(), v.description('Source column to be mapped to time.')),
      ]),
    ),
    TimeUnit: v.optional(
      v.intersect([
        TimeUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The granularity of the timestamp unit. It indicates if the time value is in seconds, milliseconds, nanoseconds, or other supported values. Default is <code>MILLISECONDS</code>. ',
          ),
        ),
      ]),
    ),
    DimensionMappings: v.intersect([
      DimensionMappingsSchema,
      v.pipe(v.any(), v.description('Source to target mappings for dimensions.')),
    ]),
    MultiMeasureMappings: v.optional(
      v.intersect([
        MultiMeasureMappingsSchema,
        v.pipe(v.any(), v.description('Source to target mappings for multi-measure records.')),
      ]),
    ),
    MixedMeasureMappings: v.optional(
      v.intersect([
        MixedMeasureMappingListSchema,
        v.pipe(v.any(), v.description('Source to target mappings for measures.')),
      ]),
    ),
    MeasureNameColumn: v.optional(
      v.intersect([StringValue256Schema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
  }),
  v.description('Data model for a batch load task.'),
)

export type DataModel = v.InferOutput<typeof DataModelSchema>

export const S3BucketNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9|!\-_*'\(\)]([a-zA-Z0-9]|[!\-_*'\(\)\/.])+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type S3ObjectKey = v.InferOutput<typeof S3ObjectKeySchema>

export const DataModelS3ConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      BucketName: v.intersect([S3BucketNameSchema, v.pipe(v.any(), v.description('<p/>'))]),
      ObjectKey: v.intersect([S3ObjectKeySchema, v.pipe(v.any(), v.description('<p/>'))]),
    }),
  ),
  v.description('<p/>'),
)

export type DataModelS3Configuration = v.InferOutput<typeof DataModelS3ConfigurationSchema>

export const DataModelConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      DataModel: v.intersect([DataModelSchema, v.pipe(v.any(), v.description('<p/>'))]),
      DataModelS3Configuration: v.intersect([
        DataModelS3ConfigurationSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DataModelConfiguration = v.InferOutput<typeof DataModelConfigurationSchema>

export const DataSourceS3ConfigurationSchema = v.pipe(
  v.object({
    BucketName: v.intersect([
      S3BucketNameSchema,
      v.pipe(v.any(), v.description('The bucket name of the customer S3 bucket.')),
    ]),
    ObjectKeyPrefix: v.optional(
      v.intersect([S3ObjectKeySchema, v.pipe(v.any(), v.description(' '))]),
    ),
  }),
  v.description(' '),
)

export type DataSourceS3Configuration = v.InferOutput<typeof DataSourceS3ConfigurationSchema>

export const StringValue1Schema = v.pipe(v.string(), v.codePoints(1))

export type StringValue1 = v.InferOutput<typeof StringValue1Schema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const CsvConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ColumnSeparator: v.intersect([
        StringValue1Schema,
        v.pipe(
          v.any(),
          v.description(
            "Column separator can be one of comma (','), pipe ('|), semicolon (';'), tab('/t'), or blank space (' '). ",
          ),
        ),
      ]),
      EscapeChar: v.intersect([
        StringValue1Schema,
        v.pipe(v.any(), v.description('Escape character can be one of ')),
      ]),
      QuoteChar: v.intersect([
        StringValue1Schema,
        v.pipe(v.any(), v.description('Can be single quote (\') or double quote (").')),
      ]),
      NullValue: v.intersect([
        StringValue256Schema,
        v.pipe(v.any(), v.description("Can be blank space (' ').")),
      ]),
      TrimWhiteSpace: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies to trim leading and trailing white space.')),
      ]),
    }),
  ),
  v.description(
    'A delimited data format where the column separator can be a comma and the record separator is a newline character.',
  ),
)

export type CsvConfiguration = v.InferOutput<typeof CsvConfigurationSchema>

export const BatchLoadDataFormatSchema = v.literal('CSV')

export type BatchLoadDataFormat = v.InferOutput<typeof BatchLoadDataFormatSchema>

export const DataSourceConfigurationSchema = v.pipe(
  v.object({
    DataSourceS3Configuration: v.intersect([
      DataSourceS3ConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('Configuration of an S3 location for a file which contains data to load.'),
      ),
    ]),
    CsvConfiguration: v.optional(CsvConfigurationSchema),
    DataFormat: v.intersect([
      BatchLoadDataFormatSchema,
      v.pipe(v.any(), v.description('This is currently CSV.')),
    ]),
  }),
  v.description('Defines configuration details about the data source.'),
)

export type DataSourceConfiguration = v.InferOutput<typeof DataSourceConfigurationSchema>

export const S3ObjectKeyPrefixSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9|!\-_*'\(\)]([a-zA-Z0-9]|[!\-_*'\(\)\/.])+/),
  v.minCodePoints(1),
  v.maxCodePoints(928),
)

export type S3ObjectKeyPrefix = v.InferOutput<typeof S3ObjectKeyPrefixSchema>

export const S3EncryptionOptionSchema = v.picklist(['SSE_S3', 'SSE_KMS'])

export type S3EncryptionOption = v.InferOutput<typeof S3EncryptionOptionSchema>

export const StringValue2048Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type StringValue2048 = v.InferOutput<typeof StringValue2048Schema>

export const ReportS3ConfigurationSchema = v.pipe(
  v.object({
    BucketName: v.intersect([S3BucketNameSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ObjectKeyPrefix: v.optional(
      v.intersect([S3ObjectKeyPrefixSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
    EncryptionOption: v.optional(
      v.intersect([S3EncryptionOptionSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
    KmsKeyId: v.optional(
      v.intersect([StringValue2048Schema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
  }),
  v.description('<p/>'),
)

export type ReportS3Configuration = v.InferOutput<typeof ReportS3ConfigurationSchema>

export const ReportConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ReportS3Configuration: v.intersect([
        ReportS3ConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration of an S3 location to write error reports and events for a batch load.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Report configuration for a batch load task. This contains details about where error reports are stored.',
  ),
)

export type ReportConfiguration = v.InferOutput<typeof ReportConfigurationSchema>

export const ResourceCreateAPINameSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/))

export type ResourceCreateAPIName = v.InferOutput<typeof ResourceCreateAPINameSchema>

export const RecordVersionSchema = v.pipe(v.number(), v.integer())

export type RecordVersion = v.InferOutput<typeof RecordVersionSchema>

export const CreateBatchLoadTaskRequestSchema = v.object({
  ClientToken: v.optional(
    v.intersect([ClientRequestTokenSchema, v.pipe(v.any(), v.description('<p/>'))]),
  ),
  DataModelConfiguration: v.optional(DataModelConfigurationSchema),
  DataSourceConfiguration: v.intersect([
    DataSourceConfigurationSchema,
    v.pipe(
      v.any(),
      v.description('Defines configuration details about the data source for a batch load task.'),
    ),
  ]),
  ReportConfiguration: ReportConfigurationSchema,
  TargetDatabaseName: v.intersect([
    ResourceCreateAPINameSchema,
    v.pipe(v.any(), v.description('Target Timestream database for a batch load task.')),
  ]),
  TargetTableName: v.intersect([
    ResourceCreateAPINameSchema,
    v.pipe(v.any(), v.description('Target Timestream table for a batch load task.')),
  ]),
  RecordVersion: v.optional(
    v.intersect([RecordVersionSchema, v.pipe(v.any(), v.description('<p/>'))]),
  ),
})

export type CreateBatchLoadTaskRequest = v.InferOutput<typeof CreateBatchLoadTaskRequestSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const InvalidEndpointExceptionSchema = v.any()

export type InvalidEndpointException = v.InferOutput<typeof InvalidEndpointExceptionSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const ResourceNameSchema = v.string()

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const DatabaseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name that uniquely identifies this database.'),
        ),
      ]),
      DatabaseName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the Timestream database.')),
      ]),
      TableCount: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The total number of tables found within a Timestream database. '),
        ),
      ]),
      KmsKeyId: v.intersect([
        StringValue2048Schema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the KMS key used to encrypt the data stored in the database.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when the database was created, calculated from the Unix epoch time.',
          ),
        ),
      ]),
      LastUpdatedTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(' The last time that this database was updated. ')),
      ]),
    }),
  ),
  v.description(
    'A top-level container for a table. Databases and tables are the fundamental management concepts in Amazon Timestream. All tables in a database are encrypted with the same KMS key.',
  ),
)

export type Database = v.InferOutput<typeof DatabaseSchema>

export const CreateDatabaseResponseSchema = v.partial(
  v.object({
    Database: v.intersect([
      DatabaseSchema,
      v.pipe(v.any(), v.description('The newly created Timestream database.')),
    ]),
  }),
)

export type CreateDatabaseResponse = v.InferOutput<typeof CreateDatabaseResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(v.any(), v.description(' The key of the tag. Tag keys are case sensitive. ')),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(' The value of the tag. Tag values are case-sensitive and can be null. '),
      ),
    ]),
  }),
  v.description(
    ' A tag is a label that you assign to a Timestream database and/or table. Each tag consists of a key and an optional value, both of which you define. With tags, you can categorize databases and/or tables, for example, by purpose, owner, or environment. ',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateDatabaseRequestSchema = v.object({
  DatabaseName: v.intersect([
    ResourceCreateAPINameSchema,
    v.pipe(v.any(), v.description('The name of the Timestream database.')),
  ]),
  KmsKeyId: v.optional(
    v.intersect([
      StringValue2048Schema,
      v.pipe(
        v.any(),
        v.description(
          'The KMS key for the database. If the KMS key is not specified, the database will be encrypted with a Timestream managed KMS key located in your account. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk">Amazon Web Services managed keys</a>.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description(' A list of key-value pairs to label the table. ')),
    ]),
  ),
})

export type CreateDatabaseRequest = v.InferOutput<typeof CreateDatabaseRequestSchema>

export const TableStatusSchema = v.picklist(['ACTIVE', 'DELETING', 'RESTORING'])

export type TableStatus = v.InferOutput<typeof TableStatusSchema>

export const MemoryStoreRetentionPeriodInHoursSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(8766),
)

export type MemoryStoreRetentionPeriodInHours = v.InferOutput<
  typeof MemoryStoreRetentionPeriodInHoursSchema
>

export const MagneticStoreRetentionPeriodInDaysSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(73000),
)

export type MagneticStoreRetentionPeriodInDays = v.InferOutput<
  typeof MagneticStoreRetentionPeriodInDaysSchema
>

export const RetentionPropertiesSchema = v.pipe(
  v.object({
    MemoryStoreRetentionPeriodInHours: v.intersect([
      MemoryStoreRetentionPeriodInHoursSchema,
      v.pipe(
        v.any(),
        v.description('The duration for which data must be stored in the memory store. '),
      ),
    ]),
    MagneticStoreRetentionPeriodInDays: v.intersect([
      MagneticStoreRetentionPeriodInDaysSchema,
      v.pipe(
        v.any(),
        v.description('The duration for which data must be stored in the magnetic store. '),
      ),
    ]),
  }),
  v.description(
    'Retention properties contain the duration for which your time-series data must be stored in the magnetic store and the memory store. ',
  ),
)

export type RetentionProperties = v.InferOutput<typeof RetentionPropertiesSchema>

export const S3ConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('The bucket name of the customer S3 bucket.')),
      ]),
      ObjectKeyPrefix: v.intersect([
        S3ObjectKeyPrefixSchema,
        v.pipe(v.any(), v.description('The object key preview for the customer S3 location.')),
      ]),
      EncryptionOption: v.intersect([
        S3EncryptionOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The encryption option for the customer S3 location. Options are S3 server-side encryption with an S3 managed key or Amazon Web Services managed key.',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        StringValue2048Schema,
        v.pipe(
          v.any(),
          v.description(
            'The KMS key ID for the customer S3 location when encrypting with an Amazon Web Services managed key.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration that specifies an S3 location.'),
)

export type S3Configuration = v.InferOutput<typeof S3ConfigurationSchema>

export const MagneticStoreRejectedDataLocationSchema = v.pipe(
  v.partial(
    v.object({
      S3Configuration: v.intersect([
        S3ConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration of an S3 location to write error reports for records rejected, asynchronously, during magnetic store writes.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The location to write error reports for records rejected, asynchronously, during magnetic store writes.',
  ),
)

export type MagneticStoreRejectedDataLocation = v.InferOutput<
  typeof MagneticStoreRejectedDataLocationSchema
>

export const MagneticStoreWritePropertiesSchema = v.pipe(
  v.object({
    EnableMagneticStoreWrites: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('A flag to enable magnetic store writes.')),
    ]),
    MagneticStoreRejectedDataLocation: v.optional(
      v.intersect([
        MagneticStoreRejectedDataLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location to write error reports for records rejected asynchronously during magnetic store writes.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The set of properties on a table for configuring magnetic store writes.'),
)

export type MagneticStoreWriteProperties = v.InferOutput<typeof MagneticStoreWritePropertiesSchema>

export const TableSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name that uniquely identifies this table.'),
        ),
      ]),
      TableName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the Timestream table.')),
      ]),
      DatabaseName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Timestream database that contains this table.'),
        ),
      ]),
      TableStatus: v.intersect([
        TableStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current state of the table:</p> <ul> <li> <p> <code>DELETING</code> - The table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The table is ready for use.</p> </li> </ul>',
          ),
        ),
      ]),
      RetentionProperties: v.intersect([
        RetentionPropertiesSchema,
        v.pipe(
          v.any(),
          v.description('The retention duration for the memory store and magnetic store.'),
        ),
      ]),
      CreationTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time when the Timestream table was created. ')),
      ]),
      LastUpdatedTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time when the Timestream table was last updated.')),
      ]),
      MagneticStoreWriteProperties: v.intersect([
        MagneticStoreWritePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains properties to set on the table when enabling magnetic store writes.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a database table in Timestream. Tables contain one or more related time series. You can modify the retention duration of the memory store and the magnetic store for a table. ',
  ),
)

export type Table = v.InferOutput<typeof TableSchema>

export const CreateTableResponseSchema = v.partial(
  v.object({
    Table: v.intersect([
      TableSchema,
      v.pipe(v.any(), v.description('The newly created Timestream table.')),
    ]),
  }),
)

export type CreateTableResponse = v.InferOutput<typeof CreateTableResponseSchema>

export const CreateTableRequestSchema = v.object({
  DatabaseName: v.intersect([
    ResourceCreateAPINameSchema,
    v.pipe(v.any(), v.description('The name of the Timestream database.')),
  ]),
  TableName: v.intersect([
    ResourceCreateAPINameSchema,
    v.pipe(v.any(), v.description('The name of the Timestream table.')),
  ]),
  RetentionProperties: v.optional(
    v.intersect([
      RetentionPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The duration for which your time-series data must be stored in the memory store and the magnetic store.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description(' A list of key-value pairs to label the table. ')),
    ]),
  ),
  MagneticStoreWriteProperties: v.optional(
    v.intersect([
      MagneticStoreWritePropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains properties to set on the table when enabling magnetic store writes.',
        ),
      ),
    ]),
  ),
})

export type CreateTableRequest = v.InferOutput<typeof CreateTableRequestSchema>

export const DeleteDatabaseRequestSchema = v.object({
  DatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the Timestream database to be deleted.')),
  ]),
})

export type DeleteDatabaseRequest = v.InferOutput<typeof DeleteDatabaseRequestSchema>

export const DeleteTableRequestSchema = v.object({
  DatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the database where the Timestream database is to be deleted.'),
    ),
  ]),
  TableName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the Timestream table to be deleted.')),
  ]),
})

export type DeleteTableRequest = v.InferOutput<typeof DeleteTableRequestSchema>

export const BatchLoadProgressReportSchema = v.pipe(
  v.partial(
    v.object({
      RecordsProcessed: v.intersect([LongSchema, v.pipe(v.any(), v.description('<p/>'))]),
      RecordsIngested: v.intersect([LongSchema, v.pipe(v.any(), v.description('<p/>'))]),
      ParseFailures: v.intersect([LongSchema, v.pipe(v.any(), v.description('<p/>'))]),
      RecordIngestionFailures: v.intersect([LongSchema, v.pipe(v.any(), v.description('<p/>'))]),
      FileFailures: v.intersect([LongSchema, v.pipe(v.any(), v.description('<p/>'))]),
      BytesMetered: v.intersect([LongSchema, v.pipe(v.any(), v.description('<p/>'))]),
    }),
  ),
  v.description('Details about the progress of a batch load task.'),
)

export type BatchLoadProgressReport = v.InferOutput<typeof BatchLoadProgressReportSchema>

export const BatchLoadStatusSchema = v.picklist([
  'CREATED',
  'IN_PROGRESS',
  'FAILED',
  'SUCCEEDED',
  'PROGRESS_STOPPED',
  'PENDING_RESUME',
])

export type BatchLoadStatus = v.InferOutput<typeof BatchLoadStatusSchema>

export const BatchLoadTaskDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      TaskId: v.intersect([
        BatchLoadTaskIdSchema,
        v.pipe(v.any(), v.description('The ID of the batch load task.')),
      ]),
      ErrorMessage: v.intersect([StringValue2048Schema, v.pipe(v.any(), v.description('<p/>'))]),
      DataSourceConfiguration: v.intersect([
        DataSourceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Configuration details about the data source for a batch load task.'),
        ),
      ]),
      ProgressReport: v.intersect([
        BatchLoadProgressReportSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      ReportConfiguration: v.intersect([
        ReportConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Report configuration for a batch load task. This contains details about where error reports are stored.',
          ),
        ),
      ]),
      DataModelConfiguration: v.intersect([
        DataModelConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Data model configuration for a batch load task. This contains details about where a data model for a batch load task is stored.',
          ),
        ),
      ]),
      TargetDatabaseName: v.intersect([ResourceNameSchema, v.pipe(v.any(), v.description('<p/>'))]),
      TargetTableName: v.intersect([ResourceNameSchema, v.pipe(v.any(), v.description('<p/>'))]),
      TaskStatus: v.intersect([
        BatchLoadStatusSchema,
        v.pipe(v.any(), v.description('Status of the batch load task.')),
      ]),
      RecordVersion: v.intersect([RecordVersionSchema, v.pipe(v.any(), v.description('<p/>'))]),
      CreationTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time when the Timestream batch load task was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The time when the Timestream batch load task was last updated.'),
        ),
      ]),
      ResumableUntil: v.intersect([DateSchema, v.pipe(v.any(), v.description(' '))]),
    }),
  ),
  v.description('Details about a batch load task.'),
)

export type BatchLoadTaskDescription = v.InferOutput<typeof BatchLoadTaskDescriptionSchema>

export const DescribeBatchLoadTaskResponseSchema = v.object({
  BatchLoadTaskDescription: v.intersect([
    BatchLoadTaskDescriptionSchema,
    v.pipe(v.any(), v.description('Description of the batch load task.')),
  ]),
})

export type DescribeBatchLoadTaskResponse = v.InferOutput<
  typeof DescribeBatchLoadTaskResponseSchema
>

export const DescribeBatchLoadTaskRequestSchema = v.object({
  TaskId: v.intersect([
    BatchLoadTaskIdSchema,
    v.pipe(v.any(), v.description('The ID of the batch load task.')),
  ]),
})

export type DescribeBatchLoadTaskRequest = v.InferOutput<typeof DescribeBatchLoadTaskRequestSchema>

export const DescribeDatabaseResponseSchema = v.partial(
  v.object({
    Database: v.intersect([
      DatabaseSchema,
      v.pipe(v.any(), v.description('The name of the Timestream table.')),
    ]),
  }),
)

export type DescribeDatabaseResponse = v.InferOutput<typeof DescribeDatabaseResponseSchema>

export const DescribeDatabaseRequestSchema = v.object({
  DatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the Timestream database.')),
  ]),
})

export type DescribeDatabaseRequest = v.InferOutput<typeof DescribeDatabaseRequestSchema>

export const EndpointSchema = v.pipe(
  v.object({
    Address: v.intersect([StringSchema, v.pipe(v.any(), v.description('An endpoint address.'))]),
    CachePeriodInMinutes: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('The TTL for the endpoint, in minutes.')),
    ]),
  }),
  v.description(
    'Represents an available endpoint against which to make API calls against, as well as the TTL for that endpoint.',
  ),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const EndpointsSchema = v.array(EndpointSchema)

export type Endpoints = v.InferOutput<typeof EndpointsSchema>

export const DescribeEndpointsResponseSchema = v.object({
  Endpoints: v.intersect([
    EndpointsSchema,
    v.pipe(
      v.any(),
      v.description(
        'An <code>Endpoints</code> object is returned when a <code>DescribeEndpoints</code> request is made.',
      ),
    ),
  ]),
})

export type DescribeEndpointsResponse = v.InferOutput<typeof DescribeEndpointsResponseSchema>

export const DescribeEndpointsRequestSchema = v.partial(v.object({}))

export type DescribeEndpointsRequest = v.InferOutput<typeof DescribeEndpointsRequestSchema>

export const DescribeTableResponseSchema = v.partial(
  v.object({
    Table: v.intersect([TableSchema, v.pipe(v.any(), v.description('The Timestream table.'))]),
  }),
)

export type DescribeTableResponse = v.InferOutput<typeof DescribeTableResponseSchema>

export const DescribeTableRequestSchema = v.object({
  DatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the Timestream database.')),
  ]),
  TableName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the Timestream table.')),
  ]),
})

export type DescribeTableRequest = v.InferOutput<typeof DescribeTableRequestSchema>

export const BatchLoadTaskSchema = v.pipe(
  v.partial(
    v.object({
      TaskId: v.intersect([
        BatchLoadTaskIdSchema,
        v.pipe(v.any(), v.description('The ID of the batch load task.')),
      ]),
      TaskStatus: v.intersect([
        BatchLoadStatusSchema,
        v.pipe(v.any(), v.description('Status of the batch load task.')),
      ]),
      DatabaseName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('Database name for the database into which a batch load task loads data.'),
        ),
      ]),
      TableName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('Table name for the table into which a batch load task loads data.'),
        ),
      ]),
      CreationTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time when the Timestream batch load task was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The time when the Timestream batch load task was last updated.'),
        ),
      ]),
      ResumableUntil: v.intersect([DateSchema, v.pipe(v.any(), v.description(' '))]),
    }),
  ),
  v.description('Details about a batch load task.'),
)

export type BatchLoadTask = v.InferOutput<typeof BatchLoadTaskSchema>

export const BatchLoadTaskListSchema = v.array(BatchLoadTaskSchema)

export type BatchLoadTaskList = v.InferOutput<typeof BatchLoadTaskListSchema>

export const ListBatchLoadTasksResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. Provide the next ListBatchLoadTasksRequest.',
        ),
      ),
    ]),
    BatchLoadTasks: v.intersect([
      BatchLoadTaskListSchema,
      v.pipe(v.any(), v.description('A list of batch load task details.')),
    ]),
  }),
)

export type ListBatchLoadTasksResponse = v.InferOutput<typeof ListBatchLoadTasksResponseSchema>

export const PageLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type PageLimit = v.InferOutput<typeof PageLimitSchema>

export const ListBatchLoadTasksRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PageLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
        ),
      ),
    ]),
    TaskStatus: v.intersect([
      BatchLoadStatusSchema,
      v.pipe(v.any(), v.description('Status of the batch load task.')),
    ]),
  }),
)

export type ListBatchLoadTasksRequest = v.InferOutput<typeof ListBatchLoadTasksRequestSchema>

export const DatabaseListSchema = v.array(DatabaseSchema)

export type DatabaseList = v.InferOutput<typeof DatabaseListSchema>

export const ListDatabasesResponseSchema = v.partial(
  v.object({
    Databases: v.intersect([
      DatabaseListSchema,
      v.pipe(v.any(), v.description('A list of database names.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token. This parameter is returned when the response is truncated.',
        ),
      ),
    ]),
  }),
)

export type ListDatabasesResponse = v.InferOutput<typeof ListDatabasesResponseSchema>

export const PaginationLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20))

export type PaginationLimit = v.InferOutput<typeof PaginationLimitSchema>

export const ListDatabasesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PaginationLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
        ),
      ),
    ]),
  }),
)

export type ListDatabasesRequest = v.InferOutput<typeof ListDatabasesRequestSchema>

export const TableListSchema = v.array(TableSchema)

export type TableList = v.InferOutput<typeof TableListSchema>

export const ListTablesResponseSchema = v.partial(
  v.object({
    Tables: v.intersect([TableListSchema, v.pipe(v.any(), v.description('A list of tables.'))]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  }),
)

export type ListTablesResponse = v.InferOutput<typeof ListTablesResponseSchema>

export const ListTablesRequestSchema = v.partial(
  v.object({
    DatabaseName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the Timestream database.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PaginationLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
        ),
      ),
    ]),
  }),
)

export type ListTablesRequest = v.InferOutput<typeof ListTablesRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(' The tags currently associated with the Timestream resource. '),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN). ',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ResumeBatchLoadTaskResponseSchema = v.partial(v.object({}))

export type ResumeBatchLoadTaskResponse = v.InferOutput<typeof ResumeBatchLoadTaskResponseSchema>

export const ResumeBatchLoadTaskRequestSchema = v.object({
  TaskId: v.intersect([
    BatchLoadTaskIdSchema,
    v.pipe(v.any(), v.description('The ID of the batch load task to resume.')),
  ]),
})

export type ResumeBatchLoadTaskRequest = v.InferOutput<typeof ResumeBatchLoadTaskRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' Identifies the Timestream resource to which tags should be added. This value is an Amazon Resource Name (ARN). ',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description(' The tags to be assigned to the Timestream resource. ')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The Timestream resource that the tags will be removed from. This value is an Amazon Resource Name (ARN). ',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A list of tags keys. Existing tags of the resource whose keys are members of this list will be removed from the Timestream resource. ',
      ),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDatabaseResponseSchema = v.partial(v.object({ Database: DatabaseSchema }))

export type UpdateDatabaseResponse = v.InferOutput<typeof UpdateDatabaseResponseSchema>

export const UpdateDatabaseRequestSchema = v.object({
  DatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description(' The name of the database. ')),
  ]),
  KmsKeyId: v.intersect([
    StringValue2048Schema,
    v.pipe(
      v.any(),
      v.description(
        '<p> The identifier of the new KMS key (<code>KmsKeyId</code>) to be used to encrypt the data stored in the database. If the <code>KmsKeyId</code> currently registered with the database is the same as the <code>KmsKeyId</code> in the request, there will not be any update. </p> <p>You can specify the <code>KmsKeyId</code> using any of the following:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-1:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-1:111122223333:alias/ExampleAlias</code> </p> </li> </ul>',
      ),
    ),
  ]),
})

export type UpdateDatabaseRequest = v.InferOutput<typeof UpdateDatabaseRequestSchema>

export const UpdateTableResponseSchema = v.partial(
  v.object({
    Table: v.intersect([
      TableSchema,
      v.pipe(v.any(), v.description('The updated Timestream table.')),
    ]),
  }),
)

export type UpdateTableResponse = v.InferOutput<typeof UpdateTableResponseSchema>

export const UpdateTableRequestSchema = v.object({
  DatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the Timestream database.')),
  ]),
  TableName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the Timestream table.')),
  ]),
  RetentionProperties: v.optional(
    v.intersect([
      RetentionPropertiesSchema,
      v.pipe(
        v.any(),
        v.description('The retention duration of the memory store and the magnetic store.'),
      ),
    ]),
  ),
  MagneticStoreWriteProperties: v.optional(
    v.intersect([
      MagneticStoreWritePropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains properties to set on the table when enabling magnetic store writes.',
        ),
      ),
    ]),
  ),
})

export type UpdateTableRequest = v.InferOutput<typeof UpdateTableRequestSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const RecordsIngestedSchema = v.pipe(
  v.partial(
    v.object({
      Total: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Total count of successfully ingested records.')),
      ]),
      MemoryStore: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Count of records ingested into the memory store.')),
      ]),
      MagneticStore: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Count of records ingested into the magnetic store.')),
      ]),
    }),
  ),
  v.description('Information on the records ingested by this request.'),
)

export type RecordsIngested = v.InferOutput<typeof RecordsIngestedSchema>

export const WriteRecordsResponseSchema = v.partial(
  v.object({
    RecordsIngested: v.intersect([
      RecordsIngestedSchema,
      v.pipe(v.any(), v.description('Information on the records ingested by this request.')),
    ]),
  }),
)

export type WriteRecordsResponse = v.InferOutput<typeof WriteRecordsResponseSchema>

export const SchemaValueSchema = v.string()

export type SchemaValue = v.InferOutput<typeof SchemaValueSchema>

export const DimensionValueTypeSchema = v.literal('VARCHAR')

export type DimensionValueType = v.InferOutput<typeof DimensionValueTypeSchema>

export const DimensionSchema = v.pipe(
  v.object({
    Name: v.intersect([
      SchemaNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Dimension represents the metadata attributes of the time series. For example, the name and Availability Zone of an EC2 instance or the name of the manufacturer of a wind turbine are dimensions. </p> <p>For constraints on dimension names, see <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html#limits.naming">Naming Constraints</a>.</p>',
        ),
      ),
    ]),
    Value: v.intersect([
      SchemaValueSchema,
      v.pipe(v.any(), v.description('The value of the dimension.')),
    ]),
    DimensionValueType: v.optional(
      v.intersect([
        DimensionValueTypeSchema,
        v.pipe(
          v.any(),
          v.description('The data type of the dimension for the time-series data point.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents the metadata attributes of the time series. For example, the name and Availability Zone of an EC2 instance or the name of the manufacturer of a wind turbine are dimensions. ',
  ),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const DimensionsSchema = v.pipe(v.array(DimensionSchema), v.maxLength(128))

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const MeasureValueSchema = v.pipe(
  v.object({
    Name: v.intersect([
      SchemaNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The name of the MeasureValue. </p> <p> For constraints on MeasureValue names, see <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html#limits.naming"> Naming Constraints</a> in the Amazon Timestream Developer Guide.</p>',
        ),
      ),
    ]),
    Value: v.intersect([
      StringValue2048Schema,
      v.pipe(v.any(), v.description(' The value for the MeasureValue. ')),
    ]),
    Type: v.intersect([
      MeasureValueTypeSchema,
      v.pipe(
        v.any(),
        v.description('Contains the data type of the MeasureValue for the time-series data point.'),
      ),
    ]),
  }),
  v.description(
    '<p> Represents the data attribute of the time series. For example, the CPU utilization of an EC2 instance or the RPM of a wind turbine are measures. MeasureValue has both name and value. </p> <p> MeasureValue is only allowed for type <code>MULTI</code>. Using <code>MULTI</code> type, you can pass multiple data attributes associated with the same time series in a single record </p>',
  ),
)

export type MeasureValue = v.InferOutput<typeof MeasureValueSchema>

export const MeasureValuesSchema = v.array(MeasureValueSchema)

export type MeasureValues = v.InferOutput<typeof MeasureValuesSchema>

export const RecordSchema = v.pipe(
  v.partial(
    v.object({
      Dimensions: v.intersect([
        DimensionsSchema,
        v.pipe(
          v.any(),
          v.description('Contains the list of dimensions for time-series data points.'),
        ),
      ]),
      MeasureName: v.intersect([
        SchemaNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Measure represents the data attribute of the time series. For example, the CPU utilization of an EC2 instance or the RPM of a wind turbine are measures. ',
          ),
        ),
      ]),
      MeasureValue: v.intersect([
        StringValue2048Schema,
        v.pipe(
          v.any(),
          v.description(' Contains the measure value for the time-series data point. '),
        ),
      ]),
      MeasureValueType: v.intersect([
        MeasureValueTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Contains the data type of the measure value for the time-series data point. Default type is <code>DOUBLE</code>. ',
          ),
        ),
      ]),
      Time: v.intersect([
        StringValue256Schema,
        v.pipe(
          v.any(),
          v.description(
            ' Contains the time at which the measure value for the data point was collected. The time value plus the unit provides the time elapsed since the epoch. For example, if the time value is <code>12345</code> and the unit is <code>ms</code>, then <code>12345 ms</code> have elapsed since the epoch. ',
          ),
        ),
      ]),
      TimeUnit: v.intersect([
        TimeUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The granularity of the timestamp unit. It indicates if the time value is in seconds, milliseconds, nanoseconds, or other supported values. Default is <code>MILLISECONDS</code>. ',
          ),
        ),
      ]),
      Version: v.intersect([
        RecordVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>64-bit attribute used for record updates. Write requests for duplicate data with a higher version number will update the existing measure value and version. In cases where the measure value is the same, <code>Version</code> will still be updated. Default value is <code>1</code>.</p> <note> <p> <code>Version</code> must be <code>1</code> or greater, or you will receive a <code>ValidationException</code> error.</p> </note>',
          ),
        ),
      ]),
      MeasureValues: v.intersect([
        MeasureValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Contains the list of MeasureValue for time-series data points. </p> <p> This is only allowed for type <code>MULTI</code>. For scalar values, use <code>MeasureValue</code> attribute of the record directly. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents a time-series data point being written into Timestream. Each record contains an array of dimensions. Dimensions represent the metadata attributes of a time-series data point, such as the instance name or Availability Zone of an EC2 instance. A record also contains the measure name, which is the name of the measure being collected (for example, the CPU utilization of an EC2 instance). Additionally, a record contains the measure value and the value type, which is the data type of the measure value. Also, the record contains the timestamp of when the measure was collected and the timestamp unit, which represents the granularity of the timestamp. </p> <p> Records have a <code>Version</code> field, which is a 64-bit <code>long</code> that you can use for updating data points. Writes of a duplicate record with the same dimension, timestamp, and measure name but different measure value will only succeed if the <code>Version</code> attribute of the record in the write request is higher than that of the existing record. Timestream defaults to a <code>Version</code> of <code>1</code> for records without the <code>Version</code> field. </p>',
  ),
)

export type Record = v.InferOutput<typeof RecordSchema>

export const RecordsSchema = v.pipe(v.array(RecordSchema), v.minLength(1), v.maxLength(100))

export type Records = v.InferOutput<typeof RecordsSchema>

export const WriteRecordsRequestSchema = v.object({
  DatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the Timestream database.')),
  ]),
  TableName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the Timestream table.')),
  ]),
  CommonAttributes: v.optional(
    v.intersect([
      RecordSchema,
      v.pipe(
        v.any(),
        v.description(
          'A record that contains the common measure, dimension, time, and version attributes shared across all the records in the request. The measure and dimension attributes specified will be merged with the measure and dimension attributes in the records object when the data is written into Timestream. Dimensions may not overlap, or a <code>ValidationException</code> will be thrown. In other words, a record must contain dimensions with unique names. ',
        ),
      ),
    ]),
  ),
  Records: v.intersect([
    RecordsSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of records that contain the unique measure, dimension, time, and version attributes for each time-series data point. ',
      ),
    ),
  ]),
})

export type WriteRecordsRequest = v.InferOutput<typeof WriteRecordsRequestSchema>

export const RejectedRecordsExceptionSchema = v.any()

export type RejectedRecordsException = v.InferOutput<typeof RejectedRecordsExceptionSchema>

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

export const postXAmzTargetTimestream20181101CreateBatchLoadTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.CreateBatchLoadTask'),
  }),
  json: CreateBatchLoadTaskRequestSchema,
  response: CreateBatchLoadTaskResponseSchema,
})

export const postXAmzTargetTimestream20181101CreateDatabaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.CreateDatabase'),
  }),
  json: CreateDatabaseRequestSchema,
  response: CreateDatabaseResponseSchema,
})

export const postXAmzTargetTimestream20181101CreateTableHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.CreateTable'),
  }),
  json: CreateTableRequestSchema,
  response: CreateTableResponseSchema,
})

export const postXAmzTargetTimestream20181101DeleteDatabaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.DeleteDatabase'),
  }),
  json: DeleteDatabaseRequestSchema,
})

export const postXAmzTargetTimestream20181101DeleteTableHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.DeleteTable'),
  }),
  json: DeleteTableRequestSchema,
})

export const postXAmzTargetTimestream20181101DescribeBatchLoadTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.DescribeBatchLoadTask'),
  }),
  json: DescribeBatchLoadTaskRequestSchema,
  response: DescribeBatchLoadTaskResponseSchema,
})

export const postXAmzTargetTimestream20181101DescribeDatabaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.DescribeDatabase'),
  }),
  json: DescribeDatabaseRequestSchema,
  response: DescribeDatabaseResponseSchema,
})

export const postXAmzTargetTimestream20181101DescribeEndpointsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.DescribeEndpoints'),
  }),
  json: DescribeEndpointsRequestSchema,
  response: DescribeEndpointsResponseSchema,
})

export const postXAmzTargetTimestream20181101DescribeTableHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.DescribeTable'),
  }),
  json: DescribeTableRequestSchema,
  response: DescribeTableResponseSchema,
})

export const postXAmzTargetTimestream20181101ListBatchLoadTasksHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.ListBatchLoadTasks'),
  }),
  json: ListBatchLoadTasksRequestSchema,
  response: ListBatchLoadTasksResponseSchema,
})

export const postXAmzTargetTimestream20181101ListDatabasesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.ListDatabases'),
  }),
  json: ListDatabasesRequestSchema,
  response: ListDatabasesResponseSchema,
})

export const postXAmzTargetTimestream20181101ListTablesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.ListTables'),
  }),
  json: ListTablesRequestSchema,
  response: ListTablesResponseSchema,
})

export const postXAmzTargetTimestream20181101ListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetTimestream20181101ResumeBatchLoadTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.ResumeBatchLoadTask'),
  }),
  json: ResumeBatchLoadTaskRequestSchema,
  response: ResumeBatchLoadTaskResponseSchema,
})

export const postXAmzTargetTimestream20181101TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetTimestream20181101UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetTimestream20181101UpdateDatabaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.UpdateDatabase'),
  }),
  json: UpdateDatabaseRequestSchema,
  response: UpdateDatabaseResponseSchema,
})

export const postXAmzTargetTimestream20181101UpdateTableHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.UpdateTable'),
  }),
  json: UpdateTableRequestSchema,
  response: UpdateTableResponseSchema,
})

export const postXAmzTargetTimestream20181101WriteRecordsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Timestream_20181101.WriteRecords'),
  }),
  json: WriteRecordsRequestSchema,
  response: WriteRecordsResponseSchema,
})

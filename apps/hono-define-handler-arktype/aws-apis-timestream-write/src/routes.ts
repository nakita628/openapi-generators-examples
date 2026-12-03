import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BatchLoadTaskIdSchema = type('string')
  .and(/[A-Z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type BatchLoadTaskId = typeof BatchLoadTaskIdSchema.infer

export const CreateBatchLoadTaskResponseSchema = type({
  TaskId: type(BatchLoadTaskIdSchema).and(
    type('unknown').describe('The ID of the batch load task.'),
  ),
})

export type CreateBatchLoadTaskResponse = typeof CreateBatchLoadTaskResponseSchema.infer

export const ClientRequestTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const StringValue256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type StringValue256 = typeof StringValue256Schema.infer

export const TimeUnitSchema = type("'MILLISECONDS' | 'SECONDS' | 'MICROSECONDS' | 'NANOSECONDS'")

export type TimeUnit = typeof TimeUnitSchema.infer

export const SchemaNameSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type SchemaName = typeof SchemaNameSchema.infer

export const DimensionMappingSchema = type({
  'SourceColumn?': type(SchemaNameSchema).and(type('unknown').describe('<p/>')),
  'DestinationColumn?': type(SchemaNameSchema).and(type('unknown').describe(' ')),
}).describe('<p/>')

export type DimensionMapping = typeof DimensionMappingSchema.infer

export const DimensionMappingsSchema = type(type(DimensionMappingSchema).array()).and(
  type('unknown[] >= 1'),
)

export type DimensionMappings = typeof DimensionMappingsSchema.infer

export const ScalarMeasureValueTypeSchema = type(
  "'DOUBLE' | 'BIGINT' | 'BOOLEAN' | 'VARCHAR' | 'TIMESTAMP'",
)

export type ScalarMeasureValueType = typeof ScalarMeasureValueTypeSchema.infer

export const MultiMeasureAttributeMappingSchema = type({
  SourceColumn: type(SchemaNameSchema).and(type('unknown').describe('<p/>')),
  'TargetMultiMeasureAttributeName?': type(SchemaNameSchema).and(type('unknown').describe('<p/>')),
  'MeasureValueType?': type(ScalarMeasureValueTypeSchema).and(type('unknown').describe('<p/>')),
}).describe('<p/>')

export type MultiMeasureAttributeMapping = typeof MultiMeasureAttributeMappingSchema.infer

export const MultiMeasureAttributeMappingListSchema = type(
  type(MultiMeasureAttributeMappingSchema).array(),
).and(type('unknown[] >= 1'))

export type MultiMeasureAttributeMappingList = typeof MultiMeasureAttributeMappingListSchema.infer

export const MultiMeasureMappingsSchema = type({
  'TargetMultiMeasureName?': type(SchemaNameSchema).and(type('unknown').describe('<p/>')),
  MultiMeasureAttributeMappings: type(MultiMeasureAttributeMappingListSchema).and(
    type('unknown').describe('<p/>'),
  ),
}).describe('<p/>')

export type MultiMeasureMappings = typeof MultiMeasureMappingsSchema.infer

export const MeasureValueTypeSchema = type(
  "'DOUBLE' | 'BIGINT' | 'VARCHAR' | 'BOOLEAN' | 'TIMESTAMP' | 'MULTI'",
)

export type MeasureValueType = typeof MeasureValueTypeSchema.infer

export const MixedMeasureMappingSchema = type({
  'MeasureName?': type(SchemaNameSchema).and(type('unknown').describe('<p/>')),
  'SourceColumn?': type(SchemaNameSchema).and(type('unknown').describe('<p/>')),
  'TargetMeasureName?': type(SchemaNameSchema).and(type('unknown').describe('<p/>')),
  MeasureValueType: type(MeasureValueTypeSchema).and(type('unknown').describe('<p/>')),
  'MultiMeasureAttributeMappings?': type(MultiMeasureAttributeMappingListSchema).and(
    type('unknown').describe('<p/>'),
  ),
}).describe('<p/>')

export type MixedMeasureMapping = typeof MixedMeasureMappingSchema.infer

export const MixedMeasureMappingListSchema = type(type(MixedMeasureMappingSchema).array()).and(
  type('unknown[] >= 1'),
)

export type MixedMeasureMappingList = typeof MixedMeasureMappingListSchema.infer

export const DataModelSchema = type({
  'TimeColumn?': type(StringValue256Schema).and(
    type('unknown').describe('Source column to be mapped to time.'),
  ),
  'TimeUnit?': type(TimeUnitSchema).and(
    type('unknown').describe(
      ' The granularity of the timestamp unit. It indicates if the time value is in seconds, milliseconds, nanoseconds, or other supported values. Default is <code>MILLISECONDS</code>. ',
    ),
  ),
  DimensionMappings: type(DimensionMappingsSchema).and(
    type('unknown').describe('Source to target mappings for dimensions.'),
  ),
  'MultiMeasureMappings?': type(MultiMeasureMappingsSchema).and(
    type('unknown').describe('Source to target mappings for multi-measure records.'),
  ),
  'MixedMeasureMappings?': type(MixedMeasureMappingListSchema).and(
    type('unknown').describe('Source to target mappings for measures.'),
  ),
  'MeasureNameColumn?': type(StringValue256Schema).and(type('unknown').describe('<p/>')),
}).describe('Data model for a batch load task.')

export type DataModel = typeof DataModelSchema.infer

export const S3BucketNameSchema = type('string')
  .and(/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3ObjectKeySchema = type('string')
  .and(/[a-zA-Z0-9|!\-_*'\(\)]([a-zA-Z0-9]|[!\-_*'\(\)\/.])+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3ObjectKey = typeof S3ObjectKeySchema.infer

export const DataModelS3ConfigurationSchema = type({
  'BucketName?': type(S3BucketNameSchema).and(type('unknown').describe('<p/>')),
  'ObjectKey?': type(S3ObjectKeySchema).and(type('unknown').describe('<p/>')),
}).describe('<p/>')

export type DataModelS3Configuration = typeof DataModelS3ConfigurationSchema.infer

export const DataModelConfigurationSchema = type({
  'DataModel?': type(DataModelSchema).and(type('unknown').describe('<p/>')),
  'DataModelS3Configuration?': type(DataModelS3ConfigurationSchema).and(
    type('unknown').describe('<p/>'),
  ),
}).describe('<p/>')

export type DataModelConfiguration = typeof DataModelConfigurationSchema.infer

export const DataSourceS3ConfigurationSchema = type({
  BucketName: type(S3BucketNameSchema).and(
    type('unknown').describe('The bucket name of the customer S3 bucket.'),
  ),
  'ObjectKeyPrefix?': type(S3ObjectKeySchema).and(type('unknown').describe(' ')),
}).describe(' ')

export type DataSourceS3Configuration = typeof DataSourceS3ConfigurationSchema.infer

export const StringValue1Schema = type('string').narrow(
  (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
)

export type StringValue1 = typeof StringValue1Schema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const CsvConfigurationSchema = type({
  'ColumnSeparator?': type(StringValue1Schema).and(
    type('unknown').describe(
      "Column separator can be one of comma (','), pipe ('|), semicolon (';'), tab('/t'), or blank space (' '). ",
    ),
  ),
  'EscapeChar?': type(StringValue1Schema).and(
    type('unknown').describe('Escape character can be one of '),
  ),
  'QuoteChar?': type(StringValue1Schema).and(
    type('unknown').describe('Can be single quote (\') or double quote (").'),
  ),
  'NullValue?': type(StringValue256Schema).and(
    type('unknown').describe("Can be blank space (' ')."),
  ),
  'TrimWhiteSpace?': type(BooleanSchema).and(
    type('unknown').describe('Specifies to trim leading and trailing white space.'),
  ),
}).describe(
  'A delimited data format where the column separator can be a comma and the record separator is a newline character.',
)

export type CsvConfiguration = typeof CsvConfigurationSchema.infer

export const BatchLoadDataFormatSchema = type("'CSV'")

export type BatchLoadDataFormat = typeof BatchLoadDataFormatSchema.infer

export const DataSourceConfigurationSchema = type({
  DataSourceS3Configuration: type(DataSourceS3ConfigurationSchema).and(
    type('unknown').describe(
      'Configuration of an S3 location for a file which contains data to load.',
    ),
  ),
  'CsvConfiguration?': CsvConfigurationSchema,
  DataFormat: type(BatchLoadDataFormatSchema).and(
    type('unknown').describe('This is currently CSV.'),
  ),
}).describe('Defines configuration details about the data source.')

export type DataSourceConfiguration = typeof DataSourceConfigurationSchema.infer

export const S3ObjectKeyPrefixSchema = type('string')
  .and(/[a-zA-Z0-9|!\-_*'\(\)]([a-zA-Z0-9]|[!\-_*'\(\)\/.])+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 928 || ctx.mustBe('at most 928 characters'))

export type S3ObjectKeyPrefix = typeof S3ObjectKeyPrefixSchema.infer

export const S3EncryptionOptionSchema = type("'SSE_S3' | 'SSE_KMS'")

export type S3EncryptionOption = typeof S3EncryptionOptionSchema.infer

export const StringValue2048Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type StringValue2048 = typeof StringValue2048Schema.infer

export const ReportS3ConfigurationSchema = type({
  BucketName: type(S3BucketNameSchema).and(type('unknown').describe('<p/>')),
  'ObjectKeyPrefix?': type(S3ObjectKeyPrefixSchema).and(type('unknown').describe('<p/>')),
  'EncryptionOption?': type(S3EncryptionOptionSchema).and(type('unknown').describe('<p/>')),
  'KmsKeyId?': type(StringValue2048Schema).and(type('unknown').describe('<p/>')),
}).describe('<p/>')

export type ReportS3Configuration = typeof ReportS3ConfigurationSchema.infer

export const ReportConfigurationSchema = type({
  'ReportS3Configuration?': type(ReportS3ConfigurationSchema).and(
    type('unknown').describe(
      'Configuration of an S3 location to write error reports and events for a batch load.',
    ),
  ),
}).describe(
  'Report configuration for a batch load task. This contains details about where error reports are stored.',
)

export type ReportConfiguration = typeof ReportConfigurationSchema.infer

export const ResourceCreateAPINameSchema = type('string').and(/[a-zA-Z0-9_.-]+/)

export type ResourceCreateAPIName = typeof ResourceCreateAPINameSchema.infer

export const RecordVersionSchema = type('number.integer')

export type RecordVersion = typeof RecordVersionSchema.infer

export const CreateBatchLoadTaskRequestSchema = type({
  'ClientToken?': type(ClientRequestTokenSchema).and(type('unknown').describe('<p/>')),
  'DataModelConfiguration?': DataModelConfigurationSchema,
  DataSourceConfiguration: type(DataSourceConfigurationSchema).and(
    type('unknown').describe(
      'Defines configuration details about the data source for a batch load task.',
    ),
  ),
  ReportConfiguration: ReportConfigurationSchema,
  TargetDatabaseName: type(ResourceCreateAPINameSchema).and(
    type('unknown').describe('Target Timestream database for a batch load task.'),
  ),
  TargetTableName: type(ResourceCreateAPINameSchema).and(
    type('unknown').describe('Target Timestream table for a batch load task.'),
  ),
  'RecordVersion?': type(RecordVersionSchema).and(type('unknown').describe('<p/>')),
})

export type CreateBatchLoadTaskRequest = typeof CreateBatchLoadTaskRequestSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const InvalidEndpointExceptionSchema = type('unknown')

export type InvalidEndpointException = typeof InvalidEndpointExceptionSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const ResourceNameSchema = type('string')

export type ResourceName = typeof ResourceNameSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Date = typeof DateSchema.infer

export const DatabaseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name that uniquely identifies this database.'),
  ),
  'DatabaseName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Timestream database.'),
  ),
  'TableCount?': type(LongSchema).and(
    type('unknown').describe('The total number of tables found within a Timestream database. '),
  ),
  'KmsKeyId?': type(StringValue2048Schema).and(
    type('unknown').describe(
      'The identifier of the KMS key used to encrypt the data stored in the database.',
    ),
  ),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time when the database was created, calculated from the Unix epoch time.',
    ),
  ),
  'LastUpdatedTime?': type(DateSchema).and(
    type('unknown').describe(' The last time that this database was updated. '),
  ),
}).describe(
  'A top-level container for a table. Databases and tables are the fundamental management concepts in Amazon Timestream. All tables in a database are encrypted with the same KMS key.',
)

export type Database = typeof DatabaseSchema.infer

export const CreateDatabaseResponseSchema = type({
  'Database?': type(DatabaseSchema).and(
    type('unknown').describe('The newly created Timestream database.'),
  ),
})

export type CreateDatabaseResponse = typeof CreateDatabaseResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(' The key of the tag. Tag keys are case sensitive. '),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      ' The value of the tag. Tag values are case-sensitive and can be null. ',
    ),
  ),
}).describe(
  ' A tag is a label that you assign to a Timestream database and/or table. Each tag consists of a key and an optional value, both of which you define. With tags, you can categorize databases and/or tables, for example, by purpose, owner, or environment. ',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const CreateDatabaseRequestSchema = type({
  DatabaseName: type(ResourceCreateAPINameSchema).and(
    type('unknown').describe('The name of the Timestream database.'),
  ),
  'KmsKeyId?': type(StringValue2048Schema).and(
    type('unknown').describe(
      'The KMS key for the database. If the KMS key is not specified, the database will be encrypted with a Timestream managed KMS key located in your account. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk">Amazon Web Services managed keys</a>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(' A list of key-value pairs to label the table. '),
  ),
})

export type CreateDatabaseRequest = typeof CreateDatabaseRequestSchema.infer

export const TableStatusSchema = type("'ACTIVE' | 'DELETING' | 'RESTORING'")

export type TableStatus = typeof TableStatusSchema.infer

export const MemoryStoreRetentionPeriodInHoursSchema = type(
  'number.integer >= 1 & number.integer <= 8766',
)

export type MemoryStoreRetentionPeriodInHours = typeof MemoryStoreRetentionPeriodInHoursSchema.infer

export const MagneticStoreRetentionPeriodInDaysSchema = type(
  'number.integer >= 1 & number.integer <= 73000',
)

export type MagneticStoreRetentionPeriodInDays =
  typeof MagneticStoreRetentionPeriodInDaysSchema.infer

export const RetentionPropertiesSchema = type({
  MemoryStoreRetentionPeriodInHours: type(MemoryStoreRetentionPeriodInHoursSchema).and(
    type('unknown').describe('The duration for which data must be stored in the memory store. '),
  ),
  MagneticStoreRetentionPeriodInDays: type(MagneticStoreRetentionPeriodInDaysSchema).and(
    type('unknown').describe('The duration for which data must be stored in the magnetic store. '),
  ),
}).describe(
  'Retention properties contain the duration for which your time-series data must be stored in the magnetic store and the memory store. ',
)

export type RetentionProperties = typeof RetentionPropertiesSchema.infer

export const S3ConfigurationSchema = type({
  'BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe('The bucket name of the customer S3 bucket.'),
  ),
  'ObjectKeyPrefix?': type(S3ObjectKeyPrefixSchema).and(
    type('unknown').describe('The object key preview for the customer S3 location.'),
  ),
  'EncryptionOption?': type(S3EncryptionOptionSchema).and(
    type('unknown').describe(
      'The encryption option for the customer S3 location. Options are S3 server-side encryption with an S3 managed key or Amazon Web Services managed key.',
    ),
  ),
  'KmsKeyId?': type(StringValue2048Schema).and(
    type('unknown').describe(
      'The KMS key ID for the customer S3 location when encrypting with an Amazon Web Services managed key.',
    ),
  ),
}).describe('The configuration that specifies an S3 location.')

export type S3Configuration = typeof S3ConfigurationSchema.infer

export const MagneticStoreRejectedDataLocationSchema = type({
  'S3Configuration?': type(S3ConfigurationSchema).and(
    type('unknown').describe(
      'Configuration of an S3 location to write error reports for records rejected, asynchronously, during magnetic store writes.',
    ),
  ),
}).describe(
  'The location to write error reports for records rejected, asynchronously, during magnetic store writes.',
)

export type MagneticStoreRejectedDataLocation = typeof MagneticStoreRejectedDataLocationSchema.infer

export const MagneticStoreWritePropertiesSchema = type({
  EnableMagneticStoreWrites: type(BooleanSchema).and(
    type('unknown').describe('A flag to enable magnetic store writes.'),
  ),
  'MagneticStoreRejectedDataLocation?': type(MagneticStoreRejectedDataLocationSchema).and(
    type('unknown').describe(
      'The location to write error reports for records rejected asynchronously during magnetic store writes.',
    ),
  ),
}).describe('The set of properties on a table for configuring magnetic store writes.')

export type MagneticStoreWriteProperties = typeof MagneticStoreWritePropertiesSchema.infer

export const TableSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name that uniquely identifies this table.'),
  ),
  'TableName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Timestream table.'),
  ),
  'DatabaseName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Timestream database that contains this table.'),
  ),
  'TableStatus?': type(TableStatusSchema).and(
    type('unknown').describe(
      '<p>The current state of the table:</p> <ul> <li> <p> <code>DELETING</code> - The table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The table is ready for use.</p> </li> </ul>',
    ),
  ),
  'RetentionProperties?': type(RetentionPropertiesSchema).and(
    type('unknown').describe('The retention duration for the memory store and magnetic store.'),
  ),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The time when the Timestream table was created. '),
  ),
  'LastUpdatedTime?': type(DateSchema).and(
    type('unknown').describe('The time when the Timestream table was last updated.'),
  ),
  'MagneticStoreWriteProperties?': type(MagneticStoreWritePropertiesSchema).and(
    type('unknown').describe(
      'Contains properties to set on the table when enabling magnetic store writes.',
    ),
  ),
}).describe(
  'Represents a database table in Timestream. Tables contain one or more related time series. You can modify the retention duration of the memory store and the magnetic store for a table. ',
)

export type Table = typeof TableSchema.infer

export const CreateTableResponseSchema = type({
  'Table?': type(TableSchema).and(type('unknown').describe('The newly created Timestream table.')),
})

export type CreateTableResponse = typeof CreateTableResponseSchema.infer

export const CreateTableRequestSchema = type({
  DatabaseName: type(ResourceCreateAPINameSchema).and(
    type('unknown').describe('The name of the Timestream database.'),
  ),
  TableName: type(ResourceCreateAPINameSchema).and(
    type('unknown').describe('The name of the Timestream table.'),
  ),
  'RetentionProperties?': type(RetentionPropertiesSchema).and(
    type('unknown').describe(
      'The duration for which your time-series data must be stored in the memory store and the magnetic store.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(' A list of key-value pairs to label the table. '),
  ),
  'MagneticStoreWriteProperties?': type(MagneticStoreWritePropertiesSchema).and(
    type('unknown').describe(
      'Contains properties to set on the table when enabling magnetic store writes.',
    ),
  ),
})

export type CreateTableRequest = typeof CreateTableRequestSchema.infer

export const DeleteDatabaseRequestSchema = type({
  DatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Timestream database to be deleted.'),
  ),
})

export type DeleteDatabaseRequest = typeof DeleteDatabaseRequestSchema.infer

export const DeleteTableRequestSchema = type({
  DatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the database where the Timestream database is to be deleted.',
    ),
  ),
  TableName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Timestream table to be deleted.'),
  ),
})

export type DeleteTableRequest = typeof DeleteTableRequestSchema.infer

export const BatchLoadProgressReportSchema = type({
  'RecordsProcessed?': type(LongSchema).and(type('unknown').describe('<p/>')),
  'RecordsIngested?': type(LongSchema).and(type('unknown').describe('<p/>')),
  'ParseFailures?': type(LongSchema).and(type('unknown').describe('<p/>')),
  'RecordIngestionFailures?': type(LongSchema).and(type('unknown').describe('<p/>')),
  'FileFailures?': type(LongSchema).and(type('unknown').describe('<p/>')),
  'BytesMetered?': type(LongSchema).and(type('unknown').describe('<p/>')),
}).describe('Details about the progress of a batch load task.')

export type BatchLoadProgressReport = typeof BatchLoadProgressReportSchema.infer

export const BatchLoadStatusSchema = type(
  "'CREATED' | 'IN_PROGRESS' | 'FAILED' | 'SUCCEEDED' | 'PROGRESS_STOPPED' | 'PENDING_RESUME'",
)

export type BatchLoadStatus = typeof BatchLoadStatusSchema.infer

export const BatchLoadTaskDescriptionSchema = type({
  'TaskId?': type(BatchLoadTaskIdSchema).and(
    type('unknown').describe('The ID of the batch load task.'),
  ),
  'ErrorMessage?': type(StringValue2048Schema).and(type('unknown').describe('<p/>')),
  'DataSourceConfiguration?': type(DataSourceConfigurationSchema).and(
    type('unknown').describe('Configuration details about the data source for a batch load task.'),
  ),
  'ProgressReport?': type(BatchLoadProgressReportSchema).and(type('unknown').describe('<p/>')),
  'ReportConfiguration?': type(ReportConfigurationSchema).and(
    type('unknown').describe(
      'Report configuration for a batch load task. This contains details about where error reports are stored.',
    ),
  ),
  'DataModelConfiguration?': type(DataModelConfigurationSchema).and(
    type('unknown').describe(
      'Data model configuration for a batch load task. This contains details about where a data model for a batch load task is stored.',
    ),
  ),
  'TargetDatabaseName?': type(ResourceNameSchema).and(type('unknown').describe('<p/>')),
  'TargetTableName?': type(ResourceNameSchema).and(type('unknown').describe('<p/>')),
  'TaskStatus?': type(BatchLoadStatusSchema).and(
    type('unknown').describe('Status of the batch load task.'),
  ),
  'RecordVersion?': type(RecordVersionSchema).and(type('unknown').describe('<p/>')),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The time when the Timestream batch load task was created.'),
  ),
  'LastUpdatedTime?': type(DateSchema).and(
    type('unknown').describe('The time when the Timestream batch load task was last updated.'),
  ),
  'ResumableUntil?': type(DateSchema).and(type('unknown').describe(' ')),
}).describe('Details about a batch load task.')

export type BatchLoadTaskDescription = typeof BatchLoadTaskDescriptionSchema.infer

export const DescribeBatchLoadTaskResponseSchema = type({
  BatchLoadTaskDescription: type(BatchLoadTaskDescriptionSchema).and(
    type('unknown').describe('Description of the batch load task.'),
  ),
})

export type DescribeBatchLoadTaskResponse = typeof DescribeBatchLoadTaskResponseSchema.infer

export const DescribeBatchLoadTaskRequestSchema = type({
  TaskId: type(BatchLoadTaskIdSchema).and(
    type('unknown').describe('The ID of the batch load task.'),
  ),
})

export type DescribeBatchLoadTaskRequest = typeof DescribeBatchLoadTaskRequestSchema.infer

export const DescribeDatabaseResponseSchema = type({
  'Database?': type(DatabaseSchema).and(
    type('unknown').describe('The name of the Timestream table.'),
  ),
})

export type DescribeDatabaseResponse = typeof DescribeDatabaseResponseSchema.infer

export const DescribeDatabaseRequestSchema = type({
  DatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Timestream database.'),
  ),
})

export type DescribeDatabaseRequest = typeof DescribeDatabaseRequestSchema.infer

export const EndpointSchema = type({
  Address: type(StringSchema).and(type('unknown').describe('An endpoint address.')),
  CachePeriodInMinutes: type(LongSchema).and(
    type('unknown').describe('The TTL for the endpoint, in minutes.'),
  ),
}).describe(
  'Represents an available endpoint against which to make API calls against, as well as the TTL for that endpoint.',
)

export type Endpoint = typeof EndpointSchema.infer

export const EndpointsSchema = type(EndpointSchema).array()

export type Endpoints = typeof EndpointsSchema.infer

export const DescribeEndpointsResponseSchema = type({
  Endpoints: type(EndpointsSchema).and(
    type('unknown').describe(
      'An <code>Endpoints</code> object is returned when a <code>DescribeEndpoints</code> request is made.',
    ),
  ),
})

export type DescribeEndpointsResponse = typeof DescribeEndpointsResponseSchema.infer

export const DescribeEndpointsRequestSchema = type({})

export type DescribeEndpointsRequest = typeof DescribeEndpointsRequestSchema.infer

export const DescribeTableResponseSchema = type({
  'Table?': type(TableSchema).and(type('unknown').describe('The Timestream table.')),
})

export type DescribeTableResponse = typeof DescribeTableResponseSchema.infer

export const DescribeTableRequestSchema = type({
  DatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Timestream database.'),
  ),
  TableName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Timestream table.'),
  ),
})

export type DescribeTableRequest = typeof DescribeTableRequestSchema.infer

export const BatchLoadTaskSchema = type({
  'TaskId?': type(BatchLoadTaskIdSchema).and(
    type('unknown').describe('The ID of the batch load task.'),
  ),
  'TaskStatus?': type(BatchLoadStatusSchema).and(
    type('unknown').describe('Status of the batch load task.'),
  ),
  'DatabaseName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'Database name for the database into which a batch load task loads data.',
    ),
  ),
  'TableName?': type(ResourceNameSchema).and(
    type('unknown').describe('Table name for the table into which a batch load task loads data.'),
  ),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The time when the Timestream batch load task was created.'),
  ),
  'LastUpdatedTime?': type(DateSchema).and(
    type('unknown').describe('The time when the Timestream batch load task was last updated.'),
  ),
  'ResumableUntil?': type(DateSchema).and(type('unknown').describe(' ')),
}).describe('Details about a batch load task.')

export type BatchLoadTask = typeof BatchLoadTaskSchema.infer

export const BatchLoadTaskListSchema = type(BatchLoadTaskSchema).array()

export type BatchLoadTaskList = typeof BatchLoadTaskListSchema.infer

export const ListBatchLoadTasksResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. Provide the next ListBatchLoadTasksRequest.',
    ),
  ),
  'BatchLoadTasks?': type(BatchLoadTaskListSchema).and(
    type('unknown').describe('A list of batch load task details.'),
  ),
})

export type ListBatchLoadTasksResponse = typeof ListBatchLoadTasksResponseSchema.infer

export const PageLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type PageLimit = typeof PageLimitSchema.infer

export const ListBatchLoadTasksRequestSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
  'MaxResults?': type(PageLimitSchema).and(
    type('unknown').describe(
      'The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
    ),
  ),
  'TaskStatus?': type(BatchLoadStatusSchema).and(
    type('unknown').describe('Status of the batch load task.'),
  ),
})

export type ListBatchLoadTasksRequest = typeof ListBatchLoadTasksRequestSchema.infer

export const DatabaseListSchema = type(DatabaseSchema).array()

export type DatabaseList = typeof DatabaseListSchema.infer

export const ListDatabasesResponseSchema = type({
  'Databases?': type(DatabaseListSchema).and(type('unknown').describe('A list of database names.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token. This parameter is returned when the response is truncated.',
    ),
  ),
})

export type ListDatabasesResponse = typeof ListDatabasesResponseSchema.infer

export const PaginationLimitSchema = type('number.integer >= 1 & number.integer <= 20')

export type PaginationLimit = typeof PaginationLimitSchema.infer

export const ListDatabasesRequestSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
    ),
  ),
  'MaxResults?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
    ),
  ),
})

export type ListDatabasesRequest = typeof ListDatabasesRequestSchema.infer

export const TableListSchema = type(TableSchema).array()

export type TableList = typeof TableListSchema.infer

export const ListTablesResponseSchema = type({
  'Tables?': type(TableListSchema).and(type('unknown').describe('A list of tables.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListTablesResponse = typeof ListTablesResponseSchema.infer

export const ListTablesRequestSchema = type({
  'DatabaseName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Timestream database.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
    ),
  ),
  'MaxResults?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
    ),
  ),
})

export type ListTablesRequest = typeof ListTablesRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(' The tags currently associated with the Timestream resource. '),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      ' The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN). ',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ResumeBatchLoadTaskResponseSchema = type({})

export type ResumeBatchLoadTaskResponse = typeof ResumeBatchLoadTaskResponseSchema.infer

export const ResumeBatchLoadTaskRequestSchema = type({
  TaskId: type(BatchLoadTaskIdSchema).and(
    type('unknown').describe('The ID of the batch load task to resume.'),
  ),
})

export type ResumeBatchLoadTaskRequest = typeof ResumeBatchLoadTaskRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      ' Identifies the Timestream resource to which tags should be added. This value is an Amazon Resource Name (ARN). ',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(' The tags to be assigned to the Timestream resource. '),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      ' The Timestream resource that the tags will be removed from. This value is an Amazon Resource Name (ARN). ',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      ' A list of tags keys. Existing tags of the resource whose keys are members of this list will be removed from the Timestream resource. ',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDatabaseResponseSchema = type({ 'Database?': DatabaseSchema })

export type UpdateDatabaseResponse = typeof UpdateDatabaseResponseSchema.infer

export const UpdateDatabaseRequestSchema = type({
  DatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe(' The name of the database. '),
  ),
  KmsKeyId: type(StringValue2048Schema).and(
    type('unknown').describe(
      '<p> The identifier of the new KMS key (<code>KmsKeyId</code>) to be used to encrypt the data stored in the database. If the <code>KmsKeyId</code> currently registered with the database is the same as the <code>KmsKeyId</code> in the request, there will not be any update. </p> <p>You can specify the <code>KmsKeyId</code> using any of the following:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-1:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-1:111122223333:alias/ExampleAlias</code> </p> </li> </ul>',
    ),
  ),
})

export type UpdateDatabaseRequest = typeof UpdateDatabaseRequestSchema.infer

export const UpdateTableResponseSchema = type({
  'Table?': type(TableSchema).and(type('unknown').describe('The updated Timestream table.')),
})

export type UpdateTableResponse = typeof UpdateTableResponseSchema.infer

export const UpdateTableRequestSchema = type({
  DatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Timestream database.'),
  ),
  TableName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Timestream table.'),
  ),
  'RetentionProperties?': type(RetentionPropertiesSchema).and(
    type('unknown').describe('The retention duration of the memory store and the magnetic store.'),
  ),
  'MagneticStoreWriteProperties?': type(MagneticStoreWritePropertiesSchema).and(
    type('unknown').describe(
      'Contains properties to set on the table when enabling magnetic store writes.',
    ),
  ),
})

export type UpdateTableRequest = typeof UpdateTableRequestSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const RecordsIngestedSchema = type({
  'Total?': type(IntegerSchema).and(
    type('unknown').describe('Total count of successfully ingested records.'),
  ),
  'MemoryStore?': type(IntegerSchema).and(
    type('unknown').describe('Count of records ingested into the memory store.'),
  ),
  'MagneticStore?': type(IntegerSchema).and(
    type('unknown').describe('Count of records ingested into the magnetic store.'),
  ),
}).describe('Information on the records ingested by this request.')

export type RecordsIngested = typeof RecordsIngestedSchema.infer

export const WriteRecordsResponseSchema = type({
  'RecordsIngested?': type(RecordsIngestedSchema).and(
    type('unknown').describe('Information on the records ingested by this request.'),
  ),
})

export type WriteRecordsResponse = typeof WriteRecordsResponseSchema.infer

export const SchemaValueSchema = type('string')

export type SchemaValue = typeof SchemaValueSchema.infer

export const DimensionValueTypeSchema = type("'VARCHAR'")

export type DimensionValueType = typeof DimensionValueTypeSchema.infer

export const DimensionSchema = type({
  Name: type(SchemaNameSchema).and(
    type('unknown').describe(
      '<p> Dimension represents the metadata attributes of the time series. For example, the name and Availability Zone of an EC2 instance or the name of the manufacturer of a wind turbine are dimensions. </p> <p>For constraints on dimension names, see <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html#limits.naming">Naming Constraints</a>.</p>',
    ),
  ),
  Value: type(SchemaValueSchema).and(type('unknown').describe('The value of the dimension.')),
  'DimensionValueType?': type(DimensionValueTypeSchema).and(
    type('unknown').describe('The data type of the dimension for the time-series data point.'),
  ),
}).describe(
  'Represents the metadata attributes of the time series. For example, the name and Availability Zone of an EC2 instance or the name of the manufacturer of a wind turbine are dimensions. ',
)

export type Dimension = typeof DimensionSchema.infer

export const DimensionsSchema = type(type(DimensionSchema).array()).and(type('unknown[] <= 128'))

export type Dimensions = typeof DimensionsSchema.infer

export const MeasureValueSchema = type({
  Name: type(SchemaNameSchema).and(
    type('unknown').describe(
      '<p> The name of the MeasureValue. </p> <p> For constraints on MeasureValue names, see <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html#limits.naming"> Naming Constraints</a> in the Amazon Timestream Developer Guide.</p>',
    ),
  ),
  Value: type(StringValue2048Schema).and(
    type('unknown').describe(' The value for the MeasureValue. '),
  ),
  Type: type(MeasureValueTypeSchema).and(
    type('unknown').describe(
      'Contains the data type of the MeasureValue for the time-series data point.',
    ),
  ),
}).describe(
  '<p> Represents the data attribute of the time series. For example, the CPU utilization of an EC2 instance or the RPM of a wind turbine are measures. MeasureValue has both name and value. </p> <p> MeasureValue is only allowed for type <code>MULTI</code>. Using <code>MULTI</code> type, you can pass multiple data attributes associated with the same time series in a single record </p>',
)

export type MeasureValue = typeof MeasureValueSchema.infer

export const MeasureValuesSchema = type(MeasureValueSchema).array()

export type MeasureValues = typeof MeasureValuesSchema.infer

export const RecordSchema = type({
  'Dimensions?': type(DimensionsSchema).and(
    type('unknown').describe('Contains the list of dimensions for time-series data points.'),
  ),
  'MeasureName?': type(SchemaNameSchema).and(
    type('unknown').describe(
      'Measure represents the data attribute of the time series. For example, the CPU utilization of an EC2 instance or the RPM of a wind turbine are measures. ',
    ),
  ),
  'MeasureValue?': type(StringValue2048Schema).and(
    type('unknown').describe(' Contains the measure value for the time-series data point. '),
  ),
  'MeasureValueType?': type(MeasureValueTypeSchema).and(
    type('unknown').describe(
      ' Contains the data type of the measure value for the time-series data point. Default type is <code>DOUBLE</code>. ',
    ),
  ),
  'Time?': type(StringValue256Schema).and(
    type('unknown').describe(
      ' Contains the time at which the measure value for the data point was collected. The time value plus the unit provides the time elapsed since the epoch. For example, if the time value is <code>12345</code> and the unit is <code>ms</code>, then <code>12345 ms</code> have elapsed since the epoch. ',
    ),
  ),
  'TimeUnit?': type(TimeUnitSchema).and(
    type('unknown').describe(
      ' The granularity of the timestamp unit. It indicates if the time value is in seconds, milliseconds, nanoseconds, or other supported values. Default is <code>MILLISECONDS</code>. ',
    ),
  ),
  'Version?': type(RecordVersionSchema).and(
    type('unknown').describe(
      '<p>64-bit attribute used for record updates. Write requests for duplicate data with a higher version number will update the existing measure value and version. In cases where the measure value is the same, <code>Version</code> will still be updated. Default value is <code>1</code>.</p> <note> <p> <code>Version</code> must be <code>1</code> or greater, or you will receive a <code>ValidationException</code> error.</p> </note>',
    ),
  ),
  'MeasureValues?': type(MeasureValuesSchema).and(
    type('unknown').describe(
      '<p> Contains the list of MeasureValue for time-series data points. </p> <p> This is only allowed for type <code>MULTI</code>. For scalar values, use <code>MeasureValue</code> attribute of the record directly. </p>',
    ),
  ),
}).describe(
  '<p>Represents a time-series data point being written into Timestream. Each record contains an array of dimensions. Dimensions represent the metadata attributes of a time-series data point, such as the instance name or Availability Zone of an EC2 instance. A record also contains the measure name, which is the name of the measure being collected (for example, the CPU utilization of an EC2 instance). Additionally, a record contains the measure value and the value type, which is the data type of the measure value. Also, the record contains the timestamp of when the measure was collected and the timestamp unit, which represents the granularity of the timestamp. </p> <p> Records have a <code>Version</code> field, which is a 64-bit <code>long</code> that you can use for updating data points. Writes of a duplicate record with the same dimension, timestamp, and measure name but different measure value will only succeed if the <code>Version</code> attribute of the record in the write request is higher than that of the existing record. Timestream defaults to a <code>Version</code> of <code>1</code> for records without the <code>Version</code> field. </p>',
)

export type Record = typeof RecordSchema.infer

export const RecordsSchema = type(type(RecordSchema).array()).and(type('1 <= unknown[] <= 100'))

export type Records = typeof RecordsSchema.infer

export const WriteRecordsRequestSchema = type({
  DatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Timestream database.'),
  ),
  TableName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Timestream table.'),
  ),
  'CommonAttributes?': type(RecordSchema).and(
    type('unknown').describe(
      'A record that contains the common measure, dimension, time, and version attributes shared across all the records in the request. The measure and dimension attributes specified will be merged with the measure and dimension attributes in the records object when the data is written into Timestream. Dimensions may not overlap, or a <code>ValidationException</code> will be thrown. In other words, a record must contain dimensions with unique names. ',
    ),
  ),
  Records: type(RecordsSchema).and(
    type('unknown').describe(
      'An array of records that contain the unique measure, dimension, time, and version attributes for each time-series data point. ',
    ),
  ),
})

export type WriteRecordsRequest = typeof WriteRecordsRequestSchema.infer

export const RejectedRecordsExceptionSchema = type('unknown')

export type RejectedRecordsException = typeof RejectedRecordsExceptionSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetTimestream20181101CreateBatchLoadTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.CreateBatchLoadTask'",
    })['~standard'],
  },
  json: { '~standard': CreateBatchLoadTaskRequestSchema['~standard'] },
  response: { '~standard': CreateBatchLoadTaskResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101CreateDatabaseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.CreateDatabase'",
    })['~standard'],
  },
  json: { '~standard': CreateDatabaseRequestSchema['~standard'] },
  response: { '~standard': CreateDatabaseResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101CreateTableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.CreateTable'",
    })['~standard'],
  },
  json: { '~standard': CreateTableRequestSchema['~standard'] },
  response: { '~standard': CreateTableResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101DeleteDatabaseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.DeleteDatabase'",
    })['~standard'],
  },
  json: { '~standard': DeleteDatabaseRequestSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101DeleteTableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.DeleteTable'",
    })['~standard'],
  },
  json: { '~standard': DeleteTableRequestSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101DescribeBatchLoadTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.DescribeBatchLoadTask'",
    })['~standard'],
  },
  json: { '~standard': DescribeBatchLoadTaskRequestSchema['~standard'] },
  response: { '~standard': DescribeBatchLoadTaskResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101DescribeDatabaseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.DescribeDatabase'",
    })['~standard'],
  },
  json: { '~standard': DescribeDatabaseRequestSchema['~standard'] },
  response: { '~standard': DescribeDatabaseResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101DescribeEndpointsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.DescribeEndpoints'",
    })['~standard'],
  },
  json: { '~standard': DescribeEndpointsRequestSchema['~standard'] },
  response: { '~standard': DescribeEndpointsResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101DescribeTableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.DescribeTable'",
    })['~standard'],
  },
  json: { '~standard': DescribeTableRequestSchema['~standard'] },
  response: { '~standard': DescribeTableResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101ListBatchLoadTasksHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.ListBatchLoadTasks'",
    })['~standard'],
  },
  json: { '~standard': ListBatchLoadTasksRequestSchema['~standard'] },
  response: { '~standard': ListBatchLoadTasksResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101ListDatabasesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.ListDatabases'",
    })['~standard'],
  },
  json: { '~standard': ListDatabasesRequestSchema['~standard'] },
  response: { '~standard': ListDatabasesResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101ListTablesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.ListTables'",
    })['~standard'],
  },
  json: { '~standard': ListTablesRequestSchema['~standard'] },
  response: { '~standard': ListTablesResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101ListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101ResumeBatchLoadTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.ResumeBatchLoadTask'",
    })['~standard'],
  },
  json: { '~standard': ResumeBatchLoadTaskRequestSchema['~standard'] },
  response: { '~standard': ResumeBatchLoadTaskResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101UpdateDatabaseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.UpdateDatabase'",
    })['~standard'],
  },
  json: { '~standard': UpdateDatabaseRequestSchema['~standard'] },
  response: { '~standard': UpdateDatabaseResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101UpdateTableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.UpdateTable'",
    })['~standard'],
  },
  json: { '~standard': UpdateTableRequestSchema['~standard'] },
  response: { '~standard': UpdateTableResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101WriteRecordsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.WriteRecords'",
    })['~standard'],
  },
  json: { '~standard': WriteRecordsRequestSchema['~standard'] },
  response: { '~standard': WriteRecordsResponseSchema['~standard'] },
})

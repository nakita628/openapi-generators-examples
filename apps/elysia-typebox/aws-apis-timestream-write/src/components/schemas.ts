import { t } from 'elysia'

export const BatchLoadTaskIdSchema = t.String({ pattern: '[A-Z0-9]+', minLength: 3, maxLength: 32 })

export const CreateBatchLoadTaskResponseSchema = t.Object({
  TaskId: t.Intersect([BatchLoadTaskIdSchema, t.Unknown()]),
})

export const ClientRequestTokenSchema = t.String({ minLength: 1, maxLength: 64 })

export const StringValue256Schema = t.String({ minLength: 1, maxLength: 256 })

export const TimeUnitSchema = t.UnionEnum(
  ['MILLISECONDS', 'SECONDS', 'MICROSECONDS', 'NANOSECONDS'],
  { default: undefined },
)

export const SchemaNameSchema = t.String({ minLength: 1 })

export const DimensionMappingSchema = t.Object(
  {
    SourceColumn: t.Optional(t.Intersect([SchemaNameSchema, t.Unknown()])),
    DestinationColumn: t.Optional(t.Intersect([SchemaNameSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const DimensionMappingsSchema = t.Array(DimensionMappingSchema, { minItems: 1 })

export const ScalarMeasureValueTypeSchema = t.UnionEnum(
  ['DOUBLE', 'BIGINT', 'BOOLEAN', 'VARCHAR', 'TIMESTAMP'],
  { default: undefined },
)

export const MultiMeasureAttributeMappingSchema = t.Object(
  {
    SourceColumn: t.Intersect([SchemaNameSchema, t.Unknown()]),
    TargetMultiMeasureAttributeName: t.Optional(t.Intersect([SchemaNameSchema, t.Unknown()])),
    MeasureValueType: t.Optional(t.Intersect([ScalarMeasureValueTypeSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const MultiMeasureAttributeMappingListSchema = t.Array(MultiMeasureAttributeMappingSchema, {
  minItems: 1,
})

export const MultiMeasureMappingsSchema = t.Object(
  {
    TargetMultiMeasureName: t.Optional(t.Intersect([SchemaNameSchema, t.Unknown()])),
    MultiMeasureAttributeMappings: t.Intersect([
      MultiMeasureAttributeMappingListSchema,
      t.Unknown(),
    ]),
  },
  { description: '<p/>' },
)

export const MeasureValueTypeSchema = t.UnionEnum(
  ['DOUBLE', 'BIGINT', 'VARCHAR', 'BOOLEAN', 'TIMESTAMP', 'MULTI'],
  { default: undefined },
)

export const MixedMeasureMappingSchema = t.Object(
  {
    MeasureName: t.Optional(t.Intersect([SchemaNameSchema, t.Unknown()])),
    SourceColumn: t.Optional(t.Intersect([SchemaNameSchema, t.Unknown()])),
    TargetMeasureName: t.Optional(t.Intersect([SchemaNameSchema, t.Unknown()])),
    MeasureValueType: t.Intersect([MeasureValueTypeSchema, t.Unknown()]),
    MultiMeasureAttributeMappings: t.Optional(
      t.Intersect([MultiMeasureAttributeMappingListSchema, t.Unknown()]),
    ),
  },
  { description: '<p/>' },
)

export const MixedMeasureMappingListSchema = t.Array(MixedMeasureMappingSchema, { minItems: 1 })

export const DataModelSchema = t.Object(
  {
    TimeColumn: t.Optional(t.Intersect([StringValue256Schema, t.Unknown()])),
    TimeUnit: t.Optional(t.Intersect([TimeUnitSchema, t.Unknown()])),
    DimensionMappings: t.Intersect([DimensionMappingsSchema, t.Unknown()]),
    MultiMeasureMappings: t.Optional(t.Intersect([MultiMeasureMappingsSchema, t.Unknown()])),
    MixedMeasureMappings: t.Optional(t.Intersect([MixedMeasureMappingListSchema, t.Unknown()])),
    MeasureNameColumn: t.Optional(t.Intersect([StringValue256Schema, t.Unknown()])),
  },
  { description: 'Data model for a batch load task.' },
)

export const S3BucketNameSchema = t.String({
  pattern: '[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]',
  minLength: 3,
  maxLength: 63,
})

export const S3ObjectKeySchema = t.String({
  pattern: "[a-zA-Z0-9|!\\-_*'\\(\\)]([a-zA-Z0-9]|[!\\-_*'\\(\\)\\/.])+",
  minLength: 1,
  maxLength: 1024,
})

export const DataModelS3ConfigurationSchema = t.Object(
  {
    BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    ObjectKey: t.Optional(t.Intersect([S3ObjectKeySchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const DataModelConfigurationSchema = t.Object(
  {
    DataModel: t.Optional(t.Intersect([DataModelSchema, t.Unknown()])),
    DataModelS3Configuration: t.Optional(
      t.Intersect([DataModelS3ConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: '<p/>' },
)

export const DataSourceS3ConfigurationSchema = t.Object(
  {
    BucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    ObjectKeyPrefix: t.Optional(t.Intersect([S3ObjectKeySchema, t.Unknown()])),
  },
  { description: ' ' },
)

export const StringValue1Schema = t.String({ minLength: 1, maxLength: 1 })

export const BooleanSchema = t.Boolean()

export const CsvConfigurationSchema = t.Object(
  {
    ColumnSeparator: t.Optional(t.Intersect([StringValue1Schema, t.Unknown()])),
    EscapeChar: t.Optional(t.Intersect([StringValue1Schema, t.Unknown()])),
    QuoteChar: t.Optional(t.Intersect([StringValue1Schema, t.Unknown()])),
    NullValue: t.Optional(t.Intersect([StringValue256Schema, t.Unknown()])),
    TrimWhiteSpace: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'A delimited data format where the column separator can be a comma and the record separator is a newline character.',
  },
)

export const BatchLoadDataFormatSchema = t.Literal('CSV')

export const DataSourceConfigurationSchema = t.Object(
  {
    DataSourceS3Configuration: t.Intersect([DataSourceS3ConfigurationSchema, t.Unknown()]),
    CsvConfiguration: t.Optional(CsvConfigurationSchema),
    DataFormat: t.Intersect([BatchLoadDataFormatSchema, t.Unknown()]),
  },
  { description: 'Defines configuration details about the data source.' },
)

export const S3ObjectKeyPrefixSchema = t.String({
  pattern: "[a-zA-Z0-9|!\\-_*'\\(\\)]([a-zA-Z0-9]|[!\\-_*'\\(\\)\\/.])+",
  minLength: 1,
  maxLength: 928,
})

export const S3EncryptionOptionSchema = t.UnionEnum(['SSE_S3', 'SSE_KMS'], { default: undefined })

export const StringValue2048Schema = t.String({ minLength: 1, maxLength: 2048 })

export const ReportS3ConfigurationSchema = t.Object(
  {
    BucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    ObjectKeyPrefix: t.Optional(t.Intersect([S3ObjectKeyPrefixSchema, t.Unknown()])),
    EncryptionOption: t.Optional(t.Intersect([S3EncryptionOptionSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringValue2048Schema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const ReportConfigurationSchema = t.Object(
  { ReportS3Configuration: t.Optional(t.Intersect([ReportS3ConfigurationSchema, t.Unknown()])) },
  {
    description:
      'Report configuration for a batch load task. This contains details about where error reports are stored.',
  },
)

export const ResourceCreateAPINameSchema = t.String({ pattern: '[a-zA-Z0-9_.-]+' })

export const RecordVersionSchema = t.Integer({ maximum: 9007199254740991 })

export const CreateBatchLoadTaskRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    DataModelConfiguration: t.Optional(DataModelConfigurationSchema),
    DataSourceConfiguration: t.Intersect([DataSourceConfigurationSchema, t.Unknown()]),
    ReportConfiguration: ReportConfigurationSchema,
    TargetDatabaseName: t.Intersect([ResourceCreateAPINameSchema, t.Unknown()]),
    TargetTableName: t.Intersect([ResourceCreateAPINameSchema, t.Unknown()]),
    RecordVersion: t.Optional(t.Intersect([RecordVersionSchema, t.Unknown()])),
  },
  { title: 'CreateBatchLoadTaskRequest' },
)

export const InternalServerExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const InvalidEndpointExceptionSchema = t.Unknown()

export const StringSchema = t.String()

export const ResourceNameSchema = t.String()

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const DateSchema = t.Date()

export const DatabaseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    TableCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringValue2048Schema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'A top-level container for a table. Databases and tables are the fundamental management concepts in Amazon Timestream. All tables in a database are encrypted with the same KMS key.',
  },
)

export const CreateDatabaseResponseSchema = t.Object({
  Database: t.Optional(t.Intersect([DatabaseSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      ' A tag is a label that you assign to a Timestream database and/or table. Each tag consists of a key and an optional value, both of which you define. With tags, you can categorize databases and/or tables, for example, by purpose, owner, or environment. ',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const CreateDatabaseRequestSchema = t.Object(
  {
    DatabaseName: t.Intersect([ResourceCreateAPINameSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([StringValue2048Schema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDatabaseRequest' },
)

export const TableStatusSchema = t.UnionEnum(['ACTIVE', 'DELETING', 'RESTORING'], {
  default: undefined,
})

export const MemoryStoreRetentionPeriodInHoursSchema = t.Integer({ minimum: 1, maximum: 8766 })

export const MagneticStoreRetentionPeriodInDaysSchema = t.Integer({ minimum: 1, maximum: 73000 })

export const RetentionPropertiesSchema = t.Object(
  {
    MemoryStoreRetentionPeriodInHours: t.Intersect([
      MemoryStoreRetentionPeriodInHoursSchema,
      t.Unknown(),
    ]),
    MagneticStoreRetentionPeriodInDays: t.Intersect([
      MagneticStoreRetentionPeriodInDaysSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      'Retention properties contain the duration for which your time-series data must be stored in the magnetic store and the memory store. ',
  },
)

export const S3ConfigurationSchema = t.Object(
  {
    BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    ObjectKeyPrefix: t.Optional(t.Intersect([S3ObjectKeyPrefixSchema, t.Unknown()])),
    EncryptionOption: t.Optional(t.Intersect([S3EncryptionOptionSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringValue2048Schema, t.Unknown()])),
  },
  { description: 'The configuration that specifies an S3 location.' },
)

export const MagneticStoreRejectedDataLocationSchema = t.Object(
  { S3Configuration: t.Optional(t.Intersect([S3ConfigurationSchema, t.Unknown()])) },
  {
    description:
      'The location to write error reports for records rejected, asynchronously, during magnetic store writes.',
  },
)

export const MagneticStoreWritePropertiesSchema = t.Object(
  {
    EnableMagneticStoreWrites: t.Intersect([BooleanSchema, t.Unknown()]),
    MagneticStoreRejectedDataLocation: t.Optional(
      t.Intersect([MagneticStoreRejectedDataLocationSchema, t.Unknown()]),
    ),
  },
  { description: 'The set of properties on a table for configuring magnetic store writes.' },
)

export const TableSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    TableStatus: t.Optional(t.Intersect([TableStatusSchema, t.Unknown()])),
    RetentionProperties: t.Optional(t.Intersect([RetentionPropertiesSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    MagneticStoreWriteProperties: t.Optional(
      t.Intersect([MagneticStoreWritePropertiesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Represents a database table in Timestream. Tables contain one or more related time series. You can modify the retention duration of the memory store and the magnetic store for a table. ',
  },
)

export const CreateTableResponseSchema = t.Object({
  Table: t.Optional(t.Intersect([TableSchema, t.Unknown()])),
})

export const CreateTableRequestSchema = t.Object(
  {
    DatabaseName: t.Intersect([ResourceCreateAPINameSchema, t.Unknown()]),
    TableName: t.Intersect([ResourceCreateAPINameSchema, t.Unknown()]),
    RetentionProperties: t.Optional(t.Intersect([RetentionPropertiesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    MagneticStoreWriteProperties: t.Optional(
      t.Intersect([MagneticStoreWritePropertiesSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateTableRequest' },
)

export const DeleteDatabaseRequestSchema = t.Object(
  { DatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteDatabaseRequest' },
)

export const DeleteTableRequestSchema = t.Object(
  {
    DatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    TableName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'DeleteTableRequest' },
)

export const BatchLoadProgressReportSchema = t.Object(
  {
    RecordsProcessed: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    RecordsIngested: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ParseFailures: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    RecordIngestionFailures: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    FileFailures: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    BytesMetered: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Details about the progress of a batch load task.' },
)

export const BatchLoadStatusSchema = t.UnionEnum(
  ['CREATED', 'IN_PROGRESS', 'FAILED', 'SUCCEEDED', 'PROGRESS_STOPPED', 'PENDING_RESUME'],
  { default: undefined },
)

export const BatchLoadTaskDescriptionSchema = t.Object(
  {
    TaskId: t.Optional(t.Intersect([BatchLoadTaskIdSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringValue2048Schema, t.Unknown()])),
    DataSourceConfiguration: t.Optional(t.Intersect([DataSourceConfigurationSchema, t.Unknown()])),
    ProgressReport: t.Optional(t.Intersect([BatchLoadProgressReportSchema, t.Unknown()])),
    ReportConfiguration: t.Optional(t.Intersect([ReportConfigurationSchema, t.Unknown()])),
    DataModelConfiguration: t.Optional(t.Intersect([DataModelConfigurationSchema, t.Unknown()])),
    TargetDatabaseName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    TargetTableName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    TaskStatus: t.Optional(t.Intersect([BatchLoadStatusSchema, t.Unknown()])),
    RecordVersion: t.Optional(t.Intersect([RecordVersionSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ResumableUntil: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Details about a batch load task.' },
)

export const DescribeBatchLoadTaskResponseSchema = t.Object({
  BatchLoadTaskDescription: t.Intersect([BatchLoadTaskDescriptionSchema, t.Unknown()]),
})

export const DescribeBatchLoadTaskRequestSchema = t.Object(
  { TaskId: t.Intersect([BatchLoadTaskIdSchema, t.Unknown()]) },
  { title: 'DescribeBatchLoadTaskRequest' },
)

export const DescribeDatabaseResponseSchema = t.Object({
  Database: t.Optional(t.Intersect([DatabaseSchema, t.Unknown()])),
})

export const DescribeDatabaseRequestSchema = t.Object(
  { DatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DescribeDatabaseRequest' },
)

export const EndpointSchema = t.Object(
  {
    Address: t.Intersect([StringSchema, t.Unknown()]),
    CachePeriodInMinutes: t.Intersect([LongSchema, t.Unknown()]),
  },
  {
    description:
      'Represents an available endpoint against which to make API calls against, as well as the TTL for that endpoint.',
  },
)

export const EndpointsSchema = t.Array(EndpointSchema)

export const DescribeEndpointsResponseSchema = t.Object({
  Endpoints: t.Intersect([EndpointsSchema, t.Unknown()]),
})

export const DescribeEndpointsRequestSchema = t.Object({}, { title: 'DescribeEndpointsRequest' })

export const DescribeTableResponseSchema = t.Object({
  Table: t.Optional(t.Intersect([TableSchema, t.Unknown()])),
})

export const DescribeTableRequestSchema = t.Object(
  {
    DatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    TableName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'DescribeTableRequest' },
)

export const BatchLoadTaskSchema = t.Object(
  {
    TaskId: t.Optional(t.Intersect([BatchLoadTaskIdSchema, t.Unknown()])),
    TaskStatus: t.Optional(t.Intersect([BatchLoadStatusSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ResumableUntil: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Details about a batch load task.' },
)

export const BatchLoadTaskListSchema = t.Array(BatchLoadTaskSchema)

export const ListBatchLoadTasksResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BatchLoadTasks: t.Optional(t.Intersect([BatchLoadTaskListSchema, t.Unknown()])),
})

export const PageLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListBatchLoadTasksRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageLimitSchema, t.Unknown()])),
    TaskStatus: t.Optional(t.Intersect([BatchLoadStatusSchema, t.Unknown()])),
  },
  { title: 'ListBatchLoadTasksRequest' },
)

export const DatabaseListSchema = t.Array(DatabaseSchema)

export const ListDatabasesResponseSchema = t.Object({
  Databases: t.Optional(t.Intersect([DatabaseListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PaginationLimitSchema = t.Integer({ minimum: 1, maximum: 20 })

export const ListDatabasesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListDatabasesRequest' },
)

export const TableListSchema = t.Array(TableSchema)

export const ListTablesResponseSchema = t.Object({
  Tables: t.Optional(t.Intersect([TableListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListTablesRequestSchema = t.Object(
  {
    DatabaseName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListTablesRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const ResumeBatchLoadTaskResponseSchema = t.Object({})

export const ResumeBatchLoadTaskRequestSchema = t.Object(
  { TaskId: t.Intersect([BatchLoadTaskIdSchema, t.Unknown()]) },
  { title: 'ResumeBatchLoadTaskRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateDatabaseResponseSchema = t.Object({ Database: t.Optional(DatabaseSchema) })

export const UpdateDatabaseRequestSchema = t.Object(
  {
    DatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    KmsKeyId: t.Intersect([StringValue2048Schema, t.Unknown()]),
  },
  { title: 'UpdateDatabaseRequest' },
)

export const UpdateTableResponseSchema = t.Object({
  Table: t.Optional(t.Intersect([TableSchema, t.Unknown()])),
})

export const UpdateTableRequestSchema = t.Object(
  {
    DatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    TableName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    RetentionProperties: t.Optional(t.Intersect([RetentionPropertiesSchema, t.Unknown()])),
    MagneticStoreWriteProperties: t.Optional(
      t.Intersect([MagneticStoreWritePropertiesSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateTableRequest' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const RecordsIngestedSchema = t.Object(
  {
    Total: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MemoryStore: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MagneticStore: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Information on the records ingested by this request.' },
)

export const WriteRecordsResponseSchema = t.Object({
  RecordsIngested: t.Optional(t.Intersect([RecordsIngestedSchema, t.Unknown()])),
})

export const SchemaValueSchema = t.String()

export const DimensionValueTypeSchema = t.Literal('VARCHAR')

export const DimensionSchema = t.Object(
  {
    Name: t.Intersect([SchemaNameSchema, t.Unknown()]),
    Value: t.Intersect([SchemaValueSchema, t.Unknown()]),
    DimensionValueType: t.Optional(t.Intersect([DimensionValueTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the metadata attributes of the time series. For example, the name and Availability Zone of an EC2 instance or the name of the manufacturer of a wind turbine are dimensions. ',
  },
)

export const DimensionsSchema = t.Array(DimensionSchema, { maxItems: 128 })

export const MeasureValueSchema = t.Object(
  {
    Name: t.Intersect([SchemaNameSchema, t.Unknown()]),
    Value: t.Intersect([StringValue2048Schema, t.Unknown()]),
    Type: t.Intersect([MeasureValueTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p> Represents the data attribute of the time series. For example, the CPU utilization of an EC2 instance or the RPM of a wind turbine are measures. MeasureValue has both name and value. </p> <p> MeasureValue is only allowed for type <code>MULTI</code>. Using <code>MULTI</code> type, you can pass multiple data attributes associated with the same time series in a single record </p>',
  },
)

export const MeasureValuesSchema = t.Array(MeasureValueSchema)

export const RecordSchema = t.Object(
  {
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    MeasureName: t.Optional(t.Intersect([SchemaNameSchema, t.Unknown()])),
    MeasureValue: t.Optional(t.Intersect([StringValue2048Schema, t.Unknown()])),
    MeasureValueType: t.Optional(t.Intersect([MeasureValueTypeSchema, t.Unknown()])),
    Time: t.Optional(t.Intersect([StringValue256Schema, t.Unknown()])),
    TimeUnit: t.Optional(t.Intersect([TimeUnitSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([RecordVersionSchema, t.Unknown()])),
    MeasureValues: t.Optional(t.Intersect([MeasureValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents a time-series data point being written into Timestream. Each record contains an array of dimensions. Dimensions represent the metadata attributes of a time-series data point, such as the instance name or Availability Zone of an EC2 instance. A record also contains the measure name, which is the name of the measure being collected (for example, the CPU utilization of an EC2 instance). Additionally, a record contains the measure value and the value type, which is the data type of the measure value. Also, the record contains the timestamp of when the measure was collected and the timestamp unit, which represents the granularity of the timestamp. </p> <p> Records have a <code>Version</code> field, which is a 64-bit <code>long</code> that you can use for updating data points. Writes of a duplicate record with the same dimension, timestamp, and measure name but different measure value will only succeed if the <code>Version</code> attribute of the record in the write request is higher than that of the existing record. Timestream defaults to a <code>Version</code> of <code>1</code> for records without the <code>Version</code> field. </p>',
  },
)

export const RecordsSchema = t.Array(RecordSchema, { minItems: 1, maxItems: 100 })

export const WriteRecordsRequestSchema = t.Object(
  {
    DatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    TableName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    CommonAttributes: t.Optional(t.Intersect([RecordSchema, t.Unknown()])),
    Records: t.Intersect([RecordsSchema, t.Unknown()]),
  },
  { title: 'WriteRecordsRequest' },
)

export const RejectedRecordsExceptionSchema = t.Unknown()

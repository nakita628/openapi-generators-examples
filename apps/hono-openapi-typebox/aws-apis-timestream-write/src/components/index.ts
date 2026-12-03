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

export const BatchLoadTaskIdSchema = Type.String({
  ref: 'BatchLoadTaskId',
  pattern: '[A-Z0-9]+',
  minLength: 3,
  maxLength: 32,
})

export type BatchLoadTaskId = Static<typeof BatchLoadTaskIdSchema>

export const CreateBatchLoadTaskResponseSchema = Type.Object(
  {
    TaskId: Type.Intersect([
      BatchLoadTaskIdSchema,
      Type.Any({ description: 'The ID of the batch load task.' }),
    ]),
  },
  { ref: 'CreateBatchLoadTaskResponse' },
)

export type CreateBatchLoadTaskResponse = Static<typeof CreateBatchLoadTaskResponseSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  minLength: 1,
  maxLength: 64,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const StringValue256Schema = Type.String({
  ref: 'StringValue256',
  minLength: 1,
  maxLength: 256,
})

export type StringValue256 = Static<typeof StringValue256Schema>

export const TimeUnitSchema = Type.Union(
  [
    Type.Literal('MILLISECONDS'),
    Type.Literal('SECONDS'),
    Type.Literal('MICROSECONDS'),
    Type.Literal('NANOSECONDS'),
  ],
  { ref: 'TimeUnit' },
)

export type TimeUnit = Static<typeof TimeUnitSchema>

export const SchemaNameSchema = Type.String({ ref: 'SchemaName', minLength: 1 })

export type SchemaName = Static<typeof SchemaNameSchema>

export const DimensionMappingSchema = Type.Object(
  {
    SourceColumn: Type.Optional(
      Type.Intersect([SchemaNameSchema, Type.Any({ description: '<p/>' })]),
    ),
    DestinationColumn: Type.Optional(
      Type.Intersect([SchemaNameSchema, Type.Any({ description: ' ' })]),
    ),
  },
  { ref: 'DimensionMapping', description: '<p/>' },
)

export type DimensionMapping = Static<typeof DimensionMappingSchema>

export const DimensionMappingsSchema = Type.Array(DimensionMappingSchema, {
  ref: 'DimensionMappings',
  minItems: 1,
})

export type DimensionMappings = Static<typeof DimensionMappingsSchema>

export const ScalarMeasureValueTypeSchema = Type.Union(
  [
    Type.Literal('DOUBLE'),
    Type.Literal('BIGINT'),
    Type.Literal('BOOLEAN'),
    Type.Literal('VARCHAR'),
    Type.Literal('TIMESTAMP'),
  ],
  { ref: 'ScalarMeasureValueType' },
)

export type ScalarMeasureValueType = Static<typeof ScalarMeasureValueTypeSchema>

export const MultiMeasureAttributeMappingSchema = Type.Object(
  {
    SourceColumn: Type.Intersect([SchemaNameSchema, Type.Any({ description: '<p/>' })]),
    TargetMultiMeasureAttributeName: Type.Optional(
      Type.Intersect([SchemaNameSchema, Type.Any({ description: '<p/>' })]),
    ),
    MeasureValueType: Type.Optional(
      Type.Intersect([ScalarMeasureValueTypeSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'MultiMeasureAttributeMapping', description: '<p/>' },
)

export type MultiMeasureAttributeMapping = Static<typeof MultiMeasureAttributeMappingSchema>

export const MultiMeasureAttributeMappingListSchema = Type.Array(
  MultiMeasureAttributeMappingSchema,
  { ref: 'MultiMeasureAttributeMappingList', minItems: 1 },
)

export type MultiMeasureAttributeMappingList = Static<typeof MultiMeasureAttributeMappingListSchema>

export const MultiMeasureMappingsSchema = Type.Object(
  {
    TargetMultiMeasureName: Type.Optional(
      Type.Intersect([SchemaNameSchema, Type.Any({ description: '<p/>' })]),
    ),
    MultiMeasureAttributeMappings: Type.Intersect([
      MultiMeasureAttributeMappingListSchema,
      Type.Any({ description: '<p/>' }),
    ]),
  },
  { ref: 'MultiMeasureMappings', description: '<p/>' },
)

export type MultiMeasureMappings = Static<typeof MultiMeasureMappingsSchema>

export const MeasureValueTypeSchema = Type.Union(
  [
    Type.Literal('DOUBLE'),
    Type.Literal('BIGINT'),
    Type.Literal('VARCHAR'),
    Type.Literal('BOOLEAN'),
    Type.Literal('TIMESTAMP'),
    Type.Literal('MULTI'),
  ],
  { ref: 'MeasureValueType' },
)

export type MeasureValueType = Static<typeof MeasureValueTypeSchema>

export const MixedMeasureMappingSchema = Type.Object(
  {
    MeasureName: Type.Optional(
      Type.Intersect([SchemaNameSchema, Type.Any({ description: '<p/>' })]),
    ),
    SourceColumn: Type.Optional(
      Type.Intersect([SchemaNameSchema, Type.Any({ description: '<p/>' })]),
    ),
    TargetMeasureName: Type.Optional(
      Type.Intersect([SchemaNameSchema, Type.Any({ description: '<p/>' })]),
    ),
    MeasureValueType: Type.Intersect([MeasureValueTypeSchema, Type.Any({ description: '<p/>' })]),
    MultiMeasureAttributeMappings: Type.Optional(
      Type.Intersect([MultiMeasureAttributeMappingListSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'MixedMeasureMapping', description: '<p/>' },
)

export type MixedMeasureMapping = Static<typeof MixedMeasureMappingSchema>

export const MixedMeasureMappingListSchema = Type.Array(MixedMeasureMappingSchema, {
  ref: 'MixedMeasureMappingList',
  minItems: 1,
})

export type MixedMeasureMappingList = Static<typeof MixedMeasureMappingListSchema>

export const DataModelSchema = Type.Object(
  {
    TimeColumn: Type.Optional(
      Type.Intersect([
        StringValue256Schema,
        Type.Any({ description: 'Source column to be mapped to time.' }),
      ]),
    ),
    TimeUnit: Type.Optional(
      Type.Intersect([
        TimeUnitSchema,
        Type.Any({
          description:
            ' The granularity of the timestamp unit. It indicates if the time value is in seconds, milliseconds, nanoseconds, or other supported values. Default is <code>MILLISECONDS</code>. ',
        }),
      ]),
    ),
    DimensionMappings: Type.Intersect([
      DimensionMappingsSchema,
      Type.Any({ description: 'Source to target mappings for dimensions.' }),
    ]),
    MultiMeasureMappings: Type.Optional(
      Type.Intersect([
        MultiMeasureMappingsSchema,
        Type.Any({ description: 'Source to target mappings for multi-measure records.' }),
      ]),
    ),
    MixedMeasureMappings: Type.Optional(
      Type.Intersect([
        MixedMeasureMappingListSchema,
        Type.Any({ description: 'Source to target mappings for measures.' }),
      ]),
    ),
    MeasureNameColumn: Type.Optional(
      Type.Intersect([StringValue256Schema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'DataModel', description: 'Data model for a batch load task.' },
)

export type DataModel = Static<typeof DataModelSchema>

export const S3BucketNameSchema = Type.String({
  ref: 'S3BucketName',
  pattern: '[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]',
  minLength: 3,
  maxLength: 63,
})

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = Type.String({
  ref: 'S3ObjectKey',
  pattern: "[a-zA-Z0-9|!\\-_*'\\(\\)]([a-zA-Z0-9]|[!\\-_*'\\(\\)\\/.])+",
  minLength: 1,
  maxLength: 1024,
})

export type S3ObjectKey = Static<typeof S3ObjectKeySchema>

export const DataModelS3ConfigurationSchema = Type.Object(
  {
    BucketName: Type.Optional(
      Type.Intersect([S3BucketNameSchema, Type.Any({ description: '<p/>' })]),
    ),
    ObjectKey: Type.Optional(
      Type.Intersect([S3ObjectKeySchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'DataModelS3Configuration', description: '<p/>' },
)

export type DataModelS3Configuration = Static<typeof DataModelS3ConfigurationSchema>

export const DataModelConfigurationSchema = Type.Object(
  {
    DataModel: Type.Optional(Type.Intersect([DataModelSchema, Type.Any({ description: '<p/>' })])),
    DataModelS3Configuration: Type.Optional(
      Type.Intersect([DataModelS3ConfigurationSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'DataModelConfiguration', description: '<p/>' },
)

export type DataModelConfiguration = Static<typeof DataModelConfigurationSchema>

export const DataSourceS3ConfigurationSchema = Type.Object(
  {
    BucketName: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: 'The bucket name of the customer S3 bucket.' }),
    ]),
    ObjectKeyPrefix: Type.Optional(
      Type.Intersect([S3ObjectKeySchema, Type.Any({ description: ' ' })]),
    ),
  },
  { ref: 'DataSourceS3Configuration', description: ' ' },
)

export type DataSourceS3Configuration = Static<typeof DataSourceS3ConfigurationSchema>

export const StringValue1Schema = Type.String({ ref: 'StringValue1', minLength: 1, maxLength: 1 })

export type StringValue1 = Static<typeof StringValue1Schema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const CsvConfigurationSchema = Type.Object(
  {
    ColumnSeparator: Type.Optional(
      Type.Intersect([
        StringValue1Schema,
        Type.Any({
          description:
            "Column separator can be one of comma (','), pipe ('|), semicolon (';'), tab('/t'), or blank space (' '). ",
        }),
      ]),
    ),
    EscapeChar: Type.Optional(
      Type.Intersect([
        StringValue1Schema,
        Type.Any({ description: 'Escape character can be one of ' }),
      ]),
    ),
    QuoteChar: Type.Optional(
      Type.Intersect([
        StringValue1Schema,
        Type.Any({ description: 'Can be single quote (\') or double quote (").' }),
      ]),
    ),
    NullValue: Type.Optional(
      Type.Intersect([
        StringValue256Schema,
        Type.Any({ description: "Can be blank space (' ')." }),
      ]),
    ),
    TrimWhiteSpace: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies to trim leading and trailing white space.' }),
      ]),
    ),
  },
  {
    ref: 'CsvConfiguration',
    description:
      'A delimited data format where the column separator can be a comma and the record separator is a newline character.',
  },
)

export type CsvConfiguration = Static<typeof CsvConfigurationSchema>

export const BatchLoadDataFormatSchema = Type.Literal('CSV', { ref: 'BatchLoadDataFormat' })

export type BatchLoadDataFormat = Static<typeof BatchLoadDataFormatSchema>

export const DataSourceConfigurationSchema = Type.Object(
  {
    DataSourceS3Configuration: Type.Intersect([
      DataSourceS3ConfigurationSchema,
      Type.Any({
        description: 'Configuration of an S3 location for a file which contains data to load.',
      }),
    ]),
    CsvConfiguration: Type.Optional(CsvConfigurationSchema),
    DataFormat: Type.Intersect([
      BatchLoadDataFormatSchema,
      Type.Any({ description: 'This is currently CSV.' }),
    ]),
  },
  {
    ref: 'DataSourceConfiguration',
    description: 'Defines configuration details about the data source.',
  },
)

export type DataSourceConfiguration = Static<typeof DataSourceConfigurationSchema>

export const S3ObjectKeyPrefixSchema = Type.String({
  ref: 'S3ObjectKeyPrefix',
  pattern: "[a-zA-Z0-9|!\\-_*'\\(\\)]([a-zA-Z0-9]|[!\\-_*'\\(\\)\\/.])+",
  minLength: 1,
  maxLength: 928,
})

export type S3ObjectKeyPrefix = Static<typeof S3ObjectKeyPrefixSchema>

export const S3EncryptionOptionSchema = Type.Union(
  [Type.Literal('SSE_S3'), Type.Literal('SSE_KMS')],
  { ref: 'S3EncryptionOption' },
)

export type S3EncryptionOption = Static<typeof S3EncryptionOptionSchema>

export const StringValue2048Schema = Type.String({
  ref: 'StringValue2048',
  minLength: 1,
  maxLength: 2048,
})

export type StringValue2048 = Static<typeof StringValue2048Schema>

export const ReportS3ConfigurationSchema = Type.Object(
  {
    BucketName: Type.Intersect([S3BucketNameSchema, Type.Any({ description: '<p/>' })]),
    ObjectKeyPrefix: Type.Optional(
      Type.Intersect([S3ObjectKeyPrefixSchema, Type.Any({ description: '<p/>' })]),
    ),
    EncryptionOption: Type.Optional(
      Type.Intersect([S3EncryptionOptionSchema, Type.Any({ description: '<p/>' })]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([StringValue2048Schema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'ReportS3Configuration', description: '<p/>' },
)

export type ReportS3Configuration = Static<typeof ReportS3ConfigurationSchema>

export const ReportConfigurationSchema = Type.Object(
  {
    ReportS3Configuration: Type.Optional(
      Type.Intersect([
        ReportS3ConfigurationSchema,
        Type.Any({
          description:
            'Configuration of an S3 location to write error reports and events for a batch load.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReportConfiguration',
    description:
      'Report configuration for a batch load task. This contains details about where error reports are stored.',
  },
)

export type ReportConfiguration = Static<typeof ReportConfigurationSchema>

export const ResourceCreateAPINameSchema = Type.String({
  ref: 'ResourceCreateAPIName',
  pattern: '[a-zA-Z0-9_.-]+',
})

export type ResourceCreateAPIName = Static<typeof ResourceCreateAPINameSchema>

export const RecordVersionSchema = Type.Integer({ ref: 'RecordVersion' })

export type RecordVersion = Static<typeof RecordVersionSchema>

export const CreateBatchLoadTaskRequestSchema = Type.Object(
  {
    ClientToken: Type.Optional(
      Type.Intersect([ClientRequestTokenSchema, Type.Any({ description: '<p/>' })]),
    ),
    DataModelConfiguration: Type.Optional(DataModelConfigurationSchema),
    DataSourceConfiguration: Type.Intersect([
      DataSourceConfigurationSchema,
      Type.Any({
        description: 'Defines configuration details about the data source for a batch load task.',
      }),
    ]),
    ReportConfiguration: ReportConfigurationSchema,
    TargetDatabaseName: Type.Intersect([
      ResourceCreateAPINameSchema,
      Type.Any({ description: 'Target Timestream database for a batch load task.' }),
    ]),
    TargetTableName: Type.Intersect([
      ResourceCreateAPINameSchema,
      Type.Any({ description: 'Target Timestream table for a batch load task.' }),
    ]),
    RecordVersion: Type.Optional(
      Type.Intersect([RecordVersionSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'CreateBatchLoadTaskRequest' },
)

export type CreateBatchLoadTaskRequest = Static<typeof CreateBatchLoadTaskRequestSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const InvalidEndpointExceptionSchema = Type.Any({ ref: 'InvalidEndpointException' })

export type InvalidEndpointException = Static<typeof InvalidEndpointExceptionSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const ResourceNameSchema = Type.String({ ref: 'ResourceName' })

export type ResourceName = Static<typeof ResourceNameSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const DatabaseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name that uniquely identifies this database.',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the Timestream database.' }),
      ]),
    ),
    TableCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The total number of tables found within a Timestream database. ',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringValue2048Schema,
        Type.Any({
          description:
            'The identifier of the KMS key used to encrypt the data stored in the database.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The time when the database was created, calculated from the Unix epoch time.',
        }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' The last time that this database was updated. ' }),
      ]),
    ),
  },
  {
    ref: 'Database',
    description:
      'A top-level container for a table. Databases and tables are the fundamental management concepts in Amazon Timestream. All tables in a database are encrypted with the same KMS key.',
  },
)

export type Database = Static<typeof DatabaseSchema>

export const CreateDatabaseResponseSchema = Type.Object(
  {
    Database: Type.Optional(
      Type.Intersect([
        DatabaseSchema,
        Type.Any({ description: 'The newly created Timestream database.' }),
      ]),
    ),
  },
  { ref: 'CreateDatabaseResponse' },
)

export type CreateDatabaseResponse = Static<typeof CreateDatabaseResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: ' The key of the tag. Tag keys are case sensitive. ' }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description: ' The value of the tag. Tag values are case-sensitive and can be null. ',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      ' A tag is a label that you assign to a Timestream database and/or table. Each tag consists of a key and an optional value, both of which you define. With tags, you can categorize databases and/or tables, for example, by purpose, owner, or environment. ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const CreateDatabaseRequestSchema = Type.Object(
  {
    DatabaseName: Type.Intersect([
      ResourceCreateAPINameSchema,
      Type.Any({ description: 'The name of the Timestream database.' }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringValue2048Schema,
        Type.Any({
          description:
            'The KMS key for the database. If the KMS key is not specified, the database will be encrypted with a Timestream managed KMS key located in your account. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk">Amazon Web Services managed keys</a>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: ' A list of key-value pairs to label the table. ' }),
      ]),
    ),
  },
  { ref: 'CreateDatabaseRequest' },
)

export type CreateDatabaseRequest = Static<typeof CreateDatabaseRequestSchema>

export const TableStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('DELETING'), Type.Literal('RESTORING')],
  { ref: 'TableStatus' },
)

export type TableStatus = Static<typeof TableStatusSchema>

export const MemoryStoreRetentionPeriodInHoursSchema = Type.Integer({
  ref: 'MemoryStoreRetentionPeriodInHours',
  minimum: 1,
  maximum: 8766,
})

export type MemoryStoreRetentionPeriodInHours = Static<
  typeof MemoryStoreRetentionPeriodInHoursSchema
>

export const MagneticStoreRetentionPeriodInDaysSchema = Type.Integer({
  ref: 'MagneticStoreRetentionPeriodInDays',
  minimum: 1,
  maximum: 73000,
})

export type MagneticStoreRetentionPeriodInDays = Static<
  typeof MagneticStoreRetentionPeriodInDaysSchema
>

export const RetentionPropertiesSchema = Type.Object(
  {
    MemoryStoreRetentionPeriodInHours: Type.Intersect([
      MemoryStoreRetentionPeriodInHoursSchema,
      Type.Any({ description: 'The duration for which data must be stored in the memory store. ' }),
    ]),
    MagneticStoreRetentionPeriodInDays: Type.Intersect([
      MagneticStoreRetentionPeriodInDaysSchema,
      Type.Any({
        description: 'The duration for which data must be stored in the magnetic store. ',
      }),
    ]),
  },
  {
    ref: 'RetentionProperties',
    description:
      'Retention properties contain the duration for which your time-series data must be stored in the magnetic store and the memory store. ',
  },
)

export type RetentionProperties = Static<typeof RetentionPropertiesSchema>

export const S3ConfigurationSchema = Type.Object(
  {
    BucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({ description: 'The bucket name of the customer S3 bucket.' }),
      ]),
    ),
    ObjectKeyPrefix: Type.Optional(
      Type.Intersect([
        S3ObjectKeyPrefixSchema,
        Type.Any({ description: 'The object key preview for the customer S3 location.' }),
      ]),
    ),
    EncryptionOption: Type.Optional(
      Type.Intersect([
        S3EncryptionOptionSchema,
        Type.Any({
          description:
            'The encryption option for the customer S3 location. Options are S3 server-side encryption with an S3 managed key or Amazon Web Services managed key.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringValue2048Schema,
        Type.Any({
          description:
            'The KMS key ID for the customer S3 location when encrypting with an Amazon Web Services managed key.',
        }),
      ]),
    ),
  },
  { ref: 'S3Configuration', description: 'The configuration that specifies an S3 location.' },
)

export type S3Configuration = Static<typeof S3ConfigurationSchema>

export const MagneticStoreRejectedDataLocationSchema = Type.Object(
  {
    S3Configuration: Type.Optional(
      Type.Intersect([
        S3ConfigurationSchema,
        Type.Any({
          description:
            'Configuration of an S3 location to write error reports for records rejected, asynchronously, during magnetic store writes.',
        }),
      ]),
    ),
  },
  {
    ref: 'MagneticStoreRejectedDataLocation',
    description:
      'The location to write error reports for records rejected, asynchronously, during magnetic store writes.',
  },
)

export type MagneticStoreRejectedDataLocation = Static<
  typeof MagneticStoreRejectedDataLocationSchema
>

export const MagneticStoreWritePropertiesSchema = Type.Object(
  {
    EnableMagneticStoreWrites: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'A flag to enable magnetic store writes.' }),
    ]),
    MagneticStoreRejectedDataLocation: Type.Optional(
      Type.Intersect([
        MagneticStoreRejectedDataLocationSchema,
        Type.Any({
          description:
            'The location to write error reports for records rejected asynchronously during magnetic store writes.',
        }),
      ]),
    ),
  },
  {
    ref: 'MagneticStoreWriteProperties',
    description: 'The set of properties on a table for configuring magnetic store writes.',
  },
)

export type MagneticStoreWriteProperties = Static<typeof MagneticStoreWritePropertiesSchema>

export const TableSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name that uniquely identifies this table.' }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the Timestream table.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the Timestream database that contains this table.' }),
      ]),
    ),
    TableStatus: Type.Optional(
      Type.Intersect([
        TableStatusSchema,
        Type.Any({
          description:
            '<p>The current state of the table:</p> <ul> <li> <p> <code>DELETING</code> - The table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The table is ready for use.</p> </li> </ul>',
        }),
      ]),
    ),
    RetentionProperties: Type.Optional(
      Type.Intersect([
        RetentionPropertiesSchema,
        Type.Any({
          description: 'The retention duration for the memory store and magnetic store.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when the Timestream table was created. ' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when the Timestream table was last updated.' }),
      ]),
    ),
    MagneticStoreWriteProperties: Type.Optional(
      Type.Intersect([
        MagneticStoreWritePropertiesSchema,
        Type.Any({
          description:
            'Contains properties to set on the table when enabling magnetic store writes.',
        }),
      ]),
    ),
  },
  {
    ref: 'Table',
    description:
      'Represents a database table in Timestream. Tables contain one or more related time series. You can modify the retention duration of the memory store and the magnetic store for a table. ',
  },
)

export type Table = Static<typeof TableSchema>

export const CreateTableResponseSchema = Type.Object(
  {
    Table: Type.Optional(
      Type.Intersect([
        TableSchema,
        Type.Any({ description: 'The newly created Timestream table.' }),
      ]),
    ),
  },
  { ref: 'CreateTableResponse' },
)

export type CreateTableResponse = Static<typeof CreateTableResponseSchema>

export const CreateTableRequestSchema = Type.Object(
  {
    DatabaseName: Type.Intersect([
      ResourceCreateAPINameSchema,
      Type.Any({ description: 'The name of the Timestream database.' }),
    ]),
    TableName: Type.Intersect([
      ResourceCreateAPINameSchema,
      Type.Any({ description: 'The name of the Timestream table.' }),
    ]),
    RetentionProperties: Type.Optional(
      Type.Intersect([
        RetentionPropertiesSchema,
        Type.Any({
          description:
            'The duration for which your time-series data must be stored in the memory store and the magnetic store.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: ' A list of key-value pairs to label the table. ' }),
      ]),
    ),
    MagneticStoreWriteProperties: Type.Optional(
      Type.Intersect([
        MagneticStoreWritePropertiesSchema,
        Type.Any({
          description:
            'Contains properties to set on the table when enabling magnetic store writes.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTableRequest' },
)

export type CreateTableRequest = Static<typeof CreateTableRequestSchema>

export const DeleteDatabaseRequestSchema = Type.Object(
  {
    DatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Timestream database to be deleted.' }),
    ]),
  },
  { ref: 'DeleteDatabaseRequest' },
)

export type DeleteDatabaseRequest = Static<typeof DeleteDatabaseRequestSchema>

export const DeleteTableRequestSchema = Type.Object(
  {
    DatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the database where the Timestream database is to be deleted.',
      }),
    ]),
    TableName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Timestream table to be deleted.' }),
    ]),
  },
  { ref: 'DeleteTableRequest' },
)

export type DeleteTableRequest = Static<typeof DeleteTableRequestSchema>

export const BatchLoadProgressReportSchema = Type.Object(
  {
    RecordsProcessed: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: '<p/>' })]),
    ),
    RecordsIngested: Type.Optional(Type.Intersect([LongSchema, Type.Any({ description: '<p/>' })])),
    ParseFailures: Type.Optional(Type.Intersect([LongSchema, Type.Any({ description: '<p/>' })])),
    RecordIngestionFailures: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: '<p/>' })]),
    ),
    FileFailures: Type.Optional(Type.Intersect([LongSchema, Type.Any({ description: '<p/>' })])),
    BytesMetered: Type.Optional(Type.Intersect([LongSchema, Type.Any({ description: '<p/>' })])),
  },
  {
    ref: 'BatchLoadProgressReport',
    description: 'Details about the progress of a batch load task.',
  },
)

export type BatchLoadProgressReport = Static<typeof BatchLoadProgressReportSchema>

export const BatchLoadStatusSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('FAILED'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('PROGRESS_STOPPED'),
    Type.Literal('PENDING_RESUME'),
  ],
  { ref: 'BatchLoadStatus' },
)

export type BatchLoadStatus = Static<typeof BatchLoadStatusSchema>

export const BatchLoadTaskDescriptionSchema = Type.Object(
  {
    TaskId: Type.Optional(
      Type.Intersect([
        BatchLoadTaskIdSchema,
        Type.Any({ description: 'The ID of the batch load task.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([StringValue2048Schema, Type.Any({ description: '<p/>' })]),
    ),
    DataSourceConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceConfigurationSchema,
        Type.Any({
          description: 'Configuration details about the data source for a batch load task.',
        }),
      ]),
    ),
    ProgressReport: Type.Optional(
      Type.Intersect([BatchLoadProgressReportSchema, Type.Any({ description: '<p/>' })]),
    ),
    ReportConfiguration: Type.Optional(
      Type.Intersect([
        ReportConfigurationSchema,
        Type.Any({
          description:
            'Report configuration for a batch load task. This contains details about where error reports are stored.',
        }),
      ]),
    ),
    DataModelConfiguration: Type.Optional(
      Type.Intersect([
        DataModelConfigurationSchema,
        Type.Any({
          description:
            'Data model configuration for a batch load task. This contains details about where a data model for a batch load task is stored.',
        }),
      ]),
    ),
    TargetDatabaseName: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: '<p/>' })]),
    ),
    TargetTableName: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: '<p/>' })]),
    ),
    TaskStatus: Type.Optional(
      Type.Intersect([
        BatchLoadStatusSchema,
        Type.Any({ description: 'Status of the batch load task.' }),
      ]),
    ),
    RecordVersion: Type.Optional(
      Type.Intersect([RecordVersionSchema, Type.Any({ description: '<p/>' })]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when the Timestream batch load task was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when the Timestream batch load task was last updated.' }),
      ]),
    ),
    ResumableUntil: Type.Optional(Type.Intersect([DateSchema, Type.Any({ description: ' ' })])),
  },
  { ref: 'BatchLoadTaskDescription', description: 'Details about a batch load task.' },
)

export type BatchLoadTaskDescription = Static<typeof BatchLoadTaskDescriptionSchema>

export const DescribeBatchLoadTaskResponseSchema = Type.Object(
  {
    BatchLoadTaskDescription: Type.Intersect([
      BatchLoadTaskDescriptionSchema,
      Type.Any({ description: 'Description of the batch load task.' }),
    ]),
  },
  { ref: 'DescribeBatchLoadTaskResponse' },
)

export type DescribeBatchLoadTaskResponse = Static<typeof DescribeBatchLoadTaskResponseSchema>

export const DescribeBatchLoadTaskRequestSchema = Type.Object(
  {
    TaskId: Type.Intersect([
      BatchLoadTaskIdSchema,
      Type.Any({ description: 'The ID of the batch load task.' }),
    ]),
  },
  { ref: 'DescribeBatchLoadTaskRequest' },
)

export type DescribeBatchLoadTaskRequest = Static<typeof DescribeBatchLoadTaskRequestSchema>

export const DescribeDatabaseResponseSchema = Type.Object(
  {
    Database: Type.Optional(
      Type.Intersect([
        DatabaseSchema,
        Type.Any({ description: 'The name of the Timestream table.' }),
      ]),
    ),
  },
  { ref: 'DescribeDatabaseResponse' },
)

export type DescribeDatabaseResponse = Static<typeof DescribeDatabaseResponseSchema>

export const DescribeDatabaseRequestSchema = Type.Object(
  {
    DatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Timestream database.' }),
    ]),
  },
  { ref: 'DescribeDatabaseRequest' },
)

export type DescribeDatabaseRequest = Static<typeof DescribeDatabaseRequestSchema>

export const EndpointSchema = Type.Object(
  {
    Address: Type.Intersect([StringSchema, Type.Any({ description: 'An endpoint address.' })]),
    CachePeriodInMinutes: Type.Intersect([
      LongSchema,
      Type.Any({ description: 'The TTL for the endpoint, in minutes.' }),
    ]),
  },
  {
    ref: 'Endpoint',
    description:
      'Represents an available endpoint against which to make API calls against, as well as the TTL for that endpoint.',
  },
)

export type Endpoint = Static<typeof EndpointSchema>

export const EndpointsSchema = Type.Array(EndpointSchema, { ref: 'Endpoints' })

export type Endpoints = Static<typeof EndpointsSchema>

export const DescribeEndpointsResponseSchema = Type.Object(
  {
    Endpoints: Type.Intersect([
      EndpointsSchema,
      Type.Any({
        description:
          'An <code>Endpoints</code> object is returned when a <code>DescribeEndpoints</code> request is made.',
      }),
    ]),
  },
  { ref: 'DescribeEndpointsResponse' },
)

export type DescribeEndpointsResponse = Static<typeof DescribeEndpointsResponseSchema>

export const DescribeEndpointsRequestSchema = Type.Object({}, { ref: 'DescribeEndpointsRequest' })

export type DescribeEndpointsRequest = Static<typeof DescribeEndpointsRequestSchema>

export const DescribeTableResponseSchema = Type.Object(
  {
    Table: Type.Optional(
      Type.Intersect([TableSchema, Type.Any({ description: 'The Timestream table.' })]),
    ),
  },
  { ref: 'DescribeTableResponse' },
)

export type DescribeTableResponse = Static<typeof DescribeTableResponseSchema>

export const DescribeTableRequestSchema = Type.Object(
  {
    DatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Timestream database.' }),
    ]),
    TableName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Timestream table.' }),
    ]),
  },
  { ref: 'DescribeTableRequest' },
)

export type DescribeTableRequest = Static<typeof DescribeTableRequestSchema>

export const BatchLoadTaskSchema = Type.Object(
  {
    TaskId: Type.Optional(
      Type.Intersect([
        BatchLoadTaskIdSchema,
        Type.Any({ description: 'The ID of the batch load task.' }),
      ]),
    ),
    TaskStatus: Type.Optional(
      Type.Intersect([
        BatchLoadStatusSchema,
        Type.Any({ description: 'Status of the batch load task.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'Database name for the database into which a batch load task loads data.',
        }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'Table name for the table into which a batch load task loads data.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when the Timestream batch load task was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when the Timestream batch load task was last updated.' }),
      ]),
    ),
    ResumableUntil: Type.Optional(Type.Intersect([DateSchema, Type.Any({ description: ' ' })])),
  },
  { ref: 'BatchLoadTask', description: 'Details about a batch load task.' },
)

export type BatchLoadTask = Static<typeof BatchLoadTaskSchema>

export const BatchLoadTaskListSchema = Type.Array(BatchLoadTaskSchema, { ref: 'BatchLoadTaskList' })

export type BatchLoadTaskList = Static<typeof BatchLoadTaskListSchema>

export const ListBatchLoadTasksResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. Provide the next ListBatchLoadTasksRequest.',
        }),
      ]),
    ),
    BatchLoadTasks: Type.Optional(
      Type.Intersect([
        BatchLoadTaskListSchema,
        Type.Any({ description: 'A list of batch load task details.' }),
      ]),
    ),
  },
  { ref: 'ListBatchLoadTasksResponse' },
)

export type ListBatchLoadTasksResponse = Static<typeof ListBatchLoadTasksResponseSchema>

export const PageLimitSchema = Type.Integer({ ref: 'PageLimit', minimum: 1, maximum: 100 })

export type PageLimit = Static<typeof PageLimitSchema>

export const ListBatchLoadTasksRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageLimitSchema,
        Type.Any({
          description:
            'The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
        }),
      ]),
    ),
    TaskStatus: Type.Optional(
      Type.Intersect([
        BatchLoadStatusSchema,
        Type.Any({ description: 'Status of the batch load task.' }),
      ]),
    ),
  },
  { ref: 'ListBatchLoadTasksRequest' },
)

export type ListBatchLoadTasksRequest = Static<typeof ListBatchLoadTasksRequestSchema>

export const DatabaseListSchema = Type.Array(DatabaseSchema, { ref: 'DatabaseList' })

export type DatabaseList = Static<typeof DatabaseListSchema>

export const ListDatabasesResponseSchema = Type.Object(
  {
    Databases: Type.Optional(
      Type.Intersect([DatabaseListSchema, Type.Any({ description: 'A list of database names.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination token. This parameter is returned when the response is truncated.',
        }),
      ]),
    ),
  },
  { ref: 'ListDatabasesResponse' },
)

export type ListDatabasesResponse = Static<typeof ListDatabasesResponseSchema>

export const PaginationLimitSchema = Type.Integer({
  ref: 'PaginationLimit',
  minimum: 1,
  maximum: 20,
})

export type PaginationLimit = Static<typeof PaginationLimitSchema>

export const ListDatabasesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination token. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationLimitSchema,
        Type.Any({
          description:
            'The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
        }),
      ]),
    ),
  },
  { ref: 'ListDatabasesRequest' },
)

export type ListDatabasesRequest = Static<typeof ListDatabasesRequestSchema>

export const TableListSchema = Type.Array(TableSchema, { ref: 'TableList' })

export type TableList = Static<typeof TableListSchema>

export const ListTablesResponseSchema = Type.Object(
  {
    Tables: Type.Optional(
      Type.Intersect([TableListSchema, Type.Any({ description: 'A list of tables.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListTablesResponse' },
)

export type ListTablesResponse = Static<typeof ListTablesResponseSchema>

export const ListTablesRequestSchema = Type.Object(
  {
    DatabaseName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the Timestream database.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination token. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationLimitSchema,
        Type.Any({
          description:
            'The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.',
        }),
      ]),
    ),
  },
  { ref: 'ListTablesRequest' },
)

export type ListTablesRequest = Static<typeof ListTablesRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: ' The tags currently associated with the Timestream resource. ' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          ' The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN). ',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ResumeBatchLoadTaskResponseSchema = Type.Object(
  {},
  { ref: 'ResumeBatchLoadTaskResponse' },
)

export type ResumeBatchLoadTaskResponse = Static<typeof ResumeBatchLoadTaskResponseSchema>

export const ResumeBatchLoadTaskRequestSchema = Type.Object(
  {
    TaskId: Type.Intersect([
      BatchLoadTaskIdSchema,
      Type.Any({ description: 'The ID of the batch load task to resume.' }),
    ]),
  },
  { ref: 'ResumeBatchLoadTaskRequest' },
)

export type ResumeBatchLoadTaskRequest = Static<typeof ResumeBatchLoadTaskRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          ' Identifies the Timestream resource to which tags should be added. This value is an Amazon Resource Name (ARN). ',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: ' The tags to be assigned to the Timestream resource. ' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          ' The Timestream resource that the tags will be removed from. This value is an Amazon Resource Name (ARN). ',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          ' A list of tags keys. Existing tags of the resource whose keys are members of this list will be removed from the Timestream resource. ',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDatabaseResponseSchema = Type.Object(
  { Database: Type.Optional(DatabaseSchema) },
  { ref: 'UpdateDatabaseResponse' },
)

export type UpdateDatabaseResponse = Static<typeof UpdateDatabaseResponseSchema>

export const UpdateDatabaseRequestSchema = Type.Object(
  {
    DatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: ' The name of the database. ' }),
    ]),
    KmsKeyId: Type.Intersect([
      StringValue2048Schema,
      Type.Any({
        description:
          '<p> The identifier of the new KMS key (<code>KmsKeyId</code>) to be used to encrypt the data stored in the database. If the <code>KmsKeyId</code> currently registered with the database is the same as the <code>KmsKeyId</code> in the request, there will not be any update. </p> <p>You can specify the <code>KmsKeyId</code> using any of the following:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-1:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-1:111122223333:alias/ExampleAlias</code> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'UpdateDatabaseRequest' },
)

export type UpdateDatabaseRequest = Static<typeof UpdateDatabaseRequestSchema>

export const UpdateTableResponseSchema = Type.Object(
  {
    Table: Type.Optional(
      Type.Intersect([TableSchema, Type.Any({ description: 'The updated Timestream table.' })]),
    ),
  },
  { ref: 'UpdateTableResponse' },
)

export type UpdateTableResponse = Static<typeof UpdateTableResponseSchema>

export const UpdateTableRequestSchema = Type.Object(
  {
    DatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Timestream database.' }),
    ]),
    TableName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Timestream table.' }),
    ]),
    RetentionProperties: Type.Optional(
      Type.Intersect([
        RetentionPropertiesSchema,
        Type.Any({
          description: 'The retention duration of the memory store and the magnetic store.',
        }),
      ]),
    ),
    MagneticStoreWriteProperties: Type.Optional(
      Type.Intersect([
        MagneticStoreWritePropertiesSchema,
        Type.Any({
          description:
            'Contains properties to set on the table when enabling magnetic store writes.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateTableRequest' },
)

export type UpdateTableRequest = Static<typeof UpdateTableRequestSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const RecordsIngestedSchema = Type.Object(
  {
    Total: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Total count of successfully ingested records.' }),
      ]),
    ),
    MemoryStore: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Count of records ingested into the memory store.' }),
      ]),
    ),
    MagneticStore: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Count of records ingested into the magnetic store.' }),
      ]),
    ),
  },
  { ref: 'RecordsIngested', description: 'Information on the records ingested by this request.' },
)

export type RecordsIngested = Static<typeof RecordsIngestedSchema>

export const WriteRecordsResponseSchema = Type.Object(
  {
    RecordsIngested: Type.Optional(
      Type.Intersect([
        RecordsIngestedSchema,
        Type.Any({ description: 'Information on the records ingested by this request.' }),
      ]),
    ),
  },
  { ref: 'WriteRecordsResponse' },
)

export type WriteRecordsResponse = Static<typeof WriteRecordsResponseSchema>

export const SchemaValueSchema = Type.String({ ref: 'SchemaValue' })

export type SchemaValue = Static<typeof SchemaValueSchema>

export const DimensionValueTypeSchema = Type.Literal('VARCHAR', { ref: 'DimensionValueType' })

export type DimensionValueType = Static<typeof DimensionValueTypeSchema>

export const DimensionSchema = Type.Object(
  {
    Name: Type.Intersect([
      SchemaNameSchema,
      Type.Any({
        description:
          '<p> Dimension represents the metadata attributes of the time series. For example, the name and Availability Zone of an EC2 instance or the name of the manufacturer of a wind turbine are dimensions. </p> <p>For constraints on dimension names, see <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html#limits.naming">Naming Constraints</a>.</p>',
      }),
    ]),
    Value: Type.Intersect([
      SchemaValueSchema,
      Type.Any({ description: 'The value of the dimension.' }),
    ]),
    DimensionValueType: Type.Optional(
      Type.Intersect([
        DimensionValueTypeSchema,
        Type.Any({ description: 'The data type of the dimension for the time-series data point.' }),
      ]),
    ),
  },
  {
    ref: 'Dimension',
    description:
      'Represents the metadata attributes of the time series. For example, the name and Availability Zone of an EC2 instance or the name of the manufacturer of a wind turbine are dimensions. ',
  },
)

export type Dimension = Static<typeof DimensionSchema>

export const DimensionsSchema = Type.Array(DimensionSchema, { ref: 'Dimensions', maxItems: 128 })

export type Dimensions = Static<typeof DimensionsSchema>

export const MeasureValueSchema = Type.Object(
  {
    Name: Type.Intersect([
      SchemaNameSchema,
      Type.Any({
        description:
          '<p> The name of the MeasureValue. </p> <p> For constraints on MeasureValue names, see <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html#limits.naming"> Naming Constraints</a> in the Amazon Timestream Developer Guide.</p>',
      }),
    ]),
    Value: Type.Intersect([
      StringValue2048Schema,
      Type.Any({ description: ' The value for the MeasureValue. ' }),
    ]),
    Type: Type.Intersect([
      MeasureValueTypeSchema,
      Type.Any({
        description: 'Contains the data type of the MeasureValue for the time-series data point.',
      }),
    ]),
  },
  {
    ref: 'MeasureValue',
    description:
      '<p> Represents the data attribute of the time series. For example, the CPU utilization of an EC2 instance or the RPM of a wind turbine are measures. MeasureValue has both name and value. </p> <p> MeasureValue is only allowed for type <code>MULTI</code>. Using <code>MULTI</code> type, you can pass multiple data attributes associated with the same time series in a single record </p>',
  },
)

export type MeasureValue = Static<typeof MeasureValueSchema>

export const MeasureValuesSchema = Type.Array(MeasureValueSchema, { ref: 'MeasureValues' })

export type MeasureValues = Static<typeof MeasureValuesSchema>

export const RecordSchema = Type.Object(
  {
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({ description: 'Contains the list of dimensions for time-series data points.' }),
      ]),
    ),
    MeasureName: Type.Optional(
      Type.Intersect([
        SchemaNameSchema,
        Type.Any({
          description:
            'Measure represents the data attribute of the time series. For example, the CPU utilization of an EC2 instance or the RPM of a wind turbine are measures. ',
        }),
      ]),
    ),
    MeasureValue: Type.Optional(
      Type.Intersect([
        StringValue2048Schema,
        Type.Any({ description: ' Contains the measure value for the time-series data point. ' }),
      ]),
    ),
    MeasureValueType: Type.Optional(
      Type.Intersect([
        MeasureValueTypeSchema,
        Type.Any({
          description:
            ' Contains the data type of the measure value for the time-series data point. Default type is <code>DOUBLE</code>. ',
        }),
      ]),
    ),
    Time: Type.Optional(
      Type.Intersect([
        StringValue256Schema,
        Type.Any({
          description:
            ' Contains the time at which the measure value for the data point was collected. The time value plus the unit provides the time elapsed since the epoch. For example, if the time value is <code>12345</code> and the unit is <code>ms</code>, then <code>12345 ms</code> have elapsed since the epoch. ',
        }),
      ]),
    ),
    TimeUnit: Type.Optional(
      Type.Intersect([
        TimeUnitSchema,
        Type.Any({
          description:
            ' The granularity of the timestamp unit. It indicates if the time value is in seconds, milliseconds, nanoseconds, or other supported values. Default is <code>MILLISECONDS</code>. ',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        RecordVersionSchema,
        Type.Any({
          description:
            '<p>64-bit attribute used for record updates. Write requests for duplicate data with a higher version number will update the existing measure value and version. In cases where the measure value is the same, <code>Version</code> will still be updated. Default value is <code>1</code>.</p> <note> <p> <code>Version</code> must be <code>1</code> or greater, or you will receive a <code>ValidationException</code> error.</p> </note>',
        }),
      ]),
    ),
    MeasureValues: Type.Optional(
      Type.Intersect([
        MeasureValuesSchema,
        Type.Any({
          description:
            '<p> Contains the list of MeasureValue for time-series data points. </p> <p> This is only allowed for type <code>MULTI</code>. For scalar values, use <code>MeasureValue</code> attribute of the record directly. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Record',
    description:
      '<p>Represents a time-series data point being written into Timestream. Each record contains an array of dimensions. Dimensions represent the metadata attributes of a time-series data point, such as the instance name or Availability Zone of an EC2 instance. A record also contains the measure name, which is the name of the measure being collected (for example, the CPU utilization of an EC2 instance). Additionally, a record contains the measure value and the value type, which is the data type of the measure value. Also, the record contains the timestamp of when the measure was collected and the timestamp unit, which represents the granularity of the timestamp. </p> <p> Records have a <code>Version</code> field, which is a 64-bit <code>long</code> that you can use for updating data points. Writes of a duplicate record with the same dimension, timestamp, and measure name but different measure value will only succeed if the <code>Version</code> attribute of the record in the write request is higher than that of the existing record. Timestream defaults to a <code>Version</code> of <code>1</code> for records without the <code>Version</code> field. </p>',
  },
)

export type Record = Static<typeof RecordSchema>

export const RecordsSchema = Type.Array(RecordSchema, {
  ref: 'Records',
  minItems: 1,
  maxItems: 100,
})

export type Records = Static<typeof RecordsSchema>

export const WriteRecordsRequestSchema = Type.Object(
  {
    DatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Timestream database.' }),
    ]),
    TableName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Timestream table.' }),
    ]),
    CommonAttributes: Type.Optional(
      Type.Intersect([
        RecordSchema,
        Type.Any({
          description:
            'A record that contains the common measure, dimension, time, and version attributes shared across all the records in the request. The measure and dimension attributes specified will be merged with the measure and dimension attributes in the records object when the data is written into Timestream. Dimensions may not overlap, or a <code>ValidationException</code> will be thrown. In other words, a record must contain dimensions with unique names. ',
        }),
      ]),
    ),
    Records: Type.Intersect([
      RecordsSchema,
      Type.Any({
        description:
          'An array of records that contain the unique measure, dimension, time, and version attributes for each time-series data point. ',
      }),
    ]),
  },
  { ref: 'WriteRecordsRequest' },
)

export type WriteRecordsRequest = Static<typeof WriteRecordsRequestSchema>

export const RejectedRecordsExceptionSchema = Type.Any({ ref: 'RejectedRecordsException' })

export type RejectedRecordsException = Static<typeof RejectedRecordsExceptionSchema>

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

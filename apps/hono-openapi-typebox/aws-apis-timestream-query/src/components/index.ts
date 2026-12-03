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

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const CancelQueryResponseSchema = Type.Object(
  {
    CancellationMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' A <code>CancellationMessage</code> is returned when a <code>CancelQuery</code> request for the query specified by <code>QueryId</code> has already been issued. ',
        }),
      ]),
    ),
  },
  { ref: 'CancelQueryResponse' },
)

export type CancelQueryResponse = Static<typeof CancelQueryResponseSchema>

export const QueryIdSchema = Type.String({
  ref: 'QueryId',
  pattern: '[a-zA-Z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export type QueryId = Static<typeof QueryIdSchema>

export const CancelQueryRequestSchema = Type.Object(
  {
    QueryId: Type.Intersect([
      QueryIdSchema,
      Type.Any({
        description:
          ' The ID of the query that needs to be cancelled. <code>QueryID</code> is returned as part of the query result. ',
      }),
    ]),
  },
  { ref: 'CancelQueryRequest' },
)

export type CancelQueryRequest = Static<typeof CancelQueryRequestSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InvalidEndpointExceptionSchema = Type.Any({ ref: 'InvalidEndpointException' })

export type InvalidEndpointException = Static<typeof InvalidEndpointExceptionSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 2048,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const CreateScheduledQueryResponseSchema = Type.Object(
  {
    Arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'ARN for the created scheduled query.' }),
    ]),
  },
  { ref: 'CreateScheduledQueryResponse' },
)

export type CreateScheduledQueryResponse = Static<typeof CreateScheduledQueryResponseSchema>

export const ScheduledQueryNameSchema = Type.String({
  ref: 'ScheduledQueryName',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 64,
})

export type ScheduledQueryName = Static<typeof ScheduledQueryNameSchema>

export const QueryStringSchema = Type.String({
  ref: 'QueryString',
  minLength: 1,
  maxLength: 262144,
})

export type QueryString = Static<typeof QueryStringSchema>

export const ScheduleExpressionSchema = Type.String({
  ref: 'ScheduleExpression',
  minLength: 1,
  maxLength: 256,
})

export type ScheduleExpression = Static<typeof ScheduleExpressionSchema>

export const ScheduleConfigurationSchema = Type.Object(
  {
    ScheduleExpression: Type.Intersect([
      ScheduleExpressionSchema,
      Type.Any({
        description:
          'An expression that denotes when to trigger the scheduled query run. This can be a cron expression or a rate expression. ',
      }),
    ]),
  },
  { ref: 'ScheduleConfiguration', description: 'Configuration of the schedule of the query.' },
)

export type ScheduleConfiguration = Static<typeof ScheduleConfigurationSchema>

export const SnsConfigurationSchema = Type.Object(
  {
    TopicArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'SNS topic ARN that the scheduled query status notifications will be sent to.',
      }),
    ]),
  },
  {
    ref: 'SnsConfiguration',
    description: 'Details on SNS that are required to send the notification.',
  },
)

export type SnsConfiguration = Static<typeof SnsConfigurationSchema>

export const NotificationConfigurationSchema = Type.Object(
  {
    SnsConfiguration: Type.Intersect([
      SnsConfigurationSchema,
      Type.Any({ description: 'Details on SNS configuration. ' }),
    ]),
  },
  {
    ref: 'NotificationConfiguration',
    description:
      'Notification configuration for a scheduled query. A notification is sent by Timestream when a scheduled query is created, its state is updated or when it is deleted. ',
  },
)

export type NotificationConfiguration = Static<typeof NotificationConfigurationSchema>

export const ResourceNameSchema = Type.String({ ref: 'ResourceName' })

export type ResourceName = Static<typeof ResourceNameSchema>

export const SchemaNameSchema = Type.String({ ref: 'SchemaName' })

export type SchemaName = Static<typeof SchemaNameSchema>

export const DimensionValueTypeSchema = Type.Literal('VARCHAR', { ref: 'DimensionValueType' })

export type DimensionValueType = Static<typeof DimensionValueTypeSchema>

export const DimensionMappingSchema = Type.Object(
  {
    Name: Type.Intersect([
      SchemaNameSchema,
      Type.Any({ description: 'Column name from query result.' }),
    ]),
    DimensionValueType: Type.Intersect([
      DimensionValueTypeSchema,
      Type.Any({ description: 'Type for the dimension. ' }),
    ]),
  },
  {
    ref: 'DimensionMapping',
    description:
      'This type is used to map column(s) from the query result to a dimension in the destination table.',
  },
)

export type DimensionMapping = Static<typeof DimensionMappingSchema>

export const DimensionMappingListSchema = Type.Array(DimensionMappingSchema, {
  ref: 'DimensionMappingList',
})

export type DimensionMappingList = Static<typeof DimensionMappingListSchema>

export const ScalarMeasureValueTypeSchema = Type.Union(
  [
    Type.Literal('BIGINT'),
    Type.Literal('BOOLEAN'),
    Type.Literal('DOUBLE'),
    Type.Literal('VARCHAR'),
    Type.Literal('TIMESTAMP'),
  ],
  { ref: 'ScalarMeasureValueType' },
)

export type ScalarMeasureValueType = Static<typeof ScalarMeasureValueTypeSchema>

export const MultiMeasureAttributeMappingSchema = Type.Object(
  {
    SourceColumn: Type.Intersect([
      SchemaNameSchema,
      Type.Any({ description: 'Source column from where the attribute value is to be read.' }),
    ]),
    TargetMultiMeasureAttributeName: Type.Optional(
      Type.Intersect([
        SchemaNameSchema,
        Type.Any({
          description:
            'Custom name to be used for attribute name in derived table. If not provided, source column name would be used.',
        }),
      ]),
    ),
    MeasureValueType: Type.Intersect([
      ScalarMeasureValueTypeSchema,
      Type.Any({ description: 'Type of the attribute to be read from the source column.' }),
    ]),
  },
  {
    ref: 'MultiMeasureAttributeMapping',
    description: 'Attribute mapping for MULTI value measures.',
  },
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
      Type.Intersect([
        SchemaNameSchema,
        Type.Any({
          description:
            'The name of the target multi-measure name in the derived table. This input is required when measureNameColumn is not provided. If MeasureNameColumn is provided, then value from that column will be used as multi-measure name.',
        }),
      ]),
    ),
    MultiMeasureAttributeMappings: Type.Intersect([
      MultiMeasureAttributeMappingListSchema,
      Type.Any({
        description:
          'Required. Attribute mappings to be used for mapping query results to ingest data for multi-measure attributes.',
      }),
    ]),
  },
  {
    ref: 'MultiMeasureMappings',
    description:
      'Only one of MixedMeasureMappings or MultiMeasureMappings is to be provided. MultiMeasureMappings can be used to ingest data as multi measures in the derived table.',
  },
)

export type MultiMeasureMappings = Static<typeof MultiMeasureMappingsSchema>

export const MeasureValueTypeSchema = Type.Union(
  [
    Type.Literal('BIGINT'),
    Type.Literal('BOOLEAN'),
    Type.Literal('DOUBLE'),
    Type.Literal('VARCHAR'),
    Type.Literal('MULTI'),
  ],
  { ref: 'MeasureValueType' },
)

export type MeasureValueType = Static<typeof MeasureValueTypeSchema>

export const MixedMeasureMappingSchema = Type.Object(
  {
    MeasureName: Type.Optional(
      Type.Intersect([
        SchemaNameSchema,
        Type.Any({
          description:
            'Refers to the value of measure_name in a result row. This field is required if MeasureNameColumn is provided.',
        }),
      ]),
    ),
    SourceColumn: Type.Optional(
      Type.Intersect([
        SchemaNameSchema,
        Type.Any({
          description:
            'This field refers to the source column from which measure-value is to be read for result materialization.',
        }),
      ]),
    ),
    TargetMeasureName: Type.Optional(
      Type.Intersect([
        SchemaNameSchema,
        Type.Any({
          description:
            'Target measure name to be used. If not provided, the target measure name by default would be measure-name if provided, or sourceColumn otherwise. ',
        }),
      ]),
    ),
    MeasureValueType: Type.Intersect([
      MeasureValueTypeSchema,
      Type.Any({
        description:
          'Type of the value that is to be read from sourceColumn. If the mapping is for MULTI, use MeasureValueType.MULTI.',
      }),
    ]),
    MultiMeasureAttributeMappings: Type.Optional(
      Type.Intersect([
        MultiMeasureAttributeMappingListSchema,
        Type.Any({
          description:
            'Required when measureValueType is MULTI. Attribute mappings for MULTI value measures.',
        }),
      ]),
    ),
  },
  {
    ref: 'MixedMeasureMapping',
    description:
      'MixedMeasureMappings are mappings that can be used to ingest data into a mixture of narrow and multi measures in the derived table.',
  },
)

export type MixedMeasureMapping = Static<typeof MixedMeasureMappingSchema>

export const MixedMeasureMappingListSchema = Type.Array(MixedMeasureMappingSchema, {
  ref: 'MixedMeasureMappingList',
  minItems: 1,
})

export type MixedMeasureMappingList = Static<typeof MixedMeasureMappingListSchema>

export const TimestreamConfigurationSchema = Type.Object(
  {
    DatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'Name of Timestream database to which the query result will be written.',
      }),
    ]),
    TableName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'Name of Timestream table that the query result will be written to. The table should be within the same database that is provided in Timestream configuration.',
      }),
    ]),
    TimeColumn: Type.Intersect([
      SchemaNameSchema,
      Type.Any({
        description:
          'Column from query result that should be used as the time column in destination table. Column type for this should be TIMESTAMP.',
      }),
    ]),
    DimensionMappings: Type.Intersect([
      DimensionMappingListSchema,
      Type.Any({
        description:
          ' This is to allow mapping column(s) from the query result to the dimension in the destination table. ',
      }),
    ]),
    MultiMeasureMappings: Type.Optional(
      Type.Intersect([
        MultiMeasureMappingsSchema,
        Type.Any({ description: 'Multi-measure mappings.' }),
      ]),
    ),
    MixedMeasureMappings: Type.Optional(
      Type.Intersect([
        MixedMeasureMappingListSchema,
        Type.Any({ description: 'Specifies how to map measures to multi-measure records.' }),
      ]),
    ),
    MeasureNameColumn: Type.Optional(
      Type.Intersect([SchemaNameSchema, Type.Any({ description: 'Name of the measure column.' })]),
    ),
  },
  {
    ref: 'TimestreamConfiguration',
    description:
      ' Configuration to write data into Timestream database and table. This configuration allows the user to map the query result select columns into the destination table columns. ',
  },
)

export type TimestreamConfiguration = Static<typeof TimestreamConfigurationSchema>

export const TargetConfigurationSchema = Type.Object(
  {
    TimestreamConfiguration: Type.Intersect([
      TimestreamConfigurationSchema,
      Type.Any({
        description: 'Configuration needed to write data into the Timestream database and table.',
      }),
    ]),
  },
  {
    ref: 'TargetConfiguration',
    description: 'Configuration used for writing the output of a query.',
  },
)

export type TargetConfiguration = Static<typeof TargetConfigurationSchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', minLength: 32, maxLength: 128 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The key of the tag. Tag keys are case sensitive. ' }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description: 'The value of the tag. Tag values are case sensitive and can be null. ',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'A tag is a label that you assign to a Timestream database and/or table. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize databases and/or tables, for example, by purpose, owner, or environment. ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const StringValue2048Schema = Type.String({
  ref: 'StringValue2048',
  minLength: 1,
  maxLength: 2048,
})

export type StringValue2048 = Static<typeof StringValue2048Schema>

export const S3BucketNameSchema = Type.String({
  ref: 'S3BucketName',
  pattern: '[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]',
  minLength: 3,
  maxLength: 63,
})

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3ObjectKeyPrefixSchema = Type.String({
  ref: 'S3ObjectKeyPrefix',
  pattern: "[a-zA-Z0-9|!\\-_*'\\(\\)]([a-zA-Z0-9]|[!\\-_*'\\(\\)\\/.])+",
  minLength: 1,
  maxLength: 896,
})

export type S3ObjectKeyPrefix = Static<typeof S3ObjectKeyPrefixSchema>

export const S3EncryptionOptionSchema = Type.Union(
  [Type.Literal('SSE_S3'), Type.Literal('SSE_KMS')],
  { ref: 'S3EncryptionOption' },
)

export type S3EncryptionOption = Static<typeof S3EncryptionOptionSchema>

export const S3ConfigurationSchema = Type.Object(
  {
    BucketName: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({
        description: ' Name of the S3 bucket under which error reports will be created.',
      }),
    ]),
    ObjectKeyPrefix: Type.Optional(
      Type.Intersect([
        S3ObjectKeyPrefixSchema,
        Type.Any({
          description:
            ' Prefix for the error report key. Timestream by default adds the following prefix to the error report path. ',
        }),
      ]),
    ),
    EncryptionOption: Type.Optional(
      Type.Intersect([
        S3EncryptionOptionSchema,
        Type.Any({
          description:
            ' Encryption at rest options for the error reports. If no encryption option is specified, Timestream will choose SSE_S3 as default. ',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Configuration',
    description: 'Details on S3 location for error reports that result from running a query. ',
  },
)

export type S3Configuration = Static<typeof S3ConfigurationSchema>

export const ErrorReportConfigurationSchema = Type.Object(
  {
    S3Configuration: Type.Intersect([
      S3ConfigurationSchema,
      Type.Any({ description: 'The S3 configuration for the error reports.' }),
    ]),
  },
  { ref: 'ErrorReportConfiguration', description: 'Configuration required for error reporting.' },
)

export type ErrorReportConfiguration = Static<typeof ErrorReportConfigurationSchema>

export const CreateScheduledQueryRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ScheduledQueryNameSchema,
      Type.Any({ description: 'Name of the scheduled query.' }),
    ]),
    QueryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({
        description:
          '<p>The query string to run. Parameter names can be specified in the query string <code>@</code> character followed by an identifier. The named Parameter <code>@scheduled_runtime</code> is reserved and can be used in the query to get the time at which the query is scheduled to run.</p> <p>The timestamp calculated according to the ScheduleConfiguration parameter, will be the value of <code>@scheduled_runtime</code> paramater for each query run. For example, consider an instance of a scheduled query executing on 2021-12-01 00:00:00. For this instance, the <code>@scheduled_runtime</code> parameter is initialized to the timestamp 2021-12-01 00:00:00 when invoking the query.</p>',
      }),
    ]),
    ScheduleConfiguration: Type.Intersect([
      ScheduleConfigurationSchema,
      Type.Any({ description: 'The schedule configuration for the query.' }),
    ]),
    NotificationConfiguration: Type.Intersect([
      NotificationConfigurationSchema,
      Type.Any({
        description:
          'Notification configuration for the scheduled query. A notification is sent by Timestream when a query run finishes, when the state is updated or when you delete it. ',
      }),
    ]),
    TargetConfiguration: Type.Optional(
      Type.Intersect([
        TargetConfigurationSchema,
        Type.Any({ description: 'Configuration used for writing the result of a query.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            '<p>Using a ClientToken makes the call to CreateScheduledQuery idempotent, in other words, making the same request repeatedly will produce the same result. Making multiple identical CreateScheduledQuery requests has the same effect as making a single request. </p> <ul> <li> <p> If CreateScheduledQuery is called without a <code>ClientToken</code>, the Query SDK generates a <code>ClientToken</code> on your behalf.</p> </li> <li> <p> After 8 hours, any request with the same <code>ClientToken</code> is treated as a new request. </p> </li> </ul>',
        }),
      ]),
    ),
    ScheduledQueryExecutionRoleArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The ARN for the IAM role that Timestream will assume when running the scheduled query. ',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of key-value pairs to label the scheduled query.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringValue2048Schema,
        Type.Any({
          description:
            '<p>The Amazon KMS key used to encrypt the scheduled query resource, at-rest. If the Amazon KMS key is not specified, the scheduled query resource will be encrypted with a Timestream owned Amazon KMS key. To specify a KMS key, use the key ID, key ARN, alias name, or alias ARN. When using an alias name, prefix the name with <i>alias/</i> </p> <p>If ErrorReportConfiguration uses <code>SSE_KMS</code> as encryption type, the same KmsKeyId is used to encrypt the error report at rest.</p>',
        }),
      ]),
    ),
    ErrorReportConfiguration: Type.Intersect([
      ErrorReportConfigurationSchema,
      Type.Any({
        description:
          'Configuration for error reporting. Error reports will be generated when a problem is encountered when writing the query results. ',
      }),
    ]),
  },
  { ref: 'CreateScheduledQueryRequest' },
)

export type CreateScheduledQueryRequest = Static<typeof CreateScheduledQueryRequestSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const DeleteScheduledQueryRequestSchema = Type.Object(
  {
    ScheduledQueryArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The ARN of the scheduled query. ' }),
    ]),
  },
  { ref: 'DeleteScheduledQueryRequest' },
)

export type DeleteScheduledQueryRequest = Static<typeof DeleteScheduledQueryRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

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

export const TimeSchema = Type.String({ ref: 'Time', format: 'date-time' })

export type Time = Static<typeof TimeSchema>

export const ScheduledQueryStateSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'ScheduledQueryState' },
)

export type ScheduledQueryState = Static<typeof ScheduledQueryStateSchema>

export const ScheduledQueryRunStatusSchema = Type.Union(
  [
    Type.Literal('AUTO_TRIGGER_SUCCESS'),
    Type.Literal('AUTO_TRIGGER_FAILURE'),
    Type.Literal('MANUAL_TRIGGER_SUCCESS'),
    Type.Literal('MANUAL_TRIGGER_FAILURE'),
  ],
  { ref: 'ScheduledQueryRunStatus' },
)

export type ScheduledQueryRunStatus = Static<typeof ScheduledQueryRunStatusSchema>

export const ExecutionStatsSchema = Type.Object(
  {
    ExecutionTimeInMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Total time, measured in milliseconds, that was needed for the scheduled query run to complete.',
        }),
      ]),
    ),
    DataWrites: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'Data writes metered for records ingested in a single scheduled query run.',
        }),
      ]),
    ),
    BytesMetered: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'Bytes metered for a single scheduled query run.' }),
      ]),
    ),
    RecordsIngested: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The number of records ingested for a single scheduled query run. ',
        }),
      ]),
    ),
    QueryResultRows: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Number of rows present in the output from running a query before ingestion to destination data source.',
        }),
      ]),
    ),
  },
  { ref: 'ExecutionStats', description: 'Statistics for a single scheduled query run.' },
)

export type ExecutionStats = Static<typeof ExecutionStatsSchema>

export const S3ObjectKeySchema = Type.String({ ref: 'S3ObjectKey' })

export type S3ObjectKey = Static<typeof S3ObjectKeySchema>

export const S3ReportLocationSchema = Type.Object(
  {
    BucketName: Type.Optional(
      Type.Intersect([S3BucketNameSchema, Type.Any({ description: ' S3 bucket name. ' })]),
    ),
    ObjectKey: Type.Optional(
      Type.Intersect([S3ObjectKeySchema, Type.Any({ description: 'S3 key. ' })]),
    ),
  },
  { ref: 'S3ReportLocation', description: ' S3 report location for the scheduled query run.' },
)

export type S3ReportLocation = Static<typeof S3ReportLocationSchema>

export const ErrorReportLocationSchema = Type.Object(
  {
    S3ReportLocation: Type.Optional(
      Type.Intersect([
        S3ReportLocationSchema,
        Type.Any({ description: 'The S3 location where error reports are written.' }),
      ]),
    ),
  },
  {
    ref: 'ErrorReportLocation',
    description:
      'This contains the location of the error report for a single scheduled query call. ',
  },
)

export type ErrorReportLocation = Static<typeof ErrorReportLocationSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const ScheduledQueryRunSummarySchema = Type.Object(
  {
    InvocationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            'InvocationTime for this run. This is the time at which the query is scheduled to run. Parameter <code>@scheduled_runtime</code> can be used in the query to get the value. ',
        }),
      ]),
    ),
    TriggerTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The actual time when the query was run.' }),
      ]),
    ),
    RunStatus: Type.Optional(
      Type.Intersect([
        ScheduledQueryRunStatusSchema,
        Type.Any({ description: 'The status of a scheduled query run.' }),
      ]),
    ),
    ExecutionStats: Type.Optional(
      Type.Intersect([
        ExecutionStatsSchema,
        Type.Any({ description: 'Runtime statistics for a scheduled run.' }),
      ]),
    ),
    ErrorReportLocation: Type.Optional(
      Type.Intersect([
        ErrorReportLocationSchema,
        Type.Any({ description: 'S3 location for error report.' }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'Error message for the scheduled query in case of failure. You might have to look at the error report to get more detailed error reasons. ',
        }),
      ]),
    ),
  },
  { ref: 'ScheduledQueryRunSummary', description: 'Run summary for the scheduled query' },
)

export type ScheduledQueryRunSummary = Static<typeof ScheduledQueryRunSummarySchema>

export const ScheduledQueryRunSummaryListSchema = Type.Array(ScheduledQueryRunSummarySchema, {
  ref: 'ScheduledQueryRunSummaryList',
})

export type ScheduledQueryRunSummaryList = Static<typeof ScheduledQueryRunSummaryListSchema>

export const ScheduledQueryDescriptionSchema = Type.Object(
  {
    Arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'Scheduled query ARN.' }),
    ]),
    Name: Type.Intersect([
      ScheduledQueryNameSchema,
      Type.Any({ description: 'Name of the scheduled query.' }),
    ]),
    QueryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({ description: 'The query to be run.' }),
    ]),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Creation time of the scheduled query.' }),
      ]),
    ),
    State: Type.Intersect([
      ScheduledQueryStateSchema,
      Type.Any({ description: 'State of the scheduled query. ' }),
    ]),
    PreviousInvocationTime: Type.Optional(
      Type.Intersect([TimeSchema, Type.Any({ description: 'Last time the query was run.' })]),
    ),
    NextInvocationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The next time the scheduled query is scheduled to run.' }),
      ]),
    ),
    ScheduleConfiguration: Type.Intersect([
      ScheduleConfigurationSchema,
      Type.Any({ description: 'Schedule configuration.' }),
    ]),
    NotificationConfiguration: Type.Intersect([
      NotificationConfigurationSchema,
      Type.Any({ description: 'Notification configuration.' }),
    ]),
    TargetConfiguration: Type.Optional(
      Type.Intersect([
        TargetConfigurationSchema,
        Type.Any({ description: 'Scheduled query target store configuration.' }),
      ]),
    ),
    ScheduledQueryExecutionRoleArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'IAM role that Timestream uses to run the schedule query.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringValue2048Schema,
        Type.Any({
          description: 'A customer provided KMS key used to encrypt the scheduled query resource.',
        }),
      ]),
    ),
    ErrorReportConfiguration: Type.Optional(
      Type.Intersect([
        ErrorReportConfigurationSchema,
        Type.Any({ description: 'Error-reporting configuration for the scheduled query.' }),
      ]),
    ),
    LastRunSummary: Type.Optional(
      Type.Intersect([
        ScheduledQueryRunSummarySchema,
        Type.Any({ description: 'Runtime summary for the last scheduled query run. ' }),
      ]),
    ),
    RecentlyFailedRuns: Type.Optional(
      Type.Intersect([
        ScheduledQueryRunSummaryListSchema,
        Type.Any({ description: 'Runtime summary for the last five failed scheduled query runs.' }),
      ]),
    ),
  },
  { ref: 'ScheduledQueryDescription', description: 'Structure that describes scheduled query.' },
)

export type ScheduledQueryDescription = Static<typeof ScheduledQueryDescriptionSchema>

export const DescribeScheduledQueryResponseSchema = Type.Object(
  {
    ScheduledQuery: Type.Intersect([
      ScheduledQueryDescriptionSchema,
      Type.Any({ description: 'The scheduled query.' }),
    ]),
  },
  { ref: 'DescribeScheduledQueryResponse' },
)

export type DescribeScheduledQueryResponse = Static<typeof DescribeScheduledQueryResponseSchema>

export const DescribeScheduledQueryRequestSchema = Type.Object(
  {
    ScheduledQueryArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The ARN of the scheduled query.' }),
    ]),
  },
  { ref: 'DescribeScheduledQueryRequest' },
)

export type DescribeScheduledQueryRequest = Static<typeof DescribeScheduledQueryRequestSchema>

export const ExecuteScheduledQueryRequestSchema = Type.Object(
  {
    ScheduledQueryArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'ARN of the scheduled query.' }),
    ]),
    InvocationTime: Type.Intersect([
      TimeSchema,
      Type.Any({
        description:
          'The timestamp in UTC. Query will be run as if it was invoked at this timestamp. ',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([ClientTokenSchema, Type.Any({ description: 'Not used. ' })]),
    ),
  },
  { ref: 'ExecuteScheduledQueryRequest' },
)

export type ExecuteScheduledQueryRequest = Static<typeof ExecuteScheduledQueryRequestSchema>

export const TimestreamDestinationSchema = Type.Object(
  {
    DatabaseName: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'Timestream database name. ' })]),
    ),
    TableName: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'Timestream table name. ' })]),
    ),
  },
  { ref: 'TimestreamDestination', description: 'Destination for scheduled query.' },
)

export type TimestreamDestination = Static<typeof TimestreamDestinationSchema>

export const TargetDestinationSchema = Type.Object(
  {
    TimestreamDestination: Type.Optional(
      Type.Intersect([
        TimestreamDestinationSchema,
        Type.Any({ description: 'Query result destination details for Timestream data source.' }),
      ]),
    ),
  },
  {
    ref: 'TargetDestination',
    description:
      'Destination details to write data for a target data source. Current supported data source is Timestream.',
  },
)

export type TargetDestination = Static<typeof TargetDestinationSchema>

export const ScheduledQuerySchema = Type.Object(
  {
    Arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The Amazon Resource Name.' }),
    ]),
    Name: Type.Intersect([
      ScheduledQueryNameSchema,
      Type.Any({ description: 'The name of the scheduled query.' }),
    ]),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The creation time of the scheduled query.' }),
      ]),
    ),
    State: Type.Intersect([
      ScheduledQueryStateSchema,
      Type.Any({ description: 'State of scheduled query. ' }),
    ]),
    PreviousInvocationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The last time the scheduled query was run.' }),
      ]),
    ),
    NextInvocationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The next time the scheduled query is to be run.' }),
      ]),
    ),
    ErrorReportConfiguration: Type.Optional(
      Type.Intersect([
        ErrorReportConfigurationSchema,
        Type.Any({ description: 'Configuration for scheduled query error reporting.' }),
      ]),
    ),
    TargetDestination: Type.Optional(
      Type.Intersect([
        TargetDestinationSchema,
        Type.Any({
          description: 'Target data source where final scheduled query result will be written.',
        }),
      ]),
    ),
    LastRunStatus: Type.Optional(
      Type.Intersect([
        ScheduledQueryRunStatusSchema,
        Type.Any({ description: 'Status of the last scheduled query run.' }),
      ]),
    ),
  },
  { ref: 'ScheduledQuery', description: 'Scheduled Query' },
)

export type ScheduledQuery = Static<typeof ScheduledQuerySchema>

export const ScheduledQueryListSchema = Type.Array(ScheduledQuerySchema, {
  ref: 'ScheduledQueryList',
})

export type ScheduledQueryList = Static<typeof ScheduledQueryListSchema>

export const NextScheduledQueriesResultsTokenSchema = Type.String({
  ref: 'NextScheduledQueriesResultsToken',
})

export type NextScheduledQueriesResultsToken = Static<typeof NextScheduledQueriesResultsTokenSchema>

export const ListScheduledQueriesResponseSchema = Type.Object(
  {
    ScheduledQueries: Type.Intersect([
      ScheduledQueryListSchema,
      Type.Any({ description: 'A list of scheduled queries.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextScheduledQueriesResultsTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListScheduledQueriesResponse' },
)

export type ListScheduledQueriesResponse = Static<typeof ListScheduledQueriesResponseSchema>

export const MaxScheduledQueriesResultsSchema = Type.Integer({
  ref: 'MaxScheduledQueriesResults',
  minimum: 1,
  maximum: 1000,
})

export type MaxScheduledQueriesResults = Static<typeof MaxScheduledQueriesResultsSchema>

export const ListScheduledQueriesRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxScheduledQueriesResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return in the output. If the total number of items available is more than the value specified, a <code>NextToken</code> is provided in the output. To resume pagination, provide the <code>NextToken</code> value as the argument to the subsequent call to <code>ListScheduledQueriesRequest</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextScheduledQueriesResultsTokenSchema,
        Type.Any({ description: ' A pagination token to resume pagination.' }),
      ]),
    ),
  },
  { ref: 'ListScheduledQueriesRequest' },
)

export type ListScheduledQueriesRequest = Static<typeof ListScheduledQueriesRequestSchema>

export const NextTagsForResourceResultsTokenSchema = Type.String({
  ref: 'NextTagsForResourceResultsToken',
})

export type NextTagsForResourceResultsToken = Static<typeof NextTagsForResourceResultsTokenSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags currently associated with the Timestream resource. ' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTagsForResourceResultsTokenSchema,
        Type.Any({
          description:
            'A pagination token to resume pagination with a subsequent call to <code>ListTagsForResourceResponse</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const MaxTagsForResourceResultSchema = Type.Integer({
  ref: 'MaxTagsForResourceResult',
  minimum: 1,
  maximum: 200,
})

export type MaxTagsForResourceResult = Static<typeof MaxTagsForResourceResultSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxTagsForResourceResultSchema,
        Type.Any({ description: 'The maximum number of tags to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTagsForResourceResultsTokenSchema,
        Type.Any({ description: 'A pagination token to resume pagination.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ScalarTypeSchema = Type.Union(
  [
    Type.Literal('VARCHAR'),
    Type.Literal('BOOLEAN'),
    Type.Literal('BIGINT'),
    Type.Literal('DOUBLE'),
    Type.Literal('TIMESTAMP'),
    Type.Literal('DATE'),
    Type.Literal('TIME'),
    Type.Literal('INTERVAL_DAY_TO_SECOND'),
    Type.Literal('INTERVAL_YEAR_TO_MONTH'),
    Type.Literal('UNKNOWN'),
    Type.Literal('INTEGER'),
  ],
  { ref: 'ScalarType' },
)

export type ScalarType = Static<typeof ScalarTypeSchema>

export const TypeSchema = Type.Cyclic(
  {
    ColumnInfoSchema: Type.Object(
      {
        Name: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({
              description:
                ' The name of the result set column. The name of the result set is available for columns of all data types except for arrays. ',
            }),
          ]),
        ),
        Type: Type.Intersect([
          Type.Ref('TypeSchema'),
          Type.Any({
            description:
              'The data type of the result set column. The data type can be a scalar or complex. Scalar data types are integers, strings, doubles, Booleans, and others. Complex data types are types such as arrays, rows, and others. ',
          }),
        ]),
      },
      {
        description:
          ' Contains the metadata for query results such as the column names, data types, and other attributes. ',
      },
    ),
    ColumnInfoListSchema: Type.Array(Type.Ref('ColumnInfoSchema')),
    TypeSchema: Type.Object(
      {
        ScalarType: Type.Optional(
          Type.Intersect([
            ScalarTypeSchema,
            Type.Any({
              description:
                'Indicates if the column is of type string, integer, Boolean, double, timestamp, date, time. ',
            }),
          ]),
        ),
        ArrayColumnInfo: Type.Optional(
          Type.Intersect([
            Type.Ref('ColumnInfoSchema'),
            Type.Any({ description: 'Indicates if the column is an array.' }),
          ]),
        ),
        TimeSeriesMeasureValueColumnInfo: Type.Optional(
          Type.Intersect([
            Type.Ref('ColumnInfoSchema'),
            Type.Any({ description: 'Indicates if the column is a timeseries data type.' }),
          ]),
        ),
        RowColumnInfo: Type.Optional(
          Type.Intersect([
            Type.Ref('ColumnInfoListSchema'),
            Type.Any({ description: 'Indicates if the column is a row.' }),
          ]),
        ),
      },
      {
        description:
          'Contains the data type of a column in a query result set. The data type can be scalar or complex. The supported scalar data types are integers, Boolean, string, double, timestamp, date, time, and intervals. The supported complex data types are arrays, rows, and timeseries.',
      },
    ),
  },
  'TypeSchema',
  { ref: 'Type' },
)

export type TypeType = Static<typeof TypeSchema>

export const ColumnInfoSchema = Type.Cyclic(
  {
    TypeSchema: Type.Object(
      {
        ScalarType: Type.Optional(
          Type.Intersect([
            ScalarTypeSchema,
            Type.Any({
              description:
                'Indicates if the column is of type string, integer, Boolean, double, timestamp, date, time. ',
            }),
          ]),
        ),
        ArrayColumnInfo: Type.Optional(
          Type.Intersect([
            Type.Ref('ColumnInfoSchema'),
            Type.Any({ description: 'Indicates if the column is an array.' }),
          ]),
        ),
        TimeSeriesMeasureValueColumnInfo: Type.Optional(
          Type.Intersect([
            Type.Ref('ColumnInfoSchema'),
            Type.Any({ description: 'Indicates if the column is a timeseries data type.' }),
          ]),
        ),
        RowColumnInfo: Type.Optional(
          Type.Intersect([
            Type.Ref('ColumnInfoListSchema'),
            Type.Any({ description: 'Indicates if the column is a row.' }),
          ]),
        ),
      },
      {
        description:
          'Contains the data type of a column in a query result set. The data type can be scalar or complex. The supported scalar data types are integers, Boolean, string, double, timestamp, date, time, and intervals. The supported complex data types are arrays, rows, and timeseries.',
      },
    ),
    ColumnInfoListSchema: Type.Array(Type.Ref('ColumnInfoSchema')),
    ColumnInfoSchema: Type.Object(
      {
        Name: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({
              description:
                ' The name of the result set column. The name of the result set is available for columns of all data types except for arrays. ',
            }),
          ]),
        ),
        Type: Type.Intersect([
          Type.Ref('TypeSchema'),
          Type.Any({
            description:
              'The data type of the result set column. The data type can be a scalar or complex. Scalar data types are integers, strings, doubles, Booleans, and others. Complex data types are types such as arrays, rows, and others. ',
          }),
        ]),
      },
      {
        description:
          ' Contains the metadata for query results such as the column names, data types, and other attributes. ',
      },
    ),
  },
  'ColumnInfoSchema',
  { ref: 'ColumnInfo' },
)

export type ColumnInfo = Static<typeof ColumnInfoSchema>

export const ColumnInfoListSchema = Type.Cyclic(
  {
    TypeSchema: Type.Object(
      {
        ScalarType: Type.Optional(
          Type.Intersect([
            ScalarTypeSchema,
            Type.Any({
              description:
                'Indicates if the column is of type string, integer, Boolean, double, timestamp, date, time. ',
            }),
          ]),
        ),
        ArrayColumnInfo: Type.Optional(
          Type.Intersect([
            Type.Ref('ColumnInfoSchema'),
            Type.Any({ description: 'Indicates if the column is an array.' }),
          ]),
        ),
        TimeSeriesMeasureValueColumnInfo: Type.Optional(
          Type.Intersect([
            Type.Ref('ColumnInfoSchema'),
            Type.Any({ description: 'Indicates if the column is a timeseries data type.' }),
          ]),
        ),
        RowColumnInfo: Type.Optional(
          Type.Intersect([
            Type.Ref('ColumnInfoListSchema'),
            Type.Any({ description: 'Indicates if the column is a row.' }),
          ]),
        ),
      },
      {
        description:
          'Contains the data type of a column in a query result set. The data type can be scalar or complex. The supported scalar data types are integers, Boolean, string, double, timestamp, date, time, and intervals. The supported complex data types are arrays, rows, and timeseries.',
      },
    ),
    ColumnInfoSchema: Type.Object(
      {
        Name: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({
              description:
                ' The name of the result set column. The name of the result set is available for columns of all data types except for arrays. ',
            }),
          ]),
        ),
        Type: Type.Intersect([
          Type.Ref('TypeSchema'),
          Type.Any({
            description:
              'The data type of the result set column. The data type can be a scalar or complex. Scalar data types are integers, strings, doubles, Booleans, and others. Complex data types are types such as arrays, rows, and others. ',
          }),
        ]),
      },
      {
        description:
          ' Contains the metadata for query results such as the column names, data types, and other attributes. ',
      },
    ),
    ColumnInfoListSchema: Type.Array(Type.Ref('ColumnInfoSchema')),
  },
  'ColumnInfoListSchema',
  { ref: 'ColumnInfoList' },
)

export type ColumnInfoList = Static<typeof ColumnInfoListSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const SelectColumnSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of the column.' })]),
    ),
    Type: Type.Optional(TypeSchema),
    DatabaseName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: ' Database that has this column.' }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'Table within the database that has this column. ' }),
      ]),
    ),
    Aliased: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'True, if the column name was aliased by the query. False otherwise.',
        }),
      ]),
    ),
  },
  { ref: 'SelectColumn', description: 'Details of the column that is returned by the query. ' },
)

export type SelectColumn = Static<typeof SelectColumnSchema>

export const SelectColumnListSchema = Type.Array(SelectColumnSchema, { ref: 'SelectColumnList' })

export type SelectColumnList = Static<typeof SelectColumnListSchema>

export const ParameterMappingSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'Parameter name.' })]),
    Type: TypeSchema,
  },
  { ref: 'ParameterMapping', description: 'Mapping for named parameters.' },
)

export type ParameterMapping = Static<typeof ParameterMappingSchema>

export const ParameterMappingListSchema = Type.Array(ParameterMappingSchema, {
  ref: 'ParameterMappingList',
})

export type ParameterMappingList = Static<typeof ParameterMappingListSchema>

export const PrepareQueryResponseSchema = Type.Object(
  {
    QueryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({ description: 'The query string that you want prepare.' }),
    ]),
    Columns: Type.Intersect([
      SelectColumnListSchema,
      Type.Any({ description: 'A list of SELECT clause columns of the submitted query string. ' }),
    ]),
    Parameters: Type.Intersect([
      ParameterMappingListSchema,
      Type.Any({ description: 'A list of parameters used in the submitted query string. ' }),
    ]),
  },
  { ref: 'PrepareQueryResponse' },
)

export type PrepareQueryResponse = Static<typeof PrepareQueryResponseSchema>

export const PrepareQueryRequestSchema = Type.Object(
  {
    QueryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({
        description:
          'The Timestream query string that you want to use as a prepared statement. Parameter names can be specified in the query string <code>@</code> character followed by an identifier. ',
      }),
    ]),
    ValidateOnly: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'By setting this value to <code>true</code>, Timestream will only validate that the query string is a valid Timestream query, and not store the prepared query for later use.',
        }),
      ]),
    ),
  },
  { ref: 'PrepareQueryRequest' },
)

export type PrepareQueryRequest = Static<typeof PrepareQueryRequestSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  minLength: 1,
  maxLength: 2048,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ScalarValueSchema = Type.String({ ref: 'ScalarValue' })

export type ScalarValue = Static<typeof ScalarValueSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp' })

export type Timestamp = Static<typeof TimestampSchema>

export const RowSchema = Type.Cyclic(
  {
    TimeSeriesDataPointSchema: Type.Object(
      {
        Time: Type.Intersect([
          TimestampSchema,
          Type.Any({ description: 'The timestamp when the measure value was collected.' }),
        ]),
        Value: Type.Intersect([
          Type.Ref('DatumSchema'),
          Type.Any({ description: 'The measure value for the data point.' }),
        ]),
      },
      {
        description:
          'The timeseries data type represents the values of a measure over time. A time series is an array of rows of timestamps and measure values, with rows sorted in ascending order of time. A TimeSeriesDataPoint is a single data point in the time series. It represents a tuple of (time, measure value) in a time series. ',
      },
    ),
    TimeSeriesDataPointListSchema: Type.Array(Type.Ref('TimeSeriesDataPointSchema')),
    DatumSchema: Type.Object(
      {
        ScalarValue: Type.Optional(
          Type.Intersect([
            ScalarValueSchema,
            Type.Any({
              description:
                ' Indicates if the data point is a scalar value such as integer, string, double, or Boolean. ',
            }),
          ]),
        ),
        TimeSeriesValue: Type.Optional(
          Type.Intersect([
            Type.Ref('TimeSeriesDataPointListSchema'),
            Type.Any({ description: ' Indicates if the data point is a timeseries data type. ' }),
          ]),
        ),
        ArrayValue: Type.Optional(
          Type.Intersect([
            Type.Ref('DatumListSchema'),
            Type.Any({ description: ' Indicates if the data point is an array. ' }),
          ]),
        ),
        RowValue: Type.Optional(
          Type.Intersect([
            Type.Ref('RowSchema'),
            Type.Any({ description: ' Indicates if the data point is a row. ' }),
          ]),
        ),
        NullValue: Type.Optional(
          Type.Intersect([
            NullableBooleanSchema,
            Type.Any({ description: ' Indicates if the data point is null. ' }),
          ]),
        ),
      },
      { description: ' Datum represents a single data point in a query result. ' },
    ),
    DatumListSchema: Type.Array(Type.Ref('DatumSchema')),
    RowSchema: Type.Object(
      {
        Data: Type.Intersect([
          Type.Ref('DatumListSchema'),
          Type.Any({ description: 'List of data points in a single row of the result set.' }),
        ]),
      },
      { description: 'Represents a single row in the query results.' },
    ),
  },
  'RowSchema',
  { ref: 'Row' },
)

export type Row = Static<typeof RowSchema>

export const DatumListSchema = Type.Cyclic(
  {
    RowSchema: Type.Object(
      {
        Data: Type.Intersect([
          Type.Ref('DatumListSchema'),
          Type.Any({ description: 'List of data points in a single row of the result set.' }),
        ]),
      },
      { description: 'Represents a single row in the query results.' },
    ),
    TimeSeriesDataPointSchema: Type.Object(
      {
        Time: Type.Intersect([
          TimestampSchema,
          Type.Any({ description: 'The timestamp when the measure value was collected.' }),
        ]),
        Value: Type.Intersect([
          Type.Ref('DatumSchema'),
          Type.Any({ description: 'The measure value for the data point.' }),
        ]),
      },
      {
        description:
          'The timeseries data type represents the values of a measure over time. A time series is an array of rows of timestamps and measure values, with rows sorted in ascending order of time. A TimeSeriesDataPoint is a single data point in the time series. It represents a tuple of (time, measure value) in a time series. ',
      },
    ),
    TimeSeriesDataPointListSchema: Type.Array(Type.Ref('TimeSeriesDataPointSchema')),
    DatumSchema: Type.Object(
      {
        ScalarValue: Type.Optional(
          Type.Intersect([
            ScalarValueSchema,
            Type.Any({
              description:
                ' Indicates if the data point is a scalar value such as integer, string, double, or Boolean. ',
            }),
          ]),
        ),
        TimeSeriesValue: Type.Optional(
          Type.Intersect([
            Type.Ref('TimeSeriesDataPointListSchema'),
            Type.Any({ description: ' Indicates if the data point is a timeseries data type. ' }),
          ]),
        ),
        ArrayValue: Type.Optional(
          Type.Intersect([
            Type.Ref('DatumListSchema'),
            Type.Any({ description: ' Indicates if the data point is an array. ' }),
          ]),
        ),
        RowValue: Type.Optional(
          Type.Intersect([
            Type.Ref('RowSchema'),
            Type.Any({ description: ' Indicates if the data point is a row. ' }),
          ]),
        ),
        NullValue: Type.Optional(
          Type.Intersect([
            NullableBooleanSchema,
            Type.Any({ description: ' Indicates if the data point is null. ' }),
          ]),
        ),
      },
      { description: ' Datum represents a single data point in a query result. ' },
    ),
    DatumListSchema: Type.Array(Type.Ref('DatumSchema')),
  },
  'DatumListSchema',
  { ref: 'DatumList' },
)

export type DatumList = Static<typeof DatumListSchema>

export const DatumSchema = Type.Cyclic(
  {
    RowSchema: Type.Object(
      {
        Data: Type.Intersect([
          Type.Ref('DatumListSchema'),
          Type.Any({ description: 'List of data points in a single row of the result set.' }),
        ]),
      },
      { description: 'Represents a single row in the query results.' },
    ),
    TimeSeriesDataPointSchema: Type.Object(
      {
        Time: Type.Intersect([
          TimestampSchema,
          Type.Any({ description: 'The timestamp when the measure value was collected.' }),
        ]),
        Value: Type.Intersect([
          Type.Ref('DatumSchema'),
          Type.Any({ description: 'The measure value for the data point.' }),
        ]),
      },
      {
        description:
          'The timeseries data type represents the values of a measure over time. A time series is an array of rows of timestamps and measure values, with rows sorted in ascending order of time. A TimeSeriesDataPoint is a single data point in the time series. It represents a tuple of (time, measure value) in a time series. ',
      },
    ),
    TimeSeriesDataPointListSchema: Type.Array(Type.Ref('TimeSeriesDataPointSchema')),
    DatumListSchema: Type.Array(Type.Ref('DatumSchema')),
    DatumSchema: Type.Object(
      {
        ScalarValue: Type.Optional(
          Type.Intersect([
            ScalarValueSchema,
            Type.Any({
              description:
                ' Indicates if the data point is a scalar value such as integer, string, double, or Boolean. ',
            }),
          ]),
        ),
        TimeSeriesValue: Type.Optional(
          Type.Intersect([
            Type.Ref('TimeSeriesDataPointListSchema'),
            Type.Any({ description: ' Indicates if the data point is a timeseries data type. ' }),
          ]),
        ),
        ArrayValue: Type.Optional(
          Type.Intersect([
            Type.Ref('DatumListSchema'),
            Type.Any({ description: ' Indicates if the data point is an array. ' }),
          ]),
        ),
        RowValue: Type.Optional(
          Type.Intersect([
            Type.Ref('RowSchema'),
            Type.Any({ description: ' Indicates if the data point is a row. ' }),
          ]),
        ),
        NullValue: Type.Optional(
          Type.Intersect([
            NullableBooleanSchema,
            Type.Any({ description: ' Indicates if the data point is null. ' }),
          ]),
        ),
      },
      { description: ' Datum represents a single data point in a query result. ' },
    ),
  },
  'DatumSchema',
  { ref: 'Datum' },
)

export type Datum = Static<typeof DatumSchema>

export const TimeSeriesDataPointListSchema = Type.Cyclic(
  {
    RowSchema: Type.Object(
      {
        Data: Type.Intersect([
          Type.Ref('DatumListSchema'),
          Type.Any({ description: 'List of data points in a single row of the result set.' }),
        ]),
      },
      { description: 'Represents a single row in the query results.' },
    ),
    TimeSeriesDataPointSchema: Type.Object(
      {
        Time: Type.Intersect([
          TimestampSchema,
          Type.Any({ description: 'The timestamp when the measure value was collected.' }),
        ]),
        Value: Type.Intersect([
          Type.Ref('DatumSchema'),
          Type.Any({ description: 'The measure value for the data point.' }),
        ]),
      },
      {
        description:
          'The timeseries data type represents the values of a measure over time. A time series is an array of rows of timestamps and measure values, with rows sorted in ascending order of time. A TimeSeriesDataPoint is a single data point in the time series. It represents a tuple of (time, measure value) in a time series. ',
      },
    ),
    DatumSchema: Type.Object(
      {
        ScalarValue: Type.Optional(
          Type.Intersect([
            ScalarValueSchema,
            Type.Any({
              description:
                ' Indicates if the data point is a scalar value such as integer, string, double, or Boolean. ',
            }),
          ]),
        ),
        TimeSeriesValue: Type.Optional(
          Type.Intersect([
            Type.Ref('TimeSeriesDataPointListSchema'),
            Type.Any({ description: ' Indicates if the data point is a timeseries data type. ' }),
          ]),
        ),
        ArrayValue: Type.Optional(
          Type.Intersect([
            Type.Ref('DatumListSchema'),
            Type.Any({ description: ' Indicates if the data point is an array. ' }),
          ]),
        ),
        RowValue: Type.Optional(
          Type.Intersect([
            Type.Ref('RowSchema'),
            Type.Any({ description: ' Indicates if the data point is a row. ' }),
          ]),
        ),
        NullValue: Type.Optional(
          Type.Intersect([
            NullableBooleanSchema,
            Type.Any({ description: ' Indicates if the data point is null. ' }),
          ]),
        ),
      },
      { description: ' Datum represents a single data point in a query result. ' },
    ),
    DatumListSchema: Type.Array(Type.Ref('DatumSchema')),
    TimeSeriesDataPointListSchema: Type.Array(Type.Ref('TimeSeriesDataPointSchema')),
  },
  'TimeSeriesDataPointListSchema',
  { ref: 'TimeSeriesDataPointList' },
)

export type TimeSeriesDataPointList = Static<typeof TimeSeriesDataPointListSchema>

export const TimeSeriesDataPointSchema = Type.Cyclic(
  {
    RowSchema: Type.Object(
      {
        Data: Type.Intersect([
          Type.Ref('DatumListSchema'),
          Type.Any({ description: 'List of data points in a single row of the result set.' }),
        ]),
      },
      { description: 'Represents a single row in the query results.' },
    ),
    TimeSeriesDataPointListSchema: Type.Array(Type.Ref('TimeSeriesDataPointSchema')),
    DatumSchema: Type.Object(
      {
        ScalarValue: Type.Optional(
          Type.Intersect([
            ScalarValueSchema,
            Type.Any({
              description:
                ' Indicates if the data point is a scalar value such as integer, string, double, or Boolean. ',
            }),
          ]),
        ),
        TimeSeriesValue: Type.Optional(
          Type.Intersect([
            Type.Ref('TimeSeriesDataPointListSchema'),
            Type.Any({ description: ' Indicates if the data point is a timeseries data type. ' }),
          ]),
        ),
        ArrayValue: Type.Optional(
          Type.Intersect([
            Type.Ref('DatumListSchema'),
            Type.Any({ description: ' Indicates if the data point is an array. ' }),
          ]),
        ),
        RowValue: Type.Optional(
          Type.Intersect([
            Type.Ref('RowSchema'),
            Type.Any({ description: ' Indicates if the data point is a row. ' }),
          ]),
        ),
        NullValue: Type.Optional(
          Type.Intersect([
            NullableBooleanSchema,
            Type.Any({ description: ' Indicates if the data point is null. ' }),
          ]),
        ),
      },
      { description: ' Datum represents a single data point in a query result. ' },
    ),
    DatumListSchema: Type.Array(Type.Ref('DatumSchema')),
    TimeSeriesDataPointSchema: Type.Object(
      {
        Time: Type.Intersect([
          TimestampSchema,
          Type.Any({ description: 'The timestamp when the measure value was collected.' }),
        ]),
        Value: Type.Intersect([
          Type.Ref('DatumSchema'),
          Type.Any({ description: 'The measure value for the data point.' }),
        ]),
      },
      {
        description:
          'The timeseries data type represents the values of a measure over time. A time series is an array of rows of timestamps and measure values, with rows sorted in ascending order of time. A TimeSeriesDataPoint is a single data point in the time series. It represents a tuple of (time, measure value) in a time series. ',
      },
    ),
  },
  'TimeSeriesDataPointSchema',
  { ref: 'TimeSeriesDataPoint' },
)

export type TimeSeriesDataPoint = Static<typeof TimeSeriesDataPointSchema>

export const RowListSchema = Type.Array(RowSchema, { ref: 'RowList' })

export type RowList = Static<typeof RowListSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const QueryStatusSchema = Type.Object(
  {
    ProgressPercentage: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The progress of the query, expressed as a percentage.' }),
      ]),
    ),
    CumulativeBytesScanned: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The amount of data scanned by the query in bytes. This is a cumulative sum and represents the total amount of bytes scanned since the query was started. ',
        }),
      ]),
    ),
    CumulativeBytesMetered: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The amount of data scanned by the query in bytes that you will be charged for. This is a cumulative sum and represents the total amount of data that you will be charged for since the query was started. The charge is applied only once and is either applied when the query completes running or when the query is cancelled. ',
        }),
      ]),
    ),
  },
  {
    ref: 'QueryStatus',
    description: 'Information about the status of the query, including progress and bytes scanned.',
  },
)

export type QueryStatus = Static<typeof QueryStatusSchema>

export const QueryResponseSchema = Type.Object(
  {
    QueryId: Type.Intersect([
      QueryIdSchema,
      Type.Any({ description: ' A unique ID for the given query. ' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' A pagination token that can be used again on a <code>Query</code> call to get the next set of results. ',
        }),
      ]),
    ),
    Rows: Type.Intersect([
      RowListSchema,
      Type.Any({ description: ' The result set rows returned by the query. ' }),
    ]),
    ColumnInfo: Type.Intersect([
      ColumnInfoListSchema,
      Type.Any({ description: ' The column data types of the returned result set. ' }),
    ]),
    QueryStatus: Type.Optional(
      Type.Intersect([
        QueryStatusSchema,
        Type.Any({
          description:
            'Information about the status of the query, including progress and bytes scanned.',
        }),
      ]),
    ),
  },
  { ref: 'QueryResponse' },
)

export type QueryResponse = Static<typeof QueryResponseSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  minLength: 32,
  maxLength: 128,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const MaxQueryResultsSchema = Type.Integer({
  ref: 'MaxQueryResults',
  minimum: 1,
  maximum: 1000,
})

export type MaxQueryResults = Static<typeof MaxQueryResultsSchema>

export const QueryRequestSchema = Type.Object(
  {
    QueryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({ description: ' The query to be run by Timestream. ' }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p> Unique, case-sensitive string of up to 64 ASCII characters specified when a <code>Query</code> request is made. Providing a <code>ClientToken</code> makes the call to <code>Query</code> <i>idempotent</i>. This means that running the same query repeatedly will produce the same result. In other words, making multiple identical <code>Query</code> requests has the same effect as making a single request. When using <code>ClientToken</code> in a query, note the following: </p> <ul> <li> <p> If the Query API is instantiated without a <code>ClientToken</code>, the Query SDK generates a <code>ClientToken</code> on your behalf.</p> </li> <li> <p>If the <code>Query</code> invocation only contains the <code>ClientToken</code> but does not include a <code>NextToken</code>, that invocation of <code>Query</code> is assumed to be a new query run.</p> </li> <li> <p>If the invocation contains <code>NextToken</code>, that particular invocation is assumed to be a subsequent invocation of a prior call to the Query API, and a result set is returned.</p> </li> <li> <p> After 4 hours, any request with the same <code>ClientToken</code> is treated as a new request. </p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            '<p> A pagination token used to return a set of results. When the <code>Query</code> API is invoked using <code>NextToken</code>, that particular invocation is assumed to be a subsequent invocation of a prior call to <code>Query</code>, and a result set is returned. However, if the <code>Query</code> invocation only contains the <code>ClientToken</code>, that invocation of <code>Query</code> is assumed to be a new query run. </p> <p>Note the following when using NextToken in a query:</p> <ul> <li> <p>A pagination token can be used for up to five <code>Query</code> invocations, OR for a duration of up to 1 hour – whichever comes first.</p> </li> <li> <p>Using the same <code>NextToken</code> will return the same set of records. To keep paginating through the result set, you must to use the most recent <code>nextToken</code>.</p> </li> <li> <p>Suppose a <code>Query</code> invocation returns two <code>NextToken</code> values, <code>TokenA</code> and <code>TokenB</code>. If <code>TokenB</code> is used in a subsequent <code>Query</code> invocation, then <code>TokenA</code> is invalidated and cannot be reused.</p> </li> <li> <p>To request a previous result set from a query after pagination has begun, you must re-invoke the Query API.</p> </li> <li> <p>The latest <code>NextToken</code> should be used to paginate until <code>null</code> is returned, at which point a new <code>NextToken</code> should be used.</p> </li> <li> <p> If the IAM principal of the query initiator and the result reader are not the same and/or the query initiator and the result reader do not have the same query string in the query requests, the query will fail with an <code>Invalid pagination token</code> error. </p> </li> </ul>',
        }),
      ]),
    ),
    MaxRows: Type.Optional(
      Type.Intersect([
        MaxQueryResultsSchema,
        Type.Any({
          description:
            '<p> The total number of rows to be returned in the <code>Query</code> output. The initial run of <code>Query</code> with a <code>MaxRows</code> value specified will return the result set of the query in two cases: </p> <ul> <li> <p>The size of the result is less than <code>1MB</code>.</p> </li> <li> <p>The number of rows in the result set is less than the value of <code>maxRows</code>.</p> </li> </ul> <p>Otherwise, the initial invocation of <code>Query</code> only returns a <code>NextToken</code>, which can then be used in subsequent calls to fetch the result set. To resume pagination, provide the <code>NextToken</code> value in the subsequent command.</p> <p>If the row size is large (e.g. a row has many columns), Timestream may return fewer rows to keep the response size from exceeding the 1 MB limit. If <code>MaxRows</code> is not provided, Timestream will send the necessary number of rows to meet the 1 MB limit.</p>',
        }),
      ]),
    ),
  },
  { ref: 'QueryRequest' },
)

export type QueryRequest = Static<typeof QueryRequestSchema>

export const QueryExecutionExceptionSchema = Type.Any({ ref: 'QueryExecutionException' })

export type QueryExecutionException = Static<typeof QueryExecutionExceptionSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'Identifies the Timestream resource to which tags should be added. This value is an Amazon Resource Name (ARN).',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags to be assigned to the Timestream resource.' }),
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
          'The Timestream resource that the tags will be removed from. This value is an Amazon Resource Name (ARN). ',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'A list of tags keys. Existing tags of the resource whose keys are members of this list will be removed from the Timestream resource. ',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateScheduledQueryRequestSchema = Type.Object(
  {
    ScheduledQueryArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'ARN of the scheuled query.' }),
    ]),
    State: Type.Intersect([
      ScheduledQueryStateSchema,
      Type.Any({ description: 'State of the scheduled query. ' }),
    ]),
  },
  { ref: 'UpdateScheduledQueryRequest' },
)

export type UpdateScheduledQueryRequest = Static<typeof UpdateScheduledQueryRequestSchema>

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

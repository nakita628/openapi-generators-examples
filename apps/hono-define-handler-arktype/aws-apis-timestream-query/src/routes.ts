import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const CancelQueryResponseSchema = type({
  'CancellationMessage?': type(StringSchema).and(
    type('unknown').describe(
      ' A <code>CancellationMessage</code> is returned when a <code>CancelQuery</code> request for the query specified by <code>QueryId</code> has already been issued. ',
    ),
  ),
})

export type CancelQueryResponse = typeof CancelQueryResponseSchema.infer

export const QueryIdSchema = type('string')
  .and(/[a-zA-Z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type QueryId = typeof QueryIdSchema.infer

export const CancelQueryRequestSchema = type({
  QueryId: type(QueryIdSchema).and(
    type('unknown').describe(
      ' The ID of the query that needs to be cancelled. <code>QueryID</code> is returned as part of the query result. ',
    ),
  ),
})

export type CancelQueryRequest = typeof CancelQueryRequestSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InvalidEndpointExceptionSchema = type('unknown')

export type InvalidEndpointException = typeof InvalidEndpointExceptionSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const CreateScheduledQueryResponseSchema = type({
  Arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('ARN for the created scheduled query.'),
  ),
})

export type CreateScheduledQueryResponse = typeof CreateScheduledQueryResponseSchema.infer

export const ScheduledQueryNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ScheduledQueryName = typeof ScheduledQueryNameSchema.infer

export const QueryStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'))

export type QueryString = typeof QueryStringSchema.infer

export const ScheduleExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ScheduleExpression = typeof ScheduleExpressionSchema.infer

export const ScheduleConfigurationSchema = type({
  ScheduleExpression: type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      'An expression that denotes when to trigger the scheduled query run. This can be a cron expression or a rate expression. ',
    ),
  ),
}).describe('Configuration of the schedule of the query.')

export type ScheduleConfiguration = typeof ScheduleConfigurationSchema.infer

export const SnsConfigurationSchema = type({
  TopicArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'SNS topic ARN that the scheduled query status notifications will be sent to.',
    ),
  ),
}).describe('Details on SNS that are required to send the notification.')

export type SnsConfiguration = typeof SnsConfigurationSchema.infer

export const NotificationConfigurationSchema = type({
  SnsConfiguration: type(SnsConfigurationSchema).and(
    type('unknown').describe('Details on SNS configuration. '),
  ),
}).describe(
  'Notification configuration for a scheduled query. A notification is sent by Timestream when a scheduled query is created, its state is updated or when it is deleted. ',
)

export type NotificationConfiguration = typeof NotificationConfigurationSchema.infer

export const ResourceNameSchema = type('string')

export type ResourceName = typeof ResourceNameSchema.infer

export const SchemaNameSchema = type('string')

export type SchemaName = typeof SchemaNameSchema.infer

export const DimensionValueTypeSchema = type("'VARCHAR'")

export type DimensionValueType = typeof DimensionValueTypeSchema.infer

export const DimensionMappingSchema = type({
  Name: type(SchemaNameSchema).and(type('unknown').describe('Column name from query result.')),
  DimensionValueType: type(DimensionValueTypeSchema).and(
    type('unknown').describe('Type for the dimension. '),
  ),
}).describe(
  'This type is used to map column(s) from the query result to a dimension in the destination table.',
)

export type DimensionMapping = typeof DimensionMappingSchema.infer

export const DimensionMappingListSchema = type(DimensionMappingSchema).array()

export type DimensionMappingList = typeof DimensionMappingListSchema.infer

export const ScalarMeasureValueTypeSchema = type(
  "'BIGINT' | 'BOOLEAN' | 'DOUBLE' | 'VARCHAR' | 'TIMESTAMP'",
)

export type ScalarMeasureValueType = typeof ScalarMeasureValueTypeSchema.infer

export const MultiMeasureAttributeMappingSchema = type({
  SourceColumn: type(SchemaNameSchema).and(
    type('unknown').describe('Source column from where the attribute value is to be read.'),
  ),
  'TargetMultiMeasureAttributeName?': type(SchemaNameSchema).and(
    type('unknown').describe(
      'Custom name to be used for attribute name in derived table. If not provided, source column name would be used.',
    ),
  ),
  MeasureValueType: type(ScalarMeasureValueTypeSchema).and(
    type('unknown').describe('Type of the attribute to be read from the source column.'),
  ),
}).describe('Attribute mapping for MULTI value measures.')

export type MultiMeasureAttributeMapping = typeof MultiMeasureAttributeMappingSchema.infer

export const MultiMeasureAttributeMappingListSchema = type(
  type(MultiMeasureAttributeMappingSchema).array(),
).and(type('unknown[] >= 1'))

export type MultiMeasureAttributeMappingList = typeof MultiMeasureAttributeMappingListSchema.infer

export const MultiMeasureMappingsSchema = type({
  'TargetMultiMeasureName?': type(SchemaNameSchema).and(
    type('unknown').describe(
      'The name of the target multi-measure name in the derived table. This input is required when measureNameColumn is not provided. If MeasureNameColumn is provided, then value from that column will be used as multi-measure name.',
    ),
  ),
  MultiMeasureAttributeMappings: type(MultiMeasureAttributeMappingListSchema).and(
    type('unknown').describe(
      'Required. Attribute mappings to be used for mapping query results to ingest data for multi-measure attributes.',
    ),
  ),
}).describe(
  'Only one of MixedMeasureMappings or MultiMeasureMappings is to be provided. MultiMeasureMappings can be used to ingest data as multi measures in the derived table.',
)

export type MultiMeasureMappings = typeof MultiMeasureMappingsSchema.infer

export const MeasureValueTypeSchema = type("'BIGINT' | 'BOOLEAN' | 'DOUBLE' | 'VARCHAR' | 'MULTI'")

export type MeasureValueType = typeof MeasureValueTypeSchema.infer

export const MixedMeasureMappingSchema = type({
  'MeasureName?': type(SchemaNameSchema).and(
    type('unknown').describe(
      'Refers to the value of measure_name in a result row. This field is required if MeasureNameColumn is provided.',
    ),
  ),
  'SourceColumn?': type(SchemaNameSchema).and(
    type('unknown').describe(
      'This field refers to the source column from which measure-value is to be read for result materialization.',
    ),
  ),
  'TargetMeasureName?': type(SchemaNameSchema).and(
    type('unknown').describe(
      'Target measure name to be used. If not provided, the target measure name by default would be measure-name if provided, or sourceColumn otherwise. ',
    ),
  ),
  MeasureValueType: type(MeasureValueTypeSchema).and(
    type('unknown').describe(
      'Type of the value that is to be read from sourceColumn. If the mapping is for MULTI, use MeasureValueType.MULTI.',
    ),
  ),
  'MultiMeasureAttributeMappings?': type(MultiMeasureAttributeMappingListSchema).and(
    type('unknown').describe(
      'Required when measureValueType is MULTI. Attribute mappings for MULTI value measures.',
    ),
  ),
}).describe(
  'MixedMeasureMappings are mappings that can be used to ingest data into a mixture of narrow and multi measures in the derived table.',
)

export type MixedMeasureMapping = typeof MixedMeasureMappingSchema.infer

export const MixedMeasureMappingListSchema = type(type(MixedMeasureMappingSchema).array()).and(
  type('unknown[] >= 1'),
)

export type MixedMeasureMappingList = typeof MixedMeasureMappingListSchema.infer

export const TimestreamConfigurationSchema = type({
  DatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'Name of Timestream database to which the query result will be written.',
    ),
  ),
  TableName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'Name of Timestream table that the query result will be written to. The table should be within the same database that is provided in Timestream configuration.',
    ),
  ),
  TimeColumn: type(SchemaNameSchema).and(
    type('unknown').describe(
      'Column from query result that should be used as the time column in destination table. Column type for this should be TIMESTAMP.',
    ),
  ),
  DimensionMappings: type(DimensionMappingListSchema).and(
    type('unknown').describe(
      ' This is to allow mapping column(s) from the query result to the dimension in the destination table. ',
    ),
  ),
  'MultiMeasureMappings?': type(MultiMeasureMappingsSchema).and(
    type('unknown').describe('Multi-measure mappings.'),
  ),
  'MixedMeasureMappings?': type(MixedMeasureMappingListSchema).and(
    type('unknown').describe('Specifies how to map measures to multi-measure records.'),
  ),
  'MeasureNameColumn?': type(SchemaNameSchema).and(
    type('unknown').describe('Name of the measure column.'),
  ),
}).describe(
  ' Configuration to write data into Timestream database and table. This configuration allows the user to map the query result select columns into the destination table columns. ',
)

export type TimestreamConfiguration = typeof TimestreamConfigurationSchema.infer

export const TargetConfigurationSchema = type({
  TimestreamConfiguration: type(TimestreamConfigurationSchema).and(
    type('unknown').describe(
      'Configuration needed to write data into the Timestream database and table.',
    ),
  ),
}).describe('Configuration used for writing the output of a query.')

export type TargetConfiguration = typeof TargetConfigurationSchema.infer

export const ClientTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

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
    type('unknown').describe('The key of the tag. Tag keys are case sensitive. '),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'The value of the tag. Tag values are case sensitive and can be null. ',
    ),
  ),
}).describe(
  'A tag is a label that you assign to a Timestream database and/or table. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize databases and/or tables, for example, by purpose, owner, or environment. ',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const StringValue2048Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type StringValue2048 = typeof StringValue2048Schema.infer

export const S3BucketNameSchema = type('string')
  .and(/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3ObjectKeyPrefixSchema = type('string')
  .and(/[a-zA-Z0-9|!\-_*'\(\)]([a-zA-Z0-9]|[!\-_*'\(\)\/.])+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 896 || ctx.mustBe('at most 896 characters'))

export type S3ObjectKeyPrefix = typeof S3ObjectKeyPrefixSchema.infer

export const S3EncryptionOptionSchema = type("'SSE_S3' | 'SSE_KMS'")

export type S3EncryptionOption = typeof S3EncryptionOptionSchema.infer

export const S3ConfigurationSchema = type({
  BucketName: type(S3BucketNameSchema).and(
    type('unknown').describe(' Name of the S3 bucket under which error reports will be created.'),
  ),
  'ObjectKeyPrefix?': type(S3ObjectKeyPrefixSchema).and(
    type('unknown').describe(
      ' Prefix for the error report key. Timestream by default adds the following prefix to the error report path. ',
    ),
  ),
  'EncryptionOption?': type(S3EncryptionOptionSchema).and(
    type('unknown').describe(
      ' Encryption at rest options for the error reports. If no encryption option is specified, Timestream will choose SSE_S3 as default. ',
    ),
  ),
}).describe('Details on S3 location for error reports that result from running a query. ')

export type S3Configuration = typeof S3ConfigurationSchema.infer

export const ErrorReportConfigurationSchema = type({
  S3Configuration: type(S3ConfigurationSchema).and(
    type('unknown').describe('The S3 configuration for the error reports.'),
  ),
}).describe('Configuration required for error reporting.')

export type ErrorReportConfiguration = typeof ErrorReportConfigurationSchema.infer

export const CreateScheduledQueryRequestSchema = type({
  Name: type(ScheduledQueryNameSchema).and(
    type('unknown').describe('Name of the scheduled query.'),
  ),
  QueryString: type(QueryStringSchema).and(
    type('unknown').describe(
      '<p>The query string to run. Parameter names can be specified in the query string <code>@</code> character followed by an identifier. The named Parameter <code>@scheduled_runtime</code> is reserved and can be used in the query to get the time at which the query is scheduled to run.</p> <p>The timestamp calculated according to the ScheduleConfiguration parameter, will be the value of <code>@scheduled_runtime</code> paramater for each query run. For example, consider an instance of a scheduled query executing on 2021-12-01 00:00:00. For this instance, the <code>@scheduled_runtime</code> parameter is initialized to the timestamp 2021-12-01 00:00:00 when invoking the query.</p>',
    ),
  ),
  ScheduleConfiguration: type(ScheduleConfigurationSchema).and(
    type('unknown').describe('The schedule configuration for the query.'),
  ),
  NotificationConfiguration: type(NotificationConfigurationSchema).and(
    type('unknown').describe(
      'Notification configuration for the scheduled query. A notification is sent by Timestream when a query run finishes, when the state is updated or when you delete it. ',
    ),
  ),
  'TargetConfiguration?': type(TargetConfigurationSchema).and(
    type('unknown').describe('Configuration used for writing the result of a query.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      '<p>Using a ClientToken makes the call to CreateScheduledQuery idempotent, in other words, making the same request repeatedly will produce the same result. Making multiple identical CreateScheduledQuery requests has the same effect as making a single request. </p> <ul> <li> <p> If CreateScheduledQuery is called without a <code>ClientToken</code>, the Query SDK generates a <code>ClientToken</code> on your behalf.</p> </li> <li> <p> After 8 hours, any request with the same <code>ClientToken</code> is treated as a new request. </p> </li> </ul>',
    ),
  ),
  ScheduledQueryExecutionRoleArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN for the IAM role that Timestream will assume when running the scheduled query. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('A list of key-value pairs to label the scheduled query.'),
  ),
  'KmsKeyId?': type(StringValue2048Schema).and(
    type('unknown').describe(
      '<p>The Amazon KMS key used to encrypt the scheduled query resource, at-rest. If the Amazon KMS key is not specified, the scheduled query resource will be encrypted with a Timestream owned Amazon KMS key. To specify a KMS key, use the key ID, key ARN, alias name, or alias ARN. When using an alias name, prefix the name with <i>alias/</i> </p> <p>If ErrorReportConfiguration uses <code>SSE_KMS</code> as encryption type, the same KmsKeyId is used to encrypt the error report at rest.</p>',
    ),
  ),
  ErrorReportConfiguration: type(ErrorReportConfigurationSchema).and(
    type('unknown').describe(
      'Configuration for error reporting. Error reports will be generated when a problem is encountered when writing the query results. ',
    ),
  ),
})

export type CreateScheduledQueryRequest = typeof CreateScheduledQueryRequestSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const DeleteScheduledQueryRequestSchema = type({
  ScheduledQueryArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the scheduled query. '),
  ),
})

export type DeleteScheduledQueryRequest = typeof DeleteScheduledQueryRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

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

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Time = typeof TimeSchema.infer

export const ScheduledQueryStateSchema = type("'ENABLED' | 'DISABLED'")

export type ScheduledQueryState = typeof ScheduledQueryStateSchema.infer

export const ScheduledQueryRunStatusSchema = type(
  "'AUTO_TRIGGER_SUCCESS' | 'AUTO_TRIGGER_FAILURE' | 'MANUAL_TRIGGER_SUCCESS' | 'MANUAL_TRIGGER_FAILURE'",
)

export type ScheduledQueryRunStatus = typeof ScheduledQueryRunStatusSchema.infer

export const ExecutionStatsSchema = type({
  'ExecutionTimeInMillis?': type(LongSchema).and(
    type('unknown').describe(
      'Total time, measured in milliseconds, that was needed for the scheduled query run to complete.',
    ),
  ),
  'DataWrites?': type(LongSchema).and(
    type('unknown').describe(
      'Data writes metered for records ingested in a single scheduled query run.',
    ),
  ),
  'BytesMetered?': type(LongSchema).and(
    type('unknown').describe('Bytes metered for a single scheduled query run.'),
  ),
  'RecordsIngested?': type(LongSchema).and(
    type('unknown').describe('The number of records ingested for a single scheduled query run. '),
  ),
  'QueryResultRows?': type(LongSchema).and(
    type('unknown').describe(
      'Number of rows present in the output from running a query before ingestion to destination data source.',
    ),
  ),
}).describe('Statistics for a single scheduled query run.')

export type ExecutionStats = typeof ExecutionStatsSchema.infer

export const S3ObjectKeySchema = type('string')

export type S3ObjectKey = typeof S3ObjectKeySchema.infer

export const S3ReportLocationSchema = type({
  'BucketName?': type(S3BucketNameSchema).and(type('unknown').describe(' S3 bucket name. ')),
  'ObjectKey?': type(S3ObjectKeySchema).and(type('unknown').describe('S3 key. ')),
}).describe(' S3 report location for the scheduled query run.')

export type S3ReportLocation = typeof S3ReportLocationSchema.infer

export const ErrorReportLocationSchema = type({
  'S3ReportLocation?': type(S3ReportLocationSchema).and(
    type('unknown').describe('The S3 location where error reports are written.'),
  ),
}).describe('This contains the location of the error report for a single scheduled query call. ')

export type ErrorReportLocation = typeof ErrorReportLocationSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const ScheduledQueryRunSummarySchema = type({
  'InvocationTime?': type(TimeSchema).and(
    type('unknown').describe(
      'InvocationTime for this run. This is the time at which the query is scheduled to run. Parameter <code>@scheduled_runtime</code> can be used in the query to get the value. ',
    ),
  ),
  'TriggerTime?': type(TimeSchema).and(
    type('unknown').describe('The actual time when the query was run.'),
  ),
  'RunStatus?': type(ScheduledQueryRunStatusSchema).and(
    type('unknown').describe('The status of a scheduled query run.'),
  ),
  'ExecutionStats?': type(ExecutionStatsSchema).and(
    type('unknown').describe('Runtime statistics for a scheduled run.'),
  ),
  'ErrorReportLocation?': type(ErrorReportLocationSchema).and(
    type('unknown').describe('S3 location for error report.'),
  ),
  'FailureReason?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'Error message for the scheduled query in case of failure. You might have to look at the error report to get more detailed error reasons. ',
    ),
  ),
}).describe('Run summary for the scheduled query')

export type ScheduledQueryRunSummary = typeof ScheduledQueryRunSummarySchema.infer

export const ScheduledQueryRunSummaryListSchema = type(ScheduledQueryRunSummarySchema).array()

export type ScheduledQueryRunSummaryList = typeof ScheduledQueryRunSummaryListSchema.infer

export const ScheduledQueryDescriptionSchema = type({
  Arn: type(AmazonResourceNameSchema).and(type('unknown').describe('Scheduled query ARN.')),
  Name: type(ScheduledQueryNameSchema).and(
    type('unknown').describe('Name of the scheduled query.'),
  ),
  QueryString: type(QueryStringSchema).and(type('unknown').describe('The query to be run.')),
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe('Creation time of the scheduled query.'),
  ),
  State: type(ScheduledQueryStateSchema).and(
    type('unknown').describe('State of the scheduled query. '),
  ),
  'PreviousInvocationTime?': type(TimeSchema).and(
    type('unknown').describe('Last time the query was run.'),
  ),
  'NextInvocationTime?': type(TimeSchema).and(
    type('unknown').describe('The next time the scheduled query is scheduled to run.'),
  ),
  ScheduleConfiguration: type(ScheduleConfigurationSchema).and(
    type('unknown').describe('Schedule configuration.'),
  ),
  NotificationConfiguration: type(NotificationConfigurationSchema).and(
    type('unknown').describe('Notification configuration.'),
  ),
  'TargetConfiguration?': type(TargetConfigurationSchema).and(
    type('unknown').describe('Scheduled query target store configuration.'),
  ),
  'ScheduledQueryExecutionRoleArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('IAM role that Timestream uses to run the schedule query.'),
  ),
  'KmsKeyId?': type(StringValue2048Schema).and(
    type('unknown').describe(
      'A customer provided KMS key used to encrypt the scheduled query resource.',
    ),
  ),
  'ErrorReportConfiguration?': type(ErrorReportConfigurationSchema).and(
    type('unknown').describe('Error-reporting configuration for the scheduled query.'),
  ),
  'LastRunSummary?': type(ScheduledQueryRunSummarySchema).and(
    type('unknown').describe('Runtime summary for the last scheduled query run. '),
  ),
  'RecentlyFailedRuns?': type(ScheduledQueryRunSummaryListSchema).and(
    type('unknown').describe('Runtime summary for the last five failed scheduled query runs.'),
  ),
}).describe('Structure that describes scheduled query.')

export type ScheduledQueryDescription = typeof ScheduledQueryDescriptionSchema.infer

export const DescribeScheduledQueryResponseSchema = type({
  ScheduledQuery: type(ScheduledQueryDescriptionSchema).and(
    type('unknown').describe('The scheduled query.'),
  ),
})

export type DescribeScheduledQueryResponse = typeof DescribeScheduledQueryResponseSchema.infer

export const DescribeScheduledQueryRequestSchema = type({
  ScheduledQueryArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the scheduled query.'),
  ),
})

export type DescribeScheduledQueryRequest = typeof DescribeScheduledQueryRequestSchema.infer

export const ExecuteScheduledQueryRequestSchema = type({
  ScheduledQueryArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('ARN of the scheduled query.'),
  ),
  InvocationTime: type(TimeSchema).and(
    type('unknown').describe(
      'The timestamp in UTC. Query will be run as if it was invoked at this timestamp. ',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(type('unknown').describe('Not used. ')),
})

export type ExecuteScheduledQueryRequest = typeof ExecuteScheduledQueryRequestSchema.infer

export const TimestreamDestinationSchema = type({
  'DatabaseName?': type(ResourceNameSchema).and(
    type('unknown').describe('Timestream database name. '),
  ),
  'TableName?': type(ResourceNameSchema).and(type('unknown').describe('Timestream table name. ')),
}).describe('Destination for scheduled query.')

export type TimestreamDestination = typeof TimestreamDestinationSchema.infer

export const TargetDestinationSchema = type({
  'TimestreamDestination?': type(TimestreamDestinationSchema).and(
    type('unknown').describe('Query result destination details for Timestream data source.'),
  ),
}).describe(
  'Destination details to write data for a target data source. Current supported data source is Timestream.',
)

export type TargetDestination = typeof TargetDestinationSchema.infer

export const ScheduledQuerySchema = type({
  Arn: type(AmazonResourceNameSchema).and(type('unknown').describe('The Amazon Resource Name.')),
  Name: type(ScheduledQueryNameSchema).and(
    type('unknown').describe('The name of the scheduled query.'),
  ),
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe('The creation time of the scheduled query.'),
  ),
  State: type(ScheduledQueryStateSchema).and(
    type('unknown').describe('State of scheduled query. '),
  ),
  'PreviousInvocationTime?': type(TimeSchema).and(
    type('unknown').describe('The last time the scheduled query was run.'),
  ),
  'NextInvocationTime?': type(TimeSchema).and(
    type('unknown').describe('The next time the scheduled query is to be run.'),
  ),
  'ErrorReportConfiguration?': type(ErrorReportConfigurationSchema).and(
    type('unknown').describe('Configuration for scheduled query error reporting.'),
  ),
  'TargetDestination?': type(TargetDestinationSchema).and(
    type('unknown').describe(
      'Target data source where final scheduled query result will be written.',
    ),
  ),
  'LastRunStatus?': type(ScheduledQueryRunStatusSchema).and(
    type('unknown').describe('Status of the last scheduled query run.'),
  ),
}).describe('Scheduled Query')

export type ScheduledQuery = typeof ScheduledQuerySchema.infer

export const ScheduledQueryListSchema = type(ScheduledQuerySchema).array()

export type ScheduledQueryList = typeof ScheduledQueryListSchema.infer

export const NextScheduledQueriesResultsTokenSchema = type('string')

export type NextScheduledQueriesResultsToken = typeof NextScheduledQueriesResultsTokenSchema.infer

export const ListScheduledQueriesResponseSchema = type({
  ScheduledQueries: type(ScheduledQueryListSchema).and(
    type('unknown').describe('A list of scheduled queries.'),
  ),
  'NextToken?': type(NextScheduledQueriesResultsTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListScheduledQueriesResponse = typeof ListScheduledQueriesResponseSchema.infer

export const MaxScheduledQueriesResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxScheduledQueriesResults = typeof MaxScheduledQueriesResultsSchema.infer

export const ListScheduledQueriesRequestSchema = type({
  'MaxResults?': type(MaxScheduledQueriesResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return in the output. If the total number of items available is more than the value specified, a <code>NextToken</code> is provided in the output. To resume pagination, provide the <code>NextToken</code> value as the argument to the subsequent call to <code>ListScheduledQueriesRequest</code>.',
    ),
  ),
  'NextToken?': type(NextScheduledQueriesResultsTokenSchema).and(
    type('unknown').describe(' A pagination token to resume pagination.'),
  ),
})

export type ListScheduledQueriesRequest = typeof ListScheduledQueriesRequestSchema.infer

export const NextTagsForResourceResultsTokenSchema = type('string')

export type NextTagsForResourceResultsToken = typeof NextTagsForResourceResultsTokenSchema.infer

export const ListTagsForResourceResponseSchema = type({
  Tags: type(TagListSchema).and(
    type('unknown').describe('The tags currently associated with the Timestream resource. '),
  ),
  'NextToken?': type(NextTagsForResourceResultsTokenSchema).and(
    type('unknown').describe(
      'A pagination token to resume pagination with a subsequent call to <code>ListTagsForResourceResponse</code>.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const MaxTagsForResourceResultSchema = type('number.integer >= 1 & number.integer <= 200')

export type MaxTagsForResourceResult = typeof MaxTagsForResourceResultSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
    ),
  ),
  'MaxResults?': type(MaxTagsForResourceResultSchema).and(
    type('unknown').describe('The maximum number of tags to return.'),
  ),
  'NextToken?': type(NextTagsForResourceResultsTokenSchema).and(
    type('unknown').describe('A pagination token to resume pagination.'),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ScalarTypeSchema = type(
  "'VARCHAR' | 'BOOLEAN' | 'BIGINT' | 'DOUBLE' | 'TIMESTAMP' | 'DATE' | 'TIME' | 'INTERVAL_DAY_TO_SECOND' | 'INTERVAL_YEAR_TO_MONTH' | 'UNKNOWN' | 'INTEGER'",
)

export type ScalarType = typeof ScalarTypeSchema.infer

export const TypeSchema = scope({
  ScalarTypeSchema: ScalarTypeSchema,
  StringSchema: StringSchema,
  TypeSchema: [
    {
      'ScalarType?': [
        'ScalarTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'Indicates if the column is of type string, integer, Boolean, double, timestamp, date, time. ',
        ],
      ],
      'ArrayColumnInfo?': [
        'ColumnInfoSchema',
        '&',
        ['unknown', '@', 'Indicates if the column is an array.'],
      ],
      'TimeSeriesMeasureValueColumnInfo?': [
        'ColumnInfoSchema',
        '&',
        ['unknown', '@', 'Indicates if the column is a timeseries data type.'],
      ],
      'RowColumnInfo?': [
        'ColumnInfoListSchema',
        '&',
        ['unknown', '@', 'Indicates if the column is a row.'],
      ],
    },
    '@',
    'Contains the data type of a column in a query result set. The data type can be scalar or complex. The supported scalar data types are integers, Boolean, string, double, timestamp, date, time, and intervals. The supported complex data types are arrays, rows, and timeseries.',
  ],
  ColumnInfoSchema: [
    {
      'Name?': [
        'StringSchema',
        '&',
        [
          'unknown',
          '@',
          ' The name of the result set column. The name of the result set is available for columns of all data types except for arrays. ',
        ],
      ],
      Type: [
        'TypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The data type of the result set column. The data type can be a scalar or complex. Scalar data types are integers, strings, doubles, Booleans, and others. Complex data types are types such as arrays, rows, and others. ',
        ],
      ],
    },
    '@',
    ' Contains the metadata for query results such as the column names, data types, and other attributes. ',
  ],
  ColumnInfoListSchema: 'ColumnInfoSchema[]',
}).export().TypeSchema

export type Type = typeof TypeSchema.infer

export const ColumnInfoSchema = scope({
  ScalarTypeSchema: ScalarTypeSchema,
  StringSchema: StringSchema,
  TypeSchema: [
    {
      'ScalarType?': [
        'ScalarTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'Indicates if the column is of type string, integer, Boolean, double, timestamp, date, time. ',
        ],
      ],
      'ArrayColumnInfo?': [
        'ColumnInfoSchema',
        '&',
        ['unknown', '@', 'Indicates if the column is an array.'],
      ],
      'TimeSeriesMeasureValueColumnInfo?': [
        'ColumnInfoSchema',
        '&',
        ['unknown', '@', 'Indicates if the column is a timeseries data type.'],
      ],
      'RowColumnInfo?': [
        'ColumnInfoListSchema',
        '&',
        ['unknown', '@', 'Indicates if the column is a row.'],
      ],
    },
    '@',
    'Contains the data type of a column in a query result set. The data type can be scalar or complex. The supported scalar data types are integers, Boolean, string, double, timestamp, date, time, and intervals. The supported complex data types are arrays, rows, and timeseries.',
  ],
  ColumnInfoSchema: [
    {
      'Name?': [
        'StringSchema',
        '&',
        [
          'unknown',
          '@',
          ' The name of the result set column. The name of the result set is available for columns of all data types except for arrays. ',
        ],
      ],
      Type: [
        'TypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The data type of the result set column. The data type can be a scalar or complex. Scalar data types are integers, strings, doubles, Booleans, and others. Complex data types are types such as arrays, rows, and others. ',
        ],
      ],
    },
    '@',
    ' Contains the metadata for query results such as the column names, data types, and other attributes. ',
  ],
  ColumnInfoListSchema: 'ColumnInfoSchema[]',
}).export().ColumnInfoSchema

export type ColumnInfo = typeof ColumnInfoSchema.infer

export const ColumnInfoListSchema = scope({
  ScalarTypeSchema: ScalarTypeSchema,
  StringSchema: StringSchema,
  TypeSchema: [
    {
      'ScalarType?': [
        'ScalarTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'Indicates if the column is of type string, integer, Boolean, double, timestamp, date, time. ',
        ],
      ],
      'ArrayColumnInfo?': [
        'ColumnInfoSchema',
        '&',
        ['unknown', '@', 'Indicates if the column is an array.'],
      ],
      'TimeSeriesMeasureValueColumnInfo?': [
        'ColumnInfoSchema',
        '&',
        ['unknown', '@', 'Indicates if the column is a timeseries data type.'],
      ],
      'RowColumnInfo?': [
        'ColumnInfoListSchema',
        '&',
        ['unknown', '@', 'Indicates if the column is a row.'],
      ],
    },
    '@',
    'Contains the data type of a column in a query result set. The data type can be scalar or complex. The supported scalar data types are integers, Boolean, string, double, timestamp, date, time, and intervals. The supported complex data types are arrays, rows, and timeseries.',
  ],
  ColumnInfoSchema: [
    {
      'Name?': [
        'StringSchema',
        '&',
        [
          'unknown',
          '@',
          ' The name of the result set column. The name of the result set is available for columns of all data types except for arrays. ',
        ],
      ],
      Type: [
        'TypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The data type of the result set column. The data type can be a scalar or complex. Scalar data types are integers, strings, doubles, Booleans, and others. Complex data types are types such as arrays, rows, and others. ',
        ],
      ],
    },
    '@',
    ' Contains the metadata for query results such as the column names, data types, and other attributes. ',
  ],
  ColumnInfoListSchema: 'ColumnInfoSchema[]',
}).export().ColumnInfoListSchema

export type ColumnInfoList = typeof ColumnInfoListSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const SelectColumnSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('Name of the column.')),
  'Type?': TypeSchema,
  'DatabaseName?': type(ResourceNameSchema).and(
    type('unknown').describe(' Database that has this column.'),
  ),
  'TableName?': type(ResourceNameSchema).and(
    type('unknown').describe('Table within the database that has this column. '),
  ),
  'Aliased?': type(NullableBooleanSchema).and(
    type('unknown').describe('True, if the column name was aliased by the query. False otherwise.'),
  ),
}).describe('Details of the column that is returned by the query. ')

export type SelectColumn = typeof SelectColumnSchema.infer

export const SelectColumnListSchema = type(SelectColumnSchema).array()

export type SelectColumnList = typeof SelectColumnListSchema.infer

export const ParameterMappingSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('Parameter name.')),
  Type: TypeSchema,
}).describe('Mapping for named parameters.')

export type ParameterMapping = typeof ParameterMappingSchema.infer

export const ParameterMappingListSchema = type(ParameterMappingSchema).array()

export type ParameterMappingList = typeof ParameterMappingListSchema.infer

export const PrepareQueryResponseSchema = type({
  QueryString: type(QueryStringSchema).and(
    type('unknown').describe('The query string that you want prepare.'),
  ),
  Columns: type(SelectColumnListSchema).and(
    type('unknown').describe('A list of SELECT clause columns of the submitted query string. '),
  ),
  Parameters: type(ParameterMappingListSchema).and(
    type('unknown').describe('A list of parameters used in the submitted query string. '),
  ),
})

export type PrepareQueryResponse = typeof PrepareQueryResponseSchema.infer

export const PrepareQueryRequestSchema = type({
  QueryString: type(QueryStringSchema).and(
    type('unknown').describe(
      'The Timestream query string that you want to use as a prepared statement. Parameter names can be specified in the query string <code>@</code> character followed by an identifier. ',
    ),
  ),
  'ValidateOnly?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'By setting this value to <code>true</code>, Timestream will only validate that the query string is a valid Timestream query, and not store the prepared query for later use.',
    ),
  ),
})

export type PrepareQueryRequest = typeof PrepareQueryRequestSchema.infer

export const PaginationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ScalarValueSchema = type('string')

export type ScalarValue = typeof ScalarValueSchema.infer

export const TimestampSchema = type('string')

export type Timestamp = typeof TimestampSchema.infer

export const RowSchema = scope({
  ScalarValueSchema: ScalarValueSchema,
  NullableBooleanSchema: NullableBooleanSchema,
  TimestampSchema: TimestampSchema,
  RowSchema: [
    {
      Data: [
        'DatumListSchema',
        '&',
        ['unknown', '@', 'List of data points in a single row of the result set.'],
      ],
    },
    '@',
    'Represents a single row in the query results.',
  ],
  TimeSeriesDataPointSchema: [
    {
      Time: [
        'TimestampSchema',
        '&',
        ['unknown', '@', 'The timestamp when the measure value was collected.'],
      ],
      Value: ['DatumSchema', '&', ['unknown', '@', 'The measure value for the data point.']],
    },
    '@',
    'The timeseries data type represents the values of a measure over time. A time series is an array of rows of timestamps and measure values, with rows sorted in ascending order of time. A TimeSeriesDataPoint is a single data point in the time series. It represents a tuple of (time, measure value) in a time series. ',
  ],
  TimeSeriesDataPointListSchema: 'TimeSeriesDataPointSchema[]',
  DatumSchema: [
    {
      'ScalarValue?': [
        'ScalarValueSchema',
        '&',
        [
          'unknown',
          '@',
          ' Indicates if the data point is a scalar value such as integer, string, double, or Boolean. ',
        ],
      ],
      'TimeSeriesValue?': [
        'TimeSeriesDataPointListSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is a timeseries data type. '],
      ],
      'ArrayValue?': [
        'DatumListSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is an array. '],
      ],
      'RowValue?': ['RowSchema', '&', ['unknown', '@', ' Indicates if the data point is a row. ']],
      'NullValue?': [
        'NullableBooleanSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is null. '],
      ],
    },
    '@',
    ' Datum represents a single data point in a query result. ',
  ],
  DatumListSchema: 'DatumSchema[]',
}).export().RowSchema

export type Row = typeof RowSchema.infer

export const DatumListSchema = scope({
  ScalarValueSchema: ScalarValueSchema,
  NullableBooleanSchema: NullableBooleanSchema,
  TimestampSchema: TimestampSchema,
  RowSchema: [
    {
      Data: [
        'DatumListSchema',
        '&',
        ['unknown', '@', 'List of data points in a single row of the result set.'],
      ],
    },
    '@',
    'Represents a single row in the query results.',
  ],
  TimeSeriesDataPointSchema: [
    {
      Time: [
        'TimestampSchema',
        '&',
        ['unknown', '@', 'The timestamp when the measure value was collected.'],
      ],
      Value: ['DatumSchema', '&', ['unknown', '@', 'The measure value for the data point.']],
    },
    '@',
    'The timeseries data type represents the values of a measure over time. A time series is an array of rows of timestamps and measure values, with rows sorted in ascending order of time. A TimeSeriesDataPoint is a single data point in the time series. It represents a tuple of (time, measure value) in a time series. ',
  ],
  TimeSeriesDataPointListSchema: 'TimeSeriesDataPointSchema[]',
  DatumSchema: [
    {
      'ScalarValue?': [
        'ScalarValueSchema',
        '&',
        [
          'unknown',
          '@',
          ' Indicates if the data point is a scalar value such as integer, string, double, or Boolean. ',
        ],
      ],
      'TimeSeriesValue?': [
        'TimeSeriesDataPointListSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is a timeseries data type. '],
      ],
      'ArrayValue?': [
        'DatumListSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is an array. '],
      ],
      'RowValue?': ['RowSchema', '&', ['unknown', '@', ' Indicates if the data point is a row. ']],
      'NullValue?': [
        'NullableBooleanSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is null. '],
      ],
    },
    '@',
    ' Datum represents a single data point in a query result. ',
  ],
  DatumListSchema: 'DatumSchema[]',
}).export().DatumListSchema

export type DatumList = typeof DatumListSchema.infer

export const DatumSchema = scope({
  ScalarValueSchema: ScalarValueSchema,
  NullableBooleanSchema: NullableBooleanSchema,
  TimestampSchema: TimestampSchema,
  RowSchema: [
    {
      Data: [
        'DatumListSchema',
        '&',
        ['unknown', '@', 'List of data points in a single row of the result set.'],
      ],
    },
    '@',
    'Represents a single row in the query results.',
  ],
  TimeSeriesDataPointSchema: [
    {
      Time: [
        'TimestampSchema',
        '&',
        ['unknown', '@', 'The timestamp when the measure value was collected.'],
      ],
      Value: ['DatumSchema', '&', ['unknown', '@', 'The measure value for the data point.']],
    },
    '@',
    'The timeseries data type represents the values of a measure over time. A time series is an array of rows of timestamps and measure values, with rows sorted in ascending order of time. A TimeSeriesDataPoint is a single data point in the time series. It represents a tuple of (time, measure value) in a time series. ',
  ],
  TimeSeriesDataPointListSchema: 'TimeSeriesDataPointSchema[]',
  DatumSchema: [
    {
      'ScalarValue?': [
        'ScalarValueSchema',
        '&',
        [
          'unknown',
          '@',
          ' Indicates if the data point is a scalar value such as integer, string, double, or Boolean. ',
        ],
      ],
      'TimeSeriesValue?': [
        'TimeSeriesDataPointListSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is a timeseries data type. '],
      ],
      'ArrayValue?': [
        'DatumListSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is an array. '],
      ],
      'RowValue?': ['RowSchema', '&', ['unknown', '@', ' Indicates if the data point is a row. ']],
      'NullValue?': [
        'NullableBooleanSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is null. '],
      ],
    },
    '@',
    ' Datum represents a single data point in a query result. ',
  ],
  DatumListSchema: 'DatumSchema[]',
}).export().DatumSchema

export type Datum = typeof DatumSchema.infer

export const TimeSeriesDataPointListSchema = scope({
  ScalarValueSchema: ScalarValueSchema,
  NullableBooleanSchema: NullableBooleanSchema,
  TimestampSchema: TimestampSchema,
  RowSchema: [
    {
      Data: [
        'DatumListSchema',
        '&',
        ['unknown', '@', 'List of data points in a single row of the result set.'],
      ],
    },
    '@',
    'Represents a single row in the query results.',
  ],
  TimeSeriesDataPointSchema: [
    {
      Time: [
        'TimestampSchema',
        '&',
        ['unknown', '@', 'The timestamp when the measure value was collected.'],
      ],
      Value: ['DatumSchema', '&', ['unknown', '@', 'The measure value for the data point.']],
    },
    '@',
    'The timeseries data type represents the values of a measure over time. A time series is an array of rows of timestamps and measure values, with rows sorted in ascending order of time. A TimeSeriesDataPoint is a single data point in the time series. It represents a tuple of (time, measure value) in a time series. ',
  ],
  TimeSeriesDataPointListSchema: 'TimeSeriesDataPointSchema[]',
  DatumSchema: [
    {
      'ScalarValue?': [
        'ScalarValueSchema',
        '&',
        [
          'unknown',
          '@',
          ' Indicates if the data point is a scalar value such as integer, string, double, or Boolean. ',
        ],
      ],
      'TimeSeriesValue?': [
        'TimeSeriesDataPointListSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is a timeseries data type. '],
      ],
      'ArrayValue?': [
        'DatumListSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is an array. '],
      ],
      'RowValue?': ['RowSchema', '&', ['unknown', '@', ' Indicates if the data point is a row. ']],
      'NullValue?': [
        'NullableBooleanSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is null. '],
      ],
    },
    '@',
    ' Datum represents a single data point in a query result. ',
  ],
  DatumListSchema: 'DatumSchema[]',
}).export().TimeSeriesDataPointListSchema

export type TimeSeriesDataPointList = typeof TimeSeriesDataPointListSchema.infer

export const TimeSeriesDataPointSchema = scope({
  ScalarValueSchema: ScalarValueSchema,
  NullableBooleanSchema: NullableBooleanSchema,
  TimestampSchema: TimestampSchema,
  RowSchema: [
    {
      Data: [
        'DatumListSchema',
        '&',
        ['unknown', '@', 'List of data points in a single row of the result set.'],
      ],
    },
    '@',
    'Represents a single row in the query results.',
  ],
  TimeSeriesDataPointSchema: [
    {
      Time: [
        'TimestampSchema',
        '&',
        ['unknown', '@', 'The timestamp when the measure value was collected.'],
      ],
      Value: ['DatumSchema', '&', ['unknown', '@', 'The measure value for the data point.']],
    },
    '@',
    'The timeseries data type represents the values of a measure over time. A time series is an array of rows of timestamps and measure values, with rows sorted in ascending order of time. A TimeSeriesDataPoint is a single data point in the time series. It represents a tuple of (time, measure value) in a time series. ',
  ],
  TimeSeriesDataPointListSchema: 'TimeSeriesDataPointSchema[]',
  DatumSchema: [
    {
      'ScalarValue?': [
        'ScalarValueSchema',
        '&',
        [
          'unknown',
          '@',
          ' Indicates if the data point is a scalar value such as integer, string, double, or Boolean. ',
        ],
      ],
      'TimeSeriesValue?': [
        'TimeSeriesDataPointListSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is a timeseries data type. '],
      ],
      'ArrayValue?': [
        'DatumListSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is an array. '],
      ],
      'RowValue?': ['RowSchema', '&', ['unknown', '@', ' Indicates if the data point is a row. ']],
      'NullValue?': [
        'NullableBooleanSchema',
        '&',
        ['unknown', '@', ' Indicates if the data point is null. '],
      ],
    },
    '@',
    ' Datum represents a single data point in a query result. ',
  ],
  DatumListSchema: 'DatumSchema[]',
}).export().TimeSeriesDataPointSchema

export type TimeSeriesDataPoint = typeof TimeSeriesDataPointSchema.infer

export const RowListSchema = type(RowSchema).array()

export type RowList = typeof RowListSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const QueryStatusSchema = type({
  'ProgressPercentage?': type(DoubleSchema).and(
    type('unknown').describe('The progress of the query, expressed as a percentage.'),
  ),
  'CumulativeBytesScanned?': type(LongSchema).and(
    type('unknown').describe(
      'The amount of data scanned by the query in bytes. This is a cumulative sum and represents the total amount of bytes scanned since the query was started. ',
    ),
  ),
  'CumulativeBytesMetered?': type(LongSchema).and(
    type('unknown').describe(
      'The amount of data scanned by the query in bytes that you will be charged for. This is a cumulative sum and represents the total amount of data that you will be charged for since the query was started. The charge is applied only once and is either applied when the query completes running or when the query is cancelled. ',
    ),
  ),
}).describe('Information about the status of the query, including progress and bytes scanned.')

export type QueryStatus = typeof QueryStatusSchema.infer

export const QueryResponseSchema = type({
  QueryId: type(QueryIdSchema).and(type('unknown').describe(' A unique ID for the given query. ')),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' A pagination token that can be used again on a <code>Query</code> call to get the next set of results. ',
    ),
  ),
  Rows: type(RowListSchema).and(
    type('unknown').describe(' The result set rows returned by the query. '),
  ),
  ColumnInfo: type(ColumnInfoListSchema).and(
    type('unknown').describe(' The column data types of the returned result set. '),
  ),
  'QueryStatus?': type(QueryStatusSchema).and(
    type('unknown').describe(
      'Information about the status of the query, including progress and bytes scanned.',
    ),
  ),
})

export type QueryResponse = typeof QueryResponseSchema.infer

export const ClientRequestTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const MaxQueryResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxQueryResults = typeof MaxQueryResultsSchema.infer

export const QueryRequestSchema = type({
  QueryString: type(QueryStringSchema).and(
    type('unknown').describe(' The query to be run by Timestream. '),
  ),
  'ClientToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p> Unique, case-sensitive string of up to 64 ASCII characters specified when a <code>Query</code> request is made. Providing a <code>ClientToken</code> makes the call to <code>Query</code> <i>idempotent</i>. This means that running the same query repeatedly will produce the same result. In other words, making multiple identical <code>Query</code> requests has the same effect as making a single request. When using <code>ClientToken</code> in a query, note the following: </p> <ul> <li> <p> If the Query API is instantiated without a <code>ClientToken</code>, the Query SDK generates a <code>ClientToken</code> on your behalf.</p> </li> <li> <p>If the <code>Query</code> invocation only contains the <code>ClientToken</code> but does not include a <code>NextToken</code>, that invocation of <code>Query</code> is assumed to be a new query run.</p> </li> <li> <p>If the invocation contains <code>NextToken</code>, that particular invocation is assumed to be a subsequent invocation of a prior call to the Query API, and a result set is returned.</p> </li> <li> <p> After 4 hours, any request with the same <code>ClientToken</code> is treated as a new request. </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      '<p> A pagination token used to return a set of results. When the <code>Query</code> API is invoked using <code>NextToken</code>, that particular invocation is assumed to be a subsequent invocation of a prior call to <code>Query</code>, and a result set is returned. However, if the <code>Query</code> invocation only contains the <code>ClientToken</code>, that invocation of <code>Query</code> is assumed to be a new query run. </p> <p>Note the following when using NextToken in a query:</p> <ul> <li> <p>A pagination token can be used for up to five <code>Query</code> invocations, OR for a duration of up to 1 hour – whichever comes first.</p> </li> <li> <p>Using the same <code>NextToken</code> will return the same set of records. To keep paginating through the result set, you must to use the most recent <code>nextToken</code>.</p> </li> <li> <p>Suppose a <code>Query</code> invocation returns two <code>NextToken</code> values, <code>TokenA</code> and <code>TokenB</code>. If <code>TokenB</code> is used in a subsequent <code>Query</code> invocation, then <code>TokenA</code> is invalidated and cannot be reused.</p> </li> <li> <p>To request a previous result set from a query after pagination has begun, you must re-invoke the Query API.</p> </li> <li> <p>The latest <code>NextToken</code> should be used to paginate until <code>null</code> is returned, at which point a new <code>NextToken</code> should be used.</p> </li> <li> <p> If the IAM principal of the query initiator and the result reader are not the same and/or the query initiator and the result reader do not have the same query string in the query requests, the query will fail with an <code>Invalid pagination token</code> error. </p> </li> </ul>',
    ),
  ),
  'MaxRows?': type(MaxQueryResultsSchema).and(
    type('unknown').describe(
      '<p> The total number of rows to be returned in the <code>Query</code> output. The initial run of <code>Query</code> with a <code>MaxRows</code> value specified will return the result set of the query in two cases: </p> <ul> <li> <p>The size of the result is less than <code>1MB</code>.</p> </li> <li> <p>The number of rows in the result set is less than the value of <code>maxRows</code>.</p> </li> </ul> <p>Otherwise, the initial invocation of <code>Query</code> only returns a <code>NextToken</code>, which can then be used in subsequent calls to fetch the result set. To resume pagination, provide the <code>NextToken</code> value in the subsequent command.</p> <p>If the row size is large (e.g. a row has many columns), Timestream may return fewer rows to keep the response size from exceeding the 1 MB limit. If <code>MaxRows</code> is not provided, Timestream will send the necessary number of rows to meet the 1 MB limit.</p>',
    ),
  ),
})

export type QueryRequest = typeof QueryRequestSchema.infer

export const QueryExecutionExceptionSchema = type('unknown')

export type QueryExecutionException = typeof QueryExecutionExceptionSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'Identifies the Timestream resource to which tags should be added. This value is an Amazon Resource Name (ARN).',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the Timestream resource.'),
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
      'The Timestream resource that the tags will be removed from. This value is an Amazon Resource Name (ARN). ',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'A list of tags keys. Existing tags of the resource whose keys are members of this list will be removed from the Timestream resource. ',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateScheduledQueryRequestSchema = type({
  ScheduledQueryArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('ARN of the scheuled query.'),
  ),
  State: type(ScheduledQueryStateSchema).and(
    type('unknown').describe('State of the scheduled query. '),
  ),
})

export type UpdateScheduledQueryRequest = typeof UpdateScheduledQueryRequestSchema.infer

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

export const postXAmzTargetTimestream20181101CancelQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.CancelQuery'",
    })['~standard'],
  },
  json: { '~standard': CancelQueryRequestSchema['~standard'] },
  response: { '~standard': CancelQueryResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101CreateScheduledQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.CreateScheduledQuery'",
    })['~standard'],
  },
  json: { '~standard': CreateScheduledQueryRequestSchema['~standard'] },
  response: { '~standard': CreateScheduledQueryResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101DeleteScheduledQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.DeleteScheduledQuery'",
    })['~standard'],
  },
  json: { '~standard': DeleteScheduledQueryRequestSchema['~standard'] },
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

export const postXAmzTargetTimestream20181101DescribeScheduledQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.DescribeScheduledQuery'",
    })['~standard'],
  },
  json: { '~standard': DescribeScheduledQueryRequestSchema['~standard'] },
  response: { '~standard': DescribeScheduledQueryResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101ExecuteScheduledQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.ExecuteScheduledQuery'",
    })['~standard'],
  },
  json: { '~standard': ExecuteScheduledQueryRequestSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101ListScheduledQueriesHandler = defineHandler({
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
      'x-amz-target': "'Timestream_20181101.ListScheduledQueries'",
    })['~standard'],
  },
  json: { '~standard': ListScheduledQueriesRequestSchema['~standard'] },
  response: { '~standard': ListScheduledQueriesResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101ListTagsForResourceHandler = defineHandler({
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
      'x-amz-target': "'Timestream_20181101.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101PrepareQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.PrepareQuery'",
    })['~standard'],
  },
  json: { '~standard': PrepareQueryRequestSchema['~standard'] },
  response: { '~standard': PrepareQueryResponseSchema['~standard'] },
})

export const postXAmzTargetTimestream20181101QueryHandler = defineHandler({
  query: { '~standard': type({ 'MaxRows?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.Query'",
    })['~standard'],
  },
  json: { '~standard': QueryRequestSchema['~standard'] },
  response: { '~standard': QueryResponseSchema['~standard'] },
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

export const postXAmzTargetTimestream20181101UpdateScheduledQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.UpdateScheduledQuery'",
    })['~standard'],
  },
  json: { '~standard': UpdateScheduledQueryRequestSchema['~standard'] },
})

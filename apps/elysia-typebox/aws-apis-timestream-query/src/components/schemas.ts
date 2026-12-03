import { t } from 'elysia'

export const StringSchema = t.String()

export const CancelQueryResponseSchema = t.Object({
  CancellationMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const QueryIdSchema = t.String({ pattern: '[a-zA-Z0-9]+', minLength: 1, maxLength: 64 })

export const CancelQueryRequestSchema = t.Object(
  { QueryId: t.Intersect([QueryIdSchema, t.Unknown()]) },
  { title: 'CancelQueryRequest' },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const InvalidEndpointExceptionSchema = t.Unknown()

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 2048 })

export const CreateScheduledQueryResponseSchema = t.Object({
  Arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
})

export const ScheduledQueryNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 64,
})

export const QueryStringSchema = t.String({ minLength: 1, maxLength: 262144 })

export const ScheduleExpressionSchema = t.String({ minLength: 1, maxLength: 256 })

export const ScheduleConfigurationSchema = t.Object(
  { ScheduleExpression: t.Intersect([ScheduleExpressionSchema, t.Unknown()]) },
  { description: 'Configuration of the schedule of the query.' },
)

export const SnsConfigurationSchema = t.Object(
  { TopicArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { description: 'Details on SNS that are required to send the notification.' },
)

export const NotificationConfigurationSchema = t.Object(
  { SnsConfiguration: t.Intersect([SnsConfigurationSchema, t.Unknown()]) },
  {
    description:
      'Notification configuration for a scheduled query. A notification is sent by Timestream when a scheduled query is created, its state is updated or when it is deleted. ',
  },
)

export const ResourceNameSchema = t.String()

export const SchemaNameSchema = t.String()

export const DimensionValueTypeSchema = t.Literal('VARCHAR')

export const DimensionMappingSchema = t.Object(
  {
    Name: t.Intersect([SchemaNameSchema, t.Unknown()]),
    DimensionValueType: t.Intersect([DimensionValueTypeSchema, t.Unknown()]),
  },
  {
    description:
      'This type is used to map column(s) from the query result to a dimension in the destination table.',
  },
)

export const DimensionMappingListSchema = t.Array(DimensionMappingSchema)

export const ScalarMeasureValueTypeSchema = t.UnionEnum(
  ['BIGINT', 'BOOLEAN', 'DOUBLE', 'VARCHAR', 'TIMESTAMP'],
  { default: undefined },
)

export const MultiMeasureAttributeMappingSchema = t.Object(
  {
    SourceColumn: t.Intersect([SchemaNameSchema, t.Unknown()]),
    TargetMultiMeasureAttributeName: t.Optional(t.Intersect([SchemaNameSchema, t.Unknown()])),
    MeasureValueType: t.Intersect([ScalarMeasureValueTypeSchema, t.Unknown()]),
  },
  { description: 'Attribute mapping for MULTI value measures.' },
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
  {
    description:
      'Only one of MixedMeasureMappings or MultiMeasureMappings is to be provided. MultiMeasureMappings can be used to ingest data as multi measures in the derived table.',
  },
)

export const MeasureValueTypeSchema = t.UnionEnum(
  ['BIGINT', 'BOOLEAN', 'DOUBLE', 'VARCHAR', 'MULTI'],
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
  {
    description:
      'MixedMeasureMappings are mappings that can be used to ingest data into a mixture of narrow and multi measures in the derived table.',
  },
)

export const MixedMeasureMappingListSchema = t.Array(MixedMeasureMappingSchema, { minItems: 1 })

export const TimestreamConfigurationSchema = t.Object(
  {
    DatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    TableName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    TimeColumn: t.Intersect([SchemaNameSchema, t.Unknown()]),
    DimensionMappings: t.Intersect([DimensionMappingListSchema, t.Unknown()]),
    MultiMeasureMappings: t.Optional(t.Intersect([MultiMeasureMappingsSchema, t.Unknown()])),
    MixedMeasureMappings: t.Optional(t.Intersect([MixedMeasureMappingListSchema, t.Unknown()])),
    MeasureNameColumn: t.Optional(t.Intersect([SchemaNameSchema, t.Unknown()])),
  },
  {
    description:
      ' Configuration to write data into Timestream database and table. This configuration allows the user to map the query result select columns into the destination table columns. ',
  },
)

export const TargetConfigurationSchema = t.Object(
  { TimestreamConfiguration: t.Intersect([TimestreamConfigurationSchema, t.Unknown()]) },
  { description: 'Configuration used for writing the output of a query.' },
)

export const ClientTokenSchema = t.String({ minLength: 32, maxLength: 128 })

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'A tag is a label that you assign to a Timestream database and/or table. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize databases and/or tables, for example, by purpose, owner, or environment. ',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const StringValue2048Schema = t.String({ minLength: 1, maxLength: 2048 })

export const S3BucketNameSchema = t.String({
  pattern: '[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]',
  minLength: 3,
  maxLength: 63,
})

export const S3ObjectKeyPrefixSchema = t.String({
  pattern: "[a-zA-Z0-9|!\\-_*'\\(\\)]([a-zA-Z0-9]|[!\\-_*'\\(\\)\\/.])+",
  minLength: 1,
  maxLength: 896,
})

export const S3EncryptionOptionSchema = t.UnionEnum(['SSE_S3', 'SSE_KMS'], { default: undefined })

export const S3ConfigurationSchema = t.Object(
  {
    BucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    ObjectKeyPrefix: t.Optional(t.Intersect([S3ObjectKeyPrefixSchema, t.Unknown()])),
    EncryptionOption: t.Optional(t.Intersect([S3EncryptionOptionSchema, t.Unknown()])),
  },
  { description: 'Details on S3 location for error reports that result from running a query. ' },
)

export const ErrorReportConfigurationSchema = t.Object(
  { S3Configuration: t.Intersect([S3ConfigurationSchema, t.Unknown()]) },
  { description: 'Configuration required for error reporting.' },
)

export const CreateScheduledQueryRequestSchema = t.Object(
  {
    Name: t.Intersect([ScheduledQueryNameSchema, t.Unknown()]),
    QueryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    ScheduleConfiguration: t.Intersect([ScheduleConfigurationSchema, t.Unknown()]),
    NotificationConfiguration: t.Intersect([NotificationConfigurationSchema, t.Unknown()]),
    TargetConfiguration: t.Optional(t.Intersect([TargetConfigurationSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    ScheduledQueryExecutionRoleArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringValue2048Schema, t.Unknown()])),
    ErrorReportConfiguration: t.Intersect([ErrorReportConfigurationSchema, t.Unknown()]),
  },
  { title: 'CreateScheduledQueryRequest' },
)

export const ConflictExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const DeleteScheduledQueryRequestSchema = t.Object(
  { ScheduledQueryArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteScheduledQueryRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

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

export const TimeSchema = t.Date()

export const ScheduledQueryStateSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const ScheduledQueryRunStatusSchema = t.UnionEnum(
  [
    'AUTO_TRIGGER_SUCCESS',
    'AUTO_TRIGGER_FAILURE',
    'MANUAL_TRIGGER_SUCCESS',
    'MANUAL_TRIGGER_FAILURE',
  ],
  { default: undefined },
)

export const ExecutionStatsSchema = t.Object(
  {
    ExecutionTimeInMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    DataWrites: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    BytesMetered: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    RecordsIngested: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    QueryResultRows: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Statistics for a single scheduled query run.' },
)

export const S3ObjectKeySchema = t.String()

export const S3ReportLocationSchema = t.Object(
  {
    BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    ObjectKey: t.Optional(t.Intersect([S3ObjectKeySchema, t.Unknown()])),
  },
  { description: ' S3 report location for the scheduled query run.' },
)

export const ErrorReportLocationSchema = t.Object(
  { S3ReportLocation: t.Optional(t.Intersect([S3ReportLocationSchema, t.Unknown()])) },
  {
    description:
      'This contains the location of the error report for a single scheduled query call. ',
  },
)

export const ErrorMessageSchema = t.String()

export const ScheduledQueryRunSummarySchema = t.Object(
  {
    InvocationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    TriggerTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    RunStatus: t.Optional(t.Intersect([ScheduledQueryRunStatusSchema, t.Unknown()])),
    ExecutionStats: t.Optional(t.Intersect([ExecutionStatsSchema, t.Unknown()])),
    ErrorReportLocation: t.Optional(t.Intersect([ErrorReportLocationSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Run summary for the scheduled query' },
)

export const ScheduledQueryRunSummaryListSchema = t.Array(ScheduledQueryRunSummarySchema)

export const ScheduledQueryDescriptionSchema = t.Object(
  {
    Arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Name: t.Intersect([ScheduledQueryNameSchema, t.Unknown()]),
    QueryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    State: t.Intersect([ScheduledQueryStateSchema, t.Unknown()]),
    PreviousInvocationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    NextInvocationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    ScheduleConfiguration: t.Intersect([ScheduleConfigurationSchema, t.Unknown()]),
    NotificationConfiguration: t.Intersect([NotificationConfigurationSchema, t.Unknown()]),
    TargetConfiguration: t.Optional(t.Intersect([TargetConfigurationSchema, t.Unknown()])),
    ScheduledQueryExecutionRoleArn: t.Optional(
      t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    ),
    KmsKeyId: t.Optional(t.Intersect([StringValue2048Schema, t.Unknown()])),
    ErrorReportConfiguration: t.Optional(
      t.Intersect([ErrorReportConfigurationSchema, t.Unknown()]),
    ),
    LastRunSummary: t.Optional(t.Intersect([ScheduledQueryRunSummarySchema, t.Unknown()])),
    RecentlyFailedRuns: t.Optional(t.Intersect([ScheduledQueryRunSummaryListSchema, t.Unknown()])),
  },
  { description: 'Structure that describes scheduled query.' },
)

export const DescribeScheduledQueryResponseSchema = t.Object({
  ScheduledQuery: t.Intersect([ScheduledQueryDescriptionSchema, t.Unknown()]),
})

export const DescribeScheduledQueryRequestSchema = t.Object(
  { ScheduledQueryArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'DescribeScheduledQueryRequest' },
)

export const ExecuteScheduledQueryRequestSchema = t.Object(
  {
    ScheduledQueryArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    InvocationTime: t.Intersect([TimeSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'ExecuteScheduledQueryRequest' },
)

export const TimestreamDestinationSchema = t.Object(
  {
    DatabaseName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  { description: 'Destination for scheduled query.' },
)

export const TargetDestinationSchema = t.Object(
  { TimestreamDestination: t.Optional(t.Intersect([TimestreamDestinationSchema, t.Unknown()])) },
  {
    description:
      'Destination details to write data for a target data source. Current supported data source is Timestream.',
  },
)

export const ScheduledQuerySchema = t.Object(
  {
    Arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Name: t.Intersect([ScheduledQueryNameSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    State: t.Intersect([ScheduledQueryStateSchema, t.Unknown()]),
    PreviousInvocationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    NextInvocationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    ErrorReportConfiguration: t.Optional(
      t.Intersect([ErrorReportConfigurationSchema, t.Unknown()]),
    ),
    TargetDestination: t.Optional(t.Intersect([TargetDestinationSchema, t.Unknown()])),
    LastRunStatus: t.Optional(t.Intersect([ScheduledQueryRunStatusSchema, t.Unknown()])),
  },
  { description: 'Scheduled Query' },
)

export const ScheduledQueryListSchema = t.Array(ScheduledQuerySchema)

export const NextScheduledQueriesResultsTokenSchema = t.String()

export const ListScheduledQueriesResponseSchema = t.Object({
  ScheduledQueries: t.Intersect([ScheduledQueryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextScheduledQueriesResultsTokenSchema, t.Unknown()])),
})

export const MaxScheduledQueriesResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListScheduledQueriesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxScheduledQueriesResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextScheduledQueriesResultsTokenSchema, t.Unknown()])),
  },
  { title: 'ListScheduledQueriesRequest' },
)

export const NextTagsForResourceResultsTokenSchema = t.String()

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Intersect([TagListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTagsForResourceResultsTokenSchema, t.Unknown()])),
})

export const MaxTagsForResourceResultSchema = t.Integer({ minimum: 1, maximum: 200 })

export const ListTagsForResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxTagsForResourceResultSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTagsForResourceResultsTokenSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const ScalarTypeSchema = t.UnionEnum(
  [
    'VARCHAR',
    'BOOLEAN',
    'BIGINT',
    'DOUBLE',
    'TIMESTAMP',
    'DATE',
    'TIME',
    'INTERVAL_DAY_TO_SECOND',
    'INTERVAL_YEAR_TO_MONTH',
    'UNKNOWN',
    'INTEGER',
  ],
  { default: undefined },
)

const ColumnInfoListModule = t.Module({
  ColumnInfoList: t.Array(t.Ref('ColumnInfo')),
  ColumnInfo: t.Object(
    {
      Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      Type: t.Intersect([t.Ref('Type'), t.Unknown()]),
    },
    {
      description:
        ' Contains the metadata for query results such as the column names, data types, and other attributes. ',
    },
  ),
  Type: t.Object(
    {
      ScalarType: t.Optional(t.Intersect([ScalarTypeSchema, t.Unknown()])),
      ArrayColumnInfo: t.Optional(t.Intersect([t.Ref('ColumnInfo'), t.Unknown()])),
      TimeSeriesMeasureValueColumnInfo: t.Optional(t.Intersect([t.Ref('ColumnInfo'), t.Unknown()])),
      RowColumnInfo: t.Optional(t.Intersect([t.Ref('ColumnInfoList'), t.Unknown()])),
    },
    {
      description:
        'Contains the data type of a column in a query result set. The data type can be scalar or complex. The supported scalar data types are integers, Boolean, string, double, timestamp, date, time, and intervals. The supported complex data types are arrays, rows, and timeseries.',
    },
  ),
})

export const ColumnInfoListSchema = ColumnInfoListModule.Import('ColumnInfoList')

export const ColumnInfoSchema = ColumnInfoListModule.Import('ColumnInfo')

export const TypeSchema = ColumnInfoListModule.Import('Type')

export const NullableBooleanSchema = t.Boolean()

export const SelectColumnSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(TypeSchema),
    DatabaseName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Aliased: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'Details of the column that is returned by the query. ' },
)

export const SelectColumnListSchema = t.Array(SelectColumnSchema)

export const ParameterMappingSchema = t.Object(
  { Name: t.Intersect([StringSchema, t.Unknown()]), Type: TypeSchema },
  { description: 'Mapping for named parameters.' },
)

export const ParameterMappingListSchema = t.Array(ParameterMappingSchema)

export const PrepareQueryResponseSchema = t.Object({
  QueryString: t.Intersect([QueryStringSchema, t.Unknown()]),
  Columns: t.Intersect([SelectColumnListSchema, t.Unknown()]),
  Parameters: t.Intersect([ParameterMappingListSchema, t.Unknown()]),
})

export const PrepareQueryRequestSchema = t.Object(
  {
    QueryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    ValidateOnly: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'PrepareQueryRequest' },
)

export const PaginationTokenSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ScalarValueSchema = t.String()

export const TimestampSchema = t.String()

const TimeSeriesDataPointModule = t.Module({
  TimeSeriesDataPoint: t.Object(
    {
      Time: t.Intersect([TimestampSchema, t.Unknown()]),
      Value: t.Intersect([t.Ref('Datum'), t.Unknown()]),
    },
    {
      description:
        'The timeseries data type represents the values of a measure over time. A time series is an array of rows of timestamps and measure values, with rows sorted in ascending order of time. A TimeSeriesDataPoint is a single data point in the time series. It represents a tuple of (time, measure value) in a time series. ',
    },
  ),
  TimeSeriesDataPointList: t.Array(t.Ref('TimeSeriesDataPoint')),
  Datum: t.Object(
    {
      ScalarValue: t.Optional(t.Intersect([ScalarValueSchema, t.Unknown()])),
      TimeSeriesValue: t.Optional(t.Intersect([t.Ref('TimeSeriesDataPointList'), t.Unknown()])),
      ArrayValue: t.Optional(t.Intersect([t.Ref('DatumList'), t.Unknown()])),
      RowValue: t.Optional(t.Intersect([t.Ref('Row'), t.Unknown()])),
      NullValue: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    },
    { description: ' Datum represents a single data point in a query result. ' },
  ),
  DatumList: t.Array(t.Ref('Datum')),
  Row: t.Object(
    { Data: t.Intersect([t.Ref('DatumList'), t.Unknown()]) },
    { description: 'Represents a single row in the query results.' },
  ),
})

export const TimeSeriesDataPointSchema = TimeSeriesDataPointModule.Import('TimeSeriesDataPoint')

export const TimeSeriesDataPointListSchema =
  TimeSeriesDataPointModule.Import('TimeSeriesDataPointList')

export const DatumSchema = TimeSeriesDataPointModule.Import('Datum')

export const DatumListSchema = TimeSeriesDataPointModule.Import('DatumList')

export const RowSchema = TimeSeriesDataPointModule.Import('Row')

export const RowListSchema = t.Array(RowSchema)

export const DoubleSchema = t.Number({ format: 'double' })

export const QueryStatusSchema = t.Object(
  {
    ProgressPercentage: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CumulativeBytesScanned: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CumulativeBytesMetered: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description: 'Information about the status of the query, including progress and bytes scanned.',
  },
)

export const QueryResponseSchema = t.Object({
  QueryId: t.Intersect([QueryIdSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Rows: t.Intersect([RowListSchema, t.Unknown()]),
  ColumnInfo: t.Intersect([ColumnInfoListSchema, t.Unknown()]),
  QueryStatus: t.Optional(t.Intersect([QueryStatusSchema, t.Unknown()])),
})

export const ClientRequestTokenSchema = t.String({ minLength: 32, maxLength: 128 })

export const MaxQueryResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const QueryRequestSchema = t.Object(
  {
    QueryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxRows: t.Optional(t.Intersect([MaxQueryResultsSchema, t.Unknown()])),
  },
  { title: 'QueryRequest' },
)

export const QueryExecutionExceptionSchema = t.Unknown()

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

export const UpdateScheduledQueryRequestSchema = t.Object(
  {
    ScheduledQueryArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    State: t.Intersect([ScheduledQueryStateSchema, t.Unknown()]),
  },
  { title: 'UpdateScheduledQueryRequest' },
)

import { t } from 'elysia'

export const LogGroupNameSchema = t.String({
  pattern: '[\\.\\-_/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export const KmsKeyIdSchema = t.String({ maxLength: 256 })

export const ResourceIdentifierSchema = t.String({
  pattern: '[\\w+=/:,.@\\-\\*]*',
  minLength: 1,
  maxLength: 2048,
})

export const AssociateKmsKeyRequestSchema = t.Object(
  {
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    kmsKeyId: t.Intersect([KmsKeyIdSchema, t.Unknown()]),
    resourceIdentifier: t.Optional(t.Intersect([ResourceIdentifierSchema, t.Unknown()])),
  },
  { title: 'AssociateKmsKeyRequest' },
)

export const InvalidParameterExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const OperationAbortedExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const ExportTaskIdSchema = t.String({ minLength: 1, maxLength: 512 })

export const CancelExportTaskRequestSchema = t.Object(
  { taskId: t.Intersect([ExportTaskIdSchema, t.Unknown()]) },
  { title: 'CancelExportTaskRequest' },
)

export const InvalidOperationExceptionSchema = t.Unknown()

export const CreateExportTaskResponseSchema = t.Object({
  taskId: t.Optional(t.Intersect([ExportTaskIdSchema, t.Unknown()])),
})

export const ExportTaskNameSchema = t.String({ minLength: 1, maxLength: 512 })

export const LogStreamNameSchema = t.String({ pattern: '[^:*]*', minLength: 1, maxLength: 512 })

export const TimestampSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ExportDestinationBucketSchema = t.String({ minLength: 1, maxLength: 512 })

export const ExportDestinationPrefixSchema = t.String()

export const CreateExportTaskRequestSchema = t.Object(
  {
    taskName: t.Optional(t.Intersect([ExportTaskNameSchema, t.Unknown()])),
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    logStreamNamePrefix: t.Optional(t.Intersect([LogStreamNameSchema, t.Unknown()])),
    from: t.Intersect([TimestampSchema, t.Unknown()]),
    to: t.Intersect([TimestampSchema, t.Unknown()]),
    destination: t.Intersect([ExportDestinationBucketSchema, t.Unknown()]),
    destinationPrefix: t.Optional(t.Intersect([ExportDestinationPrefixSchema, t.Unknown()])),
  },
  { title: 'CreateExportTaskRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export const TagsSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const CreateLogGroupRequestSchema = t.Object(
  {
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    kmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateLogGroupRequest' },
)

export const CreateLogStreamRequestSchema = t.Object(
  {
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    logStreamName: t.Intersect([LogStreamNameSchema, t.Unknown()]),
  },
  { title: 'CreateLogStreamRequest' },
)

export const PolicyNameSchema = t.String()

export const PolicyTypeSchema = t.Literal('DATA_PROTECTION_POLICY')

export const DeleteAccountPolicyRequestSchema = t.Object(
  {
    policyName: t.Intersect([PolicyNameSchema, t.Unknown()]),
    policyType: t.Intersect([PolicyTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteAccountPolicyRequest' },
)

export const LogGroupIdentifierSchema = t.String({
  pattern: '[\\w#+=/:,.@-]*',
  minLength: 1,
  maxLength: 2048,
})

export const DeleteDataProtectionPolicyRequestSchema = t.Object(
  { logGroupIdentifier: t.Intersect([LogGroupIdentifierSchema, t.Unknown()]) },
  { title: 'DeleteDataProtectionPolicyRequest' },
)

export const DestinationNameSchema = t.String({ pattern: '[^:*]*', minLength: 1, maxLength: 512 })

export const DeleteDestinationRequestSchema = t.Object(
  { destinationName: t.Intersect([DestinationNameSchema, t.Unknown()]) },
  { title: 'DeleteDestinationRequest' },
)

export const DeleteLogGroupRequestSchema = t.Object(
  { logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]) },
  { title: 'DeleteLogGroupRequest' },
)

export const DeleteLogStreamRequestSchema = t.Object(
  {
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    logStreamName: t.Intersect([LogStreamNameSchema, t.Unknown()]),
  },
  { title: 'DeleteLogStreamRequest' },
)

export const FilterNameSchema = t.String({ pattern: '[^:*]*', minLength: 1, maxLength: 512 })

export const DeleteMetricFilterRequestSchema = t.Object(
  {
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    filterName: t.Intersect([FilterNameSchema, t.Unknown()]),
  },
  { title: 'DeleteMetricFilterRequest' },
)

export const SuccessSchema = t.Boolean()

export const DeleteQueryDefinitionResponseSchema = t.Object({
  success: t.Optional(t.Intersect([SuccessSchema, t.Unknown()])),
})

export const QueryIdSchema = t.String({ minLength: 0, maxLength: 256 })

export const DeleteQueryDefinitionRequestSchema = t.Object(
  { queryDefinitionId: t.Intersect([QueryIdSchema, t.Unknown()]) },
  { title: 'DeleteQueryDefinitionRequest' },
)

export const DeleteResourcePolicyRequestSchema = t.Object(
  { policyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])) },
  { title: 'DeleteResourcePolicyRequest' },
)

export const DeleteRetentionPolicyRequestSchema = t.Object(
  { logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]) },
  { title: 'DeleteRetentionPolicyRequest' },
)

export const DeleteSubscriptionFilterRequestSchema = t.Object(
  {
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    filterName: t.Intersect([FilterNameSchema, t.Unknown()]),
  },
  { title: 'DeleteSubscriptionFilterRequest' },
)

export const AccountPolicyDocumentSchema = t.String()

export const ScopeSchema = t.Literal('ALL')

export const AccountIdSchema = t.String({ pattern: '^\\d{12}$', minLength: 12, maxLength: 12 })

export const AccountPolicySchema = t.Object(
  {
    policyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    policyDocument: t.Optional(t.Intersect([AccountPolicyDocumentSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    policyType: t.Optional(t.Intersect([PolicyTypeSchema, t.Unknown()])),
    scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  {
    description: 'A structure that contains information about one CloudWatch Logs account policy.',
  },
)

export const AccountPoliciesSchema = t.Array(AccountPolicySchema)

export const DescribeAccountPoliciesResponseSchema = t.Object({
  accountPolicies: t.Optional(t.Intersect([AccountPoliciesSchema, t.Unknown()])),
})

export const AccountIdsSchema = t.Array(AccountIdSchema, { minItems: 0, maxItems: 20 })

export const DescribeAccountPoliciesRequestSchema = t.Object(
  {
    policyType: t.Intersect([PolicyTypeSchema, t.Unknown()]),
    policyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    accountIdentifiers: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
  },
  { title: 'DescribeAccountPoliciesRequest' },
)

export const TargetArnSchema = t.String({ minLength: 1 })

export const RoleArnSchema = t.String({ minLength: 1 })

export const AccessPolicySchema = t.String({ minLength: 1 })

export const ArnSchema = t.String()

export const DestinationSchema = t.Object(
  {
    destinationName: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
    targetArn: t.Optional(t.Intersect([TargetArnSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    accessPolicy: t.Optional(t.Intersect([AccessPolicySchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Represents a cross-account destination that receives subscription log events.' },
)

export const DestinationsSchema = t.Array(DestinationSchema)

export const NextTokenSchema = t.String({
  minLength: 1,
  description: 'The token for the next set of items to return. The token expires after 24 hours.',
})

export const DescribeDestinationsResponseSchema = t.Object({
  destinations: t.Optional(t.Intersect([DestinationsSchema, t.Unknown()])),
  nextToken: t.Optional(NextTokenSchema),
})

export const DescribeLimitSchema = t.Integer({ minimum: 1, maximum: 50 })

export const DescribeDestinationsRequestSchema = t.Object(
  {
    DestinationNamePrefix: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    limit: t.Optional(t.Intersect([DescribeLimitSchema, t.Unknown()])),
  },
  { title: 'DescribeDestinationsRequest' },
)

export const ExportTaskStatusCodeSchema = t.UnionEnum(
  ['CANCELLED', 'COMPLETED', 'FAILED', 'PENDING', 'PENDING_CANCEL', 'RUNNING'],
  { default: undefined },
)

export const ExportTaskStatusMessageSchema = t.String()

export const ExportTaskStatusSchema = t.Object(
  {
    code: t.Optional(t.Intersect([ExportTaskStatusCodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([ExportTaskStatusMessageSchema, t.Unknown()])),
  },
  { description: 'Represents the status of an export task.' },
)

export const ExportTaskExecutionInfoSchema = t.Object(
  {
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    completionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Represents the status of an export task.' },
)

export const ExportTaskSchema = t.Object(
  {
    taskId: t.Optional(t.Intersect([ExportTaskIdSchema, t.Unknown()])),
    taskName: t.Optional(t.Intersect([ExportTaskNameSchema, t.Unknown()])),
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    from: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    to: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    destination: t.Optional(t.Intersect([ExportDestinationBucketSchema, t.Unknown()])),
    destinationPrefix: t.Optional(t.Intersect([ExportDestinationPrefixSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ExportTaskStatusSchema, t.Unknown()])),
    executionInfo: t.Optional(t.Intersect([ExportTaskExecutionInfoSchema, t.Unknown()])),
  },
  { description: 'Represents an export task.' },
)

export const ExportTasksSchema = t.Array(ExportTaskSchema)

export const DescribeExportTasksResponseSchema = t.Object({
  exportTasks: t.Optional(t.Intersect([ExportTasksSchema, t.Unknown()])),
  nextToken: t.Optional(NextTokenSchema),
})

export const DescribeExportTasksRequestSchema = t.Object(
  {
    taskId: t.Optional(t.Intersect([ExportTaskIdSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([ExportTaskStatusCodeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    limit: t.Optional(t.Intersect([DescribeLimitSchema, t.Unknown()])),
  },
  { title: 'DescribeExportTasksRequest' },
)

export const DaysSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    '<p>The number of days to retain the log events in the specified log group. Possible values are: 1, 3, 5, 7, 14, 30, 60, 90, 120, 150, 180, 365, 400, 545, 731, 1096, 1827, 2192, 2557, 2922, 3288, and 3653.</p> <p>To set a log group so that its log events do not expire, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DeleteRetentionPolicy.html">DeleteRetentionPolicy</a>. </p>',
})

export const FilterCountSchema = t.Integer({ maximum: 9007199254740991 })

export const StoredBytesSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const DataProtectionStatusSchema = t.UnionEnum(
  ['ACTIVATED', 'DELETED', 'ARCHIVED', 'DISABLED'],
  { default: undefined },
)

export const InheritedPropertySchema = t.Literal('ACCOUNT_DATA_PROTECTION')

export const InheritedPropertiesSchema = t.Array(InheritedPropertySchema)

export const LogGroupSchema = t.Object(
  {
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    retentionInDays: t.Optional(DaysSchema),
    metricFilterCount: t.Optional(t.Intersect([FilterCountSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    storedBytes: t.Optional(t.Intersect([StoredBytesSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    dataProtectionStatus: t.Optional(t.Intersect([DataProtectionStatusSchema, t.Unknown()])),
    inheritedProperties: t.Optional(t.Intersect([InheritedPropertiesSchema, t.Unknown()])),
  },
  { description: 'Represents a log group.' },
)

export const LogGroupsSchema = t.Array(LogGroupSchema)

export const DescribeLogGroupsResponseSchema = t.Object({
  logGroups: t.Optional(t.Intersect([LogGroupsSchema, t.Unknown()])),
  nextToken: t.Optional(NextTokenSchema),
})

export const LogGroupNamePatternSchema = t.String({
  pattern: '[\\.\\-_/#A-Za-z0-9]*',
  minLength: 0,
  maxLength: 512,
})

export const IncludeLinkedAccountsSchema = t.Boolean()

export const DescribeLogGroupsRequestSchema = t.Object(
  {
    accountIdentifiers: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
    logGroupNamePrefix: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    logGroupNamePattern: t.Optional(t.Intersect([LogGroupNamePatternSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    limit: t.Optional(t.Intersect([DescribeLimitSchema, t.Unknown()])),
    includeLinkedAccounts: t.Optional(t.Intersect([IncludeLinkedAccountsSchema, t.Unknown()])),
  },
  { title: 'DescribeLogGroupsRequest' },
)

export const SequenceTokenSchema = t.String({ minLength: 1 })

export const LogStreamSchema = t.Object(
  {
    logStreamName: t.Optional(t.Intersect([LogStreamNameSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    firstEventTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastEventTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastIngestionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    uploadSequenceToken: t.Optional(t.Intersect([SequenceTokenSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    storedBytes: t.Optional(t.Intersect([StoredBytesSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a log stream, which is a sequence of log events from a single emitter of logs.',
  },
)

export const LogStreamsSchema = t.Array(LogStreamSchema)

export const DescribeLogStreamsResponseSchema = t.Object({
  logStreams: t.Optional(t.Intersect([LogStreamsSchema, t.Unknown()])),
  nextToken: t.Optional(NextTokenSchema),
})

export const OrderBySchema = t.UnionEnum(['LogStreamName', 'LastEventTime'], { default: undefined })

export const DescendingSchema = t.Boolean()

export const DescribeLogStreamsRequestSchema = t.Object(
  {
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    logGroupIdentifier: t.Optional(t.Intersect([LogGroupIdentifierSchema, t.Unknown()])),
    logStreamNamePrefix: t.Optional(t.Intersect([LogStreamNameSchema, t.Unknown()])),
    orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
    descending: t.Optional(t.Intersect([DescendingSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    limit: t.Optional(t.Intersect([DescribeLimitSchema, t.Unknown()])),
  },
  { title: 'DescribeLogStreamsRequest' },
)

export const FilterPatternSchema = t.String({
  minLength: 0,
  maxLength: 1024,
  description:
    'A symbolic description of how CloudWatch Logs should interpret the data in each log event. For example, a log event can contain timestamps, IP addresses, strings, and so on. You use the filter pattern to specify what to look for in the log event message.',
})

export const MetricNameSchema = t.String({
  pattern: '[^:*$]*',
  maxLength: 255,
  description:
    'The name of the CloudWatch metric to which the monitored log information should be published. For example, you might publish to a metric named ErrorCount.',
})

export const MetricNamespaceSchema = t.String({ pattern: '[^:*$]*', maxLength: 255 })

export const MetricValueSchema = t.String({
  maxLength: 100,
  description:
    "The value to publish to the CloudWatch metric. For example, if you're counting the occurrences of a term like <code>Error</code>, the value is <code>1</code> for each occurrence. If you're counting the bytes transferred, the value is the value in the log event.",
})

export const DefaultValueSchema = t.Number({ format: 'double' })

export const DimensionsValueSchema = t.String({ maxLength: 255 })

export const DimensionsSchema = t.Record(t.String(), DimensionsValueSchema)

export const StandardUnitSchema = t.UnionEnum(
  [
    'Seconds',
    'Microseconds',
    'Milliseconds',
    'Bytes',
    'Kilobytes',
    'Megabytes',
    'Gigabytes',
    'Terabytes',
    'Bits',
    'Kilobits',
    'Megabits',
    'Gigabits',
    'Terabits',
    'Percent',
    'Count',
    'Bytes/Second',
    'Kilobytes/Second',
    'Megabytes/Second',
    'Gigabytes/Second',
    'Terabytes/Second',
    'Bits/Second',
    'Kilobits/Second',
    'Megabits/Second',
    'Gigabits/Second',
    'Terabits/Second',
    'Count/Second',
    'None',
  ],
  { default: undefined },
)

export const MetricTransformationSchema = t.Object(
  {
    metricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    metricNamespace: t.Intersect([MetricNamespaceSchema, t.Unknown()]),
    metricValue: t.Intersect([MetricValueSchema, t.Unknown()]),
    defaultValue: t.Optional(t.Intersect([DefaultValueSchema, t.Unknown()])),
    dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([StandardUnitSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates how to transform ingested log events to metric data in a CloudWatch metric.',
  },
)

export const MetricTransformationsSchema = t.Array(MetricTransformationSchema, {
  minItems: 1,
  maxItems: 1,
})

export const MetricFilterSchema = t.Object(
  {
    filterName: t.Optional(t.Intersect([FilterNameSchema, t.Unknown()])),
    filterPattern: t.Optional(FilterPatternSchema),
    metricTransformations: t.Optional(t.Intersect([MetricTransformationsSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
  },
  {
    description:
      'Metric filters express how CloudWatch Logs would extract metric observations from ingested log events and transform them into metric data in a CloudWatch metric.',
  },
)

export const MetricFiltersSchema = t.Array(MetricFilterSchema)

export const DescribeMetricFiltersResponseSchema = t.Object({
  metricFilters: t.Optional(t.Intersect([MetricFiltersSchema, t.Unknown()])),
  nextToken: t.Optional(NextTokenSchema),
})

export const DescribeMetricFiltersRequestSchema = t.Object(
  {
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    filterNamePrefix: t.Optional(t.Intersect([FilterNameSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    limit: t.Optional(t.Intersect([DescribeLimitSchema, t.Unknown()])),
    metricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    metricNamespace: t.Optional(t.Intersect([MetricNamespaceSchema, t.Unknown()])),
  },
  { title: 'DescribeMetricFiltersRequest' },
)

export const QueryStringSchema = t.String({ minLength: 0, maxLength: 10000 })

export const QueryStatusSchema = t.UnionEnum(
  ['Scheduled', 'Running', 'Complete', 'Failed', 'Cancelled', 'Timeout', 'Unknown'],
  { default: undefined },
)

export const QueryInfoSchema = t.Object(
  {
    queryId: t.Optional(t.Intersect([QueryIdSchema, t.Unknown()])),
    queryString: t.Optional(t.Intersect([QueryStringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([QueryStatusSchema, t.Unknown()])),
    createTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
  },
  {
    description:
      'Information about one CloudWatch Logs Insights query that matches the request in a <code>DescribeQueries</code> operation. ',
  },
)

export const QueryInfoListSchema = t.Array(QueryInfoSchema)

export const DescribeQueriesResponseSchema = t.Object({
  queries: t.Optional(t.Intersect([QueryInfoListSchema, t.Unknown()])),
  nextToken: t.Optional(NextTokenSchema),
})

export const DescribeQueriesMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const DescribeQueriesRequestSchema = t.Object(
  {
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([QueryStatusSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([DescribeQueriesMaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(NextTokenSchema),
  },
  { title: 'DescribeQueriesRequest' },
)

export const QueryDefinitionNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const QueryDefinitionStringSchema = t.String({ minLength: 1, maxLength: 10000 })

export const LogGroupNamesSchema = t.Array(LogGroupNameSchema)

export const QueryDefinitionSchema = t.Object(
  {
    queryDefinitionId: t.Optional(t.Intersect([QueryIdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([QueryDefinitionNameSchema, t.Unknown()])),
    queryString: t.Optional(t.Intersect([QueryDefinitionStringSchema, t.Unknown()])),
    lastModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    logGroupNames: t.Optional(t.Intersect([LogGroupNamesSchema, t.Unknown()])),
  },
  {
    description:
      'This structure contains details about a saved CloudWatch Logs Insights query definition.',
  },
)

export const QueryDefinitionListSchema = t.Array(QueryDefinitionSchema)

export const DescribeQueryDefinitionsResponseSchema = t.Object({
  queryDefinitions: t.Optional(t.Intersect([QueryDefinitionListSchema, t.Unknown()])),
  nextToken: t.Optional(NextTokenSchema),
})

export const QueryListMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const DescribeQueryDefinitionsRequestSchema = t.Object(
  {
    queryDefinitionNamePrefix: t.Optional(t.Intersect([QueryDefinitionNameSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([QueryListMaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(NextTokenSchema),
  },
  { title: 'DescribeQueryDefinitionsRequest' },
)

export const PolicyDocumentSchema = t.String({ minLength: 1, maxLength: 5120 })

export const ResourcePolicySchema = t.Object(
  {
    policyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    policyDocument: t.Optional(t.Intersect([PolicyDocumentSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A policy enabling one or more entities to put logs to a log group in this account.',
  },
)

export const ResourcePoliciesSchema = t.Array(ResourcePolicySchema)

export const DescribeResourcePoliciesResponseSchema = t.Object({
  resourcePolicies: t.Optional(t.Intersect([ResourcePoliciesSchema, t.Unknown()])),
  nextToken: t.Optional(NextTokenSchema),
})

export const DescribeResourcePoliciesRequestSchema = t.Object(
  {
    nextToken: t.Optional(NextTokenSchema),
    limit: t.Optional(t.Intersect([DescribeLimitSchema, t.Unknown()])),
  },
  { title: 'DescribeResourcePoliciesRequest' },
)

export const DestinationArnSchema = t.String({ minLength: 1 })

export const DistributionSchema = t.UnionEnum(['Random', 'ByLogStream'], {
  description:
    'The method used to distribute log data to the destination, which can be either random or grouped by log stream.',
  default: undefined,
})

export const SubscriptionFilterSchema = t.Object(
  {
    filterName: t.Optional(t.Intersect([FilterNameSchema, t.Unknown()])),
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    filterPattern: t.Optional(FilterPatternSchema),
    destinationArn: t.Optional(t.Intersect([DestinationArnSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    distribution: t.Optional(DistributionSchema),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Represents a subscription filter.' },
)

export const SubscriptionFiltersSchema = t.Array(SubscriptionFilterSchema)

export const DescribeSubscriptionFiltersResponseSchema = t.Object({
  subscriptionFilters: t.Optional(t.Intersect([SubscriptionFiltersSchema, t.Unknown()])),
  nextToken: t.Optional(NextTokenSchema),
})

export const DescribeSubscriptionFiltersRequestSchema = t.Object(
  {
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    filterNamePrefix: t.Optional(t.Intersect([FilterNameSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    limit: t.Optional(t.Intersect([DescribeLimitSchema, t.Unknown()])),
  },
  { title: 'DescribeSubscriptionFiltersRequest' },
)

export const DisassociateKmsKeyRequestSchema = t.Object(
  {
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    resourceIdentifier: t.Optional(t.Intersect([ResourceIdentifierSchema, t.Unknown()])),
  },
  { title: 'DisassociateKmsKeyRequest' },
)

export const EventMessageSchema = t.String({ minLength: 1 })

export const EventIdSchema = t.String()

export const FilteredLogEventSchema = t.Object(
  {
    logStreamName: t.Optional(t.Intersect([LogStreamNameSchema, t.Unknown()])),
    timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([EventMessageSchema, t.Unknown()])),
    ingestionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    eventId: t.Optional(t.Intersect([EventIdSchema, t.Unknown()])),
  },
  { description: 'Represents a matched event.' },
)

export const FilteredLogEventsSchema = t.Array(FilteredLogEventSchema)

export const LogStreamSearchedCompletelySchema = t.Boolean()

export const SearchedLogStreamSchema = t.Object(
  {
    logStreamName: t.Optional(t.Intersect([LogStreamNameSchema, t.Unknown()])),
    searchedCompletely: t.Optional(t.Intersect([LogStreamSearchedCompletelySchema, t.Unknown()])),
  },
  { description: 'Represents the search status of a log stream.' },
)

export const SearchedLogStreamsSchema = t.Array(SearchedLogStreamSchema)

export const FilterLogEventsResponseSchema = t.Object({
  events: t.Optional(t.Intersect([FilteredLogEventsSchema, t.Unknown()])),
  searchedLogStreams: t.Optional(t.Intersect([SearchedLogStreamsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const InputLogStreamNamesSchema = t.Array(LogStreamNameSchema, {
  minItems: 1,
  maxItems: 100,
})

export const EventsLimitSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const InterleavedSchema = t.Boolean()

export const UnmaskSchema = t.Boolean()

export const FilterLogEventsRequestSchema = t.Object(
  {
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    logGroupIdentifier: t.Optional(t.Intersect([LogGroupIdentifierSchema, t.Unknown()])),
    logStreamNames: t.Optional(t.Intersect([InputLogStreamNamesSchema, t.Unknown()])),
    logStreamNamePrefix: t.Optional(t.Intersect([LogStreamNameSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    filterPattern: t.Optional(t.Intersect([FilterPatternSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    limit: t.Optional(t.Intersect([EventsLimitSchema, t.Unknown()])),
    interleaved: t.Optional(t.Intersect([InterleavedSchema, t.Unknown()])),
    unmask: t.Optional(t.Intersect([UnmaskSchema, t.Unknown()])),
  },
  { title: 'FilterLogEventsRequest' },
)

export const DataProtectionPolicyDocumentSchema = t.String()

export const GetDataProtectionPolicyResponseSchema = t.Object({
  logGroupIdentifier: t.Optional(t.Intersect([LogGroupIdentifierSchema, t.Unknown()])),
  policyDocument: t.Optional(t.Intersect([DataProtectionPolicyDocumentSchema, t.Unknown()])),
  lastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const GetDataProtectionPolicyRequestSchema = t.Object(
  { logGroupIdentifier: t.Intersect([LogGroupIdentifierSchema, t.Unknown()]) },
  { title: 'GetDataProtectionPolicyRequest' },
)

export const OutputLogEventSchema = t.Object(
  {
    timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([EventMessageSchema, t.Unknown()])),
    ingestionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Represents a log event.' },
)

export const OutputLogEventsSchema = t.Array(OutputLogEventSchema)

export const GetLogEventsResponseSchema = t.Object({
  events: t.Optional(t.Intersect([OutputLogEventsSchema, t.Unknown()])),
  nextForwardToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  nextBackwardToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const StartFromHeadSchema = t.Boolean()

export const GetLogEventsRequestSchema = t.Object(
  {
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    logGroupIdentifier: t.Optional(t.Intersect([LogGroupIdentifierSchema, t.Unknown()])),
    logStreamName: t.Intersect([LogStreamNameSchema, t.Unknown()]),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    limit: t.Optional(t.Intersect([EventsLimitSchema, t.Unknown()])),
    startFromHead: t.Optional(t.Intersect([StartFromHeadSchema, t.Unknown()])),
    unmask: t.Optional(t.Intersect([UnmaskSchema, t.Unknown()])),
  },
  { title: 'GetLogEventsRequest' },
)

export const FieldSchema = t.String()

export const PercentageSchema = t.Integer({ minimum: 0, maximum: 100 })

export const LogGroupFieldSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FieldSchema, t.Unknown()])),
    percent: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
  },
  {
    description:
      'The fields contained in log events found by a <code>GetLogGroupFields</code> operation, along with the percentage of queried log events in which each field appears.',
  },
)

export const LogGroupFieldListSchema = t.Array(LogGroupFieldSchema)

export const GetLogGroupFieldsResponseSchema = t.Object({
  logGroupFields: t.Optional(t.Intersect([LogGroupFieldListSchema, t.Unknown()])),
})

export const GetLogGroupFieldsRequestSchema = t.Object(
  {
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    time: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    logGroupIdentifier: t.Optional(t.Intersect([LogGroupIdentifierSchema, t.Unknown()])),
  },
  { title: 'GetLogGroupFieldsRequest' },
)

export const ValueSchema = t.String()

export const LogRecordSchema = t.Record(t.String(), ValueSchema)

export const GetLogRecordResponseSchema = t.Object({
  logRecord: t.Optional(t.Intersect([LogRecordSchema, t.Unknown()])),
})

export const LogRecordPointerSchema = t.String()

export const GetLogRecordRequestSchema = t.Object(
  {
    logRecordPointer: t.Intersect([LogRecordPointerSchema, t.Unknown()]),
    unmask: t.Optional(t.Intersect([UnmaskSchema, t.Unknown()])),
  },
  { title: 'GetLogRecordRequest' },
)

export const ResultFieldSchema = t.Object(
  {
    field: t.Optional(t.Intersect([FieldSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([ValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains one field from one log event returned by a CloudWatch Logs Insights query, along with the value of that field.</p> <p>For more information about the fields that are generated by CloudWatch logs, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html">Supported Logs and Discovered Fields</a>.</p>',
  },
)

export const ResultRowsSchema = t.Array(ResultFieldSchema)

export const QueryResultsSchema = t.Array(ResultRowsSchema)

export const StatsValueSchema = t.Number({ format: 'double' })

export const QueryStatisticsSchema = t.Object(
  {
    recordsMatched: t.Optional(t.Intersect([StatsValueSchema, t.Unknown()])),
    recordsScanned: t.Optional(t.Intersect([StatsValueSchema, t.Unknown()])),
    bytesScanned: t.Optional(t.Intersect([StatsValueSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the number of log events scanned by the query, the number of log events that matched the query criteria, and the total number of bytes in the log events that were scanned.',
  },
)

export const EncryptionKeySchema = t.String({ maxLength: 256 })

export const GetQueryResultsResponseSchema = t.Object({
  results: t.Optional(t.Intersect([QueryResultsSchema, t.Unknown()])),
  statistics: t.Optional(t.Intersect([QueryStatisticsSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([QueryStatusSchema, t.Unknown()])),
  encryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
})

export const GetQueryResultsRequestSchema = t.Object(
  { queryId: t.Intersect([QueryIdSchema, t.Unknown()]) },
  { title: 'GetQueryResultsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({
  pattern: '[\\w+=/:,.@-]*',
  minLength: 1,
  maxLength: 1011,
})

export const ListTagsForResourceRequestSchema = t.Object(
  { resourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const ListTagsLogGroupResponseSchema = t.Object(
  { tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])) },
  {
    description:
      'Please use the generic tagging API model ListTagsForResourceRequest and ListTagsForResourceResponse',
    deprecated: true,
  },
)

export const ListTagsLogGroupRequestSchema = t.Object(
  { logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]) },
  {
    title: 'ListTagsLogGroupRequest',
    description:
      'Please use the generic tagging API model ListTagsForResourceRequest and ListTagsForResourceResponse',
    deprecated: true,
  },
)

export const PutAccountPolicyResponseSchema = t.Object({
  accountPolicy: t.Optional(t.Intersect([AccountPolicySchema, t.Unknown()])),
})

export const PutAccountPolicyRequestSchema = t.Object(
  {
    policyName: t.Intersect([PolicyNameSchema, t.Unknown()]),
    policyDocument: t.Intersect([AccountPolicyDocumentSchema, t.Unknown()]),
    policyType: t.Intersect([PolicyTypeSchema, t.Unknown()]),
    scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
  },
  { title: 'PutAccountPolicyRequest' },
)

export const PutDataProtectionPolicyResponseSchema = t.Object({
  logGroupIdentifier: t.Optional(t.Intersect([LogGroupIdentifierSchema, t.Unknown()])),
  policyDocument: t.Optional(t.Intersect([DataProtectionPolicyDocumentSchema, t.Unknown()])),
  lastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const PutDataProtectionPolicyRequestSchema = t.Object(
  {
    logGroupIdentifier: t.Intersect([LogGroupIdentifierSchema, t.Unknown()]),
    policyDocument: t.Intersect([DataProtectionPolicyDocumentSchema, t.Unknown()]),
  },
  { title: 'PutDataProtectionPolicyRequest' },
)

export const PutDestinationResponseSchema = t.Object({
  destination: t.Optional(t.Intersect([DestinationSchema, t.Unknown()])),
})

export const PutDestinationRequestSchema = t.Object(
  {
    destinationName: t.Intersect([DestinationNameSchema, t.Unknown()]),
    targetArn: t.Intersect([TargetArnSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'PutDestinationRequest' },
)

export const ForceUpdateSchema = t.Boolean()

export const PutDestinationPolicyRequestSchema = t.Object(
  {
    destinationName: t.Intersect([DestinationNameSchema, t.Unknown()]),
    accessPolicy: t.Intersect([AccessPolicySchema, t.Unknown()]),
    forceUpdate: t.Optional(t.Intersect([ForceUpdateSchema, t.Unknown()])),
  },
  { title: 'PutDestinationPolicyRequest' },
)

export const LogEventIndexSchema = t.Integer({ maximum: 9007199254740991 })

export const RejectedLogEventsInfoSchema = t.Object(
  {
    tooNewLogEventStartIndex: t.Optional(t.Intersect([LogEventIndexSchema, t.Unknown()])),
    tooOldLogEventEndIndex: t.Optional(t.Intersect([LogEventIndexSchema, t.Unknown()])),
    expiredLogEventEndIndex: t.Optional(t.Intersect([LogEventIndexSchema, t.Unknown()])),
  },
  { description: 'Represents the rejected events.' },
)

export const PutLogEventsResponseSchema = t.Object({
  nextSequenceToken: t.Optional(t.Intersect([SequenceTokenSchema, t.Unknown()])),
  rejectedLogEventsInfo: t.Optional(t.Intersect([RejectedLogEventsInfoSchema, t.Unknown()])),
})

export const InputLogEventSchema = t.Object(
  {
    timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    message: t.Intersect([EventMessageSchema, t.Unknown()]),
  },
  {
    description:
      'Represents a log event, which is a record of activity that was recorded by the application or resource being monitored.',
  },
)

export const InputLogEventsSchema = t.Array(InputLogEventSchema, { minItems: 1, maxItems: 10000 })

export const PutLogEventsRequestSchema = t.Object(
  {
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    logStreamName: t.Intersect([LogStreamNameSchema, t.Unknown()]),
    logEvents: t.Intersect([InputLogEventsSchema, t.Unknown()]),
    sequenceToken: t.Optional(t.Intersect([SequenceTokenSchema, t.Unknown()])),
  },
  { title: 'PutLogEventsRequest' },
)

export const InvalidSequenceTokenExceptionSchema = t.Unknown()

export const DataAlreadyAcceptedExceptionSchema = t.Unknown()

export const UnrecognizedClientExceptionSchema = t.Unknown()

export const PutMetricFilterRequestSchema = t.Object(
  {
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    filterName: t.Intersect([FilterNameSchema, t.Unknown()]),
    filterPattern: t.Intersect([FilterPatternSchema, t.Unknown()]),
    metricTransformations: t.Intersect([MetricTransformationsSchema, t.Unknown()]),
  },
  { title: 'PutMetricFilterRequest' },
)

export const PutQueryDefinitionResponseSchema = t.Object({
  queryDefinitionId: t.Optional(t.Intersect([QueryIdSchema, t.Unknown()])),
})

export const PutQueryDefinitionRequestSchema = t.Object(
  {
    name: t.Intersect([QueryDefinitionNameSchema, t.Unknown()]),
    queryDefinitionId: t.Optional(t.Intersect([QueryIdSchema, t.Unknown()])),
    logGroupNames: t.Optional(t.Intersect([LogGroupNamesSchema, t.Unknown()])),
    queryString: t.Intersect([QueryDefinitionStringSchema, t.Unknown()]),
  },
  { title: 'PutQueryDefinitionRequest' },
)

export const PutResourcePolicyResponseSchema = t.Object({
  resourcePolicy: t.Optional(t.Intersect([ResourcePolicySchema, t.Unknown()])),
})

export const PutResourcePolicyRequestSchema = t.Object(
  {
    policyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    policyDocument: t.Optional(t.Intersect([PolicyDocumentSchema, t.Unknown()])),
  },
  { title: 'PutResourcePolicyRequest' },
)

export const PutRetentionPolicyRequestSchema = t.Object(
  { logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]), retentionInDays: DaysSchema },
  { title: 'PutRetentionPolicyRequest' },
)

export const PutSubscriptionFilterRequestSchema = t.Object(
  {
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    filterName: t.Intersect([FilterNameSchema, t.Unknown()]),
    filterPattern: t.Intersect([FilterPatternSchema, t.Unknown()]),
    destinationArn: t.Intersect([DestinationArnSchema, t.Unknown()]),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    distribution: t.Optional(t.Intersect([DistributionSchema, t.Unknown()])),
  },
  { title: 'PutSubscriptionFilterRequest' },
)

export const StartQueryResponseSchema = t.Object({
  queryId: t.Optional(t.Intersect([QueryIdSchema, t.Unknown()])),
})

export const LogGroupIdentifiersSchema = t.Array(LogGroupIdentifierSchema)

export const StartQueryRequestSchema = t.Object(
  {
    logGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    logGroupNames: t.Optional(t.Intersect([LogGroupNamesSchema, t.Unknown()])),
    logGroupIdentifiers: t.Optional(t.Intersect([LogGroupIdentifiersSchema, t.Unknown()])),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
    queryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    limit: t.Optional(t.Intersect([EventsLimitSchema, t.Unknown()])),
  },
  { title: 'StartQueryRequest' },
)

export const MalformedQueryExceptionSchema = t.Unknown()

export const StopQueryResponseSchema = t.Object({
  success: t.Optional(t.Intersect([SuccessSchema, t.Unknown()])),
})

export const StopQueryRequestSchema = t.Object(
  { queryId: t.Intersect([QueryIdSchema, t.Unknown()]) },
  { title: 'StopQueryRequest' },
)

export const TagLogGroupRequestSchema = t.Object(
  {
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  {
    title: 'TagLogGroupRequest',
    description: 'Please use the generic tagging API model TagResourceRequest',
    deprecated: true,
  },
)

export const TagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TooManyTagsExceptionSchema = t.Unknown()

export const EventNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const ExtractedValuesSchema = t.Record(t.String(), ValueSchema)

export const MetricFilterMatchRecordSchema = t.Object(
  {
    eventNumber: t.Optional(t.Intersect([EventNumberSchema, t.Unknown()])),
    eventMessage: t.Optional(t.Intersect([EventMessageSchema, t.Unknown()])),
    extractedValues: t.Optional(t.Intersect([ExtractedValuesSchema, t.Unknown()])),
  },
  { description: 'Represents a matched event.' },
)

export const MetricFilterMatchesSchema = t.Array(MetricFilterMatchRecordSchema)

export const TestMetricFilterResponseSchema = t.Object({
  matches: t.Optional(t.Intersect([MetricFilterMatchesSchema, t.Unknown()])),
})

export const TestEventMessagesSchema = t.Array(EventMessageSchema, { minItems: 1, maxItems: 50 })

export const TestMetricFilterRequestSchema = t.Object(
  {
    filterPattern: FilterPatternSchema,
    logEventMessages: t.Intersect([TestEventMessagesSchema, t.Unknown()]),
  },
  { title: 'TestMetricFilterRequest' },
)

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$',
  minLength: 1,
  maxLength: 128,
})

export const TagListSchema = t.Array(TagKeySchema, { minItems: 1 })

export const UntagLogGroupRequestSchema = t.Object(
  {
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  {
    title: 'UntagLogGroupRequest',
    description: 'Please use the generic tagging API model UntagResourceRequest',
    deprecated: true,
  },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export const UntagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const DimensionsKeySchema = t.String({ maxLength: 255 })

export const TokenSchema = t.String()

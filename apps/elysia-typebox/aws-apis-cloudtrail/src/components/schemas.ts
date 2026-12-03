import { t } from 'elysia'

export const AddTagsResponseSchema = t.Object(
  {},
  { description: 'Returns the objects or data if successful. Otherwise, returns an error.' },
)

export const StringSchema = t.String()

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'A custom key-value pair associated with a resource such as a CloudTrail trail, event data store, or channel.',
  },
)

export const TagsListSchema = t.Array(TagSchema, { maxItems: 200, description: 'A list of tags.' })

export const AddTagsRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([StringSchema, t.Unknown()]),
    TagsList: t.Intersect([TagsListSchema, t.Unknown()]),
  },
  {
    title: 'AddTagsRequest',
    description: 'Specifies the tags to add to a trail, event data store, or channel.',
  },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const CloudTrailARNInvalidExceptionSchema = t.Unknown()

export const ResourceTypeNotSupportedExceptionSchema = t.Unknown()

export const TagsLimitExceededExceptionSchema = t.Unknown()

export const InvalidTrailNameExceptionSchema = t.Unknown()

export const InvalidTagParameterExceptionSchema = t.Unknown()

export const InactiveEventDataStoreExceptionSchema = t.Unknown()

export const EventDataStoreNotFoundExceptionSchema = t.Unknown()

export const ChannelNotFoundExceptionSchema = t.Unknown()

export const UnsupportedOperationExceptionSchema = t.Unknown()

export const OperationNotPermittedExceptionSchema = t.Unknown()

export const NotOrganizationMasterAccountExceptionSchema = t.Unknown()

export const NoManagementAccountSLRExistsExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const UUIDSchema = t.String({ pattern: '^[a-f0-9\\-]+$', minLength: 36, maxLength: 36 })

export const QueryStatusSchema = t.UnionEnum(
  ['QUEUED', 'RUNNING', 'FINISHED', 'FAILED', 'CANCELLED', 'TIMED_OUT'],
  { default: undefined },
)

export const CancelQueryResponseSchema = t.Object({
  QueryId: t.Intersect([UUIDSchema, t.Unknown()]),
  QueryStatus: t.Intersect([QueryStatusSchema, t.Unknown()]),
})

export const EventDataStoreArnSchema = t.String({
  pattern: '^[a-zA-Z0-9._/\\-:]+$',
  minLength: 3,
  maxLength: 256,
})

export const CancelQueryRequestSchema = t.Object(
  {
    EventDataStore: t.Optional(t.Intersect([EventDataStoreArnSchema, t.Unknown()])),
    QueryId: t.Intersect([UUIDSchema, t.Unknown()]),
  },
  { title: 'CancelQueryRequest' },
)

export const EventDataStoreARNInvalidExceptionSchema = t.Unknown()

export const InactiveQueryExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const QueryIdNotFoundExceptionSchema = t.Unknown()

export const ChannelArnSchema = t.String({
  pattern: '^[a-zA-Z0-9._/\\-:]+$',
  minLength: 3,
  maxLength: 256,
})

export const ChannelNameSchema = t.String({
  pattern: '^[a-zA-Z0-9._\\-]+$',
  minLength: 3,
  maxLength: 128,
})

export const SourceSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 256 })

export const DestinationTypeSchema = t.UnionEnum(['EVENT_DATA_STORE', 'AWS_SERVICE'], {
  default: undefined,
})

export const LocationSchema = t.String({
  pattern: '^[a-zA-Z0-9._/\\-:]+$',
  minLength: 3,
  maxLength: 1024,
})

export const DestinationSchema = t.Object(
  {
    Type: t.Intersect([DestinationTypeSchema, t.Unknown()]),
    Location: t.Intersect([LocationSchema, t.Unknown()]),
  },
  { description: 'Contains information about the destination receiving events.' },
)

export const DestinationsSchema = t.Array(DestinationSchema, { minItems: 1, maxItems: 200 })

export const CreateChannelResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChannelArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
  Source: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
  Destinations: t.Optional(t.Intersect([DestinationsSchema, t.Unknown()])),
  Tags: t.Optional(TagsListSchema),
})

export const CreateChannelRequestSchema = t.Object(
  {
    Name: t.Intersect([ChannelNameSchema, t.Unknown()]),
    Source: t.Intersect([SourceSchema, t.Unknown()]),
    Destinations: t.Intersect([DestinationsSchema, t.Unknown()]),
    Tags: t.Optional(TagsListSchema),
  },
  { title: 'CreateChannelRequest' },
)

export const ChannelMaxLimitExceededExceptionSchema = t.Unknown()

export const InvalidSourceExceptionSchema = t.Unknown()

export const ChannelAlreadyExistsExceptionSchema = t.Unknown()

export const InvalidEventDataStoreCategoryExceptionSchema = t.Unknown()

export const EventDataStoreNameSchema = t.String({
  pattern: '^[a-zA-Z0-9._\\-]+$',
  minLength: 3,
  maxLength: 128,
})

export const EventDataStoreStatusSchema = t.UnionEnum(['CREATED', 'ENABLED', 'PENDING_DELETION'], {
  default: undefined,
})

export const SelectorNameSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 1000 })

export const SelectorFieldSchema = t.String({
  pattern: '[\\w|\\d|\\.|_]+',
  minLength: 1,
  maxLength: 1000,
})

export const OperatorValueSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 2048 })

export const OperatorSchema = t.Array(OperatorValueSchema, { minItems: 1 })

export const AdvancedFieldSelectorSchema = t.Object(
  {
    Field: t.Intersect([SelectorFieldSchema, t.Unknown()]),
    Equals: t.Optional(t.Intersect([OperatorSchema, t.Unknown()])),
    StartsWith: t.Optional(t.Intersect([OperatorSchema, t.Unknown()])),
    EndsWith: t.Optional(t.Intersect([OperatorSchema, t.Unknown()])),
    NotEquals: t.Optional(t.Intersect([OperatorSchema, t.Unknown()])),
    NotStartsWith: t.Optional(t.Intersect([OperatorSchema, t.Unknown()])),
    NotEndsWith: t.Optional(t.Intersect([OperatorSchema, t.Unknown()])),
  },
  { description: 'A single selector statement in an advanced event selector.' },
)

export const AdvancedFieldSelectorsSchema = t.Array(AdvancedFieldSelectorSchema, { minItems: 1 })

export const AdvancedEventSelectorSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([SelectorNameSchema, t.Unknown()])),
    FieldSelectors: t.Intersect([AdvancedFieldSelectorsSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Advanced event selectors let you create fine-grained selectors for the following CloudTrail event record ﬁelds. They help you control costs by logging only those events that are important to you. For more information about advanced event selectors, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails</a> in the <i>CloudTrail User Guide</i>.</p> <ul> <li> <p> <code>readOnly</code> </p> </li> <li> <p> <code>eventSource</code> </p> </li> <li> <p> <code>eventName</code> </p> </li> <li> <p> <code>eventCategory</code> </p> </li> <li> <p> <code>resources.type</code> </p> </li> <li> <p> <code>resources.ARN</code> </p> </li> </ul> <p>You cannot apply both event selectors and advanced event selectors to a trail.</p>',
  },
)

export const AdvancedEventSelectorsSchema = t.Array(AdvancedEventSelectorSchema)

export const BooleanSchema = t.Boolean()

export const RetentionPeriodSchema = t.Integer({ minimum: 7, maximum: 2557 })

export const TerminationProtectionEnabledSchema = t.Boolean()

export const DateSchema = t.Date()

export const EventDataStoreKmsKeyIdSchema = t.String({
  pattern: '^[a-zA-Z0-9._/\\-:]+$',
  minLength: 1,
  maxLength: 350,
})

export const CreateEventDataStoreResponseSchema = t.Object({
  EventDataStoreArn: t.Optional(t.Intersect([EventDataStoreArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([EventDataStoreNameSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([EventDataStoreStatusSchema, t.Unknown()])),
  AdvancedEventSelectors: t.Optional(t.Intersect([AdvancedEventSelectorsSchema, t.Unknown()])),
  MultiRegionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  OrganizationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  RetentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
  TerminationProtectionEnabled: t.Optional(
    t.Intersect([TerminationProtectionEnabledSchema, t.Unknown()]),
  ),
  TagsList: t.Optional(TagsListSchema),
  CreatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  UpdatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  KmsKeyId: t.Optional(t.Intersect([EventDataStoreKmsKeyIdSchema, t.Unknown()])),
})

export const CreateEventDataStoreRequestSchema = t.Object(
  {
    Name: t.Intersect([EventDataStoreNameSchema, t.Unknown()]),
    AdvancedEventSelectors: t.Optional(t.Intersect([AdvancedEventSelectorsSchema, t.Unknown()])),
    MultiRegionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OrganizationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RetentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
    TerminationProtectionEnabled: t.Optional(
      t.Intersect([TerminationProtectionEnabledSchema, t.Unknown()]),
    ),
    TagsList: t.Optional(TagsListSchema),
    KmsKeyId: t.Optional(t.Intersect([EventDataStoreKmsKeyIdSchema, t.Unknown()])),
  },
  { title: 'CreateEventDataStoreRequest' },
)

export const EventDataStoreAlreadyExistsExceptionSchema = t.Unknown()

export const EventDataStoreMaxLimitExceededExceptionSchema = t.Unknown()

export const InvalidEventSelectorsExceptionSchema = t.Unknown()

export const InsufficientEncryptionPolicyExceptionSchema = t.Unknown()

export const InvalidKmsKeyIdExceptionSchema = t.Unknown()

export const KmsKeyNotFoundExceptionSchema = t.Unknown()

export const KmsExceptionSchema = t.Unknown()

export const CloudTrailAccessNotEnabledExceptionSchema = t.Unknown()

export const InsufficientDependencyServiceAccessPermissionExceptionSchema = t.Unknown()

export const OrganizationsNotInUseExceptionSchema = t.Unknown()

export const OrganizationNotInAllFeaturesModeExceptionSchema = t.Unknown()

export const CreateTrailResponseSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3KeyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnsTopicName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnsTopicARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IncludeGlobalServiceEvents: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsMultiRegionTrail: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TrailARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogFileValidationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CloudWatchLogsLogGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CloudWatchLogsRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsOrganizationTrail: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export const CreateTrailRequestSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    S3BucketName: t.Intersect([StringSchema, t.Unknown()]),
    S3KeyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnsTopicName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IncludeGlobalServiceEvents: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsMultiRegionTrail: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableLogFileValidation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CloudWatchLogsLogGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CloudWatchLogsRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsOrganizationTrail: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TagsList: t.Optional(TagsListSchema),
  },
  { title: 'CreateTrailRequest', description: 'Specifies the settings for each trail.' },
)

export const MaximumNumberOfTrailsExceededExceptionSchema = t.Unknown()

export const TrailAlreadyExistsExceptionSchema = t.Unknown()

export const S3BucketDoesNotExistExceptionSchema = t.Unknown()

export const InsufficientS3BucketPolicyExceptionSchema = t.Unknown()

export const InsufficientSnsTopicPolicyExceptionSchema = t.Unknown()

export const InvalidS3BucketNameExceptionSchema = t.Unknown()

export const InvalidS3PrefixExceptionSchema = t.Unknown()

export const InvalidSnsTopicNameExceptionSchema = t.Unknown()

export const TrailNotProvidedExceptionSchema = t.Unknown()

export const InvalidParameterCombinationExceptionSchema = t.Unknown()

export const KmsKeyDisabledExceptionSchema = t.Unknown()

export const InvalidCloudWatchLogsLogGroupArnExceptionSchema = t.Unknown()

export const InvalidCloudWatchLogsRoleArnExceptionSchema = t.Unknown()

export const CloudWatchLogsDeliveryUnavailableExceptionSchema = t.Unknown()

export const CloudTrailInvalidClientTokenIdExceptionSchema = t.Unknown()

export const DeleteChannelResponseSchema = t.Object({})

export const DeleteChannelRequestSchema = t.Object(
  { Channel: t.Intersect([ChannelArnSchema, t.Unknown()]) },
  { title: 'DeleteChannelRequest' },
)

export const ChannelARNInvalidExceptionSchema = t.Unknown()

export const DeleteEventDataStoreResponseSchema = t.Object({})

export const DeleteEventDataStoreRequestSchema = t.Object(
  { EventDataStore: t.Intersect([EventDataStoreArnSchema, t.Unknown()]) },
  { title: 'DeleteEventDataStoreRequest' },
)

export const EventDataStoreTerminationProtectedExceptionSchema = t.Unknown()

export const EventDataStoreHasOngoingImportExceptionSchema = t.Unknown()

export const ChannelExistsForEDSExceptionSchema = t.Unknown()

export const DeleteResourcePolicyResponseSchema = t.Object({})

export const ResourceArnSchema = t.String({
  pattern: '^[a-zA-Z0-9._/\\-:]+$',
  minLength: 3,
  maxLength: 256,
})

export const DeleteResourcePolicyRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'DeleteResourcePolicyRequest' },
)

export const ResourceARNNotValidExceptionSchema = t.Unknown()

export const ResourcePolicyNotFoundExceptionSchema = t.Unknown()

export const DeleteTrailResponseSchema = t.Object(
  {},
  {
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export const DeleteTrailRequestSchema = t.Object(
  { Name: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteTrailRequest',
    description: 'The request that specifies the name of a trail to delete.',
  },
)

export const TrailNotFoundExceptionSchema = t.Unknown()

export const InvalidHomeRegionExceptionSchema = t.Unknown()

export const DeregisterOrganizationDelegatedAdminResponseSchema = t.Object(
  {},
  { description: 'Returns the following response if successful. Otherwise, returns an error.' },
)

export const AccountIdSchema = t.String({ pattern: '\\d+', minLength: 12, maxLength: 16 })

export const DeregisterOrganizationDelegatedAdminRequestSchema = t.Object(
  { DelegatedAdminAccountId: t.Intersect([AccountIdSchema, t.Unknown()]) },
  {
    title: 'DeregisterOrganizationDelegatedAdminRequest',
    description:
      'Removes CloudTrail delegated administrator permissions from a specified member account in an organization that is currently designated as a delegated administrator.',
  },
)

export const AccountNotFoundExceptionSchema = t.Unknown()

export const AccountNotRegisteredExceptionSchema = t.Unknown()

export const NotOrganizationManagementAccountExceptionSchema = t.Unknown()

export const QueryStatementSchema = t.String({
  pattern: '\\(\\?s\\).*',
  minLength: 1,
  maxLength: 10000,
})

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const QueryStatisticsForDescribeQuerySchema = t.Object(
  {
    EventsMatched: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    EventsScanned: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    BytesScanned: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ExecutionTimeInMillis: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      "Gets metadata about a query, including the number of events that were matched, the total number of events scanned, the query run time in milliseconds, and the query's creation time.",
  },
)

export const ErrorMessageSchema = t.String({ pattern: '.*', minLength: 4, maxLength: 1000 })

export const DeliveryS3UriSchema = t.String({
  pattern: 's3://[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](/.*)?',
  maxLength: 1024,
})

export const DeliveryStatusSchema = t.UnionEnum(
  [
    'SUCCESS',
    'FAILED',
    'FAILED_SIGNING_FILE',
    'PENDING',
    'RESOURCE_NOT_FOUND',
    'ACCESS_DENIED',
    'ACCESS_DENIED_SIGNING_FILE',
    'CANCELLED',
    'UNKNOWN',
  ],
  { default: undefined },
)

export const DescribeQueryResponseSchema = t.Object({
  QueryId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  QueryString: t.Optional(t.Intersect([QueryStatementSchema, t.Unknown()])),
  QueryStatus: t.Optional(t.Intersect([QueryStatusSchema, t.Unknown()])),
  QueryStatistics: t.Optional(t.Intersect([QueryStatisticsForDescribeQuerySchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  DeliveryS3Uri: t.Optional(t.Intersect([DeliveryS3UriSchema, t.Unknown()])),
  DeliveryStatus: t.Optional(t.Intersect([DeliveryStatusSchema, t.Unknown()])),
})

export const DescribeQueryRequestSchema = t.Object(
  {
    EventDataStore: t.Optional(t.Intersect([EventDataStoreArnSchema, t.Unknown()])),
    QueryId: t.Intersect([UUIDSchema, t.Unknown()]),
  },
  { title: 'DescribeQueryRequest' },
)

export const TrailSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3KeyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnsTopicName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnsTopicARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IncludeGlobalServiceEvents: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsMultiRegionTrail: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HomeRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrailARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogFileValidationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CloudWatchLogsLogGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CloudWatchLogsRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HasCustomEventSelectors: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasInsightSelectors: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsOrganizationTrail: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The settings for a trail.' },
)

export const TrailListSchema = t.Array(TrailSchema)

export const DescribeTrailsResponseSchema = t.Object(
  { trailList: t.Optional(t.Intersect([TrailListSchema, t.Unknown()])) },
  {
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export const TrailNameListSchema = t.Array(StringSchema)

export const DescribeTrailsRequestSchema = t.Object(
  {
    trailNameList: t.Optional(t.Intersect([TrailNameListSchema, t.Unknown()])),
    includeShadowTrails: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeTrailsRequest', description: 'Returns information about the trail.' },
)

export const SourceConfigSchema = t.Object(
  {
    ApplyToAllRegions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AdvancedEventSelectors: t.Optional(t.Intersect([AdvancedEventSelectorsSchema, t.Unknown()])),
  },
  { description: ' Contains configuration information about the channel. ' },
)

export const IngestionStatusSchema = t.Object(
  {
    LatestIngestionSuccessTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LatestIngestionSuccessEventID: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    LatestIngestionErrorCode: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    LatestIngestionAttemptTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LatestIngestionAttemptEventID: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  },
  {
    description:
      'A table showing information about the most recent successful and failed attempts to ingest events.',
  },
)

export const GetChannelResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChannelArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
  Source: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
  SourceConfig: t.Optional(t.Intersect([SourceConfigSchema, t.Unknown()])),
  Destinations: t.Optional(t.Intersect([DestinationsSchema, t.Unknown()])),
  IngestionStatus: t.Optional(t.Intersect([IngestionStatusSchema, t.Unknown()])),
})

export const GetChannelRequestSchema = t.Object(
  { Channel: t.Intersect([ChannelArnSchema, t.Unknown()]) },
  { title: 'GetChannelRequest' },
)

export const GetEventDataStoreResponseSchema = t.Object({
  EventDataStoreArn: t.Optional(t.Intersect([EventDataStoreArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([EventDataStoreNameSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([EventDataStoreStatusSchema, t.Unknown()])),
  AdvancedEventSelectors: t.Optional(t.Intersect([AdvancedEventSelectorsSchema, t.Unknown()])),
  MultiRegionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  OrganizationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  RetentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
  TerminationProtectionEnabled: t.Optional(
    t.Intersect([TerminationProtectionEnabledSchema, t.Unknown()]),
  ),
  CreatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  UpdatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  KmsKeyId: t.Optional(t.Intersect([EventDataStoreKmsKeyIdSchema, t.Unknown()])),
})

export const GetEventDataStoreRequestSchema = t.Object(
  { EventDataStore: t.Intersect([EventDataStoreArnSchema, t.Unknown()]) },
  { title: 'GetEventDataStoreRequest' },
)

export const ReadWriteTypeSchema = t.UnionEnum(['ReadOnly', 'WriteOnly', 'All'], {
  default: undefined,
})

export const DataResourceValuesSchema = t.Array(StringSchema)

export const DataResourceSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([DataResourceValuesSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The Amazon S3 buckets, Lambda functions, or Amazon DynamoDB tables that you specify in your event selectors for your trail to log data events. Data events provide information about the resource operations performed on or within a resource itself. These are also known as data plane operations. You can specify up to 250 data resources for a trail.</p> <note> <p>The total number of allowed data resources is 250. This number can be distributed between 1 and 5 event selectors, but the total cannot exceed 250 across all selectors for the trail.</p> <p>If you are using advanced event selectors, the maximum total number of values for all conditions, across all advanced event selectors for the trail, is 500.</p> </note> <p>The following example demonstrates how logging works when you configure logging of all data events for an S3 bucket named <code>bucket-1</code>. In this example, the CloudTrail user specified an empty prefix, and the option to log both <code>Read</code> and <code>Write</code> data events.</p> <ol> <li> <p>A user uploads an image file to <code>bucket-1</code>.</p> </li> <li> <p>The <code>PutObject</code> API operation is an Amazon S3 object-level API. It is recorded as a data event in CloudTrail. Because the CloudTrail user specified an S3 bucket with an empty prefix, events that occur on any object in that bucket are logged. The trail processes and logs the event.</p> </li> <li> <p>A user uploads an object to an Amazon S3 bucket named <code>arn:aws:s3:::bucket-2</code>.</p> </li> <li> <p>The <code>PutObject</code> API operation occurred for an object in an S3 bucket that the CloudTrail user didn't specify for the trail. The trail doesn’t log the event.</p> </li> </ol> <p>The following example demonstrates how logging works when you configure logging of Lambda data events for a Lambda function named <i>MyLambdaFunction</i>, but not for all Lambda functions.</p> <ol> <li> <p>A user runs a script that includes a call to the <i>MyLambdaFunction</i> function and the <i>MyOtherLambdaFunction</i> function.</p> </li> <li> <p>The <code>Invoke</code> API operation on <i>MyLambdaFunction</i> is an Lambda API. It is recorded as a data event in CloudTrail. Because the CloudTrail user specified logging data events for <i>MyLambdaFunction</i>, any invocations of that function are logged. The trail processes and logs the event.</p> </li> <li> <p>The <code>Invoke</code> API operation on <i>MyOtherLambdaFunction</i> is an Lambda API. Because the CloudTrail user did not specify logging data events for all Lambda functions, the <code>Invoke</code> operation for <i>MyOtherLambdaFunction</i> does not match the function specified for the trail. The trail doesn’t log the event. </p> </li> </ol>",
  },
)

export const DataResourcesSchema = t.Array(DataResourceSchema)

export const ExcludeManagementEventSourcesSchema = t.Array(StringSchema)

export const EventSelectorSchema = t.Object(
  {
    ReadWriteType: t.Optional(t.Intersect([ReadWriteTypeSchema, t.Unknown()])),
    IncludeManagementEvents: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DataResources: t.Optional(t.Intersect([DataResourcesSchema, t.Unknown()])),
    ExcludeManagementEventSources: t.Optional(
      t.Intersect([ExcludeManagementEventSourcesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "<p>Use event selectors to further specify the management and data event settings for your trail. By default, trails created without specific event selectors will be configured to log all read and write management events, and no data events. When an event occurs in your account, CloudTrail evaluates the event selector for all trails. For each trail, if the event matches any event selector, the trail processes and logs the event. If the event doesn't match any event selector, the trail doesn't log the event.</p> <p>You can configure up to five event selectors for a trail.</p> <p>You cannot apply both event selectors and advanced event selectors to a trail.</p>",
  },
)

export const EventSelectorsSchema = t.Array(EventSelectorSchema)

export const GetEventSelectorsResponseSchema = t.Object({
  TrailARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EventSelectors: t.Optional(t.Intersect([EventSelectorsSchema, t.Unknown()])),
  AdvancedEventSelectors: t.Optional(t.Intersect([AdvancedEventSelectorsSchema, t.Unknown()])),
})

export const GetEventSelectorsRequestSchema = t.Object(
  { TrailName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'GetEventSelectorsRequest' },
)

export const ImportDestinationsSchema = t.Array(EventDataStoreArnSchema, {
  minItems: 1,
  maxItems: 1,
})

export const S3ImportSourceSchema = t.Object(
  {
    S3LocationUri: t.Intersect([StringSchema, t.Unknown()]),
    S3BucketRegion: t.Intersect([StringSchema, t.Unknown()]),
    S3BucketAccessRoleArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: ' The settings for the source S3 bucket. ' },
)

export const ImportSourceSchema = t.Object(
  { S3: t.Intersect([S3ImportSourceSchema, t.Unknown()]) },
  { description: ' The import source. ' },
)

export const ImportStatusSchema = t.UnionEnum(
  ['INITIALIZING', 'IN_PROGRESS', 'FAILED', 'STOPPED', 'COMPLETED'],
  { default: undefined },
)

export const ImportStatisticsSchema = t.Object(
  {
    PrefixesFound: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    PrefixesCompleted: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    FilesCompleted: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    EventsCompleted: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    FailedEntries: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      ' Provides statistics for the specified <code>ImportID</code>. CloudTrail does not update import statistics in real-time. Returned values for parameters such as <code>EventsCompleted</code> may be lower than the actual value, because CloudTrail updates statistics incrementally over the course of the import. ',
  },
)

export const GetImportResponseSchema = t.Object({
  ImportId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  Destinations: t.Optional(t.Intersect([ImportDestinationsSchema, t.Unknown()])),
  ImportSource: t.Optional(t.Intersect([ImportSourceSchema, t.Unknown()])),
  StartEventTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  EndEventTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  ImportStatus: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
  CreatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  UpdatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  ImportStatistics: t.Optional(t.Intersect([ImportStatisticsSchema, t.Unknown()])),
})

export const GetImportRequestSchema = t.Object(
  { ImportId: t.Intersect([UUIDSchema, t.Unknown()]) },
  { title: 'GetImportRequest' },
)

export const ImportNotFoundExceptionSchema = t.Unknown()

export const InsightTypeSchema = t.UnionEnum(['ApiCallRateInsight', 'ApiErrorRateInsight'], {
  default: undefined,
})

export const InsightSelectorSchema = t.Object(
  { InsightType: t.Optional(t.Intersect([InsightTypeSchema, t.Unknown()])) },
  {
    description: 'A JSON string that contains a list of insight types that are logged on a trail.',
  },
)

export const InsightSelectorsSchema = t.Array(InsightSelectorSchema)

export const GetInsightSelectorsResponseSchema = t.Object({
  TrailARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  InsightSelectors: t.Optional(t.Intersect([InsightSelectorsSchema, t.Unknown()])),
})

export const GetInsightSelectorsRequestSchema = t.Object(
  { TrailName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'GetInsightSelectorsRequest' },
)

export const InsightNotEnabledExceptionSchema = t.Unknown()

export const QueryStatisticsSchema = t.Object(
  {
    ResultsCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalResultsCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BytesScanned: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Metadata about a query, such as the number of results.' },
)

export const QueryResultValueSchema = t.String()

export const QueryResultColumnSchema = t.Record(t.String(), QueryResultValueSchema)

export const QueryResultRowSchema = t.Array(QueryResultColumnSchema)

export const QueryResultRowsSchema = t.Array(QueryResultRowSchema)

export const PaginationTokenSchema = t.String({ pattern: '.*', minLength: 4, maxLength: 1000 })

export const GetQueryResultsResponseSchema = t.Object({
  QueryStatus: t.Optional(t.Intersect([QueryStatusSchema, t.Unknown()])),
  QueryStatistics: t.Optional(t.Intersect([QueryStatisticsSchema, t.Unknown()])),
  QueryResultRows: t.Optional(t.Intersect([QueryResultRowsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
})

export const MaxQueryResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const GetQueryResultsRequestSchema = t.Object(
  {
    EventDataStore: t.Optional(t.Intersect([EventDataStoreArnSchema, t.Unknown()])),
    QueryId: t.Intersect([UUIDSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxQueryResults: t.Optional(t.Intersect([MaxQueryResultsSchema, t.Unknown()])),
  },
  { title: 'GetQueryResultsRequest' },
)

export const InvalidMaxResultsExceptionSchema = t.Unknown()

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ResourcePolicySchema = t.String({ minLength: 1, maxLength: 8192 })

export const GetResourcePolicyResponseSchema = t.Object({
  ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  ResourcePolicy: t.Optional(t.Intersect([ResourcePolicySchema, t.Unknown()])),
})

export const GetResourcePolicyRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'GetResourcePolicyRequest' },
)

export const GetTrailResponseSchema = t.Object({ Trail: t.Optional(TrailSchema) })

export const GetTrailRequestSchema = t.Object(
  { Name: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'GetTrailRequest' },
)

export const GetTrailStatusResponseSchema = t.Object(
  {
    IsLogging: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LatestDeliveryError: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LatestNotificationError: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LatestDeliveryTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LatestNotificationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    StartLoggingTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    StopLoggingTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LatestCloudWatchLogsDeliveryError: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LatestCloudWatchLogsDeliveryTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LatestDigestDeliveryTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LatestDigestDeliveryError: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LatestDeliveryAttemptTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LatestNotificationAttemptTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LatestNotificationAttemptSucceeded: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LatestDeliveryAttemptSucceeded: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TimeLoggingStarted: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TimeLoggingStopped: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export const GetTrailStatusRequestSchema = t.Object(
  { Name: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'GetTrailStatusRequest',
    description: 'The name of a trail about which you want the current status.',
  },
)

export const ChannelSchema = t.Object(
  {
    ChannelArn: t.Optional(t.Intersect([ChannelArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
  },
  { description: 'Contains information about a returned CloudTrail channel.' },
)

export const ChannelsSchema = t.Array(ChannelSchema)

export const ListChannelsResponseSchema = t.Object({
  Channels: t.Optional(t.Intersect([ChannelsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListChannelsMaxResultsCountSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListChannelsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListChannelsMaxResultsCountSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListChannelsRequest' },
)

export const EventDataStoreSchema = t.Object(
  {
    EventDataStoreArn: t.Optional(t.Intersect([EventDataStoreArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([EventDataStoreNameSchema, t.Unknown()])),
    TerminationProtectionEnabled: t.Optional(
      t.Intersect([TerminationProtectionEnabledSchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([EventDataStoreStatusSchema, t.Unknown()])),
    AdvancedEventSelectors: t.Optional(t.Intersect([AdvancedEventSelectorsSchema, t.Unknown()])),
    MultiRegionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OrganizationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RetentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    UpdatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'A storage lake of event data against which you can run complex SQL-based queries. An event data store can include events that you have logged on your account from the last 90 to 2557 days (about three months to up to seven years). To select events for an event data store, use <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html#creating-data-event-selectors-advanced">advanced event selectors</a>.',
  },
)

export const EventDataStoresSchema = t.Array(EventDataStoreSchema)

export const ListEventDataStoresResponseSchema = t.Object({
  EventDataStores: t.Optional(t.Intersect([EventDataStoresSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListEventDataStoresMaxResultsCountSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListEventDataStoresRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListEventDataStoresMaxResultsCountSchema, t.Unknown()])),
  },
  { title: 'ListEventDataStoresRequest' },
)

export const ImportFailureStatusSchema = t.UnionEnum(['FAILED', 'RETRY', 'SUCCEEDED'], {
  default: undefined,
})

export const ImportFailureListItemSchema = t.Object(
  {
    Location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ImportFailureStatusSchema, t.Unknown()])),
    ErrorType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: ' Provides information about an import failure. ' },
)

export const ImportFailureListSchema = t.Array(ImportFailureListItemSchema)

export const ListImportFailuresResponseSchema = t.Object({
  Failures: t.Optional(t.Intersect([ImportFailureListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListImportFailuresMaxResultsCountSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListImportFailuresRequestSchema = t.Object(
  {
    ImportId: t.Intersect([UUIDSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([ListImportFailuresMaxResultsCountSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListImportFailuresRequest' },
)

export const ImportsListItemSchema = t.Object(
  {
    ImportId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    ImportStatus: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ImportDestinationsSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    UpdatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: ' Contains information about an import that was returned by a lookup request. ' },
)

export const ImportsListSchema = t.Array(ImportsListItemSchema)

export const ListImportsResponseSchema = t.Object({
  Imports: t.Optional(t.Intersect([ImportsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListImportsMaxResultsCountSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListImportsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListImportsMaxResultsCountSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([EventDataStoreArnSchema, t.Unknown()])),
    ImportStatus: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListImportsRequest' },
)

export const ByteBufferSchema = t.String()

export const PublicKeySchema = t.Object(
  {
    Value: t.Optional(t.Intersect([ByteBufferSchema, t.Unknown()])),
    ValidityStartTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ValidityEndTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Fingerprint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about a returned public key.' },
)

export const PublicKeyListSchema = t.Array(PublicKeySchema)

export const ListPublicKeysResponseSchema = t.Object(
  {
    PublicKeyList: t.Optional(t.Intersect([PublicKeyListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export const ListPublicKeysRequestSchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'ListPublicKeysRequest',
    description: 'Requests the public keys for a specified time range.',
  },
)

export const InvalidTimeRangeExceptionSchema = t.Unknown()

export const InvalidTokenExceptionSchema = t.Unknown()

export const QuerySchema = t.Object(
  {
    QueryId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    QueryStatus: t.Optional(t.Intersect([QueryStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'A SQL string of criteria about events that you want to collect in an event data store.',
  },
)

export const QueriesSchema = t.Array(QuerySchema)

export const ListQueriesResponseSchema = t.Object({
  Queries: t.Optional(t.Intersect([QueriesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListQueriesMaxResultsCountSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListQueriesRequestSchema = t.Object(
  {
    EventDataStore: t.Intersect([EventDataStoreArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListQueriesMaxResultsCountSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    QueryStatus: t.Optional(t.Intersect([QueryStatusSchema, t.Unknown()])),
  },
  { title: 'ListQueriesRequest' },
)

export const InvalidDateRangeExceptionSchema = t.Unknown()

export const InvalidQueryStatusExceptionSchema = t.Unknown()

export const ResourceTagSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagsList: t.Optional(t.Intersect([TagsListSchema, t.Unknown()])),
  },
  { description: 'A resource tag.' },
)

export const ResourceTagListSchema = t.Array(ResourceTagSchema)

export const ListTagsResponseSchema = t.Object(
  {
    ResourceTagList: t.Optional(t.Intersect([ResourceTagListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export const ResourceIdListSchema = t.Array(StringSchema)

export const ListTagsRequestSchema = t.Object(
  {
    ResourceIdList: t.Intersect([ResourceIdListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListTagsRequest', description: 'Specifies a list of tags to return.' },
)

export const TrailInfoSchema = t.Object(
  {
    TrailARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HomeRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Information about a CloudTrail trail, including the trail's name, home region, and Amazon Resource Name (ARN).",
  },
)

export const TrailsSchema = t.Array(TrailInfoSchema)

export const ListTrailsResponseSchema = t.Object({
  Trails: t.Optional(t.Intersect([TrailsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListTrailsRequestSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'ListTrailsRequest' },
)

export const ResourceSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies the type and name of a resource referenced by an event.' },
)

export const ResourceListSchema = t.Array(ResourceSchema, {
  description: 'A list of resources referenced by the event returned.',
})

export const EventSchema = t.Object(
  {
    EventId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReadOnly: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AccessKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EventSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    CloudTrailEvent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about an event that was returned by a lookup request. The result includes a representation of a CloudTrail event.',
  },
)

export const EventsListSchema = t.Array(EventSchema)

export const NextTokenSchema = t.String()

export const LookupEventsResponseSchema = t.Object(
  {
    Events: t.Optional(t.Intersect([EventsListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Contains a response to a LookupEvents action.' },
)

export const LookupAttributeKeySchema = t.UnionEnum(
  [
    'EventId',
    'EventName',
    'ReadOnly',
    'Username',
    'ResourceType',
    'ResourceName',
    'EventSource',
    'AccessKeyId',
  ],
  { default: undefined },
)

export const LookupAttributeValueSchema = t.String({ minLength: 1, maxLength: 2000 })

export const LookupAttributeSchema = t.Object(
  {
    AttributeKey: t.Intersect([LookupAttributeKeySchema, t.Unknown()]),
    AttributeValue: t.Intersect([LookupAttributeValueSchema, t.Unknown()]),
  },
  { description: 'Specifies an attribute and value that filter the events returned.' },
)

export const LookupAttributesListSchema = t.Array(LookupAttributeSchema)

export const EventCategorySchema = t.Literal('insight')

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const LookupEventsRequestSchema = t.Object(
  {
    LookupAttributes: t.Optional(t.Intersect([LookupAttributesListSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EventCategory: t.Optional(t.Intersect([EventCategorySchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'LookupEventsRequest', description: 'Contains a request for LookupEvents.' },
)

export const InvalidLookupAttributesExceptionSchema = t.Unknown()

export const InvalidEventCategoryExceptionSchema = t.Unknown()

export const PutEventSelectorsResponseSchema = t.Object({
  TrailARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EventSelectors: t.Optional(t.Intersect([EventSelectorsSchema, t.Unknown()])),
  AdvancedEventSelectors: t.Optional(t.Intersect([AdvancedEventSelectorsSchema, t.Unknown()])),
})

export const PutEventSelectorsRequestSchema = t.Object(
  {
    TrailName: t.Intersect([StringSchema, t.Unknown()]),
    EventSelectors: t.Optional(t.Intersect([EventSelectorsSchema, t.Unknown()])),
    AdvancedEventSelectors: t.Optional(t.Intersect([AdvancedEventSelectorsSchema, t.Unknown()])),
  },
  { title: 'PutEventSelectorsRequest' },
)

export const PutInsightSelectorsResponseSchema = t.Object({
  TrailARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  InsightSelectors: t.Optional(t.Intersect([InsightSelectorsSchema, t.Unknown()])),
})

export const PutInsightSelectorsRequestSchema = t.Object(
  {
    TrailName: t.Intersect([StringSchema, t.Unknown()]),
    InsightSelectors: t.Intersect([InsightSelectorsSchema, t.Unknown()]),
  },
  { title: 'PutInsightSelectorsRequest' },
)

export const InvalidInsightSelectorsExceptionSchema = t.Unknown()

export const PutResourcePolicyResponseSchema = t.Object({
  ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  ResourcePolicy: t.Optional(t.Intersect([ResourcePolicySchema, t.Unknown()])),
})

export const PutResourcePolicyRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    ResourcePolicy: t.Intersect([ResourcePolicySchema, t.Unknown()]),
  },
  { title: 'PutResourcePolicyRequest' },
)

export const ResourcePolicyNotValidExceptionSchema = t.Unknown()

export const RegisterOrganizationDelegatedAdminResponseSchema = t.Object(
  {},
  { description: 'Returns the following response if successful. Otherwise, returns an error.' },
)

export const RegisterOrganizationDelegatedAdminRequestSchema = t.Object(
  { MemberAccountId: t.Intersect([AccountIdSchema, t.Unknown()]) },
  {
    title: 'RegisterOrganizationDelegatedAdminRequest',
    description:
      'Specifies an organization member account ID as a CloudTrail delegated administrator.',
  },
)

export const AccountRegisteredExceptionSchema = t.Unknown()

export const CannotDelegateManagementAccountExceptionSchema = t.Unknown()

export const DelegatedAdminAccountLimitExceededExceptionSchema = t.Unknown()

export const RemoveTagsResponseSchema = t.Object(
  {},
  {
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export const RemoveTagsRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([StringSchema, t.Unknown()]),
    TagsList: t.Intersect([TagsListSchema, t.Unknown()]),
  },
  {
    title: 'RemoveTagsRequest',
    description: 'Specifies the tags to remove from a trail, event data store, or channel.',
  },
)

export const RestoreEventDataStoreResponseSchema = t.Object({
  EventDataStoreArn: t.Optional(t.Intersect([EventDataStoreArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([EventDataStoreNameSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([EventDataStoreStatusSchema, t.Unknown()])),
  AdvancedEventSelectors: t.Optional(t.Intersect([AdvancedEventSelectorsSchema, t.Unknown()])),
  MultiRegionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  OrganizationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  RetentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
  TerminationProtectionEnabled: t.Optional(
    t.Intersect([TerminationProtectionEnabledSchema, t.Unknown()]),
  ),
  CreatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  UpdatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  KmsKeyId: t.Optional(t.Intersect([EventDataStoreKmsKeyIdSchema, t.Unknown()])),
})

export const RestoreEventDataStoreRequestSchema = t.Object(
  { EventDataStore: t.Intersect([EventDataStoreArnSchema, t.Unknown()]) },
  { title: 'RestoreEventDataStoreRequest' },
)

export const InvalidEventDataStoreStatusExceptionSchema = t.Unknown()

export const StartImportResponseSchema = t.Object({
  ImportId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  Destinations: t.Optional(t.Intersect([ImportDestinationsSchema, t.Unknown()])),
  ImportSource: t.Optional(t.Intersect([ImportSourceSchema, t.Unknown()])),
  StartEventTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  EndEventTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  ImportStatus: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
  CreatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  UpdatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
})

export const StartImportRequestSchema = t.Object(
  {
    Destinations: t.Optional(t.Intersect([ImportDestinationsSchema, t.Unknown()])),
    ImportSource: t.Optional(t.Intersect([ImportSourceSchema, t.Unknown()])),
    StartEventTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndEventTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ImportId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  },
  { title: 'StartImportRequest' },
)

export const AccountHasOngoingImportExceptionSchema = t.Unknown()

export const InvalidImportSourceExceptionSchema = t.Unknown()

export const StartLoggingResponseSchema = t.Object(
  {},
  {
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export const StartLoggingRequestSchema = t.Object(
  { Name: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'StartLoggingRequest',
    description:
      'The request to CloudTrail to start logging Amazon Web Services API calls for an account.',
  },
)

export const StartQueryResponseSchema = t.Object({
  QueryId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
})

export const StartQueryRequestSchema = t.Object(
  {
    QueryStatement: t.Intersect([QueryStatementSchema, t.Unknown()]),
    DeliveryS3Uri: t.Optional(t.Intersect([DeliveryS3UriSchema, t.Unknown()])),
  },
  { title: 'StartQueryRequest' },
)

export const InvalidQueryStatementExceptionSchema = t.Unknown()

export const MaxConcurrentQueriesExceptionSchema = t.Unknown()

export const StopImportResponseSchema = t.Object({
  ImportId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  ImportSource: t.Optional(t.Intersect([ImportSourceSchema, t.Unknown()])),
  Destinations: t.Optional(t.Intersect([ImportDestinationsSchema, t.Unknown()])),
  ImportStatus: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
  CreatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  UpdatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  StartEventTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  EndEventTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  ImportStatistics: t.Optional(t.Intersect([ImportStatisticsSchema, t.Unknown()])),
})

export const StopImportRequestSchema = t.Object(
  { ImportId: t.Intersect([UUIDSchema, t.Unknown()]) },
  { title: 'StopImportRequest' },
)

export const StopLoggingResponseSchema = t.Object(
  {},
  {
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export const StopLoggingRequestSchema = t.Object(
  { Name: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'StopLoggingRequest',
    description:
      'Passes the request to CloudTrail to stop logging Amazon Web Services API calls for the specified account.',
  },
)

export const UpdateChannelResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChannelArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
  Source: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
  Destinations: t.Optional(t.Intersect([DestinationsSchema, t.Unknown()])),
})

export const UpdateChannelRequestSchema = t.Object(
  {
    Channel: t.Intersect([ChannelArnSchema, t.Unknown()]),
    Destinations: t.Optional(t.Intersect([DestinationsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
  },
  { title: 'UpdateChannelRequest' },
)

export const UpdateEventDataStoreResponseSchema = t.Object({
  EventDataStoreArn: t.Optional(t.Intersect([EventDataStoreArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([EventDataStoreNameSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([EventDataStoreStatusSchema, t.Unknown()])),
  AdvancedEventSelectors: t.Optional(t.Intersect([AdvancedEventSelectorsSchema, t.Unknown()])),
  MultiRegionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  OrganizationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  RetentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
  TerminationProtectionEnabled: t.Optional(
    t.Intersect([TerminationProtectionEnabledSchema, t.Unknown()]),
  ),
  CreatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  UpdatedTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  KmsKeyId: t.Optional(t.Intersect([EventDataStoreKmsKeyIdSchema, t.Unknown()])),
})

export const UpdateEventDataStoreRequestSchema = t.Object(
  {
    EventDataStore: t.Intersect([EventDataStoreArnSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([EventDataStoreNameSchema, t.Unknown()])),
    AdvancedEventSelectors: t.Optional(t.Intersect([AdvancedEventSelectorsSchema, t.Unknown()])),
    MultiRegionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OrganizationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RetentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
    TerminationProtectionEnabled: t.Optional(
      t.Intersect([TerminationProtectionEnabledSchema, t.Unknown()]),
    ),
    KmsKeyId: t.Optional(t.Intersect([EventDataStoreKmsKeyIdSchema, t.Unknown()])),
  },
  { title: 'UpdateEventDataStoreRequest' },
)

export const UpdateTrailResponseSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3KeyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnsTopicName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnsTopicARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IncludeGlobalServiceEvents: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsMultiRegionTrail: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TrailARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogFileValidationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CloudWatchLogsLogGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CloudWatchLogsRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsOrganizationTrail: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export const UpdateTrailRequestSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    S3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3KeyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnsTopicName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IncludeGlobalServiceEvents: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsMultiRegionTrail: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableLogFileValidation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CloudWatchLogsLogGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CloudWatchLogsRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsOrganizationTrail: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateTrailRequest', description: 'Specifies settings to update for the trail.' },
)

export const QueryResultKeySchema = t.String()

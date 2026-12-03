import { t } from 'elysia'

export const StreamNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 200,
})

export const StreamARNSchema = t.String({
  pattern: 'arn:aws.*:kinesis:.*:\\d{12}:stream/\\S+',
  minLength: 1,
  maxLength: 2048,
})

export const AddTagsToStreamInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    Tags: t.Intersect([TagMapSchema, t.Unknown()]),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  {
    title: 'AddTagsToStreamInput',
    description: 'Represents the input for <code>AddTagsToStream</code>.',
  },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const InvalidArgumentExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const PositiveIntegerObjectSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const StreamModeSchema = t.UnionEnum(['PROVISIONED', 'ON_DEMAND'], { default: undefined })

export const StreamModeDetailsSchema = t.Object(
  { StreamMode: t.Intersect([StreamModeSchema, t.Unknown()]) },
  {
    description:
      ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
  },
)

export const CreateStreamInputSchema = t.Object(
  {
    StreamName: t.Intersect([StreamNameSchema, t.Unknown()]),
    ShardCount: t.Optional(t.Intersect([PositiveIntegerObjectSchema, t.Unknown()])),
    StreamModeDetails: t.Optional(t.Intersect([StreamModeDetailsSchema, t.Unknown()])),
  },
  {
    title: 'CreateStreamInput',
    description: 'Represents the input for <code>CreateStream</code>.',
  },
)

export const RetentionPeriodHoursSchema = t.Integer({ maximum: 9007199254740991 })

export const DecreaseStreamRetentionPeriodInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    RetentionPeriodHours: t.Intersect([RetentionPeriodHoursSchema, t.Unknown()]),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  {
    title: 'DecreaseStreamRetentionPeriodInput',
    description: 'Represents the input for <a>DecreaseStreamRetentionPeriod</a>.',
  },
)

export const BooleanObjectSchema = t.Boolean()

export const DeleteStreamInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    EnforceConsumerDeletion: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  { title: 'DeleteStreamInput', description: 'Represents the input for <a>DeleteStream</a>.' },
)

export const ConsumerNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 128,
})

export const ConsumerARNSchema = t.String({
  pattern:
    '^(arn):aws.*:kinesis:.*:\\d{12}:.*stream\\/[a-zA-Z0-9_.-]+\\/consumer\\/[a-zA-Z0-9_.-]+:[0-9]+',
  minLength: 1,
  maxLength: 2048,
})

export const DeregisterStreamConsumerInputSchema = t.Object(
  {
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
    ConsumerName: t.Optional(t.Intersect([ConsumerNameSchema, t.Unknown()])),
    ConsumerARN: t.Optional(t.Intersect([ConsumerARNSchema, t.Unknown()])),
  },
  { title: 'DeregisterStreamConsumerInput' },
)

export const ShardCountObjectSchema = t.Integer({ minimum: 0, maximum: 1000000 })

export const OnDemandStreamCountObjectSchema = t.Integer({ minimum: 0, maximum: 1000000 })

export const OnDemandStreamCountLimitObjectSchema = t.Integer({ minimum: 0, maximum: 1000000 })

export const DescribeLimitsOutputSchema = t.Object({
  ShardLimit: t.Intersect([ShardCountObjectSchema, t.Unknown()]),
  OpenShardCount: t.Intersect([ShardCountObjectSchema, t.Unknown()]),
  OnDemandStreamCount: t.Intersect([OnDemandStreamCountObjectSchema, t.Unknown()]),
  OnDemandStreamCountLimit: t.Intersect([OnDemandStreamCountLimitObjectSchema, t.Unknown()]),
})

export const DescribeLimitsInputSchema = t.Object({}, { title: 'DescribeLimitsInput' })

export const StreamStatusSchema = t.UnionEnum(['CREATING', 'DELETING', 'ACTIVE', 'UPDATING'], {
  default: undefined,
})

export const ShardIdSchema = t.String({ pattern: '[a-zA-Z0-9_.-]+', minLength: 1, maxLength: 128 })

export const HashKeySchema = t.String({ pattern: '0|([1-9]\\d{0,38})' })

export const HashKeyRangeSchema = t.Object(
  {
    StartingHashKey: t.Intersect([HashKeySchema, t.Unknown()]),
    EndingHashKey: t.Intersect([HashKeySchema, t.Unknown()]),
  },
  {
    description:
      'The range of possible hash key values for the shard, which is a set of ordered contiguous positive integers.',
  },
)

export const SequenceNumberSchema = t.String({ pattern: '0|([1-9]\\d{0,128})' })

export const SequenceNumberRangeSchema = t.Object(
  {
    StartingSequenceNumber: t.Intersect([SequenceNumberSchema, t.Unknown()]),
    EndingSequenceNumber: t.Optional(t.Intersect([SequenceNumberSchema, t.Unknown()])),
  },
  { description: 'The range of possible sequence numbers for the shard.' },
)

export const ShardSchema = t.Object(
  {
    ShardId: t.Intersect([ShardIdSchema, t.Unknown()]),
    ParentShardId: t.Optional(t.Intersect([ShardIdSchema, t.Unknown()])),
    AdjacentParentShardId: t.Optional(t.Intersect([ShardIdSchema, t.Unknown()])),
    HashKeyRange: t.Intersect([HashKeyRangeSchema, t.Unknown()]),
    SequenceNumberRange: t.Intersect([SequenceNumberRangeSchema, t.Unknown()]),
  },
  { description: 'A uniquely identified group of data records in a Kinesis data stream.' },
)

export const ShardListSchema = t.Array(ShardSchema)

export const TimestampSchema = t.Date()

export const MetricsNameSchema = t.UnionEnum(
  [
    'IncomingBytes',
    'IncomingRecords',
    'OutgoingBytes',
    'OutgoingRecords',
    'WriteProvisionedThroughputExceeded',
    'ReadProvisionedThroughputExceeded',
    'IteratorAgeMilliseconds',
    'ALL',
  ],
  { default: undefined },
)

export const MetricsNameListSchema = t.Array(MetricsNameSchema, { minItems: 1, maxItems: 7 })

export const EnhancedMetricsSchema = t.Object(
  { ShardLevelMetrics: t.Optional(t.Intersect([MetricsNameListSchema, t.Unknown()])) },
  { description: 'Represents enhanced metrics types.' },
)

export const EnhancedMonitoringListSchema = t.Array(EnhancedMetricsSchema)

export const EncryptionTypeSchema = t.UnionEnum(['NONE', 'KMS'], { default: undefined })

export const KeyIdSchema = t.String({ minLength: 1, maxLength: 2048 })

export const StreamDescriptionSchema = t.Object(
  {
    StreamName: t.Intersect([StreamNameSchema, t.Unknown()]),
    StreamARN: t.Intersect([StreamARNSchema, t.Unknown()]),
    StreamStatus: t.Intersect([StreamStatusSchema, t.Unknown()]),
    StreamModeDetails: t.Optional(t.Intersect([StreamModeDetailsSchema, t.Unknown()])),
    Shards: t.Intersect([ShardListSchema, t.Unknown()]),
    HasMoreShards: t.Intersect([BooleanObjectSchema, t.Unknown()]),
    RetentionPeriodHours: t.Intersect([RetentionPeriodHoursSchema, t.Unknown()]),
    StreamCreationTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    EnhancedMonitoring: t.Intersect([EnhancedMonitoringListSchema, t.Unknown()]),
    EncryptionType: t.Optional(t.Intersect([EncryptionTypeSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([KeyIdSchema, t.Unknown()])),
  },
  { description: 'Represents the output for <a>DescribeStream</a>.' },
)

export const DescribeStreamOutputSchema = t.Object(
  { StreamDescription: t.Intersect([StreamDescriptionSchema, t.Unknown()]) },
  { description: 'Represents the output for <code>DescribeStream</code>.' },
)

export const DescribeStreamInputLimitSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const DescribeStreamInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([DescribeStreamInputLimitSchema, t.Unknown()])),
    ExclusiveStartShardId: t.Optional(t.Intersect([ShardIdSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  {
    title: 'DescribeStreamInput',
    description: 'Represents the input for <code>DescribeStream</code>.',
  },
)

export const ConsumerStatusSchema = t.UnionEnum(['CREATING', 'DELETING', 'ACTIVE'], {
  default: undefined,
})

export const ConsumerDescriptionSchema = t.Object(
  {
    ConsumerName: t.Intersect([ConsumerNameSchema, t.Unknown()]),
    ConsumerARN: t.Intersect([ConsumerARNSchema, t.Unknown()]),
    ConsumerStatus: t.Intersect([ConsumerStatusSchema, t.Unknown()]),
    ConsumerCreationTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    StreamARN: t.Intersect([StreamARNSchema, t.Unknown()]),
  },
  {
    description:
      'An object that represents the details of a registered consumer. This type of object is returned by <a>DescribeStreamConsumer</a>.',
  },
)

export const DescribeStreamConsumerOutputSchema = t.Object({
  ConsumerDescription: t.Intersect([ConsumerDescriptionSchema, t.Unknown()]),
})

export const DescribeStreamConsumerInputSchema = t.Object(
  {
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
    ConsumerName: t.Optional(t.Intersect([ConsumerNameSchema, t.Unknown()])),
    ConsumerARN: t.Optional(t.Intersect([ConsumerARNSchema, t.Unknown()])),
  },
  { title: 'DescribeStreamConsumerInput' },
)

export const ConsumerCountObjectSchema = t.Integer({ minimum: 0, maximum: 1000000 })

export const StreamDescriptionSummarySchema = t.Object(
  {
    StreamName: t.Intersect([StreamNameSchema, t.Unknown()]),
    StreamARN: t.Intersect([StreamARNSchema, t.Unknown()]),
    StreamStatus: t.Intersect([StreamStatusSchema, t.Unknown()]),
    StreamModeDetails: t.Optional(t.Intersect([StreamModeDetailsSchema, t.Unknown()])),
    RetentionPeriodHours: t.Intersect([RetentionPeriodHoursSchema, t.Unknown()]),
    StreamCreationTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    EnhancedMonitoring: t.Intersect([EnhancedMonitoringListSchema, t.Unknown()]),
    EncryptionType: t.Optional(t.Intersect([EncryptionTypeSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([KeyIdSchema, t.Unknown()])),
    OpenShardCount: t.Intersect([ShardCountObjectSchema, t.Unknown()]),
    ConsumerCount: t.Optional(t.Intersect([ConsumerCountObjectSchema, t.Unknown()])),
  },
  { description: 'Represents the output for <a>DescribeStreamSummary</a> ' },
)

export const DescribeStreamSummaryOutputSchema = t.Object({
  StreamDescriptionSummary: t.Intersect([StreamDescriptionSummarySchema, t.Unknown()]),
})

export const DescribeStreamSummaryInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  { title: 'DescribeStreamSummaryInput' },
)

export const EnhancedMonitoringOutputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    CurrentShardLevelMetrics: t.Optional(t.Intersect([MetricsNameListSchema, t.Unknown()])),
    DesiredShardLevelMetrics: t.Optional(t.Intersect([MetricsNameListSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the output for <a>EnableEnhancedMonitoring</a> and <a>DisableEnhancedMonitoring</a>.',
  },
)

export const DisableEnhancedMonitoringInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    ShardLevelMetrics: t.Intersect([MetricsNameListSchema, t.Unknown()]),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  {
    title: 'DisableEnhancedMonitoringInput',
    description: 'Represents the input for <a>DisableEnhancedMonitoring</a>.',
  },
)

export const EnableEnhancedMonitoringInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    ShardLevelMetrics: t.Intersect([MetricsNameListSchema, t.Unknown()]),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  {
    title: 'EnableEnhancedMonitoringInput',
    description: 'Represents the input for <a>EnableEnhancedMonitoring</a>.',
  },
)

export const DataSchema = t.String({ minLength: 0, maxLength: 1048576 })

export const PartitionKeySchema = t.String({ minLength: 1, maxLength: 256 })

export const RecordSchema = t.Object(
  {
    SequenceNumber: t.Intersect([SequenceNumberSchema, t.Unknown()]),
    ApproximateArrivalTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Data: t.Intersect([DataSchema, t.Unknown()]),
    PartitionKey: t.Intersect([PartitionKeySchema, t.Unknown()]),
    EncryptionType: t.Optional(t.Intersect([EncryptionTypeSchema, t.Unknown()])),
  },
  {
    description:
      'The unit of data of the Kinesis data stream, which is composed of a sequence number, a partition key, and a data blob.',
  },
)

export const RecordListSchema = t.Array(RecordSchema)

export const ShardIteratorSchema = t.String({ minLength: 1, maxLength: 512 })

export const MillisBehindLatestSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ShardIdListSchema = t.Array(ShardIdSchema)

export const ChildShardSchema = t.Object(
  {
    ShardId: t.Intersect([ShardIdSchema, t.Unknown()]),
    ParentShards: t.Intersect([ShardIdListSchema, t.Unknown()]),
    HashKeyRange: HashKeyRangeSchema,
  },
  {
    description:
      'Output parameter of the GetRecords API. The existing child shard of the current shard.',
  },
)

export const ChildShardListSchema = t.Array(ChildShardSchema)

export const GetRecordsOutputSchema = t.Object(
  {
    Records: t.Intersect([RecordListSchema, t.Unknown()]),
    NextShardIterator: t.Optional(t.Intersect([ShardIteratorSchema, t.Unknown()])),
    MillisBehindLatest: t.Optional(t.Intersect([MillisBehindLatestSchema, t.Unknown()])),
    ChildShards: t.Optional(t.Intersect([ChildShardListSchema, t.Unknown()])),
  },
  { description: 'Represents the output for <a>GetRecords</a>.' },
)

export const GetRecordsInputLimitSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const GetRecordsInputSchema = t.Object(
  {
    ShardIterator: t.Intersect([ShardIteratorSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([GetRecordsInputLimitSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  { title: 'GetRecordsInput', description: 'Represents the input for <a>GetRecords</a>.' },
)

export const ProvisionedThroughputExceededExceptionSchema = t.Unknown()

export const ExpiredIteratorExceptionSchema = t.Unknown()

export const KMSDisabledExceptionSchema = t.Unknown()

export const KMSInvalidStateExceptionSchema = t.Unknown()

export const KMSAccessDeniedExceptionSchema = t.Unknown()

export const KMSNotFoundExceptionSchema = t.Unknown()

export const KMSOptInRequiredSchema = t.Unknown()

export const KMSThrottlingExceptionSchema = t.Unknown()

export const GetShardIteratorOutputSchema = t.Object(
  { ShardIterator: t.Optional(t.Intersect([ShardIteratorSchema, t.Unknown()])) },
  { description: 'Represents the output for <code>GetShardIterator</code>.' },
)

export const ShardIteratorTypeSchema = t.UnionEnum(
  ['AT_SEQUENCE_NUMBER', 'AFTER_SEQUENCE_NUMBER', 'TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP'],
  { default: undefined },
)

export const GetShardIteratorInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    ShardId: t.Intersect([ShardIdSchema, t.Unknown()]),
    ShardIteratorType: t.Intersect([ShardIteratorTypeSchema, t.Unknown()]),
    StartingSequenceNumber: t.Optional(t.Intersect([SequenceNumberSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  {
    title: 'GetShardIteratorInput',
    description: 'Represents the input for <code>GetShardIterator</code>.',
  },
)

export const IncreaseStreamRetentionPeriodInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    RetentionPeriodHours: t.Intersect([RetentionPeriodHoursSchema, t.Unknown()]),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  {
    title: 'IncreaseStreamRetentionPeriodInput',
    description: 'Represents the input for <a>IncreaseStreamRetentionPeriod</a>.',
  },
)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 1048576 })

export const ListShardsOutputSchema = t.Object({
  Shards: t.Optional(t.Intersect([ShardListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListShardsInputLimitSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const ShardFilterTypeSchema = t.UnionEnum(
  [
    'AFTER_SHARD_ID',
    'AT_TRIM_HORIZON',
    'FROM_TRIM_HORIZON',
    'AT_LATEST',
    'AT_TIMESTAMP',
    'FROM_TIMESTAMP',
  ],
  { default: undefined },
)

export const ShardFilterSchema = t.Object(
  {
    Type: t.Intersect([ShardFilterTypeSchema, t.Unknown()]),
    ShardId: t.Optional(t.Intersect([ShardIdSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The request parameter used to filter out the response of the <code>ListShards</code> API.',
  },
)

export const ListShardsInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    ExclusiveStartShardId: t.Optional(t.Intersect([ShardIdSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListShardsInputLimitSchema, t.Unknown()])),
    StreamCreationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ShardFilter: t.Optional(t.Intersect([ShardFilterSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  { title: 'ListShardsInput' },
)

export const ExpiredNextTokenExceptionSchema = t.Unknown()

export const ConsumerSchema = t.Object(
  {
    ConsumerName: t.Intersect([ConsumerNameSchema, t.Unknown()]),
    ConsumerARN: t.Intersect([ConsumerARNSchema, t.Unknown()]),
    ConsumerStatus: t.Intersect([ConsumerStatusSchema, t.Unknown()]),
    ConsumerCreationTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'An object that represents the details of the consumer you registered. This type of object is returned by <a>RegisterStreamConsumer</a>.',
  },
)

export const ConsumerListSchema = t.Array(ConsumerSchema)

export const ListStreamConsumersOutputSchema = t.Object({
  Consumers: t.Optional(t.Intersect([ConsumerListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListStreamConsumersInputLimitSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const ListStreamConsumersInputSchema = t.Object(
  {
    StreamARN: t.Intersect([StreamARNSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListStreamConsumersInputLimitSchema, t.Unknown()])),
    StreamCreationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'ListStreamConsumersInput' },
)

export const StreamNameListSchema = t.Array(StreamNameSchema)

export const StreamSummarySchema = t.Object(
  {
    StreamName: t.Intersect([StreamNameSchema, t.Unknown()]),
    StreamARN: t.Intersect([StreamARNSchema, t.Unknown()]),
    StreamStatus: t.Intersect([StreamStatusSchema, t.Unknown()]),
    StreamModeDetails: t.Optional(StreamModeDetailsSchema),
    StreamCreationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The summary of a stream.' },
)

export const StreamSummaryListSchema = t.Array(StreamSummarySchema)

export const ListStreamsOutputSchema = t.Object(
  {
    StreamNames: t.Intersect([StreamNameListSchema, t.Unknown()]),
    HasMoreStreams: t.Intersect([BooleanObjectSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    StreamSummaries: t.Optional(t.Intersect([StreamSummaryListSchema, t.Unknown()])),
  },
  { description: 'Represents the output for <code>ListStreams</code>.' },
)

export const ListStreamsInputLimitSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const ListStreamsInputSchema = t.Object(
  {
    Limit: t.Optional(t.Intersect([ListStreamsInputLimitSchema, t.Unknown()])),
    ExclusiveStartStreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListStreamsInput', description: 'Represents the input for <code>ListStreams</code>.' },
)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'Metadata assigned to the stream, consisting of a key-value pair.' },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const ListTagsForStreamOutputSchema = t.Object(
  {
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
    HasMoreTags: t.Intersect([BooleanObjectSchema, t.Unknown()]),
  },
  { description: 'Represents the output for <code>ListTagsForStream</code>.' },
)

export const ListTagsForStreamInputLimitSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListTagsForStreamInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    ExclusiveStartTagKey: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([ListTagsForStreamInputLimitSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  {
    title: 'ListTagsForStreamInput',
    description: 'Represents the input for <code>ListTagsForStream</code>.',
  },
)

export const MergeShardsInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    ShardToMerge: t.Intersect([ShardIdSchema, t.Unknown()]),
    AdjacentShardToMerge: t.Intersect([ShardIdSchema, t.Unknown()]),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  { title: 'MergeShardsInput', description: 'Represents the input for <code>MergeShards</code>.' },
)

export const ValidationExceptionSchema = t.Unknown()

export const PutRecordOutputSchema = t.Object(
  {
    ShardId: t.Intersect([ShardIdSchema, t.Unknown()]),
    SequenceNumber: t.Intersect([SequenceNumberSchema, t.Unknown()]),
    EncryptionType: t.Optional(t.Intersect([EncryptionTypeSchema, t.Unknown()])),
  },
  { description: 'Represents the output for <code>PutRecord</code>.' },
)

export const PutRecordInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    Data: t.Intersect([DataSchema, t.Unknown()]),
    PartitionKey: t.Intersect([PartitionKeySchema, t.Unknown()]),
    ExplicitHashKey: t.Optional(t.Intersect([HashKeySchema, t.Unknown()])),
    SequenceNumberForOrdering: t.Optional(t.Intersect([SequenceNumberSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  { title: 'PutRecordInput', description: 'Represents the input for <code>PutRecord</code>.' },
)

export const ErrorCodeSchema = t.String()

export const ErrorMessageSchema = t.String()

export const PutRecordsResultEntrySchema = t.Object(
  {
    SequenceNumber: t.Optional(t.Intersect([SequenceNumberSchema, t.Unknown()])),
    ShardId: t.Optional(t.Intersect([ShardIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the result of an individual record from a <code>PutRecords</code> request. A record that is successfully added to a stream includes <code>SequenceNumber</code> and <code>ShardId</code> in the result. A record that fails to be added to the stream includes <code>ErrorCode</code> and <code>ErrorMessage</code> in the result.',
  },
)

export const PutRecordsResultEntryListSchema = t.Array(PutRecordsResultEntrySchema, {
  minItems: 1,
  maxItems: 500,
})

export const PutRecordsOutputSchema = t.Object(
  {
    FailedRecordCount: t.Optional(t.Intersect([PositiveIntegerObjectSchema, t.Unknown()])),
    Records: t.Intersect([PutRecordsResultEntryListSchema, t.Unknown()]),
    EncryptionType: t.Optional(t.Intersect([EncryptionTypeSchema, t.Unknown()])),
  },
  { description: ' <code>PutRecords</code> results.' },
)

export const PutRecordsRequestEntrySchema = t.Object(
  {
    Data: t.Intersect([DataSchema, t.Unknown()]),
    ExplicitHashKey: t.Optional(t.Intersect([HashKeySchema, t.Unknown()])),
    PartitionKey: t.Intersect([PartitionKeySchema, t.Unknown()]),
  },
  { description: 'Represents the output for <code>PutRecords</code>.' },
)

export const PutRecordsRequestEntryListSchema = t.Array(PutRecordsRequestEntrySchema, {
  minItems: 1,
  maxItems: 500,
})

export const PutRecordsInputSchema = t.Object(
  {
    Records: t.Intersect([PutRecordsRequestEntryListSchema, t.Unknown()]),
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  { title: 'PutRecordsInput', description: 'A <code>PutRecords</code> request.' },
)

export const RegisterStreamConsumerOutputSchema = t.Object({
  Consumer: t.Intersect([ConsumerSchema, t.Unknown()]),
})

export const RegisterStreamConsumerInputSchema = t.Object(
  {
    StreamARN: t.Intersect([StreamARNSchema, t.Unknown()]),
    ConsumerName: t.Intersect([ConsumerNameSchema, t.Unknown()]),
  },
  { title: 'RegisterStreamConsumerInput' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const RemoveTagsFromStreamInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  {
    title: 'RemoveTagsFromStreamInput',
    description: 'Represents the input for <code>RemoveTagsFromStream</code>.',
  },
)

export const SplitShardInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    ShardToSplit: t.Intersect([ShardIdSchema, t.Unknown()]),
    NewStartingHashKey: t.Intersect([HashKeySchema, t.Unknown()]),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  { title: 'SplitShardInput', description: 'Represents the input for <code>SplitShard</code>.' },
)

export const StartStreamEncryptionInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    EncryptionType: t.Intersect([EncryptionTypeSchema, t.Unknown()]),
    KeyId: t.Intersect([KeyIdSchema, t.Unknown()]),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  { title: 'StartStreamEncryptionInput' },
)

export const StopStreamEncryptionInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    EncryptionType: t.Intersect([EncryptionTypeSchema, t.Unknown()]),
    KeyId: t.Intersect([KeyIdSchema, t.Unknown()]),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  { title: 'StopStreamEncryptionInput' },
)

export const UpdateShardCountOutputSchema = t.Object({
  StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
  CurrentShardCount: t.Optional(t.Intersect([PositiveIntegerObjectSchema, t.Unknown()])),
  TargetShardCount: t.Optional(t.Intersect([PositiveIntegerObjectSchema, t.Unknown()])),
  StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
})

export const ScalingTypeSchema = t.Literal('UNIFORM_SCALING')

export const UpdateShardCountInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    TargetShardCount: t.Intersect([PositiveIntegerObjectSchema, t.Unknown()]),
    ScalingType: t.Intersect([ScalingTypeSchema, t.Unknown()]),
    StreamARN: t.Optional(t.Intersect([StreamARNSchema, t.Unknown()])),
  },
  { title: 'UpdateShardCountInput' },
)

export const UpdateStreamModeInputSchema = t.Object(
  {
    StreamARN: t.Intersect([StreamARNSchema, t.Unknown()]),
    StreamModeDetails: t.Intersect([StreamModeDetailsSchema, t.Unknown()]),
  },
  { title: 'UpdateStreamModeInput' },
)

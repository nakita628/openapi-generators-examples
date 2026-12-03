import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StreamNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StreamName = typeof StreamNameSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const StreamARNSchema = type('string')
  .and(/arn:aws.*:kinesis:.*:\d{12}:stream\/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type StreamARN = typeof StreamARNSchema.infer

export const AddTagsToStreamInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(type('unknown').describe('The name of the stream.')),
  Tags: type(TagMapSchema).and(
    type('unknown').describe('A set of up to 10 key-value pairs to use to create the tags.'),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <code>AddTagsToStream</code>.')

export type AddTagsToStreamInput = typeof AddTagsToStreamInputSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const InvalidArgumentExceptionSchema = type('unknown')

export type InvalidArgumentException = typeof InvalidArgumentExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const PositiveIntegerObjectSchema = type('number.integer >= 1')

export type PositiveIntegerObject = typeof PositiveIntegerObjectSchema.infer

export const StreamModeSchema = type("'PROVISIONED' | 'ON_DEMAND'")

export type StreamMode = typeof StreamModeSchema.infer

export const StreamModeDetailsSchema = type({
  StreamMode: type(StreamModeSchema).and(
    type('unknown').describe(
      ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
    ),
  ),
}).describe(
  ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
)

export type StreamModeDetails = typeof StreamModeDetailsSchema.infer

export const CreateStreamInputSchema = type({
  StreamName: type(StreamNameSchema).and(
    type('unknown').describe(
      'A name to identify the stream. The stream name is scoped to the Amazon Web Services account used by the application that creates the stream. It is also scoped by Amazon Web Services Region. That is, two streams in two different Amazon Web Services accounts can have the same name. Two streams in the same Amazon Web Services account but in two different Regions can also have the same name.',
    ),
  ),
  'ShardCount?': type(PositiveIntegerObjectSchema).and(
    type('unknown').describe(
      'The number of shards that the stream will use. The throughput of the stream is a function of the number of shards; more shards are required for greater provisioned throughput.',
    ),
  ),
  'StreamModeDetails?': type(StreamModeDetailsSchema).and(
    type('unknown').describe(
      ' Indicates the capacity mode of the data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams.',
    ),
  ),
}).describe('Represents the input for <code>CreateStream</code>.')

export type CreateStreamInput = typeof CreateStreamInputSchema.infer

export const RetentionPeriodHoursSchema = type('number.integer')

export type RetentionPeriodHours = typeof RetentionPeriodHoursSchema.infer

export const DecreaseStreamRetentionPeriodInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream to modify.'),
  ),
  RetentionPeriodHours: type(RetentionPeriodHoursSchema).and(
    type('unknown').describe(
      'The new retention period of the stream, in hours. Must be less than the current retention period.',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <a>DecreaseStreamRetentionPeriod</a>.')

export type DecreaseStreamRetentionPeriodInput =
  typeof DecreaseStreamRetentionPeriodInputSchema.infer

export const BooleanObjectSchema = type('boolean')

export type BooleanObject = typeof BooleanObjectSchema.infer

export const DeleteStreamInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream to delete.'),
  ),
  'EnforceConsumerDeletion?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'If this parameter is unset (<code>null</code>) or if you set it to <code>false</code>, and the stream has registered consumers, the call to <code>DeleteStream</code> fails with a <code>ResourceInUseException</code>. ',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <a>DeleteStream</a>.')

export type DeleteStreamInput = typeof DeleteStreamInputSchema.infer

export const ConsumerNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ConsumerName = typeof ConsumerNameSchema.infer

export const ConsumerARNSchema = type('string')
  .and(/^(arn):aws.*:kinesis:.*:\d{12}:.*stream\/[a-zA-Z0-9_.-]+\/consumer\/[a-zA-Z0-9_.-]+:[0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ConsumerARN = typeof ConsumerARNSchema.infer

export const DeregisterStreamConsumerInputSchema = type({
  'StreamARN?': type(StreamARNSchema).and(
    type('unknown').describe(
      'The ARN of the Kinesis data stream that the consumer is registered with. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'ConsumerName?': type(ConsumerNameSchema).and(
    type('unknown').describe('The name that you gave to the consumer.'),
  ),
  'ConsumerARN?': type(ConsumerARNSchema).and(
    type('unknown').describe(
      "The ARN returned by Kinesis Data Streams when you registered the consumer. If you don't know the ARN of the consumer that you want to deregister, you can use the ListStreamConsumers operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. The description of a consumer contains its ARN.",
    ),
  ),
})

export type DeregisterStreamConsumerInput = typeof DeregisterStreamConsumerInputSchema.infer

export const ShardCountObjectSchema = type('number.integer >= 0 & number.integer <= 1000000')

export type ShardCountObject = typeof ShardCountObjectSchema.infer

export const OnDemandStreamCountObjectSchema = type(
  'number.integer >= 0 & number.integer <= 1000000',
)

export type OnDemandStreamCountObject = typeof OnDemandStreamCountObjectSchema.infer

export const OnDemandStreamCountLimitObjectSchema = type(
  'number.integer >= 0 & number.integer <= 1000000',
)

export type OnDemandStreamCountLimitObject = typeof OnDemandStreamCountLimitObjectSchema.infer

export const DescribeLimitsOutputSchema = type({
  ShardLimit: type(ShardCountObjectSchema).and(
    type('unknown').describe('The maximum number of shards.'),
  ),
  OpenShardCount: type(ShardCountObjectSchema).and(
    type('unknown').describe('The number of open shards.'),
  ),
  OnDemandStreamCount: type(OnDemandStreamCountObjectSchema).and(
    type('unknown').describe(
      ' Indicates the number of data streams with the on-demand capacity mode.',
    ),
  ),
  OnDemandStreamCountLimit: type(OnDemandStreamCountLimitObjectSchema).and(
    type('unknown').describe(
      ' The maximum number of data streams with the on-demand capacity mode. ',
    ),
  ),
})

export type DescribeLimitsOutput = typeof DescribeLimitsOutputSchema.infer

export const DescribeLimitsInputSchema = type({})

export type DescribeLimitsInput = typeof DescribeLimitsInputSchema.infer

export const StreamStatusSchema = type("'CREATING' | 'DELETING' | 'ACTIVE' | 'UPDATING'")

export type StreamStatus = typeof StreamStatusSchema.infer

export const ShardIdSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ShardId = typeof ShardIdSchema.infer

export const HashKeySchema = type('string').and(/0|([1-9]\d{0,38})/)

export type HashKey = typeof HashKeySchema.infer

export const HashKeyRangeSchema = type({
  StartingHashKey: type(HashKeySchema).and(
    type('unknown').describe('The starting hash key of the hash key range.'),
  ),
  EndingHashKey: type(HashKeySchema).and(
    type('unknown').describe('The ending hash key of the hash key range.'),
  ),
}).describe(
  'The range of possible hash key values for the shard, which is a set of ordered contiguous positive integers.',
)

export type HashKeyRange = typeof HashKeyRangeSchema.infer

export const SequenceNumberSchema = type('string').and(/0|([1-9]\d{0,128})/)

export type SequenceNumber = typeof SequenceNumberSchema.infer

export const SequenceNumberRangeSchema = type({
  StartingSequenceNumber: type(SequenceNumberSchema).and(
    type('unknown').describe('The starting sequence number for the range.'),
  ),
  'EndingSequenceNumber?': type(SequenceNumberSchema).and(
    type('unknown').describe(
      'The ending sequence number for the range. Shards that are in the OPEN state have an ending sequence number of <code>null</code>.',
    ),
  ),
}).describe('The range of possible sequence numbers for the shard.')

export type SequenceNumberRange = typeof SequenceNumberRangeSchema.infer

export const ShardSchema = type({
  ShardId: type(ShardIdSchema).and(
    type('unknown').describe('The unique identifier of the shard within the stream.'),
  ),
  'ParentShardId?': type(ShardIdSchema).and(
    type('unknown').describe("The shard ID of the shard's parent."),
  ),
  'AdjacentParentShardId?': type(ShardIdSchema).and(
    type('unknown').describe("The shard ID of the shard adjacent to the shard's parent."),
  ),
  HashKeyRange: type(HashKeyRangeSchema).and(
    type('unknown').describe(
      'The range of possible hash key values for the shard, which is a set of ordered contiguous positive integers.',
    ),
  ),
  SequenceNumberRange: type(SequenceNumberRangeSchema).and(
    type('unknown').describe('The range of possible sequence numbers for the shard.'),
  ),
}).describe('A uniquely identified group of data records in a Kinesis data stream.')

export type Shard = typeof ShardSchema.infer

export const ShardListSchema = type(ShardSchema).array()

export type ShardList = typeof ShardListSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const MetricsNameSchema = type(
  "'IncomingBytes' | 'IncomingRecords' | 'OutgoingBytes' | 'OutgoingRecords' | 'WriteProvisionedThroughputExceeded' | 'ReadProvisionedThroughputExceeded' | 'IteratorAgeMilliseconds' | 'ALL'",
)

export type MetricsName = typeof MetricsNameSchema.infer

export const MetricsNameListSchema = type(type(MetricsNameSchema).array()).and(
  type('1 <= unknown[] <= 7'),
)

export type MetricsNameList = typeof MetricsNameListSchema.infer

export const EnhancedMetricsSchema = type({
  'ShardLevelMetrics?': type(MetricsNameListSchema).and(
    type('unknown').describe(
      '<p>List of shard-level metrics.</p> <p>The following are the valid shard-level metrics. The value "<code>ALL</code>" enhances every metric.</p> <ul> <li> <p> <code>IncomingBytes</code> </p> </li> <li> <p> <code>IncomingRecords</code> </p> </li> <li> <p> <code>OutgoingBytes</code> </p> </li> <li> <p> <code>OutgoingRecords</code> </p> </li> <li> <p> <code>WriteProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>ReadProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>IteratorAgeMilliseconds</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kinesis/latest/dev/monitoring-with-cloudwatch.html">Monitoring the Amazon Kinesis Data Streams Service with Amazon CloudWatch</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
    ),
  ),
}).describe('Represents enhanced metrics types.')

export type EnhancedMetrics = typeof EnhancedMetricsSchema.infer

export const EnhancedMonitoringListSchema = type(EnhancedMetricsSchema).array()

export type EnhancedMonitoringList = typeof EnhancedMonitoringListSchema.infer

export const EncryptionTypeSchema = type("'NONE' | 'KMS'")

export type EncryptionType = typeof EncryptionTypeSchema.infer

export const KeyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KeyId = typeof KeyIdSchema.infer

export const StreamDescriptionSchema = type({
  StreamName: type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream being described.'),
  ),
  StreamARN: type(StreamARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the stream being described.'),
  ),
  StreamStatus: type(StreamStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the stream being described. The stream status is one of the following states:</p> <ul> <li> <p> <code>CREATING</code> - The stream is being created. Kinesis Data Streams immediately returns and sets <code>StreamStatus</code> to <code>CREATING</code>.</p> </li> <li> <p> <code>DELETING</code> - The stream is being deleted. The specified stream is in the <code>DELETING</code> state until Kinesis Data Streams completes the deletion.</p> </li> <li> <p> <code>ACTIVE</code> - The stream exists and is ready for read and write operations or deletion. You should perform read and write operations only on an <code>ACTIVE</code> stream.</p> </li> <li> <p> <code>UPDATING</code> - Shards in the stream are being merged or split. Read and write operations continue to work while the stream is in the <code>UPDATING</code> state.</p> </li> </ul>',
    ),
  ),
  'StreamModeDetails?': type(StreamModeDetailsSchema).and(
    type('unknown').describe(
      ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
    ),
  ),
  Shards: type(ShardListSchema).and(
    type('unknown').describe('The shards that comprise the stream.'),
  ),
  HasMoreShards: type(BooleanObjectSchema).and(
    type('unknown').describe(
      'If set to <code>true</code>, more shards in the stream are available to describe.',
    ),
  ),
  RetentionPeriodHours: type(RetentionPeriodHoursSchema).and(
    type('unknown').describe(
      'The current retention period, in hours. Minimum value of 24. Maximum value of 168.',
    ),
  ),
  StreamCreationTimestamp: type(TimestampSchema).and(
    type('unknown').describe('The approximate time that the stream was created.'),
  ),
  EnhancedMonitoring: type(EnhancedMonitoringListSchema).and(
    type('unknown').describe('Represents the current enhanced monitoring settings of the stream.'),
  ),
  'EncryptionType?': type(EncryptionTypeSchema).and(
    type('unknown').describe(
      '<p>The server-side encryption type used on the stream. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records in the stream.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records in the stream using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
    ),
  ),
  'KeyId?': type(KeyIdSchema).and(
    type('unknown').describe(
      '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified ARN to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code>arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
    ),
  ),
}).describe('Represents the output for <a>DescribeStream</a>.')

export type StreamDescription = typeof StreamDescriptionSchema.infer

export const DescribeStreamOutputSchema = type({
  StreamDescription: type(StreamDescriptionSchema).and(
    type('unknown').describe(
      'The current status of the stream, the stream Amazon Resource Name (ARN), an array of shard objects that comprise the stream, and whether there are more shards available.',
    ),
  ),
}).describe('Represents the output for <code>DescribeStream</code>.')

export type DescribeStreamOutput = typeof DescribeStreamOutputSchema.infer

export const DescribeStreamInputLimitSchema = type('number.integer >= 1 & number.integer <= 10000')

export type DescribeStreamInputLimit = typeof DescribeStreamInputLimitSchema.infer

export const DescribeStreamInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream to describe.'),
  ),
  'Limit?': type(DescribeStreamInputLimitSchema).and(
    type('unknown').describe(
      'The maximum number of shards to return in a single call. The default value is 100. If you specify a value greater than 100, at most 100 results are returned.',
    ),
  ),
  'ExclusiveStartShardId?': type(ShardIdSchema).and(
    type('unknown').describe(
      "<p>The shard ID of the shard to start with.</p> <p>Specify this parameter to indicate that you want to describe the stream starting with the shard whose ID immediately follows <code>ExclusiveStartShardId</code>.</p> <p>If you don't specify this parameter, the default behavior for <code>DescribeStream</code> is to describe the stream starting with the first shard in the stream.</p>",
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <code>DescribeStream</code>.')

export type DescribeStreamInput = typeof DescribeStreamInputSchema.infer

export const ConsumerStatusSchema = type("'CREATING' | 'DELETING' | 'ACTIVE'")

export type ConsumerStatus = typeof ConsumerStatusSchema.infer

export const ConsumerDescriptionSchema = type({
  ConsumerName: type(ConsumerNameSchema).and(
    type('unknown').describe(
      'The name of the consumer is something you choose when you register the consumer.',
    ),
  ),
  ConsumerARN: type(ConsumerARNSchema).and(
    type('unknown').describe(
      "<p>When you register a consumer, Kinesis Data Streams generates an ARN for it. You need this ARN to be able to call <a>SubscribeToShard</a>.</p> <p>If you delete a consumer and then create a new one with the same name, it won't have the same ARN. That's because consumer ARNs contain the creation timestamp. This is important to keep in mind if you have IAM policies that reference consumer ARNs.</p>",
    ),
  ),
  ConsumerStatus: type(ConsumerStatusSchema).and(
    type('unknown').describe(
      "A consumer can't read data while in the <code>CREATING</code> or <code>DELETING</code> states.",
    ),
  ),
  ConsumerCreationTimestamp: type(TimestampSchema).and(type('unknown').describe('<p/>')),
  StreamARN: type(StreamARNSchema).and(
    type('unknown').describe('The ARN of the stream with which you registered the consumer.'),
  ),
}).describe(
  'An object that represents the details of a registered consumer. This type of object is returned by <a>DescribeStreamConsumer</a>.',
)

export type ConsumerDescription = typeof ConsumerDescriptionSchema.infer

export const DescribeStreamConsumerOutputSchema = type({
  ConsumerDescription: type(ConsumerDescriptionSchema).and(
    type('unknown').describe('An object that represents the details of the consumer.'),
  ),
})

export type DescribeStreamConsumerOutput = typeof DescribeStreamConsumerOutputSchema.infer

export const DescribeStreamConsumerInputSchema = type({
  'StreamARN?': type(StreamARNSchema).and(
    type('unknown').describe(
      'The ARN of the Kinesis data stream that the consumer is registered with. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'ConsumerName?': type(ConsumerNameSchema).and(
    type('unknown').describe('The name that you gave to the consumer.'),
  ),
  'ConsumerARN?': type(ConsumerARNSchema).and(
    type('unknown').describe(
      'The ARN returned by Kinesis Data Streams when you registered the consumer.',
    ),
  ),
})

export type DescribeStreamConsumerInput = typeof DescribeStreamConsumerInputSchema.infer

export const ConsumerCountObjectSchema = type('number.integer >= 0 & number.integer <= 1000000')

export type ConsumerCountObject = typeof ConsumerCountObjectSchema.infer

export const StreamDescriptionSummarySchema = type({
  StreamName: type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream being described.'),
  ),
  StreamARN: type(StreamARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the stream being described.'),
  ),
  StreamStatus: type(StreamStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the stream being described. The stream status is one of the following states:</p> <ul> <li> <p> <code>CREATING</code> - The stream is being created. Kinesis Data Streams immediately returns and sets <code>StreamStatus</code> to <code>CREATING</code>.</p> </li> <li> <p> <code>DELETING</code> - The stream is being deleted. The specified stream is in the <code>DELETING</code> state until Kinesis Data Streams completes the deletion.</p> </li> <li> <p> <code>ACTIVE</code> - The stream exists and is ready for read and write operations or deletion. You should perform read and write operations only on an <code>ACTIVE</code> stream.</p> </li> <li> <p> <code>UPDATING</code> - Shards in the stream are being merged or split. Read and write operations continue to work while the stream is in the <code>UPDATING</code> state.</p> </li> </ul>',
    ),
  ),
  'StreamModeDetails?': type(StreamModeDetailsSchema).and(
    type('unknown').describe(
      ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> ycapacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
    ),
  ),
  RetentionPeriodHours: type(RetentionPeriodHoursSchema).and(
    type('unknown').describe('The current retention period, in hours.'),
  ),
  StreamCreationTimestamp: type(TimestampSchema).and(
    type('unknown').describe('The approximate time that the stream was created.'),
  ),
  EnhancedMonitoring: type(EnhancedMonitoringListSchema).and(
    type('unknown').describe('Represents the current enhanced monitoring settings of the stream.'),
  ),
  'EncryptionType?': type(EncryptionTypeSchema).and(
    type('unknown').describe(
      '<p>The encryption type used. This value is one of the following:</p> <ul> <li> <p> <code>KMS</code> </p> </li> <li> <p> <code>NONE</code> </p> </li> </ul>',
    ),
  ),
  'KeyId?': type(KeyIdSchema).and(
    type('unknown').describe(
      '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified ARN to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code> arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
    ),
  ),
  OpenShardCount: type(ShardCountObjectSchema).and(
    type('unknown').describe('The number of open shards in the stream.'),
  ),
  'ConsumerCount?': type(ConsumerCountObjectSchema).and(
    type('unknown').describe(
      'The number of enhanced fan-out consumers registered with the stream.',
    ),
  ),
}).describe('Represents the output for <a>DescribeStreamSummary</a> ')

export type StreamDescriptionSummary = typeof StreamDescriptionSummarySchema.infer

export const DescribeStreamSummaryOutputSchema = type({
  StreamDescriptionSummary: type(StreamDescriptionSummarySchema).and(
    type('unknown').describe(
      'A <a>StreamDescriptionSummary</a> containing information about the stream.',
    ),
  ),
})

export type DescribeStreamSummaryOutput = typeof DescribeStreamSummaryOutputSchema.infer

export const DescribeStreamSummaryInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream to describe.'),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
})

export type DescribeStreamSummaryInput = typeof DescribeStreamSummaryInputSchema.infer

export const EnhancedMonitoringOutputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the Kinesis data stream.'),
  ),
  'CurrentShardLevelMetrics?': type(MetricsNameListSchema).and(
    type('unknown').describe(
      'Represents the current state of the metrics that are in the enhanced state before the operation.',
    ),
  ),
  'DesiredShardLevelMetrics?': type(MetricsNameListSchema).and(
    type('unknown').describe(
      'Represents the list of all the metrics that would be in the enhanced state after the operation.',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe(
  'Represents the output for <a>EnableEnhancedMonitoring</a> and <a>DisableEnhancedMonitoring</a>.',
)

export type EnhancedMonitoringOutput = typeof EnhancedMonitoringOutputSchema.infer

export const DisableEnhancedMonitoringInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe(
      'The name of the Kinesis data stream for which to disable enhanced monitoring.',
    ),
  ),
  ShardLevelMetrics: type(MetricsNameListSchema).and(
    type('unknown').describe(
      '<p>List of shard-level metrics to disable.</p> <p>The following are the valid shard-level metrics. The value "<code>ALL</code>" disables every metric.</p> <ul> <li> <p> <code>IncomingBytes</code> </p> </li> <li> <p> <code>IncomingRecords</code> </p> </li> <li> <p> <code>OutgoingBytes</code> </p> </li> <li> <p> <code>OutgoingRecords</code> </p> </li> <li> <p> <code>WriteProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>ReadProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>IteratorAgeMilliseconds</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kinesis/latest/dev/monitoring-with-cloudwatch.html">Monitoring the Amazon Kinesis Data Streams Service with Amazon CloudWatch</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <a>DisableEnhancedMonitoring</a>.')

export type DisableEnhancedMonitoringInput = typeof DisableEnhancedMonitoringInputSchema.infer

export const EnableEnhancedMonitoringInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream for which to enable enhanced monitoring.'),
  ),
  ShardLevelMetrics: type(MetricsNameListSchema).and(
    type('unknown').describe(
      '<p>List of shard-level metrics to enable.</p> <p>The following are the valid shard-level metrics. The value "<code>ALL</code>" enables every metric.</p> <ul> <li> <p> <code>IncomingBytes</code> </p> </li> <li> <p> <code>IncomingRecords</code> </p> </li> <li> <p> <code>OutgoingBytes</code> </p> </li> <li> <p> <code>OutgoingRecords</code> </p> </li> <li> <p> <code>WriteProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>ReadProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>IteratorAgeMilliseconds</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kinesis/latest/dev/monitoring-with-cloudwatch.html">Monitoring the Amazon Kinesis Data Streams Service with Amazon CloudWatch</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <a>EnableEnhancedMonitoring</a>.')

export type EnableEnhancedMonitoringInput = typeof EnableEnhancedMonitoringInputSchema.infer

export const DataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'))

export type Data = typeof DataSchema.infer

export const PartitionKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PartitionKey = typeof PartitionKeySchema.infer

export const RecordSchema = type({
  SequenceNumber: type(SequenceNumberSchema).and(
    type('unknown').describe('The unique identifier of the record within its shard.'),
  ),
  'ApproximateArrivalTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The approximate time that the record was inserted into the stream.'),
  ),
  Data: type(DataSchema).and(
    type('unknown').describe(
      'The data blob. The data in the blob is both opaque and immutable to Kinesis Data Streams, which does not inspect, interpret, or change the data in the blob in any way. When the data blob (the payload before base64-encoding) is added to the partition key size, the total size must not exceed the maximum record size (1 MiB).',
    ),
  ),
  PartitionKey: type(PartitionKeySchema).and(
    type('unknown').describe(
      'Identifies which shard in the stream the data record is assigned to.',
    ),
  ),
  'EncryptionType?': type(EncryptionTypeSchema).and(
    type('unknown').describe(
      '<p>The encryption type used on the record. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records in the stream.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records in the stream using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
    ),
  ),
}).describe(
  'The unit of data of the Kinesis data stream, which is composed of a sequence number, a partition key, and a data blob.',
)

export type Record = typeof RecordSchema.infer

export const RecordListSchema = type(RecordSchema).array()

export type RecordList = typeof RecordListSchema.infer

export const ShardIteratorSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ShardIterator = typeof ShardIteratorSchema.infer

export const MillisBehindLatestSchema = type('number.integer >= 0')

export type MillisBehindLatest = typeof MillisBehindLatestSchema.infer

export const ShardIdListSchema = type(ShardIdSchema).array()

export type ShardIdList = typeof ShardIdListSchema.infer

export const ChildShardSchema = type({
  ShardId: type(ShardIdSchema).and(
    type('unknown').describe('The shard ID of the existing child shard of the current shard.'),
  ),
  ParentShards: type(ShardIdListSchema).and(
    type('unknown').describe('The current shard that is the parent of the existing child shard.'),
  ),
  HashKeyRange: HashKeyRangeSchema,
}).describe(
  'Output parameter of the GetRecords API. The existing child shard of the current shard.',
)

export type ChildShard = typeof ChildShardSchema.infer

export const ChildShardListSchema = type(ChildShardSchema).array()

export type ChildShardList = typeof ChildShardListSchema.infer

export const GetRecordsOutputSchema = type({
  Records: type(RecordListSchema).and(
    type('unknown').describe('The data records retrieved from the shard.'),
  ),
  'NextShardIterator?': type(ShardIteratorSchema).and(
    type('unknown').describe(
      'The next position in the shard from which to start sequentially reading data records. If set to <code>null</code>, the shard has been closed and the requested iterator does not return any more data. ',
    ),
  ),
  'MillisBehindLatest?': type(MillisBehindLatestSchema).and(
    type('unknown').describe(
      'The number of milliseconds the <a>GetRecords</a> response is from the tip of the stream, indicating how far behind current time the consumer is. A value of zero indicates that record processing is caught up, and there are no new records to process at this moment.',
    ),
  ),
  'ChildShards?': type(ChildShardListSchema).and(
    type('unknown').describe(
      "The list of the current shard's child shards, returned in the <code>GetRecords</code> API's response only when the end of the current shard is reached.",
    ),
  ),
}).describe('Represents the output for <a>GetRecords</a>.')

export type GetRecordsOutput = typeof GetRecordsOutputSchema.infer

export const GetRecordsInputLimitSchema = type('number.integer >= 1 & number.integer <= 10000')

export type GetRecordsInputLimit = typeof GetRecordsInputLimitSchema.infer

export const GetRecordsInputSchema = type({
  ShardIterator: type(ShardIteratorSchema).and(
    type('unknown').describe(
      'The position in the shard from which you want to start sequentially reading data records. A shard iterator specifies this position using the sequence number of a data record in the shard.',
    ),
  ),
  'Limit?': type(GetRecordsInputLimitSchema).and(
    type('unknown').describe(
      'The maximum number of records to return. Specify a value of up to 10,000. If you specify a value that is greater than 10,000, <a>GetRecords</a> throws <code>InvalidArgumentException</code>. The default value is 10,000.',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <a>GetRecords</a>.')

export type GetRecordsInput = typeof GetRecordsInputSchema.infer

export const ProvisionedThroughputExceededExceptionSchema = type('unknown')

export type ProvisionedThroughputExceededException =
  typeof ProvisionedThroughputExceededExceptionSchema.infer

export const ExpiredIteratorExceptionSchema = type('unknown')

export type ExpiredIteratorException = typeof ExpiredIteratorExceptionSchema.infer

export const KMSDisabledExceptionSchema = type('unknown')

export type KMSDisabledException = typeof KMSDisabledExceptionSchema.infer

export const KMSInvalidStateExceptionSchema = type('unknown')

export type KMSInvalidStateException = typeof KMSInvalidStateExceptionSchema.infer

export const KMSAccessDeniedExceptionSchema = type('unknown')

export type KMSAccessDeniedException = typeof KMSAccessDeniedExceptionSchema.infer

export const KMSNotFoundExceptionSchema = type('unknown')

export type KMSNotFoundException = typeof KMSNotFoundExceptionSchema.infer

export const KMSOptInRequiredSchema = type('unknown')

export type KMSOptInRequired = typeof KMSOptInRequiredSchema.infer

export const KMSThrottlingExceptionSchema = type('unknown')

export type KMSThrottlingException = typeof KMSThrottlingExceptionSchema.infer

export const GetShardIteratorOutputSchema = type({
  'ShardIterator?': type(ShardIteratorSchema).and(
    type('unknown').describe(
      'The position in the shard from which to start reading data records sequentially. A shard iterator specifies this position using the sequence number of a data record in a shard.',
    ),
  ),
}).describe('Represents the output for <code>GetShardIterator</code>.')

export type GetShardIteratorOutput = typeof GetShardIteratorOutputSchema.infer

export const ShardIteratorTypeSchema = type(
  "'AT_SEQUENCE_NUMBER' | 'AFTER_SEQUENCE_NUMBER' | 'TRIM_HORIZON' | 'LATEST' | 'AT_TIMESTAMP'",
)

export type ShardIteratorType = typeof ShardIteratorTypeSchema.infer

export const GetShardIteratorInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the Amazon Kinesis data stream.'),
  ),
  ShardId: type(ShardIdSchema).and(
    type('unknown').describe(
      'The shard ID of the Kinesis Data Streams shard to get the iterator for.',
    ),
  ),
  ShardIteratorType: type(ShardIteratorTypeSchema).and(
    type('unknown').describe(
      '<p>Determines how the shard iterator is used to start reading data records from the shard.</p> <p>The following are the valid Amazon Kinesis shard iterator types:</p> <ul> <li> <p>AT_SEQUENCE_NUMBER - Start reading from the position denoted by a specific sequence number, provided in the value <code>StartingSequenceNumber</code>.</p> </li> <li> <p>AFTER_SEQUENCE_NUMBER - Start reading right after the position denoted by a specific sequence number, provided in the value <code>StartingSequenceNumber</code>.</p> </li> <li> <p>AT_TIMESTAMP - Start reading from the position denoted by a specific time stamp, provided in the value <code>Timestamp</code>.</p> </li> <li> <p>TRIM_HORIZON - Start reading at the last untrimmed record in the shard in the system, which is the oldest data record in the shard.</p> </li> <li> <p>LATEST - Start reading just after the most recent record in the shard, so that you always read the most recent data in the shard.</p> </li> </ul>',
    ),
  ),
  'StartingSequenceNumber?': type(SequenceNumberSchema).and(
    type('unknown').describe(
      'The sequence number of the data record in the shard from which to start reading. Used with shard iterator type AT_SEQUENCE_NUMBER and AFTER_SEQUENCE_NUMBER.',
    ),
  ),
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time stamp of the data record from which to start reading. Used with shard iterator type AT_TIMESTAMP. A time stamp is the Unix epoch date with precision in milliseconds. For example, <code>2016-04-04T19:58:46.480-00:00</code> or <code>1459799926.480</code>. If a record with this exact time stamp does not exist, the iterator returned is for the next (later) record. If the time stamp is older than the current trim horizon, the iterator returned is for the oldest untrimmed data record (TRIM_HORIZON).',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <code>GetShardIterator</code>.')

export type GetShardIteratorInput = typeof GetShardIteratorInputSchema.infer

export const IncreaseStreamRetentionPeriodInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream to modify.'),
  ),
  RetentionPeriodHours: type(RetentionPeriodHoursSchema).and(
    type('unknown').describe(
      'The new retention period of the stream, in hours. Must be more than the current retention period.',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <a>IncreaseStreamRetentionPeriod</a>.')

export type IncreaseStreamRetentionPeriodInput =
  typeof IncreaseStreamRetentionPeriodInputSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListShardsOutputSchema = type({
  'Shards?': type(ShardListSchema).and(
    type('unknown').describe(
      "An array of JSON objects. Each object represents one shard and specifies the IDs of the shard, the shard's parent, and the shard that's adjacent to the shard's parent. Each object also contains the starting and ending hash keys and the starting and ending sequence numbers for the shard.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>When the number of shards in the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of shards in the data stream, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListShards</code> to list the next set of shards. For more information about the use of this pagination token when calling the <code>ListShards</code> operation, see <a>ListShardsInput$NextToken</a>.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListShards</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListShards</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>',
    ),
  ),
})

export type ListShardsOutput = typeof ListShardsOutputSchema.infer

export const ListShardsInputLimitSchema = type('number.integer >= 1 & number.integer <= 10000')

export type ListShardsInputLimit = typeof ListShardsInputLimitSchema.infer

export const ShardFilterTypeSchema = type(
  "'AFTER_SHARD_ID' | 'AT_TRIM_HORIZON' | 'FROM_TRIM_HORIZON' | 'AT_LATEST' | 'AT_TIMESTAMP' | 'FROM_TIMESTAMP'",
)

export type ShardFilterType = typeof ShardFilterTypeSchema.infer

export const ShardFilterSchema = type({
  Type: type(ShardFilterTypeSchema).and(
    type('unknown').describe(
      '<p>The shard type specified in the <code>ShardFilter</code> parameter. This is a required property of the <code>ShardFilter</code> parameter.</p> <p>You can specify the following valid values: </p> <ul> <li> <p> <code>AFTER_SHARD_ID</code> - the response includes all the shards, starting with the shard whose ID immediately follows the <code>ShardId</code> that you provided. </p> </li> <li> <p> <code>AT_TRIM_HORIZON</code> - the response includes all the shards that were open at <code>TRIM_HORIZON</code>.</p> </li> <li> <p> <code>FROM_TRIM_HORIZON</code> - (default), the response includes all the shards within the retention period of the data stream (trim to tip).</p> </li> <li> <p> <code>AT_LATEST</code> - the response includes only the currently open shards of the data stream.</p> </li> <li> <p> <code>AT_TIMESTAMP</code> - the response includes all shards whose start timestamp is less than or equal to the given timestamp and end timestamp is greater than or equal to the given timestamp or still open. </p> </li> <li> <p> <code>FROM_TIMESTAMP</code> - the response incldues all closed shards whose end timestamp is greater than or equal to the given timestamp and also all open shards. Corrected to <code>TRIM_HORIZON</code> of the data stream if <code>FROM_TIMESTAMP</code> is less than the <code>TRIM_HORIZON</code> value.</p> </li> </ul>',
    ),
  ),
  'ShardId?': type(ShardIdSchema).and(
    type('unknown').describe(
      'The exclusive start <code>shardID</code> speified in the <code>ShardFilter</code> parameter. This property can only be used if the <code>AFTER_SHARD_ID</code> shard type is specified.',
    ),
  ),
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamps specified in the <code>ShardFilter</code> parameter. A timestamp is a Unix epoch date with precision in milliseconds. For example, 2016-04-04T19:58:46.480-00:00 or 1459799926.480. This property can only be used if <code>FROM_TIMESTAMP</code> or <code>AT_TIMESTAMP</code> shard types are specified.',
    ),
  ),
}).describe(
  'The request parameter used to filter out the response of the <code>ListShards</code> API.',
)

export type ShardFilter = typeof ShardFilterSchema.infer

export const ListShardsInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe(
      '<p>The name of the data stream whose shards you want to list. </p> <p>You cannot specify this parameter if you specify the <code>NextToken</code> parameter.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>When the number of shards in the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of shards in the data stream, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListShards</code> to list the next set of shards.</p> <p>Don't specify <code>StreamName</code> or <code>StreamCreationTimestamp</code> if you specify <code>NextToken</code> because the latter unambiguously identifies the stream.</p> <p>You can optionally specify a value for the <code>MaxResults</code> parameter when you specify <code>NextToken</code>. If you specify a <code>MaxResults</code> value that is less than the number of shards that the operation returns if you don't specify <code>MaxResults</code>, the response will contain a new <code>NextToken</code> value. You can use the new <code>NextToken</code> value in a subsequent call to the <code>ListShards</code> operation.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListShards</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListShards</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>",
    ),
  ),
  'ExclusiveStartShardId?': type(ShardIdSchema).and(
    type('unknown').describe(
      "<p>Specify this parameter to indicate that you want to list the shards starting with the shard whose ID immediately follows <code>ExclusiveStartShardId</code>.</p> <p>If you don't specify this parameter, the default behavior is for <code>ListShards</code> to list the shards starting with the first one in the stream.</p> <p>You cannot specify this parameter if you specify <code>NextToken</code>.</p>",
    ),
  ),
  'MaxResults?': type(ListShardsInputLimitSchema).and(
    type('unknown').describe(
      '<p>The maximum number of shards to return in a single call to <code>ListShards</code>. The maximum number of shards to return in a single call. The default value is 1000. If you specify a value greater than 1000, at most 1000 results are returned. </p> <p>When the number of shards to be listed is greater than the value of <code>MaxResults</code>, the response contains a <code>NextToken</code> value that you can use in a subsequent call to <code>ListShards</code> to list the next set of shards.</p>',
    ),
  ),
  'StreamCreationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>Specify this input parameter to distinguish data streams that have the same name. For example, if you create a data stream and then delete it, and you later create another data stream with the same name, you can use this input parameter to specify which of the two streams you want to list the shards for.</p> <p>You cannot specify this parameter if you specify the <code>NextToken</code> parameter.</p>',
    ),
  ),
  'ShardFilter?': type(ShardFilterSchema).and(
    type('unknown').describe(
      '<p>Enables you to filter out the response of the <code>ListShards</code> API. You can only specify one filter at a time. </p> <p>If you use the <code>ShardFilter</code> parameter when invoking the ListShards API, the <code>Type</code> is the required property and must be specified. If you specify the <code>AT_TRIM_HORIZON</code>, <code>FROM_TRIM_HORIZON</code>, or <code>AT_LATEST</code> types, you do not need to specify either the <code>ShardId</code> or the <code>Timestamp</code> optional properties. </p> <p>If you specify the <code>AFTER_SHARD_ID</code> type, you must also provide the value for the optional <code>ShardId</code> property. The <code>ShardId</code> property is identical in fuctionality to the <code>ExclusiveStartShardId</code> parameter of the <code>ListShards</code> API. When <code>ShardId</code> property is specified, the response includes the shards starting with the shard whose ID immediately follows the <code>ShardId</code> that you provided. </p> <p>If you specify the <code>AT_TIMESTAMP</code> or <code>FROM_TIMESTAMP_ID</code> type, you must also provide the value for the optional <code>Timestamp</code> property. If you specify the AT_TIMESTAMP type, then all shards that were open at the provided timestamp are returned. If you specify the FROM_TIMESTAMP type, then all shards starting from the provided timestamp to TIP are returned. </p>',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
})

export type ListShardsInput = typeof ListShardsInputSchema.infer

export const ExpiredNextTokenExceptionSchema = type('unknown')

export type ExpiredNextTokenException = typeof ExpiredNextTokenExceptionSchema.infer

export const ConsumerSchema = type({
  ConsumerName: type(ConsumerNameSchema).and(
    type('unknown').describe(
      'The name of the consumer is something you choose when you register the consumer.',
    ),
  ),
  ConsumerARN: type(ConsumerARNSchema).and(
    type('unknown').describe(
      "<p>When you register a consumer, Kinesis Data Streams generates an ARN for it. You need this ARN to be able to call <a>SubscribeToShard</a>.</p> <p>If you delete a consumer and then create a new one with the same name, it won't have the same ARN. That's because consumer ARNs contain the creation timestamp. This is important to keep in mind if you have IAM policies that reference consumer ARNs.</p>",
    ),
  ),
  ConsumerStatus: type(ConsumerStatusSchema).and(
    type('unknown').describe(
      "A consumer can't read data while in the <code>CREATING</code> or <code>DELETING</code> states.",
    ),
  ),
  ConsumerCreationTimestamp: type(TimestampSchema).and(type('unknown').describe('<p/>')),
}).describe(
  'An object that represents the details of the consumer you registered. This type of object is returned by <a>RegisterStreamConsumer</a>.',
)

export type Consumer = typeof ConsumerSchema.infer

export const ConsumerListSchema = type(ConsumerSchema).array()

export type ConsumerList = typeof ConsumerListSchema.infer

export const ListStreamConsumersOutputSchema = type({
  'Consumers?': type(ConsumerListSchema).and(
    type('unknown').describe(
      'An array of JSON objects. Each object represents one registered consumer.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>When the number of consumers that are registered with the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of registered consumers, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListStreamConsumers</code> to list the next set of registered consumers. For more information about the use of this pagination token when calling the <code>ListStreamConsumers</code> operation, see <a>ListStreamConsumersInput$NextToken</a>.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListStreamConsumers</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListStreamConsumers</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>',
    ),
  ),
})

export type ListStreamConsumersOutput = typeof ListStreamConsumersOutputSchema.infer

export const ListStreamConsumersInputLimitSchema = type(
  'number.integer >= 1 & number.integer <= 10000',
)

export type ListStreamConsumersInputLimit = typeof ListStreamConsumersInputLimitSchema.infer

export const ListStreamConsumersInputSchema = type({
  StreamARN: type(StreamARNSchema).and(
    type('unknown').describe(
      'The ARN of the Kinesis data stream for which you want to list the registered consumers. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>When the number of consumers that are registered with the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of consumers that are registered with the data stream, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListStreamConsumers</code> to list the next set of registered consumers.</p> <p>Don't specify <code>StreamName</code> or <code>StreamCreationTimestamp</code> if you specify <code>NextToken</code> because the latter unambiguously identifies the stream.</p> <p>You can optionally specify a value for the <code>MaxResults</code> parameter when you specify <code>NextToken</code>. If you specify a <code>MaxResults</code> value that is less than the number of consumers that the operation returns if you don't specify <code>MaxResults</code>, the response will contain a new <code>NextToken</code> value. You can use the new <code>NextToken</code> value in a subsequent call to the <code>ListStreamConsumers</code> operation to list the next set of consumers.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListStreamConsumers</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListStreamConsumers</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>",
    ),
  ),
  'MaxResults?': type(ListStreamConsumersInputLimitSchema).and(
    type('unknown').describe(
      'The maximum number of consumers that you want a single call of <code>ListStreamConsumers</code> to return. The default value is 100. If you specify a value greater than 100, at most 100 results are returned. ',
    ),
  ),
  'StreamCreationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "<p>Specify this input parameter to distinguish data streams that have the same name. For example, if you create a data stream and then delete it, and you later create another data stream with the same name, you can use this input parameter to specify which of the two streams you want to list the consumers for. </p> <p>You can't specify this parameter if you specify the NextToken parameter. </p>",
    ),
  ),
})

export type ListStreamConsumersInput = typeof ListStreamConsumersInputSchema.infer

export const StreamNameListSchema = type(StreamNameSchema).array()

export type StreamNameList = typeof StreamNameListSchema.infer

export const StreamSummarySchema = type({
  StreamName: type(StreamNameSchema).and(type('unknown').describe('The name of a stream.')),
  StreamARN: type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
  StreamStatus: type(StreamStatusSchema).and(type('unknown').describe('The status of the stream.')),
  'StreamModeDetails?': StreamModeDetailsSchema,
  'StreamCreationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp at which the stream was created.'),
  ),
}).describe('The summary of a stream.')

export type StreamSummary = typeof StreamSummarySchema.infer

export const StreamSummaryListSchema = type(StreamSummarySchema).array()

export type StreamSummaryList = typeof StreamSummaryListSchema.infer

export const ListStreamsOutputSchema = type({
  StreamNames: type(StreamNameListSchema).and(
    type('unknown').describe(
      'The names of the streams that are associated with the Amazon Web Services account making the <code>ListStreams</code> request.',
    ),
  ),
  HasMoreStreams: type(BooleanObjectSchema).and(
    type('unknown').describe(
      'If set to <code>true</code>, there are more streams available to list.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('<p/>')),
  'StreamSummaries?': type(StreamSummaryListSchema).and(type('unknown').describe('<p/>')),
}).describe('Represents the output for <code>ListStreams</code>.')

export type ListStreamsOutput = typeof ListStreamsOutputSchema.infer

export const ListStreamsInputLimitSchema = type('number.integer >= 1 & number.integer <= 10000')

export type ListStreamsInputLimit = typeof ListStreamsInputLimitSchema.infer

export const ListStreamsInputSchema = type({
  'Limit?': type(ListStreamsInputLimitSchema).and(
    type('unknown').describe(
      'The maximum number of streams to list. The default value is 100. If you specify a value greater than 100, at most 100 results are returned.',
    ),
  ),
  'ExclusiveStartStreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream to start the list with.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('<p/>')),
}).describe('Represents the input for <code>ListStreams</code>.')

export type ListStreamsInput = typeof ListStreamsInputSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'A unique identifier for the tag. Maximum length: 128 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      'An optional string, typically used to describe or define the tag. Maximum length: 256 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
    ),
  ),
}).describe('Metadata assigned to the stream, consisting of a key-value pair.')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const ListTagsForStreamOutputSchema = type({
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags associated with <code>StreamName</code>, starting with the first tag after <code>ExclusiveStartTagKey</code> and up to the specified <code>Limit</code>. ',
    ),
  ),
  HasMoreTags: type(BooleanObjectSchema).and(
    type('unknown').describe(
      'If set to <code>true</code>, more tags are available. To request additional tags, set <code>ExclusiveStartTagKey</code> to the key of the last tag returned.',
    ),
  ),
}).describe('Represents the output for <code>ListTagsForStream</code>.')

export type ListTagsForStreamOutput = typeof ListTagsForStreamOutputSchema.infer

export const ListTagsForStreamInputLimitSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListTagsForStreamInputLimit = typeof ListTagsForStreamInputLimitSchema.infer

export const ListTagsForStreamInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(type('unknown').describe('The name of the stream.')),
  'ExclusiveStartTagKey?': type(TagKeySchema).and(
    type('unknown').describe(
      'The key to use as the starting point for the list of tags. If this parameter is set, <code>ListTagsForStream</code> gets all tags that occur after <code>ExclusiveStartTagKey</code>. ',
    ),
  ),
  'Limit?': type(ListTagsForStreamInputLimitSchema).and(
    type('unknown').describe(
      'The number of tags to return. If this number is less than the total number of tags associated with the stream, <code>HasMoreTags</code> is set to <code>true</code>. To list additional tags, set <code>ExclusiveStartTagKey</code> to the last key in the response.',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <code>ListTagsForStream</code>.')

export type ListTagsForStreamInput = typeof ListTagsForStreamInputSchema.infer

export const MergeShardsInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream for the merge.'),
  ),
  ShardToMerge: type(ShardIdSchema).and(
    type('unknown').describe(
      'The shard ID of the shard to combine with the adjacent shard for the merge.',
    ),
  ),
  AdjacentShardToMerge: type(ShardIdSchema).and(
    type('unknown').describe('The shard ID of the adjacent shard for the merge.'),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <code>MergeShards</code>.')

export type MergeShardsInput = typeof MergeShardsInputSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const PutRecordOutputSchema = type({
  ShardId: type(ShardIdSchema).and(
    type('unknown').describe('The shard ID of the shard where the data record was placed.'),
  ),
  SequenceNumber: type(SequenceNumberSchema).and(
    type('unknown').describe(
      'The sequence number identifier that was assigned to the put data record. The sequence number for the record is unique across all records in the stream. A sequence number is the identifier associated with every record put into the stream.',
    ),
  ),
  'EncryptionType?': type(EncryptionTypeSchema).and(
    type('unknown').describe(
      '<p>The encryption type to use on the record. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records in the stream.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records in the stream using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
    ),
  ),
}).describe('Represents the output for <code>PutRecord</code>.')

export type PutRecordOutput = typeof PutRecordOutputSchema.infer

export const PutRecordInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream to put the data record into.'),
  ),
  Data: type(DataSchema).and(
    type('unknown').describe(
      'The data blob to put into the record, which is base64-encoded when the blob is serialized. When the data blob (the payload before base64-encoding) is added to the partition key size, the total size must not exceed the maximum record size (1 MiB).',
    ),
  ),
  PartitionKey: type(PartitionKeySchema).and(
    type('unknown').describe(
      'Determines which shard in the stream the data record is assigned to. Partition keys are Unicode strings with a maximum length limit of 256 characters for each key. Amazon Kinesis Data Streams uses the partition key as input to a hash function that maps the partition key and associated data to a specific shard. Specifically, an MD5 hash function is used to map partition keys to 128-bit integer values and to map associated data records to shards. As a result of this hashing mechanism, all data records with the same partition key map to the same shard within the stream.',
    ),
  ),
  'ExplicitHashKey?': type(HashKeySchema).and(
    type('unknown').describe(
      'The hash value used to explicitly determine the shard the data record is assigned to by overriding the partition key hash.',
    ),
  ),
  'SequenceNumberForOrdering?': type(SequenceNumberSchema).and(
    type('unknown').describe(
      'Guarantees strictly increasing sequence numbers, for puts from the same client and to the same partition key. Usage: set the <code>SequenceNumberForOrdering</code> of record <i>n</i> to the sequence number of record <i>n-1</i> (as returned in the result when putting record <i>n-1</i>). If this parameter is not set, records are coarsely ordered based on arrival time.',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <code>PutRecord</code>.')

export type PutRecordInput = typeof PutRecordInputSchema.infer

export const ErrorCodeSchema = type('string')

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const PutRecordsResultEntrySchema = type({
  'SequenceNumber?': type(SequenceNumberSchema).and(
    type('unknown').describe('The sequence number for an individual record result.'),
  ),
  'ShardId?': type(ShardIdSchema).and(
    type('unknown').describe('The shard ID for an individual record result.'),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'The error code for an individual record result. <code>ErrorCodes</code> can be either <code>ProvisionedThroughputExceededException</code> or <code>InternalFailure</code>.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'The error message for an individual record result. An <code>ErrorCode</code> value of <code>ProvisionedThroughputExceededException</code> has an error message that includes the account ID, stream name, and shard ID. An <code>ErrorCode</code> value of <code>InternalFailure</code> has the error message <code>"Internal Service Failure"</code>.',
    ),
  ),
}).describe(
  'Represents the result of an individual record from a <code>PutRecords</code> request. A record that is successfully added to a stream includes <code>SequenceNumber</code> and <code>ShardId</code> in the result. A record that fails to be added to the stream includes <code>ErrorCode</code> and <code>ErrorMessage</code> in the result.',
)

export type PutRecordsResultEntry = typeof PutRecordsResultEntrySchema.infer

export const PutRecordsResultEntryListSchema = type(type(PutRecordsResultEntrySchema).array()).and(
  type('1 <= unknown[] <= 500'),
)

export type PutRecordsResultEntryList = typeof PutRecordsResultEntryListSchema.infer

export const PutRecordsOutputSchema = type({
  'FailedRecordCount?': type(PositiveIntegerObjectSchema).and(
    type('unknown').describe(
      'The number of unsuccessfully processed records in a <code>PutRecords</code> request.',
    ),
  ),
  Records: type(PutRecordsResultEntryListSchema).and(
    type('unknown').describe(
      'An array of successfully and unsuccessfully processed record results. A record that is successfully added to a stream includes <code>SequenceNumber</code> and <code>ShardId</code> in the result. A record that fails to be added to a stream includes <code>ErrorCode</code> and <code>ErrorMessage</code> in the result.',
    ),
  ),
  'EncryptionType?': type(EncryptionTypeSchema).and(
    type('unknown').describe(
      '<p>The encryption type used on the records. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
    ),
  ),
}).describe(' <code>PutRecords</code> results.')

export type PutRecordsOutput = typeof PutRecordsOutputSchema.infer

export const PutRecordsRequestEntrySchema = type({
  Data: type(DataSchema).and(
    type('unknown').describe(
      'The data blob to put into the record, which is base64-encoded when the blob is serialized. When the data blob (the payload before base64-encoding) is added to the partition key size, the total size must not exceed the maximum record size (1 MiB).',
    ),
  ),
  'ExplicitHashKey?': type(HashKeySchema).and(
    type('unknown').describe(
      'The hash value used to determine explicitly the shard that the data record is assigned to by overriding the partition key hash.',
    ),
  ),
  PartitionKey: type(PartitionKeySchema).and(
    type('unknown').describe(
      'Determines which shard in the stream the data record is assigned to. Partition keys are Unicode strings with a maximum length limit of 256 characters for each key. Amazon Kinesis Data Streams uses the partition key as input to a hash function that maps the partition key and associated data to a specific shard. Specifically, an MD5 hash function is used to map partition keys to 128-bit integer values and to map associated data records to shards. As a result of this hashing mechanism, all data records with the same partition key map to the same shard within the stream.',
    ),
  ),
}).describe('Represents the output for <code>PutRecords</code>.')

export type PutRecordsRequestEntry = typeof PutRecordsRequestEntrySchema.infer

export const PutRecordsRequestEntryListSchema = type(
  type(PutRecordsRequestEntrySchema).array(),
).and(type('1 <= unknown[] <= 500'))

export type PutRecordsRequestEntryList = typeof PutRecordsRequestEntryListSchema.infer

export const PutRecordsInputSchema = type({
  Records: type(PutRecordsRequestEntryListSchema).and(
    type('unknown').describe('The records associated with the request.'),
  ),
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The stream name associated with the request.'),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('A <code>PutRecords</code> request.')

export type PutRecordsInput = typeof PutRecordsInputSchema.infer

export const RegisterStreamConsumerOutputSchema = type({
  Consumer: type(ConsumerSchema).and(
    type('unknown').describe(
      'An object that represents the details of the consumer you registered. When you register a consumer, it gets an ARN that is generated by Kinesis Data Streams.',
    ),
  ),
})

export type RegisterStreamConsumerOutput = typeof RegisterStreamConsumerOutputSchema.infer

export const RegisterStreamConsumerInputSchema = type({
  StreamARN: type(StreamARNSchema).and(
    type('unknown').describe(
      'The ARN of the Kinesis data stream that you want to register the consumer with. For more info, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  ConsumerName: type(ConsumerNameSchema).and(
    type('unknown').describe(
      "For a given Kinesis data stream, each consumer must have a unique name. However, consumer names don't have to be unique across data streams.",
    ),
  ),
})

export type RegisterStreamConsumerInput = typeof RegisterStreamConsumerInputSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const RemoveTagsFromStreamInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(type('unknown').describe('The name of the stream.')),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'A list of tag keys. Each corresponding tag is removed from the stream.',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <code>RemoveTagsFromStream</code>.')

export type RemoveTagsFromStreamInput = typeof RemoveTagsFromStreamInputSchema.infer

export const SplitShardInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream for the shard split.'),
  ),
  ShardToSplit: type(ShardIdSchema).and(
    type('unknown').describe('The shard ID of the shard to split.'),
  ),
  NewStartingHashKey: type(HashKeySchema).and(
    type('unknown').describe(
      'A hash key value for the starting hash key of one of the child shards created by the split. The hash key range for a given shard constitutes a set of ordered contiguous positive integers. The value for <code>NewStartingHashKey</code> must be in the range of hash keys being mapped into the shard. The <code>NewStartingHashKey</code> hash key value and all higher hash key values in hash key range are distributed to one of the child shards. All the lower hash key values in the range are distributed to the other child shard.',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
}).describe('Represents the input for <code>SplitShard</code>.')

export type SplitShardInput = typeof SplitShardInputSchema.infer

export const StartStreamEncryptionInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream for which to start encrypting records.'),
  ),
  EncryptionType: type(EncryptionTypeSchema).and(
    type('unknown').describe(
      'The encryption type to use. The only valid value is <code>KMS</code>.',
    ),
  ),
  KeyId: type(KeyIdSchema).and(
    type('unknown').describe(
      '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified Amazon Resource Name (ARN) to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code>arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
})

export type StartStreamEncryptionInput = typeof StartStreamEncryptionInputSchema.infer

export const StopStreamEncryptionInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream on which to stop encrypting records.'),
  ),
  EncryptionType: type(EncryptionTypeSchema).and(
    type('unknown').describe('The encryption type. The only valid value is <code>KMS</code>.'),
  ),
  KeyId: type(KeyIdSchema).and(
    type('unknown').describe(
      '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified Amazon Resource Name (ARN) to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code>arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
    ),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
})

export type StopStreamEncryptionInput = typeof StopStreamEncryptionInputSchema.infer

export const UpdateShardCountOutputSchema = type({
  'StreamName?': type(StreamNameSchema).and(type('unknown').describe('The name of the stream.')),
  'CurrentShardCount?': type(PositiveIntegerObjectSchema).and(
    type('unknown').describe('The current number of shards.'),
  ),
  'TargetShardCount?': type(PositiveIntegerObjectSchema).and(
    type('unknown').describe('The updated number of shards.'),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
})

export type UpdateShardCountOutput = typeof UpdateShardCountOutputSchema.infer

export const ScalingTypeSchema = type("'UNIFORM_SCALING'")

export type ScalingType = typeof ScalingTypeSchema.infer

export const UpdateShardCountInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(type('unknown').describe('The name of the stream.')),
  TargetShardCount: type(PositiveIntegerObjectSchema).and(
    type('unknown').describe(
      '<p>The new number of shards. This value has the following default limits. By default, you cannot do the following: </p> <ul> <li> <p>Set this value to more than double your current shard count for a stream.</p> </li> <li> <p>Set this value below half your current shard count for a stream.</p> </li> <li> <p>Set this value to more than 10000 shards in a stream (the default limit for shard count per stream is 10000 per account per region), unless you request a limit increase.</p> </li> <li> <p>Scale a stream with more than 10000 shards down unless you set this value to less than 10000 shards.</p> </li> </ul>',
    ),
  ),
  ScalingType: type(ScalingTypeSchema).and(
    type('unknown').describe('The scaling type. Uniform scaling creates shards of equal size.'),
  ),
  'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
})

export type UpdateShardCountInput = typeof UpdateShardCountInputSchema.infer

export const UpdateStreamModeInputSchema = type({
  StreamARN: type(StreamARNSchema).and(
    type('unknown').describe(
      ' Specifies the ARN of the data stream whose capacity mode you want to update. ',
    ),
  ),
  StreamModeDetails: type(StreamModeDetailsSchema).and(
    type('unknown').describe(
      ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
    ),
  ),
})

export type UpdateStreamModeInput = typeof UpdateStreamModeInputSchema.infer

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

export const postXAmzTargetKinesis20131202AddTagsToStreamHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.AddTagsToStream'",
    })['~standard'],
  },
  json: { '~standard': AddTagsToStreamInputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202CreateStreamHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.CreateStream'",
    })['~standard'],
  },
  json: { '~standard': CreateStreamInputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202DecreaseStreamRetentionPeriodHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.DecreaseStreamRetentionPeriod'",
    })['~standard'],
  },
  json: { '~standard': DecreaseStreamRetentionPeriodInputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202DeleteStreamHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.DeleteStream'",
    })['~standard'],
  },
  json: { '~standard': DeleteStreamInputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202DeregisterStreamConsumerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.DeregisterStreamConsumer'",
    })['~standard'],
  },
  json: { '~standard': DeregisterStreamConsumerInputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202DescribeLimitsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.DescribeLimits'",
    })['~standard'],
  },
  json: { '~standard': DescribeLimitsInputSchema['~standard'] },
  response: { '~standard': DescribeLimitsOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202DescribeStreamHandler = defineHandler({
  query: {
    '~standard': type({ 'Limit?': 'string', 'ExclusiveStartShardId?': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.DescribeStream'",
    })['~standard'],
  },
  json: { '~standard': DescribeStreamInputSchema['~standard'] },
  response: { '~standard': DescribeStreamOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202DescribeStreamConsumerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.DescribeStreamConsumer'",
    })['~standard'],
  },
  json: { '~standard': DescribeStreamConsumerInputSchema['~standard'] },
  response: { '~standard': DescribeStreamConsumerOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202DescribeStreamSummaryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.DescribeStreamSummary'",
    })['~standard'],
  },
  json: { '~standard': DescribeStreamSummaryInputSchema['~standard'] },
  response: { '~standard': DescribeStreamSummaryOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202DisableEnhancedMonitoringHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.DisableEnhancedMonitoring'",
    })['~standard'],
  },
  json: { '~standard': DisableEnhancedMonitoringInputSchema['~standard'] },
  response: { '~standard': EnhancedMonitoringOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202EnableEnhancedMonitoringHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.EnableEnhancedMonitoring'",
    })['~standard'],
  },
  json: { '~standard': EnableEnhancedMonitoringInputSchema['~standard'] },
  response: { '~standard': EnhancedMonitoringOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202GetRecordsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.GetRecords'",
    })['~standard'],
  },
  json: { '~standard': GetRecordsInputSchema['~standard'] },
  response: { '~standard': GetRecordsOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202GetShardIteratorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.GetShardIterator'",
    })['~standard'],
  },
  json: { '~standard': GetShardIteratorInputSchema['~standard'] },
  response: { '~standard': GetShardIteratorOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202IncreaseStreamRetentionPeriodHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.IncreaseStreamRetentionPeriod'",
    })['~standard'],
  },
  json: { '~standard': IncreaseStreamRetentionPeriodInputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202ListShardsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.ListShards'",
    })['~standard'],
  },
  json: { '~standard': ListShardsInputSchema['~standard'] },
  response: { '~standard': ListShardsOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202ListStreamConsumersHandler = defineHandler({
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
      'x-amz-target': "'Kinesis_20131202.ListStreamConsumers'",
    })['~standard'],
  },
  json: { '~standard': ListStreamConsumersInputSchema['~standard'] },
  response: { '~standard': ListStreamConsumersOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202ListStreamsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.ListStreams'",
    })['~standard'],
  },
  json: { '~standard': ListStreamsInputSchema['~standard'] },
  response: { '~standard': ListStreamsOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202ListTagsForStreamHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.ListTagsForStream'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForStreamInputSchema['~standard'] },
  response: { '~standard': ListTagsForStreamOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202MergeShardsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.MergeShards'",
    })['~standard'],
  },
  json: { '~standard': MergeShardsInputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202PutRecordHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.PutRecord'",
    })['~standard'],
  },
  json: { '~standard': PutRecordInputSchema['~standard'] },
  response: { '~standard': PutRecordOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202PutRecordsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.PutRecords'",
    })['~standard'],
  },
  json: { '~standard': PutRecordsInputSchema['~standard'] },
  response: { '~standard': PutRecordsOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202RegisterStreamConsumerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.RegisterStreamConsumer'",
    })['~standard'],
  },
  json: { '~standard': RegisterStreamConsumerInputSchema['~standard'] },
  response: { '~standard': RegisterStreamConsumerOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202RemoveTagsFromStreamHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.RemoveTagsFromStream'",
    })['~standard'],
  },
  json: { '~standard': RemoveTagsFromStreamInputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202SplitShardHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.SplitShard'",
    })['~standard'],
  },
  json: { '~standard': SplitShardInputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202StartStreamEncryptionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.StartStreamEncryption'",
    })['~standard'],
  },
  json: { '~standard': StartStreamEncryptionInputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202StopStreamEncryptionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.StopStreamEncryption'",
    })['~standard'],
  },
  json: { '~standard': StopStreamEncryptionInputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202UpdateShardCountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.UpdateShardCount'",
    })['~standard'],
  },
  json: { '~standard': UpdateShardCountInputSchema['~standard'] },
  response: { '~standard': UpdateShardCountOutputSchema['~standard'] },
})

export const postXAmzTargetKinesis20131202UpdateStreamModeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.UpdateStreamMode'",
    })['~standard'],
  },
  json: { '~standard': UpdateStreamModeInputSchema['~standard'] },
})

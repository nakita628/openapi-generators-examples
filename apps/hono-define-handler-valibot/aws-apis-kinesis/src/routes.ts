import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StreamNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type StreamName = v.InferOutput<typeof StreamNameSchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const StreamARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws.*:kinesis:.*:\d{12}:stream\/\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type StreamARN = v.InferOutput<typeof StreamARNSchema>

export const AddTagsToStreamInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([StreamNameSchema, v.pipe(v.any(), v.description('The name of the stream.'))]),
    ),
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('A set of up to 10 key-value pairs to use to create the tags.'),
      ),
    ]),
    StreamARN: v.optional(
      v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
    ),
  }),
  v.description('Represents the input for <code>AddTagsToStream</code>.'),
)

export type AddTagsToStreamInput = v.InferOutput<typeof AddTagsToStreamInputSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const InvalidArgumentExceptionSchema = v.any()

export type InvalidArgumentException = v.InferOutput<typeof InvalidArgumentExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const PositiveIntegerObjectSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PositiveIntegerObject = v.InferOutput<typeof PositiveIntegerObjectSchema>

export const StreamModeSchema = v.picklist(['PROVISIONED', 'ON_DEMAND'])

export type StreamMode = v.InferOutput<typeof StreamModeSchema>

export const StreamModeDetailsSchema = v.pipe(
  v.object({
    StreamMode: v.intersect([
      StreamModeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
        ),
      ),
    ]),
  }),
  v.description(
    ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
  ),
)

export type StreamModeDetails = v.InferOutput<typeof StreamModeDetailsSchema>

export const CreateStreamInputSchema = v.pipe(
  v.object({
    StreamName: v.intersect([
      StreamNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name to identify the stream. The stream name is scoped to the Amazon Web Services account used by the application that creates the stream. It is also scoped by Amazon Web Services Region. That is, two streams in two different Amazon Web Services accounts can have the same name. Two streams in the same Amazon Web Services account but in two different Regions can also have the same name.',
        ),
      ),
    ]),
    ShardCount: v.optional(
      v.intersect([
        PositiveIntegerObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of shards that the stream will use. The throughput of the stream is a function of the number of shards; more shards are required for greater provisioned throughput.',
          ),
        ),
      ]),
    ),
    StreamModeDetails: v.optional(
      v.intersect([
        StreamModeDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates the capacity mode of the data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input for <code>CreateStream</code>.'),
)

export type CreateStreamInput = v.InferOutput<typeof CreateStreamInputSchema>

export const RetentionPeriodHoursSchema = v.pipe(v.number(), v.integer())

export type RetentionPeriodHours = v.InferOutput<typeof RetentionPeriodHoursSchema>

export const DecreaseStreamRetentionPeriodInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the stream to modify.')),
      ]),
    ),
    RetentionPeriodHours: v.intersect([
      RetentionPeriodHoursSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new retention period of the stream, in hours. Must be less than the current retention period.',
        ),
      ),
    ]),
    StreamARN: v.optional(
      v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
    ),
  }),
  v.description('Represents the input for <a>DecreaseStreamRetentionPeriod</a>.'),
)

export type DecreaseStreamRetentionPeriodInput = v.InferOutput<
  typeof DecreaseStreamRetentionPeriodInputSchema
>

export const BooleanObjectSchema = v.boolean()

export type BooleanObject = v.InferOutput<typeof BooleanObjectSchema>

export const DeleteStreamInputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the stream to delete.')),
      ]),
      EnforceConsumerDeletion: v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'If this parameter is unset (<code>null</code>) or if you set it to <code>false</code>, and the stream has registered consumers, the call to <code>DeleteStream</code> fails with a <code>ResourceInUseException</code>. ',
          ),
        ),
      ]),
      StreamARN: v.intersect([
        StreamARNSchema,
        v.pipe(v.any(), v.description('The ARN of the stream.')),
      ]),
    }),
  ),
  v.description('Represents the input for <a>DeleteStream</a>.'),
)

export type DeleteStreamInput = v.InferOutput<typeof DeleteStreamInputSchema>

export const ConsumerNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ConsumerName = v.InferOutput<typeof ConsumerNameSchema>

export const ConsumerARNSchema = v.pipe(
  v.string(),
  v.regex(
    /^(arn):aws.*:kinesis:.*:\d{12}:.*stream\/[a-zA-Z0-9_.-]+\/consumer\/[a-zA-Z0-9_.-]+:[0-9]+/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ConsumerARN = v.InferOutput<typeof ConsumerARNSchema>

export const DeregisterStreamConsumerInputSchema = v.partial(
  v.object({
    StreamARN: v.intersect([
      StreamARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Kinesis data stream that the consumer is registered with. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        ),
      ),
    ]),
    ConsumerName: v.intersect([
      ConsumerNameSchema,
      v.pipe(v.any(), v.description('The name that you gave to the consumer.')),
    ]),
    ConsumerARN: v.intersect([
      ConsumerARNSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ARN returned by Kinesis Data Streams when you registered the consumer. If you don't know the ARN of the consumer that you want to deregister, you can use the ListStreamConsumers operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. The description of a consumer contains its ARN.",
        ),
      ),
    ]),
  }),
)

export type DeregisterStreamConsumerInput = v.InferOutput<
  typeof DeregisterStreamConsumerInputSchema
>

export const ShardCountObjectSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(1000000),
)

export type ShardCountObject = v.InferOutput<typeof ShardCountObjectSchema>

export const OnDemandStreamCountObjectSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(1000000),
)

export type OnDemandStreamCountObject = v.InferOutput<typeof OnDemandStreamCountObjectSchema>

export const OnDemandStreamCountLimitObjectSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(1000000),
)

export type OnDemandStreamCountLimitObject = v.InferOutput<
  typeof OnDemandStreamCountLimitObjectSchema
>

export const DescribeLimitsOutputSchema = v.object({
  ShardLimit: v.intersect([
    ShardCountObjectSchema,
    v.pipe(v.any(), v.description('The maximum number of shards.')),
  ]),
  OpenShardCount: v.intersect([
    ShardCountObjectSchema,
    v.pipe(v.any(), v.description('The number of open shards.')),
  ]),
  OnDemandStreamCount: v.intersect([
    OnDemandStreamCountObjectSchema,
    v.pipe(
      v.any(),
      v.description(' Indicates the number of data streams with the on-demand capacity mode.'),
    ),
  ]),
  OnDemandStreamCountLimit: v.intersect([
    OnDemandStreamCountLimitObjectSchema,
    v.pipe(
      v.any(),
      v.description(' The maximum number of data streams with the on-demand capacity mode. '),
    ),
  ]),
})

export type DescribeLimitsOutput = v.InferOutput<typeof DescribeLimitsOutputSchema>

export const DescribeLimitsInputSchema = v.partial(v.object({}))

export type DescribeLimitsInput = v.InferOutput<typeof DescribeLimitsInputSchema>

export const StreamStatusSchema = v.picklist(['CREATING', 'DELETING', 'ACTIVE', 'UPDATING'])

export type StreamStatus = v.InferOutput<typeof StreamStatusSchema>

export const ShardIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ShardId = v.InferOutput<typeof ShardIdSchema>

export const HashKeySchema = v.pipe(v.string(), v.regex(/0|([1-9]\d{0,38})/))

export type HashKey = v.InferOutput<typeof HashKeySchema>

export const HashKeyRangeSchema = v.pipe(
  v.object({
    StartingHashKey: v.intersect([
      HashKeySchema,
      v.pipe(v.any(), v.description('The starting hash key of the hash key range.')),
    ]),
    EndingHashKey: v.intersect([
      HashKeySchema,
      v.pipe(v.any(), v.description('The ending hash key of the hash key range.')),
    ]),
  }),
  v.description(
    'The range of possible hash key values for the shard, which is a set of ordered contiguous positive integers.',
  ),
)

export type HashKeyRange = v.InferOutput<typeof HashKeyRangeSchema>

export const SequenceNumberSchema = v.pipe(v.string(), v.regex(/0|([1-9]\d{0,128})/))

export type SequenceNumber = v.InferOutput<typeof SequenceNumberSchema>

export const SequenceNumberRangeSchema = v.pipe(
  v.object({
    StartingSequenceNumber: v.intersect([
      SequenceNumberSchema,
      v.pipe(v.any(), v.description('The starting sequence number for the range.')),
    ]),
    EndingSequenceNumber: v.optional(
      v.intersect([
        SequenceNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ending sequence number for the range. Shards that are in the OPEN state have an ending sequence number of <code>null</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The range of possible sequence numbers for the shard.'),
)

export type SequenceNumberRange = v.InferOutput<typeof SequenceNumberRangeSchema>

export const ShardSchema = v.pipe(
  v.object({
    ShardId: v.intersect([
      ShardIdSchema,
      v.pipe(v.any(), v.description('The unique identifier of the shard within the stream.')),
    ]),
    ParentShardId: v.optional(
      v.intersect([
        ShardIdSchema,
        v.pipe(v.any(), v.description("The shard ID of the shard's parent.")),
      ]),
    ),
    AdjacentParentShardId: v.optional(
      v.intersect([
        ShardIdSchema,
        v.pipe(v.any(), v.description("The shard ID of the shard adjacent to the shard's parent.")),
      ]),
    ),
    HashKeyRange: v.intersect([
      HashKeyRangeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The range of possible hash key values for the shard, which is a set of ordered contiguous positive integers.',
        ),
      ),
    ]),
    SequenceNumberRange: v.intersect([
      SequenceNumberRangeSchema,
      v.pipe(v.any(), v.description('The range of possible sequence numbers for the shard.')),
    ]),
  }),
  v.description('A uniquely identified group of data records in a Kinesis data stream.'),
)

export type Shard = v.InferOutput<typeof ShardSchema>

export const ShardListSchema = v.array(ShardSchema)

export type ShardList = v.InferOutput<typeof ShardListSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const MetricsNameSchema = v.picklist([
  'IncomingBytes',
  'IncomingRecords',
  'OutgoingBytes',
  'OutgoingRecords',
  'WriteProvisionedThroughputExceeded',
  'ReadProvisionedThroughputExceeded',
  'IteratorAgeMilliseconds',
  'ALL',
])

export type MetricsName = v.InferOutput<typeof MetricsNameSchema>

export const MetricsNameListSchema = v.pipe(
  v.array(MetricsNameSchema),
  v.minLength(1),
  v.maxLength(7),
)

export type MetricsNameList = v.InferOutput<typeof MetricsNameListSchema>

export const EnhancedMetricsSchema = v.pipe(
  v.partial(
    v.object({
      ShardLevelMetrics: v.intersect([
        MetricsNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>List of shard-level metrics.</p> <p>The following are the valid shard-level metrics. The value "<code>ALL</code>" enhances every metric.</p> <ul> <li> <p> <code>IncomingBytes</code> </p> </li> <li> <p> <code>IncomingRecords</code> </p> </li> <li> <p> <code>OutgoingBytes</code> </p> </li> <li> <p> <code>OutgoingRecords</code> </p> </li> <li> <p> <code>WriteProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>ReadProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>IteratorAgeMilliseconds</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kinesis/latest/dev/monitoring-with-cloudwatch.html">Monitoring the Amazon Kinesis Data Streams Service with Amazon CloudWatch</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents enhanced metrics types.'),
)

export type EnhancedMetrics = v.InferOutput<typeof EnhancedMetricsSchema>

export const EnhancedMonitoringListSchema = v.array(EnhancedMetricsSchema)

export type EnhancedMonitoringList = v.InferOutput<typeof EnhancedMonitoringListSchema>

export const EncryptionTypeSchema = v.picklist(['NONE', 'KMS'])

export type EncryptionType = v.InferOutput<typeof EncryptionTypeSchema>

export const KeyIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type KeyId = v.InferOutput<typeof KeyIdSchema>

export const StreamDescriptionSchema = v.pipe(
  v.object({
    StreamName: v.intersect([
      StreamNameSchema,
      v.pipe(v.any(), v.description('The name of the stream being described.')),
    ]),
    StreamARN: v.intersect([
      StreamARNSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) for the stream being described.'),
      ),
    ]),
    StreamStatus: v.intersect([
      StreamStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The current status of the stream being described. The stream status is one of the following states:</p> <ul> <li> <p> <code>CREATING</code> - The stream is being created. Kinesis Data Streams immediately returns and sets <code>StreamStatus</code> to <code>CREATING</code>.</p> </li> <li> <p> <code>DELETING</code> - The stream is being deleted. The specified stream is in the <code>DELETING</code> state until Kinesis Data Streams completes the deletion.</p> </li> <li> <p> <code>ACTIVE</code> - The stream exists and is ready for read and write operations or deletion. You should perform read and write operations only on an <code>ACTIVE</code> stream.</p> </li> <li> <p> <code>UPDATING</code> - Shards in the stream are being merged or split. Read and write operations continue to work while the stream is in the <code>UPDATING</code> state.</p> </li> </ul>',
        ),
      ),
    ]),
    StreamModeDetails: v.optional(
      v.intersect([
        StreamModeDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
          ),
        ),
      ]),
    ),
    Shards: v.intersect([
      ShardListSchema,
      v.pipe(v.any(), v.description('The shards that comprise the stream.')),
    ]),
    HasMoreShards: v.intersect([
      BooleanObjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'If set to <code>true</code>, more shards in the stream are available to describe.',
        ),
      ),
    ]),
    RetentionPeriodHours: v.intersect([
      RetentionPeriodHoursSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current retention period, in hours. Minimum value of 24. Maximum value of 168.',
        ),
      ),
    ]),
    StreamCreationTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The approximate time that the stream was created.')),
    ]),
    EnhancedMonitoring: v.intersect([
      EnhancedMonitoringListSchema,
      v.pipe(
        v.any(),
        v.description('Represents the current enhanced monitoring settings of the stream.'),
      ),
    ]),
    EncryptionType: v.optional(
      v.intersect([
        EncryptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The server-side encryption type used on the stream. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records in the stream.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records in the stream using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    KeyId: v.optional(
      v.intersect([
        KeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified ARN to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code>arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the output for <a>DescribeStream</a>.'),
)

export type StreamDescription = v.InferOutput<typeof StreamDescriptionSchema>

export const DescribeStreamOutputSchema = v.pipe(
  v.object({
    StreamDescription: v.intersect([
      StreamDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current status of the stream, the stream Amazon Resource Name (ARN), an array of shard objects that comprise the stream, and whether there are more shards available.',
        ),
      ),
    ]),
  }),
  v.description('Represents the output for <code>DescribeStream</code>.'),
)

export type DescribeStreamOutput = v.InferOutput<typeof DescribeStreamOutputSchema>

export const DescribeStreamInputLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10000),
)

export type DescribeStreamInputLimit = v.InferOutput<typeof DescribeStreamInputLimitSchema>

export const DescribeStreamInputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the stream to describe.')),
      ]),
      Limit: v.intersect([
        DescribeStreamInputLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of shards to return in a single call. The default value is 100. If you specify a value greater than 100, at most 100 results are returned.',
          ),
        ),
      ]),
      ExclusiveStartShardId: v.intersect([
        ShardIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The shard ID of the shard to start with.</p> <p>Specify this parameter to indicate that you want to describe the stream starting with the shard whose ID immediately follows <code>ExclusiveStartShardId</code>.</p> <p>If you don't specify this parameter, the default behavior for <code>DescribeStream</code> is to describe the stream starting with the first shard in the stream.</p>",
          ),
        ),
      ]),
      StreamARN: v.intersect([
        StreamARNSchema,
        v.pipe(v.any(), v.description('The ARN of the stream.')),
      ]),
    }),
  ),
  v.description('Represents the input for <code>DescribeStream</code>.'),
)

export type DescribeStreamInput = v.InferOutput<typeof DescribeStreamInputSchema>

export const ConsumerStatusSchema = v.picklist(['CREATING', 'DELETING', 'ACTIVE'])

export type ConsumerStatus = v.InferOutput<typeof ConsumerStatusSchema>

export const ConsumerDescriptionSchema = v.pipe(
  v.object({
    ConsumerName: v.intersect([
      ConsumerNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the consumer is something you choose when you register the consumer.',
        ),
      ),
    ]),
    ConsumerARN: v.intersect([
      ConsumerARNSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>When you register a consumer, Kinesis Data Streams generates an ARN for it. You need this ARN to be able to call <a>SubscribeToShard</a>.</p> <p>If you delete a consumer and then create a new one with the same name, it won't have the same ARN. That's because consumer ARNs contain the creation timestamp. This is important to keep in mind if you have IAM policies that reference consumer ARNs.</p>",
        ),
      ),
    ]),
    ConsumerStatus: v.intersect([
      ConsumerStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "A consumer can't read data while in the <code>CREATING</code> or <code>DELETING</code> states.",
        ),
      ),
    ]),
    ConsumerCreationTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('<p/>')),
    ]),
    StreamARN: v.intersect([
      StreamARNSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the stream with which you registered the consumer.'),
      ),
    ]),
  }),
  v.description(
    'An object that represents the details of a registered consumer. This type of object is returned by <a>DescribeStreamConsumer</a>.',
  ),
)

export type ConsumerDescription = v.InferOutput<typeof ConsumerDescriptionSchema>

export const DescribeStreamConsumerOutputSchema = v.object({
  ConsumerDescription: v.intersect([
    ConsumerDescriptionSchema,
    v.pipe(v.any(), v.description('An object that represents the details of the consumer.')),
  ]),
})

export type DescribeStreamConsumerOutput = v.InferOutput<typeof DescribeStreamConsumerOutputSchema>

export const DescribeStreamConsumerInputSchema = v.partial(
  v.object({
    StreamARN: v.intersect([
      StreamARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Kinesis data stream that the consumer is registered with. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        ),
      ),
    ]),
    ConsumerName: v.intersect([
      ConsumerNameSchema,
      v.pipe(v.any(), v.description('The name that you gave to the consumer.')),
    ]),
    ConsumerARN: v.intersect([
      ConsumerARNSchema,
      v.pipe(
        v.any(),
        v.description('The ARN returned by Kinesis Data Streams when you registered the consumer.'),
      ),
    ]),
  }),
)

export type DescribeStreamConsumerInput = v.InferOutput<typeof DescribeStreamConsumerInputSchema>

export const ConsumerCountObjectSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(1000000),
)

export type ConsumerCountObject = v.InferOutput<typeof ConsumerCountObjectSchema>

export const StreamDescriptionSummarySchema = v.pipe(
  v.object({
    StreamName: v.intersect([
      StreamNameSchema,
      v.pipe(v.any(), v.description('The name of the stream being described.')),
    ]),
    StreamARN: v.intersect([
      StreamARNSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) for the stream being described.'),
      ),
    ]),
    StreamStatus: v.intersect([
      StreamStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The current status of the stream being described. The stream status is one of the following states:</p> <ul> <li> <p> <code>CREATING</code> - The stream is being created. Kinesis Data Streams immediately returns and sets <code>StreamStatus</code> to <code>CREATING</code>.</p> </li> <li> <p> <code>DELETING</code> - The stream is being deleted. The specified stream is in the <code>DELETING</code> state until Kinesis Data Streams completes the deletion.</p> </li> <li> <p> <code>ACTIVE</code> - The stream exists and is ready for read and write operations or deletion. You should perform read and write operations only on an <code>ACTIVE</code> stream.</p> </li> <li> <p> <code>UPDATING</code> - Shards in the stream are being merged or split. Read and write operations continue to work while the stream is in the <code>UPDATING</code> state.</p> </li> </ul>',
        ),
      ),
    ]),
    StreamModeDetails: v.optional(
      v.intersect([
        StreamModeDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> ycapacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
          ),
        ),
      ]),
    ),
    RetentionPeriodHours: v.intersect([
      RetentionPeriodHoursSchema,
      v.pipe(v.any(), v.description('The current retention period, in hours.')),
    ]),
    StreamCreationTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The approximate time that the stream was created.')),
    ]),
    EnhancedMonitoring: v.intersect([
      EnhancedMonitoringListSchema,
      v.pipe(
        v.any(),
        v.description('Represents the current enhanced monitoring settings of the stream.'),
      ),
    ]),
    EncryptionType: v.optional(
      v.intersect([
        EncryptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The encryption type used. This value is one of the following:</p> <ul> <li> <p> <code>KMS</code> </p> </li> <li> <p> <code>NONE</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    KeyId: v.optional(
      v.intersect([
        KeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified ARN to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code> arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    OpenShardCount: v.intersect([
      ShardCountObjectSchema,
      v.pipe(v.any(), v.description('The number of open shards in the stream.')),
    ]),
    ConsumerCount: v.optional(
      v.intersect([
        ConsumerCountObjectSchema,
        v.pipe(
          v.any(),
          v.description('The number of enhanced fan-out consumers registered with the stream.'),
        ),
      ]),
    ),
  }),
  v.description('Represents the output for <a>DescribeStreamSummary</a> '),
)

export type StreamDescriptionSummary = v.InferOutput<typeof StreamDescriptionSummarySchema>

export const DescribeStreamSummaryOutputSchema = v.object({
  StreamDescriptionSummary: v.intersect([
    StreamDescriptionSummarySchema,
    v.pipe(
      v.any(),
      v.description('A <a>StreamDescriptionSummary</a> containing information about the stream.'),
    ),
  ]),
})

export type DescribeStreamSummaryOutput = v.InferOutput<typeof DescribeStreamSummaryOutputSchema>

export const DescribeStreamSummaryInputSchema = v.partial(
  v.object({
    StreamName: v.intersect([
      StreamNameSchema,
      v.pipe(v.any(), v.description('The name of the stream to describe.')),
    ]),
    StreamARN: v.intersect([
      StreamARNSchema,
      v.pipe(v.any(), v.description('The ARN of the stream.')),
    ]),
  }),
)

export type DescribeStreamSummaryInput = v.InferOutput<typeof DescribeStreamSummaryInputSchema>

export const EnhancedMonitoringOutputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the Kinesis data stream.')),
      ]),
      CurrentShardLevelMetrics: v.intersect([
        MetricsNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the current state of the metrics that are in the enhanced state before the operation.',
          ),
        ),
      ]),
      DesiredShardLevelMetrics: v.intersect([
        MetricsNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the list of all the metrics that would be in the enhanced state after the operation.',
          ),
        ),
      ]),
      StreamARN: v.intersect([
        StreamARNSchema,
        v.pipe(v.any(), v.description('The ARN of the stream.')),
      ]),
    }),
  ),
  v.description(
    'Represents the output for <a>EnableEnhancedMonitoring</a> and <a>DisableEnhancedMonitoring</a>.',
  ),
)

export type EnhancedMonitoringOutput = v.InferOutput<typeof EnhancedMonitoringOutputSchema>

export const DisableEnhancedMonitoringInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Kinesis data stream for which to disable enhanced monitoring.',
          ),
        ),
      ]),
    ),
    ShardLevelMetrics: v.intersect([
      MetricsNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>List of shard-level metrics to disable.</p> <p>The following are the valid shard-level metrics. The value "<code>ALL</code>" disables every metric.</p> <ul> <li> <p> <code>IncomingBytes</code> </p> </li> <li> <p> <code>IncomingRecords</code> </p> </li> <li> <p> <code>OutgoingBytes</code> </p> </li> <li> <p> <code>OutgoingRecords</code> </p> </li> <li> <p> <code>WriteProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>ReadProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>IteratorAgeMilliseconds</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kinesis/latest/dev/monitoring-with-cloudwatch.html">Monitoring the Amazon Kinesis Data Streams Service with Amazon CloudWatch</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
        ),
      ),
    ]),
    StreamARN: v.optional(
      v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
    ),
  }),
  v.description('Represents the input for <a>DisableEnhancedMonitoring</a>.'),
)

export type DisableEnhancedMonitoringInput = v.InferOutput<
  typeof DisableEnhancedMonitoringInputSchema
>

export const EnableEnhancedMonitoringInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the stream for which to enable enhanced monitoring.'),
        ),
      ]),
    ),
    ShardLevelMetrics: v.intersect([
      MetricsNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>List of shard-level metrics to enable.</p> <p>The following are the valid shard-level metrics. The value "<code>ALL</code>" enables every metric.</p> <ul> <li> <p> <code>IncomingBytes</code> </p> </li> <li> <p> <code>IncomingRecords</code> </p> </li> <li> <p> <code>OutgoingBytes</code> </p> </li> <li> <p> <code>OutgoingRecords</code> </p> </li> <li> <p> <code>WriteProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>ReadProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>IteratorAgeMilliseconds</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kinesis/latest/dev/monitoring-with-cloudwatch.html">Monitoring the Amazon Kinesis Data Streams Service with Amazon CloudWatch</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
        ),
      ),
    ]),
    StreamARN: v.optional(
      v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
    ),
  }),
  v.description('Represents the input for <a>EnableEnhancedMonitoring</a>.'),
)

export type EnableEnhancedMonitoringInput = v.InferOutput<
  typeof EnableEnhancedMonitoringInputSchema
>

export const DataSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576))

export type Data = v.InferOutput<typeof DataSchema>

export const PartitionKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type PartitionKey = v.InferOutput<typeof PartitionKeySchema>

export const RecordSchema = v.pipe(
  v.object({
    SequenceNumber: v.intersect([
      SequenceNumberSchema,
      v.pipe(v.any(), v.description('The unique identifier of the record within its shard.')),
    ]),
    ApproximateArrivalTimestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The approximate time that the record was inserted into the stream.'),
        ),
      ]),
    ),
    Data: v.intersect([
      DataSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data blob. The data in the blob is both opaque and immutable to Kinesis Data Streams, which does not inspect, interpret, or change the data in the blob in any way. When the data blob (the payload before base64-encoding) is added to the partition key size, the total size must not exceed the maximum record size (1 MiB).',
        ),
      ),
    ]),
    PartitionKey: v.intersect([
      PartitionKeySchema,
      v.pipe(
        v.any(),
        v.description('Identifies which shard in the stream the data record is assigned to.'),
      ),
    ]),
    EncryptionType: v.optional(
      v.intersect([
        EncryptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The encryption type used on the record. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records in the stream.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records in the stream using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The unit of data of the Kinesis data stream, which is composed of a sequence number, a partition key, and a data blob.',
  ),
)

export type Record = v.InferOutput<typeof RecordSchema>

export const RecordListSchema = v.array(RecordSchema)

export type RecordList = v.InferOutput<typeof RecordListSchema>

export const ShardIteratorSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type ShardIterator = v.InferOutput<typeof ShardIteratorSchema>

export const MillisBehindLatestSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type MillisBehindLatest = v.InferOutput<typeof MillisBehindLatestSchema>

export const ShardIdListSchema = v.array(ShardIdSchema)

export type ShardIdList = v.InferOutput<typeof ShardIdListSchema>

export const ChildShardSchema = v.pipe(
  v.object({
    ShardId: v.intersect([
      ShardIdSchema,
      v.pipe(
        v.any(),
        v.description('The shard ID of the existing child shard of the current shard.'),
      ),
    ]),
    ParentShards: v.intersect([
      ShardIdListSchema,
      v.pipe(
        v.any(),
        v.description('The current shard that is the parent of the existing child shard.'),
      ),
    ]),
    HashKeyRange: HashKeyRangeSchema,
  }),
  v.description(
    'Output parameter of the GetRecords API. The existing child shard of the current shard.',
  ),
)

export type ChildShard = v.InferOutput<typeof ChildShardSchema>

export const ChildShardListSchema = v.array(ChildShardSchema)

export type ChildShardList = v.InferOutput<typeof ChildShardListSchema>

export const GetRecordsOutputSchema = v.pipe(
  v.object({
    Records: v.intersect([
      RecordListSchema,
      v.pipe(v.any(), v.description('The data records retrieved from the shard.')),
    ]),
    NextShardIterator: v.optional(
      v.intersect([
        ShardIteratorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next position in the shard from which to start sequentially reading data records. If set to <code>null</code>, the shard has been closed and the requested iterator does not return any more data. ',
          ),
        ),
      ]),
    ),
    MillisBehindLatest: v.optional(
      v.intersect([
        MillisBehindLatestSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds the <a>GetRecords</a> response is from the tip of the stream, indicating how far behind current time the consumer is. A value of zero indicates that record processing is caught up, and there are no new records to process at this moment.',
          ),
        ),
      ]),
    ),
    ChildShards: v.optional(
      v.intersect([
        ChildShardListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The list of the current shard's child shards, returned in the <code>GetRecords</code> API's response only when the end of the current shard is reached.",
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the output for <a>GetRecords</a>.'),
)

export type GetRecordsOutput = v.InferOutput<typeof GetRecordsOutputSchema>

export const GetRecordsInputLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10000),
)

export type GetRecordsInputLimit = v.InferOutput<typeof GetRecordsInputLimitSchema>

export const GetRecordsInputSchema = v.pipe(
  v.object({
    ShardIterator: v.intersect([
      ShardIteratorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The position in the shard from which you want to start sequentially reading data records. A shard iterator specifies this position using the sequence number of a data record in the shard.',
        ),
      ),
    ]),
    Limit: v.optional(
      v.intersect([
        GetRecordsInputLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of records to return. Specify a value of up to 10,000. If you specify a value that is greater than 10,000, <a>GetRecords</a> throws <code>InvalidArgumentException</code>. The default value is 10,000.',
          ),
        ),
      ]),
    ),
    StreamARN: v.optional(
      v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
    ),
  }),
  v.description('Represents the input for <a>GetRecords</a>.'),
)

export type GetRecordsInput = v.InferOutput<typeof GetRecordsInputSchema>

export const ProvisionedThroughputExceededExceptionSchema = v.any()

export type ProvisionedThroughputExceededException = v.InferOutput<
  typeof ProvisionedThroughputExceededExceptionSchema
>

export const ExpiredIteratorExceptionSchema = v.any()

export type ExpiredIteratorException = v.InferOutput<typeof ExpiredIteratorExceptionSchema>

export const KMSDisabledExceptionSchema = v.any()

export type KMSDisabledException = v.InferOutput<typeof KMSDisabledExceptionSchema>

export const KMSInvalidStateExceptionSchema = v.any()

export type KMSInvalidStateException = v.InferOutput<typeof KMSInvalidStateExceptionSchema>

export const KMSAccessDeniedExceptionSchema = v.any()

export type KMSAccessDeniedException = v.InferOutput<typeof KMSAccessDeniedExceptionSchema>

export const KMSNotFoundExceptionSchema = v.any()

export type KMSNotFoundException = v.InferOutput<typeof KMSNotFoundExceptionSchema>

export const KMSOptInRequiredSchema = v.any()

export type KMSOptInRequired = v.InferOutput<typeof KMSOptInRequiredSchema>

export const KMSThrottlingExceptionSchema = v.any()

export type KMSThrottlingException = v.InferOutput<typeof KMSThrottlingExceptionSchema>

export const GetShardIteratorOutputSchema = v.pipe(
  v.partial(
    v.object({
      ShardIterator: v.intersect([
        ShardIteratorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The position in the shard from which to start reading data records sequentially. A shard iterator specifies this position using the sequence number of a data record in a shard.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output for <code>GetShardIterator</code>.'),
)

export type GetShardIteratorOutput = v.InferOutput<typeof GetShardIteratorOutputSchema>

export const ShardIteratorTypeSchema = v.picklist([
  'AT_SEQUENCE_NUMBER',
  'AFTER_SEQUENCE_NUMBER',
  'TRIM_HORIZON',
  'LATEST',
  'AT_TIMESTAMP',
])

export type ShardIteratorType = v.InferOutput<typeof ShardIteratorTypeSchema>

export const GetShardIteratorInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the Amazon Kinesis data stream.')),
      ]),
    ),
    ShardId: v.intersect([
      ShardIdSchema,
      v.pipe(
        v.any(),
        v.description('The shard ID of the Kinesis Data Streams shard to get the iterator for.'),
      ),
    ]),
    ShardIteratorType: v.intersect([
      ShardIteratorTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Determines how the shard iterator is used to start reading data records from the shard.</p> <p>The following are the valid Amazon Kinesis shard iterator types:</p> <ul> <li> <p>AT_SEQUENCE_NUMBER - Start reading from the position denoted by a specific sequence number, provided in the value <code>StartingSequenceNumber</code>.</p> </li> <li> <p>AFTER_SEQUENCE_NUMBER - Start reading right after the position denoted by a specific sequence number, provided in the value <code>StartingSequenceNumber</code>.</p> </li> <li> <p>AT_TIMESTAMP - Start reading from the position denoted by a specific time stamp, provided in the value <code>Timestamp</code>.</p> </li> <li> <p>TRIM_HORIZON - Start reading at the last untrimmed record in the shard in the system, which is the oldest data record in the shard.</p> </li> <li> <p>LATEST - Start reading just after the most recent record in the shard, so that you always read the most recent data in the shard.</p> </li> </ul>',
        ),
      ),
    ]),
    StartingSequenceNumber: v.optional(
      v.intersect([
        SequenceNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sequence number of the data record in the shard from which to start reading. Used with shard iterator type AT_SEQUENCE_NUMBER and AFTER_SEQUENCE_NUMBER.',
          ),
        ),
      ]),
    ),
    Timestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time stamp of the data record from which to start reading. Used with shard iterator type AT_TIMESTAMP. A time stamp is the Unix epoch date with precision in milliseconds. For example, <code>2016-04-04T19:58:46.480-00:00</code> or <code>1459799926.480</code>. If a record with this exact time stamp does not exist, the iterator returned is for the next (later) record. If the time stamp is older than the current trim horizon, the iterator returned is for the oldest untrimmed data record (TRIM_HORIZON).',
          ),
        ),
      ]),
    ),
    StreamARN: v.optional(
      v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
    ),
  }),
  v.description('Represents the input for <code>GetShardIterator</code>.'),
)

export type GetShardIteratorInput = v.InferOutput<typeof GetShardIteratorInputSchema>

export const IncreaseStreamRetentionPeriodInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the stream to modify.')),
      ]),
    ),
    RetentionPeriodHours: v.intersect([
      RetentionPeriodHoursSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new retention period of the stream, in hours. Must be more than the current retention period.',
        ),
      ),
    ]),
    StreamARN: v.optional(
      v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
    ),
  }),
  v.description('Represents the input for <a>IncreaseStreamRetentionPeriod</a>.'),
)

export type IncreaseStreamRetentionPeriodInput = v.InferOutput<
  typeof IncreaseStreamRetentionPeriodInputSchema
>

export const NextTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1048576))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListShardsOutputSchema = v.partial(
  v.object({
    Shards: v.intersect([
      ShardListSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of JSON objects. Each object represents one shard and specifies the IDs of the shard, the shard's parent, and the shard that's adjacent to the shard's parent. Each object also contains the starting and ending hash keys and the starting and ending sequence numbers for the shard.",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When the number of shards in the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of shards in the data stream, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListShards</code> to list the next set of shards. For more information about the use of this pagination token when calling the <code>ListShards</code> operation, see <a>ListShardsInput$NextToken</a>.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListShards</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListShards</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>',
        ),
      ),
    ]),
  }),
)

export type ListShardsOutput = v.InferOutput<typeof ListShardsOutputSchema>

export const ListShardsInputLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10000),
)

export type ListShardsInputLimit = v.InferOutput<typeof ListShardsInputLimitSchema>

export const ShardFilterTypeSchema = v.picklist([
  'AFTER_SHARD_ID',
  'AT_TRIM_HORIZON',
  'FROM_TRIM_HORIZON',
  'AT_LATEST',
  'AT_TIMESTAMP',
  'FROM_TIMESTAMP',
])

export type ShardFilterType = v.InferOutput<typeof ShardFilterTypeSchema>

export const ShardFilterSchema = v.pipe(
  v.object({
    Type: v.intersect([
      ShardFilterTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The shard type specified in the <code>ShardFilter</code> parameter. This is a required property of the <code>ShardFilter</code> parameter.</p> <p>You can specify the following valid values: </p> <ul> <li> <p> <code>AFTER_SHARD_ID</code> - the response includes all the shards, starting with the shard whose ID immediately follows the <code>ShardId</code> that you provided. </p> </li> <li> <p> <code>AT_TRIM_HORIZON</code> - the response includes all the shards that were open at <code>TRIM_HORIZON</code>.</p> </li> <li> <p> <code>FROM_TRIM_HORIZON</code> - (default), the response includes all the shards within the retention period of the data stream (trim to tip).</p> </li> <li> <p> <code>AT_LATEST</code> - the response includes only the currently open shards of the data stream.</p> </li> <li> <p> <code>AT_TIMESTAMP</code> - the response includes all shards whose start timestamp is less than or equal to the given timestamp and end timestamp is greater than or equal to the given timestamp or still open. </p> </li> <li> <p> <code>FROM_TIMESTAMP</code> - the response incldues all closed shards whose end timestamp is greater than or equal to the given timestamp and also all open shards. Corrected to <code>TRIM_HORIZON</code> of the data stream if <code>FROM_TIMESTAMP</code> is less than the <code>TRIM_HORIZON</code> value.</p> </li> </ul>',
        ),
      ),
    ]),
    ShardId: v.optional(
      v.intersect([
        ShardIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The exclusive start <code>shardID</code> speified in the <code>ShardFilter</code> parameter. This property can only be used if the <code>AFTER_SHARD_ID</code> shard type is specified.',
          ),
        ),
      ]),
    ),
    Timestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamps specified in the <code>ShardFilter</code> parameter. A timestamp is a Unix epoch date with precision in milliseconds. For example, 2016-04-04T19:58:46.480-00:00 or 1459799926.480. This property can only be used if <code>FROM_TIMESTAMP</code> or <code>AT_TIMESTAMP</code> shard types are specified.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The request parameter used to filter out the response of the <code>ListShards</code> API.',
  ),
)

export type ShardFilter = v.InferOutput<typeof ShardFilterSchema>

export const ListShardsInputSchema = v.partial(
  v.object({
    StreamName: v.intersect([
      StreamNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the data stream whose shards you want to list. </p> <p>You cannot specify this parameter if you specify the <code>NextToken</code> parameter.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>When the number of shards in the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of shards in the data stream, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListShards</code> to list the next set of shards.</p> <p>Don't specify <code>StreamName</code> or <code>StreamCreationTimestamp</code> if you specify <code>NextToken</code> because the latter unambiguously identifies the stream.</p> <p>You can optionally specify a value for the <code>MaxResults</code> parameter when you specify <code>NextToken</code>. If you specify a <code>MaxResults</code> value that is less than the number of shards that the operation returns if you don't specify <code>MaxResults</code>, the response will contain a new <code>NextToken</code> value. You can use the new <code>NextToken</code> value in a subsequent call to the <code>ListShards</code> operation.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListShards</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListShards</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>",
        ),
      ),
    ]),
    ExclusiveStartShardId: v.intersect([
      ShardIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specify this parameter to indicate that you want to list the shards starting with the shard whose ID immediately follows <code>ExclusiveStartShardId</code>.</p> <p>If you don't specify this parameter, the default behavior is for <code>ListShards</code> to list the shards starting with the first one in the stream.</p> <p>You cannot specify this parameter if you specify <code>NextToken</code>.</p>",
        ),
      ),
    ]),
    MaxResults: v.intersect([
      ListShardsInputLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of shards to return in a single call to <code>ListShards</code>. The maximum number of shards to return in a single call. The default value is 1000. If you specify a value greater than 1000, at most 1000 results are returned. </p> <p>When the number of shards to be listed is greater than the value of <code>MaxResults</code>, the response contains a <code>NextToken</code> value that you can use in a subsequent call to <code>ListShards</code> to list the next set of shards.</p>',
        ),
      ),
    ]),
    StreamCreationTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specify this input parameter to distinguish data streams that have the same name. For example, if you create a data stream and then delete it, and you later create another data stream with the same name, you can use this input parameter to specify which of the two streams you want to list the shards for.</p> <p>You cannot specify this parameter if you specify the <code>NextToken</code> parameter.</p>',
        ),
      ),
    ]),
    ShardFilter: v.intersect([
      ShardFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Enables you to filter out the response of the <code>ListShards</code> API. You can only specify one filter at a time. </p> <p>If you use the <code>ShardFilter</code> parameter when invoking the ListShards API, the <code>Type</code> is the required property and must be specified. If you specify the <code>AT_TRIM_HORIZON</code>, <code>FROM_TRIM_HORIZON</code>, or <code>AT_LATEST</code> types, you do not need to specify either the <code>ShardId</code> or the <code>Timestamp</code> optional properties. </p> <p>If you specify the <code>AFTER_SHARD_ID</code> type, you must also provide the value for the optional <code>ShardId</code> property. The <code>ShardId</code> property is identical in fuctionality to the <code>ExclusiveStartShardId</code> parameter of the <code>ListShards</code> API. When <code>ShardId</code> property is specified, the response includes the shards starting with the shard whose ID immediately follows the <code>ShardId</code> that you provided. </p> <p>If you specify the <code>AT_TIMESTAMP</code> or <code>FROM_TIMESTAMP_ID</code> type, you must also provide the value for the optional <code>Timestamp</code> property. If you specify the AT_TIMESTAMP type, then all shards that were open at the provided timestamp are returned. If you specify the FROM_TIMESTAMP type, then all shards starting from the provided timestamp to TIP are returned. </p>',
        ),
      ),
    ]),
    StreamARN: v.intersect([
      StreamARNSchema,
      v.pipe(v.any(), v.description('The ARN of the stream.')),
    ]),
  }),
)

export type ListShardsInput = v.InferOutput<typeof ListShardsInputSchema>

export const ExpiredNextTokenExceptionSchema = v.any()

export type ExpiredNextTokenException = v.InferOutput<typeof ExpiredNextTokenExceptionSchema>

export const ConsumerSchema = v.pipe(
  v.object({
    ConsumerName: v.intersect([
      ConsumerNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the consumer is something you choose when you register the consumer.',
        ),
      ),
    ]),
    ConsumerARN: v.intersect([
      ConsumerARNSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>When you register a consumer, Kinesis Data Streams generates an ARN for it. You need this ARN to be able to call <a>SubscribeToShard</a>.</p> <p>If you delete a consumer and then create a new one with the same name, it won't have the same ARN. That's because consumer ARNs contain the creation timestamp. This is important to keep in mind if you have IAM policies that reference consumer ARNs.</p>",
        ),
      ),
    ]),
    ConsumerStatus: v.intersect([
      ConsumerStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "A consumer can't read data while in the <code>CREATING</code> or <code>DELETING</code> states.",
        ),
      ),
    ]),
    ConsumerCreationTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('<p/>')),
    ]),
  }),
  v.description(
    'An object that represents the details of the consumer you registered. This type of object is returned by <a>RegisterStreamConsumer</a>.',
  ),
)

export type Consumer = v.InferOutput<typeof ConsumerSchema>

export const ConsumerListSchema = v.array(ConsumerSchema)

export type ConsumerList = v.InferOutput<typeof ConsumerListSchema>

export const ListStreamConsumersOutputSchema = v.partial(
  v.object({
    Consumers: v.intersect([
      ConsumerListSchema,
      v.pipe(
        v.any(),
        v.description('An array of JSON objects. Each object represents one registered consumer.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When the number of consumers that are registered with the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of registered consumers, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListStreamConsumers</code> to list the next set of registered consumers. For more information about the use of this pagination token when calling the <code>ListStreamConsumers</code> operation, see <a>ListStreamConsumersInput$NextToken</a>.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListStreamConsumers</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListStreamConsumers</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>',
        ),
      ),
    ]),
  }),
)

export type ListStreamConsumersOutput = v.InferOutput<typeof ListStreamConsumersOutputSchema>

export const ListStreamConsumersInputLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10000),
)

export type ListStreamConsumersInputLimit = v.InferOutput<
  typeof ListStreamConsumersInputLimitSchema
>

export const ListStreamConsumersInputSchema = v.object({
  StreamARN: v.intersect([
    StreamARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the Kinesis data stream for which you want to list the registered consumers. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>When the number of consumers that are registered with the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of consumers that are registered with the data stream, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListStreamConsumers</code> to list the next set of registered consumers.</p> <p>Don't specify <code>StreamName</code> or <code>StreamCreationTimestamp</code> if you specify <code>NextToken</code> because the latter unambiguously identifies the stream.</p> <p>You can optionally specify a value for the <code>MaxResults</code> parameter when you specify <code>NextToken</code>. If you specify a <code>MaxResults</code> value that is less than the number of consumers that the operation returns if you don't specify <code>MaxResults</code>, the response will contain a new <code>NextToken</code> value. You can use the new <code>NextToken</code> value in a subsequent call to the <code>ListStreamConsumers</code> operation to list the next set of consumers.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListStreamConsumers</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListStreamConsumers</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>",
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      ListStreamConsumersInputLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of consumers that you want a single call of <code>ListStreamConsumers</code> to return. The default value is 100. If you specify a value greater than 100, at most 100 results are returned. ',
        ),
      ),
    ]),
  ),
  StreamCreationTimestamp: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specify this input parameter to distinguish data streams that have the same name. For example, if you create a data stream and then delete it, and you later create another data stream with the same name, you can use this input parameter to specify which of the two streams you want to list the consumers for. </p> <p>You can't specify this parameter if you specify the NextToken parameter. </p>",
        ),
      ),
    ]),
  ),
})

export type ListStreamConsumersInput = v.InferOutput<typeof ListStreamConsumersInputSchema>

export const StreamNameListSchema = v.array(StreamNameSchema)

export type StreamNameList = v.InferOutput<typeof StreamNameListSchema>

export const StreamSummarySchema = v.pipe(
  v.object({
    StreamName: v.intersect([
      StreamNameSchema,
      v.pipe(v.any(), v.description('The name of a stream.')),
    ]),
    StreamARN: v.intersect([
      StreamARNSchema,
      v.pipe(v.any(), v.description('The ARN of the stream.')),
    ]),
    StreamStatus: v.intersect([
      StreamStatusSchema,
      v.pipe(v.any(), v.description('The status of the stream.')),
    ]),
    StreamModeDetails: v.optional(StreamModeDetailsSchema),
    StreamCreationTimestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp at which the stream was created.')),
      ]),
    ),
  }),
  v.description('The summary of a stream.'),
)

export type StreamSummary = v.InferOutput<typeof StreamSummarySchema>

export const StreamSummaryListSchema = v.array(StreamSummarySchema)

export type StreamSummaryList = v.InferOutput<typeof StreamSummaryListSchema>

export const ListStreamsOutputSchema = v.pipe(
  v.object({
    StreamNames: v.intersect([
      StreamNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The names of the streams that are associated with the Amazon Web Services account making the <code>ListStreams</code> request.',
        ),
      ),
    ]),
    HasMoreStreams: v.intersect([
      BooleanObjectSchema,
      v.pipe(
        v.any(),
        v.description('If set to <code>true</code>, there are more streams available to list.'),
      ),
    ]),
    NextToken: v.optional(v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('<p/>'))])),
    StreamSummaries: v.optional(
      v.intersect([StreamSummaryListSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
  }),
  v.description('Represents the output for <code>ListStreams</code>.'),
)

export type ListStreamsOutput = v.InferOutput<typeof ListStreamsOutputSchema>

export const ListStreamsInputLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10000),
)

export type ListStreamsInputLimit = v.InferOutput<typeof ListStreamsInputLimitSchema>

export const ListStreamsInputSchema = v.pipe(
  v.partial(
    v.object({
      Limit: v.intersect([
        ListStreamsInputLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of streams to list. The default value is 100. If you specify a value greater than 100, at most 100 results are returned.',
          ),
        ),
      ]),
      ExclusiveStartStreamName: v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the stream to start the list with.')),
      ]),
      NextToken: v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('<p/>'))]),
    }),
  ),
  v.description('Represents the input for <code>ListStreams</code>.'),
)

export type ListStreamsInput = v.InferOutput<typeof ListStreamsInputSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the tag. Maximum length: 128 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
        ),
      ),
    ]),
    Value: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional string, typically used to describe or define the tag. Maximum length: 256 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
          ),
        ),
      ]),
    ),
  }),
  v.description('Metadata assigned to the stream, consisting of a key-value pair.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForStreamOutputSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tags associated with <code>StreamName</code>, starting with the first tag after <code>ExclusiveStartTagKey</code> and up to the specified <code>Limit</code>. ',
        ),
      ),
    ]),
    HasMoreTags: v.intersect([
      BooleanObjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'If set to <code>true</code>, more tags are available. To request additional tags, set <code>ExclusiveStartTagKey</code> to the key of the last tag returned.',
        ),
      ),
    ]),
  }),
  v.description('Represents the output for <code>ListTagsForStream</code>.'),
)

export type ListTagsForStreamOutput = v.InferOutput<typeof ListTagsForStreamOutputSchema>

export const ListTagsForStreamInputLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type ListTagsForStreamInputLimit = v.InferOutput<typeof ListTagsForStreamInputLimitSchema>

export const ListTagsForStreamInputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the stream.')),
      ]),
      ExclusiveStartTagKey: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The key to use as the starting point for the list of tags. If this parameter is set, <code>ListTagsForStream</code> gets all tags that occur after <code>ExclusiveStartTagKey</code>. ',
          ),
        ),
      ]),
      Limit: v.intersect([
        ListTagsForStreamInputLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of tags to return. If this number is less than the total number of tags associated with the stream, <code>HasMoreTags</code> is set to <code>true</code>. To list additional tags, set <code>ExclusiveStartTagKey</code> to the last key in the response.',
          ),
        ),
      ]),
      StreamARN: v.intersect([
        StreamARNSchema,
        v.pipe(v.any(), v.description('The ARN of the stream.')),
      ]),
    }),
  ),
  v.description('Represents the input for <code>ListTagsForStream</code>.'),
)

export type ListTagsForStreamInput = v.InferOutput<typeof ListTagsForStreamInputSchema>

export const MergeShardsInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the stream for the merge.')),
      ]),
    ),
    ShardToMerge: v.intersect([
      ShardIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The shard ID of the shard to combine with the adjacent shard for the merge.',
        ),
      ),
    ]),
    AdjacentShardToMerge: v.intersect([
      ShardIdSchema,
      v.pipe(v.any(), v.description('The shard ID of the adjacent shard for the merge.')),
    ]),
    StreamARN: v.optional(
      v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
    ),
  }),
  v.description('Represents the input for <code>MergeShards</code>.'),
)

export type MergeShardsInput = v.InferOutput<typeof MergeShardsInputSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const PutRecordOutputSchema = v.pipe(
  v.object({
    ShardId: v.intersect([
      ShardIdSchema,
      v.pipe(v.any(), v.description('The shard ID of the shard where the data record was placed.')),
    ]),
    SequenceNumber: v.intersect([
      SequenceNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sequence number identifier that was assigned to the put data record. The sequence number for the record is unique across all records in the stream. A sequence number is the identifier associated with every record put into the stream.',
        ),
      ),
    ]),
    EncryptionType: v.optional(
      v.intersect([
        EncryptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The encryption type to use on the record. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records in the stream.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records in the stream using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the output for <code>PutRecord</code>.'),
)

export type PutRecordOutput = v.InferOutput<typeof PutRecordOutputSchema>

export const PutRecordInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the stream to put the data record into.')),
      ]),
    ),
    Data: v.intersect([
      DataSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data blob to put into the record, which is base64-encoded when the blob is serialized. When the data blob (the payload before base64-encoding) is added to the partition key size, the total size must not exceed the maximum record size (1 MiB).',
        ),
      ),
    ]),
    PartitionKey: v.intersect([
      PartitionKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'Determines which shard in the stream the data record is assigned to. Partition keys are Unicode strings with a maximum length limit of 256 characters for each key. Amazon Kinesis Data Streams uses the partition key as input to a hash function that maps the partition key and associated data to a specific shard. Specifically, an MD5 hash function is used to map partition keys to 128-bit integer values and to map associated data records to shards. As a result of this hashing mechanism, all data records with the same partition key map to the same shard within the stream.',
        ),
      ),
    ]),
    ExplicitHashKey: v.optional(
      v.intersect([
        HashKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The hash value used to explicitly determine the shard the data record is assigned to by overriding the partition key hash.',
          ),
        ),
      ]),
    ),
    SequenceNumberForOrdering: v.optional(
      v.intersect([
        SequenceNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'Guarantees strictly increasing sequence numbers, for puts from the same client and to the same partition key. Usage: set the <code>SequenceNumberForOrdering</code> of record <i>n</i> to the sequence number of record <i>n-1</i> (as returned in the result when putting record <i>n-1</i>). If this parameter is not set, records are coarsely ordered based on arrival time.',
          ),
        ),
      ]),
    ),
    StreamARN: v.optional(
      v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
    ),
  }),
  v.description('Represents the input for <code>PutRecord</code>.'),
)

export type PutRecordInput = v.InferOutput<typeof PutRecordInputSchema>

export const ErrorCodeSchema = v.string()

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const PutRecordsResultEntrySchema = v.pipe(
  v.partial(
    v.object({
      SequenceNumber: v.intersect([
        SequenceNumberSchema,
        v.pipe(v.any(), v.description('The sequence number for an individual record result.')),
      ]),
      ShardId: v.intersect([
        ShardIdSchema,
        v.pipe(v.any(), v.description('The shard ID for an individual record result.')),
      ]),
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error code for an individual record result. <code>ErrorCodes</code> can be either <code>ProvisionedThroughputExceededException</code> or <code>InternalFailure</code>.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error message for an individual record result. An <code>ErrorCode</code> value of <code>ProvisionedThroughputExceededException</code> has an error message that includes the account ID, stream name, and shard ID. An <code>ErrorCode</code> value of <code>InternalFailure</code> has the error message <code>"Internal Service Failure"</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the result of an individual record from a <code>PutRecords</code> request. A record that is successfully added to a stream includes <code>SequenceNumber</code> and <code>ShardId</code> in the result. A record that fails to be added to the stream includes <code>ErrorCode</code> and <code>ErrorMessage</code> in the result.',
  ),
)

export type PutRecordsResultEntry = v.InferOutput<typeof PutRecordsResultEntrySchema>

export const PutRecordsResultEntryListSchema = v.pipe(
  v.array(PutRecordsResultEntrySchema),
  v.minLength(1),
  v.maxLength(500),
)

export type PutRecordsResultEntryList = v.InferOutput<typeof PutRecordsResultEntryListSchema>

export const PutRecordsOutputSchema = v.pipe(
  v.object({
    FailedRecordCount: v.optional(
      v.intersect([
        PositiveIntegerObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of unsuccessfully processed records in a <code>PutRecords</code> request.',
          ),
        ),
      ]),
    ),
    Records: v.intersect([
      PutRecordsResultEntryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of successfully and unsuccessfully processed record results. A record that is successfully added to a stream includes <code>SequenceNumber</code> and <code>ShardId</code> in the result. A record that fails to be added to a stream includes <code>ErrorCode</code> and <code>ErrorMessage</code> in the result.',
        ),
      ),
    ]),
    EncryptionType: v.optional(
      v.intersect([
        EncryptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The encryption type used on the records. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description(' <code>PutRecords</code> results.'),
)

export type PutRecordsOutput = v.InferOutput<typeof PutRecordsOutputSchema>

export const PutRecordsRequestEntrySchema = v.pipe(
  v.object({
    Data: v.intersect([
      DataSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data blob to put into the record, which is base64-encoded when the blob is serialized. When the data blob (the payload before base64-encoding) is added to the partition key size, the total size must not exceed the maximum record size (1 MiB).',
        ),
      ),
    ]),
    ExplicitHashKey: v.optional(
      v.intersect([
        HashKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The hash value used to determine explicitly the shard that the data record is assigned to by overriding the partition key hash.',
          ),
        ),
      ]),
    ),
    PartitionKey: v.intersect([
      PartitionKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'Determines which shard in the stream the data record is assigned to. Partition keys are Unicode strings with a maximum length limit of 256 characters for each key. Amazon Kinesis Data Streams uses the partition key as input to a hash function that maps the partition key and associated data to a specific shard. Specifically, an MD5 hash function is used to map partition keys to 128-bit integer values and to map associated data records to shards. As a result of this hashing mechanism, all data records with the same partition key map to the same shard within the stream.',
        ),
      ),
    ]),
  }),
  v.description('Represents the output for <code>PutRecords</code>.'),
)

export type PutRecordsRequestEntry = v.InferOutput<typeof PutRecordsRequestEntrySchema>

export const PutRecordsRequestEntryListSchema = v.pipe(
  v.array(PutRecordsRequestEntrySchema),
  v.minLength(1),
  v.maxLength(500),
)

export type PutRecordsRequestEntryList = v.InferOutput<typeof PutRecordsRequestEntryListSchema>

export const PutRecordsInputSchema = v.pipe(
  v.object({
    Records: v.intersect([
      PutRecordsRequestEntryListSchema,
      v.pipe(v.any(), v.description('The records associated with the request.')),
    ]),
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The stream name associated with the request.')),
      ]),
    ),
    StreamARN: v.optional(
      v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
    ),
  }),
  v.description('A <code>PutRecords</code> request.'),
)

export type PutRecordsInput = v.InferOutput<typeof PutRecordsInputSchema>

export const RegisterStreamConsumerOutputSchema = v.object({
  Consumer: v.intersect([
    ConsumerSchema,
    v.pipe(
      v.any(),
      v.description(
        'An object that represents the details of the consumer you registered. When you register a consumer, it gets an ARN that is generated by Kinesis Data Streams.',
      ),
    ),
  ]),
})

export type RegisterStreamConsumerOutput = v.InferOutput<typeof RegisterStreamConsumerOutputSchema>

export const RegisterStreamConsumerInputSchema = v.object({
  StreamARN: v.intersect([
    StreamARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the Kinesis data stream that you want to register the consumer with. For more info, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      ),
    ),
  ]),
  ConsumerName: v.intersect([
    ConsumerNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "For a given Kinesis data stream, each consumer must have a unique name. However, consumer names don't have to be unique across data streams.",
      ),
    ),
  ]),
})

export type RegisterStreamConsumerInput = v.InferOutput<typeof RegisterStreamConsumerInputSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const RemoveTagsFromStreamInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([StreamNameSchema, v.pipe(v.any(), v.description('The name of the stream.'))]),
    ),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description('A list of tag keys. Each corresponding tag is removed from the stream.'),
      ),
    ]),
    StreamARN: v.optional(
      v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
    ),
  }),
  v.description('Represents the input for <code>RemoveTagsFromStream</code>.'),
)

export type RemoveTagsFromStreamInput = v.InferOutput<typeof RemoveTagsFromStreamInputSchema>

export const SplitShardInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the stream for the shard split.')),
      ]),
    ),
    ShardToSplit: v.intersect([
      ShardIdSchema,
      v.pipe(v.any(), v.description('The shard ID of the shard to split.')),
    ]),
    NewStartingHashKey: v.intersect([
      HashKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'A hash key value for the starting hash key of one of the child shards created by the split. The hash key range for a given shard constitutes a set of ordered contiguous positive integers. The value for <code>NewStartingHashKey</code> must be in the range of hash keys being mapped into the shard. The <code>NewStartingHashKey</code> hash key value and all higher hash key values in hash key range are distributed to one of the child shards. All the lower hash key values in the range are distributed to the other child shard.',
        ),
      ),
    ]),
    StreamARN: v.optional(
      v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
    ),
  }),
  v.description('Represents the input for <code>SplitShard</code>.'),
)

export type SplitShardInput = v.InferOutput<typeof SplitShardInputSchema>

export const StartStreamEncryptionInputSchema = v.object({
  StreamName: v.optional(
    v.intersect([
      StreamNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the stream for which to start encrypting records.'),
      ),
    ]),
  ),
  EncryptionType: v.intersect([
    EncryptionTypeSchema,
    v.pipe(
      v.any(),
      v.description('The encryption type to use. The only valid value is <code>KMS</code>.'),
    ),
  ]),
  KeyId: v.intersect([
    KeyIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified Amazon Resource Name (ARN) to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code>arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
      ),
    ),
  ]),
  StreamARN: v.optional(
    v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
  ),
})

export type StartStreamEncryptionInput = v.InferOutput<typeof StartStreamEncryptionInputSchema>

export const StopStreamEncryptionInputSchema = v.object({
  StreamName: v.optional(
    v.intersect([
      StreamNameSchema,
      v.pipe(v.any(), v.description('The name of the stream on which to stop encrypting records.')),
    ]),
  ),
  EncryptionType: v.intersect([
    EncryptionTypeSchema,
    v.pipe(
      v.any(),
      v.description('The encryption type. The only valid value is <code>KMS</code>.'),
    ),
  ]),
  KeyId: v.intersect([
    KeyIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified Amazon Resource Name (ARN) to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code>arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
      ),
    ),
  ]),
  StreamARN: v.optional(
    v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
  ),
})

export type StopStreamEncryptionInput = v.InferOutput<typeof StopStreamEncryptionInputSchema>

export const UpdateShardCountOutputSchema = v.partial(
  v.object({
    StreamName: v.intersect([
      StreamNameSchema,
      v.pipe(v.any(), v.description('The name of the stream.')),
    ]),
    CurrentShardCount: v.intersect([
      PositiveIntegerObjectSchema,
      v.pipe(v.any(), v.description('The current number of shards.')),
    ]),
    TargetShardCount: v.intersect([
      PositiveIntegerObjectSchema,
      v.pipe(v.any(), v.description('The updated number of shards.')),
    ]),
    StreamARN: v.intersect([
      StreamARNSchema,
      v.pipe(v.any(), v.description('The ARN of the stream.')),
    ]),
  }),
)

export type UpdateShardCountOutput = v.InferOutput<typeof UpdateShardCountOutputSchema>

export const ScalingTypeSchema = v.literal('UNIFORM_SCALING')

export type ScalingType = v.InferOutput<typeof ScalingTypeSchema>

export const UpdateShardCountInputSchema = v.object({
  StreamName: v.optional(
    v.intersect([StreamNameSchema, v.pipe(v.any(), v.description('The name of the stream.'))]),
  ),
  TargetShardCount: v.intersect([
    PositiveIntegerObjectSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The new number of shards. This value has the following default limits. By default, you cannot do the following: </p> <ul> <li> <p>Set this value to more than double your current shard count for a stream.</p> </li> <li> <p>Set this value below half your current shard count for a stream.</p> </li> <li> <p>Set this value to more than 10000 shards in a stream (the default limit for shard count per stream is 10000 per account per region), unless you request a limit increase.</p> </li> <li> <p>Scale a stream with more than 10000 shards down unless you set this value to less than 10000 shards.</p> </li> </ul>',
      ),
    ),
  ]),
  ScalingType: v.intersect([
    ScalingTypeSchema,
    v.pipe(
      v.any(),
      v.description('The scaling type. Uniform scaling creates shards of equal size.'),
    ),
  ]),
  StreamARN: v.optional(
    v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
  ),
})

export type UpdateShardCountInput = v.InferOutput<typeof UpdateShardCountInputSchema>

export const UpdateStreamModeInputSchema = v.object({
  StreamARN: v.intersect([
    StreamARNSchema,
    v.pipe(
      v.any(),
      v.description(
        ' Specifies the ARN of the data stream whose capacity mode you want to update. ',
      ),
    ),
  ]),
  StreamModeDetails: v.intersect([
    StreamModeDetailsSchema,
    v.pipe(
      v.any(),
      v.description(
        ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
      ),
    ),
  ]),
})

export type UpdateStreamModeInput = v.InferOutput<typeof UpdateStreamModeInputSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetKinesis20131202AddTagsToStreamHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.AddTagsToStream'),
  }),
  json: AddTagsToStreamInputSchema,
})

export const postXAmzTargetKinesis20131202CreateStreamHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.CreateStream'),
  }),
  json: CreateStreamInputSchema,
})

export const postXAmzTargetKinesis20131202DecreaseStreamRetentionPeriodHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.DecreaseStreamRetentionPeriod'),
  }),
  json: DecreaseStreamRetentionPeriodInputSchema,
})

export const postXAmzTargetKinesis20131202DeleteStreamHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.DeleteStream'),
  }),
  json: DeleteStreamInputSchema,
})

export const postXAmzTargetKinesis20131202DeregisterStreamConsumerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.DeregisterStreamConsumer'),
  }),
  json: DeregisterStreamConsumerInputSchema,
})

export const postXAmzTargetKinesis20131202DescribeLimitsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.DescribeLimits'),
  }),
  json: DescribeLimitsInputSchema,
  response: DescribeLimitsOutputSchema,
})

export const postXAmzTargetKinesis20131202DescribeStreamHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), ExclusiveStartShardId: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.DescribeStream'),
  }),
  json: DescribeStreamInputSchema,
  response: DescribeStreamOutputSchema,
})

export const postXAmzTargetKinesis20131202DescribeStreamConsumerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.DescribeStreamConsumer'),
  }),
  json: DescribeStreamConsumerInputSchema,
  response: DescribeStreamConsumerOutputSchema,
})

export const postXAmzTargetKinesis20131202DescribeStreamSummaryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.DescribeStreamSummary'),
  }),
  json: DescribeStreamSummaryInputSchema,
  response: DescribeStreamSummaryOutputSchema,
})

export const postXAmzTargetKinesis20131202DisableEnhancedMonitoringHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.DisableEnhancedMonitoring'),
  }),
  json: DisableEnhancedMonitoringInputSchema,
  response: EnhancedMonitoringOutputSchema,
})

export const postXAmzTargetKinesis20131202EnableEnhancedMonitoringHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.EnableEnhancedMonitoring'),
  }),
  json: EnableEnhancedMonitoringInputSchema,
  response: EnhancedMonitoringOutputSchema,
})

export const postXAmzTargetKinesis20131202GetRecordsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.GetRecords'),
  }),
  json: GetRecordsInputSchema,
  response: GetRecordsOutputSchema,
})

export const postXAmzTargetKinesis20131202GetShardIteratorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.GetShardIterator'),
  }),
  json: GetShardIteratorInputSchema,
  response: GetShardIteratorOutputSchema,
})

export const postXAmzTargetKinesis20131202IncreaseStreamRetentionPeriodHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.IncreaseStreamRetentionPeriod'),
  }),
  json: IncreaseStreamRetentionPeriodInputSchema,
})

export const postXAmzTargetKinesis20131202ListShardsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.ListShards'),
  }),
  json: ListShardsInputSchema,
  response: ListShardsOutputSchema,
})

export const postXAmzTargetKinesis20131202ListStreamConsumersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.ListStreamConsumers'),
  }),
  json: ListStreamConsumersInputSchema,
  response: ListStreamConsumersOutputSchema,
})

export const postXAmzTargetKinesis20131202ListStreamsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.ListStreams'),
  }),
  json: ListStreamsInputSchema,
  response: ListStreamsOutputSchema,
})

export const postXAmzTargetKinesis20131202ListTagsForStreamHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.ListTagsForStream'),
  }),
  json: ListTagsForStreamInputSchema,
  response: ListTagsForStreamOutputSchema,
})

export const postXAmzTargetKinesis20131202MergeShardsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.MergeShards'),
  }),
  json: MergeShardsInputSchema,
})

export const postXAmzTargetKinesis20131202PutRecordHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.PutRecord'),
  }),
  json: PutRecordInputSchema,
  response: PutRecordOutputSchema,
})

export const postXAmzTargetKinesis20131202PutRecordsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.PutRecords'),
  }),
  json: PutRecordsInputSchema,
  response: PutRecordsOutputSchema,
})

export const postXAmzTargetKinesis20131202RegisterStreamConsumerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.RegisterStreamConsumer'),
  }),
  json: RegisterStreamConsumerInputSchema,
  response: RegisterStreamConsumerOutputSchema,
})

export const postXAmzTargetKinesis20131202RemoveTagsFromStreamHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.RemoveTagsFromStream'),
  }),
  json: RemoveTagsFromStreamInputSchema,
})

export const postXAmzTargetKinesis20131202SplitShardHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.SplitShard'),
  }),
  json: SplitShardInputSchema,
})

export const postXAmzTargetKinesis20131202StartStreamEncryptionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.StartStreamEncryption'),
  }),
  json: StartStreamEncryptionInputSchema,
})

export const postXAmzTargetKinesis20131202StopStreamEncryptionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.StopStreamEncryption'),
  }),
  json: StopStreamEncryptionInputSchema,
})

export const postXAmzTargetKinesis20131202UpdateShardCountHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.UpdateShardCount'),
  }),
  json: UpdateShardCountInputSchema,
  response: UpdateShardCountOutputSchema,
})

export const postXAmzTargetKinesis20131202UpdateStreamModeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Kinesis_20131202.UpdateStreamMode'),
  }),
  json: UpdateStreamModeInputSchema,
})

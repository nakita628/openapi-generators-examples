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

export const StreamNameSchema = Type.String({
  ref: 'StreamName',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 128,
})

export type StreamName = Static<typeof StreamNameSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 200,
})

export type TagMap = Static<typeof TagMapSchema>

export const StreamARNSchema = Type.String({
  ref: 'StreamARN',
  pattern: 'arn:aws.*:kinesis:.*:\\d{12}:stream/\\S+',
  minLength: 1,
  maxLength: 2048,
})

export type StreamARN = Static<typeof StreamARNSchema>

export const AddTagsToStreamInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([StreamNameSchema, Type.Any({ description: 'The name of the stream.' })]),
    ),
    Tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'A set of up to 10 key-value pairs to use to create the tags.' }),
    ]),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  {
    ref: 'AddTagsToStreamInput',
    description: 'Represents the input for <code>AddTagsToStream</code>.',
  },
)

export type AddTagsToStreamInput = Static<typeof AddTagsToStreamInputSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const InvalidArgumentExceptionSchema = Type.Any({ ref: 'InvalidArgumentException' })

export type InvalidArgumentException = Static<typeof InvalidArgumentExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const PositiveIntegerObjectSchema = Type.Integer({
  ref: 'PositiveIntegerObject',
  minimum: 1,
})

export type PositiveIntegerObject = Static<typeof PositiveIntegerObjectSchema>

export const StreamModeSchema = Type.Union(
  [Type.Literal('PROVISIONED'), Type.Literal('ON_DEMAND')],
  { ref: 'StreamMode' },
)

export type StreamMode = Static<typeof StreamModeSchema>

export const StreamModeDetailsSchema = Type.Object(
  {
    StreamMode: Type.Intersect([
      StreamModeSchema,
      Type.Any({
        description:
          ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
      }),
    ]),
  },
  {
    ref: 'StreamModeDetails',
    description:
      ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
  },
)

export type StreamModeDetails = Static<typeof StreamModeDetailsSchema>

export const CreateStreamInputSchema = Type.Object(
  {
    StreamName: Type.Intersect([
      StreamNameSchema,
      Type.Any({
        description:
          'A name to identify the stream. The stream name is scoped to the Amazon Web Services account used by the application that creates the stream. It is also scoped by Amazon Web Services Region. That is, two streams in two different Amazon Web Services accounts can have the same name. Two streams in the same Amazon Web Services account but in two different Regions can also have the same name.',
      }),
    ]),
    ShardCount: Type.Optional(
      Type.Intersect([
        PositiveIntegerObjectSchema,
        Type.Any({
          description:
            'The number of shards that the stream will use. The throughput of the stream is a function of the number of shards; more shards are required for greater provisioned throughput.',
        }),
      ]),
    ),
    StreamModeDetails: Type.Optional(
      Type.Intersect([
        StreamModeDetailsSchema,
        Type.Any({
          description:
            ' Indicates the capacity mode of the data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams.',
        }),
      ]),
    ),
  },
  { ref: 'CreateStreamInput', description: 'Represents the input for <code>CreateStream</code>.' },
)

export type CreateStreamInput = Static<typeof CreateStreamInputSchema>

export const RetentionPeriodHoursSchema = Type.Integer({ ref: 'RetentionPeriodHours' })

export type RetentionPeriodHours = Static<typeof RetentionPeriodHoursSchema>

export const DecreaseStreamRetentionPeriodInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the stream to modify.' }),
      ]),
    ),
    RetentionPeriodHours: Type.Intersect([
      RetentionPeriodHoursSchema,
      Type.Any({
        description:
          'The new retention period of the stream, in hours. Must be less than the current retention period.',
      }),
    ]),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  {
    ref: 'DecreaseStreamRetentionPeriodInput',
    description: 'Represents the input for <a>DecreaseStreamRetentionPeriod</a>.',
  },
)

export type DecreaseStreamRetentionPeriodInput = Static<
  typeof DecreaseStreamRetentionPeriodInputSchema
>

export const BooleanObjectSchema = Type.Boolean({ ref: 'BooleanObject' })

export type BooleanObject = Static<typeof BooleanObjectSchema>

export const DeleteStreamInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the stream to delete.' }),
      ]),
    ),
    EnforceConsumerDeletion: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'If this parameter is unset (<code>null</code>) or if you set it to <code>false</code>, and the stream has registered consumers, the call to <code>DeleteStream</code> fails with a <code>ResourceInUseException</code>. ',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  { ref: 'DeleteStreamInput', description: 'Represents the input for <a>DeleteStream</a>.' },
)

export type DeleteStreamInput = Static<typeof DeleteStreamInputSchema>

export const ConsumerNameSchema = Type.String({
  ref: 'ConsumerName',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 128,
})

export type ConsumerName = Static<typeof ConsumerNameSchema>

export const ConsumerARNSchema = Type.String({
  ref: 'ConsumerARN',
  pattern:
    '^(arn):aws.*:kinesis:.*:\\d{12}:.*stream\\/[a-zA-Z0-9_.-]+\\/consumer\\/[a-zA-Z0-9_.-]+:[0-9]+',
  minLength: 1,
  maxLength: 2048,
})

export type ConsumerARN = Static<typeof ConsumerARNSchema>

export const DeregisterStreamConsumerInputSchema = Type.Object(
  {
    StreamARN: Type.Optional(
      Type.Intersect([
        StreamARNSchema,
        Type.Any({
          description:
            'The ARN of the Kinesis data stream that the consumer is registered with. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
      ]),
    ),
    ConsumerName: Type.Optional(
      Type.Intersect([
        ConsumerNameSchema,
        Type.Any({ description: 'The name that you gave to the consumer.' }),
      ]),
    ),
    ConsumerARN: Type.Optional(
      Type.Intersect([
        ConsumerARNSchema,
        Type.Any({
          description:
            "The ARN returned by Kinesis Data Streams when you registered the consumer. If you don't know the ARN of the consumer that you want to deregister, you can use the ListStreamConsumers operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. The description of a consumer contains its ARN.",
        }),
      ]),
    ),
  },
  { ref: 'DeregisterStreamConsumerInput' },
)

export type DeregisterStreamConsumerInput = Static<typeof DeregisterStreamConsumerInputSchema>

export const ShardCountObjectSchema = Type.Integer({
  ref: 'ShardCountObject',
  minimum: 0,
  maximum: 1000000,
})

export type ShardCountObject = Static<typeof ShardCountObjectSchema>

export const OnDemandStreamCountObjectSchema = Type.Integer({
  ref: 'OnDemandStreamCountObject',
  minimum: 0,
  maximum: 1000000,
})

export type OnDemandStreamCountObject = Static<typeof OnDemandStreamCountObjectSchema>

export const OnDemandStreamCountLimitObjectSchema = Type.Integer({
  ref: 'OnDemandStreamCountLimitObject',
  minimum: 0,
  maximum: 1000000,
})

export type OnDemandStreamCountLimitObject = Static<typeof OnDemandStreamCountLimitObjectSchema>

export const DescribeLimitsOutputSchema = Type.Object(
  {
    ShardLimit: Type.Intersect([
      ShardCountObjectSchema,
      Type.Any({ description: 'The maximum number of shards.' }),
    ]),
    OpenShardCount: Type.Intersect([
      ShardCountObjectSchema,
      Type.Any({ description: 'The number of open shards.' }),
    ]),
    OnDemandStreamCount: Type.Intersect([
      OnDemandStreamCountObjectSchema,
      Type.Any({
        description: ' Indicates the number of data streams with the on-demand capacity mode.',
      }),
    ]),
    OnDemandStreamCountLimit: Type.Intersect([
      OnDemandStreamCountLimitObjectSchema,
      Type.Any({
        description: ' The maximum number of data streams with the on-demand capacity mode. ',
      }),
    ]),
  },
  { ref: 'DescribeLimitsOutput' },
)

export type DescribeLimitsOutput = Static<typeof DescribeLimitsOutputSchema>

export const DescribeLimitsInputSchema = Type.Object({}, { ref: 'DescribeLimitsInput' })

export type DescribeLimitsInput = Static<typeof DescribeLimitsInputSchema>

export const StreamStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'StreamStatus' },
)

export type StreamStatus = Static<typeof StreamStatusSchema>

export const ShardIdSchema = Type.String({
  ref: 'ShardId',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 128,
})

export type ShardId = Static<typeof ShardIdSchema>

export const HashKeySchema = Type.String({ ref: 'HashKey', pattern: '0|([1-9]\\d{0,38})' })

export type HashKey = Static<typeof HashKeySchema>

export const HashKeyRangeSchema = Type.Object(
  {
    StartingHashKey: Type.Intersect([
      HashKeySchema,
      Type.Any({ description: 'The starting hash key of the hash key range.' }),
    ]),
    EndingHashKey: Type.Intersect([
      HashKeySchema,
      Type.Any({ description: 'The ending hash key of the hash key range.' }),
    ]),
  },
  {
    ref: 'HashKeyRange',
    description:
      'The range of possible hash key values for the shard, which is a set of ordered contiguous positive integers.',
  },
)

export type HashKeyRange = Static<typeof HashKeyRangeSchema>

export const SequenceNumberSchema = Type.String({
  ref: 'SequenceNumber',
  pattern: '0|([1-9]\\d{0,128})',
})

export type SequenceNumber = Static<typeof SequenceNumberSchema>

export const SequenceNumberRangeSchema = Type.Object(
  {
    StartingSequenceNumber: Type.Intersect([
      SequenceNumberSchema,
      Type.Any({ description: 'The starting sequence number for the range.' }),
    ]),
    EndingSequenceNumber: Type.Optional(
      Type.Intersect([
        SequenceNumberSchema,
        Type.Any({
          description:
            'The ending sequence number for the range. Shards that are in the OPEN state have an ending sequence number of <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SequenceNumberRange',
    description: 'The range of possible sequence numbers for the shard.',
  },
)

export type SequenceNumberRange = Static<typeof SequenceNumberRangeSchema>

export const ShardSchema = Type.Object(
  {
    ShardId: Type.Intersect([
      ShardIdSchema,
      Type.Any({ description: 'The unique identifier of the shard within the stream.' }),
    ]),
    ParentShardId: Type.Optional(
      Type.Intersect([
        ShardIdSchema,
        Type.Any({ description: "The shard ID of the shard's parent." }),
      ]),
    ),
    AdjacentParentShardId: Type.Optional(
      Type.Intersect([
        ShardIdSchema,
        Type.Any({ description: "The shard ID of the shard adjacent to the shard's parent." }),
      ]),
    ),
    HashKeyRange: Type.Intersect([
      HashKeyRangeSchema,
      Type.Any({
        description:
          'The range of possible hash key values for the shard, which is a set of ordered contiguous positive integers.',
      }),
    ]),
    SequenceNumberRange: Type.Intersect([
      SequenceNumberRangeSchema,
      Type.Any({ description: 'The range of possible sequence numbers for the shard.' }),
    ]),
  },
  {
    ref: 'Shard',
    description: 'A uniquely identified group of data records in a Kinesis data stream.',
  },
)

export type Shard = Static<typeof ShardSchema>

export const ShardListSchema = Type.Array(ShardSchema, { ref: 'ShardList' })

export type ShardList = Static<typeof ShardListSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const MetricsNameSchema = Type.Union(
  [
    Type.Literal('IncomingBytes'),
    Type.Literal('IncomingRecords'),
    Type.Literal('OutgoingBytes'),
    Type.Literal('OutgoingRecords'),
    Type.Literal('WriteProvisionedThroughputExceeded'),
    Type.Literal('ReadProvisionedThroughputExceeded'),
    Type.Literal('IteratorAgeMilliseconds'),
    Type.Literal('ALL'),
  ],
  { ref: 'MetricsName' },
)

export type MetricsName = Static<typeof MetricsNameSchema>

export const MetricsNameListSchema = Type.Array(MetricsNameSchema, {
  ref: 'MetricsNameList',
  minItems: 1,
  maxItems: 7,
})

export type MetricsNameList = Static<typeof MetricsNameListSchema>

export const EnhancedMetricsSchema = Type.Object(
  {
    ShardLevelMetrics: Type.Optional(
      Type.Intersect([
        MetricsNameListSchema,
        Type.Any({
          description:
            '<p>List of shard-level metrics.</p> <p>The following are the valid shard-level metrics. The value "<code>ALL</code>" enhances every metric.</p> <ul> <li> <p> <code>IncomingBytes</code> </p> </li> <li> <p> <code>IncomingRecords</code> </p> </li> <li> <p> <code>OutgoingBytes</code> </p> </li> <li> <p> <code>OutgoingRecords</code> </p> </li> <li> <p> <code>WriteProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>ReadProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>IteratorAgeMilliseconds</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kinesis/latest/dev/monitoring-with-cloudwatch.html">Monitoring the Amazon Kinesis Data Streams Service with Amazon CloudWatch</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'EnhancedMetrics', description: 'Represents enhanced metrics types.' },
)

export type EnhancedMetrics = Static<typeof EnhancedMetricsSchema>

export const EnhancedMonitoringListSchema = Type.Array(EnhancedMetricsSchema, {
  ref: 'EnhancedMonitoringList',
})

export type EnhancedMonitoringList = Static<typeof EnhancedMonitoringListSchema>

export const EncryptionTypeSchema = Type.Union([Type.Literal('NONE'), Type.Literal('KMS')], {
  ref: 'EncryptionType',
})

export type EncryptionType = Static<typeof EncryptionTypeSchema>

export const KeyIdSchema = Type.String({ ref: 'KeyId', minLength: 1, maxLength: 2048 })

export type KeyId = Static<typeof KeyIdSchema>

export const StreamDescriptionSchema = Type.Object(
  {
    StreamName: Type.Intersect([
      StreamNameSchema,
      Type.Any({ description: 'The name of the stream being described.' }),
    ]),
    StreamARN: Type.Intersect([
      StreamARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the stream being described.' }),
    ]),
    StreamStatus: Type.Intersect([
      StreamStatusSchema,
      Type.Any({
        description:
          '<p>The current status of the stream being described. The stream status is one of the following states:</p> <ul> <li> <p> <code>CREATING</code> - The stream is being created. Kinesis Data Streams immediately returns and sets <code>StreamStatus</code> to <code>CREATING</code>.</p> </li> <li> <p> <code>DELETING</code> - The stream is being deleted. The specified stream is in the <code>DELETING</code> state until Kinesis Data Streams completes the deletion.</p> </li> <li> <p> <code>ACTIVE</code> - The stream exists and is ready for read and write operations or deletion. You should perform read and write operations only on an <code>ACTIVE</code> stream.</p> </li> <li> <p> <code>UPDATING</code> - Shards in the stream are being merged or split. Read and write operations continue to work while the stream is in the <code>UPDATING</code> state.</p> </li> </ul>',
      }),
    ]),
    StreamModeDetails: Type.Optional(
      Type.Intersect([
        StreamModeDetailsSchema,
        Type.Any({
          description:
            ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
        }),
      ]),
    ),
    Shards: Type.Intersect([
      ShardListSchema,
      Type.Any({ description: 'The shards that comprise the stream.' }),
    ]),
    HasMoreShards: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({
        description:
          'If set to <code>true</code>, more shards in the stream are available to describe.',
      }),
    ]),
    RetentionPeriodHours: Type.Intersect([
      RetentionPeriodHoursSchema,
      Type.Any({
        description:
          'The current retention period, in hours. Minimum value of 24. Maximum value of 168.',
      }),
    ]),
    StreamCreationTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The approximate time that the stream was created.' }),
    ]),
    EnhancedMonitoring: Type.Intersect([
      EnhancedMonitoringListSchema,
      Type.Any({
        description: 'Represents the current enhanced monitoring settings of the stream.',
      }),
    ]),
    EncryptionType: Type.Optional(
      Type.Intersect([
        EncryptionTypeSchema,
        Type.Any({
          description:
            '<p>The server-side encryption type used on the stream. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records in the stream.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records in the stream using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
        }),
      ]),
    ),
    KeyId: Type.Optional(
      Type.Intersect([
        KeyIdSchema,
        Type.Any({
          description:
            '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified ARN to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code>arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'StreamDescription', description: 'Represents the output for <a>DescribeStream</a>.' },
)

export type StreamDescription = Static<typeof StreamDescriptionSchema>

export const DescribeStreamOutputSchema = Type.Object(
  {
    StreamDescription: Type.Intersect([
      StreamDescriptionSchema,
      Type.Any({
        description:
          'The current status of the stream, the stream Amazon Resource Name (ARN), an array of shard objects that comprise the stream, and whether there are more shards available.',
      }),
    ]),
  },
  {
    ref: 'DescribeStreamOutput',
    description: 'Represents the output for <code>DescribeStream</code>.',
  },
)

export type DescribeStreamOutput = Static<typeof DescribeStreamOutputSchema>

export const DescribeStreamInputLimitSchema = Type.Integer({
  ref: 'DescribeStreamInputLimit',
  minimum: 1,
  maximum: 10000,
})

export type DescribeStreamInputLimit = Static<typeof DescribeStreamInputLimitSchema>

export const DescribeStreamInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the stream to describe.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        DescribeStreamInputLimitSchema,
        Type.Any({
          description:
            'The maximum number of shards to return in a single call. The default value is 100. If you specify a value greater than 100, at most 100 results are returned.',
        }),
      ]),
    ),
    ExclusiveStartShardId: Type.Optional(
      Type.Intersect([
        ShardIdSchema,
        Type.Any({
          description:
            "<p>The shard ID of the shard to start with.</p> <p>Specify this parameter to indicate that you want to describe the stream starting with the shard whose ID immediately follows <code>ExclusiveStartShardId</code>.</p> <p>If you don't specify this parameter, the default behavior for <code>DescribeStream</code> is to describe the stream starting with the first shard in the stream.</p>",
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  {
    ref: 'DescribeStreamInput',
    description: 'Represents the input for <code>DescribeStream</code>.',
  },
)

export type DescribeStreamInput = Static<typeof DescribeStreamInputSchema>

export const ConsumerStatusSchema = Type.Union(
  [Type.Literal('CREATING'), Type.Literal('DELETING'), Type.Literal('ACTIVE')],
  { ref: 'ConsumerStatus' },
)

export type ConsumerStatus = Static<typeof ConsumerStatusSchema>

export const ConsumerDescriptionSchema = Type.Object(
  {
    ConsumerName: Type.Intersect([
      ConsumerNameSchema,
      Type.Any({
        description:
          'The name of the consumer is something you choose when you register the consumer.',
      }),
    ]),
    ConsumerARN: Type.Intersect([
      ConsumerARNSchema,
      Type.Any({
        description:
          "<p>When you register a consumer, Kinesis Data Streams generates an ARN for it. You need this ARN to be able to call <a>SubscribeToShard</a>.</p> <p>If you delete a consumer and then create a new one with the same name, it won't have the same ARN. That's because consumer ARNs contain the creation timestamp. This is important to keep in mind if you have IAM policies that reference consumer ARNs.</p>",
      }),
    ]),
    ConsumerStatus: Type.Intersect([
      ConsumerStatusSchema,
      Type.Any({
        description:
          "A consumer can't read data while in the <code>CREATING</code> or <code>DELETING</code> states.",
      }),
    ]),
    ConsumerCreationTimestamp: Type.Intersect([TimestampSchema, Type.Any({ description: '<p/>' })]),
    StreamARN: Type.Intersect([
      StreamARNSchema,
      Type.Any({ description: 'The ARN of the stream with which you registered the consumer.' }),
    ]),
  },
  {
    ref: 'ConsumerDescription',
    description:
      'An object that represents the details of a registered consumer. This type of object is returned by <a>DescribeStreamConsumer</a>.',
  },
)

export type ConsumerDescription = Static<typeof ConsumerDescriptionSchema>

export const DescribeStreamConsumerOutputSchema = Type.Object(
  {
    ConsumerDescription: Type.Intersect([
      ConsumerDescriptionSchema,
      Type.Any({ description: 'An object that represents the details of the consumer.' }),
    ]),
  },
  { ref: 'DescribeStreamConsumerOutput' },
)

export type DescribeStreamConsumerOutput = Static<typeof DescribeStreamConsumerOutputSchema>

export const DescribeStreamConsumerInputSchema = Type.Object(
  {
    StreamARN: Type.Optional(
      Type.Intersect([
        StreamARNSchema,
        Type.Any({
          description:
            'The ARN of the Kinesis data stream that the consumer is registered with. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
      ]),
    ),
    ConsumerName: Type.Optional(
      Type.Intersect([
        ConsumerNameSchema,
        Type.Any({ description: 'The name that you gave to the consumer.' }),
      ]),
    ),
    ConsumerARN: Type.Optional(
      Type.Intersect([
        ConsumerARNSchema,
        Type.Any({
          description: 'The ARN returned by Kinesis Data Streams when you registered the consumer.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeStreamConsumerInput' },
)

export type DescribeStreamConsumerInput = Static<typeof DescribeStreamConsumerInputSchema>

export const ConsumerCountObjectSchema = Type.Integer({
  ref: 'ConsumerCountObject',
  minimum: 0,
  maximum: 1000000,
})

export type ConsumerCountObject = Static<typeof ConsumerCountObjectSchema>

export const StreamDescriptionSummarySchema = Type.Object(
  {
    StreamName: Type.Intersect([
      StreamNameSchema,
      Type.Any({ description: 'The name of the stream being described.' }),
    ]),
    StreamARN: Type.Intersect([
      StreamARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the stream being described.' }),
    ]),
    StreamStatus: Type.Intersect([
      StreamStatusSchema,
      Type.Any({
        description:
          '<p>The current status of the stream being described. The stream status is one of the following states:</p> <ul> <li> <p> <code>CREATING</code> - The stream is being created. Kinesis Data Streams immediately returns and sets <code>StreamStatus</code> to <code>CREATING</code>.</p> </li> <li> <p> <code>DELETING</code> - The stream is being deleted. The specified stream is in the <code>DELETING</code> state until Kinesis Data Streams completes the deletion.</p> </li> <li> <p> <code>ACTIVE</code> - The stream exists and is ready for read and write operations or deletion. You should perform read and write operations only on an <code>ACTIVE</code> stream.</p> </li> <li> <p> <code>UPDATING</code> - Shards in the stream are being merged or split. Read and write operations continue to work while the stream is in the <code>UPDATING</code> state.</p> </li> </ul>',
      }),
    ]),
    StreamModeDetails: Type.Optional(
      Type.Intersect([
        StreamModeDetailsSchema,
        Type.Any({
          description:
            ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> ycapacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
        }),
      ]),
    ),
    RetentionPeriodHours: Type.Intersect([
      RetentionPeriodHoursSchema,
      Type.Any({ description: 'The current retention period, in hours.' }),
    ]),
    StreamCreationTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The approximate time that the stream was created.' }),
    ]),
    EnhancedMonitoring: Type.Intersect([
      EnhancedMonitoringListSchema,
      Type.Any({
        description: 'Represents the current enhanced monitoring settings of the stream.',
      }),
    ]),
    EncryptionType: Type.Optional(
      Type.Intersect([
        EncryptionTypeSchema,
        Type.Any({
          description:
            '<p>The encryption type used. This value is one of the following:</p> <ul> <li> <p> <code>KMS</code> </p> </li> <li> <p> <code>NONE</code> </p> </li> </ul>',
        }),
      ]),
    ),
    KeyId: Type.Optional(
      Type.Intersect([
        KeyIdSchema,
        Type.Any({
          description:
            '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified ARN to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code> arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
        }),
      ]),
    ),
    OpenShardCount: Type.Intersect([
      ShardCountObjectSchema,
      Type.Any({ description: 'The number of open shards in the stream.' }),
    ]),
    ConsumerCount: Type.Optional(
      Type.Intersect([
        ConsumerCountObjectSchema,
        Type.Any({
          description: 'The number of enhanced fan-out consumers registered with the stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamDescriptionSummary',
    description: 'Represents the output for <a>DescribeStreamSummary</a> ',
  },
)

export type StreamDescriptionSummary = Static<typeof StreamDescriptionSummarySchema>

export const DescribeStreamSummaryOutputSchema = Type.Object(
  {
    StreamDescriptionSummary: Type.Intersect([
      StreamDescriptionSummarySchema,
      Type.Any({
        description: 'A <a>StreamDescriptionSummary</a> containing information about the stream.',
      }),
    ]),
  },
  { ref: 'DescribeStreamSummaryOutput' },
)

export type DescribeStreamSummaryOutput = Static<typeof DescribeStreamSummaryOutputSchema>

export const DescribeStreamSummaryInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the stream to describe.' }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  { ref: 'DescribeStreamSummaryInput' },
)

export type DescribeStreamSummaryInput = Static<typeof DescribeStreamSummaryInputSchema>

export const EnhancedMonitoringOutputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the Kinesis data stream.' }),
      ]),
    ),
    CurrentShardLevelMetrics: Type.Optional(
      Type.Intersect([
        MetricsNameListSchema,
        Type.Any({
          description:
            'Represents the current state of the metrics that are in the enhanced state before the operation.',
        }),
      ]),
    ),
    DesiredShardLevelMetrics: Type.Optional(
      Type.Intersect([
        MetricsNameListSchema,
        Type.Any({
          description:
            'Represents the list of all the metrics that would be in the enhanced state after the operation.',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  {
    ref: 'EnhancedMonitoringOutput',
    description:
      'Represents the output for <a>EnableEnhancedMonitoring</a> and <a>DisableEnhancedMonitoring</a>.',
  },
)

export type EnhancedMonitoringOutput = Static<typeof EnhancedMonitoringOutputSchema>

export const DisableEnhancedMonitoringInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description:
            'The name of the Kinesis data stream for which to disable enhanced monitoring.',
        }),
      ]),
    ),
    ShardLevelMetrics: Type.Intersect([
      MetricsNameListSchema,
      Type.Any({
        description:
          '<p>List of shard-level metrics to disable.</p> <p>The following are the valid shard-level metrics. The value "<code>ALL</code>" disables every metric.</p> <ul> <li> <p> <code>IncomingBytes</code> </p> </li> <li> <p> <code>IncomingRecords</code> </p> </li> <li> <p> <code>OutgoingBytes</code> </p> </li> <li> <p> <code>OutgoingRecords</code> </p> </li> <li> <p> <code>WriteProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>ReadProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>IteratorAgeMilliseconds</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kinesis/latest/dev/monitoring-with-cloudwatch.html">Monitoring the Amazon Kinesis Data Streams Service with Amazon CloudWatch</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
      }),
    ]),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  {
    ref: 'DisableEnhancedMonitoringInput',
    description: 'Represents the input for <a>DisableEnhancedMonitoring</a>.',
  },
)

export type DisableEnhancedMonitoringInput = Static<typeof DisableEnhancedMonitoringInputSchema>

export const EnableEnhancedMonitoringInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description: 'The name of the stream for which to enable enhanced monitoring.',
        }),
      ]),
    ),
    ShardLevelMetrics: Type.Intersect([
      MetricsNameListSchema,
      Type.Any({
        description:
          '<p>List of shard-level metrics to enable.</p> <p>The following are the valid shard-level metrics. The value "<code>ALL</code>" enables every metric.</p> <ul> <li> <p> <code>IncomingBytes</code> </p> </li> <li> <p> <code>IncomingRecords</code> </p> </li> <li> <p> <code>OutgoingBytes</code> </p> </li> <li> <p> <code>OutgoingRecords</code> </p> </li> <li> <p> <code>WriteProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>ReadProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>IteratorAgeMilliseconds</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kinesis/latest/dev/monitoring-with-cloudwatch.html">Monitoring the Amazon Kinesis Data Streams Service with Amazon CloudWatch</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
      }),
    ]),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  {
    ref: 'EnableEnhancedMonitoringInput',
    description: 'Represents the input for <a>EnableEnhancedMonitoring</a>.',
  },
)

export type EnableEnhancedMonitoringInput = Static<typeof EnableEnhancedMonitoringInputSchema>

export const DataSchema = Type.String({ ref: 'Data', minLength: 0, maxLength: 1048576 })

export type Data = Static<typeof DataSchema>

export const PartitionKeySchema = Type.String({ ref: 'PartitionKey', minLength: 1, maxLength: 256 })

export type PartitionKey = Static<typeof PartitionKeySchema>

export const RecordSchema = Type.Object(
  {
    SequenceNumber: Type.Intersect([
      SequenceNumberSchema,
      Type.Any({ description: 'The unique identifier of the record within its shard.' }),
    ]),
    ApproximateArrivalTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The approximate time that the record was inserted into the stream.',
        }),
      ]),
    ),
    Data: Type.Intersect([
      DataSchema,
      Type.Any({
        description:
          'The data blob. The data in the blob is both opaque and immutable to Kinesis Data Streams, which does not inspect, interpret, or change the data in the blob in any way. When the data blob (the payload before base64-encoding) is added to the partition key size, the total size must not exceed the maximum record size (1 MiB).',
      }),
    ]),
    PartitionKey: Type.Intersect([
      PartitionKeySchema,
      Type.Any({
        description: 'Identifies which shard in the stream the data record is assigned to.',
      }),
    ]),
    EncryptionType: Type.Optional(
      Type.Intersect([
        EncryptionTypeSchema,
        Type.Any({
          description:
            '<p>The encryption type used on the record. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records in the stream.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records in the stream using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'Record',
    description:
      'The unit of data of the Kinesis data stream, which is composed of a sequence number, a partition key, and a data blob.',
  },
)

export type Record = Static<typeof RecordSchema>

export const RecordListSchema = Type.Array(RecordSchema, { ref: 'RecordList' })

export type RecordList = Static<typeof RecordListSchema>

export const ShardIteratorSchema = Type.String({
  ref: 'ShardIterator',
  minLength: 1,
  maxLength: 512,
})

export type ShardIterator = Static<typeof ShardIteratorSchema>

export const MillisBehindLatestSchema = Type.Integer({ ref: 'MillisBehindLatest', minimum: 0 })

export type MillisBehindLatest = Static<typeof MillisBehindLatestSchema>

export const ShardIdListSchema = Type.Array(ShardIdSchema, { ref: 'ShardIdList' })

export type ShardIdList = Static<typeof ShardIdListSchema>

export const ChildShardSchema = Type.Object(
  {
    ShardId: Type.Intersect([
      ShardIdSchema,
      Type.Any({ description: 'The shard ID of the existing child shard of the current shard.' }),
    ]),
    ParentShards: Type.Intersect([
      ShardIdListSchema,
      Type.Any({
        description: 'The current shard that is the parent of the existing child shard.',
      }),
    ]),
    HashKeyRange: HashKeyRangeSchema,
  },
  {
    ref: 'ChildShard',
    description:
      'Output parameter of the GetRecords API. The existing child shard of the current shard.',
  },
)

export type ChildShard = Static<typeof ChildShardSchema>

export const ChildShardListSchema = Type.Array(ChildShardSchema, { ref: 'ChildShardList' })

export type ChildShardList = Static<typeof ChildShardListSchema>

export const GetRecordsOutputSchema = Type.Object(
  {
    Records: Type.Intersect([
      RecordListSchema,
      Type.Any({ description: 'The data records retrieved from the shard.' }),
    ]),
    NextShardIterator: Type.Optional(
      Type.Intersect([
        ShardIteratorSchema,
        Type.Any({
          description:
            'The next position in the shard from which to start sequentially reading data records. If set to <code>null</code>, the shard has been closed and the requested iterator does not return any more data. ',
        }),
      ]),
    ),
    MillisBehindLatest: Type.Optional(
      Type.Intersect([
        MillisBehindLatestSchema,
        Type.Any({
          description:
            'The number of milliseconds the <a>GetRecords</a> response is from the tip of the stream, indicating how far behind current time the consumer is. A value of zero indicates that record processing is caught up, and there are no new records to process at this moment.',
        }),
      ]),
    ),
    ChildShards: Type.Optional(
      Type.Intersect([
        ChildShardListSchema,
        Type.Any({
          description:
            "The list of the current shard's child shards, returned in the <code>GetRecords</code> API's response only when the end of the current shard is reached.",
        }),
      ]),
    ),
  },
  { ref: 'GetRecordsOutput', description: 'Represents the output for <a>GetRecords</a>.' },
)

export type GetRecordsOutput = Static<typeof GetRecordsOutputSchema>

export const GetRecordsInputLimitSchema = Type.Integer({
  ref: 'GetRecordsInputLimit',
  minimum: 1,
  maximum: 10000,
})

export type GetRecordsInputLimit = Static<typeof GetRecordsInputLimitSchema>

export const GetRecordsInputSchema = Type.Object(
  {
    ShardIterator: Type.Intersect([
      ShardIteratorSchema,
      Type.Any({
        description:
          'The position in the shard from which you want to start sequentially reading data records. A shard iterator specifies this position using the sequence number of a data record in the shard.',
      }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        GetRecordsInputLimitSchema,
        Type.Any({
          description:
            'The maximum number of records to return. Specify a value of up to 10,000. If you specify a value that is greater than 10,000, <a>GetRecords</a> throws <code>InvalidArgumentException</code>. The default value is 10,000.',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  { ref: 'GetRecordsInput', description: 'Represents the input for <a>GetRecords</a>.' },
)

export type GetRecordsInput = Static<typeof GetRecordsInputSchema>

export const ProvisionedThroughputExceededExceptionSchema = Type.Any({
  ref: 'ProvisionedThroughputExceededException',
})

export type ProvisionedThroughputExceededException = Static<
  typeof ProvisionedThroughputExceededExceptionSchema
>

export const ExpiredIteratorExceptionSchema = Type.Any({ ref: 'ExpiredIteratorException' })

export type ExpiredIteratorException = Static<typeof ExpiredIteratorExceptionSchema>

export const KMSDisabledExceptionSchema = Type.Any({ ref: 'KMSDisabledException' })

export type KMSDisabledException = Static<typeof KMSDisabledExceptionSchema>

export const KMSInvalidStateExceptionSchema = Type.Any({ ref: 'KMSInvalidStateException' })

export type KMSInvalidStateException = Static<typeof KMSInvalidStateExceptionSchema>

export const KMSAccessDeniedExceptionSchema = Type.Any({ ref: 'KMSAccessDeniedException' })

export type KMSAccessDeniedException = Static<typeof KMSAccessDeniedExceptionSchema>

export const KMSNotFoundExceptionSchema = Type.Any({ ref: 'KMSNotFoundException' })

export type KMSNotFoundException = Static<typeof KMSNotFoundExceptionSchema>

export const KMSOptInRequiredSchema = Type.Any({ ref: 'KMSOptInRequired' })

export type KMSOptInRequired = Static<typeof KMSOptInRequiredSchema>

export const KMSThrottlingExceptionSchema = Type.Any({ ref: 'KMSThrottlingException' })

export type KMSThrottlingException = Static<typeof KMSThrottlingExceptionSchema>

export const GetShardIteratorOutputSchema = Type.Object(
  {
    ShardIterator: Type.Optional(
      Type.Intersect([
        ShardIteratorSchema,
        Type.Any({
          description:
            'The position in the shard from which to start reading data records sequentially. A shard iterator specifies this position using the sequence number of a data record in a shard.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetShardIteratorOutput',
    description: 'Represents the output for <code>GetShardIterator</code>.',
  },
)

export type GetShardIteratorOutput = Static<typeof GetShardIteratorOutputSchema>

export const ShardIteratorTypeSchema = Type.Union(
  [
    Type.Literal('AT_SEQUENCE_NUMBER'),
    Type.Literal('AFTER_SEQUENCE_NUMBER'),
    Type.Literal('TRIM_HORIZON'),
    Type.Literal('LATEST'),
    Type.Literal('AT_TIMESTAMP'),
  ],
  { ref: 'ShardIteratorType' },
)

export type ShardIteratorType = Static<typeof ShardIteratorTypeSchema>

export const GetShardIteratorInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the Amazon Kinesis data stream.' }),
      ]),
    ),
    ShardId: Type.Intersect([
      ShardIdSchema,
      Type.Any({
        description: 'The shard ID of the Kinesis Data Streams shard to get the iterator for.',
      }),
    ]),
    ShardIteratorType: Type.Intersect([
      ShardIteratorTypeSchema,
      Type.Any({
        description:
          '<p>Determines how the shard iterator is used to start reading data records from the shard.</p> <p>The following are the valid Amazon Kinesis shard iterator types:</p> <ul> <li> <p>AT_SEQUENCE_NUMBER - Start reading from the position denoted by a specific sequence number, provided in the value <code>StartingSequenceNumber</code>.</p> </li> <li> <p>AFTER_SEQUENCE_NUMBER - Start reading right after the position denoted by a specific sequence number, provided in the value <code>StartingSequenceNumber</code>.</p> </li> <li> <p>AT_TIMESTAMP - Start reading from the position denoted by a specific time stamp, provided in the value <code>Timestamp</code>.</p> </li> <li> <p>TRIM_HORIZON - Start reading at the last untrimmed record in the shard in the system, which is the oldest data record in the shard.</p> </li> <li> <p>LATEST - Start reading just after the most recent record in the shard, so that you always read the most recent data in the shard.</p> </li> </ul>',
      }),
    ]),
    StartingSequenceNumber: Type.Optional(
      Type.Intersect([
        SequenceNumberSchema,
        Type.Any({
          description:
            'The sequence number of the data record in the shard from which to start reading. Used with shard iterator type AT_SEQUENCE_NUMBER and AFTER_SEQUENCE_NUMBER.',
        }),
      ]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time stamp of the data record from which to start reading. Used with shard iterator type AT_TIMESTAMP. A time stamp is the Unix epoch date with precision in milliseconds. For example, <code>2016-04-04T19:58:46.480-00:00</code> or <code>1459799926.480</code>. If a record with this exact time stamp does not exist, the iterator returned is for the next (later) record. If the time stamp is older than the current trim horizon, the iterator returned is for the oldest untrimmed data record (TRIM_HORIZON).',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  {
    ref: 'GetShardIteratorInput',
    description: 'Represents the input for <code>GetShardIterator</code>.',
  },
)

export type GetShardIteratorInput = Static<typeof GetShardIteratorInputSchema>

export const IncreaseStreamRetentionPeriodInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the stream to modify.' }),
      ]),
    ),
    RetentionPeriodHours: Type.Intersect([
      RetentionPeriodHoursSchema,
      Type.Any({
        description:
          'The new retention period of the stream, in hours. Must be more than the current retention period.',
      }),
    ]),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  {
    ref: 'IncreaseStreamRetentionPeriodInput',
    description: 'Represents the input for <a>IncreaseStreamRetentionPeriod</a>.',
  },
)

export type IncreaseStreamRetentionPeriodInput = Static<
  typeof IncreaseStreamRetentionPeriodInputSchema
>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 1048576 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListShardsOutputSchema = Type.Object(
  {
    Shards: Type.Optional(
      Type.Intersect([
        ShardListSchema,
        Type.Any({
          description:
            "An array of JSON objects. Each object represents one shard and specifies the IDs of the shard, the shard's parent, and the shard that's adjacent to the shard's parent. Each object also contains the starting and ending hash keys and the starting and ending sequence numbers for the shard.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>When the number of shards in the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of shards in the data stream, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListShards</code> to list the next set of shards. For more information about the use of this pagination token when calling the <code>ListShards</code> operation, see <a>ListShardsInput$NextToken</a>.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListShards</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListShards</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'ListShardsOutput' },
)

export type ListShardsOutput = Static<typeof ListShardsOutputSchema>

export const ListShardsInputLimitSchema = Type.Integer({
  ref: 'ListShardsInputLimit',
  minimum: 1,
  maximum: 10000,
})

export type ListShardsInputLimit = Static<typeof ListShardsInputLimitSchema>

export const ShardFilterTypeSchema = Type.Union(
  [
    Type.Literal('AFTER_SHARD_ID'),
    Type.Literal('AT_TRIM_HORIZON'),
    Type.Literal('FROM_TRIM_HORIZON'),
    Type.Literal('AT_LATEST'),
    Type.Literal('AT_TIMESTAMP'),
    Type.Literal('FROM_TIMESTAMP'),
  ],
  { ref: 'ShardFilterType' },
)

export type ShardFilterType = Static<typeof ShardFilterTypeSchema>

export const ShardFilterSchema = Type.Object(
  {
    Type: Type.Intersect([
      ShardFilterTypeSchema,
      Type.Any({
        description:
          '<p>The shard type specified in the <code>ShardFilter</code> parameter. This is a required property of the <code>ShardFilter</code> parameter.</p> <p>You can specify the following valid values: </p> <ul> <li> <p> <code>AFTER_SHARD_ID</code> - the response includes all the shards, starting with the shard whose ID immediately follows the <code>ShardId</code> that you provided. </p> </li> <li> <p> <code>AT_TRIM_HORIZON</code> - the response includes all the shards that were open at <code>TRIM_HORIZON</code>.</p> </li> <li> <p> <code>FROM_TRIM_HORIZON</code> - (default), the response includes all the shards within the retention period of the data stream (trim to tip).</p> </li> <li> <p> <code>AT_LATEST</code> - the response includes only the currently open shards of the data stream.</p> </li> <li> <p> <code>AT_TIMESTAMP</code> - the response includes all shards whose start timestamp is less than or equal to the given timestamp and end timestamp is greater than or equal to the given timestamp or still open. </p> </li> <li> <p> <code>FROM_TIMESTAMP</code> - the response incldues all closed shards whose end timestamp is greater than or equal to the given timestamp and also all open shards. Corrected to <code>TRIM_HORIZON</code> of the data stream if <code>FROM_TIMESTAMP</code> is less than the <code>TRIM_HORIZON</code> value.</p> </li> </ul>',
      }),
    ]),
    ShardId: Type.Optional(
      Type.Intersect([
        ShardIdSchema,
        Type.Any({
          description:
            'The exclusive start <code>shardID</code> speified in the <code>ShardFilter</code> parameter. This property can only be used if the <code>AFTER_SHARD_ID</code> shard type is specified.',
        }),
      ]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamps specified in the <code>ShardFilter</code> parameter. A timestamp is a Unix epoch date with precision in milliseconds. For example, 2016-04-04T19:58:46.480-00:00 or 1459799926.480. This property can only be used if <code>FROM_TIMESTAMP</code> or <code>AT_TIMESTAMP</code> shard types are specified.',
        }),
      ]),
    ),
  },
  {
    ref: 'ShardFilter',
    description:
      'The request parameter used to filter out the response of the <code>ListShards</code> API.',
  },
)

export type ShardFilter = Static<typeof ShardFilterSchema>

export const ListShardsInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description:
            '<p>The name of the data stream whose shards you want to list. </p> <p>You cannot specify this parameter if you specify the <code>NextToken</code> parameter.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>When the number of shards in the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of shards in the data stream, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListShards</code> to list the next set of shards.</p> <p>Don't specify <code>StreamName</code> or <code>StreamCreationTimestamp</code> if you specify <code>NextToken</code> because the latter unambiguously identifies the stream.</p> <p>You can optionally specify a value for the <code>MaxResults</code> parameter when you specify <code>NextToken</code>. If you specify a <code>MaxResults</code> value that is less than the number of shards that the operation returns if you don't specify <code>MaxResults</code>, the response will contain a new <code>NextToken</code> value. You can use the new <code>NextToken</code> value in a subsequent call to the <code>ListShards</code> operation.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListShards</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListShards</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>",
        }),
      ]),
    ),
    ExclusiveStartShardId: Type.Optional(
      Type.Intersect([
        ShardIdSchema,
        Type.Any({
          description:
            "<p>Specify this parameter to indicate that you want to list the shards starting with the shard whose ID immediately follows <code>ExclusiveStartShardId</code>.</p> <p>If you don't specify this parameter, the default behavior is for <code>ListShards</code> to list the shards starting with the first one in the stream.</p> <p>You cannot specify this parameter if you specify <code>NextToken</code>.</p>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListShardsInputLimitSchema,
        Type.Any({
          description:
            '<p>The maximum number of shards to return in a single call to <code>ListShards</code>. The maximum number of shards to return in a single call. The default value is 1000. If you specify a value greater than 1000, at most 1000 results are returned. </p> <p>When the number of shards to be listed is greater than the value of <code>MaxResults</code>, the response contains a <code>NextToken</code> value that you can use in a subsequent call to <code>ListShards</code> to list the next set of shards.</p>',
        }),
      ]),
    ),
    StreamCreationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>Specify this input parameter to distinguish data streams that have the same name. For example, if you create a data stream and then delete it, and you later create another data stream with the same name, you can use this input parameter to specify which of the two streams you want to list the shards for.</p> <p>You cannot specify this parameter if you specify the <code>NextToken</code> parameter.</p>',
        }),
      ]),
    ),
    ShardFilter: Type.Optional(
      Type.Intersect([
        ShardFilterSchema,
        Type.Any({
          description:
            '<p>Enables you to filter out the response of the <code>ListShards</code> API. You can only specify one filter at a time. </p> <p>If you use the <code>ShardFilter</code> parameter when invoking the ListShards API, the <code>Type</code> is the required property and must be specified. If you specify the <code>AT_TRIM_HORIZON</code>, <code>FROM_TRIM_HORIZON</code>, or <code>AT_LATEST</code> types, you do not need to specify either the <code>ShardId</code> or the <code>Timestamp</code> optional properties. </p> <p>If you specify the <code>AFTER_SHARD_ID</code> type, you must also provide the value for the optional <code>ShardId</code> property. The <code>ShardId</code> property is identical in fuctionality to the <code>ExclusiveStartShardId</code> parameter of the <code>ListShards</code> API. When <code>ShardId</code> property is specified, the response includes the shards starting with the shard whose ID immediately follows the <code>ShardId</code> that you provided. </p> <p>If you specify the <code>AT_TIMESTAMP</code> or <code>FROM_TIMESTAMP_ID</code> type, you must also provide the value for the optional <code>Timestamp</code> property. If you specify the AT_TIMESTAMP type, then all shards that were open at the provided timestamp are returned. If you specify the FROM_TIMESTAMP type, then all shards starting from the provided timestamp to TIP are returned. </p>',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  { ref: 'ListShardsInput' },
)

export type ListShardsInput = Static<typeof ListShardsInputSchema>

export const ExpiredNextTokenExceptionSchema = Type.Any({ ref: 'ExpiredNextTokenException' })

export type ExpiredNextTokenException = Static<typeof ExpiredNextTokenExceptionSchema>

export const ConsumerSchema = Type.Object(
  {
    ConsumerName: Type.Intersect([
      ConsumerNameSchema,
      Type.Any({
        description:
          'The name of the consumer is something you choose when you register the consumer.',
      }),
    ]),
    ConsumerARN: Type.Intersect([
      ConsumerARNSchema,
      Type.Any({
        description:
          "<p>When you register a consumer, Kinesis Data Streams generates an ARN for it. You need this ARN to be able to call <a>SubscribeToShard</a>.</p> <p>If you delete a consumer and then create a new one with the same name, it won't have the same ARN. That's because consumer ARNs contain the creation timestamp. This is important to keep in mind if you have IAM policies that reference consumer ARNs.</p>",
      }),
    ]),
    ConsumerStatus: Type.Intersect([
      ConsumerStatusSchema,
      Type.Any({
        description:
          "A consumer can't read data while in the <code>CREATING</code> or <code>DELETING</code> states.",
      }),
    ]),
    ConsumerCreationTimestamp: Type.Intersect([TimestampSchema, Type.Any({ description: '<p/>' })]),
  },
  {
    ref: 'Consumer',
    description:
      'An object that represents the details of the consumer you registered. This type of object is returned by <a>RegisterStreamConsumer</a>.',
  },
)

export type Consumer = Static<typeof ConsumerSchema>

export const ConsumerListSchema = Type.Array(ConsumerSchema, { ref: 'ConsumerList' })

export type ConsumerList = Static<typeof ConsumerListSchema>

export const ListStreamConsumersOutputSchema = Type.Object(
  {
    Consumers: Type.Optional(
      Type.Intersect([
        ConsumerListSchema,
        Type.Any({
          description: 'An array of JSON objects. Each object represents one registered consumer.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>When the number of consumers that are registered with the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of registered consumers, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListStreamConsumers</code> to list the next set of registered consumers. For more information about the use of this pagination token when calling the <code>ListStreamConsumers</code> operation, see <a>ListStreamConsumersInput$NextToken</a>.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListStreamConsumers</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListStreamConsumers</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'ListStreamConsumersOutput' },
)

export type ListStreamConsumersOutput = Static<typeof ListStreamConsumersOutputSchema>

export const ListStreamConsumersInputLimitSchema = Type.Integer({
  ref: 'ListStreamConsumersInputLimit',
  minimum: 1,
  maximum: 10000,
})

export type ListStreamConsumersInputLimit = Static<typeof ListStreamConsumersInputLimitSchema>

export const ListStreamConsumersInputSchema = Type.Object(
  {
    StreamARN: Type.Intersect([
      StreamARNSchema,
      Type.Any({
        description:
          'The ARN of the Kinesis data stream for which you want to list the registered consumers. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>When the number of consumers that are registered with the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of consumers that are registered with the data stream, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListStreamConsumers</code> to list the next set of registered consumers.</p> <p>Don't specify <code>StreamName</code> or <code>StreamCreationTimestamp</code> if you specify <code>NextToken</code> because the latter unambiguously identifies the stream.</p> <p>You can optionally specify a value for the <code>MaxResults</code> parameter when you specify <code>NextToken</code>. If you specify a <code>MaxResults</code> value that is less than the number of consumers that the operation returns if you don't specify <code>MaxResults</code>, the response will contain a new <code>NextToken</code> value. You can use the new <code>NextToken</code> value in a subsequent call to the <code>ListStreamConsumers</code> operation to list the next set of consumers.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListStreamConsumers</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListStreamConsumers</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListStreamConsumersInputLimitSchema,
        Type.Any({
          description:
            'The maximum number of consumers that you want a single call of <code>ListStreamConsumers</code> to return. The default value is 100. If you specify a value greater than 100, at most 100 results are returned. ',
        }),
      ]),
    ),
    StreamCreationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "<p>Specify this input parameter to distinguish data streams that have the same name. For example, if you create a data stream and then delete it, and you later create another data stream with the same name, you can use this input parameter to specify which of the two streams you want to list the consumers for. </p> <p>You can't specify this parameter if you specify the NextToken parameter. </p>",
        }),
      ]),
    ),
  },
  { ref: 'ListStreamConsumersInput' },
)

export type ListStreamConsumersInput = Static<typeof ListStreamConsumersInputSchema>

export const StreamNameListSchema = Type.Array(StreamNameSchema, { ref: 'StreamNameList' })

export type StreamNameList = Static<typeof StreamNameListSchema>

export const StreamSummarySchema = Type.Object(
  {
    StreamName: Type.Intersect([
      StreamNameSchema,
      Type.Any({ description: 'The name of a stream.' }),
    ]),
    StreamARN: Type.Intersect([
      StreamARNSchema,
      Type.Any({ description: 'The ARN of the stream.' }),
    ]),
    StreamStatus: Type.Intersect([
      StreamStatusSchema,
      Type.Any({ description: 'The status of the stream.' }),
    ]),
    StreamModeDetails: Type.Optional(StreamModeDetailsSchema),
    StreamCreationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp at which the stream was created.' }),
      ]),
    ),
  },
  { ref: 'StreamSummary', description: 'The summary of a stream.' },
)

export type StreamSummary = Static<typeof StreamSummarySchema>

export const StreamSummaryListSchema = Type.Array(StreamSummarySchema, { ref: 'StreamSummaryList' })

export type StreamSummaryList = Static<typeof StreamSummaryListSchema>

export const ListStreamsOutputSchema = Type.Object(
  {
    StreamNames: Type.Intersect([
      StreamNameListSchema,
      Type.Any({
        description:
          'The names of the streams that are associated with the Amazon Web Services account making the <code>ListStreams</code> request.',
      }),
    ]),
    HasMoreStreams: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({
        description: 'If set to <code>true</code>, there are more streams available to list.',
      }),
    ]),
    NextToken: Type.Optional(Type.Intersect([NextTokenSchema, Type.Any({ description: '<p/>' })])),
    StreamSummaries: Type.Optional(
      Type.Intersect([StreamSummaryListSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'ListStreamsOutput', description: 'Represents the output for <code>ListStreams</code>.' },
)

export type ListStreamsOutput = Static<typeof ListStreamsOutputSchema>

export const ListStreamsInputLimitSchema = Type.Integer({
  ref: 'ListStreamsInputLimit',
  minimum: 1,
  maximum: 10000,
})

export type ListStreamsInputLimit = Static<typeof ListStreamsInputLimitSchema>

export const ListStreamsInputSchema = Type.Object(
  {
    Limit: Type.Optional(
      Type.Intersect([
        ListStreamsInputLimitSchema,
        Type.Any({
          description:
            'The maximum number of streams to list. The default value is 100. If you specify a value greater than 100, at most 100 results are returned.',
        }),
      ]),
    ),
    ExclusiveStartStreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the stream to start the list with.' }),
      ]),
    ),
    NextToken: Type.Optional(Type.Intersect([NextTokenSchema, Type.Any({ description: '<p/>' })])),
  },
  { ref: 'ListStreamsInput', description: 'Represents the input for <code>ListStreams</code>.' },
)

export type ListStreamsInput = Static<typeof ListStreamsInputSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'A unique identifier for the tag. Maximum length: 128 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
      }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'An optional string, typically used to describe or define the tag. Maximum length: 256 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
        }),
      ]),
    ),
  },
  { ref: 'Tag', description: 'Metadata assigned to the stream, consisting of a key-value pair.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForStreamOutputSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'A list of tags associated with <code>StreamName</code>, starting with the first tag after <code>ExclusiveStartTagKey</code> and up to the specified <code>Limit</code>. ',
      }),
    ]),
    HasMoreTags: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({
        description:
          'If set to <code>true</code>, more tags are available. To request additional tags, set <code>ExclusiveStartTagKey</code> to the key of the last tag returned.',
      }),
    ]),
  },
  {
    ref: 'ListTagsForStreamOutput',
    description: 'Represents the output for <code>ListTagsForStream</code>.',
  },
)

export type ListTagsForStreamOutput = Static<typeof ListTagsForStreamOutputSchema>

export const ListTagsForStreamInputLimitSchema = Type.Integer({
  ref: 'ListTagsForStreamInputLimit',
  minimum: 1,
  maximum: 50,
})

export type ListTagsForStreamInputLimit = Static<typeof ListTagsForStreamInputLimitSchema>

export const ListTagsForStreamInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([StreamNameSchema, Type.Any({ description: 'The name of the stream.' })]),
    ),
    ExclusiveStartTagKey: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description:
            'The key to use as the starting point for the list of tags. If this parameter is set, <code>ListTagsForStream</code> gets all tags that occur after <code>ExclusiveStartTagKey</code>. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        ListTagsForStreamInputLimitSchema,
        Type.Any({
          description:
            'The number of tags to return. If this number is less than the total number of tags associated with the stream, <code>HasMoreTags</code> is set to <code>true</code>. To list additional tags, set <code>ExclusiveStartTagKey</code> to the last key in the response.',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  {
    ref: 'ListTagsForStreamInput',
    description: 'Represents the input for <code>ListTagsForStream</code>.',
  },
)

export type ListTagsForStreamInput = Static<typeof ListTagsForStreamInputSchema>

export const MergeShardsInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the stream for the merge.' }),
      ]),
    ),
    ShardToMerge: Type.Intersect([
      ShardIdSchema,
      Type.Any({
        description: 'The shard ID of the shard to combine with the adjacent shard for the merge.',
      }),
    ]),
    AdjacentShardToMerge: Type.Intersect([
      ShardIdSchema,
      Type.Any({ description: 'The shard ID of the adjacent shard for the merge.' }),
    ]),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  { ref: 'MergeShardsInput', description: 'Represents the input for <code>MergeShards</code>.' },
)

export type MergeShardsInput = Static<typeof MergeShardsInputSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const PutRecordOutputSchema = Type.Object(
  {
    ShardId: Type.Intersect([
      ShardIdSchema,
      Type.Any({ description: 'The shard ID of the shard where the data record was placed.' }),
    ]),
    SequenceNumber: Type.Intersect([
      SequenceNumberSchema,
      Type.Any({
        description:
          'The sequence number identifier that was assigned to the put data record. The sequence number for the record is unique across all records in the stream. A sequence number is the identifier associated with every record put into the stream.',
      }),
    ]),
    EncryptionType: Type.Optional(
      Type.Intersect([
        EncryptionTypeSchema,
        Type.Any({
          description:
            '<p>The encryption type to use on the record. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records in the stream.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records in the stream using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'PutRecordOutput', description: 'Represents the output for <code>PutRecord</code>.' },
)

export type PutRecordOutput = Static<typeof PutRecordOutputSchema>

export const PutRecordInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the stream to put the data record into.' }),
      ]),
    ),
    Data: Type.Intersect([
      DataSchema,
      Type.Any({
        description:
          'The data blob to put into the record, which is base64-encoded when the blob is serialized. When the data blob (the payload before base64-encoding) is added to the partition key size, the total size must not exceed the maximum record size (1 MiB).',
      }),
    ]),
    PartitionKey: Type.Intersect([
      PartitionKeySchema,
      Type.Any({
        description:
          'Determines which shard in the stream the data record is assigned to. Partition keys are Unicode strings with a maximum length limit of 256 characters for each key. Amazon Kinesis Data Streams uses the partition key as input to a hash function that maps the partition key and associated data to a specific shard. Specifically, an MD5 hash function is used to map partition keys to 128-bit integer values and to map associated data records to shards. As a result of this hashing mechanism, all data records with the same partition key map to the same shard within the stream.',
      }),
    ]),
    ExplicitHashKey: Type.Optional(
      Type.Intersect([
        HashKeySchema,
        Type.Any({
          description:
            'The hash value used to explicitly determine the shard the data record is assigned to by overriding the partition key hash.',
        }),
      ]),
    ),
    SequenceNumberForOrdering: Type.Optional(
      Type.Intersect([
        SequenceNumberSchema,
        Type.Any({
          description:
            'Guarantees strictly increasing sequence numbers, for puts from the same client and to the same partition key. Usage: set the <code>SequenceNumberForOrdering</code> of record <i>n</i> to the sequence number of record <i>n-1</i> (as returned in the result when putting record <i>n-1</i>). If this parameter is not set, records are coarsely ordered based on arrival time.',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  { ref: 'PutRecordInput', description: 'Represents the input for <code>PutRecord</code>.' },
)

export type PutRecordInput = Static<typeof PutRecordInputSchema>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const PutRecordsResultEntrySchema = Type.Object(
  {
    SequenceNumber: Type.Optional(
      Type.Intersect([
        SequenceNumberSchema,
        Type.Any({ description: 'The sequence number for an individual record result.' }),
      ]),
    ),
    ShardId: Type.Optional(
      Type.Intersect([
        ShardIdSchema,
        Type.Any({ description: 'The shard ID for an individual record result.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'The error code for an individual record result. <code>ErrorCodes</code> can be either <code>ProvisionedThroughputExceededException</code> or <code>InternalFailure</code>.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'The error message for an individual record result. An <code>ErrorCode</code> value of <code>ProvisionedThroughputExceededException</code> has an error message that includes the account ID, stream name, and shard ID. An <code>ErrorCode</code> value of <code>InternalFailure</code> has the error message <code>"Internal Service Failure"</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutRecordsResultEntry',
    description:
      'Represents the result of an individual record from a <code>PutRecords</code> request. A record that is successfully added to a stream includes <code>SequenceNumber</code> and <code>ShardId</code> in the result. A record that fails to be added to the stream includes <code>ErrorCode</code> and <code>ErrorMessage</code> in the result.',
  },
)

export type PutRecordsResultEntry = Static<typeof PutRecordsResultEntrySchema>

export const PutRecordsResultEntryListSchema = Type.Array(PutRecordsResultEntrySchema, {
  ref: 'PutRecordsResultEntryList',
  minItems: 1,
  maxItems: 500,
})

export type PutRecordsResultEntryList = Static<typeof PutRecordsResultEntryListSchema>

export const PutRecordsOutputSchema = Type.Object(
  {
    FailedRecordCount: Type.Optional(
      Type.Intersect([
        PositiveIntegerObjectSchema,
        Type.Any({
          description:
            'The number of unsuccessfully processed records in a <code>PutRecords</code> request.',
        }),
      ]),
    ),
    Records: Type.Intersect([
      PutRecordsResultEntryListSchema,
      Type.Any({
        description:
          'An array of successfully and unsuccessfully processed record results. A record that is successfully added to a stream includes <code>SequenceNumber</code> and <code>ShardId</code> in the result. A record that fails to be added to a stream includes <code>ErrorCode</code> and <code>ErrorMessage</code> in the result.',
      }),
    ]),
    EncryptionType: Type.Optional(
      Type.Intersect([
        EncryptionTypeSchema,
        Type.Any({
          description:
            '<p>The encryption type used on the records. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'PutRecordsOutput', description: ' <code>PutRecords</code> results.' },
)

export type PutRecordsOutput = Static<typeof PutRecordsOutputSchema>

export const PutRecordsRequestEntrySchema = Type.Object(
  {
    Data: Type.Intersect([
      DataSchema,
      Type.Any({
        description:
          'The data blob to put into the record, which is base64-encoded when the blob is serialized. When the data blob (the payload before base64-encoding) is added to the partition key size, the total size must not exceed the maximum record size (1 MiB).',
      }),
    ]),
    ExplicitHashKey: Type.Optional(
      Type.Intersect([
        HashKeySchema,
        Type.Any({
          description:
            'The hash value used to determine explicitly the shard that the data record is assigned to by overriding the partition key hash.',
        }),
      ]),
    ),
    PartitionKey: Type.Intersect([
      PartitionKeySchema,
      Type.Any({
        description:
          'Determines which shard in the stream the data record is assigned to. Partition keys are Unicode strings with a maximum length limit of 256 characters for each key. Amazon Kinesis Data Streams uses the partition key as input to a hash function that maps the partition key and associated data to a specific shard. Specifically, an MD5 hash function is used to map partition keys to 128-bit integer values and to map associated data records to shards. As a result of this hashing mechanism, all data records with the same partition key map to the same shard within the stream.',
      }),
    ]),
  },
  {
    ref: 'PutRecordsRequestEntry',
    description: 'Represents the output for <code>PutRecords</code>.',
  },
)

export type PutRecordsRequestEntry = Static<typeof PutRecordsRequestEntrySchema>

export const PutRecordsRequestEntryListSchema = Type.Array(PutRecordsRequestEntrySchema, {
  ref: 'PutRecordsRequestEntryList',
  minItems: 1,
  maxItems: 500,
})

export type PutRecordsRequestEntryList = Static<typeof PutRecordsRequestEntryListSchema>

export const PutRecordsInputSchema = Type.Object(
  {
    Records: Type.Intersect([
      PutRecordsRequestEntryListSchema,
      Type.Any({ description: 'The records associated with the request.' }),
    ]),
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The stream name associated with the request.' }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  { ref: 'PutRecordsInput', description: 'A <code>PutRecords</code> request.' },
)

export type PutRecordsInput = Static<typeof PutRecordsInputSchema>

export const RegisterStreamConsumerOutputSchema = Type.Object(
  {
    Consumer: Type.Intersect([
      ConsumerSchema,
      Type.Any({
        description:
          'An object that represents the details of the consumer you registered. When you register a consumer, it gets an ARN that is generated by Kinesis Data Streams.',
      }),
    ]),
  },
  { ref: 'RegisterStreamConsumerOutput' },
)

export type RegisterStreamConsumerOutput = Static<typeof RegisterStreamConsumerOutputSchema>

export const RegisterStreamConsumerInputSchema = Type.Object(
  {
    StreamARN: Type.Intersect([
      StreamARNSchema,
      Type.Any({
        description:
          'The ARN of the Kinesis data stream that you want to register the consumer with. For more info, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    ConsumerName: Type.Intersect([
      ConsumerNameSchema,
      Type.Any({
        description:
          "For a given Kinesis data stream, each consumer must have a unique name. However, consumer names don't have to be unique across data streams.",
      }),
    ]),
  },
  { ref: 'RegisterStreamConsumerInput' },
)

export type RegisterStreamConsumerInput = Static<typeof RegisterStreamConsumerInputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const RemoveTagsFromStreamInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([StreamNameSchema, Type.Any({ description: 'The name of the stream.' })]),
    ),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description: 'A list of tag keys. Each corresponding tag is removed from the stream.',
      }),
    ]),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  {
    ref: 'RemoveTagsFromStreamInput',
    description: 'Represents the input for <code>RemoveTagsFromStream</code>.',
  },
)

export type RemoveTagsFromStreamInput = Static<typeof RemoveTagsFromStreamInputSchema>

export const SplitShardInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the stream for the shard split.' }),
      ]),
    ),
    ShardToSplit: Type.Intersect([
      ShardIdSchema,
      Type.Any({ description: 'The shard ID of the shard to split.' }),
    ]),
    NewStartingHashKey: Type.Intersect([
      HashKeySchema,
      Type.Any({
        description:
          'A hash key value for the starting hash key of one of the child shards created by the split. The hash key range for a given shard constitutes a set of ordered contiguous positive integers. The value for <code>NewStartingHashKey</code> must be in the range of hash keys being mapped into the shard. The <code>NewStartingHashKey</code> hash key value and all higher hash key values in hash key range are distributed to one of the child shards. All the lower hash key values in the range are distributed to the other child shard.',
      }),
    ]),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  { ref: 'SplitShardInput', description: 'Represents the input for <code>SplitShard</code>.' },
)

export type SplitShardInput = Static<typeof SplitShardInputSchema>

export const StartStreamEncryptionInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the stream for which to start encrypting records.' }),
      ]),
    ),
    EncryptionType: Type.Intersect([
      EncryptionTypeSchema,
      Type.Any({
        description: 'The encryption type to use. The only valid value is <code>KMS</code>.',
      }),
    ]),
    KeyId: Type.Intersect([
      KeyIdSchema,
      Type.Any({
        description:
          '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified Amazon Resource Name (ARN) to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code>arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
      }),
    ]),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  { ref: 'StartStreamEncryptionInput' },
)

export type StartStreamEncryptionInput = Static<typeof StartStreamEncryptionInputSchema>

export const StopStreamEncryptionInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the stream on which to stop encrypting records.' }),
      ]),
    ),
    EncryptionType: Type.Intersect([
      EncryptionTypeSchema,
      Type.Any({ description: 'The encryption type. The only valid value is <code>KMS</code>.' }),
    ]),
    KeyId: Type.Intersect([
      KeyIdSchema,
      Type.Any({
        description:
          '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified Amazon Resource Name (ARN) to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code>arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
      }),
    ]),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  { ref: 'StopStreamEncryptionInput' },
)

export type StopStreamEncryptionInput = Static<typeof StopStreamEncryptionInputSchema>

export const UpdateShardCountOutputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([StreamNameSchema, Type.Any({ description: 'The name of the stream.' })]),
    ),
    CurrentShardCount: Type.Optional(
      Type.Intersect([
        PositiveIntegerObjectSchema,
        Type.Any({ description: 'The current number of shards.' }),
      ]),
    ),
    TargetShardCount: Type.Optional(
      Type.Intersect([
        PositiveIntegerObjectSchema,
        Type.Any({ description: 'The updated number of shards.' }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  { ref: 'UpdateShardCountOutput' },
)

export type UpdateShardCountOutput = Static<typeof UpdateShardCountOutputSchema>

export const ScalingTypeSchema = Type.Literal('UNIFORM_SCALING', { ref: 'ScalingType' })

export type ScalingType = Static<typeof ScalingTypeSchema>

export const UpdateShardCountInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([StreamNameSchema, Type.Any({ description: 'The name of the stream.' })]),
    ),
    TargetShardCount: Type.Intersect([
      PositiveIntegerObjectSchema,
      Type.Any({
        description:
          '<p>The new number of shards. This value has the following default limits. By default, you cannot do the following: </p> <ul> <li> <p>Set this value to more than double your current shard count for a stream.</p> </li> <li> <p>Set this value below half your current shard count for a stream.</p> </li> <li> <p>Set this value to more than 10000 shards in a stream (the default limit for shard count per stream is 10000 per account per region), unless you request a limit increase.</p> </li> <li> <p>Scale a stream with more than 10000 shards down unless you set this value to less than 10000 shards.</p> </li> </ul>',
      }),
    ]),
    ScalingType: Type.Intersect([
      ScalingTypeSchema,
      Type.Any({ description: 'The scaling type. Uniform scaling creates shards of equal size.' }),
    ]),
    StreamARN: Type.Optional(
      Type.Intersect([StreamARNSchema, Type.Any({ description: 'The ARN of the stream.' })]),
    ),
  },
  { ref: 'UpdateShardCountInput' },
)

export type UpdateShardCountInput = Static<typeof UpdateShardCountInputSchema>

export const UpdateStreamModeInputSchema = Type.Object(
  {
    StreamARN: Type.Intersect([
      StreamARNSchema,
      Type.Any({
        description:
          ' Specifies the ARN of the data stream whose capacity mode you want to update. ',
      }),
    ]),
    StreamModeDetails: Type.Intersect([
      StreamModeDetailsSchema,
      Type.Any({
        description:
          ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
      }),
    ]),
  },
  { ref: 'UpdateStreamModeInput' },
)

export type UpdateStreamModeInput = Static<typeof UpdateStreamModeInputSchema>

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

import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StreamNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(128)

export type StreamName = z.infer<typeof StreamNameSchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const StreamARNSchema = z
  .string()
  .regex(/arn:aws.*:kinesis:.*:\d{12}:stream\/\S+/)
  .min(1)
  .max(2048)

export type StreamARN = z.infer<typeof StreamARNSchema>

export const AddTagsToStreamInputSchema = z
  .object({
    StreamName: z
      .intersection(StreamNameSchema, z.any().meta({ description: 'The name of the stream.' }))
      .exactOptional(),
    Tags: z.intersection(
      TagMapSchema,
      z.any().meta({ description: 'A set of up to 10 key-value pairs to use to create the tags.' }),
    ),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <code>AddTagsToStream</code>.' })

export type AddTagsToStreamInput = z.infer<typeof AddTagsToStreamInputSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const InvalidArgumentExceptionSchema = z.any()

export type InvalidArgumentException = z.infer<typeof InvalidArgumentExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const PositiveIntegerObjectSchema = z.int().min(1)

export type PositiveIntegerObject = z.infer<typeof PositiveIntegerObjectSchema>

export const StreamModeSchema = z.enum(['PROVISIONED', 'ON_DEMAND'])

export type StreamMode = z.infer<typeof StreamModeSchema>

export const StreamModeDetailsSchema = z
  .object({
    StreamMode: z.intersection(
      StreamModeSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
        }),
    ),
  })
  .meta({
    description:
      ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
  })

export type StreamModeDetails = z.infer<typeof StreamModeDetailsSchema>

export const CreateStreamInputSchema = z
  .object({
    StreamName: z.intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            'A name to identify the stream. The stream name is scoped to the Amazon Web Services account used by the application that creates the stream. It is also scoped by Amazon Web Services Region. That is, two streams in two different Amazon Web Services accounts can have the same name. Two streams in the same Amazon Web Services account but in two different Regions can also have the same name.',
        }),
    ),
    ShardCount: z
      .intersection(
        PositiveIntegerObjectSchema,
        z
          .any()
          .meta({
            description:
              'The number of shards that the stream will use. The throughput of the stream is a function of the number of shards; more shards are required for greater provisioned throughput.',
          }),
      )
      .exactOptional(),
    StreamModeDetails: z
      .intersection(
        StreamModeDetailsSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the capacity mode of the data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <code>CreateStream</code>.' })

export type CreateStreamInput = z.infer<typeof CreateStreamInputSchema>

export const RetentionPeriodHoursSchema = z.int()

export type RetentionPeriodHours = z.infer<typeof RetentionPeriodHoursSchema>

export const DecreaseStreamRetentionPeriodInputSchema = z
  .object({
    StreamName: z
      .intersection(
        StreamNameSchema,
        z.any().meta({ description: 'The name of the stream to modify.' }),
      )
      .exactOptional(),
    RetentionPeriodHours: z.intersection(
      RetentionPeriodHoursSchema,
      z
        .any()
        .meta({
          description:
            'The new retention period of the stream, in hours. Must be less than the current retention period.',
        }),
    ),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <a>DecreaseStreamRetentionPeriod</a>.' })

export type DecreaseStreamRetentionPeriodInput = z.infer<
  typeof DecreaseStreamRetentionPeriodInputSchema
>

export const BooleanObjectSchema = z.boolean()

export type BooleanObject = z.infer<typeof BooleanObjectSchema>

export const DeleteStreamInputSchema = z
  .object({
    StreamName: z
      .intersection(
        StreamNameSchema,
        z.any().meta({ description: 'The name of the stream to delete.' }),
      )
      .exactOptional(),
    EnforceConsumerDeletion: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'If this parameter is unset (<code>null</code>) or if you set it to <code>false</code>, and the stream has registered consumers, the call to <code>DeleteStream</code> fails with a <code>ResourceInUseException</code>. ',
          }),
      )
      .exactOptional(),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <a>DeleteStream</a>.' })

export type DeleteStreamInput = z.infer<typeof DeleteStreamInputSchema>

export const ConsumerNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(128)

export type ConsumerName = z.infer<typeof ConsumerNameSchema>

export const ConsumerARNSchema = z
  .string()
  .regex(
    /^(arn):aws.*:kinesis:.*:\d{12}:.*stream\/[a-zA-Z0-9_.-]+\/consumer\/[a-zA-Z0-9_.-]+:[0-9]+/,
  )
  .min(1)
  .max(2048)

export type ConsumerARN = z.infer<typeof ConsumerARNSchema>

export const DeregisterStreamConsumerInputSchema = z.object({
  StreamARN: z
    .intersection(
      StreamARNSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Kinesis data stream that the consumer is registered with. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    )
    .exactOptional(),
  ConsumerName: z
    .intersection(
      ConsumerNameSchema,
      z.any().meta({ description: 'The name that you gave to the consumer.' }),
    )
    .exactOptional(),
  ConsumerARN: z
    .intersection(
      ConsumerARNSchema,
      z
        .any()
        .meta({
          description:
            "The ARN returned by Kinesis Data Streams when you registered the consumer. If you don't know the ARN of the consumer that you want to deregister, you can use the ListStreamConsumers operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. The description of a consumer contains its ARN.",
        }),
    )
    .exactOptional(),
})

export type DeregisterStreamConsumerInput = z.infer<typeof DeregisterStreamConsumerInputSchema>

export const ShardCountObjectSchema = z.int().min(0).max(1000000)

export type ShardCountObject = z.infer<typeof ShardCountObjectSchema>

export const OnDemandStreamCountObjectSchema = z.int().min(0).max(1000000)

export type OnDemandStreamCountObject = z.infer<typeof OnDemandStreamCountObjectSchema>

export const OnDemandStreamCountLimitObjectSchema = z.int().min(0).max(1000000)

export type OnDemandStreamCountLimitObject = z.infer<typeof OnDemandStreamCountLimitObjectSchema>

export const DescribeLimitsOutputSchema = z.object({
  ShardLimit: z.intersection(
    ShardCountObjectSchema,
    z.any().meta({ description: 'The maximum number of shards.' }),
  ),
  OpenShardCount: z.intersection(
    ShardCountObjectSchema,
    z.any().meta({ description: 'The number of open shards.' }),
  ),
  OnDemandStreamCount: z.intersection(
    OnDemandStreamCountObjectSchema,
    z
      .any()
      .meta({
        description: ' Indicates the number of data streams with the on-demand capacity mode.',
      }),
  ),
  OnDemandStreamCountLimit: z.intersection(
    OnDemandStreamCountLimitObjectSchema,
    z
      .any()
      .meta({
        description: ' The maximum number of data streams with the on-demand capacity mode. ',
      }),
  ),
})

export type DescribeLimitsOutput = z.infer<typeof DescribeLimitsOutputSchema>

export const DescribeLimitsInputSchema = z.object({})

export type DescribeLimitsInput = z.infer<typeof DescribeLimitsInputSchema>

export const StreamStatusSchema = z.enum(['CREATING', 'DELETING', 'ACTIVE', 'UPDATING'])

export type StreamStatus = z.infer<typeof StreamStatusSchema>

export const ShardIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(128)

export type ShardId = z.infer<typeof ShardIdSchema>

export const HashKeySchema = z.string().regex(/0|([1-9]\d{0,38})/)

export type HashKey = z.infer<typeof HashKeySchema>

export const HashKeyRangeSchema = z
  .object({
    StartingHashKey: z.intersection(
      HashKeySchema,
      z.any().meta({ description: 'The starting hash key of the hash key range.' }),
    ),
    EndingHashKey: z.intersection(
      HashKeySchema,
      z.any().meta({ description: 'The ending hash key of the hash key range.' }),
    ),
  })
  .meta({
    description:
      'The range of possible hash key values for the shard, which is a set of ordered contiguous positive integers.',
  })

export type HashKeyRange = z.infer<typeof HashKeyRangeSchema>

export const SequenceNumberSchema = z.string().regex(/0|([1-9]\d{0,128})/)

export type SequenceNumber = z.infer<typeof SequenceNumberSchema>

export const SequenceNumberRangeSchema = z
  .object({
    StartingSequenceNumber: z.intersection(
      SequenceNumberSchema,
      z.any().meta({ description: 'The starting sequence number for the range.' }),
    ),
    EndingSequenceNumber: z
      .intersection(
        SequenceNumberSchema,
        z
          .any()
          .meta({
            description:
              'The ending sequence number for the range. Shards that are in the OPEN state have an ending sequence number of <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The range of possible sequence numbers for the shard.' })

export type SequenceNumberRange = z.infer<typeof SequenceNumberRangeSchema>

export const ShardSchema = z
  .object({
    ShardId: z.intersection(
      ShardIdSchema,
      z.any().meta({ description: 'The unique identifier of the shard within the stream.' }),
    ),
    ParentShardId: z
      .intersection(
        ShardIdSchema,
        z.any().meta({ description: "The shard ID of the shard's parent." }),
      )
      .exactOptional(),
    AdjacentParentShardId: z
      .intersection(
        ShardIdSchema,
        z.any().meta({ description: "The shard ID of the shard adjacent to the shard's parent." }),
      )
      .exactOptional(),
    HashKeyRange: z.intersection(
      HashKeyRangeSchema,
      z
        .any()
        .meta({
          description:
            'The range of possible hash key values for the shard, which is a set of ordered contiguous positive integers.',
        }),
    ),
    SequenceNumberRange: z.intersection(
      SequenceNumberRangeSchema,
      z.any().meta({ description: 'The range of possible sequence numbers for the shard.' }),
    ),
  })
  .meta({ description: 'A uniquely identified group of data records in a Kinesis data stream.' })

export type Shard = z.infer<typeof ShardSchema>

export const ShardListSchema = z.array(ShardSchema)

export type ShardList = z.infer<typeof ShardListSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const MetricsNameSchema = z.enum([
  'IncomingBytes',
  'IncomingRecords',
  'OutgoingBytes',
  'OutgoingRecords',
  'WriteProvisionedThroughputExceeded',
  'ReadProvisionedThroughputExceeded',
  'IteratorAgeMilliseconds',
  'ALL',
])

export type MetricsName = z.infer<typeof MetricsNameSchema>

export const MetricsNameListSchema = z.array(MetricsNameSchema).min(1).max(7)

export type MetricsNameList = z.infer<typeof MetricsNameListSchema>

export const EnhancedMetricsSchema = z
  .object({
    ShardLevelMetrics: z
      .intersection(
        MetricsNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>List of shard-level metrics.</p> <p>The following are the valid shard-level metrics. The value "<code>ALL</code>" enhances every metric.</p> <ul> <li> <p> <code>IncomingBytes</code> </p> </li> <li> <p> <code>IncomingRecords</code> </p> </li> <li> <p> <code>OutgoingBytes</code> </p> </li> <li> <p> <code>OutgoingRecords</code> </p> </li> <li> <p> <code>WriteProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>ReadProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>IteratorAgeMilliseconds</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kinesis/latest/dev/monitoring-with-cloudwatch.html">Monitoring the Amazon Kinesis Data Streams Service with Amazon CloudWatch</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents enhanced metrics types.' })

export type EnhancedMetrics = z.infer<typeof EnhancedMetricsSchema>

export const EnhancedMonitoringListSchema = z.array(EnhancedMetricsSchema)

export type EnhancedMonitoringList = z.infer<typeof EnhancedMonitoringListSchema>

export const EncryptionTypeSchema = z.enum(['NONE', 'KMS'])

export type EncryptionType = z.infer<typeof EncryptionTypeSchema>

export const KeyIdSchema = z.string().min(1).max(2048)

export type KeyId = z.infer<typeof KeyIdSchema>

export const StreamDescriptionSchema = z
  .object({
    StreamName: z.intersection(
      StreamNameSchema,
      z.any().meta({ description: 'The name of the stream being described.' }),
    ),
    StreamARN: z.intersection(
      StreamARNSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) for the stream being described.' }),
    ),
    StreamStatus: z.intersection(
      StreamStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The current status of the stream being described. The stream status is one of the following states:</p> <ul> <li> <p> <code>CREATING</code> - The stream is being created. Kinesis Data Streams immediately returns and sets <code>StreamStatus</code> to <code>CREATING</code>.</p> </li> <li> <p> <code>DELETING</code> - The stream is being deleted. The specified stream is in the <code>DELETING</code> state until Kinesis Data Streams completes the deletion.</p> </li> <li> <p> <code>ACTIVE</code> - The stream exists and is ready for read and write operations or deletion. You should perform read and write operations only on an <code>ACTIVE</code> stream.</p> </li> <li> <p> <code>UPDATING</code> - Shards in the stream are being merged or split. Read and write operations continue to work while the stream is in the <code>UPDATING</code> state.</p> </li> </ul>',
        }),
    ),
    StreamModeDetails: z
      .intersection(
        StreamModeDetailsSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
          }),
      )
      .exactOptional(),
    Shards: z.intersection(
      ShardListSchema,
      z.any().meta({ description: 'The shards that comprise the stream.' }),
    ),
    HasMoreShards: z.intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description:
            'If set to <code>true</code>, more shards in the stream are available to describe.',
        }),
    ),
    RetentionPeriodHours: z.intersection(
      RetentionPeriodHoursSchema,
      z
        .any()
        .meta({
          description:
            'The current retention period, in hours. Minimum value of 24. Maximum value of 168.',
        }),
    ),
    StreamCreationTimestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The approximate time that the stream was created.' }),
    ),
    EnhancedMonitoring: z.intersection(
      EnhancedMonitoringListSchema,
      z
        .any()
        .meta({
          description: 'Represents the current enhanced monitoring settings of the stream.',
        }),
    ),
    EncryptionType: z
      .intersection(
        EncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The server-side encryption type used on the stream. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records in the stream.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records in the stream using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    KeyId: z
      .intersection(
        KeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified ARN to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code>arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output for <a>DescribeStream</a>.' })

export type StreamDescription = z.infer<typeof StreamDescriptionSchema>

export const DescribeStreamOutputSchema = z
  .object({
    StreamDescription: z.intersection(
      StreamDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the stream, the stream Amazon Resource Name (ARN), an array of shard objects that comprise the stream, and whether there are more shards available.',
        }),
    ),
  })
  .meta({ description: 'Represents the output for <code>DescribeStream</code>.' })

export type DescribeStreamOutput = z.infer<typeof DescribeStreamOutputSchema>

export const DescribeStreamInputLimitSchema = z.int().min(1).max(10000)

export type DescribeStreamInputLimit = z.infer<typeof DescribeStreamInputLimitSchema>

export const DescribeStreamInputSchema = z
  .object({
    StreamName: z
      .intersection(
        StreamNameSchema,
        z.any().meta({ description: 'The name of the stream to describe.' }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        DescribeStreamInputLimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of shards to return in a single call. The default value is 100. If you specify a value greater than 100, at most 100 results are returned.',
          }),
      )
      .exactOptional(),
    ExclusiveStartShardId: z
      .intersection(
        ShardIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The shard ID of the shard to start with.</p> <p>Specify this parameter to indicate that you want to describe the stream starting with the shard whose ID immediately follows <code>ExclusiveStartShardId</code>.</p> <p>If you don't specify this parameter, the default behavior for <code>DescribeStream</code> is to describe the stream starting with the first shard in the stream.</p>",
          }),
      )
      .exactOptional(),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <code>DescribeStream</code>.' })

export type DescribeStreamInput = z.infer<typeof DescribeStreamInputSchema>

export const ConsumerStatusSchema = z.enum(['CREATING', 'DELETING', 'ACTIVE'])

export type ConsumerStatus = z.infer<typeof ConsumerStatusSchema>

export const ConsumerDescriptionSchema = z
  .object({
    ConsumerName: z.intersection(
      ConsumerNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the consumer is something you choose when you register the consumer.',
        }),
    ),
    ConsumerARN: z.intersection(
      ConsumerARNSchema,
      z
        .any()
        .meta({
          description:
            "<p>When you register a consumer, Kinesis Data Streams generates an ARN for it. You need this ARN to be able to call <a>SubscribeToShard</a>.</p> <p>If you delete a consumer and then create a new one with the same name, it won't have the same ARN. That's because consumer ARNs contain the creation timestamp. This is important to keep in mind if you have IAM policies that reference consumer ARNs.</p>",
        }),
    ),
    ConsumerStatus: z.intersection(
      ConsumerStatusSchema,
      z
        .any()
        .meta({
          description:
            "A consumer can't read data while in the <code>CREATING</code> or <code>DELETING</code> states.",
        }),
    ),
    ConsumerCreationTimestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: '<p/>' }),
    ),
    StreamARN: z.intersection(
      StreamARNSchema,
      z
        .any()
        .meta({ description: 'The ARN of the stream with which you registered the consumer.' }),
    ),
  })
  .meta({
    description:
      'An object that represents the details of a registered consumer. This type of object is returned by <a>DescribeStreamConsumer</a>.',
  })

export type ConsumerDescription = z.infer<typeof ConsumerDescriptionSchema>

export const DescribeStreamConsumerOutputSchema = z.object({
  ConsumerDescription: z.intersection(
    ConsumerDescriptionSchema,
    z.any().meta({ description: 'An object that represents the details of the consumer.' }),
  ),
})

export type DescribeStreamConsumerOutput = z.infer<typeof DescribeStreamConsumerOutputSchema>

export const DescribeStreamConsumerInputSchema = z.object({
  StreamARN: z
    .intersection(
      StreamARNSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Kinesis data stream that the consumer is registered with. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    )
    .exactOptional(),
  ConsumerName: z
    .intersection(
      ConsumerNameSchema,
      z.any().meta({ description: 'The name that you gave to the consumer.' }),
    )
    .exactOptional(),
  ConsumerARN: z
    .intersection(
      ConsumerARNSchema,
      z
        .any()
        .meta({
          description: 'The ARN returned by Kinesis Data Streams when you registered the consumer.',
        }),
    )
    .exactOptional(),
})

export type DescribeStreamConsumerInput = z.infer<typeof DescribeStreamConsumerInputSchema>

export const ConsumerCountObjectSchema = z.int().min(0).max(1000000)

export type ConsumerCountObject = z.infer<typeof ConsumerCountObjectSchema>

export const StreamDescriptionSummarySchema = z
  .object({
    StreamName: z.intersection(
      StreamNameSchema,
      z.any().meta({ description: 'The name of the stream being described.' }),
    ),
    StreamARN: z.intersection(
      StreamARNSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) for the stream being described.' }),
    ),
    StreamStatus: z.intersection(
      StreamStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The current status of the stream being described. The stream status is one of the following states:</p> <ul> <li> <p> <code>CREATING</code> - The stream is being created. Kinesis Data Streams immediately returns and sets <code>StreamStatus</code> to <code>CREATING</code>.</p> </li> <li> <p> <code>DELETING</code> - The stream is being deleted. The specified stream is in the <code>DELETING</code> state until Kinesis Data Streams completes the deletion.</p> </li> <li> <p> <code>ACTIVE</code> - The stream exists and is ready for read and write operations or deletion. You should perform read and write operations only on an <code>ACTIVE</code> stream.</p> </li> <li> <p> <code>UPDATING</code> - Shards in the stream are being merged or split. Read and write operations continue to work while the stream is in the <code>UPDATING</code> state.</p> </li> </ul>',
        }),
    ),
    StreamModeDetails: z
      .intersection(
        StreamModeDetailsSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> ycapacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
          }),
      )
      .exactOptional(),
    RetentionPeriodHours: z.intersection(
      RetentionPeriodHoursSchema,
      z.any().meta({ description: 'The current retention period, in hours.' }),
    ),
    StreamCreationTimestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The approximate time that the stream was created.' }),
    ),
    EnhancedMonitoring: z.intersection(
      EnhancedMonitoringListSchema,
      z
        .any()
        .meta({
          description: 'Represents the current enhanced monitoring settings of the stream.',
        }),
    ),
    EncryptionType: z
      .intersection(
        EncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encryption type used. This value is one of the following:</p> <ul> <li> <p> <code>KMS</code> </p> </li> <li> <p> <code>NONE</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    KeyId: z
      .intersection(
        KeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified ARN to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code> arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OpenShardCount: z.intersection(
      ShardCountObjectSchema,
      z.any().meta({ description: 'The number of open shards in the stream.' }),
    ),
    ConsumerCount: z
      .intersection(
        ConsumerCountObjectSchema,
        z
          .any()
          .meta({
            description: 'The number of enhanced fan-out consumers registered with the stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output for <a>DescribeStreamSummary</a> ' })

export type StreamDescriptionSummary = z.infer<typeof StreamDescriptionSummarySchema>

export const DescribeStreamSummaryOutputSchema = z.object({
  StreamDescriptionSummary: z.intersection(
    StreamDescriptionSummarySchema,
    z
      .any()
      .meta({
        description: 'A <a>StreamDescriptionSummary</a> containing information about the stream.',
      }),
  ),
})

export type DescribeStreamSummaryOutput = z.infer<typeof DescribeStreamSummaryOutputSchema>

export const DescribeStreamSummaryInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z.any().meta({ description: 'The name of the stream to describe.' }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
    .exactOptional(),
})

export type DescribeStreamSummaryInput = z.infer<typeof DescribeStreamSummaryInputSchema>

export const EnhancedMonitoringOutputSchema = z
  .object({
    StreamName: z
      .intersection(
        StreamNameSchema,
        z.any().meta({ description: 'The name of the Kinesis data stream.' }),
      )
      .exactOptional(),
    CurrentShardLevelMetrics: z
      .intersection(
        MetricsNameListSchema,
        z
          .any()
          .meta({
            description:
              'Represents the current state of the metrics that are in the enhanced state before the operation.',
          }),
      )
      .exactOptional(),
    DesiredShardLevelMetrics: z
      .intersection(
        MetricsNameListSchema,
        z
          .any()
          .meta({
            description:
              'Represents the list of all the metrics that would be in the enhanced state after the operation.',
          }),
      )
      .exactOptional(),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output for <a>EnableEnhancedMonitoring</a> and <a>DisableEnhancedMonitoring</a>.',
  })

export type EnhancedMonitoringOutput = z.infer<typeof EnhancedMonitoringOutputSchema>

export const DisableEnhancedMonitoringInputSchema = z
  .object({
    StreamName: z
      .intersection(
        StreamNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Kinesis data stream for which to disable enhanced monitoring.',
          }),
      )
      .exactOptional(),
    ShardLevelMetrics: z.intersection(
      MetricsNameListSchema,
      z
        .any()
        .meta({
          description:
            '<p>List of shard-level metrics to disable.</p> <p>The following are the valid shard-level metrics. The value "<code>ALL</code>" disables every metric.</p> <ul> <li> <p> <code>IncomingBytes</code> </p> </li> <li> <p> <code>IncomingRecords</code> </p> </li> <li> <p> <code>OutgoingBytes</code> </p> </li> <li> <p> <code>OutgoingRecords</code> </p> </li> <li> <p> <code>WriteProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>ReadProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>IteratorAgeMilliseconds</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kinesis/latest/dev/monitoring-with-cloudwatch.html">Monitoring the Amazon Kinesis Data Streams Service with Amazon CloudWatch</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
        }),
    ),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <a>DisableEnhancedMonitoring</a>.' })

export type DisableEnhancedMonitoringInput = z.infer<typeof DisableEnhancedMonitoringInputSchema>

export const EnableEnhancedMonitoringInputSchema = z
  .object({
    StreamName: z
      .intersection(
        StreamNameSchema,
        z
          .any()
          .meta({ description: 'The name of the stream for which to enable enhanced monitoring.' }),
      )
      .exactOptional(),
    ShardLevelMetrics: z.intersection(
      MetricsNameListSchema,
      z
        .any()
        .meta({
          description:
            '<p>List of shard-level metrics to enable.</p> <p>The following are the valid shard-level metrics. The value "<code>ALL</code>" enables every metric.</p> <ul> <li> <p> <code>IncomingBytes</code> </p> </li> <li> <p> <code>IncomingRecords</code> </p> </li> <li> <p> <code>OutgoingBytes</code> </p> </li> <li> <p> <code>OutgoingRecords</code> </p> </li> <li> <p> <code>WriteProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>ReadProvisionedThroughputExceeded</code> </p> </li> <li> <p> <code>IteratorAgeMilliseconds</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kinesis/latest/dev/monitoring-with-cloudwatch.html">Monitoring the Amazon Kinesis Data Streams Service with Amazon CloudWatch</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
        }),
    ),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <a>EnableEnhancedMonitoring</a>.' })

export type EnableEnhancedMonitoringInput = z.infer<typeof EnableEnhancedMonitoringInputSchema>

export const DataSchema = z.string().min(0).max(1048576)

export type Data = z.infer<typeof DataSchema>

export const PartitionKeySchema = z.string().min(1).max(256)

export type PartitionKey = z.infer<typeof PartitionKeySchema>

export const RecordSchema = z
  .object({
    SequenceNumber: z.intersection(
      SequenceNumberSchema,
      z.any().meta({ description: 'The unique identifier of the record within its shard.' }),
    ),
    ApproximateArrivalTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The approximate time that the record was inserted into the stream.',
          }),
      )
      .exactOptional(),
    Data: z.intersection(
      DataSchema,
      z
        .any()
        .meta({
          description:
            'The data blob. The data in the blob is both opaque and immutable to Kinesis Data Streams, which does not inspect, interpret, or change the data in the blob in any way. When the data blob (the payload before base64-encoding) is added to the partition key size, the total size must not exceed the maximum record size (1 MiB).',
        }),
    ),
    PartitionKey: z.intersection(
      PartitionKeySchema,
      z
        .any()
        .meta({
          description: 'Identifies which shard in the stream the data record is assigned to.',
        }),
    ),
    EncryptionType: z
      .intersection(
        EncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encryption type used on the record. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records in the stream.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records in the stream using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The unit of data of the Kinesis data stream, which is composed of a sequence number, a partition key, and a data blob.',
  })

export type Record = z.infer<typeof RecordSchema>

export const RecordListSchema = z.array(RecordSchema)

export type RecordList = z.infer<typeof RecordListSchema>

export const ShardIteratorSchema = z.string().min(1).max(512)

export type ShardIterator = z.infer<typeof ShardIteratorSchema>

export const MillisBehindLatestSchema = z.int().min(0)

export type MillisBehindLatest = z.infer<typeof MillisBehindLatestSchema>

export const ShardIdListSchema = z.array(ShardIdSchema)

export type ShardIdList = z.infer<typeof ShardIdListSchema>

export const ChildShardSchema = z
  .object({
    ShardId: z.intersection(
      ShardIdSchema,
      z
        .any()
        .meta({ description: 'The shard ID of the existing child shard of the current shard.' }),
    ),
    ParentShards: z.intersection(
      ShardIdListSchema,
      z
        .any()
        .meta({ description: 'The current shard that is the parent of the existing child shard.' }),
    ),
    HashKeyRange: HashKeyRangeSchema,
  })
  .meta({
    description:
      'Output parameter of the GetRecords API. The existing child shard of the current shard.',
  })

export type ChildShard = z.infer<typeof ChildShardSchema>

export const ChildShardListSchema = z.array(ChildShardSchema)

export type ChildShardList = z.infer<typeof ChildShardListSchema>

export const GetRecordsOutputSchema = z
  .object({
    Records: z.intersection(
      RecordListSchema,
      z.any().meta({ description: 'The data records retrieved from the shard.' }),
    ),
    NextShardIterator: z
      .intersection(
        ShardIteratorSchema,
        z
          .any()
          .meta({
            description:
              'The next position in the shard from which to start sequentially reading data records. If set to <code>null</code>, the shard has been closed and the requested iterator does not return any more data. ',
          }),
      )
      .exactOptional(),
    MillisBehindLatest: z
      .intersection(
        MillisBehindLatestSchema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds the <a>GetRecords</a> response is from the tip of the stream, indicating how far behind current time the consumer is. A value of zero indicates that record processing is caught up, and there are no new records to process at this moment.',
          }),
      )
      .exactOptional(),
    ChildShards: z
      .intersection(
        ChildShardListSchema,
        z
          .any()
          .meta({
            description:
              "The list of the current shard's child shards, returned in the <code>GetRecords</code> API's response only when the end of the current shard is reached.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output for <a>GetRecords</a>.' })

export type GetRecordsOutput = z.infer<typeof GetRecordsOutputSchema>

export const GetRecordsInputLimitSchema = z.int().min(1).max(10000)

export type GetRecordsInputLimit = z.infer<typeof GetRecordsInputLimitSchema>

export const GetRecordsInputSchema = z
  .object({
    ShardIterator: z.intersection(
      ShardIteratorSchema,
      z
        .any()
        .meta({
          description:
            'The position in the shard from which you want to start sequentially reading data records. A shard iterator specifies this position using the sequence number of a data record in the shard.',
        }),
    ),
    Limit: z
      .intersection(
        GetRecordsInputLimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of records to return. Specify a value of up to 10,000. If you specify a value that is greater than 10,000, <a>GetRecords</a> throws <code>InvalidArgumentException</code>. The default value is 10,000.',
          }),
      )
      .exactOptional(),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <a>GetRecords</a>.' })

export type GetRecordsInput = z.infer<typeof GetRecordsInputSchema>

export const ProvisionedThroughputExceededExceptionSchema = z.any()

export type ProvisionedThroughputExceededException = z.infer<
  typeof ProvisionedThroughputExceededExceptionSchema
>

export const ExpiredIteratorExceptionSchema = z.any()

export type ExpiredIteratorException = z.infer<typeof ExpiredIteratorExceptionSchema>

export const KMSDisabledExceptionSchema = z.any()

export type KMSDisabledException = z.infer<typeof KMSDisabledExceptionSchema>

export const KMSInvalidStateExceptionSchema = z.any()

export type KMSInvalidStateException = z.infer<typeof KMSInvalidStateExceptionSchema>

export const KMSAccessDeniedExceptionSchema = z.any()

export type KMSAccessDeniedException = z.infer<typeof KMSAccessDeniedExceptionSchema>

export const KMSNotFoundExceptionSchema = z.any()

export type KMSNotFoundException = z.infer<typeof KMSNotFoundExceptionSchema>

export const KMSOptInRequiredSchema = z.any()

export type KMSOptInRequired = z.infer<typeof KMSOptInRequiredSchema>

export const KMSThrottlingExceptionSchema = z.any()

export type KMSThrottlingException = z.infer<typeof KMSThrottlingExceptionSchema>

export const GetShardIteratorOutputSchema = z
  .object({
    ShardIterator: z
      .intersection(
        ShardIteratorSchema,
        z
          .any()
          .meta({
            description:
              'The position in the shard from which to start reading data records sequentially. A shard iterator specifies this position using the sequence number of a data record in a shard.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output for <code>GetShardIterator</code>.' })

export type GetShardIteratorOutput = z.infer<typeof GetShardIteratorOutputSchema>

export const ShardIteratorTypeSchema = z.enum([
  'AT_SEQUENCE_NUMBER',
  'AFTER_SEQUENCE_NUMBER',
  'TRIM_HORIZON',
  'LATEST',
  'AT_TIMESTAMP',
])

export type ShardIteratorType = z.infer<typeof ShardIteratorTypeSchema>

export const GetShardIteratorInputSchema = z
  .object({
    StreamName: z
      .intersection(
        StreamNameSchema,
        z.any().meta({ description: 'The name of the Amazon Kinesis data stream.' }),
      )
      .exactOptional(),
    ShardId: z.intersection(
      ShardIdSchema,
      z
        .any()
        .meta({
          description: 'The shard ID of the Kinesis Data Streams shard to get the iterator for.',
        }),
    ),
    ShardIteratorType: z.intersection(
      ShardIteratorTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines how the shard iterator is used to start reading data records from the shard.</p> <p>The following are the valid Amazon Kinesis shard iterator types:</p> <ul> <li> <p>AT_SEQUENCE_NUMBER - Start reading from the position denoted by a specific sequence number, provided in the value <code>StartingSequenceNumber</code>.</p> </li> <li> <p>AFTER_SEQUENCE_NUMBER - Start reading right after the position denoted by a specific sequence number, provided in the value <code>StartingSequenceNumber</code>.</p> </li> <li> <p>AT_TIMESTAMP - Start reading from the position denoted by a specific time stamp, provided in the value <code>Timestamp</code>.</p> </li> <li> <p>TRIM_HORIZON - Start reading at the last untrimmed record in the shard in the system, which is the oldest data record in the shard.</p> </li> <li> <p>LATEST - Start reading just after the most recent record in the shard, so that you always read the most recent data in the shard.</p> </li> </ul>',
        }),
    ),
    StartingSequenceNumber: z
      .intersection(
        SequenceNumberSchema,
        z
          .any()
          .meta({
            description:
              'The sequence number of the data record in the shard from which to start reading. Used with shard iterator type AT_SEQUENCE_NUMBER and AFTER_SEQUENCE_NUMBER.',
          }),
      )
      .exactOptional(),
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time stamp of the data record from which to start reading. Used with shard iterator type AT_TIMESTAMP. A time stamp is the Unix epoch date with precision in milliseconds. For example, <code>2016-04-04T19:58:46.480-00:00</code> or <code>1459799926.480</code>. If a record with this exact time stamp does not exist, the iterator returned is for the next (later) record. If the time stamp is older than the current trim horizon, the iterator returned is for the oldest untrimmed data record (TRIM_HORIZON).',
          }),
      )
      .exactOptional(),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <code>GetShardIterator</code>.' })

export type GetShardIteratorInput = z.infer<typeof GetShardIteratorInputSchema>

export const IncreaseStreamRetentionPeriodInputSchema = z
  .object({
    StreamName: z
      .intersection(
        StreamNameSchema,
        z.any().meta({ description: 'The name of the stream to modify.' }),
      )
      .exactOptional(),
    RetentionPeriodHours: z.intersection(
      RetentionPeriodHoursSchema,
      z
        .any()
        .meta({
          description:
            'The new retention period of the stream, in hours. Must be more than the current retention period.',
        }),
    ),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <a>IncreaseStreamRetentionPeriod</a>.' })

export type IncreaseStreamRetentionPeriodInput = z.infer<
  typeof IncreaseStreamRetentionPeriodInputSchema
>

export const NextTokenSchema = z.string().min(1).max(1048576)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListShardsOutputSchema = z.object({
  Shards: z
    .intersection(
      ShardListSchema,
      z
        .any()
        .meta({
          description:
            "An array of JSON objects. Each object represents one shard and specifies the IDs of the shard, the shard's parent, and the shard that's adjacent to the shard's parent. Each object also contains the starting and ending hash keys and the starting and ending sequence numbers for the shard.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>When the number of shards in the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of shards in the data stream, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListShards</code> to list the next set of shards. For more information about the use of this pagination token when calling the <code>ListShards</code> operation, see <a>ListShardsInput$NextToken</a>.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListShards</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListShards</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type ListShardsOutput = z.infer<typeof ListShardsOutputSchema>

export const ListShardsInputLimitSchema = z.int().min(1).max(10000)

export type ListShardsInputLimit = z.infer<typeof ListShardsInputLimitSchema>

export const ShardFilterTypeSchema = z.enum([
  'AFTER_SHARD_ID',
  'AT_TRIM_HORIZON',
  'FROM_TRIM_HORIZON',
  'AT_LATEST',
  'AT_TIMESTAMP',
  'FROM_TIMESTAMP',
])

export type ShardFilterType = z.infer<typeof ShardFilterTypeSchema>

export const ShardFilterSchema = z
  .object({
    Type: z.intersection(
      ShardFilterTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The shard type specified in the <code>ShardFilter</code> parameter. This is a required property of the <code>ShardFilter</code> parameter.</p> <p>You can specify the following valid values: </p> <ul> <li> <p> <code>AFTER_SHARD_ID</code> - the response includes all the shards, starting with the shard whose ID immediately follows the <code>ShardId</code> that you provided. </p> </li> <li> <p> <code>AT_TRIM_HORIZON</code> - the response includes all the shards that were open at <code>TRIM_HORIZON</code>.</p> </li> <li> <p> <code>FROM_TRIM_HORIZON</code> - (default), the response includes all the shards within the retention period of the data stream (trim to tip).</p> </li> <li> <p> <code>AT_LATEST</code> - the response includes only the currently open shards of the data stream.</p> </li> <li> <p> <code>AT_TIMESTAMP</code> - the response includes all shards whose start timestamp is less than or equal to the given timestamp and end timestamp is greater than or equal to the given timestamp or still open. </p> </li> <li> <p> <code>FROM_TIMESTAMP</code> - the response incldues all closed shards whose end timestamp is greater than or equal to the given timestamp and also all open shards. Corrected to <code>TRIM_HORIZON</code> of the data stream if <code>FROM_TIMESTAMP</code> is less than the <code>TRIM_HORIZON</code> value.</p> </li> </ul>',
        }),
    ),
    ShardId: z
      .intersection(
        ShardIdSchema,
        z
          .any()
          .meta({
            description:
              'The exclusive start <code>shardID</code> speified in the <code>ShardFilter</code> parameter. This property can only be used if the <code>AFTER_SHARD_ID</code> shard type is specified.',
          }),
      )
      .exactOptional(),
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamps specified in the <code>ShardFilter</code> parameter. A timestamp is a Unix epoch date with precision in milliseconds. For example, 2016-04-04T19:58:46.480-00:00 or 1459799926.480. This property can only be used if <code>FROM_TIMESTAMP</code> or <code>AT_TIMESTAMP</code> shard types are specified.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The request parameter used to filter out the response of the <code>ListShards</code> API.',
  })

export type ShardFilter = z.infer<typeof ShardFilterSchema>

export const ListShardsInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the data stream whose shards you want to list. </p> <p>You cannot specify this parameter if you specify the <code>NextToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>When the number of shards in the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of shards in the data stream, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListShards</code> to list the next set of shards.</p> <p>Don't specify <code>StreamName</code> or <code>StreamCreationTimestamp</code> if you specify <code>NextToken</code> because the latter unambiguously identifies the stream.</p> <p>You can optionally specify a value for the <code>MaxResults</code> parameter when you specify <code>NextToken</code>. If you specify a <code>MaxResults</code> value that is less than the number of shards that the operation returns if you don't specify <code>MaxResults</code>, the response will contain a new <code>NextToken</code> value. You can use the new <code>NextToken</code> value in a subsequent call to the <code>ListShards</code> operation.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListShards</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListShards</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>",
        }),
    )
    .exactOptional(),
  ExclusiveStartShardId: z
    .intersection(
      ShardIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specify this parameter to indicate that you want to list the shards starting with the shard whose ID immediately follows <code>ExclusiveStartShardId</code>.</p> <p>If you don't specify this parameter, the default behavior is for <code>ListShards</code> to list the shards starting with the first one in the stream.</p> <p>You cannot specify this parameter if you specify <code>NextToken</code>.</p>",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListShardsInputLimitSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of shards to return in a single call to <code>ListShards</code>. The maximum number of shards to return in a single call. The default value is 1000. If you specify a value greater than 1000, at most 1000 results are returned. </p> <p>When the number of shards to be listed is greater than the value of <code>MaxResults</code>, the response contains a <code>NextToken</code> value that you can use in a subsequent call to <code>ListShards</code> to list the next set of shards.</p>',
        }),
    )
    .exactOptional(),
  StreamCreationTimestamp: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify this input parameter to distinguish data streams that have the same name. For example, if you create a data stream and then delete it, and you later create another data stream with the same name, you can use this input parameter to specify which of the two streams you want to list the shards for.</p> <p>You cannot specify this parameter if you specify the <code>NextToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
  ShardFilter: z
    .intersection(
      ShardFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>Enables you to filter out the response of the <code>ListShards</code> API. You can only specify one filter at a time. </p> <p>If you use the <code>ShardFilter</code> parameter when invoking the ListShards API, the <code>Type</code> is the required property and must be specified. If you specify the <code>AT_TRIM_HORIZON</code>, <code>FROM_TRIM_HORIZON</code>, or <code>AT_LATEST</code> types, you do not need to specify either the <code>ShardId</code> or the <code>Timestamp</code> optional properties. </p> <p>If you specify the <code>AFTER_SHARD_ID</code> type, you must also provide the value for the optional <code>ShardId</code> property. The <code>ShardId</code> property is identical in fuctionality to the <code>ExclusiveStartShardId</code> parameter of the <code>ListShards</code> API. When <code>ShardId</code> property is specified, the response includes the shards starting with the shard whose ID immediately follows the <code>ShardId</code> that you provided. </p> <p>If you specify the <code>AT_TIMESTAMP</code> or <code>FROM_TIMESTAMP_ID</code> type, you must also provide the value for the optional <code>Timestamp</code> property. If you specify the AT_TIMESTAMP type, then all shards that were open at the provided timestamp are returned. If you specify the FROM_TIMESTAMP type, then all shards starting from the provided timestamp to TIP are returned. </p>',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
    .exactOptional(),
})

export type ListShardsInput = z.infer<typeof ListShardsInputSchema>

export const ExpiredNextTokenExceptionSchema = z.any()

export type ExpiredNextTokenException = z.infer<typeof ExpiredNextTokenExceptionSchema>

export const ConsumerSchema = z
  .object({
    ConsumerName: z.intersection(
      ConsumerNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the consumer is something you choose when you register the consumer.',
        }),
    ),
    ConsumerARN: z.intersection(
      ConsumerARNSchema,
      z
        .any()
        .meta({
          description:
            "<p>When you register a consumer, Kinesis Data Streams generates an ARN for it. You need this ARN to be able to call <a>SubscribeToShard</a>.</p> <p>If you delete a consumer and then create a new one with the same name, it won't have the same ARN. That's because consumer ARNs contain the creation timestamp. This is important to keep in mind if you have IAM policies that reference consumer ARNs.</p>",
        }),
    ),
    ConsumerStatus: z.intersection(
      ConsumerStatusSchema,
      z
        .any()
        .meta({
          description:
            "A consumer can't read data while in the <code>CREATING</code> or <code>DELETING</code> states.",
        }),
    ),
    ConsumerCreationTimestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: '<p/>' }),
    ),
  })
  .meta({
    description:
      'An object that represents the details of the consumer you registered. This type of object is returned by <a>RegisterStreamConsumer</a>.',
  })

export type Consumer = z.infer<typeof ConsumerSchema>

export const ConsumerListSchema = z.array(ConsumerSchema)

export type ConsumerList = z.infer<typeof ConsumerListSchema>

export const ListStreamConsumersOutputSchema = z.object({
  Consumers: z
    .intersection(
      ConsumerListSchema,
      z
        .any()
        .meta({
          description: 'An array of JSON objects. Each object represents one registered consumer.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>When the number of consumers that are registered with the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of registered consumers, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListStreamConsumers</code> to list the next set of registered consumers. For more information about the use of this pagination token when calling the <code>ListStreamConsumers</code> operation, see <a>ListStreamConsumersInput$NextToken</a>.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListStreamConsumers</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListStreamConsumers</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type ListStreamConsumersOutput = z.infer<typeof ListStreamConsumersOutputSchema>

export const ListStreamConsumersInputLimitSchema = z.int().min(1).max(10000)

export type ListStreamConsumersInputLimit = z.infer<typeof ListStreamConsumersInputLimitSchema>

export const ListStreamConsumersInputSchema = z.object({
  StreamARN: z.intersection(
    StreamARNSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the Kinesis data stream for which you want to list the registered consumers. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>When the number of consumers that are registered with the data stream is greater than the default value for the <code>MaxResults</code> parameter, or if you explicitly specify a value for <code>MaxResults</code> that is less than the number of consumers that are registered with the data stream, the response includes a pagination token named <code>NextToken</code>. You can specify this <code>NextToken</code> value in a subsequent call to <code>ListStreamConsumers</code> to list the next set of registered consumers.</p> <p>Don't specify <code>StreamName</code> or <code>StreamCreationTimestamp</code> if you specify <code>NextToken</code> because the latter unambiguously identifies the stream.</p> <p>You can optionally specify a value for the <code>MaxResults</code> parameter when you specify <code>NextToken</code>. If you specify a <code>MaxResults</code> value that is less than the number of consumers that the operation returns if you don't specify <code>MaxResults</code>, the response will contain a new <code>NextToken</code> value. You can use the new <code>NextToken</code> value in a subsequent call to the <code>ListStreamConsumers</code> operation to list the next set of consumers.</p> <important> <p>Tokens expire after 300 seconds. When you obtain a value for <code>NextToken</code> in the response to a call to <code>ListStreamConsumers</code>, you have 300 seconds to use that value. If you specify an expired token in a call to <code>ListStreamConsumers</code>, you get <code>ExpiredNextTokenException</code>.</p> </important>",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListStreamConsumersInputLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of consumers that you want a single call of <code>ListStreamConsumers</code> to return. The default value is 100. If you specify a value greater than 100, at most 100 results are returned. ',
        }),
    )
    .exactOptional(),
  StreamCreationTimestamp: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specify this input parameter to distinguish data streams that have the same name. For example, if you create a data stream and then delete it, and you later create another data stream with the same name, you can use this input parameter to specify which of the two streams you want to list the consumers for. </p> <p>You can't specify this parameter if you specify the NextToken parameter. </p>",
        }),
    )
    .exactOptional(),
})

export type ListStreamConsumersInput = z.infer<typeof ListStreamConsumersInputSchema>

export const StreamNameListSchema = z.array(StreamNameSchema)

export type StreamNameList = z.infer<typeof StreamNameListSchema>

export const StreamSummarySchema = z
  .object({
    StreamName: z.intersection(
      StreamNameSchema,
      z.any().meta({ description: 'The name of a stream.' }),
    ),
    StreamARN: z.intersection(
      StreamARNSchema,
      z.any().meta({ description: 'The ARN of the stream.' }),
    ),
    StreamStatus: z.intersection(
      StreamStatusSchema,
      z.any().meta({ description: 'The status of the stream.' }),
    ),
    StreamModeDetails: StreamModeDetailsSchema.exactOptional(),
    StreamCreationTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp at which the stream was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary of a stream.' })

export type StreamSummary = z.infer<typeof StreamSummarySchema>

export const StreamSummaryListSchema = z.array(StreamSummarySchema)

export type StreamSummaryList = z.infer<typeof StreamSummaryListSchema>

export const ListStreamsOutputSchema = z
  .object({
    StreamNames: z.intersection(
      StreamNameListSchema,
      z
        .any()
        .meta({
          description:
            'The names of the streams that are associated with the Amazon Web Services account making the <code>ListStreams</code> request.',
        }),
    ),
    HasMoreStreams: z.intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description: 'If set to <code>true</code>, there are more streams available to list.',
        }),
    ),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    StreamSummaries: z
      .intersection(StreamSummaryListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the output for <code>ListStreams</code>.' })

export type ListStreamsOutput = z.infer<typeof ListStreamsOutputSchema>

export const ListStreamsInputLimitSchema = z.int().min(1).max(10000)

export type ListStreamsInputLimit = z.infer<typeof ListStreamsInputLimitSchema>

export const ListStreamsInputSchema = z
  .object({
    Limit: z
      .intersection(
        ListStreamsInputLimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of streams to list. The default value is 100. If you specify a value greater than 100, at most 100 results are returned.',
          }),
      )
      .exactOptional(),
    ExclusiveStartStreamName: z
      .intersection(
        StreamNameSchema,
        z.any().meta({ description: 'The name of the stream to start the list with.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <code>ListStreams</code>.' })

export type ListStreamsInput = z.infer<typeof ListStreamsInputSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the tag. Maximum length: 128 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
        }),
    ),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'An optional string, typically used to describe or define the tag. Maximum length: 256 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Metadata assigned to the stream, consisting of a key-value pair.' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForStreamOutputSchema = z
  .object({
    Tags: z.intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of tags associated with <code>StreamName</code>, starting with the first tag after <code>ExclusiveStartTagKey</code> and up to the specified <code>Limit</code>. ',
        }),
    ),
    HasMoreTags: z.intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description:
            'If set to <code>true</code>, more tags are available. To request additional tags, set <code>ExclusiveStartTagKey</code> to the key of the last tag returned.',
        }),
    ),
  })
  .meta({ description: 'Represents the output for <code>ListTagsForStream</code>.' })

export type ListTagsForStreamOutput = z.infer<typeof ListTagsForStreamOutputSchema>

export const ListTagsForStreamInputLimitSchema = z.int().min(1).max(50)

export type ListTagsForStreamInputLimit = z.infer<typeof ListTagsForStreamInputLimitSchema>

export const ListTagsForStreamInputSchema = z
  .object({
    StreamName: z
      .intersection(StreamNameSchema, z.any().meta({ description: 'The name of the stream.' }))
      .exactOptional(),
    ExclusiveStartTagKey: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description:
              'The key to use as the starting point for the list of tags. If this parameter is set, <code>ListTagsForStream</code> gets all tags that occur after <code>ExclusiveStartTagKey</code>. ',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        ListTagsForStreamInputLimitSchema,
        z
          .any()
          .meta({
            description:
              'The number of tags to return. If this number is less than the total number of tags associated with the stream, <code>HasMoreTags</code> is set to <code>true</code>. To list additional tags, set <code>ExclusiveStartTagKey</code> to the last key in the response.',
          }),
      )
      .exactOptional(),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <code>ListTagsForStream</code>.' })

export type ListTagsForStreamInput = z.infer<typeof ListTagsForStreamInputSchema>

export const MergeShardsInputSchema = z
  .object({
    StreamName: z
      .intersection(
        StreamNameSchema,
        z.any().meta({ description: 'The name of the stream for the merge.' }),
      )
      .exactOptional(),
    ShardToMerge: z.intersection(
      ShardIdSchema,
      z
        .any()
        .meta({
          description:
            'The shard ID of the shard to combine with the adjacent shard for the merge.',
        }),
    ),
    AdjacentShardToMerge: z.intersection(
      ShardIdSchema,
      z.any().meta({ description: 'The shard ID of the adjacent shard for the merge.' }),
    ),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <code>MergeShards</code>.' })

export type MergeShardsInput = z.infer<typeof MergeShardsInputSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const PutRecordOutputSchema = z
  .object({
    ShardId: z.intersection(
      ShardIdSchema,
      z.any().meta({ description: 'The shard ID of the shard where the data record was placed.' }),
    ),
    SequenceNumber: z.intersection(
      SequenceNumberSchema,
      z
        .any()
        .meta({
          description:
            'The sequence number identifier that was assigned to the put data record. The sequence number for the record is unique across all records in the stream. A sequence number is the identifier associated with every record put into the stream.',
        }),
    ),
    EncryptionType: z
      .intersection(
        EncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encryption type to use on the record. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records in the stream.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records in the stream using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output for <code>PutRecord</code>.' })

export type PutRecordOutput = z.infer<typeof PutRecordOutputSchema>

export const PutRecordInputSchema = z
  .object({
    StreamName: z
      .intersection(
        StreamNameSchema,
        z.any().meta({ description: 'The name of the stream to put the data record into.' }),
      )
      .exactOptional(),
    Data: z.intersection(
      DataSchema,
      z
        .any()
        .meta({
          description:
            'The data blob to put into the record, which is base64-encoded when the blob is serialized. When the data blob (the payload before base64-encoding) is added to the partition key size, the total size must not exceed the maximum record size (1 MiB).',
        }),
    ),
    PartitionKey: z.intersection(
      PartitionKeySchema,
      z
        .any()
        .meta({
          description:
            'Determines which shard in the stream the data record is assigned to. Partition keys are Unicode strings with a maximum length limit of 256 characters for each key. Amazon Kinesis Data Streams uses the partition key as input to a hash function that maps the partition key and associated data to a specific shard. Specifically, an MD5 hash function is used to map partition keys to 128-bit integer values and to map associated data records to shards. As a result of this hashing mechanism, all data records with the same partition key map to the same shard within the stream.',
        }),
    ),
    ExplicitHashKey: z
      .intersection(
        HashKeySchema,
        z
          .any()
          .meta({
            description:
              'The hash value used to explicitly determine the shard the data record is assigned to by overriding the partition key hash.',
          }),
      )
      .exactOptional(),
    SequenceNumberForOrdering: z
      .intersection(
        SequenceNumberSchema,
        z
          .any()
          .meta({
            description:
              'Guarantees strictly increasing sequence numbers, for puts from the same client and to the same partition key. Usage: set the <code>SequenceNumberForOrdering</code> of record <i>n</i> to the sequence number of record <i>n-1</i> (as returned in the result when putting record <i>n-1</i>). If this parameter is not set, records are coarsely ordered based on arrival time.',
          }),
      )
      .exactOptional(),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <code>PutRecord</code>.' })

export type PutRecordInput = z.infer<typeof PutRecordInputSchema>

export const ErrorCodeSchema = z.string()

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const PutRecordsResultEntrySchema = z
  .object({
    SequenceNumber: z
      .intersection(
        SequenceNumberSchema,
        z.any().meta({ description: 'The sequence number for an individual record result.' }),
      )
      .exactOptional(),
    ShardId: z
      .intersection(
        ShardIdSchema,
        z.any().meta({ description: 'The shard ID for an individual record result.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The error code for an individual record result. <code>ErrorCodes</code> can be either <code>ProvisionedThroughputExceededException</code> or <code>InternalFailure</code>.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'The error message for an individual record result. An <code>ErrorCode</code> value of <code>ProvisionedThroughputExceededException</code> has an error message that includes the account ID, stream name, and shard ID. An <code>ErrorCode</code> value of <code>InternalFailure</code> has the error message <code>"Internal Service Failure"</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the result of an individual record from a <code>PutRecords</code> request. A record that is successfully added to a stream includes <code>SequenceNumber</code> and <code>ShardId</code> in the result. A record that fails to be added to the stream includes <code>ErrorCode</code> and <code>ErrorMessage</code> in the result.',
  })

export type PutRecordsResultEntry = z.infer<typeof PutRecordsResultEntrySchema>

export const PutRecordsResultEntryListSchema = z.array(PutRecordsResultEntrySchema).min(1).max(500)

export type PutRecordsResultEntryList = z.infer<typeof PutRecordsResultEntryListSchema>

export const PutRecordsOutputSchema = z
  .object({
    FailedRecordCount: z
      .intersection(
        PositiveIntegerObjectSchema,
        z
          .any()
          .meta({
            description:
              'The number of unsuccessfully processed records in a <code>PutRecords</code> request.',
          }),
      )
      .exactOptional(),
    Records: z.intersection(
      PutRecordsResultEntryListSchema,
      z
        .any()
        .meta({
          description:
            'An array of successfully and unsuccessfully processed record results. A record that is successfully added to a stream includes <code>SequenceNumber</code> and <code>ShardId</code> in the result. A record that fails to be added to a stream includes <code>ErrorCode</code> and <code>ErrorMessage</code> in the result.',
        }),
    ),
    EncryptionType: z
      .intersection(
        EncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encryption type used on the records. This parameter can be one of the following values:</p> <ul> <li> <p> <code>NONE</code>: Do not encrypt the records.</p> </li> <li> <p> <code>KMS</code>: Use server-side encryption on the records using a customer-managed Amazon Web Services KMS key.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' <code>PutRecords</code> results.' })

export type PutRecordsOutput = z.infer<typeof PutRecordsOutputSchema>

export const PutRecordsRequestEntrySchema = z
  .object({
    Data: z.intersection(
      DataSchema,
      z
        .any()
        .meta({
          description:
            'The data blob to put into the record, which is base64-encoded when the blob is serialized. When the data blob (the payload before base64-encoding) is added to the partition key size, the total size must not exceed the maximum record size (1 MiB).',
        }),
    ),
    ExplicitHashKey: z
      .intersection(
        HashKeySchema,
        z
          .any()
          .meta({
            description:
              'The hash value used to determine explicitly the shard that the data record is assigned to by overriding the partition key hash.',
          }),
      )
      .exactOptional(),
    PartitionKey: z.intersection(
      PartitionKeySchema,
      z
        .any()
        .meta({
          description:
            'Determines which shard in the stream the data record is assigned to. Partition keys are Unicode strings with a maximum length limit of 256 characters for each key. Amazon Kinesis Data Streams uses the partition key as input to a hash function that maps the partition key and associated data to a specific shard. Specifically, an MD5 hash function is used to map partition keys to 128-bit integer values and to map associated data records to shards. As a result of this hashing mechanism, all data records with the same partition key map to the same shard within the stream.',
        }),
    ),
  })
  .meta({ description: 'Represents the output for <code>PutRecords</code>.' })

export type PutRecordsRequestEntry = z.infer<typeof PutRecordsRequestEntrySchema>

export const PutRecordsRequestEntryListSchema = z
  .array(PutRecordsRequestEntrySchema)
  .min(1)
  .max(500)

export type PutRecordsRequestEntryList = z.infer<typeof PutRecordsRequestEntryListSchema>

export const PutRecordsInputSchema = z
  .object({
    Records: z.intersection(
      PutRecordsRequestEntryListSchema,
      z.any().meta({ description: 'The records associated with the request.' }),
    ),
    StreamName: z
      .intersection(
        StreamNameSchema,
        z.any().meta({ description: 'The stream name associated with the request.' }),
      )
      .exactOptional(),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'A <code>PutRecords</code> request.' })

export type PutRecordsInput = z.infer<typeof PutRecordsInputSchema>

export const RegisterStreamConsumerOutputSchema = z.object({
  Consumer: z.intersection(
    ConsumerSchema,
    z
      .any()
      .meta({
        description:
          'An object that represents the details of the consumer you registered. When you register a consumer, it gets an ARN that is generated by Kinesis Data Streams.',
      }),
  ),
})

export type RegisterStreamConsumerOutput = z.infer<typeof RegisterStreamConsumerOutputSchema>

export const RegisterStreamConsumerInputSchema = z.object({
  StreamARN: z.intersection(
    StreamARNSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the Kinesis data stream that you want to register the consumer with. For more info, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
  ),
  ConsumerName: z.intersection(
    ConsumerNameSchema,
    z
      .any()
      .meta({
        description:
          "For a given Kinesis data stream, each consumer must have a unique name. However, consumer names don't have to be unique across data streams.",
      }),
  ),
})

export type RegisterStreamConsumerInput = z.infer<typeof RegisterStreamConsumerInputSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const RemoveTagsFromStreamInputSchema = z
  .object({
    StreamName: z
      .intersection(StreamNameSchema, z.any().meta({ description: 'The name of the stream.' }))
      .exactOptional(),
    TagKeys: z.intersection(
      TagKeyListSchema,
      z
        .any()
        .meta({
          description: 'A list of tag keys. Each corresponding tag is removed from the stream.',
        }),
    ),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <code>RemoveTagsFromStream</code>.' })

export type RemoveTagsFromStreamInput = z.infer<typeof RemoveTagsFromStreamInputSchema>

export const SplitShardInputSchema = z
  .object({
    StreamName: z
      .intersection(
        StreamNameSchema,
        z.any().meta({ description: 'The name of the stream for the shard split.' }),
      )
      .exactOptional(),
    ShardToSplit: z.intersection(
      ShardIdSchema,
      z.any().meta({ description: 'The shard ID of the shard to split.' }),
    ),
    NewStartingHashKey: z.intersection(
      HashKeySchema,
      z
        .any()
        .meta({
          description:
            'A hash key value for the starting hash key of one of the child shards created by the split. The hash key range for a given shard constitutes a set of ordered contiguous positive integers. The value for <code>NewStartingHashKey</code> must be in the range of hash keys being mapped into the shard. The <code>NewStartingHashKey</code> hash key value and all higher hash key values in hash key range are distributed to one of the child shards. All the lower hash key values in the range are distributed to the other child shard.',
        }),
    ),
    StreamARN: z
      .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input for <code>SplitShard</code>.' })

export type SplitShardInput = z.infer<typeof SplitShardInputSchema>

export const StartStreamEncryptionInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({ description: 'The name of the stream for which to start encrypting records.' }),
    )
    .exactOptional(),
  EncryptionType: z.intersection(
    EncryptionTypeSchema,
    z
      .any()
      .meta({
        description: 'The encryption type to use. The only valid value is <code>KMS</code>.',
      }),
  ),
  KeyId: z.intersection(
    KeyIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified Amazon Resource Name (ARN) to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code>arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
      }),
  ),
  StreamARN: z
    .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
    .exactOptional(),
})

export type StartStreamEncryptionInput = z.infer<typeof StartStreamEncryptionInputSchema>

export const StopStreamEncryptionInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z.any().meta({ description: 'The name of the stream on which to stop encrypting records.' }),
    )
    .exactOptional(),
  EncryptionType: z.intersection(
    EncryptionTypeSchema,
    z.any().meta({ description: 'The encryption type. The only valid value is <code>KMS</code>.' }),
  ),
  KeyId: z.intersection(
    KeyIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The GUID for the customer-managed Amazon Web Services KMS key to use for encryption. This value can be a globally unique identifier, a fully specified Amazon Resource Name (ARN) to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias <code>aws/kinesis</code>.</p> <ul> <li> <p>Key ARN example: <code>arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias ARN example: <code>arn:aws:kms:us-east-1:123456789012:alias/MyAliasName</code> </p> </li> <li> <p>Globally unique key ID example: <code>12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p>Alias name example: <code>alias/MyAliasName</code> </p> </li> <li> <p>Master key owned by Kinesis Data Streams: <code>alias/aws/kinesis</code> </p> </li> </ul>',
      }),
  ),
  StreamARN: z
    .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
    .exactOptional(),
})

export type StopStreamEncryptionInput = z.infer<typeof StopStreamEncryptionInputSchema>

export const UpdateShardCountOutputSchema = z.object({
  StreamName: z
    .intersection(StreamNameSchema, z.any().meta({ description: 'The name of the stream.' }))
    .exactOptional(),
  CurrentShardCount: z
    .intersection(
      PositiveIntegerObjectSchema,
      z.any().meta({ description: 'The current number of shards.' }),
    )
    .exactOptional(),
  TargetShardCount: z
    .intersection(
      PositiveIntegerObjectSchema,
      z.any().meta({ description: 'The updated number of shards.' }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
    .exactOptional(),
})

export type UpdateShardCountOutput = z.infer<typeof UpdateShardCountOutputSchema>

export const ScalingTypeSchema = z.literal('UNIFORM_SCALING')

export type ScalingType = z.infer<typeof ScalingTypeSchema>

export const UpdateShardCountInputSchema = z.object({
  StreamName: z
    .intersection(StreamNameSchema, z.any().meta({ description: 'The name of the stream.' }))
    .exactOptional(),
  TargetShardCount: z.intersection(
    PositiveIntegerObjectSchema,
    z
      .any()
      .meta({
        description:
          '<p>The new number of shards. This value has the following default limits. By default, you cannot do the following: </p> <ul> <li> <p>Set this value to more than double your current shard count for a stream.</p> </li> <li> <p>Set this value below half your current shard count for a stream.</p> </li> <li> <p>Set this value to more than 10000 shards in a stream (the default limit for shard count per stream is 10000 per account per region), unless you request a limit increase.</p> </li> <li> <p>Scale a stream with more than 10000 shards down unless you set this value to less than 10000 shards.</p> </li> </ul>',
      }),
  ),
  ScalingType: z.intersection(
    ScalingTypeSchema,
    z
      .any()
      .meta({ description: 'The scaling type. Uniform scaling creates shards of equal size.' }),
  ),
  StreamARN: z
    .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
    .exactOptional(),
})

export type UpdateShardCountInput = z.infer<typeof UpdateShardCountInputSchema>

export const UpdateStreamModeInputSchema = z.object({
  StreamARN: z.intersection(
    StreamARNSchema,
    z
      .any()
      .meta({
        description:
          ' Specifies the ARN of the data stream whose capacity mode you want to update. ',
      }),
  ),
  StreamModeDetails: z.intersection(
    StreamModeDetailsSchema,
    z
      .any()
      .meta({
        description:
          ' Specifies the capacity mode to which you want to set your data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data streams. ',
      }),
  ),
})

export type UpdateStreamModeInput = z.infer<typeof UpdateStreamModeInputSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetKinesis20131202AddTagsToStreamHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.AddTagsToStream'),
  }),
  json: AddTagsToStreamInputSchema,
})

export const postXAmzTargetKinesis20131202CreateStreamHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.CreateStream'),
  }),
  json: CreateStreamInputSchema,
})

export const postXAmzTargetKinesis20131202DecreaseStreamRetentionPeriodHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.DecreaseStreamRetentionPeriod'),
  }),
  json: DecreaseStreamRetentionPeriodInputSchema,
})

export const postXAmzTargetKinesis20131202DeleteStreamHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.DeleteStream'),
  }),
  json: DeleteStreamInputSchema,
})

export const postXAmzTargetKinesis20131202DeregisterStreamConsumerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.DeregisterStreamConsumer'),
  }),
  json: DeregisterStreamConsumerInputSchema,
})

export const postXAmzTargetKinesis20131202DescribeLimitsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.DescribeLimits'),
  }),
  json: DescribeLimitsInputSchema,
  response: DescribeLimitsOutputSchema,
})

export const postXAmzTargetKinesis20131202DescribeStreamHandler = defineHandler({
  query: z.object({
    Limit: z.string().exactOptional(),
    ExclusiveStartShardId: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.DescribeStream'),
  }),
  json: DescribeStreamInputSchema,
  response: DescribeStreamOutputSchema,
})

export const postXAmzTargetKinesis20131202DescribeStreamConsumerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.DescribeStreamConsumer'),
  }),
  json: DescribeStreamConsumerInputSchema,
  response: DescribeStreamConsumerOutputSchema,
})

export const postXAmzTargetKinesis20131202DescribeStreamSummaryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.DescribeStreamSummary'),
  }),
  json: DescribeStreamSummaryInputSchema,
  response: DescribeStreamSummaryOutputSchema,
})

export const postXAmzTargetKinesis20131202DisableEnhancedMonitoringHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.DisableEnhancedMonitoring'),
  }),
  json: DisableEnhancedMonitoringInputSchema,
  response: EnhancedMonitoringOutputSchema,
})

export const postXAmzTargetKinesis20131202EnableEnhancedMonitoringHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.EnableEnhancedMonitoring'),
  }),
  json: EnableEnhancedMonitoringInputSchema,
  response: EnhancedMonitoringOutputSchema,
})

export const postXAmzTargetKinesis20131202GetRecordsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.GetRecords'),
  }),
  json: GetRecordsInputSchema,
  response: GetRecordsOutputSchema,
})

export const postXAmzTargetKinesis20131202GetShardIteratorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.GetShardIterator'),
  }),
  json: GetShardIteratorInputSchema,
  response: GetShardIteratorOutputSchema,
})

export const postXAmzTargetKinesis20131202IncreaseStreamRetentionPeriodHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.IncreaseStreamRetentionPeriod'),
  }),
  json: IncreaseStreamRetentionPeriodInputSchema,
})

export const postXAmzTargetKinesis20131202ListShardsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.ListShards'),
  }),
  json: ListShardsInputSchema,
  response: ListShardsOutputSchema,
})

export const postXAmzTargetKinesis20131202ListStreamConsumersHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.ListStreamConsumers'),
  }),
  json: ListStreamConsumersInputSchema,
  response: ListStreamConsumersOutputSchema,
})

export const postXAmzTargetKinesis20131202ListStreamsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.ListStreams'),
  }),
  json: ListStreamsInputSchema,
  response: ListStreamsOutputSchema,
})

export const postXAmzTargetKinesis20131202ListTagsForStreamHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.ListTagsForStream'),
  }),
  json: ListTagsForStreamInputSchema,
  response: ListTagsForStreamOutputSchema,
})

export const postXAmzTargetKinesis20131202MergeShardsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.MergeShards'),
  }),
  json: MergeShardsInputSchema,
})

export const postXAmzTargetKinesis20131202PutRecordHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.PutRecord'),
  }),
  json: PutRecordInputSchema,
  response: PutRecordOutputSchema,
})

export const postXAmzTargetKinesis20131202PutRecordsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.PutRecords'),
  }),
  json: PutRecordsInputSchema,
  response: PutRecordsOutputSchema,
})

export const postXAmzTargetKinesis20131202RegisterStreamConsumerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.RegisterStreamConsumer'),
  }),
  json: RegisterStreamConsumerInputSchema,
  response: RegisterStreamConsumerOutputSchema,
})

export const postXAmzTargetKinesis20131202RemoveTagsFromStreamHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.RemoveTagsFromStream'),
  }),
  json: RemoveTagsFromStreamInputSchema,
})

export const postXAmzTargetKinesis20131202SplitShardHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.SplitShard'),
  }),
  json: SplitShardInputSchema,
})

export const postXAmzTargetKinesis20131202StartStreamEncryptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.StartStreamEncryption'),
  }),
  json: StartStreamEncryptionInputSchema,
})

export const postXAmzTargetKinesis20131202StopStreamEncryptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.StopStreamEncryption'),
  }),
  json: StopStreamEncryptionInputSchema,
})

export const postXAmzTargetKinesis20131202UpdateShardCountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.UpdateShardCount'),
  }),
  json: UpdateShardCountInputSchema,
  response: UpdateShardCountOutputSchema,
})

export const postXAmzTargetKinesis20131202UpdateStreamModeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Kinesis_20131202.UpdateStreamMode'),
  }),
  json: UpdateStreamModeInputSchema,
})

import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const KafkaHeaderSchema = type({
  key: type('string').describe('Header key name.'),
  value: type('string').describe('The header value in binary format, encoded as Base64.'),
}).describe('A Kafka record header containing a key-value pair.')

export type KafkaHeader = typeof KafkaHeaderSchema.infer

export const KafkaHeaderListSchema = type(KafkaHeaderSchema)
  .array()
  .describe('List of Kafka record headers.')

export type KafkaHeaderList = typeof KafkaHeaderListSchema.infer

export const RecordKeySchema = type(
  type(type('unknown[]').describe('Array representation of the key.')).or(
    type({}).describe('JSON object representation of the key.'),
  ),
)
  .or(type('string').describe('String representation of the key (text or base64-encoded binary).'))
  .describe(
    'Key representation for a record. It can be an array, a JSON object, or a string depending on the content type.',
  )

export type RecordKey = typeof RecordKeySchema.infer

export const RecordValueSchema = type(
  type(
    type(type('unknown[]').describe('Array representation of the value.')).or(
      type({}).describe('JSON object representation of the value.'),
    ),
  ).or(
    type('string').describe('String representation of the value (text or base64-encoded binary).'),
  ),
)
  .or(type('null').describe('Null value (tombstone record).'))
  .describe(
    'Value representation for a record. It can be an array, a JSON object, a string, or null depending on the content type.',
  )

export type RecordValue = typeof RecordValueSchema.infer

export const ConsumerRecordSchema = type({
  'topic?': type('string').describe('Topic name from which the record was consumed.'),
  'key?': RecordKeySchema,
  'value?': RecordValueSchema,
  'partition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Partition number from which the record was consumed.',
  ),
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Offset of the record in the partition.'),
  'timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The record timestamp, in milliseconds since the Unix epoch.'),
  'headers?': KafkaHeaderListSchema,
}).describe('A record consumed from a Kafka topic.')

export type ConsumerRecord = typeof ConsumerRecordSchema.infer

export const ConsumerRecordListSchema = type(ConsumerRecordSchema)
  .array()
  .describe('List of records consumed from Kafka topics.')

export type ConsumerRecordList = typeof ConsumerRecordListSchema.infer

export const CreatedConsumerSchema = type({
  'instance_id?': type('string').describe('Unique ID for the consumer instance in the group.'),
  'base_uri?': type('string').describe(
    'Base URI used to construct URIs for subsequent requests against this consumer instance.',
  ),
}).describe('Response containing details of a newly created consumer instance.')

export type CreatedConsumer = typeof CreatedConsumerSchema.infer

export const OffsetRecordSentSchema = type({
  'partition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Partition to which the record was sent.',
  ),
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Offset of the record in the partition.'),
}).describe('Offset information for a successfully sent record.')

export type OffsetRecordSent = typeof OffsetRecordSentSchema.infer

export const ErrorSchema = type({
  'error_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'HTTP status code or Kafka error code.',
  ),
  'message?': type('string').describe('Detailed error message.'),
  'validation_errors?': type('string[]').describe('List of validation errors (if applicable).'),
}).describe('Error response returned by the HTTP Bridge.')

export type Error = typeof ErrorSchema.infer

export const OffsetRecordSentListSchema = type({
  'offsets?': type(type(OffsetRecordSentSchema).or(ErrorSchema))
    .array()
    .describe('Array of offset information or errors for each record sent.'),
}).describe(
  'List of offset information for sent records, which might include errors for individual records.',
)

export type OffsetRecordSentList = typeof OffsetRecordSentListSchema.infer

export const OffsetsSummarySchema = type({
  'beginning_offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Earliest available offset in the partition.'),
  'end_offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Latest offset in the partition (offset of the next message to be appended).'),
}).describe('Summary of offset positions for a topic partition.')

export type OffsetsSummary = typeof OffsetsSummarySchema.infer

export const ConsumerSchema = type({
  'name?': type('string').describe(
    'The unique name for the consumer instance. The name is unique within the scope of the consumer group. The name is used in URLs. If a name is not specified, a randomly generated name is assigned.',
  ),
  'format?': type('string').describe(
    'The allowable message format for the consumer, which can be `binary` (default) or `json`. The messages are converted into a JSON format.',
  ),
  'auto.offset.reset?': type('string').describe(
    'Resets the offset position for the consumer. If set to `latest` (default), messages are read from the latest offset. If set to `earliest`, messages are read from the first offset.',
  ),
  'fetch.min.bytes?': type('number.integer').describe(
    'Sets the minimum amount of data, in bytes, for the consumer to receive. The broker waits until the data to send exceeds this amount. Default is `1` byte.',
  ),
  'consumer.request.timeout.ms?': type('number.integer').describe(
    'Sets the maximum amount of time, in milliseconds, for the consumer to wait for messages for a request. If the timeout period is reached without a response, an error is returned. Default is `30000` (30 seconds).',
  ),
  'enable.auto.commit?': type('boolean').describe(
    'If set to `true` (default), message offsets are committed automatically for the consumer. If set to `false`, message offsets must be committed manually.',
  ),
  'isolation.level?': type('string').describe(
    'If set to `read_uncommitted` (default), all transaction records are retrieved, indpendent of any transaction outcome. If set to `read_committed`, the records from committed transactions are retrieved.',
  ),
  '+': 'reject',
})

export type Consumer = typeof ConsumerSchema.infer

export const OffsetCommitSeekSchema = type({
  topic: type('string').describe('Topic name.'),
  partition: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Partition number.',
  ),
  offset: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Offset position in the partition.'),
  '+': 'reject',
}).describe('Offset position for committing or seeking to a specific offset in a topic partition.')

export type OffsetCommitSeek = typeof OffsetCommitSeekSchema.infer

export const OffsetCommitSeekListSchema = type({
  'offsets?': type(OffsetCommitSeekSchema)
    .array()
    .describe('Array of offset positions for topic partitions.'),
  '+': 'reject',
}).describe('List of offset positions for committing or seeking across multiple topic partitions.')

export type OffsetCommitSeekList = typeof OffsetCommitSeekListSchema.infer

export const PartitionSchema = type({
  'topic?': type('string').describe('Topic name'),
  'partition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Partition number',
  ),
  '+': 'reject',
}).describe('A topic partition identifier.')

export type Partition = typeof PartitionSchema.infer

export const PartitionsSchema = type({
  'partitions?': type(PartitionSchema).array().describe('Array of topic partition identifiers.'),
  '+': 'reject',
}).describe('List of topic partitions for assignment to a consumer.')

export type Partitions = typeof PartitionsSchema.infer

export const ProducerRecordSchema = type({
  value: RecordValueSchema,
  'key?': RecordKeySchema,
  'partition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The target partition for the record. If not specified, the partitioner determines the partition.',
  ),
  'timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The record timestamp, in milliseconds since the Unix epoch. If not specified, the current time is used.',
    ),
  'headers?': KafkaHeaderListSchema,
  '+': 'reject',
}).describe('A record to be sent to a Kafka topic.')

export type ProducerRecord = typeof ProducerRecordSchema.infer

export const ProducerRecordListSchema = type({
  'records?': type(ProducerRecordSchema).array().describe('Array of records to send.'),
  '+': 'reject',
}).describe('List of records to be sent to a Kafka topic.')

export type ProducerRecordList = typeof ProducerRecordListSchema.infer

export const ProducerRecordToPartitionSchema = type({
  value: RecordValueSchema,
  'key?': RecordKeySchema,
  'headers?': KafkaHeaderListSchema,
  '+': 'reject',
}).describe('A record to be sent to a specific Kafka topic partition.')

export type ProducerRecordToPartition = typeof ProducerRecordToPartitionSchema.infer

export const ProducerRecordToPartitionListSchema = type({
  'records?': type(ProducerRecordToPartitionSchema)
    .array()
    .describe('Array of records to send to the partition.'),
  '+': 'reject',
}).describe('List of records to be sent to a specific Kafka topic partition.')

export type ProducerRecordToPartitionList = typeof ProducerRecordToPartitionListSchema.infer

export const TopicsSchema = type({
  'topics?': type('string[]').describe('List of topic names to subscribe to.'),
  'topic_pattern?': type('string').describe('A regex topic pattern for matching multiple topics.'),
  '+': 'reject',
}).describe(
  'Topic subscription specification using either a list of topic names or a regex pattern.',
)

export type Topics = typeof TopicsSchema.infer

export const AssignedTopicPartitionsSchema = type({
  '[string]': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('Array of partition numbers for the topic.'),
}).describe('Map of topic names to their assigned partition numbers.')

export type AssignedTopicPartitions = typeof AssignedTopicPartitionsSchema.infer

export const SubscribedTopicListSchema = type({
  'topics?': TopicsSchema,
  'partitions?': type(AssignedTopicPartitionsSchema)
    .array()
    .describe('List of assigned topic partitions.'),
}).describe('List of topics and partitions to which a consumer is subscribed or assigned.')

export type SubscribedTopicList = typeof SubscribedTopicListSchema.infer

export const ReplicaSchema = type({
  'broker?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Broker ID hosting this replica.',
  ),
  'leader?': type('boolean').describe('Indicates whether the replica is the partition leader.'),
  'in_sync?': type('boolean').describe('Indicates whether the replica is in-sync with the leader.'),
  '+': 'reject',
}).describe('Information about a partition replica.')

export type Replica = typeof ReplicaSchema.infer

export const PartitionMetadataSchema = type({
  'partition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Partition number',
  ),
  'leader?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Broker ID of the partition leader.',
  ),
  'replicas?': type(ReplicaSchema)
    .array()
    .describe('List of replica information for the partition.'),
  '+': 'reject',
}).describe('Metadata information about a topic partition.')

export type PartitionMetadata = typeof PartitionMetadataSchema.infer

export const TopicMetadataSchema = type({
  'name?': type('string').describe('Name of the topic.'),
  'configs?': type({ '[string]': 'string' }).describe('Per-topic configuration overrides.'),
  'partitions?': type(PartitionMetadataSchema)
    .array()
    .describe('List of partition metadata for the topic.'),
  '+': 'reject',
}).describe('Metadata information about a Kafka topic.')

export type TopicMetadata = typeof TopicMetadataSchema.infer

export const BridgeInfoSchema = type({
  'bridge_version?': type('string').describe('Version of the Strimzi Kafka Bridge.'),
}).describe('Information about HTTP Bridge instance.')

export type BridgeInfo = typeof BridgeInfoSchema.infer

export const NewTopicSchema = type({
  topic_name: type('string').describe('Name of the topic to create.'),
  'partitions_count?': type('number.integer | null').describe(
    'The number of partitions for the topic. If not specified, the broker default is used.',
  ),
  'replication_factor?': type('number.integer | null').describe(
    'The number of replicas for each partition. If not specified, the broker default is used.',
  ),
  '+': 'reject',
}).describe('Specification for creating a new Kafka topic.')

export type NewTopic = typeof NewTopicSchema.infer

export const postConsumersGroupidHandler = defineHandler({
  param: { '~standard': type({ groupid: 'string' })['~standard'] },
  json: { '~standard': ConsumerSchema['~standard'] },
  response: { '~standard': CreatedConsumerSchema['~standard'] },
})

export const postConsumersGroupidInstancesNamePositionsBeginningHandler = defineHandler({
  param: { '~standard': type({ groupid: 'string', name: 'string' })['~standard'] },
  json: { '~standard': PartitionsSchema['~standard'] },
})

export const postConsumersGroupidInstancesNamePositionsEndHandler = defineHandler({
  param: { '~standard': type({ groupid: 'string', name: 'string' })['~standard'] },
  json: { '~standard': PartitionsSchema['~standard'] },
})

export const getConsumersGroupidInstancesNameSubscriptionHandler = defineHandler({
  param: { '~standard': type({ groupid: 'string', name: 'string' })['~standard'] },
  response: { '~standard': SubscribedTopicListSchema['~standard'] },
})

export const postConsumersGroupidInstancesNameSubscriptionHandler = defineHandler({
  param: { '~standard': type({ groupid: 'string', name: 'string' })['~standard'] },
  json: { '~standard': TopicsSchema['~standard'] },
})

export const deleteConsumersGroupidInstancesNameSubscriptionHandler = defineHandler({
  param: { '~standard': type({ groupid: 'string', name: 'string' })['~standard'] },
})

export const postConsumersGroupidInstancesNamePositionsHandler = defineHandler({
  param: { '~standard': type({ groupid: 'string', name: 'string' })['~standard'] },
  json: { '~standard': OffsetCommitSeekListSchema['~standard'] },
})

export const postConsumersGroupidInstancesNameAssignmentsHandler = defineHandler({
  param: { '~standard': type({ groupid: 'string', name: 'string' })['~standard'] },
  json: { '~standard': PartitionsSchema['~standard'] },
})

export const getConsumersGroupidInstancesNameRecordsHandler = defineHandler({
  param: { '~standard': type({ groupid: 'string', name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_bytes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConsumerRecordListSchema['~standard'] },
})

export const deleteConsumersGroupidInstancesNameHandler = defineHandler({
  param: { '~standard': type({ groupid: 'string', name: 'string' })['~standard'] },
})

export const postConsumersGroupidInstancesNameOffsetsHandler = defineHandler({
  param: { '~standard': type({ groupid: 'string', name: 'string' })['~standard'] },
  json: { '~standard': OffsetCommitSeekListSchema['~standard'] },
})

export const getTopicsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getTopicsTopicnameHandler = defineHandler({
  param: { '~standard': type({ topicname: 'string' })['~standard'] },
  response: { '~standard': TopicMetadataSchema['~standard'] },
})

export const postTopicsTopicnameHandler = defineHandler({
  param: { '~standard': type({ topicname: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ProducerRecordListSchema['~standard'] },
  response: { '~standard': OffsetRecordSentListSchema['~standard'] },
})

export const getTopicsTopicnamePartitionsHandler = defineHandler({
  param: { '~standard': type({ topicname: 'string' })['~standard'] },
  response: { '~standard': type(PartitionMetadataSchema).array()['~standard'] },
})

export const getTopicsTopicnamePartitionsPartitionidHandler = defineHandler({
  param: {
    '~standard': type({
      topicname: 'string',
      partitionid: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': PartitionMetadataSchema['~standard'] },
})

export const postTopicsTopicnamePartitionsPartitionidHandler = defineHandler({
  param: {
    '~standard': type({
      topicname: 'string',
      partitionid: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ProducerRecordToPartitionListSchema['~standard'] },
  response: { '~standard': OffsetRecordSentListSchema['~standard'] },
})

export const getTopicsTopicnamePartitionsPartitionidOffsetsHandler = defineHandler({
  param: {
    '~standard': type({
      topicname: 'string',
      partitionid: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': OffsetsSummarySchema['~standard'] },
})

export const postAdminTopicsHandler = defineHandler({
  json: { '~standard': NewTopicSchema['~standard'] },
})

export const getHealthyHandler = defineHandler({})

export const getReadyHandler = defineHandler({})

export const getOpenapiHandler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const getOpenapiV3Handler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const getMetricsHandler = defineHandler({})

export const getHandler = defineHandler({
  response: { '~standard': BridgeInfoSchema['~standard'] },
})

import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const KafkaHeaderSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Header key name.')),
    value: v.pipe(
      v.string(),
      v.description('The header value in binary format, encoded as Base64.'),
    ),
  }),
  v.description('A Kafka record header containing a key-value pair.'),
  v.metadata({ examples: [{ key: 'key1', value: 'dmFsdWUx' }] }),
)

export type KafkaHeader = v.InferOutput<typeof KafkaHeaderSchema>

export const KafkaHeaderListSchema = v.pipe(
  v.array(KafkaHeaderSchema),
  v.description('List of Kafka record headers.'),
  v.metadata({
    examples: [
      [
        { key: 'key1', value: 'dmFsdWUx' },
        { key: 'key2', value: 'dmFsdWUy' },
      ],
    ],
  }),
)

export type KafkaHeaderList = v.InferOutput<typeof KafkaHeaderListSchema>

export const RecordKeySchema = v.pipe(
  v.union([
    v.pipe(v.array(v.any()), v.description('Array representation of the key.')),
    v.pipe(v.object({}), v.description('JSON object representation of the key.')),
    v.pipe(
      v.string(),
      v.description('String representation of the key (text or base64-encoded binary).'),
    ),
  ]),
  v.description(
    'Key representation for a record. It can be an array, a JSON object, or a string depending on the content type.',
  ),
)

export type RecordKey = v.InferOutput<typeof RecordKeySchema>

export const RecordValueSchema = v.pipe(
  v.union([
    v.pipe(v.array(v.any()), v.description('Array representation of the value.')),
    v.pipe(v.object({}), v.description('JSON object representation of the value.')),
    v.pipe(
      v.string(),
      v.description('String representation of the value (text or base64-encoded binary).'),
    ),
    v.pipe(v.null(), v.description('Null value (tombstone record).')),
  ]),
  v.description(
    'Value representation for a record. It can be an array, a JSON object, a string, or null depending on the content type.',
  ),
)

export type RecordValue = v.InferOutput<typeof RecordValueSchema>

export const ConsumerRecordSchema = v.pipe(
  v.partial(
    v.object({
      topic: v.pipe(v.string(), v.description('Topic name from which the record was consumed.')),
      key: RecordKeySchema,
      value: RecordValueSchema,
      partition: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Partition number from which the record was consumed.'),
      ),
      offset: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Offset of the record in the partition.'),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The record timestamp, in milliseconds since the Unix epoch.'),
      ),
      headers: KafkaHeaderListSchema,
    }),
  ),
  v.description('A record consumed from a Kafka topic.'),
  v.metadata({
    examples: [
      {
        key: 'key1',
        offset: 2,
        partition: 0,
        topic: 'topic',
        value: 'value1',
        timestamp: 1591897790000,
        headers: [
          { key: 'key1', value: 'dmFsdWUx' },
          { key: 'key2', value: 'dmFsdWUy' },
        ],
      },
    ],
  }),
)

export type ConsumerRecord = v.InferOutput<typeof ConsumerRecordSchema>

export const ConsumerRecordListSchema = v.pipe(
  v.array(ConsumerRecordSchema),
  v.description('List of records consumed from Kafka topics.'),
  v.metadata({
    examples: [
      [
        {
          topic: 'topic',
          key: 'key1',
          value: 'value1',
          partition: 0,
          offset: 2,
          timestamp: 1591897790000,
        },
        {
          topic: 'topic',
          key: 'key2',
          value: 'value2',
          partition: 1,
          offset: 3,
          timestamp: 1591897790000,
        },
      ],
    ],
  }),
)

export type ConsumerRecordList = v.InferOutput<typeof ConsumerRecordListSchema>

export const CreatedConsumerSchema = v.pipe(
  v.partial(
    v.object({
      instance_id: v.pipe(
        v.string(),
        v.description('Unique ID for the consumer instance in the group.'),
      ),
      base_uri: v.pipe(
        v.string(),
        v.description(
          'Base URI used to construct URIs for subsequent requests against this consumer instance.',
        ),
      ),
    }),
  ),
  v.description('Response containing details of a newly created consumer instance.'),
  v.metadata({
    examples: [
      {
        instance_id: 'my-consumer',
        base_uri: 'http://localhost:8080/consumers/my-group/instances/my-consumer',
      },
    ],
  }),
)

export type CreatedConsumer = v.InferOutput<typeof CreatedConsumerSchema>

export const OffsetRecordSentSchema = v.pipe(
  v.partial(
    v.object({
      partition: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Partition to which the record was sent.'),
      ),
      offset: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Offset of the record in the partition.'),
      ),
    }),
  ),
  v.description('Offset information for a successfully sent record.'),
  v.metadata({ examples: [{ partition: 31, offset: 86 }] }),
)

export type OffsetRecordSent = v.InferOutput<typeof OffsetRecordSentSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      error_code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('HTTP status code or Kafka error code.'),
      ),
      message: v.pipe(v.string(), v.description('Detailed error message.')),
      validation_errors: v.pipe(
        v.array(v.string()),
        v.description('List of validation errors (if applicable).'),
      ),
    }),
  ),
  v.description('Error response returned by the HTTP Bridge.'),
  v.metadata({ examples: [{ error_code: 404, message: 'resource not found' }] }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const OffsetRecordSentListSchema = v.pipe(
  v.partial(
    v.object({
      offsets: v.pipe(
        v.array(v.union([OffsetRecordSentSchema, ErrorSchema])),
        v.description('Array of offset information or errors for each record sent.'),
      ),
    }),
  ),
  v.description(
    'List of offset information for sent records, which might include errors for individual records.',
  ),
  v.metadata({
    examples: [
      {
        offsets: [
          { partition: 92, offset: 98 },
          { error_code: 404, message: 'Topic my-topic not present in metadata after 60000 ms.' },
          { partition: 65, offset: 91 },
        ],
      },
    ],
  }),
)

export type OffsetRecordSentList = v.InferOutput<typeof OffsetRecordSentListSchema>

export const OffsetsSummarySchema = v.pipe(
  v.partial(
    v.object({
      beginning_offset: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Earliest available offset in the partition.'),
      ),
      end_offset: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Latest offset in the partition (offset of the next message to be appended).',
        ),
      ),
    }),
  ),
  v.description('Summary of offset positions for a topic partition.'),
  v.metadata({ examples: [{ beginning_offset: 10, end_offset: 50 }] }),
)

export type OffsetsSummary = v.InferOutput<typeof OffsetsSummarySchema>

export const ConsumerSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description(
          'The unique name for the consumer instance. The name is unique within the scope of the consumer group. The name is used in URLs. If a name is not specified, a randomly generated name is assigned.',
        ),
      ),
      format: v.pipe(
        v.string(),
        v.description(
          'The allowable message format for the consumer, which can be `binary` (default) or `json`. The messages are converted into a JSON format.',
        ),
      ),
      'auto.offset.reset': v.pipe(
        v.string(),
        v.description(
          'Resets the offset position for the consumer. If set to `latest` (default), messages are read from the latest offset. If set to `earliest`, messages are read from the first offset.',
        ),
      ),
      'fetch.min.bytes': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Sets the minimum amount of data, in bytes, for the consumer to receive. The broker waits until the data to send exceeds this amount. Default is `1` byte.',
        ),
      ),
      'consumer.request.timeout.ms': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Sets the maximum amount of time, in milliseconds, for the consumer to wait for messages for a request. If the timeout period is reached without a response, an error is returned. Default is `30000` (30 seconds).',
        ),
      ),
      'enable.auto.commit': v.pipe(
        v.boolean(),
        v.description(
          'If set to `true` (default), message offsets are committed automatically for the consumer. If set to `false`, message offsets must be committed manually.',
        ),
      ),
      'isolation.level': v.pipe(
        v.string(),
        v.description(
          'If set to `read_uncommitted` (default), all transaction records are retrieved, indpendent of any transaction outcome. If set to `read_committed`, the records from committed transactions are retrieved.',
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        name: 'consumer1',
        format: 'binary',
        'auto.offset.reset': 'earliest',
        'enable.auto.commit': false,
        'fetch.min.bytes': 512,
        'consumer.request.timeout.ms': 30000,
        'isolation.level': 'read_committed',
      },
    ],
  }),
)

export type Consumer = v.InferOutput<typeof ConsumerSchema>

export const OffsetCommitSeekSchema = v.pipe(
  v.strictObject({
    topic: v.pipe(v.string(), v.description('Topic name.')),
    partition: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Partition number.'),
    ),
    offset: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Offset position in the partition.'),
    ),
  }),
  v.description(
    'Offset position for committing or seeking to a specific offset in a topic partition.',
  ),
  v.metadata({ examples: [{ topic: 'topic', partition: 43, offset: 92 }] }),
)

export type OffsetCommitSeek = v.InferOutput<typeof OffsetCommitSeekSchema>

export const OffsetCommitSeekListSchema = v.pipe(
  v.partial(
    v.strictObject({
      offsets: v.pipe(
        v.array(OffsetCommitSeekSchema),
        v.description('Array of offset positions for topic partitions.'),
      ),
    }),
  ),
  v.description(
    'List of offset positions for committing or seeking across multiple topic partitions.',
  ),
  v.metadata({
    examples: [
      {
        offsets: [
          { topic: 'topic', partition: 0, offset: 15 },
          { topic: 'topic', partition: 1, offset: 42 },
        ],
      },
    ],
  }),
)

export type OffsetCommitSeekList = v.InferOutput<typeof OffsetCommitSeekListSchema>

export const PartitionSchema = v.pipe(
  v.partial(
    v.strictObject({
      topic: v.pipe(v.string(), v.description('Topic name')),
      partition: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Partition number'),
      ),
    }),
  ),
  v.description('A topic partition identifier.'),
)

export type Partition = v.InferOutput<typeof PartitionSchema>

export const PartitionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      partitions: v.pipe(
        v.array(PartitionSchema),
        v.description('Array of topic partition identifiers.'),
      ),
    }),
  ),
  v.description('List of topic partitions for assignment to a consumer.'),
  v.metadata({
    examples: [
      {
        partitions: [
          { topic: 'topic', partition: 0 },
          { topic: 'topic', partition: 1 },
        ],
      },
    ],
  }),
)

export type Partitions = v.InferOutput<typeof PartitionsSchema>

export const ProducerRecordSchema = v.pipe(
  v.strictObject({
    value: RecordValueSchema,
    key: v.optional(RecordKeySchema),
    partition: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The target partition for the record. If not specified, the partitioner determines the partition.',
        ),
      ),
    ),
    timestamp: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The record timestamp, in milliseconds since the Unix epoch. If not specified, the current time is used.',
        ),
      ),
    ),
    headers: v.optional(KafkaHeaderListSchema),
  }),
  v.description('A record to be sent to a Kafka topic.'),
  v.metadata({
    examples: [
      {
        key: 'key1',
        partition: 0,
        timestamp: 1591897790000,
        value: 'value1',
        headers: [
          { key: 'key1', value: 'dmFsdWUx' },
          { key: 'key2', value: 'dmFsdWUy' },
        ],
      },
    ],
  }),
)

export type ProducerRecord = v.InferOutput<typeof ProducerRecordSchema>

export const ProducerRecordListSchema = v.pipe(
  v.partial(
    v.strictObject({
      records: v.pipe(v.array(ProducerRecordSchema), v.description('Array of records to send.')),
    }),
  ),
  v.description('List of records to be sent to a Kafka topic.'),
  v.metadata({
    examples: [
      {
        records: [
          { key: 'key1', value: 'value1' },
          { value: 'value2', partition: 1 },
          { value: 'value3' },
        ],
      },
    ],
  }),
)

export type ProducerRecordList = v.InferOutput<typeof ProducerRecordListSchema>

export const ProducerRecordToPartitionSchema = v.pipe(
  v.strictObject({
    value: RecordValueSchema,
    key: v.optional(RecordKeySchema),
    headers: v.optional(KafkaHeaderListSchema),
  }),
  v.description('A record to be sent to a specific Kafka topic partition.'),
  v.metadata({ examples: [{ value: { v: 128 }, key: { k: 'key' } }] }),
)

export type ProducerRecordToPartition = v.InferOutput<typeof ProducerRecordToPartitionSchema>

export const ProducerRecordToPartitionListSchema = v.pipe(
  v.partial(
    v.strictObject({
      records: v.pipe(
        v.array(ProducerRecordToPartitionSchema),
        v.description('Array of records to send to the partition.'),
      ),
    }),
  ),
  v.description('List of records to be sent to a specific Kafka topic partition.'),
  v.metadata({ examples: [{ records: [{ key: 'key1', value: 'value1' }, { value: 'value2' }] }] }),
)

export type ProducerRecordToPartitionList = v.InferOutput<
  typeof ProducerRecordToPartitionListSchema
>

export const TopicsSchema = v.pipe(
  v.partial(
    v.strictObject({
      topics: v.pipe(v.array(v.string()), v.description('List of topic names to subscribe to.')),
      topic_pattern: v.pipe(
        v.string(),
        v.description('A regex topic pattern for matching multiple topics.'),
      ),
    }),
  ),
  v.description(
    'Topic subscription specification using either a list of topic names or a regex pattern.',
  ),
  v.metadata({ examples: [{ topics: ['topic1', 'topic2'] }] }),
)

export type Topics = v.InferOutput<typeof TopicsSchema>

export const AssignedTopicPartitionsSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Array of partition numbers for the topic.'),
    ),
  ),
  v.description('Map of topic names to their assigned partition numbers.'),
  v.metadata({ examples: [{ 'my-topic1': [1, 2, 3] }] }),
)

export type AssignedTopicPartitions = v.InferOutput<typeof AssignedTopicPartitionsSchema>

export const SubscribedTopicListSchema = v.pipe(
  v.partial(
    v.object({
      topics: TopicsSchema,
      partitions: v.pipe(
        v.array(AssignedTopicPartitionsSchema),
        v.description('List of assigned topic partitions.'),
      ),
    }),
  ),
  v.description('List of topics and partitions to which a consumer is subscribed or assigned.'),
  v.metadata({
    examples: [
      {
        topics: ['my-topic1', 'my-topic2'],
        partitions: [{ 'my-topic1': [1, 2, 3] }, { 'my-topic2': [1] }],
      },
    ],
  }),
)

export type SubscribedTopicList = v.InferOutput<typeof SubscribedTopicListSchema>

export const ReplicaSchema = v.pipe(
  v.partial(
    v.strictObject({
      broker: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Broker ID hosting this replica.'),
      ),
      leader: v.pipe(
        v.boolean(),
        v.description('Indicates whether the replica is the partition leader.'),
      ),
      in_sync: v.pipe(
        v.boolean(),
        v.description('Indicates whether the replica is in-sync with the leader.'),
      ),
    }),
  ),
  v.description('Information about a partition replica.'),
  v.metadata({ examples: [{ broker: 1, leader: true, in_sync: true }] }),
)

export type Replica = v.InferOutput<typeof ReplicaSchema>

export const PartitionMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      partition: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Partition number'),
      ),
      leader: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Broker ID of the partition leader.'),
      ),
      replicas: v.pipe(
        v.array(ReplicaSchema),
        v.description('List of replica information for the partition.'),
      ),
    }),
  ),
  v.description('Metadata information about a topic partition.'),
  v.metadata({
    examples: [
      {
        partition: 1,
        leader: 1,
        replicas: [
          { broker: 1, leader: true, in_sync: true },
          { broker: 2, leader: false, in_sync: true },
        ],
      },
    ],
  }),
)

export type PartitionMetadata = v.InferOutput<typeof PartitionMetadataSchema>

export const TopicMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(v.string(), v.description('Name of the topic.')),
      configs: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Per-topic configuration overrides.'),
      ),
      partitions: v.pipe(
        v.array(PartitionMetadataSchema),
        v.description('List of partition metadata for the topic.'),
      ),
    }),
  ),
  v.description('Metadata information about a Kafka topic.'),
  v.metadata({
    examples: [
      {
        name: 'topic',
        offset: 2,
        configs: { 'cleanup.policy': 'compact' },
        partitions: [
          {
            partition: 1,
            leader: 1,
            replicas: [
              { broker: 1, leader: true, in_sync: true },
              { broker: 2, leader: false, in_sync: true },
            ],
          },
          {
            partition: 2,
            leader: 2,
            replicas: [
              { broker: 1, leader: false, in_sync: true },
              { broker: 2, leader: true, in_sync: true },
            ],
          },
        ],
      },
    ],
  }),
)

export type TopicMetadata = v.InferOutput<typeof TopicMetadataSchema>

export const BridgeInfoSchema = v.pipe(
  v.partial(
    v.object({
      bridge_version: v.pipe(v.string(), v.description('Version of the Strimzi Kafka Bridge.')),
    }),
  ),
  v.description('Information about HTTP Bridge instance.'),
  v.metadata({ examples: [{ bridge_version: '0.16.0' }] }),
)

export type BridgeInfo = v.InferOutput<typeof BridgeInfoSchema>

export const NewTopicSchema = v.pipe(
  v.strictObject({
    topic_name: v.pipe(v.string(), v.description('Name of the topic to create.')),
    partitions_count: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The number of partitions for the topic. If not specified, the broker default is used.',
        ),
      ),
    ),
    replication_factor: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The number of replicas for each partition. If not specified, the broker default is used.',
        ),
      ),
    ),
  }),
  v.description('Specification for creating a new Kafka topic.'),
  v.metadata({
    examples: [{ topic_name: 'my-topic', partitions_count: 3, replication_factor: 2 }],
  }),
)

export type NewTopic = v.InferOutput<typeof NewTopicSchema>

export const postConsumersGroupidHandler = defineHandler({
  param: v.object({ groupid: v.string() }),
  json: ConsumerSchema,
  response: CreatedConsumerSchema,
})

export const postConsumersGroupidInstancesNamePositionsBeginningHandler = defineHandler({
  param: v.object({ groupid: v.string(), name: v.string() }),
  json: PartitionsSchema,
})

export const postConsumersGroupidInstancesNamePositionsEndHandler = defineHandler({
  param: v.object({ groupid: v.string(), name: v.string() }),
  json: PartitionsSchema,
})

export const getConsumersGroupidInstancesNameSubscriptionHandler = defineHandler({
  param: v.object({ groupid: v.string(), name: v.string() }),
  response: SubscribedTopicListSchema,
})

export const postConsumersGroupidInstancesNameSubscriptionHandler = defineHandler({
  param: v.object({ groupid: v.string(), name: v.string() }),
  json: TopicsSchema,
})

export const deleteConsumersGroupidInstancesNameSubscriptionHandler = defineHandler({
  param: v.object({ groupid: v.string(), name: v.string() }),
})

export const postConsumersGroupidInstancesNamePositionsHandler = defineHandler({
  param: v.object({ groupid: v.string(), name: v.string() }),
  json: OffsetCommitSeekListSchema,
})

export const postConsumersGroupidInstancesNameAssignmentsHandler = defineHandler({
  param: v.object({ groupid: v.string(), name: v.string() }),
  json: PartitionsSchema,
})

export const getConsumersGroupidInstancesNameRecordsHandler = defineHandler({
  param: v.object({ groupid: v.string(), name: v.string() }),
  query: v.partial(
    v.object({
      timeout: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      max_bytes: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ConsumerRecordListSchema,
})

export const deleteConsumersGroupidInstancesNameHandler = defineHandler({
  param: v.object({ groupid: v.string(), name: v.string() }),
})

export const postConsumersGroupidInstancesNameOffsetsHandler = defineHandler({
  param: v.object({ groupid: v.string(), name: v.string() }),
  json: OffsetCommitSeekListSchema,
})

export const getTopicsHandler = defineHandler({ response: v.array(v.string()) })

export const getTopicsTopicnameHandler = defineHandler({
  param: v.object({ topicname: v.string() }),
  response: TopicMetadataSchema,
})

export const postTopicsTopicnameHandler = defineHandler({
  param: v.object({ topicname: v.string() }),
  query: v.partial(
    v.object({
      async: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ProducerRecordListSchema,
  response: OffsetRecordSentListSchema,
})

export const getTopicsTopicnamePartitionsHandler = defineHandler({
  param: v.object({ topicname: v.string() }),
  response: v.array(PartitionMetadataSchema),
})

export const getTopicsTopicnamePartitionsPartitionidHandler = defineHandler({
  param: v.object({
    topicname: v.string(),
    partitionid: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  }),
  response: PartitionMetadataSchema,
})

export const postTopicsTopicnamePartitionsPartitionidHandler = defineHandler({
  param: v.object({
    topicname: v.string(),
    partitionid: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  }),
  query: v.partial(
    v.object({
      async: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ProducerRecordToPartitionListSchema,
  response: OffsetRecordSentListSchema,
})

export const getTopicsTopicnamePartitionsPartitionidOffsetsHandler = defineHandler({
  param: v.object({
    topicname: v.string(),
    partitionid: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  }),
  response: OffsetsSummarySchema,
})

export const postAdminTopicsHandler = defineHandler({ json: NewTopicSchema })

export const getHealthyHandler = defineHandler({})

export const getReadyHandler = defineHandler({})

export const getOpenapiHandler = defineHandler({ response: v.string() })

export const getOpenapiV3Handler = defineHandler({ response: v.string() })

export const getMetricsHandler = defineHandler({})

export const getHandler = defineHandler({ response: BridgeInfoSchema })

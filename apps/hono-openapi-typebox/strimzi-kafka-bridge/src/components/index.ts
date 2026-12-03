import { Type, type Static } from 'typebox'

export const KafkaHeaderSchema = Type.Object(
  {
    key: Type.String({ description: 'Header key name.' }),
    value: Type.String({ description: 'The header value in binary format, encoded as Base64.' }),
  },
  {
    ref: 'KafkaHeader',
    description: 'A Kafka record header containing a key-value pair.',
    examples: [{ key: 'key1', value: 'dmFsdWUx' }],
  },
)

export type KafkaHeader = Static<typeof KafkaHeaderSchema>

export const KafkaHeaderListSchema = Type.Array(KafkaHeaderSchema, {
  ref: 'KafkaHeaderList',
  description: 'List of Kafka record headers.',
  examples: [
    [
      { key: 'key1', value: 'dmFsdWUx' },
      { key: 'key2', value: 'dmFsdWUy' },
    ],
  ],
})

export type KafkaHeaderList = Static<typeof KafkaHeaderListSchema>

export const RecordKeySchema = Type.Union(
  [
    Type.Array(Type.Any(), { description: 'Array representation of the key.' }),
    Type.Object({}, { description: 'JSON object representation of the key.' }),
    Type.String({
      description: 'String representation of the key (text or base64-encoded binary).',
    }),
  ],
  {
    ref: 'RecordKey',
    description:
      'Key representation for a record. It can be an array, a JSON object, or a string depending on the content type.',
  },
)

export type RecordKey = Static<typeof RecordKeySchema>

export const RecordValueSchema = Type.Union(
  [
    Type.Array(Type.Any(), { description: 'Array representation of the value.' }),
    Type.Object({}, { description: 'JSON object representation of the value.' }),
    Type.String({
      description: 'String representation of the value (text or base64-encoded binary).',
    }),
    Type.Null({ description: 'Null value (tombstone record).' }),
  ],
  {
    ref: 'RecordValue',
    description:
      'Value representation for a record. It can be an array, a JSON object, a string, or null depending on the content type.',
  },
)

export type RecordValue = Static<typeof RecordValueSchema>

export const ConsumerRecordSchema = Type.Object(
  {
    topic: Type.Optional(
      Type.String({ description: 'Topic name from which the record was consumed.' }),
    ),
    key: Type.Optional(RecordKeySchema),
    value: Type.Optional(RecordValueSchema),
    partition: Type.Optional(
      Type.Integer({ description: 'Partition number from which the record was consumed.' }),
    ),
    offset: Type.Optional(Type.Integer({ description: 'Offset of the record in the partition.' })),
    timestamp: Type.Optional(
      Type.Integer({ description: 'The record timestamp, in milliseconds since the Unix epoch.' }),
    ),
    headers: Type.Optional(KafkaHeaderListSchema),
  },
  {
    ref: 'ConsumerRecord',
    description: 'A record consumed from a Kafka topic.',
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
  },
)

export type ConsumerRecord = Static<typeof ConsumerRecordSchema>

export const ConsumerRecordListSchema = Type.Array(ConsumerRecordSchema, {
  ref: 'ConsumerRecordList',
  description: 'List of records consumed from Kafka topics.',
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
})

export type ConsumerRecordList = Static<typeof ConsumerRecordListSchema>

export const CreatedConsumerSchema = Type.Object(
  {
    instance_id: Type.Optional(
      Type.String({ description: 'Unique ID for the consumer instance in the group.' }),
    ),
    base_uri: Type.Optional(
      Type.String({
        description:
          'Base URI used to construct URIs for subsequent requests against this consumer instance.',
      }),
    ),
  },
  {
    ref: 'CreatedConsumer',
    description: 'Response containing details of a newly created consumer instance.',
    examples: [
      {
        instance_id: 'my-consumer',
        base_uri: 'http://localhost:8080/consumers/my-group/instances/my-consumer',
      },
    ],
  },
)

export type CreatedConsumer = Static<typeof CreatedConsumerSchema>

export const OffsetRecordSentSchema = Type.Object(
  {
    partition: Type.Optional(
      Type.Integer({ description: 'Partition to which the record was sent.' }),
    ),
    offset: Type.Optional(Type.Integer({ description: 'Offset of the record in the partition.' })),
  },
  {
    ref: 'OffsetRecordSent',
    description: 'Offset information for a successfully sent record.',
    examples: [{ partition: 31, offset: 86 }],
  },
)

export type OffsetRecordSent = Static<typeof OffsetRecordSentSchema>

export const ErrorSchema = Type.Object(
  {
    error_code: Type.Optional(
      Type.Integer({ description: 'HTTP status code or Kafka error code.' }),
    ),
    message: Type.Optional(Type.String({ description: 'Detailed error message.' })),
    validation_errors: Type.Optional(
      Type.Array(Type.String(), { description: 'List of validation errors (if applicable).' }),
    ),
  },
  {
    ref: 'Error',
    description: 'Error response returned by the HTTP Bridge.',
    examples: [{ error_code: 404, message: 'resource not found' }],
  },
)

export type Error = Static<typeof ErrorSchema>

export const OffsetRecordSentListSchema = Type.Object(
  {
    offsets: Type.Optional(
      Type.Array(Type.Union([OffsetRecordSentSchema, ErrorSchema]), {
        description: 'Array of offset information or errors for each record sent.',
      }),
    ),
  },
  {
    ref: 'OffsetRecordSentList',
    description:
      'List of offset information for sent records, which might include errors for individual records.',
    examples: [
      {
        offsets: [
          { partition: 92, offset: 98 },
          { error_code: 404, message: 'Topic my-topic not present in metadata after 60000 ms.' },
          { partition: 65, offset: 91 },
        ],
      },
    ],
  },
)

export type OffsetRecordSentList = Static<typeof OffsetRecordSentListSchema>

export const OffsetsSummarySchema = Type.Object(
  {
    beginning_offset: Type.Optional(
      Type.Integer({ description: 'Earliest available offset in the partition.' }),
    ),
    end_offset: Type.Optional(
      Type.Integer({
        description: 'Latest offset in the partition (offset of the next message to be appended).',
      }),
    ),
  },
  {
    ref: 'OffsetsSummary',
    description: 'Summary of offset positions for a topic partition.',
    examples: [{ beginning_offset: 10, end_offset: 50 }],
  },
)

export type OffsetsSummary = Static<typeof OffsetsSummarySchema>

export const ConsumerSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The unique name for the consumer instance. The name is unique within the scope of the consumer group. The name is used in URLs. If a name is not specified, a randomly generated name is assigned.',
      }),
    ),
    format: Type.Optional(
      Type.String({
        description:
          'The allowable message format for the consumer, which can be `binary` (default) or `json`. The messages are converted into a JSON format.',
      }),
    ),
    'auto.offset.reset': Type.Optional(
      Type.String({
        description:
          'Resets the offset position for the consumer. If set to `latest` (default), messages are read from the latest offset. If set to `earliest`, messages are read from the first offset.',
      }),
    ),
    'fetch.min.bytes': Type.Optional(
      Type.Integer({
        description:
          'Sets the minimum amount of data, in bytes, for the consumer to receive. The broker waits until the data to send exceeds this amount. Default is `1` byte.',
      }),
    ),
    'consumer.request.timeout.ms': Type.Optional(
      Type.Integer({
        description:
          'Sets the maximum amount of time, in milliseconds, for the consumer to wait for messages for a request. If the timeout period is reached without a response, an error is returned. Default is `30000` (30 seconds).',
      }),
    ),
    'enable.auto.commit': Type.Optional(
      Type.Boolean({
        description:
          'If set to `true` (default), message offsets are committed automatically for the consumer. If set to `false`, message offsets must be committed manually.',
      }),
    ),
    'isolation.level': Type.Optional(
      Type.String({
        description:
          'If set to `read_uncommitted` (default), all transaction records are retrieved, indpendent of any transaction outcome. If set to `read_committed`, the records from committed transactions are retrieved.',
      }),
    ),
  },
  {
    ref: 'Consumer',
    additionalProperties: false,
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
  },
)

export type Consumer = Static<typeof ConsumerSchema>

export const OffsetCommitSeekSchema = Type.Object(
  {
    topic: Type.String({ description: 'Topic name.' }),
    partition: Type.Integer({ description: 'Partition number.' }),
    offset: Type.Integer({ description: 'Offset position in the partition.' }),
  },
  {
    ref: 'OffsetCommitSeek',
    additionalProperties: false,
    description:
      'Offset position for committing or seeking to a specific offset in a topic partition.',
    examples: [{ topic: 'topic', partition: 43, offset: 92 }],
  },
)

export type OffsetCommitSeek = Static<typeof OffsetCommitSeekSchema>

export const OffsetCommitSeekListSchema = Type.Object(
  {
    offsets: Type.Optional(
      Type.Array(OffsetCommitSeekSchema, {
        description: 'Array of offset positions for topic partitions.',
      }),
    ),
  },
  {
    ref: 'OffsetCommitSeekList',
    additionalProperties: false,
    description:
      'List of offset positions for committing or seeking across multiple topic partitions.',
    examples: [
      {
        offsets: [
          { topic: 'topic', partition: 0, offset: 15 },
          { topic: 'topic', partition: 1, offset: 42 },
        ],
      },
    ],
  },
)

export type OffsetCommitSeekList = Static<typeof OffsetCommitSeekListSchema>

export const PartitionSchema = Type.Object(
  {
    topic: Type.Optional(Type.String({ description: 'Topic name' })),
    partition: Type.Optional(Type.Integer({ description: 'Partition number' })),
  },
  { ref: 'Partition', additionalProperties: false, description: 'A topic partition identifier.' },
)

export type Partition = Static<typeof PartitionSchema>

export const PartitionsSchema = Type.Object(
  {
    partitions: Type.Optional(
      Type.Array(PartitionSchema, { description: 'Array of topic partition identifiers.' }),
    ),
  },
  {
    ref: 'Partitions',
    additionalProperties: false,
    description: 'List of topic partitions for assignment to a consumer.',
    examples: [
      {
        partitions: [
          { topic: 'topic', partition: 0 },
          { topic: 'topic', partition: 1 },
        ],
      },
    ],
  },
)

export type Partitions = Static<typeof PartitionsSchema>

export const ProducerRecordSchema = Type.Object(
  {
    value: RecordValueSchema,
    key: Type.Optional(RecordKeySchema),
    partition: Type.Optional(
      Type.Integer({
        description:
          'The target partition for the record. If not specified, the partitioner determines the partition.',
      }),
    ),
    timestamp: Type.Optional(
      Type.Integer({
        description:
          'The record timestamp, in milliseconds since the Unix epoch. If not specified, the current time is used.',
      }),
    ),
    headers: Type.Optional(KafkaHeaderListSchema),
  },
  {
    ref: 'ProducerRecord',
    additionalProperties: false,
    description: 'A record to be sent to a Kafka topic.',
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
  },
)

export type ProducerRecord = Static<typeof ProducerRecordSchema>

export const ProducerRecordListSchema = Type.Object(
  {
    records: Type.Optional(
      Type.Array(ProducerRecordSchema, { description: 'Array of records to send.' }),
    ),
  },
  {
    ref: 'ProducerRecordList',
    additionalProperties: false,
    description: 'List of records to be sent to a Kafka topic.',
    examples: [
      {
        records: [
          { key: 'key1', value: 'value1' },
          { value: 'value2', partition: 1 },
          { value: 'value3' },
        ],
      },
    ],
  },
)

export type ProducerRecordList = Static<typeof ProducerRecordListSchema>

export const ProducerRecordToPartitionSchema = Type.Object(
  {
    value: RecordValueSchema,
    key: Type.Optional(RecordKeySchema),
    headers: Type.Optional(KafkaHeaderListSchema),
  },
  {
    ref: 'ProducerRecordToPartition',
    additionalProperties: false,
    description: 'A record to be sent to a specific Kafka topic partition.',
    examples: [{ value: { v: 128 }, key: { k: 'key' } }],
  },
)

export type ProducerRecordToPartition = Static<typeof ProducerRecordToPartitionSchema>

export const ProducerRecordToPartitionListSchema = Type.Object(
  {
    records: Type.Optional(
      Type.Array(ProducerRecordToPartitionSchema, {
        description: 'Array of records to send to the partition.',
      }),
    ),
  },
  {
    ref: 'ProducerRecordToPartitionList',
    additionalProperties: false,
    description: 'List of records to be sent to a specific Kafka topic partition.',
    examples: [{ records: [{ key: 'key1', value: 'value1' }, { value: 'value2' }] }],
  },
)

export type ProducerRecordToPartitionList = Static<typeof ProducerRecordToPartitionListSchema>

export const TopicsSchema = Type.Object(
  {
    topics: Type.Optional(
      Type.Array(Type.String(), { description: 'List of topic names to subscribe to.' }),
    ),
    topic_pattern: Type.Optional(
      Type.String({ description: 'A regex topic pattern for matching multiple topics.' }),
    ),
  },
  {
    ref: 'Topics',
    additionalProperties: false,
    description:
      'Topic subscription specification using either a list of topic names or a regex pattern.',
    examples: [{ topics: ['topic1', 'topic2'] }],
  },
)

export type Topics = Static<typeof TopicsSchema>

export const AssignedTopicPartitionsSchema = Type.Record(
  Type.String(),
  Type.Array(Type.Integer(), { description: 'Array of partition numbers for the topic.' }),
  {
    ref: 'AssignedTopicPartitions',
    description: 'Map of topic names to their assigned partition numbers.',
    examples: [{ 'my-topic1': [1, 2, 3] }],
  },
)

export type AssignedTopicPartitions = Static<typeof AssignedTopicPartitionsSchema>

export const SubscribedTopicListSchema = Type.Object(
  {
    topics: Type.Optional(TopicsSchema),
    partitions: Type.Optional(
      Type.Array(AssignedTopicPartitionsSchema, {
        description: 'List of assigned topic partitions.',
      }),
    ),
  },
  {
    ref: 'SubscribedTopicList',
    description: 'List of topics and partitions to which a consumer is subscribed or assigned.',
    examples: [
      {
        topics: ['my-topic1', 'my-topic2'],
        partitions: [{ 'my-topic1': [1, 2, 3] }, { 'my-topic2': [1] }],
      },
    ],
  },
)

export type SubscribedTopicList = Static<typeof SubscribedTopicListSchema>

export const ReplicaSchema = Type.Object(
  {
    broker: Type.Optional(Type.Integer({ description: 'Broker ID hosting this replica.' })),
    leader: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the replica is the partition leader.' }),
    ),
    in_sync: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the replica is in-sync with the leader.' }),
    ),
  },
  {
    ref: 'Replica',
    additionalProperties: false,
    description: 'Information about a partition replica.',
    examples: [{ broker: 1, leader: true, in_sync: true }],
  },
)

export type Replica = Static<typeof ReplicaSchema>

export const PartitionMetadataSchema = Type.Object(
  {
    partition: Type.Optional(Type.Integer({ description: 'Partition number' })),
    leader: Type.Optional(Type.Integer({ description: 'Broker ID of the partition leader.' })),
    replicas: Type.Optional(
      Type.Array(ReplicaSchema, { description: 'List of replica information for the partition.' }),
    ),
  },
  {
    ref: 'PartitionMetadata',
    additionalProperties: false,
    description: 'Metadata information about a topic partition.',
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
  },
)

export type PartitionMetadata = Static<typeof PartitionMetadataSchema>

export const TopicMetadataSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the topic.' })),
    configs: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Per-topic configuration overrides.',
      }),
    ),
    partitions: Type.Optional(
      Type.Array(PartitionMetadataSchema, {
        description: 'List of partition metadata for the topic.',
      }),
    ),
  },
  {
    ref: 'TopicMetadata',
    additionalProperties: false,
    description: 'Metadata information about a Kafka topic.',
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
  },
)

export type TopicMetadata = Static<typeof TopicMetadataSchema>

export const BridgeInfoSchema = Type.Object(
  {
    bridge_version: Type.Optional(
      Type.String({ description: 'Version of the Strimzi Kafka Bridge.' }),
    ),
  },
  {
    ref: 'BridgeInfo',
    description: 'Information about HTTP Bridge instance.',
    examples: [{ bridge_version: '0.16.0' }],
  },
)

export type BridgeInfo = Static<typeof BridgeInfoSchema>

export const NewTopicSchema = Type.Object(
  {
    topic_name: Type.String({ description: 'Name of the topic to create.' }),
    partitions_count: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of partitions for the topic. If not specified, the broker default is used.',
        }),
        Type.Null(),
      ]),
    ),
    replication_factor: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of replicas for each partition. If not specified, the broker default is used.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'NewTopic',
    additionalProperties: false,
    description: 'Specification for creating a new Kafka topic.',
    examples: [{ topic_name: 'my-topic', partitions_count: 3, replication_factor: 2 }],
  },
)

export type NewTopic = Static<typeof NewTopicSchema>

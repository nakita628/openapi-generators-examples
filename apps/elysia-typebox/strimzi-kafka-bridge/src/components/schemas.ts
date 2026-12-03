import { t } from 'elysia'

export const KafkaHeaderSchema = t.Object(
  {
    key: t.String({ description: 'Header key name.' }),
    value: t.String({
      format: 'byte',
      description: 'The header value in binary format, encoded as Base64.',
    }),
  },
  {
    example: { key: 'key1', value: 'dmFsdWUx' },
    title: 'KafkaHeader',
    description: 'A Kafka record header containing a key-value pair.',
  },
)

export const KafkaHeaderListSchema = t.Array(KafkaHeaderSchema, {
  example: [
    { key: 'key1', value: 'dmFsdWUx' },
    { key: 'key2', value: 'dmFsdWUy' },
  ],
  title: 'KafkaHeaderList',
  description: 'List of Kafka record headers.',
})

export const RecordKeySchema = t.Union(
  [
    t.Array(t.Unknown(), { description: 'Array representation of the key.' }),
    t.Object({}, { description: 'JSON object representation of the key.' }),
    t.String({ description: 'String representation of the key (text or base64-encoded binary).' }),
  ],
  {
    title: 'RecordKey',
    description:
      'Key representation for a record. It can be an array, a JSON object, or a string depending on the content type.',
  },
)

export const RecordValueSchema = t.Union(
  [
    t.Array(t.Unknown(), { description: 'Array representation of the value.' }),
    t.Object({}, { description: 'JSON object representation of the value.' }),
    t.String({
      description: 'String representation of the value (text or base64-encoded binary).',
    }),
    t.Null(),
  ],
  {
    title: 'RecordValue',
    description:
      'Value representation for a record. It can be an array, a JSON object, a string, or null depending on the content type.',
  },
)

export const ConsumerRecordSchema = t.Object(
  {
    topic: t.Optional(t.String({ description: 'Topic name from which the record was consumed.' })),
    key: t.Optional(RecordKeySchema),
    value: t.Optional(RecordValueSchema),
    partition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Partition number from which the record was consumed.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Offset of the record in the partition.',
      }),
    ),
    timestamp: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The record timestamp, in milliseconds since the Unix epoch.',
      }),
    ),
    headers: t.Optional(KafkaHeaderListSchema),
  },
  {
    example: {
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
    title: 'ConsumerRecord',
    description: 'A record consumed from a Kafka topic.',
  },
)

export const ConsumerRecordListSchema = t.Array(ConsumerRecordSchema, {
  example: [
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
  title: 'ConsumerRecordList',
  description: 'List of records consumed from Kafka topics.',
})

export const CreatedConsumerSchema = t.Object(
  {
    instance_id: t.Optional(
      t.String({ description: 'Unique ID for the consumer instance in the group.' }),
    ),
    base_uri: t.Optional(
      t.String({
        description:
          'Base URI used to construct URIs for subsequent requests against this consumer instance.',
      }),
    ),
  },
  {
    example: {
      instance_id: 'my-consumer',
      base_uri: 'http://localhost:8080/consumers/my-group/instances/my-consumer',
    },
    title: 'CreatedConsumer',
    description: 'Response containing details of a newly created consumer instance.',
  },
)

export const OffsetRecordSentSchema = t.Object(
  {
    partition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Partition to which the record was sent.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Offset of the record in the partition.',
      }),
    ),
  },
  {
    example: { partition: 31, offset: 86 },
    title: 'OffsetRecordSent',
    description: 'Offset information for a successfully sent record.',
  },
)

export const ErrorSchema = t.Object(
  {
    error_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'HTTP status code or Kafka error code.',
      }),
    ),
    message: t.Optional(t.String({ description: 'Detailed error message.' })),
    validation_errors: t.Optional(
      t.Array(t.String(), { description: 'List of validation errors (if applicable).' }),
    ),
  },
  {
    example: { error_code: 404, message: 'resource not found' },
    title: 'Error',
    description: 'Error response returned by the HTTP Bridge.',
  },
)

export const OffsetRecordSentListSchema = t.Object(
  {
    offsets: t.Optional(
      t.Array(t.Union([OffsetRecordSentSchema, ErrorSchema]), {
        description: 'Array of offset information or errors for each record sent.',
      }),
    ),
  },
  {
    example: {
      offsets: [
        { partition: 92, offset: 98 },
        { error_code: 404, message: 'Topic my-topic not present in metadata after 60000 ms.' },
        { partition: 65, offset: 91 },
      ],
    },
    title: 'OffsetRecordSentList',
    description:
      'List of offset information for sent records, which might include errors for individual records.',
  },
)

export const OffsetsSummarySchema = t.Object(
  {
    beginning_offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Earliest available offset in the partition.',
      }),
    ),
    end_offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Latest offset in the partition (offset of the next message to be appended).',
      }),
    ),
  },
  {
    example: { beginning_offset: 10, end_offset: 50 },
    title: 'OffsetsSummary',
    description: 'Summary of offset positions for a topic partition.',
  },
)

export const ConsumerSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The unique name for the consumer instance. The name is unique within the scope of the consumer group. The name is used in URLs. If a name is not specified, a randomly generated name is assigned.',
      }),
    ),
    format: t.Optional(
      t.String({
        description:
          'The allowable message format for the consumer, which can be `binary` (default) or `json`. The messages are converted into a JSON format.',
      }),
    ),
    'auto.offset.reset': t.Optional(
      t.String({
        description:
          'Resets the offset position for the consumer. If set to `latest` (default), messages are read from the latest offset. If set to `earliest`, messages are read from the first offset.',
      }),
    ),
    'fetch.min.bytes': t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Sets the minimum amount of data, in bytes, for the consumer to receive. The broker waits until the data to send exceeds this amount. Default is `1` byte.',
      }),
    ),
    'consumer.request.timeout.ms': t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Sets the maximum amount of time, in milliseconds, for the consumer to wait for messages for a request. If the timeout period is reached without a response, an error is returned. Default is `30000` (30 seconds).',
      }),
    ),
    'enable.auto.commit': t.Optional(
      t.Boolean({
        description:
          'If set to `true` (default), message offsets are committed automatically for the consumer. If set to `false`, message offsets must be committed manually.',
      }),
    ),
    'isolation.level': t.Optional(
      t.String({
        description:
          'If set to `read_uncommitted` (default), all transaction records are retrieved, indpendent of any transaction outcome. If set to `read_committed`, the records from committed transactions are retrieved.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      name: 'consumer1',
      format: 'binary',
      'auto.offset.reset': 'earliest',
      'enable.auto.commit': false,
      'fetch.min.bytes': 512,
      'consumer.request.timeout.ms': 30000,
      'isolation.level': 'read_committed',
    },
    title: 'Consumer',
  },
)

export const OffsetCommitSeekSchema = t.Object(
  {
    topic: t.String({ description: 'Topic name.' }),
    partition: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Partition number.',
    }),
    offset: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Offset position in the partition.',
    }),
  },
  {
    additionalProperties: false,
    example: { topic: 'topic', partition: 43, offset: 92 },
    title: 'OffsetCommitSeek',
    description:
      'Offset position for committing or seeking to a specific offset in a topic partition.',
  },
)

export const OffsetCommitSeekListSchema = t.Object(
  {
    offsets: t.Optional(
      t.Array(OffsetCommitSeekSchema, {
        description: 'Array of offset positions for topic partitions.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      offsets: [
        { topic: 'topic', partition: 0, offset: 15 },
        { topic: 'topic', partition: 1, offset: 42 },
      ],
    },
    title: 'OffsetCommitSeekList',
    description:
      'List of offset positions for committing or seeking across multiple topic partitions.',
  },
)

export const PartitionSchema = t.Object(
  {
    topic: t.Optional(t.String({ description: 'Topic name' })),
    partition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Partition number',
      }),
    ),
  },
  { additionalProperties: false, title: 'Partition', description: 'A topic partition identifier.' },
)

export const PartitionsSchema = t.Object(
  {
    partitions: t.Optional(
      t.Array(PartitionSchema, { description: 'Array of topic partition identifiers.' }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      partitions: [
        { topic: 'topic', partition: 0 },
        { topic: 'topic', partition: 1 },
      ],
    },
    title: 'Partitions',
    description: 'List of topic partitions for assignment to a consumer.',
  },
)

export const ProducerRecordSchema = t.Object(
  {
    value: RecordValueSchema,
    key: t.Optional(RecordKeySchema),
    partition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The target partition for the record. If not specified, the partitioner determines the partition.',
      }),
    ),
    timestamp: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The record timestamp, in milliseconds since the Unix epoch. If not specified, the current time is used.',
      }),
    ),
    headers: t.Optional(KafkaHeaderListSchema),
  },
  {
    additionalProperties: false,
    example: {
      key: 'key1',
      partition: 0,
      timestamp: 1591897790000,
      value: 'value1',
      headers: [
        { key: 'key1', value: 'dmFsdWUx' },
        { key: 'key2', value: 'dmFsdWUy' },
      ],
    },
    title: 'ProducerRecord',
    description: 'A record to be sent to a Kafka topic.',
  },
)

export const ProducerRecordListSchema = t.Object(
  {
    records: t.Optional(
      t.Array(ProducerRecordSchema, { description: 'Array of records to send.' }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      records: [
        { key: 'key1', value: 'value1' },
        { value: 'value2', partition: 1 },
        { value: 'value3' },
      ],
    },
    title: 'ProducerRecordList',
    description: 'List of records to be sent to a Kafka topic.',
  },
)

export const ProducerRecordToPartitionSchema = t.Object(
  {
    value: RecordValueSchema,
    key: t.Optional(RecordKeySchema),
    headers: t.Optional(KafkaHeaderListSchema),
  },
  {
    additionalProperties: false,
    example: { value: { v: 128 }, key: { k: 'key' } },
    title: 'ProducerRecordToPartition',
    description: 'A record to be sent to a specific Kafka topic partition.',
  },
)

export const ProducerRecordToPartitionListSchema = t.Object(
  {
    records: t.Optional(
      t.Array(ProducerRecordToPartitionSchema, {
        description: 'Array of records to send to the partition.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { records: [{ key: 'key1', value: 'value1' }, { value: 'value2' }] },
    title: 'ProducerRecordToPartitionList',
    description: 'List of records to be sent to a specific Kafka topic partition.',
  },
)

export const TopicsSchema = t.Object(
  {
    topics: t.Optional(
      t.Array(t.String(), { description: 'List of topic names to subscribe to.' }),
    ),
    topic_pattern: t.Optional(
      t.String({ description: 'A regex topic pattern for matching multiple topics.' }),
    ),
  },
  {
    additionalProperties: false,
    example: { topics: ['topic1', 'topic2'] },
    title: 'Topics',
    description:
      'Topic subscription specification using either a list of topic names or a regex pattern.',
  },
)

export const AssignedTopicPartitionsSchema = t.Record(
  t.String(),
  t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
    description: 'Array of partition numbers for the topic.',
  }),
  {
    example: { 'my-topic1': [1, 2, 3] },
    title: 'AssignedTopicPartitions',
    description: 'Map of topic names to their assigned partition numbers.',
  },
)

export const SubscribedTopicListSchema = t.Object(
  {
    topics: t.Optional(TopicsSchema),
    partitions: t.Optional(
      t.Array(AssignedTopicPartitionsSchema, { description: 'List of assigned topic partitions.' }),
    ),
  },
  {
    example: {
      topics: ['my-topic1', 'my-topic2'],
      partitions: [{ 'my-topic1': [1, 2, 3] }, { 'my-topic2': [1] }],
    },
    title: 'SubscribedTopicList',
    description: 'List of topics and partitions to which a consumer is subscribed or assigned.',
  },
)

export const ReplicaSchema = t.Object(
  {
    broker: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Broker ID hosting this replica.',
      }),
    ),
    leader: t.Optional(
      t.Boolean({ description: 'Indicates whether the replica is the partition leader.' }),
    ),
    in_sync: t.Optional(
      t.Boolean({ description: 'Indicates whether the replica is in-sync with the leader.' }),
    ),
  },
  {
    additionalProperties: false,
    example: { broker: 1, leader: true, in_sync: true },
    title: 'Replica',
    description: 'Information about a partition replica.',
  },
)

export const PartitionMetadataSchema = t.Object(
  {
    partition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Partition number',
      }),
    ),
    leader: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Broker ID of the partition leader.',
      }),
    ),
    replicas: t.Optional(
      t.Array(ReplicaSchema, { description: 'List of replica information for the partition.' }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      partition: 1,
      leader: 1,
      replicas: [
        { broker: 1, leader: true, in_sync: true },
        { broker: 2, leader: false, in_sync: true },
      ],
    },
    title: 'PartitionMetadata',
    description: 'Metadata information about a topic partition.',
  },
)

export const TopicMetadataSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the topic.' })),
    configs: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Per-topic configuration overrides.' }),
    ),
    partitions: t.Optional(
      t.Array(PartitionMetadataSchema, {
        description: 'List of partition metadata for the topic.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
    title: 'TopicMetadata',
    description: 'Metadata information about a Kafka topic.',
  },
)

export const BridgeInfoSchema = t.Object(
  { bridge_version: t.Optional(t.String({ description: 'Version of the Strimzi Kafka Bridge.' })) },
  {
    example: { bridge_version: '0.16.0' },
    title: 'BridgeInfo',
    description: 'Information about HTTP Bridge instance.',
  },
)

export const NewTopicSchema = t.Object(
  {
    topic_name: t.String({ description: 'Name of the topic to create.' }),
    partitions_count: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of partitions for the topic. If not specified, the broker default is used.',
        }),
        t.Null(),
      ]),
    ),
    replication_factor: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of replicas for each partition. If not specified, the broker default is used.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    example: { topic_name: 'my-topic', partitions_count: 3, replication_factor: 2 },
    title: 'NewTopic',
    description: 'Specification for creating a new Kafka topic.',
  },
)

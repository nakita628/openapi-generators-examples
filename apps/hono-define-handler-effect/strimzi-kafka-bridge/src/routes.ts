import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const KafkaHeaderSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Header key name.' }),
  value: Schema.String.annotate({
    description: 'The header value in binary format, encoded as Base64.',
  }),
}).annotate({
  description: 'A Kafka record header containing a key-value pair.',
  jsonSchemaExamples: [{ key: 'key1', value: 'dmFsdWUx' }],
})

export type KafkaHeader = Schema.Schema.Type<typeof KafkaHeaderSchema>

export const KafkaHeaderListSchema = Schema.Array(KafkaHeaderSchema).annotate({
  description: 'List of Kafka record headers.',
  jsonSchemaExamples: [
    [
      { key: 'key1', value: 'dmFsdWUx' },
      { key: 'key2', value: 'dmFsdWUy' },
    ],
  ],
})

export type KafkaHeaderList = Schema.Schema.Type<typeof KafkaHeaderListSchema>

export const RecordKeySchema = Schema.Union([
  Schema.Array(Schema.Unknown).annotate({ description: 'Array representation of the key.' }),
  Schema.Struct({}).annotate({ description: 'JSON object representation of the key.' }),
  Schema.String.annotate({
    description: 'String representation of the key (text or base64-encoded binary).',
  }),
]).annotate({
  description:
    'Key representation for a record. It can be an array, a JSON object, or a string depending on the content type.',
})

export type RecordKey = Schema.Schema.Type<typeof RecordKeySchema>

export const RecordValueSchema = Schema.Union([
  Schema.Array(Schema.Unknown).annotate({ description: 'Array representation of the value.' }),
  Schema.Struct({}).annotate({ description: 'JSON object representation of the value.' }),
  Schema.String.annotate({
    description: 'String representation of the value (text or base64-encoded binary).',
  }),
  Schema.Null.annotate({ description: 'Null value (tombstone record).' }),
]).annotate({
  description:
    'Value representation for a record. It can be an array, a JSON object, a string, or null depending on the content type.',
})

export type RecordValue = Schema.Schema.Type<typeof RecordValueSchema>

export const ConsumerRecordSchema = Schema.Struct({
  topic: Schema.optionalKey(
    Schema.String.annotate({ description: 'Topic name from which the record was consumed.' }),
  ),
  key: Schema.optionalKey(RecordKeySchema),
  value: Schema.optionalKey(RecordValueSchema),
  partition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Partition number from which the record was consumed.',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Offset of the record in the partition.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The record timestamp, in milliseconds since the Unix epoch.' }),
  ),
  headers: Schema.optionalKey(KafkaHeaderListSchema),
}).annotate({
  description: 'A record consumed from a Kafka topic.',
  jsonSchemaExamples: [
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
})

export type ConsumerRecord = Schema.Schema.Type<typeof ConsumerRecordSchema>

export const ConsumerRecordListSchema = Schema.Array(ConsumerRecordSchema).annotate({
  description: 'List of records consumed from Kafka topics.',
  jsonSchemaExamples: [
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

export type ConsumerRecordList = Schema.Schema.Type<typeof ConsumerRecordListSchema>

export const CreatedConsumerSchema = Schema.Struct({
  instance_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique ID for the consumer instance in the group.' }),
  ),
  base_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base URI used to construct URIs for subsequent requests against this consumer instance.',
    }),
  ),
}).annotate({
  description: 'Response containing details of a newly created consumer instance.',
  jsonSchemaExamples: [
    {
      instance_id: 'my-consumer',
      base_uri: 'http://localhost:8080/consumers/my-group/instances/my-consumer',
    },
  ],
})

export type CreatedConsumer = Schema.Schema.Type<typeof CreatedConsumerSchema>

export const OffsetRecordSentSchema = Schema.Struct({
  partition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Partition to which the record was sent.',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Offset of the record in the partition.' }),
  ),
}).annotate({
  description: 'Offset information for a successfully sent record.',
  jsonSchemaExamples: [{ partition: 31, offset: 86 }],
})

export type OffsetRecordSent = Schema.Schema.Type<typeof OffsetRecordSentSchema>

export const ErrorSchema = Schema.Struct({
  error_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'HTTP status code or Kafka error code.',
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Detailed error message.' })),
  validation_errors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of validation errors (if applicable).',
    }),
  ),
}).annotate({
  description: 'Error response returned by the HTTP Bridge.',
  jsonSchemaExamples: [{ error_code: 404, message: 'resource not found' }],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const OffsetRecordSentListSchema = Schema.Struct({
  offsets: Schema.optionalKey(
    Schema.Array(Schema.Union([OffsetRecordSentSchema, ErrorSchema])).annotate({
      description: 'Array of offset information or errors for each record sent.',
    }),
  ),
}).annotate({
  description:
    'List of offset information for sent records, which might include errors for individual records.',
  jsonSchemaExamples: [
    {
      offsets: [
        { partition: 92, offset: 98 },
        { error_code: 404, message: 'Topic my-topic not present in metadata after 60000 ms.' },
        { partition: 65, offset: 91 },
      ],
    },
  ],
})

export type OffsetRecordSentList = Schema.Schema.Type<typeof OffsetRecordSentListSchema>

export const OffsetsSummarySchema = Schema.Struct({
  beginning_offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Earliest available offset in the partition.' }),
  ),
  end_offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Latest offset in the partition (offset of the next message to be appended).',
      }),
  ),
}).annotate({
  description: 'Summary of offset positions for a topic partition.',
  jsonSchemaExamples: [{ beginning_offset: 10, end_offset: 50 }],
})

export type OffsetsSummary = Schema.Schema.Type<typeof OffsetsSummarySchema>

export const ConsumerSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique name for the consumer instance. The name is unique within the scope of the consumer group. The name is used in URLs. If a name is not specified, a randomly generated name is assigned.',
      }),
    ),
    format: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The allowable message format for the consumer, which can be `binary` (default) or `json`. The messages are converted into a JSON format.',
      }),
    ),
    'auto.offset.reset': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Resets the offset position for the consumer. If set to `latest` (default), messages are read from the latest offset. If set to `earliest`, messages are read from the first offset.',
      }),
    ),
    'fetch.min.bytes': Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Sets the minimum amount of data, in bytes, for the consumer to receive. The broker waits until the data to send exceeds this amount. Default is `1` byte.',
      }),
    ),
    'consumer.request.timeout.ms': Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Sets the maximum amount of time, in milliseconds, for the consumer to wait for messages for a request. If the timeout period is reached without a response, an error is returned. Default is `30000` (30 seconds).',
      }),
    ),
    'enable.auto.commit': Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to `true` (default), message offsets are committed automatically for the consumer. If set to `false`, message offsets must be committed manually.',
      }),
    ),
    'isolation.level': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If set to `read_uncommitted` (default), all transaction records are retrieved, indpendent of any transaction outcome. If set to `read_committed`, the records from committed transactions are retrieved.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'format',
          'auto.offset.reset',
          'fetch.min.bytes',
          'consumer.request.timeout.ms',
          'enable.auto.commit',
          'isolation.level',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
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
  })

export type Consumer = Schema.Schema.Type<typeof ConsumerSchema>

export const OffsetCommitSeekSchema = Schema.StructWithRest(
  Schema.Struct({
    topic: Schema.String.annotate({ description: 'Topic name.' }),
    partition: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Partition number.' }),
    offset: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Offset position in the partition.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['topic', 'partition', 'offset'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Offset position for committing or seeking to a specific offset in a topic partition.',
    jsonSchemaExamples: [{ topic: 'topic', partition: 43, offset: 92 }],
  })

export type OffsetCommitSeek = Schema.Schema.Type<typeof OffsetCommitSeekSchema>

export const OffsetCommitSeekListSchema = Schema.StructWithRest(
  Schema.Struct({
    offsets: Schema.optionalKey(
      Schema.Array(OffsetCommitSeekSchema).annotate({
        description: 'Array of offset positions for topic partitions.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['offsets'].includes(key))))
  .annotate({
    description:
      'List of offset positions for committing or seeking across multiple topic partitions.',
    jsonSchemaExamples: [
      {
        offsets: [
          { topic: 'topic', partition: 0, offset: 15 },
          { topic: 'topic', partition: 1, offset: 42 },
        ],
      },
    ],
  })

export type OffsetCommitSeekList = Schema.Schema.Type<typeof OffsetCommitSeekListSchema>

export const PartitionSchema = Schema.StructWithRest(
  Schema.Struct({
    topic: Schema.optionalKey(Schema.String.annotate({ description: 'Topic name' })),
    partition: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Partition number' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['topic', 'partition'].includes(key)),
    ),
  )
  .annotate({ description: 'A topic partition identifier.' })

export type Partition = Schema.Schema.Type<typeof PartitionSchema>

export const PartitionsSchema = Schema.StructWithRest(
  Schema.Struct({
    partitions: Schema.optionalKey(
      Schema.Array(PartitionSchema).annotate({
        description: 'Array of topic partition identifiers.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['partitions'].includes(key))),
  )
  .annotate({
    description: 'List of topic partitions for assignment to a consumer.',
    jsonSchemaExamples: [
      {
        partitions: [
          { topic: 'topic', partition: 0 },
          { topic: 'topic', partition: 1 },
        ],
      },
    ],
  })

export type Partitions = Schema.Schema.Type<typeof PartitionsSchema>

export const ProducerRecordSchema = Schema.StructWithRest(
  Schema.Struct({
    value: RecordValueSchema,
    key: Schema.optionalKey(RecordKeySchema),
    partition: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The target partition for the record. If not specified, the partitioner determines the partition.',
      }),
    ),
    timestamp: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The record timestamp, in milliseconds since the Unix epoch. If not specified, the current time is used.',
        }),
    ),
    headers: Schema.optionalKey(KafkaHeaderListSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['value', 'key', 'partition', 'timestamp', 'headers'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'A record to be sent to a Kafka topic.',
    jsonSchemaExamples: [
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
  })

export type ProducerRecord = Schema.Schema.Type<typeof ProducerRecordSchema>

export const ProducerRecordListSchema = Schema.StructWithRest(
  Schema.Struct({
    records: Schema.optionalKey(
      Schema.Array(ProducerRecordSchema).annotate({ description: 'Array of records to send.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['records'].includes(key))))
  .annotate({
    description: 'List of records to be sent to a Kafka topic.',
    jsonSchemaExamples: [
      {
        records: [
          { key: 'key1', value: 'value1' },
          { value: 'value2', partition: 1 },
          { value: 'value3' },
        ],
      },
    ],
  })

export type ProducerRecordList = Schema.Schema.Type<typeof ProducerRecordListSchema>

export const ProducerRecordToPartitionSchema = Schema.StructWithRest(
  Schema.Struct({
    value: RecordValueSchema,
    key: Schema.optionalKey(RecordKeySchema),
    headers: Schema.optionalKey(KafkaHeaderListSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'key', 'headers'].includes(key)),
    ),
  )
  .annotate({
    description: 'A record to be sent to a specific Kafka topic partition.',
    jsonSchemaExamples: [{ value: { v: 128 }, key: { k: 'key' } }],
  })

export type ProducerRecordToPartition = Schema.Schema.Type<typeof ProducerRecordToPartitionSchema>

export const ProducerRecordToPartitionListSchema = Schema.StructWithRest(
  Schema.Struct({
    records: Schema.optionalKey(
      Schema.Array(ProducerRecordToPartitionSchema).annotate({
        description: 'Array of records to send to the partition.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['records'].includes(key))))
  .annotate({
    description: 'List of records to be sent to a specific Kafka topic partition.',
    jsonSchemaExamples: [{ records: [{ key: 'key1', value: 'value1' }, { value: 'value2' }] }],
  })

export type ProducerRecordToPartitionList = Schema.Schema.Type<
  typeof ProducerRecordToPartitionListSchema
>

export const TopicsSchema = Schema.StructWithRest(
  Schema.Struct({
    topics: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of topic names to subscribe to.' }),
    ),
    topic_pattern: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A regex topic pattern for matching multiple topics.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['topics', 'topic_pattern'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Topic subscription specification using either a list of topic names or a regex pattern.',
    jsonSchemaExamples: [{ topics: ['topic1', 'topic2'] }],
  })

export type Topics = Schema.Schema.Type<typeof TopicsSchema>

export const AssignedTopicPartitionsSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
    description: 'Array of partition numbers for the topic.',
  }),
).annotate({
  description: 'Map of topic names to their assigned partition numbers.',
  jsonSchemaExamples: [{ 'my-topic1': [1, 2, 3] }],
})

export type AssignedTopicPartitions = Schema.Schema.Type<typeof AssignedTopicPartitionsSchema>

export const SubscribedTopicListSchema = Schema.Struct({
  topics: Schema.optionalKey(TopicsSchema),
  partitions: Schema.optionalKey(
    Schema.Array(AssignedTopicPartitionsSchema).annotate({
      description: 'List of assigned topic partitions.',
    }),
  ),
}).annotate({
  description: 'List of topics and partitions to which a consumer is subscribed or assigned.',
  jsonSchemaExamples: [
    {
      topics: ['my-topic1', 'my-topic2'],
      partitions: [{ 'my-topic1': [1, 2, 3] }, { 'my-topic2': [1] }],
    },
  ],
})

export type SubscribedTopicList = Schema.Schema.Type<typeof SubscribedTopicListSchema>

export const ReplicaSchema = Schema.StructWithRest(
  Schema.Struct({
    broker: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Broker ID hosting this replica.',
      }),
    ),
    leader: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the replica is the partition leader.',
      }),
    ),
    in_sync: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the replica is in-sync with the leader.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['broker', 'leader', 'in_sync'].includes(key)),
    ),
  )
  .annotate({
    description: 'Information about a partition replica.',
    jsonSchemaExamples: [{ broker: 1, leader: true, in_sync: true }],
  })

export type Replica = Schema.Schema.Type<typeof ReplicaSchema>

export const PartitionMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    partition: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Partition number' }),
    ),
    leader: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Broker ID of the partition leader.',
      }),
    ),
    replicas: Schema.optionalKey(
      Schema.Array(ReplicaSchema).annotate({
        description: 'List of replica information for the partition.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['partition', 'leader', 'replicas'].includes(key)),
    ),
  )
  .annotate({
    description: 'Metadata information about a topic partition.',
    jsonSchemaExamples: [
      {
        partition: 1,
        leader: 1,
        replicas: [
          { broker: 1, leader: true, in_sync: true },
          { broker: 2, leader: false, in_sync: true },
        ],
      },
    ],
  })

export type PartitionMetadata = Schema.Schema.Type<typeof PartitionMetadataSchema>

export const TopicMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the topic.' })),
    configs: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Per-topic configuration overrides.',
      }),
    ),
    partitions: Schema.optionalKey(
      Schema.Array(PartitionMetadataSchema).annotate({
        description: 'List of partition metadata for the topic.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'configs', 'partitions'].includes(key)),
    ),
  )
  .annotate({
    description: 'Metadata information about a Kafka topic.',
    jsonSchemaExamples: [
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
  })

export type TopicMetadata = Schema.Schema.Type<typeof TopicMetadataSchema>

export const BridgeInfoSchema = Schema.Struct({
  bridge_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version of the Strimzi Kafka Bridge.' }),
  ),
}).annotate({
  description: 'Information about HTTP Bridge instance.',
  jsonSchemaExamples: [{ bridge_version: '0.16.0' }],
})

export type BridgeInfo = Schema.Schema.Type<typeof BridgeInfoSchema>

export const NewTopicSchema = Schema.StructWithRest(
  Schema.Struct({
    topic_name: Schema.String.annotate({ description: 'Name of the topic to create.' }),
    partitions_count: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The number of partitions for the topic. If not specified, the broker default is used.',
      }),
    ),
    replication_factor: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The number of replicas for each partition. If not specified, the broker default is used.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['topic_name', 'partitions_count', 'replication_factor'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Specification for creating a new Kafka topic.',
    jsonSchemaExamples: [{ topic_name: 'my-topic', partitions_count: 3, replication_factor: 2 }],
  })

export type NewTopic = Schema.Schema.Type<typeof NewTopicSchema>

export const postConsumersGroupidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String })),
  json: Schema.toStandardSchemaV1(ConsumerSchema),
  response: Schema.toStandardSchemaV1(CreatedConsumerSchema),
})

export const postConsumersGroupidInstancesNamePositionsBeginningHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
  json: Schema.toStandardSchemaV1(PartitionsSchema),
})

export const postConsumersGroupidInstancesNamePositionsEndHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
  json: Schema.toStandardSchemaV1(PartitionsSchema),
})

export const getConsumersGroupidInstancesNameSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
  response: Schema.toStandardSchemaV1(SubscribedTopicListSchema),
})

export const postConsumersGroupidInstancesNameSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
  json: Schema.toStandardSchemaV1(TopicsSchema),
})

export const deleteConsumersGroupidInstancesNameSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
})

export const postConsumersGroupidInstancesNamePositionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
  json: Schema.toStandardSchemaV1(OffsetCommitSeekListSchema),
})

export const postConsumersGroupidInstancesNameAssignmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
  json: Schema.toStandardSchemaV1(PartitionsSchema),
})

export const getConsumersGroupidInstancesNameRecordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      max_bytes: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsumerRecordListSchema),
})

export const deleteConsumersGroupidInstancesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
})

export const postConsumersGroupidInstancesNameOffsetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
  json: Schema.toStandardSchemaV1(OffsetCommitSeekListSchema),
})

export const getTopicsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getTopicsTopicnameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ topicname: Schema.String })),
  response: Schema.toStandardSchemaV1(TopicMetadataSchema),
})

export const postTopicsTopicnameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ topicname: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      async: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProducerRecordListSchema),
  response: Schema.toStandardSchemaV1(OffsetRecordSentListSchema),
})

export const getTopicsTopicnamePartitionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ topicname: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(PartitionMetadataSchema)),
})

export const getTopicsTopicnamePartitionsPartitionidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      topicname: Schema.String,
      partitionid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  response: Schema.toStandardSchemaV1(PartitionMetadataSchema),
})

export const postTopicsTopicnamePartitionsPartitionidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      topicname: Schema.String,
      partitionid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      async: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProducerRecordToPartitionListSchema),
  response: Schema.toStandardSchemaV1(OffsetRecordSentListSchema),
})

export const getTopicsTopicnamePartitionsPartitionidOffsetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      topicname: Schema.String,
      partitionid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  response: Schema.toStandardSchemaV1(OffsetsSummarySchema),
})

export const postAdminTopicsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NewTopicSchema),
})

export const getHealthyHandler = defineHandler({})

export const getReadyHandler = defineHandler({})

export const getOpenapiHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOpenapiV3Handler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMetricsHandler = defineHandler({})

export const getHandler = defineHandler({ response: Schema.toStandardSchemaV1(BridgeInfoSchema) })

import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const KafkaHeaderSchema = z
  .object({
    key: z.string().meta({ description: 'Header key name.' }),
    value: z
      .string()
      .meta({ description: 'The header value in binary format, encoded as Base64.' }),
  })
  .meta({
    description: 'A Kafka record header containing a key-value pair.',
    examples: [{ key: 'key1', value: 'dmFsdWUx' }],
  })

export type KafkaHeader = z.infer<typeof KafkaHeaderSchema>

export const KafkaHeaderListSchema = z.array(KafkaHeaderSchema).meta({
  description: 'List of Kafka record headers.',
  examples: [
    [
      { key: 'key1', value: 'dmFsdWUx' },
      { key: 'key2', value: 'dmFsdWUy' },
    ],
  ],
})

export type KafkaHeaderList = z.infer<typeof KafkaHeaderListSchema>

export const RecordKeySchema = z
  .xor([
    z.array(z.any()).meta({ description: 'Array representation of the key.' }),
    z.object({}).meta({ description: 'JSON object representation of the key.' }),
    z
      .string()
      .meta({ description: 'String representation of the key (text or base64-encoded binary).' }),
  ])
  .meta({
    description:
      'Key representation for a record. It can be an array, a JSON object, or a string depending on the content type.',
  })

export type RecordKey = z.infer<typeof RecordKeySchema>

export const RecordValueSchema = z
  .xor([
    z.array(z.any()).meta({ description: 'Array representation of the value.' }),
    z.object({}).meta({ description: 'JSON object representation of the value.' }),
    z
      .string()
      .meta({ description: 'String representation of the value (text or base64-encoded binary).' }),
    z.null().meta({ description: 'Null value (tombstone record).' }),
  ])
  .meta({
    description:
      'Value representation for a record. It can be an array, a JSON object, a string, or null depending on the content type.',
  })

export type RecordValue = z.infer<typeof RecordValueSchema>

export const ConsumerRecordSchema = z
  .object({
    topic: z
      .string()
      .meta({ description: 'Topic name from which the record was consumed.' })
      .exactOptional(),
    key: RecordKeySchema.exactOptional(),
    value: RecordValueSchema.exactOptional(),
    partition: z
      .int32()
      .meta({ description: 'Partition number from which the record was consumed.' })
      .exactOptional(),
    offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Offset of the record in the partition.' })
      .exactOptional(),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The record timestamp, in milliseconds since the Unix epoch.' })
      .exactOptional(),
    headers: KafkaHeaderListSchema.exactOptional(),
  })
  .meta({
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
  })

export type ConsumerRecord = z.infer<typeof ConsumerRecordSchema>

export const ConsumerRecordListSchema = z.array(ConsumerRecordSchema).meta({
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

export type ConsumerRecordList = z.infer<typeof ConsumerRecordListSchema>

export const CreatedConsumerSchema = z
  .object({
    instance_id: z
      .string()
      .meta({ description: 'Unique ID for the consumer instance in the group.' })
      .exactOptional(),
    base_uri: z
      .string()
      .meta({
        description:
          'Base URI used to construct URIs for subsequent requests against this consumer instance.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response containing details of a newly created consumer instance.',
    examples: [
      {
        instance_id: 'my-consumer',
        base_uri: 'http://localhost:8080/consumers/my-group/instances/my-consumer',
      },
    ],
  })

export type CreatedConsumer = z.infer<typeof CreatedConsumerSchema>

export const OffsetRecordSentSchema = z
  .object({
    partition: z
      .int32()
      .meta({ description: 'Partition to which the record was sent.' })
      .exactOptional(),
    offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Offset of the record in the partition.' })
      .exactOptional(),
  })
  .meta({
    description: 'Offset information for a successfully sent record.',
    examples: [{ partition: 31, offset: 86 }],
  })

export type OffsetRecordSent = z.infer<typeof OffsetRecordSentSchema>

export const ErrorSchema = z
  .object({
    error_code: z
      .int32()
      .meta({ description: 'HTTP status code or Kafka error code.' })
      .exactOptional(),
    message: z.string().meta({ description: 'Detailed error message.' }).exactOptional(),
    validation_errors: z
      .array(z.string())
      .meta({ description: 'List of validation errors (if applicable).' })
      .exactOptional(),
  })
  .meta({
    description: 'Error response returned by the HTTP Bridge.',
    examples: [{ error_code: 404, message: 'resource not found' }],
  })

export type Error = z.infer<typeof ErrorSchema>

export const OffsetRecordSentListSchema = z
  .object({
    offsets: z
      .array(z.xor([OffsetRecordSentSchema, ErrorSchema]))
      .meta({ description: 'Array of offset information or errors for each record sent.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type OffsetRecordSentList = z.infer<typeof OffsetRecordSentListSchema>

export const OffsetsSummarySchema = z
  .object({
    beginning_offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Earliest available offset in the partition.' })
      .exactOptional(),
    end_offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Latest offset in the partition (offset of the next message to be appended).',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Summary of offset positions for a topic partition.',
    examples: [{ beginning_offset: 10, end_offset: 50 }],
  })

export type OffsetsSummary = z.infer<typeof OffsetsSummarySchema>

export const ConsumerSchema = z
  .strictObject({
    name: z
      .string()
      .meta({
        description:
          'The unique name for the consumer instance. The name is unique within the scope of the consumer group. The name is used in URLs. If a name is not specified, a randomly generated name is assigned.',
      })
      .exactOptional(),
    format: z
      .string()
      .meta({
        description:
          'The allowable message format for the consumer, which can be `binary` (default) or `json`. The messages are converted into a JSON format.',
      })
      .exactOptional(),
    'auto.offset.reset': z
      .string()
      .meta({
        description:
          'Resets the offset position for the consumer. If set to `latest` (default), messages are read from the latest offset. If set to `earliest`, messages are read from the first offset.',
      })
      .exactOptional(),
    'fetch.min.bytes': z
      .int()
      .meta({
        description:
          'Sets the minimum amount of data, in bytes, for the consumer to receive. The broker waits until the data to send exceeds this amount. Default is `1` byte.',
      })
      .exactOptional(),
    'consumer.request.timeout.ms': z
      .int()
      .meta({
        description:
          'Sets the maximum amount of time, in milliseconds, for the consumer to wait for messages for a request. If the timeout period is reached without a response, an error is returned. Default is `30000` (30 seconds).',
      })
      .exactOptional(),
    'enable.auto.commit': z
      .boolean()
      .meta({
        description:
          'If set to `true` (default), message offsets are committed automatically for the consumer. If set to `false`, message offsets must be committed manually.',
      })
      .exactOptional(),
    'isolation.level': z
      .string()
      .meta({
        description:
          'If set to `read_uncommitted` (default), all transaction records are retrieved, indpendent of any transaction outcome. If set to `read_committed`, the records from committed transactions are retrieved.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Consumer = z.infer<typeof ConsumerSchema>

export const OffsetCommitSeekSchema = z
  .strictObject({
    topic: z.string().meta({ description: 'Topic name.' }),
    partition: z.int32().meta({ description: 'Partition number.' }),
    offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Offset position in the partition.' }),
  })
  .meta({
    description:
      'Offset position for committing or seeking to a specific offset in a topic partition.',
    examples: [{ topic: 'topic', partition: 43, offset: 92 }],
  })

export type OffsetCommitSeek = z.infer<typeof OffsetCommitSeekSchema>

export const OffsetCommitSeekListSchema = z
  .strictObject({
    offsets: z
      .array(OffsetCommitSeekSchema)
      .meta({ description: 'Array of offset positions for topic partitions.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type OffsetCommitSeekList = z.infer<typeof OffsetCommitSeekListSchema>

export const PartitionSchema = z
  .strictObject({
    topic: z.string().meta({ description: 'Topic name' }).exactOptional(),
    partition: z.int32().meta({ description: 'Partition number' }).exactOptional(),
  })
  .meta({ description: 'A topic partition identifier.' })

export type Partition = z.infer<typeof PartitionSchema>

export const PartitionsSchema = z
  .strictObject({
    partitions: z
      .array(PartitionSchema)
      .meta({ description: 'Array of topic partition identifiers.' })
      .exactOptional(),
  })
  .meta({
    description: 'List of topic partitions for assignment to a consumer.',
    examples: [
      {
        partitions: [
          { topic: 'topic', partition: 0 },
          { topic: 'topic', partition: 1 },
        ],
      },
    ],
  })

export type Partitions = z.infer<typeof PartitionsSchema>

export const ProducerRecordSchema = z
  .strictObject({
    value: RecordValueSchema,
    key: RecordKeySchema.exactOptional(),
    partition: z
      .int32()
      .meta({
        description:
          'The target partition for the record. If not specified, the partitioner determines the partition.',
      })
      .exactOptional(),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The record timestamp, in milliseconds since the Unix epoch. If not specified, the current time is used.',
      })
      .exactOptional(),
    headers: KafkaHeaderListSchema.exactOptional(),
  })
  .meta({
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
  })

export type ProducerRecord = z.infer<typeof ProducerRecordSchema>

export const ProducerRecordListSchema = z
  .strictObject({
    records: z
      .array(ProducerRecordSchema)
      .meta({ description: 'Array of records to send.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type ProducerRecordList = z.infer<typeof ProducerRecordListSchema>

export const ProducerRecordToPartitionSchema = z
  .strictObject({
    value: RecordValueSchema,
    key: RecordKeySchema.exactOptional(),
    headers: KafkaHeaderListSchema.exactOptional(),
  })
  .meta({
    description: 'A record to be sent to a specific Kafka topic partition.',
    examples: [{ value: { v: 128 }, key: { k: 'key' } }],
  })

export type ProducerRecordToPartition = z.infer<typeof ProducerRecordToPartitionSchema>

export const ProducerRecordToPartitionListSchema = z
  .strictObject({
    records: z
      .array(ProducerRecordToPartitionSchema)
      .meta({ description: 'Array of records to send to the partition.' })
      .exactOptional(),
  })
  .meta({
    description: 'List of records to be sent to a specific Kafka topic partition.',
    examples: [{ records: [{ key: 'key1', value: 'value1' }, { value: 'value2' }] }],
  })

export type ProducerRecordToPartitionList = z.infer<typeof ProducerRecordToPartitionListSchema>

export const TopicsSchema = z
  .strictObject({
    topics: z
      .array(z.string())
      .meta({ description: 'List of topic names to subscribe to.' })
      .exactOptional(),
    topic_pattern: z
      .string()
      .meta({ description: 'A regex topic pattern for matching multiple topics.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Topic subscription specification using either a list of topic names or a regex pattern.',
    examples: [{ topics: ['topic1', 'topic2'] }],
  })

export type Topics = z.infer<typeof TopicsSchema>

export const AssignedTopicPartitionsSchema = z
  .record(
    z.string(),
    z.array(z.int32()).meta({ description: 'Array of partition numbers for the topic.' }),
  )
  .meta({
    description: 'Map of topic names to their assigned partition numbers.',
    examples: [{ 'my-topic1': [1, 2, 3] }],
  })

export type AssignedTopicPartitions = z.infer<typeof AssignedTopicPartitionsSchema>

export const SubscribedTopicListSchema = z
  .object({
    topics: TopicsSchema.exactOptional(),
    partitions: z
      .array(AssignedTopicPartitionsSchema)
      .meta({ description: 'List of assigned topic partitions.' })
      .exactOptional(),
  })
  .meta({
    description: 'List of topics and partitions to which a consumer is subscribed or assigned.',
    examples: [
      {
        topics: ['my-topic1', 'my-topic2'],
        partitions: [{ 'my-topic1': [1, 2, 3] }, { 'my-topic2': [1] }],
      },
    ],
  })

export type SubscribedTopicList = z.infer<typeof SubscribedTopicListSchema>

export const ReplicaSchema = z
  .strictObject({
    broker: z.int32().meta({ description: 'Broker ID hosting this replica.' }).exactOptional(),
    leader: z
      .boolean()
      .meta({ description: 'Indicates whether the replica is the partition leader.' })
      .exactOptional(),
    in_sync: z
      .boolean()
      .meta({ description: 'Indicates whether the replica is in-sync with the leader.' })
      .exactOptional(),
  })
  .meta({
    description: 'Information about a partition replica.',
    examples: [{ broker: 1, leader: true, in_sync: true }],
  })

export type Replica = z.infer<typeof ReplicaSchema>

export const PartitionMetadataSchema = z
  .strictObject({
    partition: z.int32().meta({ description: 'Partition number' }).exactOptional(),
    leader: z.int32().meta({ description: 'Broker ID of the partition leader.' }).exactOptional(),
    replicas: z
      .array(ReplicaSchema)
      .meta({ description: 'List of replica information for the partition.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type PartitionMetadata = z.infer<typeof PartitionMetadataSchema>

export const TopicMetadataSchema = z
  .strictObject({
    name: z.string().meta({ description: 'Name of the topic.' }).exactOptional(),
    configs: z
      .record(z.string(), z.string())
      .meta({ description: 'Per-topic configuration overrides.' })
      .exactOptional(),
    partitions: z
      .array(PartitionMetadataSchema)
      .meta({ description: 'List of partition metadata for the topic.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type TopicMetadata = z.infer<typeof TopicMetadataSchema>

export const BridgeInfoSchema = z
  .object({
    bridge_version: z
      .string()
      .meta({ description: 'Version of the Strimzi Kafka Bridge.' })
      .exactOptional(),
  })
  .meta({
    description: 'Information about HTTP Bridge instance.',
    examples: [{ bridge_version: '0.16.0' }],
  })

export type BridgeInfo = z.infer<typeof BridgeInfoSchema>

export const NewTopicSchema = z
  .strictObject({
    topic_name: z.string().meta({ description: 'Name of the topic to create.' }),
    partitions_count: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of partitions for the topic. If not specified, the broker default is used.',
      })
      .exactOptional(),
    replication_factor: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of replicas for each partition. If not specified, the broker default is used.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Specification for creating a new Kafka topic.',
    examples: [{ topic_name: 'my-topic', partitions_count: 3, replication_factor: 2 }],
  })

export type NewTopic = z.infer<typeof NewTopicSchema>

export const postConsumersGroupidHandler = defineHandler({
  param: z.object({ groupid: z.string() }),
  json: ConsumerSchema,
  response: CreatedConsumerSchema,
})

export const postConsumersGroupidInstancesNamePositionsBeginningHandler = defineHandler({
  param: z.object({ groupid: z.string(), name: z.string() }),
  json: PartitionsSchema,
})

export const postConsumersGroupidInstancesNamePositionsEndHandler = defineHandler({
  param: z.object({ groupid: z.string(), name: z.string() }),
  json: PartitionsSchema,
})

export const getConsumersGroupidInstancesNameSubscriptionHandler = defineHandler({
  param: z.object({ groupid: z.string(), name: z.string() }),
  response: SubscribedTopicListSchema,
})

export const postConsumersGroupidInstancesNameSubscriptionHandler = defineHandler({
  param: z.object({ groupid: z.string(), name: z.string() }),
  json: TopicsSchema,
})

export const deleteConsumersGroupidInstancesNameSubscriptionHandler = defineHandler({
  param: z.object({ groupid: z.string(), name: z.string() }),
})

export const postConsumersGroupidInstancesNamePositionsHandler = defineHandler({
  param: z.object({ groupid: z.string(), name: z.string() }),
  json: OffsetCommitSeekListSchema,
})

export const postConsumersGroupidInstancesNameAssignmentsHandler = defineHandler({
  param: z.object({ groupid: z.string(), name: z.string() }),
  json: PartitionsSchema,
})

export const getConsumersGroupidInstancesNameRecordsHandler = defineHandler({
  param: z.object({ groupid: z.string(), name: z.string() }),
  query: z.object({
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    max_bytes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ConsumerRecordListSchema,
})

export const deleteConsumersGroupidInstancesNameHandler = defineHandler({
  param: z.object({ groupid: z.string(), name: z.string() }),
})

export const postConsumersGroupidInstancesNameOffsetsHandler = defineHandler({
  param: z.object({ groupid: z.string(), name: z.string() }),
  json: OffsetCommitSeekListSchema,
})

export const getTopicsHandler = defineHandler({ response: z.array(z.string()) })

export const getTopicsTopicnameHandler = defineHandler({
  param: z.object({ topicname: z.string() }),
  response: TopicMetadataSchema,
})

export const postTopicsTopicnameHandler = defineHandler({
  param: z.object({ topicname: z.string() }),
  query: z.object({ async: z.stringbool().exactOptional() }),
  json: ProducerRecordListSchema,
  response: OffsetRecordSentListSchema,
})

export const getTopicsTopicnamePartitionsHandler = defineHandler({
  param: z.object({ topicname: z.string() }),
  response: z.array(PartitionMetadataSchema),
})

export const getTopicsTopicnamePartitionsPartitionidHandler = defineHandler({
  param: z.object({
    topicname: z.string(),
    partitionid: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  response: PartitionMetadataSchema,
})

export const postTopicsTopicnamePartitionsPartitionidHandler = defineHandler({
  param: z.object({
    topicname: z.string(),
    partitionid: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  query: z.object({ async: z.stringbool().exactOptional() }),
  json: ProducerRecordToPartitionListSchema,
  response: OffsetRecordSentListSchema,
})

export const getTopicsTopicnamePartitionsPartitionidOffsetsHandler = defineHandler({
  param: z.object({
    topicname: z.string(),
    partitionid: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  response: OffsetsSummarySchema,
})

export const postAdminTopicsHandler = defineHandler({ json: NewTopicSchema })

export const getHealthyHandler = defineHandler({})

export const getReadyHandler = defineHandler({})

export const getOpenapiHandler = defineHandler({ response: z.string() })

export const getOpenapiV3Handler = defineHandler({ response: z.string() })

export const getMetricsHandler = defineHandler({})

export const getHandler = defineHandler({ response: BridgeInfoSchema })

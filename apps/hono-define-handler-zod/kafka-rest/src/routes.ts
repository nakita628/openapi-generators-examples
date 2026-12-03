import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResourceMetadataSchema = z.object({
  self: z.string(),
  resource_name: z.string().nullable().exactOptional(),
})

export type ResourceMetadata = z.infer<typeof ResourceMetadataSchema>

export const ResourceSchema = z.object({ kind: z.string(), metadata: ResourceMetadataSchema })

export type Resource = z.infer<typeof ResourceSchema>

export const ConfigSourceSchema = z.string()

export type ConfigSource = z.infer<typeof ConfigSourceSchema>

export const ConfigSynonymDataSchema = z.object({
  name: z.string(),
  value: z.string().nullable().exactOptional(),
  source: ConfigSourceSchema,
})

export type ConfigSynonymData = z.infer<typeof ConfigSynonymDataSchema>

export const AbstractConfigDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    name: z.string(),
    value: z.string().nullable().exactOptional(),
    is_default: z.boolean(),
    is_read_only: z.boolean(),
    is_sensitive: z.boolean(),
    source: ConfigSourceSchema,
    synonyms: z.array(ConfigSynonymDataSchema),
  }),
)

export type AbstractConfigData = z.infer<typeof AbstractConfigDataSchema>

export const AclResourceTypeSchema = z.enum([
  'UNKNOWN',
  'ANY',
  'TOPIC',
  'GROUP',
  'CLUSTER',
  'TRANSACTIONAL_ID',
  'DELEGATION_TOKEN',
])

export type AclResourceType = z.infer<typeof AclResourceTypeSchema>

export const AclPatternTypeSchema = z.string()

export type AclPatternType = z.infer<typeof AclPatternTypeSchema>

export const AclOperationSchema = z.string()

export type AclOperation = z.infer<typeof AclOperationSchema>

export const AclPermissionSchema = z.string()

export type AclPermission = z.infer<typeof AclPermissionSchema>

export const AclDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    resource_type: AclResourceTypeSchema,
    resource_name: z.string(),
    pattern_type: AclPatternTypeSchema,
    principal: z.string(),
    host: z.string(),
    operation: AclOperationSchema,
    permission: AclPermissionSchema,
  }),
)

export type AclData = z.infer<typeof AclDataSchema>

export const ResourceCollectionMetadataSchema = z.object({
  self: z.string(),
  next: z.string().nullable().exactOptional(),
})

export type ResourceCollectionMetadata = z.infer<typeof ResourceCollectionMetadataSchema>

export const ResourceCollectionSchema = z.object({
  kind: z.string(),
  metadata: ResourceCollectionMetadataSchema,
})

export type ResourceCollection = z.infer<typeof ResourceCollectionSchema>

export const AclDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(AclDataSchema) }),
)

export type AclDataList = z.infer<typeof AclDataListSchema>

export const AlterConfigBatchRequestDataSchema = z.object({
  data: z.array(
    z.object({
      name: z.string(),
      value: z.string().nullable().exactOptional(),
      operation: z.string().nullable().exactOptional(),
    }),
  ),
  validate_only: z.boolean().exactOptional(),
})

export type AlterConfigBatchRequestData = z.infer<typeof AlterConfigBatchRequestDataSchema>

export const AnyValueSchema = z.any().nullable()

export type AnyValue = z.infer<typeof AnyValueSchema>

export const AuthorizedOperationsSchema = z.array(z.string())

export type AuthorizedOperations = z.infer<typeof AuthorizedOperationsSchema>

export const BrokerConfigDataSchema = z.intersection(
  AbstractConfigDataSchema,
  z.object({ broker_id: z.int() }),
)

export type BrokerConfigData = z.infer<typeof BrokerConfigDataSchema>

export const BrokerConfigDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(BrokerConfigDataSchema) }),
)

export type BrokerConfigDataList = z.infer<typeof BrokerConfigDataListSchema>

export const RelationshipSchema = z.object({ related: z.string() })

export type Relationship = z.infer<typeof RelationshipSchema>

export const BrokerDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    broker_id: z.int(),
    host: z.string().nullable().exactOptional(),
    port: z.int().nullable().exactOptional(),
    rack: z.string().nullable().exactOptional(),
    configs: RelationshipSchema,
    partition_replicas: RelationshipSchema,
  }),
)

export type BrokerData = z.infer<typeof BrokerDataSchema>

export const BrokerDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(BrokerDataSchema) }),
)

export type BrokerDataList = z.infer<typeof BrokerDataListSchema>

export const ClusterConfigTypeSchema = z.string()

export type ClusterConfigType = z.infer<typeof ClusterConfigTypeSchema>

export const ClusterConfigDataSchema = z.intersection(
  AbstractConfigDataSchema,
  z.object({ config_type: ClusterConfigTypeSchema }),
)

export type ClusterConfigData = z.infer<typeof ClusterConfigDataSchema>

export const ClusterConfigDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ClusterConfigDataSchema) }),
)

export type ClusterConfigDataList = z.infer<typeof ClusterConfigDataListSchema>

export const ClusterDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    controller: RelationshipSchema.exactOptional(),
    acls: RelationshipSchema,
    brokers: RelationshipSchema,
    broker_configs: RelationshipSchema,
    consumer_groups: RelationshipSchema,
    topics: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
  }),
)

export type ClusterData = z.infer<typeof ClusterDataSchema>

export const ClusterDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ClusterDataSchema) }),
)

export type ClusterDataList = z.infer<typeof ClusterDataListSchema>

export const CreateAclRequestDataSchema = z.object({
  resource_type: AclResourceTypeSchema,
  resource_name: z.string(),
  pattern_type: AclPatternTypeSchema,
  principal: z.string(),
  host: z.string(),
  operation: AclOperationSchema,
  permission: AclPermissionSchema,
})

export type CreateAclRequestData = z.infer<typeof CreateAclRequestDataSchema>

export const CreateAclRequestDataListSchema = z.object({
  data: z.array(CreateAclRequestDataSchema),
})

export type CreateAclRequestDataList = z.infer<typeof CreateAclRequestDataListSchema>

export const CreateTopicRequestDataSchema = z.object({
  topic_name: z.string(),
  partitions_count: z.int().exactOptional(),
  replication_factor: z.int().exactOptional(),
  replicas_assignments: z.record(z.string(), z.array(z.int())).exactOptional(),
  configs: z
    .array(z.object({ name: z.string(), value: z.string().nullable().exactOptional() }))
    .exactOptional(),
  validate_only: z.boolean().exactOptional(),
})

export type CreateTopicRequestData = z.infer<typeof CreateTopicRequestDataSchema>

export const ConsumerAssignmentDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    consumer_group_id: z.string(),
    consumer_id: z.string(),
    topic_name: z.string(),
    partition_id: z.int(),
    partition: RelationshipSchema,
    lag: RelationshipSchema,
  }),
)

export type ConsumerAssignmentData = z.infer<typeof ConsumerAssignmentDataSchema>

export const ConsumerAssignmentDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ConsumerAssignmentDataSchema) }),
)

export type ConsumerAssignmentDataList = z.infer<typeof ConsumerAssignmentDataListSchema>

export const ConsumerDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    consumer_group_id: z.string(),
    consumer_id: z.string(),
    instance_id: z.string().nullable().exactOptional(),
    client_id: z.string(),
    assignments: RelationshipSchema,
  }),
)

export type ConsumerData = z.infer<typeof ConsumerDataSchema>

export const ConsumerDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ConsumerDataSchema) }),
)

export type ConsumerDataList = z.infer<typeof ConsumerDataListSchema>

export const ConsumerGroupStateSchema = z.string()

export type ConsumerGroupState = z.infer<typeof ConsumerGroupStateSchema>

export const ConsumerGroupTypeSchema = z.string()

export type ConsumerGroupType = z.infer<typeof ConsumerGroupTypeSchema>

export const ConsumerGroupDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    consumer_group_id: z.string(),
    is_simple: z.boolean(),
    partition_assignor: z.string(),
    state: ConsumerGroupStateSchema,
    type: ConsumerGroupTypeSchema,
    is_mixed_consumer_group: z.boolean(),
    coordinator: RelationshipSchema,
    consumers: RelationshipSchema,
    lag_summary: RelationshipSchema,
  }),
)

export type ConsumerGroupData = z.infer<typeof ConsumerGroupDataSchema>

export const ConsumerGroupDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ConsumerGroupDataSchema) }),
)

export type ConsumerGroupDataList = z.infer<typeof ConsumerGroupDataListSchema>

export const ConsumerLagDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    consumer_group_id: z.string(),
    topic_name: z.string(),
    partition_id: z.int(),
    current_offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    log_end_offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    lag: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    consumer_id: z.string(),
    instance_id: z.string().nullable().exactOptional(),
    client_id: z.string(),
  }),
)

export type ConsumerLagData = z.infer<typeof ConsumerLagDataSchema>

export const ConsumerLagDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ConsumerLagDataSchema) }),
)

export type ConsumerLagDataList = z.infer<typeof ConsumerLagDataListSchema>

export const ConsumerGroupLagSummaryDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    consumer_group_id: z.string(),
    max_lag_consumer_id: z.string(),
    max_lag_instance_id: z.string().nullable().exactOptional(),
    max_lag_client_id: z.string(),
    max_lag_topic_name: z.string(),
    max_lag_partition_id: z.int(),
    max_lag: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    total_lag: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    max_lag_consumer: RelationshipSchema,
    max_lag_partition: RelationshipSchema,
  }),
)

export type ConsumerGroupLagSummaryData = z.infer<typeof ConsumerGroupLagSummaryDataSchema>

export const ErrorSchema = z.object({ error_code: z.int32(), message: z.string().nullable() })

export type Error = z.infer<typeof ErrorSchema>

export const PartitionDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    topic_name: z.string(),
    partition_id: z.int(),
    leader: RelationshipSchema.exactOptional(),
    replicas: RelationshipSchema,
    reassignment: RelationshipSchema,
  }),
)

export type PartitionData = z.infer<typeof PartitionDataSchema>

export const PartitionDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(PartitionDataSchema) }),
)

export type PartitionDataList = z.infer<typeof PartitionDataListSchema>

export const PartitionWithOffsetsDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    topic_name: z.string(),
    partition_id: z.int(),
    earliest_offset: z.any(),
    latest_offset: z.any(),
  }),
)

export type PartitionWithOffsetsData = z.infer<typeof PartitionWithOffsetsDataSchema>

export const ProduceResponseDataSchema = z
  .object({
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    type: z.string().nullable(),
    subject: z.string().nullable().exactOptional(),
    schema_id: z.int().nullable().exactOptional(),
    schema_version: z.int().nullable().exactOptional(),
  })
  .nullable()

export type ProduceResponseData = z.infer<typeof ProduceResponseDataSchema>

export const ProduceBatchResponseSuccessEntrySchema = z.object({
  id: z.string().min(1).max(80).meta({ description: 'Batch entry ID.' }),
  cluster_id: z.string().exactOptional(),
  topic_name: z.string().exactOptional(),
  partition_id: z.int32().exactOptional(),
  offset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  key: ProduceResponseDataSchema.exactOptional(),
  value: ProduceResponseDataSchema.exactOptional(),
})

export type ProduceBatchResponseSuccessEntry = z.infer<
  typeof ProduceBatchResponseSuccessEntrySchema
>

export const ProduceBatchResponseFailureEntrySchema = z.object({
  id: z.string().min(1).max(80).meta({ description: 'Batch entry ID.' }),
  error_code: z.int32().meta({ description: 'Error code.' }),
  message: z.string().meta({ description: 'Error message.' }).exactOptional(),
})

export type ProduceBatchResponseFailureEntry = z.infer<
  typeof ProduceBatchResponseFailureEntrySchema
>

export const ProduceBatchResponseSchema = z
  .object({
    successes: z
      .array(ProduceBatchResponseSuccessEntrySchema)
      .meta({ description: 'Successful batch results.' })
      .exactOptional(),
    failures: z
      .array(ProduceBatchResponseFailureEntrySchema)
      .meta({ description: 'Failed batch results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for producing a batch of records.' })

export type ProduceBatchResponse = z.infer<typeof ProduceBatchResponseSchema>

export const ProduceResponseSchema = z.object({
  error_code: z.int32(),
  message: z.string().exactOptional(),
  cluster_id: z.string().exactOptional(),
  topic_name: z.string().exactOptional(),
  partition_id: z.int32().exactOptional(),
  offset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  key: ProduceResponseDataSchema.exactOptional(),
  value: ProduceResponseDataSchema.exactOptional(),
})

export type ProduceResponse = z.infer<typeof ProduceResponseSchema>

export const ProduceRequestHeaderSchema = z.object({
  name: z.string(),
  value: z.string().nullable().exactOptional(),
})

export type ProduceRequestHeader = z.infer<typeof ProduceRequestHeaderSchema>

export const ProduceRequestDataSchema = z
  .object({
    type: z.string().exactOptional(),
    subject: z.string().nullable().exactOptional(),
    subject_name_strategy: z.string().nullable().exactOptional(),
    schema_id: z.int().nullable().exactOptional(),
    schema_version: z.int().nullable().exactOptional(),
    schema: z.string().nullable().exactOptional(),
    data: AnyValueSchema.exactOptional(),
  })
  .nullable()

export type ProduceRequestData = z.infer<typeof ProduceRequestDataSchema>

export const ProduceBatchRequestEntrySchema = z.object({
  id: z.string().min(1).max(80).meta({ description: 'Batch entry ID.' }),
  partition_id: z.int32().nullable().exactOptional(),
  headers: z.array(ProduceRequestHeaderSchema).exactOptional(),
  key: ProduceRequestDataSchema.exactOptional(),
  value: ProduceRequestDataSchema.exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type ProduceBatchRequestEntry = z.infer<typeof ProduceBatchRequestEntrySchema>

export const ProduceBatchRequestSchema = z
  .object({ entries: z.array(ProduceBatchRequestEntrySchema) })
  .meta({ description: 'Request for producing a batch of records.' })

export type ProduceBatchRequest = z.infer<typeof ProduceBatchRequestSchema>

export const ProduceRequestSchema = z.object({
  partition_id: z.int32().nullable().exactOptional(),
  headers: z.array(ProduceRequestHeaderSchema).exactOptional(),
  key: ProduceRequestDataSchema.exactOptional(),
  value: ProduceRequestDataSchema.exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type ProduceRequest = z.infer<typeof ProduceRequestSchema>

export const ReassignmentDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    topic_name: z.string(),
    partition_id: z.int(),
    adding_replicas: z.array(z.int()),
    removing_replicas: z.array(z.int()),
    replicas: RelationshipSchema,
  }),
)

export type ReassignmentData = z.infer<typeof ReassignmentDataSchema>

export const ReassignmentDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ReassignmentDataSchema) }),
)

export type ReassignmentDataList = z.infer<typeof ReassignmentDataListSchema>

export const ReplicaDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    topic_name: z.string(),
    partition_id: z.int(),
    broker_id: z.int(),
    is_leader: z.boolean(),
    is_in_sync: z.boolean(),
    broker: RelationshipSchema,
  }),
)

export type ReplicaData = z.infer<typeof ReplicaDataSchema>

export const ReplicaDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ReplicaDataSchema) }),
)

export type ReplicaDataList = z.infer<typeof ReplicaDataListSchema>

export const TopicConfigDataSchema = z.intersection(
  AbstractConfigDataSchema,
  z.object({ topic_name: z.string() }),
)

export type TopicConfigData = z.infer<typeof TopicConfigDataSchema>

export const TopicConfigDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(TopicConfigDataSchema) }),
)

export type TopicConfigDataList = z.infer<typeof TopicConfigDataListSchema>

export const TopicDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    topic_name: z.string(),
    is_internal: z.boolean(),
    replication_factor: z.int(),
    partitions_count: z.int(),
    partitions: RelationshipSchema,
    configs: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
    authorized_operations: AuthorizedOperationsSchema.exactOptional(),
  }),
)

export type TopicData = z.infer<typeof TopicDataSchema>

export const TopicDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(TopicDataSchema) }),
)

export type TopicDataList = z.infer<typeof TopicDataListSchema>

export const UpdateConfigRequestDataSchema = z.object({
  value: z.string().nullable().exactOptional(),
})

export type UpdateConfigRequestData = z.infer<typeof UpdateConfigRequestDataSchema>

export const UpdatePartitionCountRequestDataSchema = z.object({ partitions_count: z.int32() })

export type UpdatePartitionCountRequestData = z.infer<typeof UpdatePartitionCountRequestDataSchema>

export const AclHostParamsSchema = z.string()
export const AclOperationParamsSchema = AclOperationSchema
export const AclOperationRequiredParamsSchema = AclOperationSchema
export const AclPatternTypeParamsSchema = AclPatternTypeSchema
export const AclPatternTypeRequiredParamsSchema = AclPatternTypeSchema
export const AclPermissionParamsSchema = AclPermissionSchema
export const AclPermissionRequiredParamsSchema = AclPermissionSchema
export const AclPrincipalParamsSchema = z.string()
export const AclResourceNameParamsSchema = z.string()
export const AclResourceTypeParamsSchema = AclResourceTypeSchema
export const AclResourceTypeRequiredParamsSchema = AclResourceTypeSchema
export const BrokerIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const ClusterIdParamsSchema = z.string()
export const ConfigNameParamsSchema = z.string()
export const ConsumerGroupIdParamsSchema = z.string()
export const ConsumerIdParamsSchema = z.string()
export const IncludeAuthorizedOperationsParamsSchema = z.stringbool()
export const OffsetTypeParamsSchema = z.string()
export const PartitionIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const TopicNameParamsSchema = z.string()

export const AlterBrokerConfigBatchRequestRequestBody = {
  description: 'The alter broker configuration parameter batch request.',
  content: {
    'application/json': {
      schema: AlterConfigBatchRequestDataSchema,
      example: {
        data: [
          { name: 'max.connections', operation: 'DELETE' },
          { name: 'compression.type', value: 'gzip' },
        ],
      },
    },
  },
}
export const AlterClusterConfigBatchRequestRequestBody = {
  description: 'The alter cluster configuration parameter batch request.',
  content: {
    'application/json': {
      schema: AlterConfigBatchRequestDataSchema,
      example: {
        data: [
          { name: 'max.connections', operation: 'DELETE' },
          { name: 'compression.type', value: 'gzip' },
        ],
      },
    },
  },
}
export const AlterTopicConfigBatchRequestRequestBody = {
  description: 'The alter topic configuration parameter batch request.',
  content: {
    'application/json': {
      schema: AlterConfigBatchRequestDataSchema,
      examples: {
        batch_alter_topic_configs: {
          value: {
            data: [
              { name: 'cleanup.policy', operation: 'DELETE' },
              { name: 'compression.type', value: 'gzip' },
            ],
          },
        },
        validate_only_batch_alter_topic_configs: {
          value: {
            data: [
              { name: 'cleanup.policy', operation: 'DELETE' },
              { name: 'compression.type', value: 'gzip' },
            ],
            validate_only: true,
          },
        },
      },
    },
  },
}
export const CreateAclRequestRequestBody = {
  description: 'The ACL creation request.',
  content: {
    'application/json': {
      schema: CreateAclRequestDataSchema,
      example: {
        resource_type: 'CLUSTER',
        resource_name: 'kafka-cluster',
        pattern_type: 'LITERAL',
        principal: 'principalType:principalName',
        host: '*',
        operation: 'DESCRIBE',
        permission: 'DENY',
      },
    },
  },
}
export const BatchCreateAclRequestRequestBody = {
  description: 'The batch ACL creation request.',
  content: {
    'application/json': {
      schema: CreateAclRequestDataListSchema,
      example: {
        data: [
          {
            resource_type: 'CLUSTER',
            resource_name: 'kafka-cluster',
            pattern_type: 'LITERAL',
            principal: 'principalType:principalName',
            host: '*',
            operation: 'DESCRIBE',
            permission: 'DENY',
          },
          {
            resource_type: 'TOPIC',
            resource_name: 'kafka-cluster',
            pattern_type: 'LITERAL',
            principal: 'principalType:principalName',
            host: '*',
            operation: 'READ',
            permission: 'ALLOW',
          },
        ],
      },
    },
  },
}
export const CreateTopicRequestRequestBody = {
  description: 'The topic creation request.',
  content: {
    'application/json': {
      schema: CreateTopicRequestDataSchema,
      examples: {
        uniform_replication: {
          value: {
            topic_name: 'topic-X',
            partitions_count: 64,
            replication_factor: 3,
            configs: [
              { name: 'cleanup.policy', value: 'compact' },
              { name: 'compression.type', value: 'gzip' },
            ],
          },
        },
        explicit_replicas_assignments: {
          value: {
            topic_name: 'topic-X',
            replicas_assignments: { '0': [1, 2], '1': [2, 3], '2': [3, 1] },
            configs: [
              { name: 'cleanup.policy', value: 'compact' },
              { name: 'compression.type', value: 'gzip' },
            ],
          },
        },
        dry_run_create_topic: {
          value: {
            topic_name: 'topic-X',
            partitions_count: 64,
            replication_factor: 3,
            validate_only: true,
          },
        },
      },
    },
  },
}
export const ProduceBatchRequestRequestBody = {
  description:
    'A batch of records to be produced to Kafka. The delivery reports are sent in the response in the same order as the records in the request.',
  content: {
    'application/json': {
      schema: ProduceBatchRequestSchema,
      examples: {
        string_batch: {
          description: 'If using type, one of "BINARY", "JSON" or "STRING" is required.',
          value: {
            entries: [
              { id: '1', value: { type: 'STRING', data: 'My first message' } },
              { id: '2', value: { type: 'STRING', data: 'My second message' } },
            ],
          },
        },
      },
    },
  },
}
export const ProduceRequestRequestBody = {
  description:
    'A single record to be produced to Kafka. To produce multiple records in the same request, simply concatenate the records. The delivery reports are concatenated in the same order as the records are sent.',
  content: {
    'application/json': {
      schema: ProduceRequestSchema,
      examples: {
        binary_and_json: {
          description: 'If using type, one of "BINARY", "JSON" or "STRING" is required.',
          value: {
            partition_id: 1,
            headers: [
              { name: 'Header-1', value: 'SGVhZGVyLTE=' },
              { name: 'Header-2', value: 'SGVhZGVyLTI=' },
            ],
            key: { type: 'BINARY', data: 'Zm9vYmFy' },
            value: { type: 'JSON', data: { foo: 'bar' } },
            timestamp: '2021-02-05T19:14:42Z',
          },
        },
        binary_and_avro_with_subject_and_raw_schema: {
          description:
            'If using type, one of "BINARY", "JSON", "STRING", or using the schema field is required.',
          value: {
            partition_id: 1,
            headers: [
              { name: 'Header-1', value: 'SGVhZGVyLTE=' },
              { name: 'Header-2', value: 'SGVhZGVyLTI=' },
            ],
            key: { type: 'BINARY', data: 'Zm9vYmFy' },
            value: {
              type: 'AVRO',
              subject: 'topic-1-key',
              schema: '{\\"type\\":\\"string\\"}',
              data: 'foobar',
            },
            timestamp: '2021-02-05T19:14:42Z',
          },
        },
        string: {
          description: 'If using type, one of "BINARY", "JSON" or "STRING" is required.',
          value: { value: { type: 'STRING', data: 'My message' } },
        },
        schema_id_and_schema_version: {
          description:
            'If not setting type, the record is assumed to use a schema. The actual schema is queried from Schema Registry based on the subject, schema_id and schema_version. You can specify the subject directly or you can use subject_name_strategy. If neither is specified, subject_name_strategy is assumed to be TOPIC_NAME. You can use either schema_id or schema_version to identify the actual schema in the subject.',
          value: {
            key: { subject_name_strategy: 'TOPIC_NAME', schema_id: 1, data: 1000 },
            value: { schema_version: 1, data: { foo: 'bar' } },
          },
        },
        latest_schema: {
          description:
            'If neither schema_id or schema_version are specified, the latest schema for the subject is used. This should be the preferred way of using the API. You should register the schema with Schema Registry directly, then on Kafka REST you do not need to say anything about the schema and we will fetch the latest one for you.',
          value: { key: { data: 1000 }, value: { data: 'foobar' } },
        },
        null_and_empty_data: {
          description: 'data can be omitted or can be null.',
          value: { key: { schema_id: 1 }, value: { schema_version: 1, data: null } },
        },
        empty_value: {
          description: 'key or value can be omitted entirely.',
          value: { key: { data: 1000 } },
        },
      },
    },
  },
}
export const UpdateBrokerConfigRequestRequestBody = {
  description: 'The broker configuration parameter update request.',
  content: {
    'application/json': { schema: UpdateConfigRequestDataSchema, example: { value: 'gzip' } },
  },
}
export const UpdateClusterConfigRequestRequestBody = {
  description: 'The cluster configuration parameter update request.',
  content: {
    'application/json': { schema: UpdateConfigRequestDataSchema, example: { value: 'gzip' } },
  },
}
export const UpdateTopicConfigRequestRequestBody = {
  description: 'The topic configuration parameter update request.',
  content: {
    'application/json': { schema: UpdateConfigRequestDataSchema, example: { value: 'gzip' } },
  },
}
export const UpdatePartitionCountRequestRequestBody = {
  description: 'The number of partitions to increase the partition count to.',
  content: {
    'application/json': {
      schema: UpdatePartitionCountRequestDataSchema,
      example: { partitions_count: 10 },
    },
  },
}

export const CreateTopicResponseResponse = {
  description: 'The created topic.',
  content: {
    'application/json': {
      schema: TopicDataSchema,
      example: {
        kind: 'KafkaTopic',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-X',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-X',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-X',
        is_internal: false,
        replication_factor: 3,
        partitions_count: 1,
        partitions: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-X/partitions',
        },
        configs: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-X/configs',
        },
        partition_reassignments: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-X/partitions/-/reassignments',
        },
      },
    },
  },
}
export const DeleteAclsResponseResponse = {
  description: 'The list of deleted ACLs.',
  content: {
    'application/json': {
      schema: z.object({ data: z.array(AclDataSchema) }),
      example: {
        data: [
          {
            kind: 'KafkaAcl',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls?resource_type=TOPIC&resource_name=topic-&pattern_type=PREFIXED&principal=User%3Aalice&host=*&operation=ALL&permission=ALLOW',
            },
            cluster_id: 'cluster-1',
            resource_type: 'TOPIC',
            resource_name: 'topic-',
            pattern_type: 'PREFIXED',
            principal: 'User:alice',
            host: '*',
            operation: 'ALL',
            permission: 'ALLOW',
          },
          {
            kind: 'KafkaAcl',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls?resource_type=CLUSTER&resource_name=kafka-cluster&pattern_type=LITERAL&principal=User%3Aalice&host=*&operation=DESCRIBE&permission=DENY',
            },
            cluster_id: 'cluster-1',
            resource_type: 'CLUSTER',
            resource_name: 'kafka-cluster',
            pattern_type: 'LITERAL',
            principal: 'User:alice',
            host: '*',
            operation: 'DESCRIBE',
            permission: 'DENY',
          },
        ],
      },
    },
  },
}
export const GetBrokerConfigResponseResponse = {
  description: 'The broker configuration parameter.',
  content: {
    'application/json': {
      schema: BrokerConfigDataSchema,
      example: {
        kind: 'KafkaBrokerConfig',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/configs/compression.type',
          resource_name: 'crn:///kafka=cluster-1/broker=1/config=compression.type',
        },
        cluster_id: 'cluster-1',
        broker_id: 1,
        name: 'compression.type',
        value: 'gzip',
        is_default: false,
        is_read_only: false,
        is_sensitive: false,
        source: 'DYNAMIC_BROKER_CONFIG',
        synonyms: [
          { name: 'compression.type', value: 'gzip', source: 'DYNAMIC_BROKER_CONFIG' },
          { name: 'compression.type', value: 'producer', source: 'DEFAULT_CONFIG' },
        ],
      },
    },
  },
}
export const GetBrokerResponseResponse = {
  description: 'The broker.',
  content: {
    'application/json': {
      schema: BrokerDataSchema,
      example: {
        kind: 'KafkaBroker',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
          resource_name: 'crn:///kafka=cluster-1/broker=1',
        },
        cluster_id: 'cluster-1',
        broker_id: 1,
        host: 'localhost',
        port: 9291,
        configs: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/configs',
        },
        partition_replicas: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/partition-replicas',
        },
      },
    },
  },
}
export const GetClusterConfigResponseResponse = {
  description: 'The cluster configuration parameter.',
  content: {
    'application/json': {
      schema: ClusterConfigDataSchema,
      example: {
        kind: 'KafkaClusterConfig',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/broker-configs/compression.type',
          resource_name: 'crn:///kafka=cluster-1/broker-config=compression.type',
        },
        cluster_id: 'cluster-1',
        config_type: 'BROKER',
        name: 'compression.type',
        value: 'gzip',
        is_default: false,
        is_read_only: false,
        is_sensitive: false,
        source: 'DYNAMIC_DEFAULT_BROKER_CONFIG',
        synonyms: [
          { name: 'compression.type', value: 'gzip', source: 'DYNAMIC_DEFAULT_BROKER_CONFIG' },
          { name: 'compression.type', value: 'producer', source: 'DEFAULT_CONFIG' },
        ],
      },
    },
  },
}
export const GetClusterResponseResponse = {
  description: 'The Kafka cluster.',
  content: {
    'application/json': {
      schema: ClusterDataSchema,
      example: {
        kind: 'KafkaCluster',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1',
          resource_name: 'crn:///kafka=cluster-1',
        },
        cluster_id: 'cluster-1',
        controller: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
        },
        acls: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls',
        },
        brokers: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers',
        },
        broker_configs: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/broker-configs',
        },
        consumer_groups: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups',
        },
        topics: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics',
        },
        partition_reassignments: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/-/partitions/-/reassignment',
        },
      },
    },
  },
}
export const GetConsumerAssignmentResponseResponse = {
  description: 'The consumer group assignment.',
  content: {
    'application/json': {
      schema: ConsumerAssignmentDataSchema,
      example: {
        kind: 'KafkaConsumerAssignment',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments/topic-1/partitions/1',
          resource_name:
            'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-1/assignment=topic=1/partition=1',
        },
        cluster_id: 'cluster-1',
        consumer_group_id: 'consumer-group-1',
        consumer_id: 'consumer-1',
        topic_name: 'topic-1',
        partition_id: 1,
        partition: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1',
        },
        lag: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-1/partitions/1',
        },
      },
    },
  },
}
export const GetConsumerGroupResponseResponse = {
  description: 'The consumer group.',
  content: {
    'application/json': {
      schema: ConsumerGroupDataSchema,
      example: {
        kind: 'KafkaConsumerGroup',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1',
          resource_name: 'crn:///kafka=cluster-1/consumer-group=consumer-group-1',
        },
        cluster_id: 'cluster-1',
        consumer_group_id: 'consumer-group-1',
        is_simple: false,
        partition_assignor: 'org.apache.kafka.clients.consumer.RoundRobinAssignor',
        state: 'STABLE',
        type: 'CLASSIC',
        is_mixed_consumer_group: false,
        coordinator: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
        },
        consumers: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers',
        },
        lag_summary: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lag-summary',
        },
      },
    },
  },
}
export const GetConsumerGroupLagSummaryResponseResponse = {
  description: 'The max and total consumer lag in a consumer group.',
  content: {
    'application/json': {
      schema: ConsumerGroupLagSummaryDataSchema,
      example: {
        kind: 'KafkaConsumerGroupLagSummary',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lag-summary',
          resource_name: 'crn:///kafka=cluster-1/consumer-groups=consumer-group-1/lag-summary',
        },
        cluster_id: 'cluster-1',
        consumer_group_id: 'consumer-group-1',
        max_lag_consumer_id: 'consumer-1',
        max_lag_instance_id: 'consumer-instance-1',
        max_lag_client_id: 'client-1',
        max_lag_topic_name: 'topic-1',
        max_lag_partition_id: 1,
        max_lag: 100,
        total_lag: 110,
        max_lag_consumer: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1',
        },
        max_lag_partition: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1',
        },
      },
    },
  },
}
export const GetConsumerLagResponseResponse = {
  description: 'The consumer lag.',
  content: {
    'application/json': {
      schema: ConsumerLagDataSchema,
      example: {
        kind: 'KafkaConsumerLag',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-1/partitions/1',
          resource_name:
            'crn:///kafka=cluster-1/consumer-group=consumer-group-1/lag=topic-1/partition=1',
        },
        cluster_id: 'cluster-1',
        consumer_group_id: 'consumer-group-1',
        topic_name: 'topic-1',
        partition_id: 1,
        consumer_id: 'consumer-1',
        instance_id: 'consumer-instance-1',
        client_id: 'client-1',
        current_offset: 1,
        log_end_offset: 101,
        lag: 100,
      },
    },
  },
}
export const GetConsumerResponseResponse = {
  description: 'The consumer.',
  content: {
    'application/json': {
      schema: ConsumerDataSchema,
      example: {
        kind: 'KafkaConsumer',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1',
          resource_name:
            'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-1',
        },
        cluster_id: 'cluster-1',
        consumer_group_id: 'consumer-group-1',
        consumer_id: 'consumer-1',
        instance_id: 'consumer-instance-1',
        client_id: 'client-1',
        assignments: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments',
        },
      },
    },
  },
}
export const GetPartitionResponseResponse = {
  description: 'The partition',
  content: {
    'application/json': {
      schema: PartitionDataSchema,
      example: {
        kind: 'KafkaPartition',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-1',
        partition_id: 1,
        leader: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas/1',
        },
        replicas: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas',
        },
        reassignment: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/reassignment',
        },
      },
    },
  },
}
export const GetReassignmentResponseResponse = {
  description: 'The ongoing replicas reassignments.',
  content: {
    'application/json': {
      schema: ReassignmentDataSchema,
      example: {
        kind: 'KafkaReassignment',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/reassignment',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/reassignment',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-1',
        partition_id: 1,
        adding_replicas: [1, 2],
        removing_replicas: [3],
        replicas: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas',
        },
      },
    },
  },
}
export const GetReplicaResponseResponse = {
  description: 'The replica.',
  content: {
    'application/json': {
      schema: ReplicaDataSchema,
      example: {
        kind: 'KafkaReplica',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas/1',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/replica=1',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-1',
        partition_id: 1,
        broker_id: 1,
        is_leader: true,
        is_in_sync: true,
        broker: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
        },
      },
    },
  },
}
export const GetTopicConfigResponseResponse = {
  description: 'The topic configuration parameter.',
  content: {
    'application/json': {
      schema: TopicConfigDataSchema,
      example: {
        kind: 'KafkaTopicConfig',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/compression.type',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-1/config=compression.type',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-1',
        name: 'compression.type',
        value: 'gzip',
        is_default: false,
        is_read_only: false,
        is_sensitive: false,
        source: 'DYNAMIC_TOPIC_CONFIG',
        synonyms: [
          { name: 'compression.type', value: 'gzip', source: 'DYNAMIC_TOPIC_CONFIG' },
          { name: 'compression.type', value: 'producer', source: 'DEFAULT_CONFIG' },
        ],
      },
    },
  },
}
export const GetTopicResponseResponse = {
  description: 'The topic.',
  content: {
    'application/json': {
      schema: TopicDataSchema,
      example: {
        kind: 'KafkaTopic',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-1',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-1',
        is_internal: false,
        replication_factor: 3,
        partitions_count: 1,
        partitions: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions',
        },
        configs: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/configs',
        },
        partition_reassignments: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/-/reassignments',
        },
      },
    },
  },
}
export const ListAllReassignmentsResponseResponse = {
  description: 'The ongoing replicas reassignments.',
  content: {
    'application/json': {
      schema: ReassignmentDataListSchema,
      example: {
        kind: 'KafkaReassignmentList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/-/partitions/-/reassignment',
          next: null,
        },
        data: [
          {
            kind: 'KafkaReassignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/reassignment',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/reassignment',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            adding_replicas: [1, 2],
            removing_replicas: [3],
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas',
            },
          },
          {
            kind: 'KafkaReassignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/partitions/2/reassignment',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-2/partition=2/reassignment',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-2',
            partition_id: 2,
            adding_replicas: [1],
            removing_replicas: [2, 3],
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/partitions/2/replicas',
            },
          },
          {
            kind: 'KafkaReassignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/partitions/3/reassignment',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-3/partition=3/reassignment',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-3',
            partition_id: 3,
            adding_replicas: [3],
            removing_replicas: [1, 2],
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/partitions/3/replicas',
            },
          },
        ],
      },
    },
  },
}
export const ListBrokerConfigsResponseResponse = {
  description: 'The list of broker configs.',
  content: {
    'application/json': {
      schema: BrokerConfigDataListSchema,
      example: {
        kind: 'KafkaBrokerConfigList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/configs',
          next: null,
        },
        data: [
          {
            kind: 'KafkaBrokerConfig',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/configs/max.connections',
              resource_name: 'crn:///kafka=cluster-1/broker=1/config=max.connections',
            },
            cluster_id: 'cluster-1',
            broker_id: 1,
            name: 'max.connections',
            value: '1000',
            is_default: false,
            is_read_only: false,
            is_sensitive: false,
            source: 'DYNAMIC_BROKER_CONFIG',
            synonyms: [
              { name: 'max.connections', value: '1000', source: 'DYNAMIC_BROKER_CONFIG' },
              { name: 'max.connections', value: '2147483647', source: 'DEFAULT_CONFIG' },
            ],
          },
          {
            kind: 'KafkaBrokerConfig',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/configs/compression.type',
              resource_name: 'crn:///kafka=cluster-1/broker=1/config=compression.type',
            },
            cluster_id: 'cluster-1',
            broker_id: 1,
            name: 'compression.type',
            value: 'gzip',
            is_default: false,
            is_read_only: false,
            is_sensitive: false,
            source: 'DYNAMIC_BROKER_CONFIG',
            synonyms: [
              { name: 'compression.type', value: 'gzip', source: 'DYNAMIC_BROKER_CONFIG' },
              { name: 'compression.type', value: 'producer', source: 'DEFAULT_CONFIG' },
            ],
          },
        ],
      },
    },
  },
}
export const ListBrokersResponseResponse = {
  description: 'The list of brokers.',
  content: {
    'application/json': {
      schema: BrokerDataListSchema,
      example: {
        kind: 'KafkaBrokerList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers',
          next: null,
        },
        data: [
          {
            kind: 'KafkaBroker',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
              resource_name: 'crn:///kafka=cluster-1/broker=1',
            },
            cluster_id: 'cluster-1',
            broker_id: 1,
            host: 'localhost',
            port: 9291,
            configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/configs',
            },
            partition_replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/partition-replicas',
            },
          },
          {
            kind: 'KafkaBroker',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/2',
              resource_name: 'crn:///kafka=cluster-1/broker=2',
            },
            cluster_id: 'cluster-1',
            broker_id: 2,
            host: 'localhost',
            port: 9292,
            configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/2/configs',
            },
            partition_replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/2/partition-replicas',
            },
          },
          {
            kind: 'KafkaBroker',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/3',
              resource_name: 'crn:///kafka=cluster-1/broker=3',
            },
            cluster_id: 'cluster-1',
            broker_id: 3,
            host: 'localhost',
            port: 9293,
            configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/3/configs',
            },
            partition_replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/3/partition-replicas',
            },
          },
        ],
      },
    },
  },
}
export const ListClusterConfigsResponseResponse = {
  description: 'The list of cluster configs.',
  content: {
    'application/json': {
      schema: ClusterConfigDataListSchema,
      example: {
        kind: 'KafkaClusterConfigList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/broker-configs',
          next: null,
        },
        data: [
          {
            kind: 'KafkaClusterConfig',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/broker-configs/max.connections',
              resource_name: 'crn:///kafka=cluster-1/broker-config=max.connections',
            },
            cluster_id: 'cluster-1',
            config_type: 'BROKER',
            name: 'max.connections',
            value: '1000',
            is_default: false,
            is_read_only: false,
            is_sensitive: false,
            source: 'DYNAMIC_DEFAULT_BROKER_CONFIG',
            synonyms: [
              { name: 'max.connections', value: '1000', source: 'DYNAMIC_DEFAULT_BROKER_CONFIG' },
              { name: 'max.connections', value: '2147483647', source: 'DEFAULT_CONFIG' },
            ],
          },
          {
            kind: 'KafkaClusterConfig',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/broker-configs/compression.type',
              resource_name: 'crn:///kafka=cluster-1/broker-config=compression.type',
            },
            cluster_id: 'cluster-1',
            config_type: 'BROKER',
            name: 'compression.type',
            value: 'gzip',
            is_default: false,
            is_read_only: false,
            is_sensitive: false,
            source: 'DYNAMIC_DEFAULT_BROKER_CONFIG',
            synonyms: [
              { name: 'compression.type', value: 'gzip', source: 'DYNAMIC_DEFAULT_BROKER_CONFIG' },
              { name: 'compression.type', value: 'producer', source: 'DEFAULT_CONFIG' },
            ],
          },
        ],
      },
    },
  },
}
export const ListClustersResponseResponse = {
  description: 'The list of Kafka clusters.',
  content: {
    'application/json': {
      schema: ClusterDataListSchema,
      example: {
        kind: 'KafkaClusterList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters',
          next: null,
        },
        data: [
          {
            kind: 'KafkaCluster',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1',
              resource_name: 'crn:///kafka=cluster-1',
            },
            cluster_id: 'cluster-1',
            controller: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
            },
            acls: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls',
            },
            brokers: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers',
            },
            broker_configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/broker-configs',
            },
            consumer_groups: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups',
            },
            topics: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics',
            },
            partition_reassignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/-/partitions/-/reassignment',
            },
          },
        ],
      },
    },
  },
}
export const ListConsumerAssignmentsResponseResponse = {
  description: 'The list of consumer group assignments.',
  content: {
    'application/json': {
      schema: ConsumerAssignmentDataListSchema,
      example: {
        kind: 'KafkaConsumerAssignmentList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments',
          next: null,
        },
        data: [
          {
            kind: 'KafkaConsumerAssignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments/topic-1/partitions/1',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-1/assignment=topic=1/partition=1',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            consumer_id: 'consumer-1',
            topic_name: 'topic-1',
            partition_id: 1,
            partition: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1',
            },
            lag: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-1/partitions/1',
            },
          },
          {
            kind: 'KafkaConsumerAssignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments/topic-2/partitions/2',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-1/assignment=topic=2/partition=2',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            consumer_id: 'consumer-1',
            topic_name: 'topic-2',
            partition_id: 2,
            partition: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/partitions/2',
            },
            lag: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-2/partitions/2',
            },
          },
          {
            kind: 'KafkaConsumerAssignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments/topic-3/partitions/3',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-1/assignment=topic=3/partition=3',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            consumer_id: 'consumer-1',
            topic_name: 'topic-3',
            partition_id: 3,
            partition: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/partitions/3',
            },
            lag: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-3/partitions/3',
            },
          },
        ],
      },
    },
  },
}
export const ListConsumerGroupsResponseResponse = {
  description: 'The list of consumer groups.',
  content: {
    'application/json': {
      schema: ConsumerGroupDataListSchema,
      example: {
        kind: 'KafkaConsumerGroupList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups',
          next: null,
        },
        data: [
          {
            kind: 'KafkaConsumerGroup',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1',
              resource_name: 'crn:///kafka=cluster-1/consumer-group=consumer-group-1',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            is_simple: false,
            partition_assignor: 'org.apache.kafka.clients.consumer.RoundRobinAssignor',
            state: 'STABLE',
            type: 'CLASSIC',
            is_mixed_consumer_group: false,
            coordinator: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
            },
            consumers: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers',
            },
            lag_summary: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lag-summary',
            },
          },
          {
            kind: 'KafkaConsumerGroup',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-2',
              resource_name: 'crn:///kafka=cluster-1/consumer-group=consumer-group-2',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-2',
            is_simple: false,
            partition_assignor: 'org.apache.kafka.clients.consumer.StickyAssignor',
            state: 'PREPARING_REBALANCE',
            type: 'CLASSIC',
            is_mixed_consumer_group: false,
            coordinator: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/2',
            },
            consumers: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-2/consumers',
            },
            lag_summary: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-2/lag-summary',
            },
          },
          {
            kind: 'KafkaConsumerGroup',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-3',
              resource_name: 'crn:///kafka=cluster-1/consumer-group=consumer-group-3',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-3',
            is_simple: false,
            partition_assignor: 'org.apache.kafka.clients.consumer.RangeAssignor',
            state: 'DEAD',
            type: 'CLASSIC',
            is_mixed_consumer_group: false,
            coordinator: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/3',
            },
            consumers: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-3/consumers',
            },
            lag_summary: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-3/lag-summary',
            },
          },
        ],
      },
    },
  },
}
export const ListConsumerLagsResponseResponse = {
  description: 'The list of consumer lags.',
  content: {
    'application/json': {
      schema: ConsumerLagDataListSchema,
      example: {
        kind: 'KafkaConsumerLagList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags',
          next: null,
        },
        data: [
          {
            kind: 'KafkaConsumerLag',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-1/partitions/1',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/lag=topic-1/partition=1',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            topic_name: 'topic-1',
            partition_id: 1,
            consumer_id: 'consumer-1',
            instance_id: 'consumer-instance-1',
            client_id: 'client-1',
            current_offset: 1,
            log_end_offset: 101,
            lag: 100,
          },
          {
            kind: 'KafkaConsumerLag',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-1/partitions/2',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/lag=topic-1/partition=2',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            topic_name: 'topic-1',
            partition_id: 2,
            consumer_id: 'consumer-2',
            instance_id: 'consumer-instance-2',
            client_id: 'client-2',
            current_offset: 1,
            log_end_offset: 11,
            lag: 10,
          },
          {
            kind: 'KafkaConsumerLag',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-1/partitions/3',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/lag=topic-1/partition=3',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            topic_name: 'topic-1',
            partition_id: 3,
            consumer_id: 'consumer-3',
            instance_id: 'consumer-instance-3',
            client_id: 'client-3',
            current_offset: 1,
            log_end_offset: 1,
            lag: 0,
          },
        ],
      },
    },
  },
}
export const ListConsumersResponseResponse = {
  description: 'The list of consumers.',
  content: {
    'application/json': {
      schema: ConsumerDataListSchema,
      example: {
        kind: 'KafkaConsumerList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers',
          next: null,
        },
        data: [
          {
            kind: 'KafkaConsumer',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-1',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            consumer_id: 'consumer-1',
            instance_id: 'consumer-instance-1',
            client_id: 'client-1',
            assignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments',
            },
          },
          {
            kind: 'KafkaConsumer',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-2',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-2',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            consumer_id: 'consumer-2',
            instance_id: 'consumer-instance-2',
            client_id: 'client-2',
            assignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-2/assignments',
            },
          },
          {
            kind: 'KafkaConsumer',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-2',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-2',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            consumer_id: 'consumer-2',
            instance_id: 'consumer-instance-2',
            client_id: 'client-2',
            assignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-2/assignments',
            },
          },
        ],
      },
    },
  },
}
export const ListPartitionOffsetsResponseResponse = {
  description: 'The earliest and latest offsets of a partition',
  content: {
    'application/json': {
      schema: PartitionWithOffsetsDataSchema,
      example: {
        kind: 'KafkaPartitionWithOffsets',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/offset',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/offset',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-1',
        partition_id: 1,
        earliest_offset: '10L',
        latest_offset: '100L',
      },
    },
  },
}
export const ListPartitionsResponseResponse = {
  description: 'The list of partitions.',
  content: {
    'application/json': {
      schema: PartitionDataListSchema,
      example: {
        kind: 'KafkaPartitionList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions',
          next: null,
        },
        data: [
          {
            kind: 'KafkaPartition',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            leader: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas/1',
            },
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas',
            },
            reassignment: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/reassignment',
            },
          },
          {
            kind: 'KafkaPartition',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=2',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 2,
            leader: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2/replicas/2',
            },
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2/replicas',
            },
            reassignment: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2/reassignment',
            },
          },
          {
            kind: 'KafkaPartition',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/3',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=3',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 3,
            leader: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/3/replicas/3',
            },
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/3/replicas',
            },
            reassignment: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/3/reassignment',
            },
          },
        ],
      },
    },
  },
}
export const ListReplicasResponseResponse = {
  description: 'The list of replicas.',
  content: {
    'application/json': {
      schema: ReplicaDataListSchema,
      example: {
        kind: 'KafkaReplicaList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas',
          next: null,
        },
        data: [
          {
            kind: 'KafkaReplica',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas/1',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/replica=1',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            broker_id: 1,
            is_leader: true,
            is_in_sync: true,
            broker: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
            },
          },
          {
            kind: 'KafkaReplica',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas/2',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/replica=2',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            broker_id: 2,
            is_leader: false,
            is_in_sync: true,
            broker: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/2',
            },
          },
          {
            kind: 'KafkaReplica',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas/3',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/replica=3',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            broker_id: 3,
            is_leader: false,
            is_in_sync: false,
            broker: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/3',
            },
          },
        ],
      },
    },
  },
}
export const ListTopicConfigsResponseResponse = {
  description: 'The list of cluster configs.',
  content: {
    'application/json': {
      schema: TopicConfigDataListSchema,
      example: {
        kind: 'KafkaTopicConfigList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/configs',
          next: null,
        },
        data: [
          {
            kind: 'KafkaTopicConfig',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/configs/cleanup.policy',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/config=cleanup.policy',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            name: 'cleanup.policy',
            value: 'compact',
            is_default: false,
            is_read_only: false,
            is_sensitive: false,
            source: 'DYNAMIC_TOPIC_CONFIG',
            synonyms: [
              { name: 'cleanup.policy', value: 'compact', source: 'DYNAMIC_TOPIC_CONFIG' },
              { name: 'cleanup.policy', value: 'delete', source: 'DEFAULT_CONFIG' },
            ],
          },
          {
            kind: 'KafkaTopicConfig',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/configs/compression.type',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/config=compression.type',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            name: 'compression.type',
            value: 'gzip',
            is_default: false,
            is_read_only: false,
            is_sensitive: false,
            source: 'DYNAMIC_TOPIC_CONFIG',
            synonyms: [
              { name: 'compression.type', value: 'gzip', source: 'DYNAMIC_TOPIC_CONFIG' },
              { name: 'compression.type', value: 'producer', source: 'DEFAULT_CONFIG' },
            ],
          },
        ],
      },
    },
  },
}
export const ListTopicsResponseResponse = {
  description: 'The list of topics.',
  content: {
    'application/json': {
      schema: TopicDataListSchema,
      example: {
        kind: 'KafkaTopicList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics',
          next: null,
        },
        data: [
          {
            kind: 'KafkaTopic',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            is_internal: false,
            replication_factor: 3,
            partitions_count: 1,
            partitions: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions',
            },
            configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/configs',
            },
            partition_reassignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/-/reassignments',
            },
          },
          {
            kind: 'KafkaTopic',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-2',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-2',
            is_internal: true,
            replication_factor: 4,
            partitions_count: 1,
            partitions: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/partitions',
            },
            configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/configs',
            },
            partition_reassignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/partitions/-/reassignments',
            },
          },
          {
            kind: 'KafkaTopic',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-3',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-3',
            is_internal: false,
            replication_factor: 5,
            partitions_count: 1,
            partitions: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/partitions',
            },
            configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/configs',
            },
            partition_reassignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/partitions/-/reassignments',
            },
          },
        ],
      },
    },
  },
}
export const ProduceBatchResponseResponse = {
  description:
    'The response containing a delivery report for each record produced to a topic.\nA separate delivery report will be returned, in the same order, each with its own error_code.',
  content: {
    'application/json': {
      schema: ProduceBatchResponseSchema,
      examples: {
        produce_batch_record_success: {
          description: 'The records were successfully produced to the topic.',
          value: {
            successes: [
              {
                id: '1',
                cluster_id: 'cluster-1',
                topic_name: 'topic-1',
                partition_id: 1,
                offset: 0,
                timestamp: '2021-02-05T19:14:42Z',
                key: { type: 'BINARY', size: 7 },
                value: { type: 'JSON', size: 15 },
              },
              {
                id: '2',
                cluster_id: 'cluster-1',
                topic_name: 'topic-1',
                partition_id: 1,
                offset: 1,
                timestamp: '2021-02-05T19:14:43Z',
                key: { type: 'BINARY', size: 7 },
                value: { type: 'JSON', size: 15 },
              },
            ],
            failures: [],
          },
        },
        produce_batch_record_success_and_failure: {
          description: 'One record was produced to the topic successfully, and one failed.',
          value: {
            successes: [
              {
                id: '1',
                cluster_id: 'cluster-1',
                topic_name: 'topic-1',
                partition_id: 1,
                offset: 0,
                timestamp: '2021-02-05T19:14:42Z',
                key: { type: 'BINARY', size: 7 },
                value: { type: 'JSON', size: 15 },
              },
            ],
            failures: [
              { id: '2', error_code: 400, message: 'Bad Request: data=1 is not a base64 string.' },
            ],
          },
        },
      },
    },
  },
}
export const ProduceResponseResponse = {
  description:
    'The response containing a delivery report for a record produced to a topic. In streaming mode,\nfor each record sent, a separate delivery report will be returned, in the same order,\neach with its own error_code.',
  content: {
    'application/json': {
      schema: ProduceResponseSchema,
      examples: {
        produce_record_success: {
          description: 'The record was successfully produced to the topic.',
          value: {
            error_code: 200,
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            offset: 0,
            timestamp: '2021-02-05T19:14:42Z',
            key: { type: 'BINARY', size: 7 },
            value: { type: 'JSON', size: 15 },
          },
        },
        produce_record_bad_binary_data: {
          description: 'Thrown when sending a BINARY value which is not a base64-encoded string.',
          value: { error_code: 400, message: 'Bad Request: data=1 is not a base64 string.' },
        },
      },
    },
  },
}
export const SearchAclsResponseResponse = {
  description: 'The list of ACLs.',
  content: {
    'application/json': {
      schema: AclDataListSchema,
      example: {
        kind: 'KafkaAclList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls?principal=User%3Aalice',
        },
        data: [
          {
            kind: 'KafkaAcl',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls?resource_type=TOPIC&resource_name=topic-&pattern_type=PREFIXED&principal=User%3Aalice&host=*&operation=ALL&permission=ALLOW',
            },
            cluster_id: 'cluster-1',
            resource_type: 'TOPIC',
            resource_name: 'topic-',
            pattern_type: 'PREFIXED',
            principal: 'User:alice',
            host: '*',
            operation: 'ALL',
            permission: 'ALLOW',
          },
          {
            kind: 'KafkaAcl',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls?resource_type=CLUSTER&resource_name=kafka-cluster&pattern_type=LITERAL&principal=User%3Aalice&host=*&operation=DESCRIBE&permission=DENY',
            },
            cluster_id: 'cluster-1',
            resource_type: 'CLUSTER',
            resource_name: 'kafka-cluster',
            pattern_type: 'LITERAL',
            principal: 'User:alice',
            host: '*',
            operation: 'DESCRIBE',
            permission: 'DENY',
          },
        ],
      },
    },
  },
}
export const SearchReassignmentsByTopicResponseResponse = {
  description: 'The ongoing replicas reassignments.',
  content: {
    'application/json': {
      schema: ReassignmentDataListSchema,
      example: {
        kind: 'KafkaReassignmentList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/-/partitions/-/reassignment',
          next: null,
        },
        data: [
          {
            kind: 'KafkaReassignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/reassignment',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/reassignment',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            adding_replicas: [1, 2],
            removing_replicas: [3],
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas',
            },
          },
          {
            kind: 'KafkaReassignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2/reassignment',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=2/reassignment',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 2,
            adding_replicas: [1],
            removing_replicas: [2, 3],
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2/replicas',
            },
          },
          {
            kind: 'KafkaReassignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/3/reassignment',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=3/reassignment',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 3,
            adding_replicas: [3],
            removing_replicas: [1, 2],
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/3/replicas',
            },
          },
        ],
      },
    },
  },
}
export const SearchReplicasByBrokerResponseResponse = {
  description: 'The list of replicas.',
  content: {
    'application/json': {
      schema: ReplicaDataListSchema,
      example: {
        kind: 'KafkaReplicaList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/partition-replicas',
          next: null,
        },
        data: [
          {
            kind: 'KafkaReplica',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2/replicas/1',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=2/replica=1',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 2,
            broker_id: 1,
            is_leader: true,
            is_in_sync: true,
            broker: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
            },
          },
          {
            kind: 'KafkaReplica',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/partitions/3/replicas/1',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-3/partition=3/replica=1',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-2',
            partition_id: 3,
            broker_id: 1,
            is_leader: false,
            is_in_sync: true,
            broker: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
            },
          },
          {
            kind: 'KafkaReplica',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/partitions/1/replicas/1',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-3/partition=1/replica=1',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-3',
            partition_id: 1,
            broker_id: 1,
            is_leader: false,
            is_in_sync: false,
            broker: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
            },
          },
        ],
      },
    },
  },
}
export const BadRequestErrorResponseResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        bad_request_cannot_deserialize: {
          description: 'Thrown when trying to deserialize an integer from non-integer data.',
          value: {
            error_code: 400,
            message:
              'Cannot deserialize value of type `java.lang.Integer` from String "A": not a valid `java.lang.Integer` value',
          },
        },
      },
    },
  },
}
export const BadRequestErrorResponseCreateAclsResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        create_acls_cluster_name_invalid: {
          description:
            'Thrown when creating an ACL for a CLUSTER resource specifying the wrong resource name.',
          value: {
            error_code: 40002,
            message: 'The only valid name for the CLUSTER resource is kafka-cluster"',
          },
        },
      },
    },
  },
}
export const BadRequestErrorResponseCreateTopicResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        create_topic_already_exists: {
          description:
            'Thrown when trying to create a topic with a name already used by an existing topic.',
          value: { error_code: 40002, message: "Topic 'my-topic' already exists." },
        },
        create_topic_replication_factor_too_large: {
          description:
            'Thrown when trying to create a topic with a replication factor larger than the number of brokers.',
          value: {
            error_code: 40002,
            message: 'Replication factor: 2 larger than available brokers: 1.',
          },
        },
      },
    },
  },
}
export const BadRequestErrorResponseDeleteAclsResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        delete_acls_unspecified_resource_type: {
          description:
            'Thrown when trying to delete ACLs without specifying a valid resource type.',
          value: { error_code: 400, message: 'resource_type cannot be unspecified or UNKNOWN' },
        },
      },
    },
  },
}
export const BadRequestErrorResponseProduceRecordsResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        header_not_base64_encoded: {
          description: 'Thrown when headers in the produce-record are not base64 encoded.',
          value: {
            error_code: 400,
            message:
              "Cannot deserialize value of type `byte[]` from String \"\": Unexpected end of base64-encoded String: base64 variant 'MIME-NO-LINEFEEDS' expects padding (one or more '=' characters) at the end. This Base64Variant might have been incorrectly configured",
          },
        },
      },
    },
  },
}
export const UnprocessableEntityProduceRecordResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        produce_record_empty_request_body: {
          description: 'Thrown when the request body is empty.',
          value: {
            error_code: 422,
            message: 'Payload error. Request body is empty. Data is required.',
          },
        },
      },
    },
  },
}
export const BadRequestErrorResponseUpdatePartitionCountTopicResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        topic_update_partitions_invalid: {
          description: 'Thrown when trying to update the number of partitions incorrectly.',
          value: { error_code: 40002, message: 'Topic already has 1 partitions.' },
        },
      },
    },
  },
}
export const UnauthorizedErrorResponseResponse = {
  description:
    'Indicates a client authentication error. Kafka authentication failures will contain error code 40101 in the response body.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        kafka_authentication_failed: {
          description: 'Thrown when using Basic authentication with wrong Kafka credentials.',
          value: { error_code: 40101, message: 'Authentication failed' },
        },
      },
    },
  },
}
export const ForbiddenErrorResponseResponse = {
  description:
    'Indicates a client authorization error. Kafka authorization failures will contain error code 40301 in the response body.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        kafka_authorization_failed: {
          description:
            'Thrown when the caller is not authorized to perform the underlying operation.',
          value: { error_code: 40301, message: 'Request is not authorized' },
        },
      },
    },
  },
}
export const NotFoundErrorResponseResponse = {
  description:
    'Indicates attempted access to an unreachable or non-existing resource like e.g. an unknown topic or partition. GET requests to endpoints not allowed in the accesslists will also result in this response.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        endpoint_not_found: {
          description: 'Thrown for generic HTTP 404 errors.',
          value: { error_code: 404, message: 'HTTP 404 Not Found' },
        },
        cluster_not_found: {
          description: 'Thrown when using a non-existing cluster ID.',
          value: { error_code: 404, message: 'Cluster my-cluster cannot be found.' },
        },
        unknown_topic_or_partition: {
          description: 'Thrown when using a non-existing topic name or partition ID.',
          value: { error_code: 40403, message: 'This server does not host this topic-partition.' },
        },
      },
    },
  },
}
export const TooManyRequestsErrorResponseResponse = {
  description:
    'Indicates that a rate limit threshold has been reached, and the client should retry again later.',
  content: {
    'text/html': {
      schema: z.string(),
      example: {
        description: "A sample response from Jetty's DoSFilter.",
        value:
          '<html> <head> <meta http-equiv="Content-Type" content="text/html;charset=utf-8"/> <title>Error 429 Too Many Requests</title> </head> <body> <h2>HTTP ERROR 429 Too Many Requests</h2> <table> <tr> <th>URI:</th> <td>/v3/clusters/my-cluster</td> </tr> <tr> <th>STATUS:</th> <td>429</td> </tr> <tr> <th>MESSAGE:</th> <td>Too Many Requests</td> </tr> <tr> <th>SERVLET:</th> <td>default</td> </tr> </table> </body> </html>',
      },
    },
  },
}
export const RequestEntityTooLargeErrorResponseResponse = {
  description:
    'This implies the client is sending a request payload that is larger than the maximum message size the server can accept.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        produce_records_expects_json: {
          description: 'Thrown by /records API if payload size exceeds the message max size',
          value: {
            error_code: 413,
            message:
              'The request included a message larger than the maximum message size the server can accept.',
          },
        },
      },
    },
  },
}
export const UnsupportedMediaTypeErrorResponseResponse = {
  description:
    'This implies the client is sending the request payload format in an unsupported format.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        produce_records_expects_json: {
          description:
            "Thrown by /records API if payload format content-type doesn't match expected application/json",
          value: { error_code: 415, message: 'HTTP 415 Unsupported Media Type' },
        },
      },
    },
  },
}
export const ServerErrorResponseResponse = {
  description:
    'A server-side problem that might not be addressable from the client side. Retriable Kafka errors will contain error code 50003 in the response body.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        generic_internal_server_error: {
          description: 'Thrown for generic HTTP 500 errors.',
          value: { error_code: 500, message: 'Internal Server Error' },
        },
      },
    },
  },
}

export const getClustersHandler = defineHandler({ response: ClusterDataListSchema })

export const getClustersClusterIdHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  response: ClusterDataSchema,
})

export const postClustersClusterIdAclsBatchHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  json: CreateAclRequestDataListSchema,
})

export const getClustersClusterIdAclsHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  query: z.object({
    resource_type: AclResourceTypeSchema.exactOptional(),
    resource_name: z.string().exactOptional(),
    pattern_type: AclPatternTypeSchema.exactOptional(),
    principal: z.string().exactOptional(),
    host: z.string().exactOptional(),
    operation: AclOperationSchema.exactOptional(),
    permission: AclPermissionSchema.exactOptional(),
  }),
  response: AclDataListSchema,
})

export const postClustersClusterIdAclsHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  json: CreateAclRequestDataSchema,
})

export const deleteClustersClusterIdAclsHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  query: z.object({
    resource_type: AclResourceTypeSchema,
    resource_name: z.string().exactOptional(),
    pattern_type: AclPatternTypeSchema,
    principal: z.string().exactOptional(),
    host: z.string().exactOptional(),
    operation: AclOperationSchema,
    permission: AclPermissionSchema,
  }),
  response: z.object({ data: z.array(AclDataSchema) }),
})

export const getClustersClusterIdBrokerConfigsHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  response: ClusterConfigDataListSchema,
})

export const postClustersClusterIdBrokerConfigsAlterHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  json: AlterConfigBatchRequestDataSchema,
})

export const getClustersClusterIdBrokerConfigsNameHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), name: z.string() }),
  response: ClusterConfigDataSchema,
})

export const putClustersClusterIdBrokerConfigsNameHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), name: z.string() }),
  json: UpdateConfigRequestDataSchema,
})

export const deleteClustersClusterIdBrokerConfigsNameHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), name: z.string() }),
})

export const getClustersClusterIdBrokersHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  response: BrokerDataListSchema,
})

export const getClustersClusterIdBrokersBrokerIdHandler = defineHandler({
  param: z.object({
    cluster_id: z.string(),
    broker_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: BrokerDataSchema,
})

export const getClustersClusterIdBrokersConfigsHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  response: BrokerConfigDataListSchema,
})

export const getClustersClusterIdBrokersBrokerIdConfigsHandler = defineHandler({
  param: z.object({
    cluster_id: z.string(),
    broker_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: BrokerConfigDataListSchema,
})

export const postClustersClusterIdBrokersBrokerIdConfigsAlterHandler = defineHandler({
  param: z.object({
    cluster_id: z.string(),
    broker_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AlterConfigBatchRequestDataSchema,
})

export const getClustersClusterIdBrokersBrokerIdConfigsNameHandler = defineHandler({
  param: z.object({
    cluster_id: z.string(),
    broker_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    name: z.string(),
  }),
  response: BrokerConfigDataSchema,
})

export const putClustersClusterIdBrokersBrokerIdConfigsNameHandler = defineHandler({
  param: z.object({
    cluster_id: z.string(),
    broker_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    name: z.string(),
  }),
  json: UpdateConfigRequestDataSchema,
})

export const deleteClustersClusterIdBrokersBrokerIdConfigsNameHandler = defineHandler({
  param: z.object({
    cluster_id: z.string(),
    broker_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    name: z.string(),
  }),
})

export const getClustersClusterIdBrokersBrokerIdPartitionReplicasHandler = defineHandler({
  param: z.object({
    cluster_id: z.string(),
    broker_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ReplicaDataListSchema,
})

export const getClustersClusterIdConsumerGroupsHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  response: ConsumerGroupDataListSchema,
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), consumer_group_id: z.string() }),
  response: ConsumerGroupDataSchema,
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), consumer_group_id: z.string() }),
  response: ConsumerDataListSchema,
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), consumer_group_id: z.string() }),
  response: ConsumerGroupLagSummaryDataSchema,
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdLagsHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), consumer_group_id: z.string() }),
  response: ConsumerLagDataListSchema,
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdHandler =
  defineHandler({
    param: z.object({
      cluster_id: z.string(),
      consumer_group_id: z.string(),
      topic_name: z.string(),
      partition_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    response: ConsumerLagDataSchema,
  })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdHandler =
  defineHandler({
    param: z.object({
      cluster_id: z.string(),
      consumer_group_id: z.string(),
      consumer_id: z.string(),
    }),
    response: ConsumerDataSchema,
  })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsHandler =
  defineHandler({
    param: z.object({
      cluster_id: z.string(),
      consumer_group_id: z.string(),
      consumer_id: z.string(),
    }),
    response: ConsumerAssignmentDataListSchema,
  })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdHandler =
  defineHandler({
    param: z.object({
      cluster_id: z.string(),
      consumer_group_id: z.string(),
      consumer_id: z.string(),
      topic_name: z.string(),
      partition_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    response: ConsumerAssignmentDataSchema,
  })

export const getClustersClusterIdTopicsHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  response: TopicDataListSchema,
})

export const postClustersClusterIdTopicsHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  json: CreateTopicRequestDataSchema,
  response: TopicDataSchema,
})

export const getClustersClusterIdTopicsTopicNameHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), topic_name: z.string() }),
  query: z.object({ include_authorized_operations: z.stringbool().exactOptional() }),
  response: TopicDataSchema,
})

export const deleteClustersClusterIdTopicsTopicNameHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), topic_name: z.string() }),
})

export const patchClustersClusterIdTopicsTopicNameHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), topic_name: z.string() }),
  json: UpdatePartitionCountRequestDataSchema,
  response: TopicDataSchema,
})

export const getClustersClusterIdTopicsTopicNameConfigsHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), topic_name: z.string() }),
  response: TopicConfigDataListSchema,
})

export const postClustersClusterIdTopicsTopicNameConfigsAlterHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), topic_name: z.string() }),
  json: AlterConfigBatchRequestDataSchema,
})

export const getClustersClusterIdTopicsTopicNameConfigsNameHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), topic_name: z.string(), name: z.string() }),
  response: TopicConfigDataSchema,
})

export const putClustersClusterIdTopicsTopicNameConfigsNameHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), topic_name: z.string(), name: z.string() }),
  json: UpdateConfigRequestDataSchema,
})

export const deleteClustersClusterIdTopicsTopicNameConfigsNameHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), topic_name: z.string(), name: z.string() }),
})

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetHandler = defineHandler({
  param: z.object({
    cluster_id: z.string(),
    topic_name: z.string(),
    partition_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ offset_type: z.string().exactOptional() }),
  response: PartitionWithOffsetsDataSchema,
})

export const getClustersClusterIdTopicsTopicNamePartitionsHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), topic_name: z.string() }),
  response: PartitionDataListSchema,
})

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdHandler = defineHandler({
  param: z.object({
    cluster_id: z.string(),
    topic_name: z.string(),
    partition_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PartitionDataSchema,
})

export const getClustersClusterIdTopicsPartitionsReassignmentHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  response: ReassignmentDataListSchema,
})

export const getClustersClusterIdTopicsTopicNamePartitionsReassignmentHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), topic_name: z.string() }),
  response: ReassignmentDataListSchema,
})

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentHandler =
  defineHandler({
    param: z.object({
      cluster_id: z.string(),
      topic_name: z.string(),
      partition_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    response: ReassignmentDataSchema,
  })

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasHandler =
  defineHandler({
    param: z.object({
      cluster_id: z.string(),
      topic_name: z.string(),
      partition_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    response: ReplicaDataListSchema,
  })

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdHandler =
  defineHandler({
    param: z.object({
      cluster_id: z.string(),
      topic_name: z.string(),
      partition_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      broker_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    response: ReplicaDataSchema,
  })

export const getClustersClusterIdTopicsConfigsHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  response: TopicConfigDataListSchema,
})

export const postClustersClusterIdTopicsTopicNameRecordsHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), topic_name: z.string() }),
  json: ProduceRequestSchema,
  response: ProduceResponseSchema,
})

export const postClustersClusterIdTopicsTopicNameRecordsBatchHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), topic_name: z.string() }),
  json: ProduceBatchRequestSchema,
  response: ProduceBatchResponseSchema,
})

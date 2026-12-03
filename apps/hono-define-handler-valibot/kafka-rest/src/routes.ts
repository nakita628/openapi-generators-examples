import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResourceMetadataSchema = v.object({
  self: v.string(),
  resource_name: v.optional(v.nullable(v.string())),
})

export type ResourceMetadata = v.InferOutput<typeof ResourceMetadataSchema>

export const ResourceSchema = v.object({ kind: v.string(), metadata: ResourceMetadataSchema })

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ConfigSourceSchema = v.string()

export type ConfigSource = v.InferOutput<typeof ConfigSourceSchema>

export const ConfigSynonymDataSchema = v.object({
  name: v.string(),
  value: v.optional(v.nullable(v.string())),
  source: ConfigSourceSchema,
})

export type ConfigSynonymData = v.InferOutput<typeof ConfigSynonymDataSchema>

export const AbstractConfigDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    name: v.string(),
    value: v.optional(v.nullable(v.string())),
    is_default: v.boolean(),
    is_read_only: v.boolean(),
    is_sensitive: v.boolean(),
    source: ConfigSourceSchema,
    synonyms: v.array(ConfigSynonymDataSchema),
  }),
])

export type AbstractConfigData = v.InferOutput<typeof AbstractConfigDataSchema>

export const AclResourceTypeSchema = v.picklist([
  'UNKNOWN',
  'ANY',
  'TOPIC',
  'GROUP',
  'CLUSTER',
  'TRANSACTIONAL_ID',
  'DELEGATION_TOKEN',
])

export type AclResourceType = v.InferOutput<typeof AclResourceTypeSchema>

export const AclPatternTypeSchema = v.string()

export type AclPatternType = v.InferOutput<typeof AclPatternTypeSchema>

export const AclOperationSchema = v.string()

export type AclOperation = v.InferOutput<typeof AclOperationSchema>

export const AclPermissionSchema = v.string()

export type AclPermission = v.InferOutput<typeof AclPermissionSchema>

export const AclDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    resource_type: AclResourceTypeSchema,
    resource_name: v.string(),
    pattern_type: AclPatternTypeSchema,
    principal: v.string(),
    host: v.string(),
    operation: AclOperationSchema,
    permission: AclPermissionSchema,
  }),
])

export type AclData = v.InferOutput<typeof AclDataSchema>

export const ResourceCollectionMetadataSchema = v.object({
  self: v.string(),
  next: v.optional(v.nullable(v.string())),
})

export type ResourceCollectionMetadata = v.InferOutput<typeof ResourceCollectionMetadataSchema>

export const ResourceCollectionSchema = v.object({
  kind: v.string(),
  metadata: ResourceCollectionMetadataSchema,
})

export type ResourceCollection = v.InferOutput<typeof ResourceCollectionSchema>

export const AclDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(AclDataSchema) }),
])

export type AclDataList = v.InferOutput<typeof AclDataListSchema>

export const AlterConfigBatchRequestDataSchema = v.object({
  data: v.array(
    v.object({
      name: v.string(),
      value: v.optional(v.nullable(v.string())),
      operation: v.optional(v.nullable(v.string())),
    }),
  ),
  validate_only: v.optional(v.boolean()),
})

export type AlterConfigBatchRequestData = v.InferOutput<typeof AlterConfigBatchRequestDataSchema>

export const AnyValueSchema = v.nullable(v.any())

export type AnyValue = v.InferOutput<typeof AnyValueSchema>

export const AuthorizedOperationsSchema = v.array(v.string())

export type AuthorizedOperations = v.InferOutput<typeof AuthorizedOperationsSchema>

export const BrokerConfigDataSchema = v.intersect([
  AbstractConfigDataSchema,
  v.object({ broker_id: v.pipe(v.number(), v.integer()) }),
])

export type BrokerConfigData = v.InferOutput<typeof BrokerConfigDataSchema>

export const BrokerConfigDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(BrokerConfigDataSchema) }),
])

export type BrokerConfigDataList = v.InferOutput<typeof BrokerConfigDataListSchema>

export const RelationshipSchema = v.object({ related: v.string() })

export type Relationship = v.InferOutput<typeof RelationshipSchema>

export const BrokerDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    broker_id: v.pipe(v.number(), v.integer()),
    host: v.optional(v.nullable(v.string())),
    port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    rack: v.optional(v.nullable(v.string())),
    configs: RelationshipSchema,
    partition_replicas: RelationshipSchema,
  }),
])

export type BrokerData = v.InferOutput<typeof BrokerDataSchema>

export const BrokerDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(BrokerDataSchema) }),
])

export type BrokerDataList = v.InferOutput<typeof BrokerDataListSchema>

export const ClusterConfigTypeSchema = v.string()

export type ClusterConfigType = v.InferOutput<typeof ClusterConfigTypeSchema>

export const ClusterConfigDataSchema = v.intersect([
  AbstractConfigDataSchema,
  v.object({ config_type: ClusterConfigTypeSchema }),
])

export type ClusterConfigData = v.InferOutput<typeof ClusterConfigDataSchema>

export const ClusterConfigDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ClusterConfigDataSchema) }),
])

export type ClusterConfigDataList = v.InferOutput<typeof ClusterConfigDataListSchema>

export const ClusterDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    controller: v.optional(RelationshipSchema),
    acls: RelationshipSchema,
    brokers: RelationshipSchema,
    broker_configs: RelationshipSchema,
    consumer_groups: RelationshipSchema,
    topics: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
  }),
])

export type ClusterData = v.InferOutput<typeof ClusterDataSchema>

export const ClusterDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ClusterDataSchema) }),
])

export type ClusterDataList = v.InferOutput<typeof ClusterDataListSchema>

export const CreateAclRequestDataSchema = v.object({
  resource_type: AclResourceTypeSchema,
  resource_name: v.string(),
  pattern_type: AclPatternTypeSchema,
  principal: v.string(),
  host: v.string(),
  operation: AclOperationSchema,
  permission: AclPermissionSchema,
})

export type CreateAclRequestData = v.InferOutput<typeof CreateAclRequestDataSchema>

export const CreateAclRequestDataListSchema = v.object({
  data: v.array(CreateAclRequestDataSchema),
})

export type CreateAclRequestDataList = v.InferOutput<typeof CreateAclRequestDataListSchema>

export const CreateTopicRequestDataSchema = v.object({
  topic_name: v.string(),
  partitions_count: v.optional(v.pipe(v.number(), v.integer())),
  replication_factor: v.optional(v.pipe(v.number(), v.integer())),
  replicas_assignments: v.optional(v.record(v.string(), v.array(v.pipe(v.number(), v.integer())))),
  configs: v.optional(
    v.array(v.object({ name: v.string(), value: v.optional(v.nullable(v.string())) })),
  ),
  validate_only: v.optional(v.boolean()),
})

export type CreateTopicRequestData = v.InferOutput<typeof CreateTopicRequestDataSchema>

export const ConsumerAssignmentDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    consumer_group_id: v.string(),
    consumer_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(v.number(), v.integer()),
    partition: RelationshipSchema,
    lag: RelationshipSchema,
  }),
])

export type ConsumerAssignmentData = v.InferOutput<typeof ConsumerAssignmentDataSchema>

export const ConsumerAssignmentDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ConsumerAssignmentDataSchema) }),
])

export type ConsumerAssignmentDataList = v.InferOutput<typeof ConsumerAssignmentDataListSchema>

export const ConsumerDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    consumer_group_id: v.string(),
    consumer_id: v.string(),
    instance_id: v.optional(v.nullable(v.string())),
    client_id: v.string(),
    assignments: RelationshipSchema,
  }),
])

export type ConsumerData = v.InferOutput<typeof ConsumerDataSchema>

export const ConsumerDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ConsumerDataSchema) }),
])

export type ConsumerDataList = v.InferOutput<typeof ConsumerDataListSchema>

export const ConsumerGroupStateSchema = v.string()

export type ConsumerGroupState = v.InferOutput<typeof ConsumerGroupStateSchema>

export const ConsumerGroupTypeSchema = v.string()

export type ConsumerGroupType = v.InferOutput<typeof ConsumerGroupTypeSchema>

export const ConsumerGroupDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    consumer_group_id: v.string(),
    is_simple: v.boolean(),
    partition_assignor: v.string(),
    state: ConsumerGroupStateSchema,
    type: ConsumerGroupTypeSchema,
    is_mixed_consumer_group: v.boolean(),
    coordinator: RelationshipSchema,
    consumers: RelationshipSchema,
    lag_summary: RelationshipSchema,
  }),
])

export type ConsumerGroupData = v.InferOutput<typeof ConsumerGroupDataSchema>

export const ConsumerGroupDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ConsumerGroupDataSchema) }),
])

export type ConsumerGroupDataList = v.InferOutput<typeof ConsumerGroupDataListSchema>

export const ConsumerLagDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    consumer_group_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(v.number(), v.integer()),
    current_offset: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    log_end_offset: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lag: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    consumer_id: v.string(),
    instance_id: v.optional(v.nullable(v.string())),
    client_id: v.string(),
  }),
])

export type ConsumerLagData = v.InferOutput<typeof ConsumerLagDataSchema>

export const ConsumerLagDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ConsumerLagDataSchema) }),
])

export type ConsumerLagDataList = v.InferOutput<typeof ConsumerLagDataListSchema>

export const ConsumerGroupLagSummaryDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    consumer_group_id: v.string(),
    max_lag_consumer_id: v.string(),
    max_lag_instance_id: v.optional(v.nullable(v.string())),
    max_lag_client_id: v.string(),
    max_lag_topic_name: v.string(),
    max_lag_partition_id: v.pipe(v.number(), v.integer()),
    max_lag: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total_lag: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    max_lag_consumer: RelationshipSchema,
    max_lag_partition: RelationshipSchema,
  }),
])

export type ConsumerGroupLagSummaryData = v.InferOutput<typeof ConsumerGroupLagSummaryDataSchema>

export const ErrorSchema = v.object({
  error_code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  message: v.nullable(v.string()),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const PartitionDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(v.number(), v.integer()),
    leader: v.optional(RelationshipSchema),
    replicas: RelationshipSchema,
    reassignment: RelationshipSchema,
  }),
])

export type PartitionData = v.InferOutput<typeof PartitionDataSchema>

export const PartitionDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(PartitionDataSchema) }),
])

export type PartitionDataList = v.InferOutput<typeof PartitionDataListSchema>

export const PartitionWithOffsetsDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(v.number(), v.integer()),
    earliest_offset: v.any(),
    latest_offset: v.any(),
  }),
])

export type PartitionWithOffsetsData = v.InferOutput<typeof PartitionWithOffsetsDataSchema>

export const ProduceResponseDataSchema = v.nullable(
  v.object({
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    type: v.nullable(v.string()),
    subject: v.optional(v.nullable(v.string())),
    schema_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    schema_version: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  }),
)

export type ProduceResponseData = v.InferOutput<typeof ProduceResponseDataSchema>

export const ProduceBatchResponseSuccessEntrySchema = v.object({
  id: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
    v.description('Batch entry ID.'),
  ),
  cluster_id: v.optional(v.string()),
  topic_name: v.optional(v.string()),
  partition_id: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  offset: v.optional(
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
  ),
  timestamp: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  key: v.optional(ProduceResponseDataSchema),
  value: v.optional(ProduceResponseDataSchema),
})

export type ProduceBatchResponseSuccessEntry = v.InferOutput<
  typeof ProduceBatchResponseSuccessEntrySchema
>

export const ProduceBatchResponseFailureEntrySchema = v.object({
  id: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
    v.description('Batch entry ID.'),
  ),
  error_code: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Error code.'),
  ),
  message: v.optional(v.pipe(v.string(), v.description('Error message.'))),
})

export type ProduceBatchResponseFailureEntry = v.InferOutput<
  typeof ProduceBatchResponseFailureEntrySchema
>

export const ProduceBatchResponseSchema = v.pipe(
  v.partial(
    v.object({
      successes: v.pipe(
        v.array(ProduceBatchResponseSuccessEntrySchema),
        v.description('Successful batch results.'),
      ),
      failures: v.pipe(
        v.array(ProduceBatchResponseFailureEntrySchema),
        v.description('Failed batch results.'),
      ),
    }),
  ),
  v.description('Response for producing a batch of records.'),
)

export type ProduceBatchResponse = v.InferOutput<typeof ProduceBatchResponseSchema>

export const ProduceResponseSchema = v.object({
  error_code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  message: v.optional(v.string()),
  cluster_id: v.optional(v.string()),
  topic_name: v.optional(v.string()),
  partition_id: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  offset: v.optional(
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
  ),
  timestamp: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  key: v.optional(ProduceResponseDataSchema),
  value: v.optional(ProduceResponseDataSchema),
})

export type ProduceResponse = v.InferOutput<typeof ProduceResponseSchema>

export const ProduceRequestHeaderSchema = v.object({
  name: v.string(),
  value: v.optional(v.nullable(v.string())),
})

export type ProduceRequestHeader = v.InferOutput<typeof ProduceRequestHeaderSchema>

export const ProduceRequestDataSchema = v.nullable(
  v.partial(
    v.object({
      type: v.string(),
      subject: v.nullable(v.string()),
      subject_name_strategy: v.nullable(v.string()),
      schema_id: v.nullable(v.pipe(v.number(), v.integer())),
      schema_version: v.nullable(v.pipe(v.number(), v.integer())),
      schema: v.nullable(v.string()),
      data: AnyValueSchema,
    }),
  ),
)

export type ProduceRequestData = v.InferOutput<typeof ProduceRequestDataSchema>

export const ProduceBatchRequestEntrySchema = v.object({
  id: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
    v.description('Batch entry ID.'),
  ),
  partition_id: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  headers: v.optional(v.array(ProduceRequestHeaderSchema)),
  key: v.optional(ProduceRequestDataSchema),
  value: v.optional(ProduceRequestDataSchema),
  timestamp: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type ProduceBatchRequestEntry = v.InferOutput<typeof ProduceBatchRequestEntrySchema>

export const ProduceBatchRequestSchema = v.pipe(
  v.object({ entries: v.array(ProduceBatchRequestEntrySchema) }),
  v.description('Request for producing a batch of records.'),
)

export type ProduceBatchRequest = v.InferOutput<typeof ProduceBatchRequestSchema>

export const ProduceRequestSchema = v.partial(
  v.object({
    partition_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    headers: v.array(ProduceRequestHeaderSchema),
    key: ProduceRequestDataSchema,
    value: ProduceRequestDataSchema,
    timestamp: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type ProduceRequest = v.InferOutput<typeof ProduceRequestSchema>

export const ReassignmentDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(v.number(), v.integer()),
    adding_replicas: v.array(v.pipe(v.number(), v.integer())),
    removing_replicas: v.array(v.pipe(v.number(), v.integer())),
    replicas: RelationshipSchema,
  }),
])

export type ReassignmentData = v.InferOutput<typeof ReassignmentDataSchema>

export const ReassignmentDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ReassignmentDataSchema) }),
])

export type ReassignmentDataList = v.InferOutput<typeof ReassignmentDataListSchema>

export const ReplicaDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(v.number(), v.integer()),
    broker_id: v.pipe(v.number(), v.integer()),
    is_leader: v.boolean(),
    is_in_sync: v.boolean(),
    broker: RelationshipSchema,
  }),
])

export type ReplicaData = v.InferOutput<typeof ReplicaDataSchema>

export const ReplicaDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ReplicaDataSchema) }),
])

export type ReplicaDataList = v.InferOutput<typeof ReplicaDataListSchema>

export const TopicConfigDataSchema = v.intersect([
  AbstractConfigDataSchema,
  v.object({ topic_name: v.string() }),
])

export type TopicConfigData = v.InferOutput<typeof TopicConfigDataSchema>

export const TopicConfigDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(TopicConfigDataSchema) }),
])

export type TopicConfigDataList = v.InferOutput<typeof TopicConfigDataListSchema>

export const TopicDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    topic_name: v.string(),
    is_internal: v.boolean(),
    replication_factor: v.pipe(v.number(), v.integer()),
    partitions_count: v.pipe(v.number(), v.integer()),
    partitions: RelationshipSchema,
    configs: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
    authorized_operations: v.optional(AuthorizedOperationsSchema),
  }),
])

export type TopicData = v.InferOutput<typeof TopicDataSchema>

export const TopicDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(TopicDataSchema) }),
])

export type TopicDataList = v.InferOutput<typeof TopicDataListSchema>

export const UpdateConfigRequestDataSchema = v.partial(v.object({ value: v.nullable(v.string()) }))

export type UpdateConfigRequestData = v.InferOutput<typeof UpdateConfigRequestDataSchema>

export const UpdatePartitionCountRequestDataSchema = v.object({
  partitions_count: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
})

export type UpdatePartitionCountRequestData = v.InferOutput<
  typeof UpdatePartitionCountRequestDataSchema
>

export const AclHostParamsSchema = v.string()
export const AclOperationParamsSchema = AclOperationSchema
export const AclOperationRequiredParamsSchema = AclOperationSchema
export const AclPatternTypeParamsSchema = AclPatternTypeSchema
export const AclPatternTypeRequiredParamsSchema = AclPatternTypeSchema
export const AclPermissionParamsSchema = AclPermissionSchema
export const AclPermissionRequiredParamsSchema = AclPermissionSchema
export const AclPrincipalParamsSchema = v.string()
export const AclResourceNameParamsSchema = v.string()
export const AclResourceTypeParamsSchema = AclResourceTypeSchema
export const AclResourceTypeRequiredParamsSchema = AclResourceTypeSchema
export const BrokerIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const ClusterIdParamsSchema = v.string()
export const ConfigNameParamsSchema = v.string()
export const ConsumerGroupIdParamsSchema = v.string()
export const ConsumerIdParamsSchema = v.string()
export const IncludeAuthorizedOperationsParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const OffsetTypeParamsSchema = v.string()
export const PartitionIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const TopicNameParamsSchema = v.string()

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
      schema: v.object({ data: v.array(AclDataSchema) }),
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
      schema: v.string(),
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
  param: v.object({ cluster_id: v.string() }),
  response: ClusterDataSchema,
})

export const postClustersClusterIdAclsBatchHandler = defineHandler({
  param: v.object({ cluster_id: v.string() }),
  json: CreateAclRequestDataListSchema,
})

export const getClustersClusterIdAclsHandler = defineHandler({
  param: v.object({ cluster_id: v.string() }),
  query: v.partial(
    v.object({
      resource_type: AclResourceTypeSchema,
      resource_name: v.string(),
      pattern_type: AclPatternTypeSchema,
      principal: v.string(),
      host: v.string(),
      operation: AclOperationSchema,
      permission: AclPermissionSchema,
    }),
  ),
  response: AclDataListSchema,
})

export const postClustersClusterIdAclsHandler = defineHandler({
  param: v.object({ cluster_id: v.string() }),
  json: CreateAclRequestDataSchema,
})

export const deleteClustersClusterIdAclsHandler = defineHandler({
  param: v.object({ cluster_id: v.string() }),
  query: v.object({
    resource_type: AclResourceTypeSchema,
    resource_name: v.optional(v.string()),
    pattern_type: AclPatternTypeSchema,
    principal: v.optional(v.string()),
    host: v.optional(v.string()),
    operation: AclOperationSchema,
    permission: AclPermissionSchema,
  }),
  response: v.object({ data: v.array(AclDataSchema) }),
})

export const getClustersClusterIdBrokerConfigsHandler = defineHandler({
  param: v.object({ cluster_id: v.string() }),
  response: ClusterConfigDataListSchema,
})

export const postClustersClusterIdBrokerConfigsAlterHandler = defineHandler({
  param: v.object({ cluster_id: v.string() }),
  json: AlterConfigBatchRequestDataSchema,
})

export const getClustersClusterIdBrokerConfigsNameHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), name: v.string() }),
  response: ClusterConfigDataSchema,
})

export const putClustersClusterIdBrokerConfigsNameHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), name: v.string() }),
  json: UpdateConfigRequestDataSchema,
})

export const deleteClustersClusterIdBrokerConfigsNameHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), name: v.string() }),
})

export const getClustersClusterIdBrokersHandler = defineHandler({
  param: v.object({ cluster_id: v.string() }),
  response: BrokerDataListSchema,
})

export const getClustersClusterIdBrokersBrokerIdHandler = defineHandler({
  param: v.object({
    cluster_id: v.string(),
    broker_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: BrokerDataSchema,
})

export const getClustersClusterIdBrokersConfigsHandler = defineHandler({
  param: v.object({ cluster_id: v.string() }),
  response: BrokerConfigDataListSchema,
})

export const getClustersClusterIdBrokersBrokerIdConfigsHandler = defineHandler({
  param: v.object({
    cluster_id: v.string(),
    broker_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: BrokerConfigDataListSchema,
})

export const postClustersClusterIdBrokersBrokerIdConfigsAlterHandler = defineHandler({
  param: v.object({
    cluster_id: v.string(),
    broker_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AlterConfigBatchRequestDataSchema,
})

export const getClustersClusterIdBrokersBrokerIdConfigsNameHandler = defineHandler({
  param: v.object({
    cluster_id: v.string(),
    broker_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    name: v.string(),
  }),
  response: BrokerConfigDataSchema,
})

export const putClustersClusterIdBrokersBrokerIdConfigsNameHandler = defineHandler({
  param: v.object({
    cluster_id: v.string(),
    broker_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    name: v.string(),
  }),
  json: UpdateConfigRequestDataSchema,
})

export const deleteClustersClusterIdBrokersBrokerIdConfigsNameHandler = defineHandler({
  param: v.object({
    cluster_id: v.string(),
    broker_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    name: v.string(),
  }),
})

export const getClustersClusterIdBrokersBrokerIdPartitionReplicasHandler = defineHandler({
  param: v.object({
    cluster_id: v.string(),
    broker_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ReplicaDataListSchema,
})

export const getClustersClusterIdConsumerGroupsHandler = defineHandler({
  param: v.object({ cluster_id: v.string() }),
  response: ConsumerGroupDataListSchema,
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), consumer_group_id: v.string() }),
  response: ConsumerGroupDataSchema,
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), consumer_group_id: v.string() }),
  response: ConsumerDataListSchema,
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), consumer_group_id: v.string() }),
  response: ConsumerGroupLagSummaryDataSchema,
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdLagsHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), consumer_group_id: v.string() }),
  response: ConsumerLagDataListSchema,
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdHandler =
  defineHandler({
    param: v.object({
      cluster_id: v.string(),
      consumer_group_id: v.string(),
      topic_name: v.string(),
      partition_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    response: ConsumerLagDataSchema,
  })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdHandler =
  defineHandler({
    param: v.object({
      cluster_id: v.string(),
      consumer_group_id: v.string(),
      consumer_id: v.string(),
    }),
    response: ConsumerDataSchema,
  })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsHandler =
  defineHandler({
    param: v.object({
      cluster_id: v.string(),
      consumer_group_id: v.string(),
      consumer_id: v.string(),
    }),
    response: ConsumerAssignmentDataListSchema,
  })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdHandler =
  defineHandler({
    param: v.object({
      cluster_id: v.string(),
      consumer_group_id: v.string(),
      consumer_id: v.string(),
      topic_name: v.string(),
      partition_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    response: ConsumerAssignmentDataSchema,
  })

export const getClustersClusterIdTopicsHandler = defineHandler({
  param: v.object({ cluster_id: v.string() }),
  response: TopicDataListSchema,
})

export const postClustersClusterIdTopicsHandler = defineHandler({
  param: v.object({ cluster_id: v.string() }),
  json: CreateTopicRequestDataSchema,
  response: TopicDataSchema,
})

export const getClustersClusterIdTopicsTopicNameHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), topic_name: v.string() }),
  query: v.partial(
    v.object({
      include_authorized_operations: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: TopicDataSchema,
})

export const deleteClustersClusterIdTopicsTopicNameHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), topic_name: v.string() }),
})

export const patchClustersClusterIdTopicsTopicNameHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), topic_name: v.string() }),
  json: UpdatePartitionCountRequestDataSchema,
  response: TopicDataSchema,
})

export const getClustersClusterIdTopicsTopicNameConfigsHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), topic_name: v.string() }),
  response: TopicConfigDataListSchema,
})

export const postClustersClusterIdTopicsTopicNameConfigsAlterHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), topic_name: v.string() }),
  json: AlterConfigBatchRequestDataSchema,
})

export const getClustersClusterIdTopicsTopicNameConfigsNameHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), topic_name: v.string(), name: v.string() }),
  response: TopicConfigDataSchema,
})

export const putClustersClusterIdTopicsTopicNameConfigsNameHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), topic_name: v.string(), name: v.string() }),
  json: UpdateConfigRequestDataSchema,
})

export const deleteClustersClusterIdTopicsTopicNameConfigsNameHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), topic_name: v.string(), name: v.string() }),
})

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetHandler = defineHandler({
  param: v.object({
    cluster_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ offset_type: v.string() })),
  response: PartitionWithOffsetsDataSchema,
})

export const getClustersClusterIdTopicsTopicNamePartitionsHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), topic_name: v.string() }),
  response: PartitionDataListSchema,
})

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdHandler = defineHandler({
  param: v.object({
    cluster_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PartitionDataSchema,
})

export const getClustersClusterIdTopicsPartitionsReassignmentHandler = defineHandler({
  param: v.object({ cluster_id: v.string() }),
  response: ReassignmentDataListSchema,
})

export const getClustersClusterIdTopicsTopicNamePartitionsReassignmentHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), topic_name: v.string() }),
  response: ReassignmentDataListSchema,
})

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentHandler =
  defineHandler({
    param: v.object({
      cluster_id: v.string(),
      topic_name: v.string(),
      partition_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    response: ReassignmentDataSchema,
  })

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasHandler =
  defineHandler({
    param: v.object({
      cluster_id: v.string(),
      topic_name: v.string(),
      partition_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    response: ReplicaDataListSchema,
  })

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdHandler =
  defineHandler({
    param: v.object({
      cluster_id: v.string(),
      topic_name: v.string(),
      partition_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      broker_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    response: ReplicaDataSchema,
  })

export const getClustersClusterIdTopicsConfigsHandler = defineHandler({
  param: v.object({ cluster_id: v.string() }),
  response: TopicConfigDataListSchema,
})

export const postClustersClusterIdTopicsTopicNameRecordsHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), topic_name: v.string() }),
  json: ProduceRequestSchema,
  response: ProduceResponseSchema,
})

export const postClustersClusterIdTopicsTopicNameRecordsBatchHandler = defineHandler({
  param: v.object({ cluster_id: v.string(), topic_name: v.string() }),
  json: ProduceBatchRequestSchema,
  response: ProduceBatchResponseSchema,
})

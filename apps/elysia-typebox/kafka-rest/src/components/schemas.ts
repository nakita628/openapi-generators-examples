import { t } from 'elysia'

export const ResourceMetadataSchema = t.Object({
  self: t.String(),
  resource_name: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ResourceSchema = t.Object({ kind: t.String(), metadata: ResourceMetadataSchema })

export const ConfigSourceSchema = t.String()

export const ConfigSynonymDataSchema = t.Object({
  name: t.String(),
  value: t.Optional(t.Union([t.String(), t.Null()])),
  source: ConfigSourceSchema,
})

export const AbstractConfigDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    name: t.String(),
    value: t.Optional(t.Union([t.String(), t.Null()])),
    is_default: t.Boolean(),
    is_read_only: t.Boolean(),
    is_sensitive: t.Boolean(),
    source: ConfigSourceSchema,
    synonyms: t.Array(ConfigSynonymDataSchema),
  }),
])

export const AclResourceTypeSchema = t.UnionEnum(
  ['UNKNOWN', 'ANY', 'TOPIC', 'GROUP', 'CLUSTER', 'TRANSACTIONAL_ID', 'DELEGATION_TOKEN'],
  { default: undefined },
)

export const AclPatternTypeSchema = t.String()

export const AclOperationSchema = t.String()

export const AclPermissionSchema = t.String()

export const AclDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    resource_type: AclResourceTypeSchema,
    resource_name: t.String(),
    pattern_type: AclPatternTypeSchema,
    principal: t.String(),
    host: t.String(),
    operation: AclOperationSchema,
    permission: AclPermissionSchema,
  }),
])

export const ResourceCollectionMetadataSchema = t.Object({
  self: t.String(),
  next: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ResourceCollectionSchema = t.Object({
  kind: t.String(),
  metadata: ResourceCollectionMetadataSchema,
})

export const AclDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(AclDataSchema) }),
])

export const AlterConfigBatchRequestDataSchema = t.Object({
  data: t.Array(
    t.Object({
      name: t.String(),
      value: t.Optional(t.Union([t.String(), t.Null()])),
      operation: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  ),
  validate_only: t.Optional(t.Boolean()),
})

export const AnyValueSchema = t.Unknown()

export const AuthorizedOperationsSchema = t.Array(t.String())

export const BrokerConfigDataSchema = t.Intersect([
  AbstractConfigDataSchema,
  t.Object({ broker_id: t.Integer({ maximum: 9007199254740991 }) }),
])

export const BrokerConfigDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(BrokerConfigDataSchema) }),
])

export const RelationshipSchema = t.Object({ related: t.String() })

export const BrokerDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    broker_id: t.Integer({ maximum: 9007199254740991 }),
    host: t.Optional(t.Union([t.String(), t.Null()])),
    port: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    rack: t.Optional(t.Union([t.String(), t.Null()])),
    configs: RelationshipSchema,
    partition_replicas: RelationshipSchema,
  }),
])

export const BrokerDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(BrokerDataSchema) }),
])

export const ClusterConfigTypeSchema = t.String()

export const ClusterConfigDataSchema = t.Intersect([
  AbstractConfigDataSchema,
  t.Object({ config_type: ClusterConfigTypeSchema }),
])

export const ClusterConfigDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(ClusterConfigDataSchema) }),
])

export const ClusterDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    controller: t.Optional(RelationshipSchema),
    acls: RelationshipSchema,
    brokers: RelationshipSchema,
    broker_configs: RelationshipSchema,
    consumer_groups: RelationshipSchema,
    topics: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
  }),
])

export const ClusterDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(ClusterDataSchema) }),
])

export const CreateAclRequestDataSchema = t.Object({
  resource_type: AclResourceTypeSchema,
  resource_name: t.String(),
  pattern_type: AclPatternTypeSchema,
  principal: t.String(),
  host: t.String(),
  operation: AclOperationSchema,
  permission: AclPermissionSchema,
})

export const CreateAclRequestDataListSchema = t.Object({
  data: t.Array(CreateAclRequestDataSchema),
})

export const CreateTopicRequestDataSchema = t.Object({
  topic_name: t.String(),
  partitions_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  replication_factor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  replicas_assignments: t.Optional(
    t.Record(t.String(), t.Array(t.Integer({ maximum: 9007199254740991 }))),
  ),
  configs: t.Optional(
    t.Array(t.Object({ name: t.String(), value: t.Optional(t.Union([t.String(), t.Null()])) })),
  ),
  validate_only: t.Optional(t.Boolean()),
})

export const ConsumerAssignmentDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    consumer_group_id: t.String(),
    consumer_id: t.String(),
    topic_name: t.String(),
    partition_id: t.Integer({ maximum: 9007199254740991 }),
    partition: RelationshipSchema,
    lag: RelationshipSchema,
  }),
])

export const ConsumerAssignmentDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(ConsumerAssignmentDataSchema) }),
])

export const ConsumerDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    consumer_group_id: t.String(),
    consumer_id: t.String(),
    instance_id: t.Optional(t.Union([t.String(), t.Null()])),
    client_id: t.String(),
    assignments: RelationshipSchema,
  }),
])

export const ConsumerDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(ConsumerDataSchema) }),
])

export const ConsumerGroupStateSchema = t.String()

export const ConsumerGroupTypeSchema = t.String()

export const ConsumerGroupDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    consumer_group_id: t.String(),
    is_simple: t.Boolean(),
    partition_assignor: t.String(),
    state: ConsumerGroupStateSchema,
    type: ConsumerGroupTypeSchema,
    is_mixed_consumer_group: t.Boolean(),
    coordinator: RelationshipSchema,
    consumers: RelationshipSchema,
    lag_summary: RelationshipSchema,
  }),
])

export const ConsumerGroupDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(ConsumerGroupDataSchema) }),
])

export const ConsumerLagDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    consumer_group_id: t.String(),
    topic_name: t.String(),
    partition_id: t.Integer({ maximum: 9007199254740991 }),
    current_offset: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    log_end_offset: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lag: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    consumer_id: t.String(),
    instance_id: t.Optional(t.Union([t.String(), t.Null()])),
    client_id: t.String(),
  }),
])

export const ConsumerLagDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(ConsumerLagDataSchema) }),
])

export const ConsumerGroupLagSummaryDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    consumer_group_id: t.String(),
    max_lag_consumer_id: t.String(),
    max_lag_instance_id: t.Optional(t.Union([t.String(), t.Null()])),
    max_lag_client_id: t.String(),
    max_lag_topic_name: t.String(),
    max_lag_partition_id: t.Integer({ maximum: 9007199254740991 }),
    max_lag: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    total_lag: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    max_lag_consumer: RelationshipSchema,
    max_lag_partition: RelationshipSchema,
  }),
])

export const ErrorSchema = t.Object({
  error_code: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  message: t.Union([t.String(), t.Null()]),
})

export const PartitionDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
    partition_id: t.Integer({ maximum: 9007199254740991 }),
    leader: t.Optional(RelationshipSchema),
    replicas: RelationshipSchema,
    reassignment: RelationshipSchema,
  }),
])

export const PartitionDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(PartitionDataSchema) }),
])

export const PartitionWithOffsetsDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
    partition_id: t.Integer({ maximum: 9007199254740991 }),
    earliest_offset: t.Unknown(),
    latest_offset: t.Unknown(),
  }),
])

export const ProduceResponseDataSchema = t.Union([
  t.Object({
    size: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    type: t.Union([t.String(), t.Null()]),
    subject: t.Optional(t.Union([t.String(), t.Null()])),
    schema_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    schema_version: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  }),
  t.Null(),
])

export const ProduceBatchResponseSuccessEntrySchema = t.Object({
  id: t.String({ minLength: 1, maxLength: 80, description: 'Batch entry ID.' }),
  cluster_id: t.Optional(t.String()),
  topic_name: t.Optional(t.String()),
  partition_id: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  timestamp: t.Optional(t.Union([t.Date(), t.Null()])),
  key: t.Optional(ProduceResponseDataSchema),
  value: t.Optional(ProduceResponseDataSchema),
})

export const ProduceBatchResponseFailureEntrySchema = t.Object({
  id: t.String({ minLength: 1, maxLength: 80, description: 'Batch entry ID.' }),
  error_code: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Error code.',
  }),
  message: t.Optional(t.String({ description: 'Error message.' })),
})

export const ProduceBatchResponseSchema = t.Object(
  {
    successes: t.Optional(
      t.Array(ProduceBatchResponseSuccessEntrySchema, { description: 'Successful batch results.' }),
    ),
    failures: t.Optional(
      t.Array(ProduceBatchResponseFailureEntrySchema, { description: 'Failed batch results.' }),
    ),
  },
  { description: 'Response for producing a batch of records.' },
)

export const ProduceResponseSchema = t.Object({
  error_code: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  message: t.Optional(t.String()),
  cluster_id: t.Optional(t.String()),
  topic_name: t.Optional(t.String()),
  partition_id: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  timestamp: t.Optional(t.Union([t.Date(), t.Null()])),
  key: t.Optional(ProduceResponseDataSchema),
  value: t.Optional(ProduceResponseDataSchema),
})

export const ProduceRequestHeaderSchema = t.Object({
  name: t.String(),
  value: t.Optional(t.Union([t.String({ format: 'byte' }), t.Null()])),
})

export const ProduceRequestDataSchema = t.Union([
  t.Object({
    type: t.Optional(t.String()),
    subject: t.Optional(t.Union([t.String(), t.Null()])),
    subject_name_strategy: t.Optional(t.Union([t.String(), t.Null()])),
    schema_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    schema_version: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    schema: t.Optional(t.Union([t.String(), t.Null()])),
    data: t.Optional(AnyValueSchema),
  }),
  t.Null(),
])

export const ProduceBatchRequestEntrySchema = t.Object({
  id: t.String({ minLength: 1, maxLength: 80, description: 'Batch entry ID.' }),
  partition_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  headers: t.Optional(t.Array(ProduceRequestHeaderSchema)),
  key: t.Optional(ProduceRequestDataSchema),
  value: t.Optional(ProduceRequestDataSchema),
  timestamp: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const ProduceBatchRequestSchema = t.Object(
  { entries: t.Array(ProduceBatchRequestEntrySchema) },
  { description: 'Request for producing a batch of records.' },
)

export const ProduceRequestSchema = t.Object({
  partition_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  headers: t.Optional(t.Array(ProduceRequestHeaderSchema)),
  key: t.Optional(ProduceRequestDataSchema),
  value: t.Optional(ProduceRequestDataSchema),
  timestamp: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const ReassignmentDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
    partition_id: t.Integer({ maximum: 9007199254740991 }),
    adding_replicas: t.Array(t.Integer({ maximum: 9007199254740991 })),
    removing_replicas: t.Array(t.Integer({ maximum: 9007199254740991 })),
    replicas: RelationshipSchema,
  }),
])

export const ReassignmentDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(ReassignmentDataSchema) }),
])

export const ReplicaDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
    partition_id: t.Integer({ maximum: 9007199254740991 }),
    broker_id: t.Integer({ maximum: 9007199254740991 }),
    is_leader: t.Boolean(),
    is_in_sync: t.Boolean(),
    broker: RelationshipSchema,
  }),
])

export const ReplicaDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(ReplicaDataSchema) }),
])

export const TopicConfigDataSchema = t.Intersect([
  AbstractConfigDataSchema,
  t.Object({ topic_name: t.String() }),
])

export const TopicConfigDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(TopicConfigDataSchema) }),
])

export const TopicDataSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
    is_internal: t.Boolean(),
    replication_factor: t.Integer({ maximum: 9007199254740991 }),
    partitions_count: t.Integer({ maximum: 9007199254740991 }),
    partitions: RelationshipSchema,
    configs: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
    authorized_operations: t.Optional(AuthorizedOperationsSchema),
  }),
])

export const TopicDataListSchema = t.Intersect([
  ResourceCollectionSchema,
  t.Object({ data: t.Array(TopicDataSchema) }),
])

export const UpdateConfigRequestDataSchema = t.Object({
  value: t.Optional(t.Union([t.String(), t.Null()])),
})

export const UpdatePartitionCountRequestDataSchema = t.Object({
  partitions_count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

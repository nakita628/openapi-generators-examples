import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ResourceMetadataSchema = Type.Object(
  { self: Type.String(), resource_name: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'ResourceMetadata' },
)

export type ResourceMetadata = Static<typeof ResourceMetadataSchema>

export const ResourceSchema = Type.Object(
  { kind: Type.String(), metadata: ResourceMetadataSchema },
  { ref: 'Resource' },
)

export type Resource = Static<typeof ResourceSchema>

export const ConfigSourceSchema = Type.String({ ref: 'ConfigSource' })

export type ConfigSource = Static<typeof ConfigSourceSchema>

export const ConfigSynonymDataSchema = Type.Object(
  {
    name: Type.String(),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source: ConfigSourceSchema,
  },
  { ref: 'ConfigSynonymData' },
)

export type ConfigSynonymData = Static<typeof ConfigSynonymDataSchema>

export const AbstractConfigDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      name: Type.String(),
      value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      is_default: Type.Boolean(),
      is_read_only: Type.Boolean(),
      is_sensitive: Type.Boolean(),
      source: ConfigSourceSchema,
      synonyms: Type.Array(ConfigSynonymDataSchema),
    }),
  ],
  { ref: 'AbstractConfigData' },
)

export type AbstractConfigData = Static<typeof AbstractConfigDataSchema>

export const AclResourceTypeSchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('ANY'),
    Type.Literal('TOPIC'),
    Type.Literal('GROUP'),
    Type.Literal('CLUSTER'),
    Type.Literal('TRANSACTIONAL_ID'),
    Type.Literal('DELEGATION_TOKEN'),
  ],
  { ref: 'AclResourceType' },
)

export type AclResourceType = Static<typeof AclResourceTypeSchema>

export const AclPatternTypeSchema = Type.String({ ref: 'AclPatternType' })

export type AclPatternType = Static<typeof AclPatternTypeSchema>

export const AclOperationSchema = Type.String({ ref: 'AclOperation' })

export type AclOperation = Static<typeof AclOperationSchema>

export const AclPermissionSchema = Type.String({ ref: 'AclPermission' })

export type AclPermission = Static<typeof AclPermissionSchema>

export const AclDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      resource_type: AclResourceTypeSchema,
      resource_name: Type.String(),
      pattern_type: AclPatternTypeSchema,
      principal: Type.String(),
      host: Type.String(),
      operation: AclOperationSchema,
      permission: AclPermissionSchema,
    }),
  ],
  { ref: 'AclData' },
)

export type AclData = Static<typeof AclDataSchema>

export const ResourceCollectionMetadataSchema = Type.Object(
  { self: Type.String(), next: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'ResourceCollectionMetadata' },
)

export type ResourceCollectionMetadata = Static<typeof ResourceCollectionMetadataSchema>

export const ResourceCollectionSchema = Type.Object(
  { kind: Type.String(), metadata: ResourceCollectionMetadataSchema },
  { ref: 'ResourceCollection' },
)

export type ResourceCollection = Static<typeof ResourceCollectionSchema>

export const AclDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(AclDataSchema) })],
  { ref: 'AclDataList' },
)

export type AclDataList = Static<typeof AclDataListSchema>

export const AlterConfigBatchRequestDataSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        name: Type.String(),
        value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        operation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    validate_only: Type.Optional(Type.Boolean()),
  },
  { ref: 'AlterConfigBatchRequestData' },
)

export type AlterConfigBatchRequestData = Static<typeof AlterConfigBatchRequestDataSchema>

export const AnyValueSchema = Type.Union([Type.Any({ ref: 'AnyValue' }), Type.Null()])

export type AnyValue = Static<typeof AnyValueSchema>

export const AuthorizedOperationsSchema = Type.Array(Type.String(), { ref: 'AuthorizedOperations' })

export type AuthorizedOperations = Static<typeof AuthorizedOperationsSchema>

export const BrokerConfigDataSchema = Type.Intersect(
  [AbstractConfigDataSchema, Type.Object({ broker_id: Type.Integer() })],
  { ref: 'BrokerConfigData' },
)

export type BrokerConfigData = Static<typeof BrokerConfigDataSchema>

export const BrokerConfigDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(BrokerConfigDataSchema) })],
  { ref: 'BrokerConfigDataList' },
)

export type BrokerConfigDataList = Static<typeof BrokerConfigDataListSchema>

export const RelationshipSchema = Type.Object({ related: Type.String() }, { ref: 'Relationship' })

export type Relationship = Static<typeof RelationshipSchema>

export const BrokerDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      broker_id: Type.Integer(),
      host: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      port: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      rack: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      configs: RelationshipSchema,
      partition_replicas: RelationshipSchema,
    }),
  ],
  { ref: 'BrokerData' },
)

export type BrokerData = Static<typeof BrokerDataSchema>

export const BrokerDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(BrokerDataSchema) })],
  { ref: 'BrokerDataList' },
)

export type BrokerDataList = Static<typeof BrokerDataListSchema>

export const ClusterConfigTypeSchema = Type.String({ ref: 'ClusterConfigType' })

export type ClusterConfigType = Static<typeof ClusterConfigTypeSchema>

export const ClusterConfigDataSchema = Type.Intersect(
  [AbstractConfigDataSchema, Type.Object({ config_type: ClusterConfigTypeSchema })],
  { ref: 'ClusterConfigData' },
)

export type ClusterConfigData = Static<typeof ClusterConfigDataSchema>

export const ClusterConfigDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(ClusterConfigDataSchema) })],
  { ref: 'ClusterConfigDataList' },
)

export type ClusterConfigDataList = Static<typeof ClusterConfigDataListSchema>

export const ClusterDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      controller: Type.Optional(RelationshipSchema),
      acls: RelationshipSchema,
      brokers: RelationshipSchema,
      broker_configs: RelationshipSchema,
      consumer_groups: RelationshipSchema,
      topics: RelationshipSchema,
      partition_reassignments: RelationshipSchema,
    }),
  ],
  { ref: 'ClusterData' },
)

export type ClusterData = Static<typeof ClusterDataSchema>

export const ClusterDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(ClusterDataSchema) })],
  { ref: 'ClusterDataList' },
)

export type ClusterDataList = Static<typeof ClusterDataListSchema>

export const CreateAclRequestDataSchema = Type.Object(
  {
    resource_type: AclResourceTypeSchema,
    resource_name: Type.String(),
    pattern_type: AclPatternTypeSchema,
    principal: Type.String(),
    host: Type.String(),
    operation: AclOperationSchema,
    permission: AclPermissionSchema,
  },
  { ref: 'CreateAclRequestData' },
)

export type CreateAclRequestData = Static<typeof CreateAclRequestDataSchema>

export const CreateAclRequestDataListSchema = Type.Object({
  data: Type.Array(CreateAclRequestDataSchema),
})

export type CreateAclRequestDataList = Static<typeof CreateAclRequestDataListSchema>

export const CreateTopicRequestDataSchema = Type.Object(
  {
    topic_name: Type.String(),
    partitions_count: Type.Optional(Type.Integer()),
    replication_factor: Type.Optional(Type.Integer()),
    replicas_assignments: Type.Optional(Type.Record(Type.String(), Type.Array(Type.Integer()))),
    configs: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String(),
          value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    validate_only: Type.Optional(Type.Boolean()),
  },
  { ref: 'CreateTopicRequestData' },
)

export type CreateTopicRequestData = Static<typeof CreateTopicRequestDataSchema>

export const ConsumerAssignmentDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      consumer_group_id: Type.String(),
      consumer_id: Type.String(),
      topic_name: Type.String(),
      partition_id: Type.Integer(),
      partition: RelationshipSchema,
      lag: RelationshipSchema,
    }),
  ],
  { ref: 'ConsumerAssignmentData' },
)

export type ConsumerAssignmentData = Static<typeof ConsumerAssignmentDataSchema>

export const ConsumerAssignmentDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(ConsumerAssignmentDataSchema) })],
  { ref: 'ConsumerAssignmentDataList' },
)

export type ConsumerAssignmentDataList = Static<typeof ConsumerAssignmentDataListSchema>

export const ConsumerDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      consumer_group_id: Type.String(),
      consumer_id: Type.String(),
      instance_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      client_id: Type.String(),
      assignments: RelationshipSchema,
    }),
  ],
  { ref: 'ConsumerData' },
)

export type ConsumerData = Static<typeof ConsumerDataSchema>

export const ConsumerDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(ConsumerDataSchema) })],
  { ref: 'ConsumerDataList' },
)

export type ConsumerDataList = Static<typeof ConsumerDataListSchema>

export const ConsumerGroupStateSchema = Type.String({ ref: 'ConsumerGroupState' })

export type ConsumerGroupState = Static<typeof ConsumerGroupStateSchema>

export const ConsumerGroupTypeSchema = Type.String({ ref: 'ConsumerGroupType' })

export type ConsumerGroupType = Static<typeof ConsumerGroupTypeSchema>

export const ConsumerGroupDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      consumer_group_id: Type.String(),
      is_simple: Type.Boolean(),
      partition_assignor: Type.String(),
      state: ConsumerGroupStateSchema,
      type: ConsumerGroupTypeSchema,
      is_mixed_consumer_group: Type.Boolean(),
      coordinator: RelationshipSchema,
      consumers: RelationshipSchema,
      lag_summary: RelationshipSchema,
    }),
  ],
  { ref: 'ConsumerGroupData' },
)

export type ConsumerGroupData = Static<typeof ConsumerGroupDataSchema>

export const ConsumerGroupDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(ConsumerGroupDataSchema) })],
  { ref: 'ConsumerGroupDataList' },
)

export type ConsumerGroupDataList = Static<typeof ConsumerGroupDataListSchema>

export const ConsumerLagDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      consumer_group_id: Type.String(),
      topic_name: Type.String(),
      partition_id: Type.Integer(),
      current_offset: Type.Integer(),
      log_end_offset: Type.Integer(),
      lag: Type.Integer(),
      consumer_id: Type.String(),
      instance_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      client_id: Type.String(),
    }),
  ],
  { ref: 'ConsumerLagData' },
)

export type ConsumerLagData = Static<typeof ConsumerLagDataSchema>

export const ConsumerLagDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(ConsumerLagDataSchema) })],
  { ref: 'ConsumerLagDataList' },
)

export type ConsumerLagDataList = Static<typeof ConsumerLagDataListSchema>

export const ConsumerGroupLagSummaryDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      consumer_group_id: Type.String(),
      max_lag_consumer_id: Type.String(),
      max_lag_instance_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      max_lag_client_id: Type.String(),
      max_lag_topic_name: Type.String(),
      max_lag_partition_id: Type.Integer(),
      max_lag: Type.Integer(),
      total_lag: Type.Integer(),
      max_lag_consumer: RelationshipSchema,
      max_lag_partition: RelationshipSchema,
    }),
  ],
  { ref: 'ConsumerGroupLagSummaryData' },
)

export type ConsumerGroupLagSummaryData = Static<typeof ConsumerGroupLagSummaryDataSchema>

export const ErrorSchema = Type.Object(
  { error_code: Type.Integer(), message: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const PartitionDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      topic_name: Type.String(),
      partition_id: Type.Integer(),
      leader: Type.Optional(RelationshipSchema),
      replicas: RelationshipSchema,
      reassignment: RelationshipSchema,
    }),
  ],
  { ref: 'PartitionData' },
)

export type PartitionData = Static<typeof PartitionDataSchema>

export const PartitionDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(PartitionDataSchema) })],
  { ref: 'PartitionDataList' },
)

export type PartitionDataList = Static<typeof PartitionDataListSchema>

export const PartitionWithOffsetsDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      topic_name: Type.String(),
      partition_id: Type.Integer(),
      earliest_offset: Type.Any(),
      latest_offset: Type.Any(),
    }),
  ],
  { ref: 'PartitionWithOffsetsData' },
)

export type PartitionWithOffsetsData = Static<typeof PartitionWithOffsetsDataSchema>

export const ProduceResponseDataSchema = Type.Union([
  Type.Object(
    {
      size: Type.Integer(),
      type: Type.Union([Type.String(), Type.Null()]),
      subject: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      schema_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      schema_version: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    },
    { ref: 'ProduceResponseData' },
  ),
  Type.Null(),
])

export type ProduceResponseData = Static<typeof ProduceResponseDataSchema>

export const ProduceBatchResponseSuccessEntrySchema = Type.Object(
  {
    id: Type.String({ minLength: 1, maxLength: 80, description: 'Batch entry ID.' }),
    cluster_id: Type.Optional(Type.String()),
    topic_name: Type.Optional(Type.String()),
    partition_id: Type.Optional(Type.Integer()),
    offset: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    key: Type.Optional(ProduceResponseDataSchema),
    value: Type.Optional(ProduceResponseDataSchema),
  },
  { ref: 'ProduceBatchResponseSuccessEntry' },
)

export type ProduceBatchResponseSuccessEntry = Static<typeof ProduceBatchResponseSuccessEntrySchema>

export const ProduceBatchResponseFailureEntrySchema = Type.Object(
  {
    id: Type.String({ minLength: 1, maxLength: 80, description: 'Batch entry ID.' }),
    error_code: Type.Integer({ description: 'Error code.' }),
    message: Type.Optional(Type.String({ description: 'Error message.' })),
  },
  { ref: 'ProduceBatchResponseFailureEntry' },
)

export type ProduceBatchResponseFailureEntry = Static<typeof ProduceBatchResponseFailureEntrySchema>

export const ProduceBatchResponseSchema = Type.Object(
  {
    successes: Type.Optional(
      Type.Array(ProduceBatchResponseSuccessEntrySchema, {
        description: 'Successful batch results.',
      }),
    ),
    failures: Type.Optional(
      Type.Array(ProduceBatchResponseFailureEntrySchema, { description: 'Failed batch results.' }),
    ),
  },
  { ref: 'ProduceBatchResponse', description: 'Response for producing a batch of records.' },
)

export type ProduceBatchResponse = Static<typeof ProduceBatchResponseSchema>

export const ProduceResponseSchema = Type.Object(
  {
    error_code: Type.Integer(),
    message: Type.Optional(Type.String()),
    cluster_id: Type.Optional(Type.String()),
    topic_name: Type.Optional(Type.String()),
    partition_id: Type.Optional(Type.Integer()),
    offset: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    key: Type.Optional(ProduceResponseDataSchema),
    value: Type.Optional(ProduceResponseDataSchema),
  },
  { ref: 'ProduceResponse' },
)

export type ProduceResponse = Static<typeof ProduceResponseSchema>

export const ProduceRequestHeaderSchema = Type.Object(
  { name: Type.String(), value: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'ProduceRequestHeader' },
)

export type ProduceRequestHeader = Static<typeof ProduceRequestHeaderSchema>

export const ProduceRequestDataSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(Type.String()),
      subject: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      subject_name_strategy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      schema_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      schema_version: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      schema: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      data: Type.Optional(AnyValueSchema),
    },
    { ref: 'ProduceRequestData' },
  ),
  Type.Null(),
])

export type ProduceRequestData = Static<typeof ProduceRequestDataSchema>

export const ProduceBatchRequestEntrySchema = Type.Object(
  {
    id: Type.String({ minLength: 1, maxLength: 80, description: 'Batch entry ID.' }),
    partition_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    headers: Type.Optional(Type.Array(ProduceRequestHeaderSchema)),
    key: Type.Optional(ProduceRequestDataSchema),
    value: Type.Optional(ProduceRequestDataSchema),
    timestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'ProduceBatchRequestEntry' },
)

export type ProduceBatchRequestEntry = Static<typeof ProduceBatchRequestEntrySchema>

export const ProduceBatchRequestSchema = Type.Object(
  { entries: Type.Array(ProduceBatchRequestEntrySchema) },
  { ref: 'ProduceBatchRequest', description: 'Request for producing a batch of records.' },
)

export type ProduceBatchRequest = Static<typeof ProduceBatchRequestSchema>

export const ProduceRequestSchema = Type.Object(
  {
    partition_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    headers: Type.Optional(Type.Array(ProduceRequestHeaderSchema)),
    key: Type.Optional(ProduceRequestDataSchema),
    value: Type.Optional(ProduceRequestDataSchema),
    timestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'ProduceRequest' },
)

export type ProduceRequest = Static<typeof ProduceRequestSchema>

export const ReassignmentDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      topic_name: Type.String(),
      partition_id: Type.Integer(),
      adding_replicas: Type.Array(Type.Integer()),
      removing_replicas: Type.Array(Type.Integer()),
      replicas: RelationshipSchema,
    }),
  ],
  { ref: 'ReassignmentData' },
)

export type ReassignmentData = Static<typeof ReassignmentDataSchema>

export const ReassignmentDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(ReassignmentDataSchema) })],
  { ref: 'ReassignmentDataList' },
)

export type ReassignmentDataList = Static<typeof ReassignmentDataListSchema>

export const ReplicaDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      topic_name: Type.String(),
      partition_id: Type.Integer(),
      broker_id: Type.Integer(),
      is_leader: Type.Boolean(),
      is_in_sync: Type.Boolean(),
      broker: RelationshipSchema,
    }),
  ],
  { ref: 'ReplicaData' },
)

export type ReplicaData = Static<typeof ReplicaDataSchema>

export const ReplicaDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(ReplicaDataSchema) })],
  { ref: 'ReplicaDataList' },
)

export type ReplicaDataList = Static<typeof ReplicaDataListSchema>

export const TopicConfigDataSchema = Type.Intersect(
  [AbstractConfigDataSchema, Type.Object({ topic_name: Type.String() })],
  { ref: 'TopicConfigData' },
)

export type TopicConfigData = Static<typeof TopicConfigDataSchema>

export const TopicConfigDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(TopicConfigDataSchema) })],
  { ref: 'TopicConfigDataList' },
)

export type TopicConfigDataList = Static<typeof TopicConfigDataListSchema>

export const TopicDataSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      cluster_id: Type.String(),
      topic_name: Type.String(),
      is_internal: Type.Boolean(),
      replication_factor: Type.Integer(),
      partitions_count: Type.Integer(),
      partitions: RelationshipSchema,
      configs: RelationshipSchema,
      partition_reassignments: RelationshipSchema,
      authorized_operations: Type.Optional(AuthorizedOperationsSchema),
    }),
  ],
  { ref: 'TopicData' },
)

export type TopicData = Static<typeof TopicDataSchema>

export const TopicDataListSchema = Type.Intersect(
  [ResourceCollectionSchema, Type.Object({ data: Type.Array(TopicDataSchema) })],
  { ref: 'TopicDataList' },
)

export type TopicDataList = Static<typeof TopicDataListSchema>

export const UpdateConfigRequestDataSchema = Type.Object(
  { value: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'UpdateConfigRequestData' },
)

export type UpdateConfigRequestData = Static<typeof UpdateConfigRequestDataSchema>

export const UpdatePartitionCountRequestDataSchema = Type.Object(
  { partitions_count: Type.Integer() },
  { ref: 'UpdatePartitionCountRequestData' },
)

export type UpdatePartitionCountRequestData = Static<typeof UpdatePartitionCountRequestDataSchema>

export const AclHostParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AclOperationParamsSchema = resolver(toStandardSchemaV1(AclOperationSchema))
export const AclOperationRequiredParamsSchema = resolver(toStandardSchemaV1(AclOperationSchema))
export const AclPatternTypeParamsSchema = resolver(toStandardSchemaV1(AclPatternTypeSchema))
export const AclPatternTypeRequiredParamsSchema = resolver(toStandardSchemaV1(AclPatternTypeSchema))
export const AclPermissionParamsSchema = resolver(toStandardSchemaV1(AclPermissionSchema))
export const AclPermissionRequiredParamsSchema = resolver(toStandardSchemaV1(AclPermissionSchema))
export const AclPrincipalParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AclResourceNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AclResourceTypeParamsSchema = resolver(toStandardSchemaV1(AclResourceTypeSchema))
export const AclResourceTypeRequiredParamsSchema = resolver(
  toStandardSchemaV1(AclResourceTypeSchema),
)
export const BrokerIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ClusterIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConfigNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConsumerGroupIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConsumerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IncludeAuthorizedOperationsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const OffsetTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PartitionIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TopicNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const AlterBrokerConfigBatchRequestRequestBody = {
  description: 'The alter broker configuration parameter batch request.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(AlterConfigBatchRequestDataSchema)),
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
      schema: resolver(toStandardSchemaV1(AlterConfigBatchRequestDataSchema)),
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
      schema: resolver(toStandardSchemaV1(AlterConfigBatchRequestDataSchema)),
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
      schema: resolver(toStandardSchemaV1(CreateAclRequestDataSchema)),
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
      schema: resolver(toStandardSchemaV1(CreateAclRequestDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(CreateTopicRequestDataSchema)),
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
      schema: resolver(toStandardSchemaV1(ProduceBatchRequestSchema)),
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
      schema: resolver(toStandardSchemaV1(ProduceRequestSchema)),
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
    'application/json': {
      schema: resolver(toStandardSchemaV1(UpdateConfigRequestDataSchema)),
      example: { value: 'gzip' },
    },
  },
}
export const UpdateClusterConfigRequestRequestBody = {
  description: 'The cluster configuration parameter update request.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(UpdateConfigRequestDataSchema)),
      example: { value: 'gzip' },
    },
  },
}
export const UpdateTopicConfigRequestRequestBody = {
  description: 'The topic configuration parameter update request.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(UpdateConfigRequestDataSchema)),
      example: { value: 'gzip' },
    },
  },
}
export const UpdatePartitionCountRequestRequestBody = {
  description: 'The number of partitions to increase the partition count to.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(UpdatePartitionCountRequestDataSchema)),
      example: { partitions_count: 10 },
    },
  },
}

export const CreateTopicResponseResponse = {
  description: 'The created topic.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(TopicDataSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Array(AclDataSchema) }))),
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
      schema: resolver(toStandardSchemaV1(BrokerConfigDataSchema)),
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
      schema: resolver(toStandardSchemaV1(BrokerDataSchema)),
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
      schema: resolver(toStandardSchemaV1(ClusterConfigDataSchema)),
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
      schema: resolver(toStandardSchemaV1(ClusterDataSchema)),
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
      schema: resolver(toStandardSchemaV1(ConsumerAssignmentDataSchema)),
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
      schema: resolver(toStandardSchemaV1(ConsumerGroupDataSchema)),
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
      schema: resolver(toStandardSchemaV1(ConsumerGroupLagSummaryDataSchema)),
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
      schema: resolver(toStandardSchemaV1(ConsumerLagDataSchema)),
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
      schema: resolver(toStandardSchemaV1(ConsumerDataSchema)),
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
      schema: resolver(toStandardSchemaV1(PartitionDataSchema)),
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
      schema: resolver(toStandardSchemaV1(ReassignmentDataSchema)),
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
      schema: resolver(toStandardSchemaV1(ReplicaDataSchema)),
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
      schema: resolver(toStandardSchemaV1(TopicConfigDataSchema)),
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
      schema: resolver(toStandardSchemaV1(TopicDataSchema)),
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
      schema: resolver(toStandardSchemaV1(ReassignmentDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(BrokerConfigDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(BrokerDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(ClusterConfigDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(ClusterDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(ConsumerAssignmentDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(ConsumerGroupDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(ConsumerLagDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(ConsumerDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(PartitionWithOffsetsDataSchema)),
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
      schema: resolver(toStandardSchemaV1(PartitionDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(ReplicaDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(TopicConfigDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(TopicDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(ProduceBatchResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(ProduceResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(AclDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(ReassignmentDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(ReplicaDataListSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.String())),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: {
        generic_internal_server_error: {
          description: 'Thrown for generic HTTP 500 errors.',
          value: { error_code: 500, message: 'Internal Server Error' },
        },
      },
    },
  },
}

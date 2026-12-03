import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AclDataListSchema,
  AclDataSchema,
  AclOperationSchema,
  AclPatternTypeSchema,
  AclPermissionSchema,
  AclResourceTypeSchema,
  BrokerConfigDataListSchema,
  BrokerConfigDataSchema,
  BrokerDataListSchema,
  BrokerDataSchema,
  ClusterConfigDataListSchema,
  ClusterConfigDataSchema,
  ClusterDataListSchema,
  ClusterDataSchema,
  ConsumerAssignmentDataListSchema,
  ConsumerAssignmentDataSchema,
  ConsumerDataListSchema,
  ConsumerDataSchema,
  ConsumerGroupDataListSchema,
  ConsumerGroupDataSchema,
  ConsumerGroupLagSummaryDataSchema,
  ConsumerLagDataListSchema,
  ConsumerLagDataSchema,
  CreateAclRequestDataListSchema,
  PartitionDataListSchema,
  PartitionDataSchema,
  PartitionWithOffsetsDataSchema,
  ProduceBatchRequestEntrySchema,
  ProduceBatchResponseSchema,
  ProduceRequestDataSchema,
  ProduceRequestHeaderSchema,
  ProduceResponseSchema,
  ReassignmentDataListSchema,
  ReassignmentDataSchema,
  ReplicaDataListSchema,
  ReplicaDataSchema,
  TopicConfigDataListSchema,
  TopicConfigDataSchema,
  TopicDataListSchema,
  TopicDataSchema,
} from '../components'

const t = initTRPC.create()

export const clustersRouter = t.router({
  getClusters: t.procedure.output(ClusterDataListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getClustersClusterId: t.procedure
    .input(type({ cluster_id: 'string' }))
    .output(ClusterDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdAclsBatch: t.procedure
    .input(type({ cluster_id: 'string', body: CreateAclRequestDataListSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdAcls: t.procedure
    .input(
      type({
        cluster_id: 'string',
        'resource_type?': AclResourceTypeSchema,
        'resource_name?': 'string',
        'pattern_type?': AclPatternTypeSchema,
        'principal?': 'string',
        'host?': 'string',
        'operation?': AclOperationSchema,
        'permission?': AclPermissionSchema,
      }),
    )
    .output(AclDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdAcls: t.procedure
    .input(
      type({
        cluster_id: 'string',
        resource_type: AclResourceTypeSchema,
        resource_name: 'string',
        pattern_type: AclPatternTypeSchema,
        principal: 'string',
        host: 'string',
        operation: AclOperationSchema,
        permission: AclPermissionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdAcls: t.procedure
    .input(
      type({
        cluster_id: 'string',
        resource_type: AclResourceTypeSchema,
        'resource_name?': 'string',
        pattern_type: AclPatternTypeSchema,
        'principal?': 'string',
        'host?': 'string',
        operation: AclOperationSchema,
        permission: AclPermissionSchema,
      }),
    )
    .output(type({ data: type(AclDataSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokerConfigs: t.procedure
    .input(type({ cluster_id: 'string' }))
    .output(ClusterConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdBrokerConfigsAlter: t.procedure
    .input(
      type({
        cluster_id: 'string',
        data: type(
          type({ name: 'string', 'value?': 'string | null', 'operation?': 'string | null' }),
        ).array(),
        'validate_only?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokerConfigsName: t.procedure
    .input(type({ cluster_id: 'string', name: 'string' }))
    .output(ClusterConfigDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIdBrokerConfigsName: t.procedure
    .input(type({ cluster_id: 'string', name: 'string', 'value?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdBrokerConfigsName: t.procedure
    .input(type({ cluster_id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokers: t.procedure
    .input(type({ cluster_id: 'string' }))
    .output(BrokerDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerId: t.procedure
    .input(type({ cluster_id: 'string', broker_id: 'number.integer' }))
    .output(BrokerDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersConfigs: t.procedure
    .input(type({ cluster_id: 'string' }))
    .output(BrokerConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerIdConfigs: t.procedure
    .input(type({ cluster_id: 'string', broker_id: 'number.integer' }))
    .output(BrokerConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdBrokersBrokerIdConfigsAlter: t.procedure
    .input(
      type({
        cluster_id: 'string',
        broker_id: 'number.integer',
        data: type(
          type({ name: 'string', 'value?': 'string | null', 'operation?': 'string | null' }),
        ).array(),
        'validate_only?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerIdConfigsName: t.procedure
    .input(type({ cluster_id: 'string', broker_id: 'number.integer', name: 'string' }))
    .output(BrokerConfigDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIdBrokersBrokerIdConfigsName: t.procedure
    .input(
      type({
        cluster_id: 'string',
        broker_id: 'number.integer',
        name: 'string',
        'value?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdBrokersBrokerIdConfigsName: t.procedure
    .input(type({ cluster_id: 'string', broker_id: 'number.integer', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerIdPartitionReplicas: t.procedure
    .input(type({ cluster_id: 'string', broker_id: 'number.integer' }))
    .output(ReplicaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroups: t.procedure
    .input(type({ cluster_id: 'string' }))
    .output(ConsumerGroupDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupId: t.procedure
    .input(type({ cluster_id: 'string', consumer_group_id: 'string' }))
    .output(ConsumerGroupDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumers: t.procedure
    .input(type({ cluster_id: 'string', consumer_group_id: 'string' }))
    .output(ConsumerDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummary: t.procedure
    .input(type({ cluster_id: 'string', consumer_group_id: 'string' }))
    .output(ConsumerGroupLagSummaryDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdLags: t.procedure
    .input(type({ cluster_id: 'string', consumer_group_id: 'string' }))
    .output(ConsumerLagDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionId: t.procedure
    .input(
      type({
        cluster_id: 'string',
        consumer_group_id: 'string',
        topic_name: 'string',
        partition_id: 'number.integer',
      }),
    )
    .output(ConsumerLagDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerId: t.procedure
    .input(type({ cluster_id: 'string', consumer_group_id: 'string', consumer_id: 'string' }))
    .output(ConsumerDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignments: t.procedure
    .input(type({ cluster_id: 'string', consumer_group_id: 'string', consumer_id: 'string' }))
    .output(ConsumerAssignmentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionId:
    t.procedure
      .input(
        type({
          cluster_id: 'string',
          consumer_group_id: 'string',
          consumer_id: 'string',
          topic_name: 'string',
          partition_id: 'number.integer',
        }),
      )
      .output(ConsumerAssignmentDataSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getClustersClusterIdTopics: t.procedure
    .input(type({ cluster_id: 'string' }))
    .output(TopicDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopics: t.procedure
    .input(
      type({
        cluster_id: 'string',
        topic_name: 'string',
        'partitions_count?': 'number.integer',
        'replication_factor?': 'number.integer',
        'replicas_assignments?': type({ '[string]': 'number.integer[]' }),
        'configs?': type(type({ name: 'string', 'value?': 'string | null' })).array(),
        'validate_only?': 'boolean',
      }),
    )
    .output(TopicDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicName: t.procedure
    .input(
      type({
        cluster_id: 'string',
        topic_name: 'string',
        'include_authorized_operations?': 'boolean',
      }),
    )
    .output(TopicDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdTopicsTopicName: t.procedure
    .input(type({ cluster_id: 'string', topic_name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClustersClusterIdTopicsTopicName: t.procedure
    .input(
      type({
        cluster_id: 'string',
        topic_name: 'string',
        partitions_count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(TopicDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNameConfigs: t.procedure
    .input(type({ cluster_id: 'string', topic_name: 'string' }))
    .output(TopicConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopicsTopicNameConfigsAlter: t.procedure
    .input(
      type({
        cluster_id: 'string',
        topic_name: 'string',
        data: type(
          type({ name: 'string', 'value?': 'string | null', 'operation?': 'string | null' }),
        ).array(),
        'validate_only?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNameConfigsName: t.procedure
    .input(type({ cluster_id: 'string', topic_name: 'string', name: 'string' }))
    .output(TopicConfigDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIdTopicsTopicNameConfigsName: t.procedure
    .input(
      type({
        cluster_id: 'string',
        topic_name: 'string',
        name: 'string',
        'value?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdTopicsTopicNameConfigsName: t.procedure
    .input(type({ cluster_id: 'string', topic_name: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffset: t.procedure
    .input(
      type({
        cluster_id: 'string',
        topic_name: 'string',
        partition_id: 'number.integer',
        'offset_type?': 'string',
      }),
    )
    .output(PartitionWithOffsetsDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitions: t.procedure
    .input(type({ cluster_id: 'string', topic_name: 'string' }))
    .output(PartitionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionId: t.procedure
    .input(type({ cluster_id: 'string', topic_name: 'string', partition_id: 'number.integer' }))
    .output(PartitionDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsPartitionsReassignment: t.procedure
    .input(type({ cluster_id: 'string' }))
    .output(ReassignmentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsReassignment: t.procedure
    .input(type({ cluster_id: 'string', topic_name: 'string' }))
    .output(ReassignmentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignment: t.procedure
    .input(type({ cluster_id: 'string', topic_name: 'string', partition_id: 'number.integer' }))
    .output(ReassignmentDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicas: t.procedure
    .input(type({ cluster_id: 'string', topic_name: 'string', partition_id: 'number.integer' }))
    .output(ReplicaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerId: t.procedure
    .input(
      type({
        cluster_id: 'string',
        topic_name: 'string',
        partition_id: 'number.integer',
        broker_id: 'number.integer',
      }),
    )
    .output(ReplicaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsConfigs: t.procedure
    .input(type({ cluster_id: 'string' }))
    .output(TopicConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopicsTopicNameRecords: t.procedure
    .input(
      type({
        cluster_id: 'string',
        topic_name: 'string',
        'partition_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'headers?': type(ProduceRequestHeaderSchema).array(),
        'key?': ProduceRequestDataSchema,
        'value?': ProduceRequestDataSchema,
        'timestamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(ProduceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopicsTopicNameRecordsBatch: t.procedure
    .input(
      type({
        cluster_id: 'string',
        topic_name: 'string',
        entries: type(ProduceBatchRequestEntrySchema).array(),
      }),
    )
    .output(ProduceBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

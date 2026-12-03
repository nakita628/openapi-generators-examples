import { t, type UnwrapSchema } from 'elysia'
import { AclDataSchema } from '../../components/schemas'

export const ClustersModel = {
  getKafkaClusterParams: t.Object({ cluster_id: t.String() }),
  batchCreateKafkaAclsParams: t.Object({ cluster_id: t.String() }),
  getKafkaAclsParams: t.Object({ cluster_id: t.String() }),
  getKafkaAclsQuery: t.Object({
    resource_type: t.Optional(
      t.UnionEnum(
        ['UNKNOWN', 'ANY', 'TOPIC', 'GROUP', 'CLUSTER', 'TRANSACTIONAL_ID', 'DELEGATION_TOKEN'],
        { default: undefined },
      ),
    ),
    resource_name: t.Optional(t.String()),
    pattern_type: t.Optional(t.String()),
    principal: t.Optional(t.String()),
    host: t.Optional(t.String()),
    operation: t.Optional(t.String()),
    permission: t.Optional(t.String()),
  }),
  createKafkaAclsParams: t.Object({ cluster_id: t.String() }),
  deleteKafkaAclsParams: t.Object({ cluster_id: t.String() }),
  deleteKafkaAclsQuery: t.Object({
    resource_type: t.UnionEnum(
      ['UNKNOWN', 'ANY', 'TOPIC', 'GROUP', 'CLUSTER', 'TRANSACTIONAL_ID', 'DELEGATION_TOKEN'],
      { default: undefined },
    ),
    resource_name: t.Optional(t.String()),
    pattern_type: t.String(),
    principal: t.Optional(t.String()),
    host: t.Optional(t.String()),
    operation: t.String(),
    permission: t.String(),
  }),
  deleteKafkaAclsResponse200: t.Object({ data: t.Array(AclDataSchema) }),
  listKafkaClusterConfigsParams: t.Object({ cluster_id: t.String() }),
  updateKafkaClusterConfigsParams: t.Object({ cluster_id: t.String() }),
  getKafkaClusterConfigParams: t.Object({ cluster_id: t.String(), name: t.String() }),
  updateKafkaClusterConfigParams: t.Object({ cluster_id: t.String(), name: t.String() }),
  deleteKafkaClusterConfigParams: t.Object({ cluster_id: t.String(), name: t.String() }),
  getClustersByCluster_idBrokersParams: t.Object({ cluster_id: t.String() }),
  getClustersByCluster_idBrokersByBroker_idParams: t.Object({
    cluster_id: t.String(),
    broker_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getClustersByCluster_idBrokersConfigsParams: t.Object({ cluster_id: t.String() }),
  getClustersByCluster_idBrokersByBroker_idConfigsParams: t.Object({
    cluster_id: t.String(),
    broker_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postClustersByClusterIdBrokersByBrokerIdConfigsAlterParams: t.Object({
    cluster_id: t.String(),
    broker_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getClustersByCluster_idBrokersByBroker_idConfigsByNameParams: t.Object({
    cluster_id: t.String(),
    broker_id: t.Integer({ maximum: 9007199254740991 }),
    name: t.String(),
  }),
  putClustersByCluster_idBrokersByBroker_idConfigsByNameParams: t.Object({
    cluster_id: t.String(),
    broker_id: t.Integer({ maximum: 9007199254740991 }),
    name: t.String(),
  }),
  deleteClustersByCluster_idBrokersByBroker_idConfigsByNameParams: t.Object({
    cluster_id: t.String(),
    broker_id: t.Integer({ maximum: 9007199254740991 }),
    name: t.String(),
  }),
  getClustersByCluster_idBrokersByBroker_idPartitionReplicasParams: t.Object({
    cluster_id: t.String(),
    broker_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  listKafkaConsumerGroupsParams: t.Object({ cluster_id: t.String() }),
  getKafkaConsumerGroupParams: t.Object({ cluster_id: t.String(), consumer_group_id: t.String() }),
  listKafkaConsumersParams: t.Object({ cluster_id: t.String(), consumer_group_id: t.String() }),
  getKafkaConsumerGroupLagSummaryParams: t.Object({
    cluster_id: t.String(),
    consumer_group_id: t.String(),
  }),
  listKafkaConsumerLagsParams: t.Object({ cluster_id: t.String(), consumer_group_id: t.String() }),
  getKafkaConsumerLagParams: t.Object({
    cluster_id: t.String(),
    consumer_group_id: t.String(),
    topic_name: t.String(),
    partition_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getKafkaConsumerParams: t.Object({
    cluster_id: t.String(),
    consumer_group_id: t.String(),
    consumer_id: t.String(),
  }),
  listKafkaConsumerAssignmentParams: t.Object({
    cluster_id: t.String(),
    consumer_group_id: t.String(),
    consumer_id: t.String(),
  }),
  getKafkaConsumerAssignmentParams: t.Object({
    cluster_id: t.String(),
    consumer_group_id: t.String(),
    consumer_id: t.String(),
    topic_name: t.String(),
    partition_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  listKafkaTopicsParams: t.Object({ cluster_id: t.String() }),
  createKafkaTopicParams: t.Object({ cluster_id: t.String() }),
  getKafkaTopicParams: t.Object({ cluster_id: t.String(), topic_name: t.String() }),
  getKafkaTopicQuery: t.Object({ include_authorized_operations: t.Optional(t.Boolean()) }),
  deleteKafkaTopicParams: t.Object({ cluster_id: t.String(), topic_name: t.String() }),
  updatePartitionCountKafkaTopicParams: t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
  }),
  listKafkaTopicConfigsParams: t.Object({ cluster_id: t.String(), topic_name: t.String() }),
  updateKafkaTopicConfigBatchParams: t.Object({ cluster_id: t.String(), topic_name: t.String() }),
  getKafkaTopicConfigParams: t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
    name: t.String(),
  }),
  updateKafkaTopicConfigParams: t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
    name: t.String(),
  }),
  deleteKafkaTopicConfigParams: t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
    name: t.String(),
  }),
  listKafkaPartitionOffsetsParams: t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
    partition_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  listKafkaPartitionOffsetsQuery: t.Object({ offset_type: t.Optional(t.String()) }),
  listKafkaPartitionsParams: t.Object({ cluster_id: t.String(), topic_name: t.String() }),
  getKafkaPartitionParams: t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
    partition_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getClustersByCluster_idTopicsPartitionsReassignmentParams: t.Object({ cluster_id: t.String() }),
  getClustersByCluster_idTopicsByTopic_namePartitionsReassignmentParams: t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
  }),
  getClustersByCluster_idTopicsByTopic_namePartitionsByPartition_idReassignmentParams: t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
    partition_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getClustersByCluster_idTopicsByTopic_namePartitionsByPartition_idReplicasParams: t.Object({
    cluster_id: t.String(),
    topic_name: t.String(),
    partition_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getClustersByCluster_idTopicsByTopic_namePartitionsByPartition_idReplicasByBroker_idParams:
    t.Object({
      cluster_id: t.String(),
      topic_name: t.String(),
      partition_id: t.Integer({ maximum: 9007199254740991 }),
      broker_id: t.Integer({ maximum: 9007199254740991 }),
    }),
  listKafkaAllTopicConfigsParams: t.Object({ cluster_id: t.String() }),
  produceRecordParams: t.Object({ cluster_id: t.String(), topic_name: t.String() }),
  produceRecordsBatchParams: t.Object({ cluster_id: t.String(), topic_name: t.String() }),
} as const

export type ClustersModel = {
  [k in keyof typeof ClustersModel]: UnwrapSchema<(typeof ClustersModel)[k]>
}

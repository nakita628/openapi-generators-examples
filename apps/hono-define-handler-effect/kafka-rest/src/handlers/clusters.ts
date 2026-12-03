import { Hono } from 'hono'
import {
  getClustersHandler,
  getClustersClusterIdHandler,
  postClustersClusterIdAclsBatchHandler,
  getClustersClusterIdAclsHandler,
  postClustersClusterIdAclsHandler,
  deleteClustersClusterIdAclsHandler,
  getClustersClusterIdBrokerConfigsHandler,
  postClustersClusterIdBrokerConfigsAlterHandler,
  getClustersClusterIdBrokerConfigsNameHandler,
  putClustersClusterIdBrokerConfigsNameHandler,
  deleteClustersClusterIdBrokerConfigsNameHandler,
  getClustersClusterIdBrokersHandler,
  getClustersClusterIdBrokersBrokerIdHandler,
  getClustersClusterIdBrokersConfigsHandler,
  getClustersClusterIdBrokersBrokerIdConfigsHandler,
  postClustersClusterIdBrokersBrokerIdConfigsAlterHandler,
  getClustersClusterIdBrokersBrokerIdConfigsNameHandler,
  putClustersClusterIdBrokersBrokerIdConfigsNameHandler,
  deleteClustersClusterIdBrokersBrokerIdConfigsNameHandler,
  getClustersClusterIdBrokersBrokerIdPartitionReplicasHandler,
  getClustersClusterIdConsumerGroupsHandler,
  getClustersClusterIdConsumerGroupsConsumerGroupIdHandler,
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersHandler,
  getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryHandler,
  getClustersClusterIdConsumerGroupsConsumerGroupIdLagsHandler,
  getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdHandler,
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdHandler,
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsHandler,
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdHandler,
  getClustersClusterIdTopicsHandler,
  postClustersClusterIdTopicsHandler,
  getClustersClusterIdTopicsTopicNameHandler,
  deleteClustersClusterIdTopicsTopicNameHandler,
  patchClustersClusterIdTopicsTopicNameHandler,
  getClustersClusterIdTopicsTopicNameConfigsHandler,
  postClustersClusterIdTopicsTopicNameConfigsAlterHandler,
  getClustersClusterIdTopicsTopicNameConfigsNameHandler,
  putClustersClusterIdTopicsTopicNameConfigsNameHandler,
  deleteClustersClusterIdTopicsTopicNameConfigsNameHandler,
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetHandler,
  getClustersClusterIdTopicsTopicNamePartitionsHandler,
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdHandler,
  getClustersClusterIdTopicsPartitionsReassignmentHandler,
  getClustersClusterIdTopicsTopicNamePartitionsReassignmentHandler,
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentHandler,
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasHandler,
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdHandler,
  getClustersClusterIdTopicsConfigsHandler,
  postClustersClusterIdTopicsTopicNameRecordsHandler,
  postClustersClusterIdTopicsTopicNameRecordsBatchHandler,
} from '../routes'

export const clustersHandler = new Hono()
  .get(
    '/clusters',
    getClustersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id',
    getClustersClusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:cluster_id/acls:batch',
    postClustersClusterIdAclsBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/acls',
    getClustersClusterIdAclsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:cluster_id/acls',
    postClustersClusterIdAclsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clusters/:cluster_id/acls',
    deleteClustersClusterIdAclsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/broker-configs',
    getClustersClusterIdBrokerConfigsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:cluster_id/broker-configs:alter',
    postClustersClusterIdBrokerConfigsAlterHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/broker-configs/:name',
    getClustersClusterIdBrokerConfigsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/clusters/:cluster_id/broker-configs/:name',
    putClustersClusterIdBrokerConfigsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clusters/:cluster_id/broker-configs/:name',
    deleteClustersClusterIdBrokerConfigsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/brokers',
    getClustersClusterIdBrokersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id',
    getClustersClusterIdBrokersBrokerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/brokers/-/configs',
    getClustersClusterIdBrokersConfigsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/configs',
    getClustersClusterIdBrokersBrokerIdConfigsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:cluster_id/brokers/:broker_id/configs:alter',
    postClustersClusterIdBrokersBrokerIdConfigsAlterHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    getClustersClusterIdBrokersBrokerIdConfigsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    putClustersClusterIdBrokersBrokerIdConfigsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    deleteClustersClusterIdBrokersBrokerIdConfigsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/partition-replicas',
    getClustersClusterIdBrokersBrokerIdPartitionReplicasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/consumer-groups',
    getClustersClusterIdConsumerGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id',
    getClustersClusterIdConsumerGroupsConsumerGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers',
    getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lag-summary',
    getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags',
    getClustersClusterIdConsumerGroupsConsumerGroupIdLagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags/:topic_name/partitions/:partition_id',
    getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id',
    getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments',
    getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments/:topic_name/partitions/:partition_id',
    getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/clusters/:cluster_id/topics',
    getClustersClusterIdTopicsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:cluster_id/topics',
    postClustersClusterIdTopicsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name',
    getClustersClusterIdTopicsTopicNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clusters/:cluster_id/topics/:topic_name',
    deleteClustersClusterIdTopicsTopicNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/clusters/:cluster_id/topics/:topic_name',
    patchClustersClusterIdTopicsTopicNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs',
    getClustersClusterIdTopicsTopicNameConfigsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/configs:alter',
    postClustersClusterIdTopicsTopicNameConfigsAlterHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    getClustersClusterIdTopicsTopicNameConfigsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    putClustersClusterIdTopicsTopicNameConfigsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    deleteClustersClusterIdTopicsTopicNameConfigsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/offset',
    getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions',
    getClustersClusterIdTopicsTopicNamePartitionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id',
    getClustersClusterIdTopicsTopicNamePartitionsPartitionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/topics/-/partitions/-/reassignment',
    getClustersClusterIdTopicsPartitionsReassignmentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/-/reassignment',
    getClustersClusterIdTopicsTopicNamePartitionsReassignmentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/reassignment',
    getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas',
    getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas/:broker_id',
    getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/clusters/:cluster_id/topics/-/configs',
    getClustersClusterIdTopicsConfigsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records',
    postClustersClusterIdTopicsTopicNameRecordsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records:batch',
    postClustersClusterIdTopicsTopicNameRecordsBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

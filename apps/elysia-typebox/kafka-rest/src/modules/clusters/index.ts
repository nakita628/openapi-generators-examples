import { Elysia, t } from 'elysia'
import {
  AbstractConfigDataSchema,
  AclDataSchema,
  AclDataListSchema,
  AclOperationSchema,
  AclPatternTypeSchema,
  AclPermissionSchema,
  AclResourceTypeSchema,
  AlterConfigBatchRequestDataSchema,
  AnyValueSchema,
  AuthorizedOperationsSchema,
  BrokerConfigDataSchema,
  BrokerConfigDataListSchema,
  BrokerDataSchema,
  BrokerDataListSchema,
  ClusterConfigDataSchema,
  ClusterConfigDataListSchema,
  ClusterConfigTypeSchema,
  ClusterDataSchema,
  ClusterDataListSchema,
  ConfigSourceSchema,
  ConfigSynonymDataSchema,
  ConsumerAssignmentDataSchema,
  ConsumerAssignmentDataListSchema,
  ConsumerDataSchema,
  ConsumerDataListSchema,
  ConsumerGroupDataSchema,
  ConsumerGroupDataListSchema,
  ConsumerGroupLagSummaryDataSchema,
  ConsumerGroupStateSchema,
  ConsumerGroupTypeSchema,
  ConsumerLagDataSchema,
  ConsumerLagDataListSchema,
  CreateAclRequestDataSchema,
  CreateAclRequestDataListSchema,
  CreateTopicRequestDataSchema,
  ErrorSchema,
  PartitionDataSchema,
  PartitionDataListSchema,
  PartitionWithOffsetsDataSchema,
  ProduceBatchRequestSchema,
  ProduceBatchRequestEntrySchema,
  ProduceBatchResponseSchema,
  ProduceBatchResponseFailureEntrySchema,
  ProduceBatchResponseSuccessEntrySchema,
  ProduceRequestSchema,
  ProduceRequestDataSchema,
  ProduceRequestHeaderSchema,
  ProduceResponseSchema,
  ProduceResponseDataSchema,
  ReassignmentDataSchema,
  ReassignmentDataListSchema,
  RelationshipSchema,
  ReplicaDataSchema,
  ReplicaDataListSchema,
  ResourceSchema,
  ResourceCollectionSchema,
  ResourceCollectionMetadataSchema,
  ResourceMetadataSchema,
  TopicConfigDataSchema,
  TopicConfigDataListSchema,
  TopicDataSchema,
  TopicDataListSchema,
  UpdateConfigRequestDataSchema,
  UpdatePartitionCountRequestDataSchema,
} from '../../components/schemas'
import { ClustersModel } from './model'

export const clusters = new Elysia()
  .model({
    AbstractConfigData: AbstractConfigDataSchema,
    AclData: AclDataSchema,
    AclDataList: AclDataListSchema,
    AclOperation: AclOperationSchema,
    AclPatternType: AclPatternTypeSchema,
    AclPermission: AclPermissionSchema,
    AclResourceType: AclResourceTypeSchema,
    AlterConfigBatchRequestData: AlterConfigBatchRequestDataSchema,
    AnyValue: AnyValueSchema,
    AuthorizedOperations: AuthorizedOperationsSchema,
    BrokerConfigData: BrokerConfigDataSchema,
    BrokerConfigDataList: BrokerConfigDataListSchema,
    BrokerData: BrokerDataSchema,
    BrokerDataList: BrokerDataListSchema,
    ClusterConfigData: ClusterConfigDataSchema,
    ClusterConfigDataList: ClusterConfigDataListSchema,
    ClusterConfigType: ClusterConfigTypeSchema,
    ClusterData: ClusterDataSchema,
    ClusterDataList: ClusterDataListSchema,
    ConfigSource: ConfigSourceSchema,
    ConfigSynonymData: ConfigSynonymDataSchema,
    ConsumerAssignmentData: ConsumerAssignmentDataSchema,
    ConsumerAssignmentDataList: ConsumerAssignmentDataListSchema,
    ConsumerData: ConsumerDataSchema,
    ConsumerDataList: ConsumerDataListSchema,
    ConsumerGroupData: ConsumerGroupDataSchema,
    ConsumerGroupDataList: ConsumerGroupDataListSchema,
    ConsumerGroupLagSummaryData: ConsumerGroupLagSummaryDataSchema,
    ConsumerGroupState: ConsumerGroupStateSchema,
    ConsumerGroupType: ConsumerGroupTypeSchema,
    ConsumerLagData: ConsumerLagDataSchema,
    ConsumerLagDataList: ConsumerLagDataListSchema,
    CreateAclRequestData: CreateAclRequestDataSchema,
    CreateAclRequestDataList: CreateAclRequestDataListSchema,
    CreateTopicRequestData: CreateTopicRequestDataSchema,
    Error: ErrorSchema,
    PartitionData: PartitionDataSchema,
    PartitionDataList: PartitionDataListSchema,
    PartitionWithOffsetsData: PartitionWithOffsetsDataSchema,
    ProduceBatchRequest: ProduceBatchRequestSchema,
    ProduceBatchRequestEntry: ProduceBatchRequestEntrySchema,
    ProduceBatchResponse: ProduceBatchResponseSchema,
    ProduceBatchResponseFailureEntry: ProduceBatchResponseFailureEntrySchema,
    ProduceBatchResponseSuccessEntry: ProduceBatchResponseSuccessEntrySchema,
    ProduceRequest: ProduceRequestSchema,
    ProduceRequestData: ProduceRequestDataSchema,
    ProduceRequestHeader: ProduceRequestHeaderSchema,
    ProduceResponse: ProduceResponseSchema,
    ProduceResponseData: ProduceResponseDataSchema,
    ReassignmentData: ReassignmentDataSchema,
    ReassignmentDataList: ReassignmentDataListSchema,
    Relationship: RelationshipSchema,
    ReplicaData: ReplicaDataSchema,
    ReplicaDataList: ReplicaDataListSchema,
    Resource: ResourceSchema,
    ResourceCollection: ResourceCollectionSchema,
    ResourceCollectionMetadata: ResourceCollectionMetadataSchema,
    ResourceMetadata: ResourceMetadataSchema,
    TopicConfigData: TopicConfigDataSchema,
    TopicConfigDataList: TopicConfigDataListSchema,
    TopicData: TopicDataSchema,
    TopicDataList: TopicDataListSchema,
    UpdateConfigRequestData: UpdateConfigRequestDataSchema,
    UpdatePartitionCountRequestData: UpdatePartitionCountRequestDataSchema,
  })
  .get('/clusters', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ClusterDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Cluster (v3)'],
      summary: 'List Clusters',
      description:
        "[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\n'Return a list of known Kafka clusters. Currently both Kafka and Kafka REST\nProxy are only aware of the Kafka cluster pointed at by the\n``bootstrap.servers`` configuration. Therefore only one Kafka cluster will be returned in the\nresponse.'",
      operationId: 'listKafkaClusters',
    },
  })
  .get('/clusters/:cluster_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getKafkaClusterParams,
    response: {
      200: 'ClusterData',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Cluster (v3)'],
      summary: 'Get Cluster',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the Kafka cluster with the specified ``cluster_id``.',
      operationId: 'getKafkaCluster',
    },
  })
  .post('/clusters/:cluster_id/acls:batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.batchCreateKafkaAclsParams,
    body: 'CreateAclRequestDataList',
    response: {
      201: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['ACL (v3)'],
      summary: 'Batch Create ACLs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nCreate ACLs.',
      operationId: 'batchCreateKafkaAcls',
    },
  })
  .get('/clusters/:cluster_id/acls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getKafkaAclsParams,
    query: ClustersModel.getKafkaAclsQuery,
    response: {
      200: 'AclDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['ACL (v3)'],
      summary: 'List ACLs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of ACLs that match the search criteria.',
      operationId: 'getKafkaAcls',
    },
  })
  .post('/clusters/:cluster_id/acls', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.createKafkaAclsParams,
    body: 'CreateAclRequestData',
    response: {
      201: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['ACL (v3)'],
      summary: 'Create an ACL',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nCreate an ACL.',
      operationId: 'createKafkaAcls',
    },
  })
  .delete('/clusters/:cluster_id/acls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.deleteKafkaAclsParams,
    query: ClustersModel.deleteKafkaAclsQuery,
    response: {
      200: ClustersModel.deleteKafkaAclsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['ACL (v3)'],
      summary: 'Delete ACLs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nDelete the ACLs that match the search criteria.',
      operationId: 'deleteKafkaAcls',
    },
  })
  .get('/clusters/:cluster_id/broker-configs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.listKafkaClusterConfigsParams,
    response: {
      200: 'ClusterConfigDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'List Dynamic Broker Configs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of dynamic cluster-wide broker configuration parameters for the specified Kafka\ncluster. Returns an empty list if there are no dynamic cluster-wide broker configuration parameters.',
      operationId: 'listKafkaClusterConfigs',
    },
  })
  .post('/clusters/:cluster_id/broker-configs:alter', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.updateKafkaClusterConfigsParams,
    body: 'AlterConfigBatchRequestData',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'Batch Alter Dynamic Broker Configs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate or delete a set of dynamic cluster-wide broker configuration parameters.',
      operationId: 'updateKafkaClusterConfigs',
    },
  })
  .get('/clusters/:cluster_id/broker-configs/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getKafkaClusterConfigParams,
    response: {
      200: 'ClusterConfigData',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'Get Dynamic Broker Config',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the dynamic cluster-wide broker configuration parameter specified by ``name``.',
      operationId: 'getKafkaClusterConfig',
    },
  })
  .put('/clusters/:cluster_id/broker-configs/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.updateKafkaClusterConfigParams,
    body: 'UpdateConfigRequestData',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'Update Dynamic Broker Config',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate the dynamic cluster-wide broker configuration parameter specified by ``name``.',
      operationId: 'updateKafkaClusterConfig',
    },
  })
  .delete('/clusters/:cluster_id/broker-configs/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.deleteKafkaClusterConfigParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'Reset Dynamic Broker Config',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReset the configuration parameter specified by ``name`` to its\ndefault value by deleting a dynamic cluster-wide configuration.',
      operationId: 'deleteKafkaClusterConfig',
    },
  })
  .get('/clusters/:cluster_id/brokers', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getClustersByCluster_idBrokersParams,
    response: {
      200: 'BrokerDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Broker (v3)'],
      summary: 'List Brokers',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of brokers that belong to the specified\nKafka cluster.',
      operationId: 'getClustersByCluster_idBrokers',
    },
  })
  .get('/clusters/:cluster_id/brokers/:broker_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getClustersByCluster_idBrokersByBroker_idParams,
    response: {
      200: 'BrokerData',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Broker (v3)'],
      summary: 'Get Broker',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the broker specified by ``broker_id``.',
      operationId: 'getClustersByCluster_idBrokersByBroker_id',
    },
  })
  .get('/clusters/:cluster_id/brokers/-/configs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getClustersByCluster_idBrokersConfigsParams,
    response: {
      200: 'BrokerConfigDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'List Dynamic Broker Configs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of dynamic configuration parameters for all the brokers in the given Kafka cluster.',
      operationId: 'getClustersByCluster_idBrokersConfigs',
    },
  })
  .get('/clusters/:cluster_id/brokers/:broker_id/configs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getClustersByCluster_idBrokersByBroker_idConfigsParams,
    response: {
      200: 'BrokerConfigDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'List Broker Configs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of configuration parameters that belong to the specified Kafka broker.',
      operationId: 'getClustersByCluster_idBrokersByBroker_idConfigs',
    },
  })
  .post('/clusters/:cluster_id/brokers/:broker_id/configs:alter', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.postClustersByClusterIdBrokersByBrokerIdConfigsAlterParams,
    body: 'AlterConfigBatchRequestData',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'Batch Alter Broker Configs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate or delete a set of broker configuration parameters.',
      operationId: 'postClustersByCluster_idBrokersByBroker_idConfigs:alter',
    },
  })
  .get('/clusters/:cluster_id/brokers/:broker_id/configs/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getClustersByCluster_idBrokersByBroker_idConfigsByNameParams,
    response: {
      200: 'BrokerConfigData',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'Get Broker Config',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the configuration parameter specified by ``name``.',
      operationId: 'getClustersByCluster_idBrokersByBroker_idConfigsByName',
    },
  })
  .put('/clusters/:cluster_id/brokers/:broker_id/configs/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.putClustersByCluster_idBrokersByBroker_idConfigsByNameParams,
    body: 'UpdateConfigRequestData',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'Update Broker Config',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate the configuration parameter specified by ``name``.',
      operationId: 'putClustersByCluster_idBrokersByBroker_idConfigsByName',
    },
  })
  .delete('/clusters/:cluster_id/brokers/:broker_id/configs/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.deleteClustersByCluster_idBrokersByBroker_idConfigsByNameParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'Reset Broker Config',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReset the configuration parameter specified by ``name`` to its default value.',
      operationId: 'deleteClustersByCluster_idBrokersByBroker_idConfigsByName',
    },
  })
  .get('/clusters/:cluster_id/brokers/:broker_id/partition-replicas', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getClustersByCluster_idBrokersByBroker_idPartitionReplicasParams,
    response: {
      200: 'ReplicaDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Broker (v3)', 'Replica (v3)'],
      summary: 'List Replicas by Broker',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of replicas assigned to the specified broker.',
      operationId: 'getClustersByCluster_idBrokersByBroker_idPartitionReplicas',
    },
  })
  .get('/clusters/:cluster_id/consumer-groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.listKafkaConsumerGroupsParams,
    response: {
      200: 'ConsumerGroupDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Consumer Group (v3)'],
      summary: 'List Consumer Groups',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of consumer groups that belong to the specified\nKafka cluster.',
      operationId: 'listKafkaConsumerGroups',
    },
  })
  .get('/clusters/:cluster_id/consumer-groups/:consumer_group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getKafkaConsumerGroupParams,
    response: {
      200: 'ConsumerGroupData',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Consumer Group (v3)'],
      summary: 'Get Consumer Group',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the consumer group specified by the ``consumer_group_id``.',
      operationId: 'getKafkaConsumerGroup',
    },
  })
  .get('/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.listKafkaConsumersParams,
    response: {
      200: 'ConsumerDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Consumer Group (v3)'],
      summary: 'List Consumers',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of consumers that belong to the specified consumer\ngroup.',
      operationId: 'listKafkaConsumers',
    },
  })
  .get('/clusters/:cluster_id/consumer-groups/:consumer_group_id/lag-summary', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getKafkaConsumerGroupLagSummaryParams,
    response: {
      200: 'ConsumerGroupLagSummaryData',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Consumer Group (v3)'],
      summary: 'Get Consumer Group Lag Summary',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy) [![Available in dedicated clusters only](https://img.shields.io/badge/-Available%20in%20dedicated%20clusters%20only-%23bc8540)](https://docs.confluent.io/cloud/current/clusters/cluster-types.html#dedicated-cluster)\n\nReturn the maximum and total lag of the consumers belonging to the\nspecified consumer group.',
      operationId: 'getKafkaConsumerGroupLagSummary',
    },
  })
  .get('/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.listKafkaConsumerLagsParams,
    response: {
      200: 'ConsumerLagDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Consumer Group (v3)'],
      summary: 'List Consumer Lags',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy) [![Available in dedicated clusters only](https://img.shields.io/badge/-Available%20in%20dedicated%20clusters%20only-%23bc8540)](https://docs.confluent.io/cloud/current/clusters/cluster-types.html#dedicated-cluster)\n\nReturn a list of consumer lags of the consumers belonging to the\nspecified consumer group.',
      operationId: 'listKafkaConsumerLags',
    },
  })
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags/:topic_name/partitions/:partition_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ClustersModel.getKafkaConsumerLagParams,
      response: {
        200: 'ConsumerLagData',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        429: t.Void(),
        '5XX': 'Error',
      },
      detail: {
        tags: ['Consumer Group (v3)'],
        summary: 'Get Consumer Lag',
        description:
          '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy) [![Available in dedicated clusters only](https://img.shields.io/badge/-Available%20in%20dedicated%20clusters%20only-%23bc8540)](https://docs.confluent.io/cloud/current/clusters/cluster-types.html#dedicated-cluster)\n\nReturn the consumer lag on a partition with the given `partition_id`.',
        operationId: 'getKafkaConsumerLag',
      },
    },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ClustersModel.getKafkaConsumerParams,
      response: {
        200: 'ConsumerData',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        429: t.Void(),
        '5XX': 'Error',
      },
      detail: {
        tags: ['Consumer Group (v3)'],
        summary: 'Get Consumer',
        description:
          '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the consumer specified by the ``consumer_id``.',
        operationId: 'getKafkaConsumer',
      },
    },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ClustersModel.listKafkaConsumerAssignmentParams,
      response: {
        200: 'ConsumerAssignmentDataList',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        429: t.Void(),
        '5XX': 'Error',
      },
      detail: {
        tags: ['Consumer Group (v3)'],
        summary: 'List Consumer Assignments',
        description:
          '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of partition assignments for the specified consumer.',
        operationId: 'listKafkaConsumerAssignment',
      },
    },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments/:topic_name/partitions/:partition_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ClustersModel.getKafkaConsumerAssignmentParams,
      response: {
        200: 'ConsumerAssignmentData',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        429: t.Void(),
        '5XX': 'Error',
      },
      detail: {
        tags: ['Consumer Group (v3)'],
        summary: 'Get Consumer Assignment',
        description:
          '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn information about the assignment for the specified consumer\nto the specified partition.',
        operationId: 'getKafkaConsumerAssignment',
      },
    },
  )
  .get('/clusters/:cluster_id/topics', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.listKafkaTopicsParams,
    response: {
      200: 'TopicDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Topic (v3)'],
      summary: 'List Topics',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of topics that belong to the specified Kafka cluster.',
      operationId: 'listKafkaTopics',
    },
  })
  .post('/clusters/:cluster_id/topics', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.createKafkaTopicParams,
    body: 'CreateTopicRequestData',
    response: {
      200: 'TopicData',
      201: 'TopicData',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Topic (v3)'],
      summary: 'Create Topic',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nCreate a topic.\nAlso supports a dry-run mode that only validates whether the topic creation would succeed\nif the ``validate_only`` request property is explicitly specified and set to true.',
      operationId: 'createKafkaTopic',
    },
  })
  .get('/clusters/:cluster_id/topics/:topic_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getKafkaTopicParams,
    query: ClustersModel.getKafkaTopicQuery,
    response: {
      200: 'TopicData',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Topic (v3)'],
      summary: 'Get Topic',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the topic with the given `topic_name`.',
      operationId: 'getKafkaTopic',
    },
  })
  .delete('/clusters/:cluster_id/topics/:topic_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.deleteKafkaTopicParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Topic (v3)'],
      summary: 'Delete Topic',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nDelete the topic with the given `topic_name`.',
      operationId: 'deleteKafkaTopic',
    },
  })
  .patch('/clusters/:cluster_id/topics/:topic_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.updatePartitionCountKafkaTopicParams,
    body: 'UpdatePartitionCountRequestData',
    response: {
      200: 'TopicData',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Topic (v3)'],
      summary: 'Update Partition Count',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nIncrease the number of partitions for a topic.  ',
      operationId: 'updatePartitionCountKafkaTopic',
    },
  })
  .get('/clusters/:cluster_id/topics/:topic_name/configs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.listKafkaTopicConfigsParams,
    response: {
      200: 'TopicConfigDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'List Topic Configs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of configuration parameters that belong to the specified topic.',
      operationId: 'listKafkaTopicConfigs',
    },
  })
  .post('/clusters/:cluster_id/topics/:topic_name/configs:alter', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.updateKafkaTopicConfigBatchParams,
    body: 'AlterConfigBatchRequestData',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'Batch Alter Topic Configs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate or delete a set of topic configuration parameters.\nAlso supports a dry-run mode that only validates whether the operation would succeed if the\n``validate_only`` request property is explicitly specified and set to true.',
      operationId: 'updateKafkaTopicConfigBatch',
    },
  })
  .get('/clusters/:cluster_id/topics/:topic_name/configs/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getKafkaTopicConfigParams,
    response: {
      200: 'TopicConfigData',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'Get Topic Config',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the configuration parameter with the given `name`.',
      operationId: 'getKafkaTopicConfig',
    },
  })
  .put('/clusters/:cluster_id/topics/:topic_name/configs/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.updateKafkaTopicConfigParams,
    body: 'UpdateConfigRequestData',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'Update Topic Config',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate the configuration parameter with given `name`.',
      operationId: 'updateKafkaTopicConfig',
    },
  })
  .delete('/clusters/:cluster_id/topics/:topic_name/configs/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.deleteKafkaTopicConfigParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'Reset Topic Config',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReset the configuration parameter with given `name` to its default value.',
      operationId: 'deleteKafkaTopicConfig',
    },
  })
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/offset',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ClustersModel.listKafkaPartitionOffsetsParams,
      query: ClustersModel.listKafkaPartitionOffsetsQuery,
      response: {
        200: 'PartitionWithOffsetsData',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        429: t.Void(),
        '5XX': 'Error',
      },
      detail: {
        tags: ['Partition (v3)'],
        summary: 'List Partition Offsets',
        description:
          '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the earliest and latest offsets of a partition with the given `partition_id`.',
        operationId: 'listKafkaPartitionOffsets',
      },
    },
  )
  .get('/clusters/:cluster_id/topics/:topic_name/partitions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.listKafkaPartitionsParams,
    response: {
      200: 'PartitionDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Partition (v3)'],
      summary: 'List Partitions',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of partitions that belong to the specified topic.',
      operationId: 'listKafkaPartitions',
    },
  })
  .get('/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getKafkaPartitionParams,
    response: {
      200: 'PartitionData',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Partition (v3)'],
      summary: 'Get Partition',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the partition with the given `partition_id`.',
      operationId: 'getKafkaPartition',
    },
  })
  .get('/clusters/:cluster_id/topics/-/partitions/-/reassignment', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getClustersByCluster_idTopicsPartitionsReassignmentParams,
    response: {
      200: 'ReassignmentDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Partition (v3)'],
      summary: 'List All Replica Reassignments',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of all ongoing replica reassignments in the given Kafka cluster.',
      operationId: 'getClustersByCluster_idTopicsPartitionsReassignment',
    },
  })
  .get('/clusters/:cluster_id/topics/:topic_name/partitions/-/reassignment', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getClustersByCluster_idTopicsByTopic_namePartitionsReassignmentParams,
    response: {
      200: 'ReassignmentDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Partition (v3)'],
      summary: 'List Replica Reassignments By Topic',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of ongoing replica reassignments for the given topic.',
      operationId: 'getClustersByCluster_idTopicsByTopic_namePartitionsReassignment',
    },
  })
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/reassignment',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ClustersModel.getClustersByCluster_idTopicsByTopic_namePartitionsByPartition_idReassignmentParams,
      response: {
        200: 'ReassignmentData',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        429: t.Void(),
        '5XX': 'Error',
      },
      detail: {
        tags: ['Partition (v3)'],
        summary: 'Get Replica Reassignments',
        description:
          '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of ongoing replica reassignments for the given partition.',
        operationId:
          'getClustersByCluster_idTopicsByTopic_namePartitionsByPartition_idReassignment',
      },
    },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ClustersModel.getClustersByCluster_idTopicsByTopic_namePartitionsByPartition_idReplicasParams,
      response: {
        200: 'ReplicaDataList',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        429: t.Void(),
        '5XX': 'Error',
      },
      detail: {
        tags: ['Replica (v3)'],
        summary: 'List Replicas',
        description:
          '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of replicas for the specified partition.',
        operationId: 'getClustersByCluster_idTopicsByTopic_namePartitionsByPartition_idReplicas',
      },
    },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas/:broker_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ClustersModel.getClustersByCluster_idTopicsByTopic_namePartitionsByPartition_idReplicasByBroker_idParams,
      response: {
        200: 'ReplicaData',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        429: t.Void(),
        '5XX': 'Error',
      },
      detail: {
        tags: ['Replica (v3)'],
        summary: 'Get Replica',
        description:
          '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the replica for the specified partition assigned to the specified broker.',
        operationId:
          'getClustersByCluster_idTopicsByTopic_namePartitionsByPartition_idReplicasByBroker_id',
      },
    },
  )
  .get('/clusters/:cluster_id/topics/-/configs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.listKafkaAllTopicConfigsParams,
    response: {
      200: 'TopicConfigDataList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Configs (v3)'],
      summary: 'List All Topic Configs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of configuration parameters for all topics hosted by the specified\ncluster.',
      operationId: 'listKafkaAllTopicConfigs',
    },
  })
  .post('/clusters/:cluster_id/topics/:topic_name/records', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.produceRecordParams,
    body: 'ProduceRequest',
    response: {
      200: 'ProduceResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      413: 'Error',
      415: 'Error',
      422: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Records (v3)'],
      summary: 'Produce Records',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nProduce records to the given topic, returning delivery reports for each\n            record produced. This API can be used in streaming mode by setting "Transfer-Encoding:\n            chunked" header. For as long as the connection is kept open, the server will\n            keep accepting records. Records are streamed to and from the server as Concatenated \n            JSON. For each record sent to the server, the server will\n            asynchronously send back a delivery report, in the same order, each with its own\n            error_code. An error_code of 200 indicates success. The HTTP status code will be HTTP \n            200 OK as long as the connection is successfully established. To identify records\n            that have encountered an error, check the error_code of each delivery report.\n\nNote that the cluster_id is validated only when running in Confluent\nCloud.',
      operationId: 'produceRecord',
    },
  })
  .post('/clusters/:cluster_id/topics/:topic_name/records:batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.produceRecordsBatchParams,
    body: 'ProduceBatchRequest',
    response: {
      207: 'ProduceBatchResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      429: t.Void(),
      '5XX': 'Error',
    },
    detail: {
      tags: ['Records (v3)'],
      summary: 'Produce Records Batch',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nProduce a batch of records to the given topic, returning delivery reports for each record produced.\nTo identify records that have encountered an error, check the error_code of each delivery report.',
      operationId: 'produceRecordsBatch',
    },
  })

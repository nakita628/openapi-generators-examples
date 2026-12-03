import { Hono } from 'hono'
import {
  getV1ClustersClusterArnScramSecretsHandler,
  postV1ClustersClusterArnScramSecretsHandler,
  patchV1ClustersClusterArnScramSecretsHandler,
  getV1ClustersHandler,
  postV1ClustersHandler,
  getV1ConfigurationsHandler,
  postV1ConfigurationsHandler,
  postV1VpcConnectionHandler,
  getV1ClustersClusterArnHandler,
  deleteV1ClustersClusterArnHandler,
  getV1ClustersClusterArnPolicyHandler,
  putV1ClustersClusterArnPolicyHandler,
  deleteV1ClustersClusterArnPolicyHandler,
  getV1ConfigurationsArnHandler,
  putV1ConfigurationsArnHandler,
  deleteV1ConfigurationsArnHandler,
  getV1VpcConnectionArnHandler,
  deleteV1VpcConnectionArnHandler,
  getV1OperationsClusterOperationArnHandler,
  getV1ConfigurationsArnRevisionsRevisionHandler,
  getV1ClustersClusterArnBootstrapBrokersHandler,
  getV1CompatibleKafkaVersionsHandler,
  getV1ClustersClusterArnOperationsHandler,
  getV1ConfigurationsArnRevisionsHandler,
  getV1KafkaVersionsHandler,
  getV1ClustersClusterArnNodesHandler,
  getV1TagsResourceArnHandler,
  postV1TagsResourceArnHandler,
  getV1ClustersClusterArnClientVpcConnectionsHandler,
  getV1VpcConnectionsHandler,
  putV1ClustersClusterArnClientVpcConnectionHandler,
  putV1ClustersClusterArnRebootBrokerHandler,
  deleteV1TagsResourceArnTagKeysHandler,
  putV1ClustersClusterArnNodesCountHandler,
  putV1ClustersClusterArnNodesTypeHandler,
  putV1ClustersClusterArnNodesStorageHandler,
  putV1ClustersClusterArnConnectivityHandler,
  putV1ClustersClusterArnConfigurationHandler,
  putV1ClustersClusterArnVersionHandler,
  putV1ClustersClusterArnMonitoringHandler,
  patchV1ClustersClusterArnSecurityHandler,
  putV1ClustersClusterArnStorageHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/clusters/:clusterArn/scram-secrets',
    getV1ClustersClusterArnScramSecretsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/clusters/:clusterArn/scram-secrets',
    postV1ClustersClusterArnScramSecretsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/clusters/:clusterArn/scram-secrets',
    patchV1ClustersClusterArnScramSecretsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/clusters',
    getV1ClustersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/clusters',
    postV1ClustersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configurations',
    getV1ConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configurations',
    postV1ConfigurationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/vpc-connection',
    postV1VpcConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/clusters/:clusterArn',
    getV1ClustersClusterArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/clusters/:clusterArn',
    deleteV1ClustersClusterArnHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/clusters/:clusterArn/policy',
    getV1ClustersClusterArnPolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/clusters/:clusterArn/policy',
    putV1ClustersClusterArnPolicyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/clusters/:clusterArn/policy',
    deleteV1ClustersClusterArnPolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configurations/:arn',
    getV1ConfigurationsArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/configurations/:arn',
    putV1ConfigurationsArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/configurations/:arn',
    deleteV1ConfigurationsArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/vpc-connection/:arn',
    getV1VpcConnectionArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/vpc-connection/:arn',
    deleteV1VpcConnectionArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/operations/:clusterOperationArn',
    getV1OperationsClusterOperationArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configurations/:arn/revisions/:revision',
    getV1ConfigurationsArnRevisionsRevisionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/clusters/:clusterArn/bootstrap-brokers',
    getV1ClustersClusterArnBootstrapBrokersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/compatible-kafka-versions',
    getV1CompatibleKafkaVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/clusters/:clusterArn/operations',
    getV1ClustersClusterArnOperationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configurations/:arn/revisions',
    getV1ConfigurationsArnRevisionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/kafka-versions',
    getV1KafkaVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/clusters/:clusterArn/nodes',
    getV1ClustersClusterArnNodesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tags/:resourceArn',
    getV1TagsResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tags/:resourceArn',
    postV1TagsResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/clusters/:clusterArn/client-vpc-connections',
    getV1ClustersClusterArnClientVpcConnectionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/vpc-connections',
    getV1VpcConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/clusters/:clusterArn/client-vpc-connection',
    putV1ClustersClusterArnClientVpcConnectionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/clusters/:clusterArn/reboot-broker',
    putV1ClustersClusterArnRebootBrokerHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/tags/:resourceArn#tagKeys',
    deleteV1TagsResourceArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/clusters/:clusterArn/nodes/count',
    putV1ClustersClusterArnNodesCountHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/clusters/:clusterArn/nodes/type',
    putV1ClustersClusterArnNodesTypeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/clusters/:clusterArn/nodes/storage',
    putV1ClustersClusterArnNodesStorageHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/clusters/:clusterArn/connectivity',
    putV1ClustersClusterArnConnectivityHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/clusters/:clusterArn/configuration',
    putV1ClustersClusterArnConfigurationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/clusters/:clusterArn/version',
    putV1ClustersClusterArnVersionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/clusters/:clusterArn/monitoring',
    putV1ClustersClusterArnMonitoringHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/clusters/:clusterArn/security',
    patchV1ClustersClusterArnSecurityHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/clusters/:clusterArn/storage',
    putV1ClustersClusterArnStorageHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )

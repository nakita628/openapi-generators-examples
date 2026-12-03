import { Hono } from 'hono'
import {
  getV1beta1ProjectsProjectIdZonesZoneClustersHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersHandler,
  getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler,
  putV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler,
  deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddonsHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbacHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocationsHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLoggingHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMasterHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoringHandler,
  getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsHandler,
  getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdHandler,
  deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscalingHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagementHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSizeHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdateHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdRollbackHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabelsHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdCompleteIpRotationHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMaintenancePolicyHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMasterAuthHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetNetworkPolicyHandler,
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdStartIpRotationHandler,
  getV1beta1ProjectsProjectIdZonesZoneOperationsHandler,
  getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdHandler,
  postV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdCancelHandler,
  getV1beta1ProjectsProjectIdZonesZoneServerconfigHandler,
  getV1beta1NameHandler,
  putV1beta1NameHandler,
  deleteV1beta1NameHandler,
  getV1beta1NameServerConfigHandler,
  postV1beta1NameCancelHandler,
  getV1beta1NameCheckAutopilotCompatibilityHandler,
  postV1beta1NameCompleteIpRotationHandler,
  postV1beta1NameCompleteUpgradeHandler,
  postV1beta1NameRollbackHandler,
  postV1beta1NameSetAddonsHandler,
  postV1beta1NameSetAutoscalingHandler,
  postV1beta1NameSetLegacyAbacHandler,
  postV1beta1NameSetLocationsHandler,
  postV1beta1NameSetLoggingHandler,
  postV1beta1NameSetMaintenancePolicyHandler,
  postV1beta1NameSetManagementHandler,
  postV1beta1NameSetMasterAuthHandler,
  postV1beta1NameSetMonitoringHandler,
  postV1beta1NameSetNetworkPolicyHandler,
  postV1beta1NameSetResourceLabelsHandler,
  postV1beta1NameSetSizeHandler,
  postV1beta1NameStartIpRotationHandler,
  postV1beta1NameUpdateMasterHandler,
  getV1beta1ParentWellKnownOpenidConfigurationHandler,
  getV1beta1ParentAggregatedUsableSubnetworksHandler,
  getV1beta1ParentClustersHandler,
  postV1beta1ParentClustersHandler,
  getV1beta1ParentJwksHandler,
  getV1beta1ParentLocationsHandler,
  getV1beta1ParentNodePoolsHandler,
  postV1beta1ParentNodePoolsHandler,
  getV1beta1ParentOperationsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/projects/:projectId/zones/:zone/clusters',
    getV1beta1ProjectsProjectIdZonesZoneClustersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters',
    postV1beta1ProjectsProjectIdZonesZoneClustersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId',
    getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId',
    putV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId',
    deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/addons',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddonsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/legacyAbac',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbacHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/locations',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocationsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/logging',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLoggingHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/master',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMasterHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/monitoring',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoringHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools',
    getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools/:nodePoolId',
    getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools/:nodePoolId',
    deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools/:nodePoolId/autoscaling',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscalingHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools/:nodePoolId/setManagement',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagementHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools/:nodePoolId/setSize',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSizeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools/:nodePoolId/update',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools/:nodePoolId:rollback',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdRollbackHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/resourceLabels',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabelsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId:completeIpRotation',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdCompleteIpRotationHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId:setMaintenancePolicy',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMaintenancePolicyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId:setMasterAuth',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMasterAuthHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId:setNetworkPolicy',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetNetworkPolicyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId:startIpRotation',
    postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdStartIpRotationHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1beta1/projects/:projectId/zones/:zone/operations',
    getV1beta1ProjectsProjectIdZonesZoneOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/projects/:projectId/zones/:zone/operations/:operationId',
    getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/operations/:operationId:cancel',
    postV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdCancelHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1beta1/projects/:projectId/zones/:zone/serverconfig',
    getV1beta1ProjectsProjectIdZonesZoneServerconfigHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1beta1/:name',
    putV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/serverConfig',
    getV1beta1NameServerConfigHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:cancel',
    postV1beta1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name:checkAutopilotCompatibility',
    getV1beta1NameCheckAutopilotCompatibilityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:completeIpRotation',
    postV1beta1NameCompleteIpRotationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:completeUpgrade',
    postV1beta1NameCompleteUpgradeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:rollback',
    postV1beta1NameRollbackHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:setAddons',
    postV1beta1NameSetAddonsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:setAutoscaling',
    postV1beta1NameSetAutoscalingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:setLegacyAbac',
    postV1beta1NameSetLegacyAbacHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:setLocations',
    postV1beta1NameSetLocationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:setLogging',
    postV1beta1NameSetLoggingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:setMaintenancePolicy',
    postV1beta1NameSetMaintenancePolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:setManagement',
    postV1beta1NameSetManagementHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:setMasterAuth',
    postV1beta1NameSetMasterAuthHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:setMonitoring',
    postV1beta1NameSetMonitoringHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:setNetworkPolicy',
    postV1beta1NameSetNetworkPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:setResourceLabels',
    postV1beta1NameSetResourceLabelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:setSize',
    postV1beta1NameSetSizeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:startIpRotation',
    postV1beta1NameStartIpRotationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:updateMaster',
    postV1beta1NameUpdateMasterHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/.well-known/openid-configuration',
    getV1beta1ParentWellKnownOpenidConfigurationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/aggregated/usableSubnetworks',
    getV1beta1ParentAggregatedUsableSubnetworksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/clusters',
    getV1beta1ParentClustersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/clusters',
    postV1beta1ParentClustersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/jwks',
    getV1beta1ParentJwksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/locations',
    getV1beta1ParentLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/nodePools',
    getV1beta1ParentNodePoolsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/nodePools',
    postV1beta1ParentNodePoolsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/operations',
    getV1beta1ParentOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

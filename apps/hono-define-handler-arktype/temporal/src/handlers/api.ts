import { Hono } from 'hono'
import {
  getApiV1ClusterInfoHandler,
  getApiV1NamespacesHandler,
  postApiV1NamespacesHandler,
  getApiV1NamespacesNamespaceHandler,
  getApiV1NamespacesNamespaceActivitiesHandler,
  postApiV1NamespacesNamespaceActivitiesDeprecatedPauseHandler,
  postApiV1NamespacesNamespaceActivitiesDeprecatedResetHandler,
  postApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseHandler,
  postApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsHandler,
  getApiV1NamespacesNamespaceActivitiesActivityIdHandler,
  postApiV1NamespacesNamespaceActivitiesActivityIdHandler,
  postApiV1NamespacesNamespaceActivitiesActivityIdCancelHandler,
  postApiV1NamespacesNamespaceActivitiesActivityIdCompleteHandler,
  postApiV1NamespacesNamespaceActivitiesActivityIdFailHandler,
  postApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatHandler,
  getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeHandler,
  postApiV1NamespacesNamespaceActivitiesActivityIdPauseHandler,
  postApiV1NamespacesNamespaceActivitiesActivityIdResetHandler,
  postApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledHandler,
  postApiV1NamespacesNamespaceActivitiesActivityIdTerminateHandler,
  postApiV1NamespacesNamespaceActivitiesActivityIdUnpauseHandler,
  postApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsHandler,
  postApiV1NamespacesNamespaceActivityCompleteHandler,
  getApiV1NamespacesNamespaceActivityCountHandler,
  postApiV1NamespacesNamespaceActivityFailHandler,
  postApiV1NamespacesNamespaceActivityHeartbeatHandler,
  postApiV1NamespacesNamespaceActivityResolveAsCanceledHandler,
  getApiV1NamespacesNamespaceArchivedWorkflowsHandler,
  getApiV1NamespacesNamespaceBatchOperationsHandler,
  getApiV1NamespacesNamespaceBatchOperationsJobIdHandler,
  postApiV1NamespacesNamespaceBatchOperationsJobIdHandler,
  postApiV1NamespacesNamespaceBatchOperationsJobIdStopHandler,
  postApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameHandler,
  getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameHandler,
  getApiV1NamespacesNamespaceDeploymentsHandler,
  getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdHandler,
  getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityHandler,
  getApiV1NamespacesNamespaceNexusOperationCountHandler,
  getApiV1NamespacesNamespaceNexusOperationsHandler,
  getApiV1NamespacesNamespaceNexusOperationsOperationIdHandler,
  postApiV1NamespacesNamespaceNexusOperationsOperationIdHandler,
  postApiV1NamespacesNamespaceNexusOperationsOperationIdCancelHandler,
  getApiV1NamespacesNamespaceNexusOperationsOperationIdPollHandler,
  postApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateHandler,
  getApiV1NamespacesNamespaceScheduleCountHandler,
  getApiV1NamespacesNamespaceSchedulesHandler,
  getApiV1NamespacesNamespaceSchedulesScheduleIdHandler,
  postApiV1NamespacesNamespaceSchedulesScheduleIdHandler,
  deleteApiV1NamespacesNamespaceSchedulesScheduleIdHandler,
  getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesHandler,
  postApiV1NamespacesNamespaceSchedulesScheduleIdPatchHandler,
  postApiV1NamespacesNamespaceSchedulesScheduleIdUpdateHandler,
  getApiV1NamespacesNamespaceSearchAttributesHandler,
  postApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigHandler,
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityHandler,
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesHandler,
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameHandler,
  postApiV1NamespacesNamespaceUpdateHandler,
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameHandler,
  getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler,
  deleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler,
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigHandler,
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataHandler,
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigHandler,
  getApiV1NamespacesNamespaceWorkerDeploymentsHandler,
  getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler,
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler,
  deleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler,
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionHandler,
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerHandler,
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionHandler,
  getApiV1NamespacesNamespaceWorkerTaskReachabilityHandler,
  getApiV1NamespacesNamespaceWorkersHandler,
  getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyHandler,
  postApiV1NamespacesNamespaceWorkersFetchConfigHandler,
  postApiV1NamespacesNamespaceWorkersHeartbeatHandler,
  postApiV1NamespacesNamespaceWorkersUpdateConfigHandler,
  getApiV1NamespacesNamespaceWorkflowCountHandler,
  getApiV1NamespacesNamespaceWorkflowRulesHandler,
  postApiV1NamespacesNamespaceWorkflowRulesHandler,
  getApiV1NamespacesNamespaceWorkflowRulesRuleIdHandler,
  deleteApiV1NamespacesNamespaceWorkflowRulesRuleIdHandler,
  getApiV1NamespacesNamespaceWorkflowsHandler,
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHandler,
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryHandler,
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseHandler,
  postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeHandler,
  postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsHandler,
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameHandler,
  getApiV1NexusEndpointsHandler,
  postApiV1NexusEndpointsHandler,
  getApiV1NexusEndpointsIdHandler,
  deleteApiV1NexusEndpointsIdHandler,
  postApiV1NexusEndpointsIdUpdateHandler,
  getApiV1SystemInfoHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/cluster-info',
    getApiV1ClusterInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces',
    getApiV1NamespacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces',
    postApiV1NamespacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace',
    getApiV1NamespacesNamespaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/activities',
    getApiV1NamespacesNamespaceActivitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/pause',
    postApiV1NamespacesNamespaceActivitiesDeprecatedPauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/reset',
    postApiV1NamespacesNamespaceActivitiesDeprecatedResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/unpause',
    postApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/update-options',
    postApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    getApiV1NamespacesNamespaceActivitiesActivityIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    postApiV1NamespacesNamespaceActivitiesActivityIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/cancel',
    postApiV1NamespacesNamespaceActivitiesActivityIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/complete',
    postApiV1NamespacesNamespaceActivitiesActivityIdCompleteHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/fail',
    postApiV1NamespacesNamespaceActivitiesActivityIdFailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/heartbeat',
    postApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId/outcome',
    getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/pause',
    postApiV1NamespacesNamespaceActivitiesActivityIdPauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/reset',
    postApiV1NamespacesNamespaceActivitiesActivityIdResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/resolve-as-canceled',
    postApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/terminate',
    postApiV1NamespacesNamespaceActivitiesActivityIdTerminateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/unpause',
    postApiV1NamespacesNamespaceActivitiesActivityIdUnpauseHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/update-options',
    postApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-complete',
    postApiV1NamespacesNamespaceActivityCompleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/activity-count',
    getApiV1NamespacesNamespaceActivityCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-fail',
    postApiV1NamespacesNamespaceActivityFailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-heartbeat',
    postApiV1NamespacesNamespaceActivityHeartbeatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-resolve-as-canceled',
    postApiV1NamespacesNamespaceActivityResolveAsCanceledHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/archived-workflows',
    getApiV1NamespacesNamespaceArchivedWorkflowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations',
    getApiV1NamespacesNamespaceBatchOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    getApiV1NamespacesNamespaceBatchOperationsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    postApiV1NamespacesNamespaceBatchOperationsJobIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId/stop',
    postApiV1NamespacesNamespaceBatchOperationsJobIdStopHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/current-deployment/:deployment.series_name',
    postApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/current-deployment/:seriesName',
    getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments',
    getApiV1NamespacesNamespaceDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id',
    getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id/reachability',
    getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operation-count',
    getApiV1NamespacesNamespaceNexusOperationCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations',
    getApiV1NamespacesNamespaceNexusOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    getApiV1NamespacesNamespaceNexusOperationsOperationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    postApiV1NamespacesNamespaceNexusOperationsOperationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/cancel',
    postApiV1NamespacesNamespaceNexusOperationsOperationIdCancelHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/poll',
    getApiV1NamespacesNamespaceNexusOperationsOperationIdPollHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/terminate',
    postApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/schedule-count',
    getApiV1NamespacesNamespaceScheduleCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules',
    getApiV1NamespacesNamespaceSchedulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    getApiV1NamespacesNamespaceSchedulesScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    postApiV1NamespacesNamespaceSchedulesScheduleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    deleteApiV1NamespacesNamespaceSchedulesScheduleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/matching-times',
    getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/patch',
    postApiV1NamespacesNamespaceSchedulesScheduleIdPatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/update',
    postApiV1NamespacesNamespaceSchedulesScheduleIdUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/search-attributes',
    getApiV1NamespacesNamespaceSearchAttributesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/update-config',
    postApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-build-id-compatibility',
    getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-versioning-rules',
    getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:task_queue.name',
    getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/update',
    postApiV1NamespacesNamespaceUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name',
    postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    deleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-compute-config',
    postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-metadata',
    postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/validate-compute-config',
    postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments',
    getApiV1NamespacesNamespaceWorkerDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    deleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-current-version',
    postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-manager',
    postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-ramping-version',
    postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-task-reachability',
    getApiV1NamespacesNamespaceWorkerTaskReachabilityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/workers',
    getApiV1NamespacesNamespaceWorkersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/workers/describe/:workerInstanceKey',
    getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/fetch-config',
    postApiV1NamespacesNamespaceWorkersFetchConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/heartbeat',
    postApiV1NamespacesNamespaceWorkersHeartbeatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/update-config',
    postApiV1NamespacesNamespaceWorkersUpdateConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-count',
    getApiV1NamespacesNamespaceWorkflowCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules',
    getApiV1NamespacesNamespaceWorkflowRulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflow-rules',
    postApiV1NamespacesNamespaceWorkflowRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    getApiV1NamespacesNamespaceWorkflowRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    deleteApiV1NamespacesNamespaceWorkflowRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows',
    getApiV1NamespacesNamespaceWorkflowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id',
    getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history',
    getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history-reverse',
    getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/query/:query.query_type',
    postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/trigger-rule',
    postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId',
    postApiV1NamespacesNamespaceWorkflowsWorkflowIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/complete',
    postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/fail',
    postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/heartbeat',
    postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/pause',
    postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/reset',
    postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/resolve-as-canceled',
    postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/unpause',
    postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/update-options',
    postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/pause',
    postApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/signal-with-start/:signalName',
    postApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/unpause',
    postApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/cancel',
    postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/reset',
    postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/signal/:signalName',
    postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/terminate',
    postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update-options',
    postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update/:request.input.name',
    postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/nexus/endpoints',
    getApiV1NexusEndpointsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/nexus/endpoints',
    postApiV1NexusEndpointsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/nexus/endpoints/:id',
    getApiV1NexusEndpointsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/nexus/endpoints/:id',
    deleteApiV1NexusEndpointsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/nexus/endpoints/:id/update',
    postApiV1NexusEndpointsIdUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/system-info',
    getApiV1SystemInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )

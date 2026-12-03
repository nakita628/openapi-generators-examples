import { Hono } from 'hono'
import {
  getNamespacesNamespaceActivitiesHandler,
  postNamespacesNamespaceActivitiesDeprecatedPauseHandler,
  postNamespacesNamespaceActivitiesDeprecatedResetHandler,
  postNamespacesNamespaceActivitiesDeprecatedUnpauseHandler,
  postNamespacesNamespaceActivitiesDeprecatedUpdateOptionsHandler,
  getNamespacesNamespaceActivitiesActivityIdHandler,
  postNamespacesNamespaceActivitiesActivityIdHandler,
  postNamespacesNamespaceActivitiesActivityIdCancelHandler,
  postNamespacesNamespaceActivitiesActivityIdCompleteHandler,
  postNamespacesNamespaceActivitiesActivityIdFailHandler,
  postNamespacesNamespaceActivitiesActivityIdHeartbeatHandler,
  getNamespacesNamespaceActivitiesActivityIdOutcomeHandler,
  postNamespacesNamespaceActivitiesActivityIdPauseHandler,
  postNamespacesNamespaceActivitiesActivityIdResetHandler,
  postNamespacesNamespaceActivitiesActivityIdResolveAsCanceledHandler,
  postNamespacesNamespaceActivitiesActivityIdTerminateHandler,
  postNamespacesNamespaceActivitiesActivityIdUnpauseHandler,
  postNamespacesNamespaceActivitiesActivityIdUpdateOptionsHandler,
  postNamespacesNamespaceActivityCompleteHandler,
  getNamespacesNamespaceActivityCountHandler,
  postNamespacesNamespaceActivityFailHandler,
  postNamespacesNamespaceActivityHeartbeatHandler,
  postNamespacesNamespaceActivityResolveAsCanceledHandler,
  getNamespacesNamespaceArchivedWorkflowsHandler,
  getNamespacesNamespaceBatchOperationsHandler,
  getNamespacesNamespaceBatchOperationsJobIdHandler,
  postNamespacesNamespaceBatchOperationsJobIdHandler,
  postNamespacesNamespaceBatchOperationsJobIdStopHandler,
  postNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameHandler,
  getNamespacesNamespaceCurrentDeploymentSeriesNameHandler,
  getNamespacesNamespaceDeploymentsHandler,
  getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdHandler,
  getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityHandler,
  getNamespacesNamespaceNexusOperationCountHandler,
  getNamespacesNamespaceNexusOperationsHandler,
  getNamespacesNamespaceNexusOperationsOperationIdHandler,
  postNamespacesNamespaceNexusOperationsOperationIdHandler,
  postNamespacesNamespaceNexusOperationsOperationIdCancelHandler,
  getNamespacesNamespaceNexusOperationsOperationIdPollHandler,
  postNamespacesNamespaceNexusOperationsOperationIdTerminateHandler,
  getNamespacesNamespaceScheduleCountHandler,
  getNamespacesNamespaceSchedulesHandler,
  getNamespacesNamespaceSchedulesScheduleIdHandler,
  postNamespacesNamespaceSchedulesScheduleIdHandler,
  deleteNamespacesNamespaceSchedulesScheduleIdHandler,
  getNamespacesNamespaceSchedulesScheduleIdMatchingTimesHandler,
  postNamespacesNamespaceSchedulesScheduleIdPatchHandler,
  postNamespacesNamespaceSchedulesScheduleIdUpdateHandler,
  postNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigHandler,
  getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityHandler,
  getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesHandler,
  getNamespacesNamespaceTaskQueuesTaskQueueNameHandler,
  postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameHandler,
  getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler,
  deleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler,
  postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigHandler,
  postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataHandler,
  postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigHandler,
  getNamespacesNamespaceWorkerDeploymentsHandler,
  getNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler,
  postNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler,
  deleteNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler,
  postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionHandler,
  postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerHandler,
  postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionHandler,
  getNamespacesNamespaceWorkerTaskReachabilityHandler,
  getNamespacesNamespaceWorkersHandler,
  getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyHandler,
  postNamespacesNamespaceWorkersFetchConfigHandler,
  postNamespacesNamespaceWorkersHeartbeatHandler,
  postNamespacesNamespaceWorkersUpdateConfigHandler,
  getNamespacesNamespaceWorkflowCountHandler,
  getNamespacesNamespaceWorkflowRulesHandler,
  postNamespacesNamespaceWorkflowRulesHandler,
  getNamespacesNamespaceWorkflowRulesRuleIdHandler,
  deleteNamespacesNamespaceWorkflowRulesRuleIdHandler,
  getNamespacesNamespaceWorkflowsHandler,
  getNamespacesNamespaceWorkflowsExecutionWorkflowIdHandler,
  getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryHandler,
  getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseHandler,
  postNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeHandler,
  postNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleHandler,
  postNamespacesNamespaceWorkflowsWorkflowIdHandler,
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteHandler,
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailHandler,
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatHandler,
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseHandler,
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetHandler,
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledHandler,
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseHandler,
  postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsHandler,
  postNamespacesNamespaceWorkflowsWorkflowIdPauseHandler,
  postNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameHandler,
  postNamespacesNamespaceWorkflowsWorkflowIdUnpauseHandler,
  postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelHandler,
  postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetHandler,
  postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameHandler,
  postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateHandler,
  postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsHandler,
  postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameHandler,
} from '../routes'

export const namespacesHandler = new Hono()
  .get(
    '/namespaces/:namespace/activities',
    getNamespacesNamespaceActivitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities-deprecated/pause',
    postNamespacesNamespaceActivitiesDeprecatedPauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities-deprecated/reset',
    postNamespacesNamespaceActivitiesDeprecatedResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities-deprecated/unpause',
    postNamespacesNamespaceActivitiesDeprecatedUnpauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities-deprecated/update-options',
    postNamespacesNamespaceActivitiesDeprecatedUpdateOptionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/namespaces/:namespace/activities/:activityId',
    getNamespacesNamespaceActivitiesActivityIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities/:activityId',
    postNamespacesNamespaceActivitiesActivityIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities/:activityId/cancel',
    postNamespacesNamespaceActivitiesActivityIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities/:activityId/complete',
    postNamespacesNamespaceActivitiesActivityIdCompleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities/:activityId/fail',
    postNamespacesNamespaceActivitiesActivityIdFailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities/:activityId/heartbeat',
    postNamespacesNamespaceActivitiesActivityIdHeartbeatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/activities/:activityId/outcome',
    getNamespacesNamespaceActivitiesActivityIdOutcomeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities/:activityId/pause',
    postNamespacesNamespaceActivitiesActivityIdPauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities/:activityId/reset',
    postNamespacesNamespaceActivitiesActivityIdResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities/:activityId/resolve-as-canceled',
    postNamespacesNamespaceActivitiesActivityIdResolveAsCanceledHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/activities/:activityId/terminate',
    postNamespacesNamespaceActivitiesActivityIdTerminateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities/:activityId/unpause',
    postNamespacesNamespaceActivitiesActivityIdUnpauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activities/:activityId/update-options',
    postNamespacesNamespaceActivitiesActivityIdUpdateOptionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/activity-complete',
    postNamespacesNamespaceActivityCompleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/activity-count',
    getNamespacesNamespaceActivityCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activity-fail',
    postNamespacesNamespaceActivityFailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activity-heartbeat',
    postNamespacesNamespaceActivityHeartbeatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/activity-resolve-as-canceled',
    postNamespacesNamespaceActivityResolveAsCanceledHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/archived-workflows',
    getNamespacesNamespaceArchivedWorkflowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/batch-operations',
    getNamespacesNamespaceBatchOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/batch-operations/:jobId',
    getNamespacesNamespaceBatchOperationsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/batch-operations/:jobId',
    postNamespacesNamespaceBatchOperationsJobIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/batch-operations/:jobId/stop',
    postNamespacesNamespaceBatchOperationsJobIdStopHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/current-deployment/:deployment.series_name',
    postNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/namespaces/:namespace/current-deployment/:seriesName',
    getNamespacesNamespaceCurrentDeploymentSeriesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/deployments',
    getNamespacesNamespaceDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id',
    getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id/reachability',
    getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/namespaces/:namespace/nexus-operation-count',
    getNamespacesNamespaceNexusOperationCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/nexus-operations',
    getNamespacesNamespaceNexusOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/nexus-operations/:operationId',
    getNamespacesNamespaceNexusOperationsOperationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/nexus-operations/:operationId',
    postNamespacesNamespaceNexusOperationsOperationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/nexus-operations/:operationId/cancel',
    postNamespacesNamespaceNexusOperationsOperationIdCancelHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/namespaces/:namespace/nexus-operations/:operationId/poll',
    getNamespacesNamespaceNexusOperationsOperationIdPollHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/nexus-operations/:operationId/terminate',
    postNamespacesNamespaceNexusOperationsOperationIdTerminateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/namespaces/:namespace/schedule-count',
    getNamespacesNamespaceScheduleCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/schedules',
    getNamespacesNamespaceSchedulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/schedules/:scheduleId',
    getNamespacesNamespaceSchedulesScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/schedules/:scheduleId',
    postNamespacesNamespaceSchedulesScheduleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/namespaces/:namespace/schedules/:scheduleId',
    deleteNamespacesNamespaceSchedulesScheduleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/schedules/:scheduleId/matching-times',
    getNamespacesNamespaceSchedulesScheduleIdMatchingTimesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/schedules/:scheduleId/patch',
    postNamespacesNamespaceSchedulesScheduleIdPatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/schedules/:scheduleId/update',
    postNamespacesNamespaceSchedulesScheduleIdUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/task-queues/:taskQueue/update-config',
    postNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/task-queues/:taskQueue/worker-build-id-compatibility',
    getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/namespaces/:namespace/task-queues/:taskQueue/worker-versioning-rules',
    getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/namespaces/:namespace/task-queues/:task_queue.name',
    getNamespacesNamespaceTaskQueuesTaskQueueNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name',
    postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    deleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-compute-config',
    postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-metadata',
    postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/validate-compute-config',
    postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/namespaces/:namespace/worker-deployments',
    getNamespacesNamespaceWorkerDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/worker-deployments/:deploymentName',
    getNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/worker-deployments/:deploymentName',
    postNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/namespaces/:namespace/worker-deployments/:deploymentName',
    deleteNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/worker-deployments/:deploymentName/set-current-version',
    postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/worker-deployments/:deploymentName/set-manager',
    postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/worker-deployments/:deploymentName/set-ramping-version',
    postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/namespaces/:namespace/worker-task-reachability',
    getNamespacesNamespaceWorkerTaskReachabilityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/workers',
    getNamespacesNamespaceWorkersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/workers/describe/:workerInstanceKey',
    getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/workers/fetch-config',
    postNamespacesNamespaceWorkersFetchConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/workers/heartbeat',
    postNamespacesNamespaceWorkersHeartbeatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/workers/update-config',
    postNamespacesNamespaceWorkersUpdateConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/workflow-count',
    getNamespacesNamespaceWorkflowCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/workflow-rules',
    getNamespacesNamespaceWorkflowRulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/workflow-rules',
    postNamespacesNamespaceWorkflowRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/workflow-rules/:ruleId',
    getNamespacesNamespaceWorkflowRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/namespaces/:namespace/workflow-rules/:ruleId',
    deleteNamespacesNamespaceWorkflowRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/workflows',
    getNamespacesNamespaceWorkflowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/workflows/:execution.workflow_id',
    getNamespacesNamespaceWorkflowsExecutionWorkflowIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespaces/:namespace/workflows/:execution.workflow_id/history',
    getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/namespaces/:namespace/workflows/:execution.workflow_id/history-reverse',
    getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:execution.workflow_id/query/:query.query_type',
    postNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:execution.workflow_id/trigger-rule',
    postNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflowId',
    postNamespacesNamespaceWorkflowsWorkflowIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflowId/activities/:activityId/complete',
    postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflowId/activities/:activityId/fail',
    postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflowId/activities/:activityId/heartbeat',
    postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflowId/activities/:activityId/pause',
    postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflowId/activities/:activityId/reset',
    postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflowId/activities/:activityId/resolve-as-canceled',
    postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflowId/activities/:activityId/unpause',
    postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflowId/activities/:activityId/update-options',
    postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflowId/pause',
    postNamespacesNamespaceWorkflowsWorkflowIdPauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflowId/signal-with-start/:signalName',
    postNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflowId/unpause',
    postNamespacesNamespaceWorkflowsWorkflowIdUnpauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflow_execution.workflow_id/cancel',
    postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflow_execution.workflow_id/reset',
    postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflow_execution.workflow_id/signal/:signalName',
    postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflow_execution.workflow_id/terminate',
    postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update-options',
    postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update/:request.input.name',
    postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )

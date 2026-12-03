import { Hono } from 'hono'
import {
  getV1ProjectsProjectIdRegionsRegionClustersHandler,
  postV1ProjectsProjectIdRegionsRegionClustersHandler,
  getV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler,
  deleteV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler,
  patchV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler,
  postV1ProjectsProjectIdRegionsRegionClustersClusterNameDiagnoseHandler,
  postV1ProjectsProjectIdRegionsRegionClustersClusterNameRepairHandler,
  postV1ProjectsProjectIdRegionsRegionClustersClusterNameStartHandler,
  postV1ProjectsProjectIdRegionsRegionClustersClusterNameStopHandler,
  getV1ProjectsProjectIdRegionsRegionJobsHandler,
  getV1ProjectsProjectIdRegionsRegionJobsJobIdHandler,
  deleteV1ProjectsProjectIdRegionsRegionJobsJobIdHandler,
  patchV1ProjectsProjectIdRegionsRegionJobsJobIdHandler,
  postV1ProjectsProjectIdRegionsRegionJobsJobIdCancelHandler,
  postV1ProjectsProjectIdRegionsRegionJobsSubmitHandler,
  postV1ProjectsProjectIdRegionsRegionJobsSubmitAsOperationHandler,
  getV1NameHandler,
  putV1NameHandler,
  deleteV1NameHandler,
  postV1NameCancelHandler,
  postV1NameInstantiateHandler,
  postV1NameResizeHandler,
  getV1ParentAutoscalingPoliciesHandler,
  postV1ParentAutoscalingPoliciesHandler,
  getV1ParentBatchesHandler,
  postV1ParentBatchesHandler,
  postV1ParentNodeGroupsHandler,
  getV1ParentWorkflowTemplatesHandler,
  postV1ParentWorkflowTemplatesHandler,
  postV1ParentWorkflowTemplatesInstantiateInlineHandler,
  postV1ProjectRegionClusterInjectCredentialsHandler,
  postV1ResourceGetIamPolicyHandler,
  postV1ResourceSetIamPolicyHandler,
  postV1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/projects/:projectId/regions/:region/clusters',
    getV1ProjectsProjectIdRegionsRegionClustersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:projectId/regions/:region/clusters',
    postV1ProjectsProjectIdRegionsRegionClustersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:projectId/regions/:region/clusters/:clusterName',
    getV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/projects/:projectId/regions/:region/clusters/:clusterName',
    deleteV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/projects/:projectId/regions/:region/clusters/:clusterName',
    patchV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:projectId/regions/:region/clusters/:clusterName:diagnose',
    postV1ProjectsProjectIdRegionsRegionClustersClusterNameDiagnoseHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:projectId/regions/:region/clusters/:clusterName:repair',
    postV1ProjectsProjectIdRegionsRegionClustersClusterNameRepairHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:projectId/regions/:region/clusters/:clusterName:start',
    postV1ProjectsProjectIdRegionsRegionClustersClusterNameStartHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:projectId/regions/:region/clusters/:clusterName:stop',
    postV1ProjectsProjectIdRegionsRegionClustersClusterNameStopHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:projectId/regions/:region/jobs',
    getV1ProjectsProjectIdRegionsRegionJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:projectId/regions/:region/jobs/:jobId',
    getV1ProjectsProjectIdRegionsRegionJobsJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:projectId/regions/:region/jobs/:jobId',
    deleteV1ProjectsProjectIdRegionsRegionJobsJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:projectId/regions/:region/jobs/:jobId',
    patchV1ProjectsProjectIdRegionsRegionJobsJobIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:projectId/regions/:region/jobs/:jobId:cancel',
    postV1ProjectsProjectIdRegionsRegionJobsJobIdCancelHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:projectId/regions/:region/jobs:submit',
    postV1ProjectsProjectIdRegionsRegionJobsSubmitHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:projectId/regions/:region/jobs:submitAsOperation',
    postV1ProjectsProjectIdRegionsRegionJobsSubmitAsOperationHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/:name',
    putV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:instantiate',
    postV1NameInstantiateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:resize',
    postV1NameResizeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/autoscalingPolicies',
    getV1ParentAutoscalingPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/autoscalingPolicies',
    postV1ParentAutoscalingPoliciesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/batches',
    getV1ParentBatchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/batches',
    postV1ParentBatchesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/nodeGroups',
    postV1ParentNodeGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/workflowTemplates',
    getV1ParentWorkflowTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/workflowTemplates',
    postV1ParentWorkflowTemplatesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/workflowTemplates:instantiateInline',
    postV1ParentWorkflowTemplatesInstantiateInlineHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:project/:region/:cluster:injectCredentials',
    postV1ProjectRegionClusterInjectCredentialsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:getIamPolicy',
    postV1ResourceGetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:setIamPolicy',
    postV1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:testIamPermissions',
    postV1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesHandler,
  postDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler,
  putDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler,
  deleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler,
  patchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsHandler,
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler,
  putDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler,
  deleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler,
  patchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler,
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreviewHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceHandler,
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStopHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyHandler,
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicyHandler,
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissionsHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalOperationsHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersHandler,
  postDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler,
  putDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler,
  deleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler,
  patchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeHandler,
  getDeploymentmanagerV2betaProjectsProjectGlobalTypesHandler,
} from '../routes'

export const deploymentmanagerHandler = new Hono()
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/compositeTypes',
    getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/compositeTypes',
    postDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/compositeTypes/:compositeType',
    getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/deploymentmanager/v2beta/projects/:project/global/compositeTypes/:compositeType',
    putDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/deploymentmanager/v2beta/projects/:project/global/compositeTypes/:compositeType',
    deleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/deploymentmanager/v2beta/projects/:project/global/compositeTypes/:compositeType',
    patchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments',
    getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/deployments',
    postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment',
    getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment',
    putDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment',
    deleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment',
    patchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/cancelPreview',
    postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreviewHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/manifests',
    getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/manifests/:manifest',
    getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/resources',
    getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/resources/:resource',
    getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/stop',
    postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStopHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:resource/getIamPolicy',
    getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:resource/setIamPolicy',
    postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:resource/testIamPermissions',
    postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/operations',
    getDeploymentmanagerV2betaProjectsProjectGlobalOperationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/operations/:operation',
    getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders',
    getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders',
    postDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders/:typeProvider',
    getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders/:typeProvider',
    putDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders/:typeProvider',
    deleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders/:typeProvider',
    patchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders/:typeProvider/types',
    getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders/:typeProvider/types/:type',
    getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/types',
    getDeploymentmanagerV2betaProjectsProjectGlobalTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

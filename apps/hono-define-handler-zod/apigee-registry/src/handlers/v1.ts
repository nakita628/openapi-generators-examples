import { Hono } from 'hono'
import {
  getV1ProjectsProjectLocationsLocationApisHandler,
  postV1ProjectsProjectLocationsLocationApisHandler,
  getV1ProjectsProjectLocationsLocationApisApiHandler,
  deleteV1ProjectsProjectLocationsLocationApisApiHandler,
  patchV1ProjectsProjectLocationsLocationApisApiHandler,
  getV1ProjectsProjectLocationsLocationApisApiDeploymentsHandler,
  postV1ProjectsProjectLocationsLocationApisApiDeploymentsHandler,
  getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler,
  deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler,
  patchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler,
  deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentDeleteRevisionHandler,
  getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentListRevisionsHandler,
  postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentRollbackHandler,
  postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentTagRevisionHandler,
  getV1ProjectsProjectLocationsLocationApisApiVersionsHandler,
  postV1ProjectsProjectLocationsLocationApisApiVersionsHandler,
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler,
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler,
  patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler,
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsHandler,
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsHandler,
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler,
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler,
  patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler,
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecDeleteRevisionHandler,
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecGetContentsHandler,
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecListRevisionsHandler,
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecRollbackHandler,
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecTagRevisionHandler,
  getV1ProjectsProjectLocationsLocationArtifactsHandler,
  postV1ProjectsProjectLocationsLocationArtifactsHandler,
  getV1ProjectsProjectLocationsLocationArtifactsArtifactHandler,
  putV1ProjectsProjectLocationsLocationArtifactsArtifactHandler,
  deleteV1ProjectsProjectLocationsLocationArtifactsArtifactHandler,
  getV1ProjectsProjectLocationsLocationArtifactsArtifactGetContentsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/projects/:project/locations/:location/apis',
    getV1ProjectsProjectLocationsLocationApisHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/locations/:location/apis',
    postV1ProjectsProjectLocationsLocationApisHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api',
    getV1ProjectsProjectLocationsLocationApisApiHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api',
    deleteV1ProjectsProjectLocationsLocationApisApiHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api',
    patchV1ProjectsProjectLocationsLocationApisApiHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments',
    getV1ProjectsProjectLocationsLocationApisApiDeploymentsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments',
    postV1ProjectsProjectLocationsLocationApisApiDeploymentsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    patchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:deleteRevision',
    deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentDeleteRevisionHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:listRevisions',
    getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentListRevisionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:rollback',
    postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentRollbackHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:tagRevision',
    postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentTagRevisionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions',
    getV1ProjectsProjectLocationsLocationApisApiVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions',
    postV1ProjectsProjectLocationsLocationApisApiVersionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    getV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs',
    getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs',
    postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:deleteRevision',
    deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecDeleteRevisionHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:getContents',
    getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecGetContentsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:listRevisions',
    getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecListRevisionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:rollback',
    postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecRollbackHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:tagRevision',
    postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecTagRevisionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts',
    getV1ProjectsProjectLocationsLocationArtifactsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/locations/:location/artifacts',
    postV1ProjectsProjectLocationsLocationArtifactsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    getV1ProjectsProjectLocationsLocationArtifactsArtifactHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    putV1ProjectsProjectLocationsLocationArtifactsArtifactHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    deleteV1ProjectsProjectLocationsLocationArtifactsArtifactHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts/:artifact:getContents',
    getV1ProjectsProjectLocationsLocationArtifactsArtifactGetContentsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )

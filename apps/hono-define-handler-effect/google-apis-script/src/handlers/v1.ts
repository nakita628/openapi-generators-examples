import { Hono } from 'hono'
import {
  getV1ProcessesHandler,
  getV1ProcessesListScriptProcessesHandler,
  postV1ProjectsHandler,
  getV1ProjectsScriptIdHandler,
  getV1ProjectsScriptIdContentHandler,
  putV1ProjectsScriptIdContentHandler,
  getV1ProjectsScriptIdDeploymentsHandler,
  postV1ProjectsScriptIdDeploymentsHandler,
  getV1ProjectsScriptIdDeploymentsDeploymentIdHandler,
  putV1ProjectsScriptIdDeploymentsDeploymentIdHandler,
  deleteV1ProjectsScriptIdDeploymentsDeploymentIdHandler,
  getV1ProjectsScriptIdMetricsHandler,
  getV1ProjectsScriptIdVersionsHandler,
  postV1ProjectsScriptIdVersionsHandler,
  getV1ProjectsScriptIdVersionsVersionNumberHandler,
  postV1ScriptsScriptIdRunHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/processes',
    getV1ProcessesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/processes:listScriptProcesses',
    getV1ProcessesListScriptProcessesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects',
    postV1ProjectsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:scriptId',
    getV1ProjectsScriptIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:scriptId/content',
    getV1ProjectsScriptIdContentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:scriptId/content',
    putV1ProjectsScriptIdContentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:scriptId/deployments',
    getV1ProjectsScriptIdDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:scriptId/deployments',
    postV1ProjectsScriptIdDeploymentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:scriptId/deployments/:deploymentId',
    getV1ProjectsScriptIdDeploymentsDeploymentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:scriptId/deployments/:deploymentId',
    putV1ProjectsScriptIdDeploymentsDeploymentIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:scriptId/deployments/:deploymentId',
    deleteV1ProjectsScriptIdDeploymentsDeploymentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:scriptId/metrics',
    getV1ProjectsScriptIdMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:scriptId/versions',
    getV1ProjectsScriptIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:scriptId/versions',
    postV1ProjectsScriptIdVersionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:scriptId/versions/:versionNumber',
    getV1ProjectsScriptIdVersionsVersionNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scripts/:scriptId:run',
    postV1ScriptsScriptIdRunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )

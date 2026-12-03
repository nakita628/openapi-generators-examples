import { Hono } from 'hono'
import {
  getFunctionsHandler,
  postFunctionsHandler,
  getFunctionsRuntimesHandler,
  getFunctionsSpecificationsHandler,
  getFunctionsFunctionIdHandler,
  putFunctionsFunctionIdHandler,
  deleteFunctionsFunctionIdHandler,
  patchFunctionsFunctionIdDeploymentHandler,
  getFunctionsFunctionIdDeploymentsHandler,
  postFunctionsFunctionIdDeploymentsHandler,
  postFunctionsFunctionIdDeploymentsDuplicateHandler,
  postFunctionsFunctionIdDeploymentsTemplateHandler,
  postFunctionsFunctionIdDeploymentsVcsHandler,
  getFunctionsFunctionIdDeploymentsDeploymentIdHandler,
  deleteFunctionsFunctionIdDeploymentsDeploymentIdHandler,
  getFunctionsFunctionIdDeploymentsDeploymentIdDownloadHandler,
  patchFunctionsFunctionIdDeploymentsDeploymentIdStatusHandler,
  getFunctionsFunctionIdExecutionsHandler,
  postFunctionsFunctionIdExecutionsHandler,
  getFunctionsFunctionIdExecutionsExecutionIdHandler,
  deleteFunctionsFunctionIdExecutionsExecutionIdHandler,
  getFunctionsFunctionIdVariablesHandler,
  postFunctionsFunctionIdVariablesHandler,
  getFunctionsFunctionIdVariablesVariableIdHandler,
  putFunctionsFunctionIdVariablesVariableIdHandler,
  deleteFunctionsFunctionIdVariablesVariableIdHandler,
} from '../routes'

export const functionsHandler = new Hono()
  .get(
    '/functions',
    getFunctionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/functions',
    postFunctionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/functions/runtimes',
    getFunctionsRuntimesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/functions/specifications',
    getFunctionsSpecificationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/functions/:functionId',
    getFunctionsFunctionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/functions/:functionId',
    putFunctionsFunctionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/functions/:functionId',
    deleteFunctionsFunctionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/functions/:functionId/deployment',
    patchFunctionsFunctionIdDeploymentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/functions/:functionId/deployments',
    getFunctionsFunctionIdDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/functions/:functionId/deployments',
    postFunctionsFunctionIdDeploymentsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/functions/:functionId/deployments/duplicate',
    postFunctionsFunctionIdDeploymentsDuplicateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/functions/:functionId/deployments/template',
    postFunctionsFunctionIdDeploymentsTemplateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/functions/:functionId/deployments/vcs',
    postFunctionsFunctionIdDeploymentsVcsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/functions/:functionId/deployments/:deploymentId',
    getFunctionsFunctionIdDeploymentsDeploymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/functions/:functionId/deployments/:deploymentId',
    deleteFunctionsFunctionIdDeploymentsDeploymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/functions/:functionId/deployments/:deploymentId/download',
    getFunctionsFunctionIdDeploymentsDeploymentIdDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/functions/:functionId/deployments/:deploymentId/status',
    patchFunctionsFunctionIdDeploymentsDeploymentIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/functions/:functionId/executions',
    getFunctionsFunctionIdExecutionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/functions/:functionId/executions',
    postFunctionsFunctionIdExecutionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/functions/:functionId/executions/:executionId',
    getFunctionsFunctionIdExecutionsExecutionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/functions/:functionId/executions/:executionId',
    deleteFunctionsFunctionIdExecutionsExecutionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/functions/:functionId/variables',
    getFunctionsFunctionIdVariablesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/functions/:functionId/variables',
    postFunctionsFunctionIdVariablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/functions/:functionId/variables/:variableId',
    getFunctionsFunctionIdVariablesVariableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/functions/:functionId/variables/:variableId',
    putFunctionsFunctionIdVariablesVariableIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/functions/:functionId/variables/:variableId',
    deleteFunctionsFunctionIdVariablesVariableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

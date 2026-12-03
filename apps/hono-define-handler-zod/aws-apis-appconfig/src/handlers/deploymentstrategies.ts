import { Hono } from 'hono'
import {
  getDeploymentstrategiesHandler,
  postDeploymentstrategiesHandler,
  getDeploymentstrategiesDeploymentStrategyIdHandler,
  patchDeploymentstrategiesDeploymentStrategyIdHandler,
} from '../routes'

export const deploymentstrategiesHandler = new Hono()
  .get(
    '/deploymentstrategies',
    getDeploymentstrategiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deploymentstrategies',
    postDeploymentstrategiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/deploymentstrategies/:DeploymentStrategyId',
    getDeploymentstrategiesDeploymentStrategyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/deploymentstrategies/:DeploymentStrategyId',
    patchDeploymentstrategiesDeploymentStrategyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getV11DeploymentsDeploymentIdBuildsHandler } from '../routes'

export const v11Handler = new Hono().get(
  '/v11/deployments/:deploymentId/builds',
  getV11DeploymentsDeploymentIdBuildsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)

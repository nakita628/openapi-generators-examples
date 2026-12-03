import { Hono } from 'hono'
import { deleteDeployementstrategiesDeploymentStrategyIdHandler } from '../routes'

export const deployementstrategiesHandler = new Hono().delete(
  '/deployementstrategies/:DeploymentStrategyId',
  deleteDeployementstrategiesDeploymentStrategyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)

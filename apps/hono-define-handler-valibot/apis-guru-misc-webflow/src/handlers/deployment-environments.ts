import { Hono } from 'hono'
import {
  getDeploymentEnvironmentsHandler,
  optionsDeploymentEnvironmentsHandler,
  getDeploymentEnvironmentsDeploymentEnvironmentIdHandler,
  optionsDeploymentEnvironmentsDeploymentEnvironmentIdHandler,
} from '../routes'

export const deploymentEnvironmentsHandler = new Hono()
  .get(
    '/deploymentEnvironments',
    getDeploymentEnvironmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/deploymentEnvironments',
    optionsDeploymentEnvironmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/deploymentEnvironments/:deploymentEnvironmentId',
    getDeploymentEnvironmentsDeploymentEnvironmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/deploymentEnvironments/:deploymentEnvironmentId',
    optionsDeploymentEnvironmentsDeploymentEnvironmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
